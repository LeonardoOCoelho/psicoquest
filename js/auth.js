(function () {
  window.PsicoQuest = window.PsicoQuest || {};

  const SUPABASE_URL = "https://nufuhilmiqyfagesczof.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_WrD4ZhXghtCf2AyYL2nCQA_yUIUS7w2";

  const SESSION_KEY = "psicoquest_v2_supabase_session";
  const GUEST_STATE_KEY = "psicoquest_v2_state";
  const USER_STATE_PREFIX = "psicoquest_v2_state_user_";

  let syncTimer = null;
  let syncStatus = "idle"; // 'idle' | 'syncing' | 'synced' | 'offline' | 'error'
  let lastSyncedAt = null;
  let syncListener = null;

  function notifySyncChange() {
    if (typeof syncListener === "function") {
      try {
        syncListener({ status: syncStatus, lastSyncedAt });
      } catch (e) {
        // ignore listener errors
      }
    }
  }

  function setSyncListener(fn) {
    syncListener = fn;
  }

  function formatSyncTime(isoStr) {
    if (!isoStr) return "";
    try {
      const d = new Date(isoStr);
      if (Number.isNaN(d.getTime())) return "";
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      return `${hh}:${mm}`;
    } catch (e) {
      return "";
    }
  }

  function getSyncStatus() {
    return { status: syncStatus, lastSyncedAt, formattedTime: formatSyncTime(lastSyncedAt) };
  }

  function readGuestSnapshot() {
    try {
      const raw = localStorage.getItem(GUEST_STATE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return window.PsicoQuest.Engine ? window.PsicoQuest.Engine.mergeParsedState(parsed) : parsed;
    } catch (e) {
      return null;
    }
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.access_token || !parsed.user || !parsed.user.id) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function saveSession(session) {
    try {
      if (!session) {
        localStorage.removeItem(SESSION_KEY);
      } else {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      }
    } catch (e) {
      // ignore storage errors
    }
  }

  function extractAccountFromUser(user) {
    if (!user || !user.id) return null;
    const meta = user.user_metadata || {};
    const email = user.email || "";
    const fallbackName = email ? email.split("@")[0] : "Estudante de Psicologia";
    return {
      id: user.id,
      email,
      displayName: String(meta.display_name || meta.name || fallbackName).trim().slice(0, 32)
    };
  }

  function buildSessionObject(data) {
    const account = extractAccountFromUser(data.user);
    if (!account || !data.access_token) return null;
    const expiresAt =
      typeof data.expires_at === "number"
        ? data.expires_at
        : Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600);
    return {
      access_token: data.access_token,
      refresh_token: data.refresh_token || "",
      expires_at: expiresAt,
      user: account
    };
  }

  function getActiveAccount() {
    const session = loadSession();
    return session ? session.user : null;
  }

  function isSignedIn() {
    return Boolean(getActiveAccount());
  }

  function getStateStorageKey() {
    const active = getActiveAccount();
    return active ? USER_STATE_PREFIX + active.id : GUEST_STATE_KEY;
  }

  function translateAuthError(rawMsg) {
    const msg = String(rawMsg || "").toLowerCase();
    if (msg.includes("invalid login credentials")) return "E-mail ou senha incorretos.";
    if (msg.includes("email not confirmed")) return "Seu e-mail ainda não foi confirmado. Verifique sua caixa de entrada.";
    if (msg.includes("user already registered") || msg.includes("already been registered")) {
      return "Já existe uma conta cadastrada com este e-mail.";
    }
    if (msg.includes("password should be at least")) return "A senha deve ter pelo menos 6 caracteres.";
    if (msg.includes("unable to validate email") || msg.includes("invalid email") || (msg.includes("email address") && msg.includes("invalid"))) {
      return "Informe um endereço de e-mail válido (domínios fictícios como @example.com não são aceitos).";
    }
    if (msg.includes("rate limit") || msg.includes("too many requests")) {
      return "Muitas tentativas em sequência. Aguarde alguns instantes e tente novamente.";
    }
    if (msg.includes("same password")) return "A nova senha precisa ser diferente da senha atual.";
    return rawMsg || "Não foi possível concluir a operação. Tente novamente.";
  }

  async function authFetch(path, options) {
    const opts = options || {};
    const headers = Object.assign(
      {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        "Content-Type": "application/json"
      },
      opts.headers || {}
    );
    const res = await fetch(`${SUPABASE_URL}${path}`, {
      method: opts.method || "GET",
      headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined
    });
    let data = null;
    const text = await res.text();
    if (text) {
      try {
        data = JSON.parse(text);
      } catch (e) {
        data = { message: text };
      }
    }
    return { ok: res.ok, status: res.status, data };
  }

  async function ensureValidSession() {
    const session = loadSession();
    if (!session) return null;
    const nowSec = Math.floor(Date.now() / 1000);
    if (session.expires_at && nowSec < session.expires_at - 60) {
      return session;
    }
    if (!session.refresh_token) return session;
    try {
      const res = await authFetch("/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        body: { refresh_token: session.refresh_token }
      });
      if (!res.ok || !res.data || !res.data.access_token) {
        if (res.status === 400 || res.status === 401) {
          saveSession(null);
          return null;
        }
        return session;
      }
      const next = buildSessionObject(res.data);
      if (next) saveSession(next);
      return next || session;
    } catch (e) {
      syncStatus = "offline";
      notifySyncChange();
      return session;
    }
  }

  async function pullCloudState() {
    const session = await ensureValidSession();
    if (!session) return { ok: false, reason: "no-session" };
    syncStatus = "syncing";
    notifySyncChange();
    try {
      const res = await authFetch(
        `/rest/v1/user_progress?user_id=eq.${encodeURIComponent(session.user.id)}&select=display_name,state,updated_at`,
        {
          method: "GET",
          headers: { Authorization: `Bearer ${session.access_token}` }
        }
      );
      if (!res.ok) {
        syncStatus = "error";
        notifySyncChange();
        return { ok: false, error: (res.data && res.data.message) || "Erro ao buscar progresso na nuvem." };
      }
      const rows = Array.isArray(res.data) ? res.data : [];
      if (rows.length > 0 && rows[0].state && typeof rows[0].state === "object") {
        const merged = window.PsicoQuest.Engine
          ? window.PsicoQuest.Engine.mergeParsedState(rows[0].state)
          : rows[0].state;
        if (rows[0].display_name && merged.profile && (!merged.profile.name || merged.profile.name === "Estudante de Psicologia")) {
          merged.profile.name = rows[0].display_name;
        }
        try {
          localStorage.setItem(USER_STATE_PREFIX + session.user.id, JSON.stringify(merged));
        } catch (e) {
          // ignore
        }
        syncStatus = "synced";
        lastSyncedAt = rows[0].updated_at || new Date().toISOString();
        notifySyncChange();
        return { ok: true, found: true, state: merged };
      }

      // First time for this cloud account: push current local/guest state up
      const localState = window.PsicoQuest.Engine ? window.PsicoQuest.Engine.loadState() : null;
      if (localState) {
        localState.profile.name = session.user.displayName || localState.profile.name;
        await pushCloudState(localState);
      }
      return { ok: true, found: false, state: localState };
    } catch (e) {
      syncStatus = "offline";
      notifySyncChange();
      return { ok: false, offline: true };
    }
  }

  async function pushCloudState(state) {
    const session = await ensureValidSession();
    if (!session || !state) return { ok: false, reason: "no-session" };
    syncStatus = "syncing";
    notifySyncChange();
    try {
      const res = await authFetch("/rest/v1/user_progress?on_conflict=user_id", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          Prefer: "resolution=merge-duplicates,return=minimal"
        },
        body: {
          user_id: session.user.id,
          display_name: (state.profile && state.profile.name) || session.user.displayName || "Estudante de Psicologia",
          state
        }
      });
      if (!res.ok) {
        syncStatus = "error";
        notifySyncChange();
        return { ok: false, error: (res.data && res.data.message) || "Falha ao sincronizar." };
      }
      syncStatus = "synced";
      lastSyncedAt = new Date().toISOString();
      notifySyncChange();
      return { ok: true };
    } catch (e) {
      syncStatus = "offline";
      notifySyncChange();
      return { ok: false, offline: true };
    }
  }

  function scheduleCloudSync(state) {
    if (!isSignedIn()) return;
    if (syncTimer) clearTimeout(syncTimer);
    const snapshot = JSON.parse(JSON.stringify(state));
    syncTimer = setTimeout(() => {
      syncTimer = null;
      pushCloudState(snapshot);
    }, 650);
  }

  async function handleAuthRedirectFromHash() {
    if (!window.location.hash || !window.location.hash.includes("access_token=")) {
      return { handled: false, isRecovery: false };
    }
    const params = new URLSearchParams(window.location.hash.slice(1));
    const accessToken = params.get("access_token");
    const refreshToken = params.get("refresh_token") || "";
    const expiresIn = Number(params.get("expires_in") || 3600);
    const linkType = (params.get("type") || "").toLowerCase();
    const isRecovery = linkType === "recovery";
    if (!accessToken) return { handled: false, isRecovery: false };
    try {
      const res = await authFetch("/auth/v1/user", {
        method: "GET",
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      if (res.ok && res.data && res.data.id) {
        const session = buildSessionObject({
          access_token: accessToken,
          refresh_token: refreshToken,
          expires_in: expiresIn,
          user: res.data
        });
        if (session) {
          saveSession(session);
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, "", window.location.pathname + window.location.search);
          }
          return { handled: true, isRecovery };
        }
      }
    } catch (e) {
      // ignore
    }
    return { handled: false, isRecovery: false };
  }

  async function init() {
    const redirectInfo = await handleAuthRedirectFromHash();
    const session = await ensureValidSession();
    if (!session) return { signedIn: false, isRecovery: false };
    const pull = await pullCloudState();
    return {
      signedIn: true,
      account: session.user,
      state: pull.state || null,
      isRecovery: Boolean(redirectInfo && redirectInfo.isRecovery)
    };
  }

  async function register({ name, email, password, importCurrentProgress, studyFocus, studyFocusApproach }) {
    const cleanName = String(name || "").trim().slice(0, 32);
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPass = String(password || "");
    const cleanFocus = ["continuo", "faculdade", "concurso", "clinica"].includes(studyFocus) ? studyFocus : "continuo";
    const cleanFocusApproach = typeof studyFocusApproach === "string" ? studyFocusApproach.trim() : "";

    if (cleanName.length < 2) {
      return { ok: false, error: "Informe um nome com pelo menos 2 caracteres." };
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: "Informe um endereço de e-mail válido." };
    }
    if (cleanPass.length < 6) {
      return { ok: false, error: "A senha precisa ter pelo menos 6 caracteres." };
    }

    const guestSnapshot =
      importCurrentProgress && !isSignedIn() && window.PsicoQuest.Engine
        ? window.PsicoQuest.Engine.loadState()
        : null;

    try {
      const redirectTo = window.location.protocol.startsWith("http")
        ? window.location.origin + window.location.pathname
        : undefined;
      const signupPath = redirectTo
        ? `/auth/v1/signup?redirect_to=${encodeURIComponent(redirectTo)}`
        : "/auth/v1/signup";

      const res = await authFetch(signupPath, {
        method: "POST",
        body: {
          email: cleanEmail,
          password: cleanPass,
          data: {
            display_name: cleanName,
            study_focus: cleanFocus,
            study_focus_approach: cleanFocusApproach
          }
        }
      });

      if (!res.ok) {
        const errMsg = (res.data && (res.data.msg || res.data.error_description || res.data.message)) || "";
        return { ok: false, error: translateAuthError(errMsg) };
      }

      const data = res.data || {};
      // Immediate session (when email confirmation is disabled)
      if (data.access_token && data.user) {
        const session = buildSessionObject(data);
        saveSession(session);
        const initialState = guestSnapshot || (window.PsicoQuest.Engine ? window.PsicoQuest.Engine.createFreshState() : {});
        if (initialState.profile) initialState.profile.name = cleanName;
        initialState.settings = Object.assign({}, initialState.settings || {}, {
          studyFocus: cleanFocus,
          studyFocusApproach: cleanFocusApproach
        });
        try {
          localStorage.setItem(USER_STATE_PREFIX + session.user.id, JSON.stringify(initialState));
        } catch (e) {
          // ignore
        }
        await pushCloudState(initialState);
        return { ok: true, needsConfirmation: false, account: session.user };
      }

      // Supabase returns user with empty identities array when email already exists
      const userObj = data.user || data;
      if (userObj && Array.isArray(userObj.identities) && userObj.identities.length === 0) {
        return { ok: false, error: "Já existe uma conta cadastrada com este e-mail." };
      }

      return { ok: true, needsConfirmation: true, email: cleanEmail };
    } catch (e) {
      return { ok: false, error: "Sem conexão com o servidor Supabase. Verifique sua internet." };
    }
  }

  async function login({ email, password }) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPass = String(password || "");
    if (!cleanEmail || !cleanPass) {
      return { ok: false, error: "Preencha seu e-mail e senha." };
    }

    const wasGuest = !isSignedIn();
    const guestState = wasGuest ? readGuestSnapshot() : null;

    try {
      const res = await authFetch("/auth/v1/token?grant_type=password", {
        method: "POST",
        body: { email: cleanEmail, password: cleanPass }
      });

      if (!res.ok || !res.data || !res.data.access_token) {
        const errMsg = (res.data && (res.data.error_description || res.data.msg || res.data.message)) || "";
        return { ok: false, error: translateAuthError(errMsg) };
      }

      const session = buildSessionObject(res.data);
      saveSession(session);
      const pull = await pullCloudState();
      const Engine = window.PsicoQuest.Engine;
      if (
        wasGuest &&
        pull &&
        pull.ok &&
        pull.found &&
        pull.state &&
        guestState &&
        Engine &&
        Engine.hasMeaningfulProgress(guestState) &&
        Engine.hasMeaningfulProgress(pull.state)
      ) {
        return {
          ok: true,
          account: session.user,
          conflict: { cloudState: pull.state, guestState }
        };
      }
      return { ok: true, account: session.user };
    } catch (e) {
      return { ok: false, error: "Sem conexão com o servidor Supabase. Verifique sua internet." };
    }
  }

  async function resolveSyncConflict(mode, cloudState, guestState) {
    const session = loadSession();
    const Engine = window.PsicoQuest.Engine;
    if (!session || !Engine) return { ok: false };
    const finalState =
      mode === "merge"
        ? Engine.mergeCloudAndLocalStates(cloudState, guestState)
        : Engine.mergeParsedState(cloudState);
    try {
      localStorage.setItem(USER_STATE_PREFIX + session.user.id, JSON.stringify(finalState));
    } catch (e) {
      // ignore
    }
    if (mode === "merge") {
      await pushCloudState(finalState);
    }
    return { ok: true, state: finalState };
  }

  async function logout() {
    if (syncTimer) {
      clearTimeout(syncTimer);
      syncTimer = null;
    }
    const session = loadSession();
    if (session && session.access_token) {
      try {
        await authFetch("/auth/v1/logout", {
          method: "POST",
          headers: { Authorization: `Bearer ${session.access_token}` }
        });
      } catch (e) {
        // ignore network errors on logout
      }
    }
    saveSession(null);
    syncStatus = "idle";
    lastSyncedAt = null;
    notifySyncChange();
    return { ok: true };
  }

  async function updateDisplayName(newName) {
    const cleanName = String(newName || "").trim().slice(0, 32);
    if (!cleanName) return;
    const session = await ensureValidSession();
    if (!session) return;
    session.user.displayName = cleanName;
    saveSession(session);
    try {
      await authFetch("/auth/v1/user", {
        method: "PUT",
        headers: { Authorization: `Bearer ${session.access_token}` },
        body: { data: { display_name: cleanName } }
      });
    } catch (e) {
      // ignore offline
    }
  }

  async function changePassword(newPassword) {
    const cleanPass = String(newPassword || "");
    if (cleanPass.length < 6) {
      return { ok: false, error: "A nova senha precisa ter pelo menos 6 caracteres." };
    }
    const session = await ensureValidSession();
    if (!session) return { ok: false, error: "Sessão expirada. Entre novamente." };
    try {
      const res = await authFetch("/auth/v1/user", {
        method: "PUT",
        headers: { Authorization: `Bearer ${session.access_token}` },
        body: { password: cleanPass }
      });
      if (!res.ok) {
        const errMsg = (res.data && (res.data.msg || res.data.error_description || res.data.message)) || "";
        return { ok: false, error: translateAuthError(errMsg) };
      }
      return { ok: true };
    } catch (e) {
      return { ok: false, error: "Sem conexão com o Supabase para alterar a senha." };
    }
  }

  async function sendPasswordReset(email) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: "Informe o e-mail da sua conta para recuperar a senha." };
    }
    try {
      const redirectTo = window.location.protocol.startsWith("http")
        ? window.location.origin + window.location.pathname
        : undefined;
      const path = redirectTo
        ? `/auth/v1/recover?redirect_to=${encodeURIComponent(redirectTo)}`
        : "/auth/v1/recover";
      const res = await authFetch(path, {
        method: "POST",
        body: { email: cleanEmail }
      });
      if (!res.ok) {
        const errMsg = (res.data && (res.data.msg || res.data.error_description || res.data.message)) || "";
        return { ok: false, error: translateAuthError(errMsg) };
      }
      return { ok: true };
    } catch (e) {
      return { ok: false, error: "Sem conexão com o Supabase no momento." };
    }
  }

  window.addEventListener("online", () => {
    if (isSignedIn() && window.PsicoQuest.Engine) {
      pushCloudState(window.PsicoQuest.Engine.loadState());
    }
  });

  window.PsicoQuest.Auth = {
    init,
    isSignedIn,
    getActiveAccount,
    getStateStorageKey,
    getSyncStatus,
    formatSyncTime,
    setSyncListener,
    pullCloudState,
    pushCloudState,
    scheduleCloudSync,
    resolveSyncConflict,
    register,
    login,
    logout,
    updateDisplayName,
    changePassword,
    sendPasswordReset
  };
})();
