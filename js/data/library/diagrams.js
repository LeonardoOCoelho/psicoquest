(function () {
  window.PsicoQuest = window.PsicoQuest || {};

  // Clean, theme-aware responsive SVG diagrams for the Study Library
  window.PsicoQuest.DIAGRAMS = {
    tcc: {
      title: "Diagrama: O Ciclo Cognitivo (Aaron Beck)",
      caption: "Pensamentos, emoções, reações corporais e comportamentos se influenciam mutuamente a partir da interpretação de uma situação.",
      svg: `<svg viewBox="0 0 640 270" class="lib-svg" role="img" aria-label="Ciclo Cognitivo da TCC">
        <defs><marker id="arr-tcc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#3B63D4"/></marker></defs>
        <rect x="210" y="12" width="220" height="44" rx="12" fill="rgba(59,99,212,0.14)" stroke="#3B63D4" stroke-width="2"/>
        <text x="320" y="39" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Situação / Evento</text>
        <line x1="320" y1="56" x2="320" y2="84" stroke="#3B63D4" stroke-width="2" marker-end="url(#arr-tcc)"/>
        <rect x="200" y="88" width="240" height="50" rx="14" fill="#3B63D4"/>
        <text x="320" y="111" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">Pensamentos &amp; Crenças</text>
        <text x="320" y="128" text-anchor="middle" font-size="11" fill="rgba(255,255,255,0.9)">Como interpretamos o fato</text>
        <line x1="250" y1="138" x2="140" y2="188" stroke="#3B63D4" stroke-width="2" marker-end="url(#arr-tcc)"/>
        <line x1="320" y1="138" x2="320" y2="188" stroke="#3B63D4" stroke-width="2" marker-end="url(#arr-tcc)"/>
        <line x1="390" y1="138" x2="500" y2="188" stroke="#3B63D4" stroke-width="2" marker-end="url(#arr-tcc)"/>
        <rect x="30" y="192" width="175" height="58" rx="12" fill="var(--bg-elevated)" stroke="#3B63D4" stroke-width="1.8"/>
        <text x="117" y="217" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Emoções</text>
        <text x="117" y="235" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Tristeza, medo, raiva</text>
        <rect x="232" y="192" width="176" height="58" rx="12" fill="var(--bg-elevated)" stroke="#3B63D4" stroke-width="1.8"/>
        <text x="320" y="217" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Reações Físicas</text>
        <text x="320" y="235" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Taquicardia, tensão</text>
        <rect x="435" y="192" width="175" height="58" rx="12" fill="var(--bg-elevated)" stroke="#3B63D4" stroke-width="1.8"/>
        <text x="522" y="217" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Comportamento</text>
        <text x="522" y="235" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Fuga, ação, isolamento</text>
        <line x1="205" y1="221" x2="230" y2="221" stroke="#3B63D4" stroke-width="1.6" marker-start="url(#arr-tcc)" marker-end="url(#arr-tcc)"/>
        <line x1="408" y1="221" x2="433" y2="221" stroke="#3B63D4" stroke-width="1.6" marker-start="url(#arr-tcc)" marker-end="url(#arr-tcc)"/>
      </svg>`
    },
    psicanalise: {
      title: "Diagrama: O Iceberg Psíquico (1ª e 2ª Tópicas de Freud)",
      caption: "Apenas uma pequena parte da vida psíquica é consciente; Ego e Superego transitam entre níveis, enquanto o Id é totalmente inconsciente.",
      svg: `<svg viewBox="0 0 640 270" class="lib-svg" role="img" aria-label="Iceberg de Freud">
        <rect x="16" y="14" width="608" height="72" rx="10" fill="rgba(142,59,99,0.08)"/>
        <rect x="16" y="88" width="608" height="52" fill="rgba(142,59,99,0.14)"/>
        <rect x="16" y="142" width="608" height="114" rx="10" fill="rgba(142,59,99,0.23)"/>
        <line x1="16" y1="88" x2="624" y2="88" stroke="#8E3B63" stroke-width="2" stroke-dasharray="6 4"/>
        <polygon points="220,24 310,88 130,88" fill="#8E3B63" opacity="0.88"/>
        <polygon points="130,88 310,88 365,244 75,244" fill="#8E3B63" opacity="0.52"/>
        <text x="220" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">EGO</text>
        <text x="155" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">SUPEREGO</text>
        <text x="240" y="205" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">ID (Pulsões &amp; Desejos)</text>
        <text x="410" y="48" font-size="14" font-weight="800" fill="currentColor">Consciente</text>
        <text x="410" y="66" font-size="11.5" fill="var(--text-secondary)">Pensamentos e percepções atuais</text>
        <text x="410" y="112" font-size="14" font-weight="800" fill="currentColor">Pré-Consciente</text>
        <text x="410" y="129" font-size="11.5" fill="var(--text-secondary)">Memórias acessíveis com esforço</text>
        <text x="410" y="182" font-size="14" font-weight="800" fill="currentColor">Inconsciente</text>
        <text x="410" y="200" font-size="11.5" fill="var(--text-secondary)">Desejos recalcados, conflitos,</text>
        <text x="410" y="216" font-size="11.5" fill="var(--text-secondary)">sonhos, atos falhos e sintomas</text>
      </svg>`
    },
    sistemica: {
      title: "Diagrama: Causalidade Circular (Ciclo Perseguidor ↔ Distanciador)",
      caption: "Na visão sistêmica, não há um único culpado linear: a reação de uma pessoa alimenta e reforça a reação da outra em um padrão circular.",
      svg: `<svg viewBox="0 0 640 230" class="lib-svg" role="img" aria-label="Causalidade Circular Sistêmica">
        <defs><marker id="arr-sis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#0E7490"/></marker></defs>
        <rect x="35" y="74" width="215" height="82" rx="14" fill="var(--bg-elevated)" stroke="#0E7490" stroke-width="2"/>
        <text x="142" y="106" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0E7490">Polo Perseguidor</text>
        <text x="142" y="126" text-anchor="middle" font-size="11.5" fill="var(--text-secondary)">Cobra contato e aumenta o tom</text>
        <text x="142" y="142" text-anchor="middle" font-size="11" fill="var(--text-muted)">(Medo de abandono)</text>
        <rect x="390" y="74" width="215" height="82" rx="14" fill="var(--bg-elevated)" stroke="#0E7490" stroke-width="2"/>
        <text x="497" y="106" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0E7490">Polo Distanciador</text>
        <text x="497" y="126" text-anchor="middle" font-size="11.5" fill="var(--text-secondary)">Silencia e se afasta da briga</text>
        <text x="497" y="142" text-anchor="middle" font-size="11" fill="var(--text-muted)">(Medo de falhar / ser criticado)</text>
        <path d="M 190 72 Q 320 12 450 72" fill="none" stroke="#0E7490" stroke-width="2.4" marker-end="url(#arr-sis)"/>
        <text x="320" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Quanto mais cobra → mais o outro recua</text>
        <path d="M 450 158 Q 320 218 190 158" fill="none" stroke="#0E7490" stroke-width="2.4" marker-end="url(#arr-sis)"/>
        <text x="320" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Quanto mais recua → mais o outro insiste</text>
      </svg>`
    },
    behaviorismo: {
      title: "Diagrama: Tríplice Contingência (A → B → C) & Operantes",
      caption: "Todo comportamento operante é compreendido pelo contexto que o antecede e pelas consequências que o fortalecem ou enfraquecem.",
      svg: `<svg viewBox="0 0 640 250" class="lib-svg" role="img" aria-label="Tríplice Contingência A-B-C">
        <defs><marker id="arr-beh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#1F8A70"/></marker></defs>
        <rect x="24" y="22" width="172" height="74" rx="14" fill="rgba(31,138,112,0.12)" stroke="#1F8A70" stroke-width="2"/>
        <text x="110" y="49" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1F8A70">A • Antecedente</text>
        <text x="110" y="69" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Estímulo discriminativo</text>
        <text x="110" y="84" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">(Ex: tarefa difícil na tela)</text>
        <line x1="198" y1="59" x2="230" y2="59" stroke="#1F8A70" stroke-width="2.2" marker-end="url(#arr-beh)"/>
        <rect x="234" y="22" width="172" height="74" rx="14" fill="#1F8A70"/>
        <text x="320" y="49" text-anchor="middle" font-size="13.5" font-weight="800" fill="#fff">B • Comportamento</text>
        <text x="320" y="69" text-anchor="middle" font-size="11" fill="rgba(255,255,255,0.92)">Resposta emitida</text>
        <text x="320" y="84" text-anchor="middle" font-size="10.5" fill="rgba(255,255,255,0.85)">(Ex: pegar o celular)</text>
        <line x1="408" y1="59" x2="440" y2="59" stroke="#1F8A70" stroke-width="2.2" marker-end="url(#arr-beh)"/>
        <rect x="444" y="22" width="172" height="74" rx="14" fill="rgba(31,138,112,0.12)" stroke="#1F8A70" stroke-width="2"/>
        <text x="530" y="49" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1F8A70">C • Consequência</text>
        <text x="530" y="69" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Alívio imediato (R-)</text>
        <text x="530" y="84" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">(Fortalece a esquiva!)</text>

        <rect x="24" y="122" width="286" height="106" rx="12" fill="var(--bg-elevated)" stroke="#1F8A70" stroke-width="1.6"/>
        <text x="167" y="146" text-anchor="middle" font-size="13" font-weight="800" fill="#1F8A70">REFORÇAMENTO (↑ Aumenta ação)</text>
        <text x="40" y="172" font-size="11.5" fill="currentColor"><tspan font-weight="700">Positivo (+):</tspan> Adiciona estímulo agradável</text>
        <text x="40" y="196" font-size="11.5" fill="currentColor"><tspan font-weight="700">Negativo (−):</tspan> Retira estímulo aversivo</text>
        <text x="40" y="216" font-size="10.5" fill="var(--text-muted)">*Reforço negativo NÃO é punição!</text>

        <rect x="330" y="122" width="286" height="106" rx="12" fill="var(--bg-elevated)" stroke="#D14343" stroke-width="1.6"/>
        <text x="473" y="146" text-anchor="middle" font-size="13" font-weight="800" fill="#D14343">PUNIÇÃO (↓ Reduz ação)</text>
        <text x="346" y="172" font-size="11.5" fill="currentColor"><tspan font-weight="700">Positiva (+):</tspan> Adiciona estímulo aversivo</text>
        <text x="346" y="196" font-size="11.5" fill="currentColor"><tspan font-weight="700">Negativa (−):</tspan> Retira estímulo reforçador</text>
        <text x="346" y="216" font-size="10.5" fill="var(--text-muted)">*Costuma gerar medo e esquiva</text>
      </svg>`
    },
    humanismo: {
      title: "Diagrama: Pirâmide de Maslow & Tríade de Carl Rogers",
      caption: "Do atendimento às necessidades básicas rumo à autorrealização, sustentado por empatia, congruência e aceitação incondicional.",
      svg: `<svg viewBox="0 0 640 250" class="lib-svg" role="img" aria-label="Pirâmide de Maslow e Tríade de Rogers">
        <polygon points="180,20 226,64 134,64" fill="#D96B27"/>
        <polygon points="130,68 230,68 258,108 102,108" fill="#D96B27" opacity="0.82"/>
        <polygon points="98,112 262,112 290,152 70,152" fill="#D96B27" opacity="0.64"/>
        <polygon points="66,156 294,156 322,196 38,196" fill="#D96B27" opacity="0.46"/>
        <polygon points="34,200 326,200 348,236 12,236" fill="#D96B27" opacity="0.28"/>
        <text x="180" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">Autorreal.</text>
        <text x="180" y="93" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">Estima</text>
        <text x="180" y="137" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">Amor &amp; Pertencimento</text>
        <text x="180" y="181" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Segurança</text>
        <text x="180" y="222" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Necessidades Fisiológicas</text>

        <rect x="378" y="24" width="242" height="210" rx="14" fill="var(--bg-elevated)" stroke="#D96B27" stroke-width="1.8"/>
        <text x="499" y="52" text-anchor="middle" font-size="13.5" font-weight="800" fill="#D96B27">Tríade de Carl Rogers</text>
        <rect x="396" y="70" width="206" height="42" rx="10" fill="rgba(217,107,39,0.12)"/>
        <text x="499" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">1. Empatia Genuína</text>
        <rect x="396" y="122" width="206" height="42" rx="10" fill="rgba(217,107,39,0.12)"/>
        <text x="499" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">2. Congruência / Autenticidade</text>
        <rect x="396" y="174" width="206" height="42" rx="10" fill="rgba(217,107,39,0.12)"/>
        <text x="499" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">3. Aceitação Incondicional</text>
      </svg>`
    },
    jung: {
      title: "Diagrama: Mapa da Psique Junguiana & Individuação",
      caption: "Do Ego e da Persona na superfície ao Self — centro ordenador que integra o Inconsciente Pessoal (Sombra, complexos) e o Inconsciente Coletivo (arquétipos).",
      svg: `<svg viewBox="0 0 640 250" class="lib-svg" role="img" aria-label="Mapa da Psique Junguiana">
        <circle cx="200" cy="125" r="108" fill="rgba(109,76,187,0.14)" stroke="#6D4CBB" stroke-width="2"/>
        <circle cx="200" cy="125" r="74" fill="rgba(109,76,187,0.22)" stroke="#6D4CBB" stroke-width="1.6"/>
        <circle cx="200" cy="125" r="38" fill="#6D4CBB"/>
        <text x="200" y="123" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">SELF</text>
        <text x="200" y="138" text-anchor="middle" font-size="9.5" fill="rgba(255,255,255,0.9)">Totalidade</text>
        <text x="200" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Inconsc. Pessoal</text>
        <text x="200" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Sombra &amp; Complexos</text>
        <text x="200" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6D4CBB">Inconsciente Coletivo</text>
        <circle cx="300" cy="90" r="24" fill="var(--bg-elevated)" stroke="#6D4CBB" stroke-width="2"/>
        <text x="300" y="94" text-anchor="middle" font-size="11" font-weight="800" fill="#6D4CBB">EGO</text>

        <rect x="358" y="26" width="260" height="198" rx="14" fill="var(--bg-elevated)" stroke="var(--border)" stroke-width="1.6"/>
        <text x="376" y="54" font-size="13" font-weight="800" fill="#6D4CBB">Conceitos-chave do Mapa</text>
        <text x="376" y="82" font-size="11.5" fill="currentColor"><tspan font-weight="700">Persona:</tspan> Máscara social externa</text>
        <text x="376" y="108" font-size="11.5" fill="currentColor"><tspan font-weight="700">Ego:</tspan> Centro do campo consciente</text>
        <text x="376" y="134" font-size="11.5" fill="currentColor"><tspan font-weight="700">Sombra:</tspan> Aspectos rejeitados/ocultos</text>
        <text x="376" y="160" font-size="11.5" fill="currentColor"><tspan font-weight="700">Arquétipos:</tspan> Padrões universais</text>
        <text x="376" y="186" font-size="11.5" fill="currentColor"><tspan font-weight="700">Self:</tspan> Meta integradora da individuação</text>
      </svg>`
    },
    desenvolvimento: {
      title: "Diagrama: Modelo Bioecológico de Bronfenbrenner",
      caption: "O desenvolvimento resulta da interação contínua entre a pessoa e múltiplos contextos concêntricos que evoluem ao longo do tempo (Cronossistema).",
      svg: `<svg viewBox="0 0 640 245" class="lib-svg" role="img" aria-label="Modelo Bioecológico de Bronfenbrenner">
        <ellipse cx="320" cy="124" rx="292" ry="108" fill="rgba(21,128,61,0.08)" stroke="#15803D" stroke-width="1.6" stroke-dasharray="5 4"/>
        <ellipse cx="320" cy="124" rx="232" ry="86" fill="rgba(21,128,61,0.13)" stroke="#15803D" stroke-width="1.6"/>
        <ellipse cx="320" cy="124" rx="172" ry="64" fill="rgba(21,128,61,0.20)" stroke="#15803D" stroke-width="1.6"/>
        <ellipse cx="320" cy="124" rx="112" ry="42" fill="rgba(21,128,61,0.32)" stroke="#15803D" stroke-width="1.8"/>
        <ellipse cx="320" cy="124" rx="54" ry="22" fill="#15803D"/>
        <text x="320" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">PESSOA</text>
        <text x="320" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Microssistema (casa, escola)</text>
        <text x="320" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Mesossistema (conexões entre eles)</text>
        <text x="320" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Exossistema (trabalho dos pais, mídia)</text>
        <text x="320" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">Macrossistema (cultura, leis) • Cronossistema (tempo histórico)</text>
      </svg>`
    },
    ppb: {
      title: "Diagrama: Modelo de Processamento da Memória",
      caption: "Informações passam pelos sentidos, são manipuladas na Memória de Trabalho e consolidadas na Memória de Longo Prazo por atenção, sentido e revisão.",
      svg: `<svg viewBox="0 0 640 215" class="lib-svg" role="img" aria-label="Fluxo da Memória">
        <defs><marker id="arr-ppb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#4F46E5"/></marker></defs>
        <rect x="20" y="52" width="160" height="96" rx="14" fill="rgba(79,70,229,0.12)" stroke="#4F46E5" stroke-width="2"/>
        <text x="100" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#4F46E5">Memória Sensorial</text>
        <text x="100" y="105" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Icônica e Ecoica</text>
        <text x="100" y="124" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Milissegundos a ~2s</text>
        <line x1="182" y1="100" x2="232" y2="100" stroke="#4F46E5" stroke-width="2.2" marker-end="url(#arr-ppb)"/>
        <text x="207" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Atenção</text>
        <rect x="236" y="42" width="170" height="116" rx="14" fill="#4F46E5"/>
        <text x="321" y="76" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">Memória de Trabalho</text>
        <text x="321" y="98" text-anchor="middle" font-size="11" fill="rgba(255,255,255,0.92)">Executivo Central,</text>
        <text x="321" y="114" text-anchor="middle" font-size="11" fill="rgba(255,255,255,0.92)">Alça Fonológica e Visual</text>
        <text x="321" y="136" text-anchor="middle" font-size="10.5" fill="rgba(255,255,255,0.8)">Capacidade limitada</text>
        <line x1="408" y1="86" x2="458" y2="86" stroke="#4F46E5" stroke-width="2.2" marker-end="url(#arr-ppb)"/>
        <text x="433" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">Codificação</text>
        <line x1="458" y1="118" x2="408" y2="118" stroke="#4F46E5" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arr-ppb)"/>
        <text x="433" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">Evocação</text>
        <rect x="462" y="42" width="160" height="116" rx="14" fill="rgba(79,70,229,0.12)" stroke="#4F46E5" stroke-width="2"/>
        <text x="542" y="76" text-anchor="middle" font-size="13" font-weight="800" fill="#4F46E5">Longo Prazo</text>
        <text x="542" y="98" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Explícita (fatos/vida)</text>
        <text x="542" y="116" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Implícita (hábitos)</text>
        <text x="542" y="138" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Consolidada no sono</text>
      </svg>`
    },
    neuropsicologia: {
      title: "Diagrama: Os 4 Lobos Cerebrais e Funções Principais",
      caption: "O cérebro funciona em redes integradas, mas cada lobo cortical possui especializações funcionais clássicas na Neuropsicologia.",
      svg: `<svg viewBox="0 0 640 230" class="lib-svg" role="img" aria-label="Quatro Lobos Cerebrais">
        <rect x="24" y="20" width="286" height="90" rx="14" fill="rgba(37,99,235,0.14)" stroke="#2563EB" stroke-width="2"/>
        <text x="42" y="48" font-size="13.5" font-weight="800" fill="#2563EB">Lobo Frontal (Pré-Frontal)</text>
        <text x="42" y="70" font-size="11.5" fill="currentColor">Funções executivas, planejamento,</text>
        <text x="42" y="88" font-size="11.5" fill="var(--text-secondary)">controle inibitório, motricidade e fala (Broca)</text>

        <rect x="330" y="20" width="286" height="90" rx="14" fill="rgba(14,116,144,0.14)" stroke="#0E7490" stroke-width="2"/>
        <text x="348" y="48" font-size="13.5" font-weight="800" fill="#0E7490">Lobo Parietal</text>
        <text x="348" y="70" font-size="11.5" fill="currentColor">Integração somatossensorial, tato,</text>
        <text x="348" y="88" font-size="11.5" fill="var(--text-secondary)">orientação espacial e atenção visual</text>

        <rect x="24" y="124" width="286" height="90" rx="14" fill="rgba(109,76,187,0.14)" stroke="#6D4CBB" stroke-width="2"/>
        <text x="42" y="152" font-size="13.5" font-weight="800" fill="#6D4CBB">Lobo Temporal</text>
        <text x="42" y="174" font-size="11.5" fill="currentColor">Audição, compreensão verbal (Wernicke),</text>
        <text x="42" y="192" font-size="11.5" fill="var(--text-secondary)">memória episódica (hipocampo) e rostos</text>

        <rect x="330" y="124" width="286" height="90" rx="14" fill="rgba(21,128,61,0.14)" stroke="#15803D" stroke-width="2"/>
        <text x="348" y="152" font-size="13.5" font-weight="800" fill="#15803D">Lobo Occipital</text>
        <text x="348" y="174" font-size="11.5" fill="currentColor">Processamento visual primário e</text>
        <text x="348" y="192" font-size="11.5" fill="var(--text-secondary)">reconhecimento de cores, formas e movimento</text>
      </svg>`
    },
    pesquisa: {
      title: "Diagrama: O Tripé da Prática Baseada em Evidências (APA)",
      caption: "A PBEP não é aplicar protocolos rígidos no piloto automático: integra ciência rigorosa, julgamento clínico e singularidade do paciente.",
      svg: `<svg viewBox="0 0 640 230" class="lib-svg" role="img" aria-label="Tripé da Prática Baseada em Evidências">
        <circle cx="240" cy="145" r="72" fill="rgba(67,56,202,0.18)" stroke="#4338CA" stroke-width="2"/>
        <circle cx="400" cy="145" r="72" fill="rgba(15,118,110,0.18)" stroke="#0F766E" stroke-width="2"/>
        <circle cx="320" cy="78" r="72" fill="rgba(217,107,39,0.18)" stroke="#D96B27" stroke-width="2"/>
        <text x="320" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#D96B27">Melhor Evidência</text>
        <text x="320" y="70" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">ECRs, metanálises</text>
        <text x="215" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#4338CA">Expertise</text>
        <text x="215" y="168" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Clínica</text>
        <text x="425" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#0F766E">Paciente</text>
        <text x="425" y="168" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Cultura e valores</text>
        <circle cx="320" cy="122" r="24" fill="#4338CA"/>
        <text x="320" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">PBEP</text>
      </svg>`
    },
    social: {
      title: "Diagrama: Estereótipo, Preconceito & Discriminação",
      caption: "Na Psicologia Social, distinguir o componente cognitivo, o afetivo e o comportamental ajuda a compreender e enfrentar desigualdades.",
      svg: `<svg viewBox="0 0 640 190" class="lib-svg" role="img" aria-label="Estereótipo, Preconceito e Discriminação">
        <rect x="24" y="34" width="180" height="118" rx="14" fill="rgba(190,24,93,0.11)" stroke="#BE185D" stroke-width="2"/>
        <text x="114" y="66" text-anchor="middle" font-size="13.5" font-weight="800" fill="#BE185D">Estereótipo</text>
        <text x="114" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Cognitivo (Crença)</text>
        <text x="114" y="110" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Generalização rígida</text>
        <text x="114" y="125" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">sobre um grupo</text>

        <rect x="230" y="34" width="180" height="118" rx="14" fill="rgba(190,24,93,0.18)" stroke="#BE185D" stroke-width="2"/>
        <text x="320" y="66" text-anchor="middle" font-size="13.5" font-weight="800" fill="#BE185D">Preconceito</text>
        <text x="320" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Afetivo (Atitude)</text>
        <text x="320" y="110" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Avaliação hostil ou</text>
        <text x="320" y="125" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">desfavorável prévia</text>

        <rect x="436" y="34" width="180" height="118" rx="14" fill="#BE185D"/>
        <text x="526" y="66" text-anchor="middle" font-size="13.5" font-weight="800" fill="#fff">Discriminação</text>
        <text x="526" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">Comportamental (Ação)</text>
        <text x="526" y="110" text-anchor="middle" font-size="10.5" fill="rgba(255,255,255,0.9)">Exclusão, tratamento</text>
        <text x="526" y="125" text-anchor="middle" font-size="10.5" fill="rgba(255,255,255,0.9)">injusto ou violência</text>
      </svg>`
    },
    pot: {
      title: "Diagrama: Os 3 Níveis da Cultura Organizacional (Edgar Schein)",
      caption: "Para transformar uma organização, não basta mudar slogans visíveis: é preciso compreender valores e pressupostos invisíveis.",
      svg: `<svg viewBox="0 0 640 215" class="lib-svg" role="img" aria-label="Cultura Organizacional de Edgar Schein">
        <rect x="40" y="18" width="560" height="52" rx="12" fill="rgba(3,105,161,0.14)" stroke="#0369A1" stroke-width="1.8"/>
        <text x="64" y="42" font-size="13" font-weight="800" fill="#0369A1">1. Artefatos Visíveis</text>
        <text x="64" y="59" font-size="11" fill="var(--text-secondary)">Espaço físico, roupas, rituais, organograma e linguagem (fáceis de ver, difíceis de decifrar sozinhos)</text>

        <rect x="40" y="82" width="560" height="52" rx="12" fill="rgba(3,105,161,0.24)" stroke="#0369A1" stroke-width="1.8"/>
        <text x="64" y="106" font-size="13" font-weight="800" fill="currentColor">2. Valores &amp; Crenças Declaradas</text>
        <text x="64" y="123" font-size="11" fill="var(--text-secondary)">Missão, códigos de conduta, metas e discursos oficiais da liderança</text>

        <rect x="40" y="146" width="560" height="54" rx="12" fill="#0369A1"/>
        <text x="64" y="170" font-size="13" font-weight="800" fill="#fff">3. Pressupostos Básicos Subjacentes</text>
        <text x="64" y="188" font-size="11" fill="rgba(255,255,255,0.92)">Crenças inconscientes e 'regras não ditas' que realmente governam decisões diárias</text>
      </svg>`
    }
  };

  // Additional unified diagrams (Esporte, Hospitalar, POT, Desenvolvimento Fases, Psicopatologia, Escolar, Avaliação, Saúde/Ética, Jurídica)
  window.PsicoQuest.DIAGRAMS.esporte = {
      title: "Diagrama: Canal do Flow (Csikszentmihalyi) & Ativação (IZOF)",
      caption: "O rendimento ótimo e o Estado de Flow surgem quando o desafio da competição se equilibra com as habilidades treinadas e a ativação está na zona ideal.",
      svg: `<svg viewBox="0 0 640 240" class="lib-svg" role="img" aria-label="Canal do Flow na Psicologia do Esporte">
        <defs><marker id="arr-esp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#EA580C"/></marker></defs>
        <line x1="65" y1="205" x2="65" y2="24" stroke="currentColor" stroke-width="2" marker-end="url(#arr-esp)"/>
        <line x1="65" y1="205" x2="355" y2="205" stroke="currentColor" stroke-width="2" marker-end="url(#arr-esp)"/>
        <text x="26" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" transform="rotate(-90 26 115)">DESAFIO</text>
        <text x="210" y="228" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">HABILIDADE PERCEBIDA</text>
        <polygon points="65,165 300,24 350,58 108,205 65,205" fill="rgba(234,88,12,0.22)" stroke="#EA580C" stroke-width="2"/>
        <text x="208" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#EA580C" transform="rotate(-31 208 122)">CANAL DO FLOW</text>
        <text x="135" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#D14343">Ansiedade / Tilt</text>
        <text x="285" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-secondary)">Tédio / Baixa Ativação</text>

        <rect x="382" y="28" width="236" height="178" rx="14" fill="var(--bg-elevated)" stroke="#EA580C" stroke-width="1.8"/>
        <text x="500" y="56" text-anchor="middle" font-size="13" font-weight="800" fill="#EA580C">4 Pilares do PST</text>
        <text x="400" y="86" font-size="11.5" fill="currentColor"><tspan font-weight="700">1. Metas:</tspan> Processo &amp; SMART</text>
        <text x="400" y="114" font-size="11.5" fill="currentColor"><tspan font-weight="700">2. Visualização:</tspan> Modelo PETTLEP</text>
        <text x="400" y="142" font-size="11.5" fill="currentColor"><tspan font-weight="700">3. Self-talk:</tspan> Instrucional / Foco</text>
        <text x="400" y="170" font-size="11.5" fill="currentColor"><tspan font-weight="700">4. Regulação:</tspan> Respiração &amp; Reset</text>
      </svg>`
    };

  window.PsicoQuest.DIAGRAMS.hospitalar = {
    title: "Diagrama: Tríade Hospitalar, Protocolo SPIKES & Dor Total",
    caption: "Na Psicologia Hospitalar, o cuidado articula Paciente–Família–Equipe, comunica más notícias com o método SPIKES e acolhe as quatro dimensões da Dor Total (Cicely Saunders).",
    svg: `<svg viewBox="0 0 640 245" class="lib-svg" role="img" aria-label="Diagrama de Psicologia Hospitalar: Tríade Hospitalar, SPIKES e Dor Total">
      <defs>
        <marker id="arr-hos" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 z" fill="#E11D48"/>
        </marker>
      </defs>

      <!-- Left Panel: Tríade Hospitalar -->
      <rect x="10" y="10" width="218" height="225" rx="14" fill="var(--bg-elevated)" stroke="#E11D48" stroke-width="1.8"/>
      <text x="119" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#E11D48">TRÍADE HOSPITALAR</text>
      <line x1="119" y1="86" x2="66" y2="164" stroke="#E11D48" stroke-width="2" marker-start="url(#arr-hos)" marker-end="url(#arr-hos)"/>
      <line x1="119" y1="86" x2="172" y2="164" stroke="#E11D48" stroke-width="2" marker-start="url(#arr-hos)" marker-end="url(#arr-hos)"/>
      <line x1="88" y1="184" x2="150" y2="184" stroke="#E11D48" stroke-width="2" marker-start="url(#arr-hos)" marker-end="url(#arr-hos)"/>
      <rect x="69" y="48" width="100" height="34" rx="10" fill="#E11D48"/>
      <text x="119" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">PACIENTE</text>
      <rect x="20" y="168" width="84" height="34" rx="10" fill="rgba(225,29,72,0.14)" stroke="#E11D48" stroke-width="1.6"/>
      <text x="62" y="189" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">FAMÍLIA</text>
      <rect x="134" y="168" width="84" height="34" rx="10" fill="rgba(225,29,72,0.14)" stroke="#E11D48" stroke-width="1.6"/>
      <text x="176" y="189" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">EQUIPE</text>
      <circle cx="119" cy="136" r="21" fill="var(--bg-elevated)" stroke="#E11D48" stroke-width="1.5" stroke-dasharray="3 2"/>
      <text x="119" y="134" text-anchor="middle" font-size="9.5" font-weight="800" fill="#E11D48">Psicólogo</text>
      <text x="119" y="145" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">Mediação</text>
      <text x="119" y="222" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">Setting móvel: leito, UTI e ambulatório</text>

      <!-- Middle Panel: Protocolo SPIKES -->
      <rect x="238" y="10" width="194" height="225" rx="14" fill="var(--bg-elevated)" stroke="#E11D48" stroke-width="1.8"/>
      <text x="335" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#E11D48">PROTOCOLO SPIKES</text>
      <text x="335" y="49" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Comunicação de Más Notícias</text>
      <rect x="250" y="59" width="22" height="22" rx="6" fill="#E11D48"/><text x="261" y="74" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">S</text>
      <text x="279" y="74" font-size="10.5" fill="currentColor"><tspan font-weight="700">Setting:</tspan> ambiente &amp; sigilo</text>
      <rect x="250" y="87" width="22" height="22" rx="6" fill="#E11D48"/><text x="261" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">P</text>
      <text x="279" y="102" font-size="10.5" fill="currentColor"><tspan font-weight="700">Perception:</tspan> o que sabe</text>
      <rect x="250" y="115" width="22" height="22" rx="6" fill="#E11D48"/><text x="261" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">I</text>
      <text x="279" y="130" font-size="10.5" fill="currentColor"><tspan font-weight="700">Invitation:</tspan> quanto saber</text>
      <rect x="250" y="143" width="22" height="22" rx="6" fill="#E11D48"/><text x="261" y="158" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">K</text>
      <text x="279" y="158" font-size="10.5" fill="currentColor"><tspan font-weight="700">Knowledge:</tspan> informar claro</text>
      <rect x="250" y="171" width="22" height="22" rx="6" fill="#E11D48"/><text x="261" y="186" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">E</text>
      <text x="279" y="186" font-size="10.5" fill="currentColor"><tspan font-weight="700">Emotions:</tspan> acolher afeto</text>
      <rect x="250" y="199" width="22" height="22" rx="6" fill="#E11D48"/><text x="261" y="214" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">S</text>
      <text x="279" y="214" font-size="10.5" fill="currentColor"><tspan font-weight="700">Strategy:</tspan> plano conjunto</text>

      <!-- Right Panel: Dor Total (Cicely Saunders) -->
      <rect x="442" y="10" width="188" height="225" rx="14" fill="var(--bg-elevated)" stroke="#E11D48" stroke-width="1.8"/>
      <text x="536" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#E11D48">DOR TOTAL</text>
      <text x="536" y="49" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Cicely Saunders (Paliativos)</text>
      <rect x="456" y="64" width="76" height="58" rx="10" fill="rgba(225,29,72,0.12)" stroke="#E11D48" stroke-width="1.4"/>
      <text x="494" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">Física</text>
      <text x="494" y="105" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Sintomas, corpo</text>
      <rect x="540" y="64" width="76" height="58" rx="10" fill="rgba(225,29,72,0.12)" stroke="#E11D48" stroke-width="1.4"/>
      <text x="578" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">Psíquica</text>
      <text x="578" y="105" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Medo, luto, culpa</text>
      <rect x="456" y="130" width="76" height="58" rx="10" fill="rgba(225,29,72,0.12)" stroke="#E11D48" stroke-width="1.4"/>
      <text x="494" y="154" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">Social</text>
      <text x="494" y="171" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Papéis, vínculos</text>
      <rect x="540" y="130" width="76" height="58" rx="10" fill="rgba(225,29,72,0.12)" stroke="#E11D48" stroke-width="1.4"/>
      <text x="578" y="154" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">Espiritual</text>
      <text x="578" y="171" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Sentido, valores</text>
      <circle cx="536" cy="126" r="19" fill="#E11D48"/>
      <text x="536" y="124" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">CUIDADO</text>
      <text x="536" y="134" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">INTEGRAL</text>
      <text x="536" y="214" text-anchor="middle" font-size="9.8" font-weight="700" fill="#E11D48">Ortotanásia &amp; Dignidade</text>
    </svg>`
  };

  window.PsicoQuest.DIAGRAMS.pot = {
    title: "Diagrama: Psicologia Institucional & Clínicas do Trabalho",
    caption: "A atuação institucional analisa a dialética entre Instituído e Instituinte via Analisadores, enquanto as Clínicas do Trabalho investigam a distância entre Trabalho Prescrito e Real.",
    svg: `<svg viewBox="0 0 640 245" class="lib-svg" role="img" aria-label="Diagrama de Psicologia Institucional e Clínicas do Trabalho">
      <defs>
        <marker id="arr-pot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 z" fill="#0369A1"/>
        </marker>
      </defs>

      <!-- Left Panel: Psicologia Institucional (Lourau / Lapassade / Bleger) -->
      <rect x="12" y="12" width="302" height="221" rx="14" fill="var(--bg-elevated)" stroke="#0369A1" stroke-width="1.8"/>
      <text x="163" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="#0369A1">PSICOLOGIA INSTITUCIONAL</text>
      <text x="163" y="51" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">Bleger, Lourau, Lapassade &amp; Pichon-Rivière</text>

      <rect x="26" y="66" width="114" height="52" rx="10" fill="rgba(3,105,161,0.14)" stroke="#0369A1" stroke-width="1.6"/>
      <text x="83" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">INSTITUÍDO</text>
      <text x="83" y="105" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Normas, hábitos, leis</text>

      <rect x="186" y="66" width="114" height="52" rx="10" fill="#0369A1"/>
      <text x="243" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">INSTITUINTE</text>
      <text x="243" y="105" text-anchor="middle" font-size="9.5" fill="rgba(255,255,255,0.9)">Criação, crítica, mudança</text>

      <line x1="142" y1="92" x2="182" y2="92" stroke="#0369A1" stroke-width="2" marker-start="url(#arr-pot)" marker-end="url(#arr-pot)"/>
      <line x1="163" y1="118" x2="163" y2="144" stroke="#0369A1" stroke-width="2" marker-end="url(#arr-pot)"/>

      <rect x="58" y="148" width="210" height="36" rx="10" fill="rgba(3,105,161,0.22)" stroke="#0369A1" stroke-width="1.6"/>
      <text x="163" y="170" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">INSTITUCIONALIZAÇÃO</text>

      <rect x="26" y="194" width="274" height="29" rx="8" fill="var(--bg-elevated)" stroke="#0369A1" stroke-width="1.3" stroke-dasharray="4 3"/>
      <text x="163" y="212" text-anchor="middle" font-size="10.2" fill="currentColor"><tspan font-weight="800" fill="#0369A1">Analisador:</tspan> evento/conflito que revela o não-dito</text>

      <!-- Right Panel: Clínicas do Trabalho (Dejours / Clot / Schwartz) -->
      <rect x="326" y="12" width="302" height="221" rx="14" fill="var(--bg-elevated)" stroke="#0369A1" stroke-width="1.8"/>
      <text x="477" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="#0369A1">CLÍNICAS DO TRABALHO</text>
      <text x="477" y="51" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">Dejours (Psicodinâmica), Clot &amp; Ergologia</text>

      <rect x="342" y="66" width="118" height="54" rx="10" fill="rgba(3,105,161,0.12)" stroke="#0369A1" stroke-width="1.6"/>
      <text x="401" y="87" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">TRABALHO</text>
      <text x="401" y="102" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">PRESCRITO</text>
      <text x="401" y="115" text-anchor="middle" font-size="9" fill="var(--text-secondary)">Manual, metas, roteiro</text>

      <rect x="494" y="66" width="118" height="54" rx="10" fill="#0369A1"/>
      <text x="553" y="87" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">TRABALHO</text>
      <text x="553" y="102" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">REAL</text>
      <text x="553" y="115" text-anchor="middle" font-size="9" fill="rgba(255,255,255,0.9)">Imprevistos &amp; astúcia</text>

      <line x1="462" y1="93" x2="490" y2="93" stroke="#0369A1" stroke-width="2" marker-start="url(#arr-pot)" marker-end="url(#arr-pot)"/>
      <line x1="477" y1="120" x2="477" y2="144" stroke="#0369A1" stroke-width="2" marker-end="url(#arr-pot)"/>

      <rect x="342" y="148" width="130" height="72" rx="10" fill="rgba(21,128,61,0.14)" stroke="#15803D" stroke-width="1.5"/>
      <text x="407" y="169" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">+ RECONHECIMENTO</text>
      <text x="407" y="186" text-anchor="middle" font-size="9.5" fill="currentColor">Utilidade &amp; Beleza</text>
      <text x="407" y="201" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Sofrimento criativo &amp;</text>
      <text x="407" y="213" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Poder de agir</text>

      <rect x="482" y="148" width="130" height="72" rx="10" fill="rgba(225,29,72,0.12)" stroke="#E11D48" stroke-width="1.5"/>
      <text x="547" y="169" text-anchor="middle" font-size="11" font-weight="800" fill="#E11D48">- SEM AUTONOMIA</text>
      <text x="547" y="186" text-anchor="middle" font-size="9.5" fill="currentColor">Atividade impedida</text>
      <text x="547" y="201" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Defesas rígidas,</text>
      <text x="547" y="213" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Assédio &amp; Burnout</text>
    </svg>`
  };

  window.PsicoQuest.DIAGRAMS.desenvolvimento_fases = {
    title: "Diagrama: 3 Domínios Integrados nos 8 Períodos do Ciclo Vital (Papalia & Martorell)",
    caption: "Os domínios Físico, Cognitivo e Psicossocial interagem continuamente da concepção à velhice — sustentando o desenvolvimento plástico ao longo de toda a vida (Life-Span / Baltes).",
    svg: `<svg viewBox="0 0 640 245" class="lib-svg" role="img" aria-label="Diagrama dos 3 Domínios e 8 Períodos do Desenvolvimento Humano segundo Papalia e Martorell">
      <defs>
        <marker id="arr-dev" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 1 L10 5 L0 9 z" fill="#15803D"/>
        </marker>
      </defs>

      <!-- Top Title Banner -->
      <text x="320" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803D">3 DOMÍNIOS INTERLIGADOS ATRAVESSANDO OS 8 PERÍODOS DO CICLO VITAL</text>

      <!-- 3 Domain Horizontal Bands -->
      <rect x="14" y="38" width="612" height="34" rx="9" fill="rgba(21,128,61,0.12)" stroke="#15803D" stroke-width="1.4"/>
      <text x="26" y="59" font-size="11.5" font-weight="800" fill="#15803D">1. FÍSICO</text>
      <text x="122" y="59" font-size="10.2" fill="currentColor">Crescimento corporal, maturação cerebral, capacidades sensoriais, motoras e saúde</text>

      <rect x="14" y="78" width="612" height="34" rx="9" fill="rgba(21,128,61,0.18)" stroke="#15803D" stroke-width="1.4"/>
      <text x="26" y="99" font-size="11.5" font-weight="800" fill="#15803D">2. COGNITIVO</text>
      <text x="122" y="99" font-size="10.2" fill="currentColor">Aprendizagem, atenção, memória, linguagem, pensamento, raciocínio moral e criatividade</text>

      <rect x="14" y="118" width="612" height="34" rx="9" fill="rgba(21,128,61,0.24)" stroke="#15803D" stroke-width="1.4"/>
      <text x="26" y="139" font-size="11.5" font-weight="800" fill="#15803D">3. PSICOSSOCIAL</text>
      <text x="140" y="139" font-size="10.2" fill="currentColor">Emoções, apego, personalidade, identidade, relações sociais, trabalho e sentido</text>

      <!-- Timeline Arrow -->
      <line x1="20" y1="168" x2="618" y2="168" stroke="#15803D" stroke-width="2.4" marker-end="url(#arr-dev)"/>

      <!-- 8 Life-Span Stage Cards -->
      <rect x="14" y="180" width="71" height="52" rx="8" fill="var(--bg-elevated)" stroke="#15803D" stroke-width="1.5"/>
      <text x="49.5" y="198" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">1. Pré-Natal</text>
      <text x="49.5" y="213" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">Concepção</text>
      <text x="49.5" y="224" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">ao nasc.</text>

      <rect x="91" y="180" width="71" height="52" rx="8" fill="var(--bg-elevated)" stroke="#15803D" stroke-width="1.5"/>
      <text x="126.5" y="198" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">2. 1ª Infância</text>
      <text x="126.5" y="213" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">0 a 3 anos</text>
      <text x="126.5" y="224" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">Apego / fala</text>

      <rect x="168" y="180" width="71" height="52" rx="8" fill="var(--bg-elevated)" stroke="#15803D" stroke-width="1.5"/>
      <text x="203.5" y="198" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">3. 2ª Infância</text>
      <text x="203.5" y="213" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">3 a 6 anos</text>
      <text x="203.5" y="224" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">ToM / brincar</text>

      <rect x="245" y="180" width="71" height="52" rx="8" fill="var(--bg-elevated)" stroke="#15803D" stroke-width="1.5"/>
      <text x="280.5" y="198" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">4. 3ª Infância</text>
      <text x="280.5" y="213" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">6 a 11 anos</text>
      <text x="280.5" y="224" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">Lógica / pares</text>

      <rect x="322" y="180" width="71" height="52" rx="8" fill="#15803D"/>
      <text x="357.5" y="198" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">5. Adolesc.</text>
      <text x="357.5" y="213" text-anchor="middle" font-size="8.5" fill="rgba(255,255,255,0.9)">11 a 20 anos</text>
      <text x="357.5" y="224" text-anchor="middle" font-size="8.5" fill="rgba(255,255,255,0.9)">Identidade</text>

      <rect x="399" y="180" width="71" height="52" rx="8" fill="var(--bg-elevated)" stroke="#15803D" stroke-width="1.5"/>
      <text x="434.5" y="198" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">6. Ad. Jovem</text>
      <text x="434.5" y="213" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">20 a 40 anos</text>
      <text x="434.5" y="224" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">Emergente</text>

      <rect x="476" y="180" width="71" height="52" rx="8" fill="var(--bg-elevated)" stroke="#15803D" stroke-width="1.5"/>
      <text x="511.5" y="198" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">7. Ad. Interm.</text>
      <text x="511.5" y="213" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">40 a 65 anos</text>
      <text x="511.5" y="224" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">Geratividade</text>

      <rect x="553" y="180" width="73" height="52" rx="8" fill="var(--bg-elevated)" stroke="#15803D" stroke-width="1.5"/>
      <text x="589.5" y="198" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">8. Ad. Tardia</text>
      <text x="589.5" y="213" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">65+ anos</text>
      <text x="589.5" y="224" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">Modelo SOC</text>
    </svg>`
  };

  window.PsicoQuest.DIAGRAMS.psicopatologia = {
    title: "Diagrama: Exame do Estado Mental (EEM) & Critérios de Normalidade",
    caption: "A avaliação psicopatológica rigorosa combina a semiologia das funções psíquicas (EEM) com o equilíbrio entre sistemas categóricos (DSM/CID) e uma leitura dimensional, cultural e singular do sujeito.",
    svg: `<svg viewBox="0 0 640 245" class="lib-svg" role="img" aria-label="Diagrama de Psicopatologia: Exame do Estado Mental e Critérios de Normalidade">
      <defs>
        <marker id="arr-pat" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 z" fill="#B91C1C"/>
        </marker>
      </defs>

      <!-- Left Panel: Exame do Estado Mental (EEM) -->
      <rect x="10" y="10" width="338" height="225" rx="14" fill="var(--bg-elevated)" stroke="#B91C1C" stroke-width="1.8"/>
      <text x="179" y="33" text-anchor="middle" font-size="12.5" font-weight="800" fill="#B91C1C">EXAME DO ESTADO MENTAL (EEM)</text>
      <text x="179" y="48" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Semiologia das Funções Psíquicas (Dalgalarrondo / Jaspers)</text>

      <!-- 2x4 Grid of Psychic Functions -->
      <rect x="22" y="58" width="152" height="36" rx="8" fill="rgba(185,28,28,0.10)" stroke="#B91C1C" stroke-width="1.3"/>
      <text x="98" y="74" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">Consciência &amp; Orientação</text>
      <text x="98" y="87" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">Lucidez, tempo, espaço, pessoa</text>

      <rect x="184" y="58" width="152" height="36" rx="8" fill="rgba(185,28,28,0.10)" stroke="#B91C1C" stroke-width="1.3"/>
      <text x="260" y="74" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">Atenção &amp; Memória</text>
      <text x="260" y="87" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">Tenacidade, vigilância, fixação</text>

      <rect x="22" y="101" width="152" height="36" rx="8" fill="rgba(185,28,28,0.10)" stroke="#B91C1C" stroke-width="1.3"/>
      <text x="98" y="117" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">Sensopercepção</text>
      <text x="98" y="130" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">Ilusões vs. alucinações</text>

      <rect x="184" y="101" width="152" height="36" rx="8" fill="rgba(185,28,28,0.10)" stroke="#B91C1C" stroke-width="1.3"/>
      <text x="260" y="117" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">Pensamento</text>
      <text x="260" y="130" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">Curso, forma e conteúdo (delírios)</text>

      <rect x="22" y="144" width="152" height="36" rx="8" fill="rgba(185,28,28,0.10)" stroke="#B91C1C" stroke-width="1.3"/>
      <text x="98" y="160" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">Afetividade &amp; Humor</text>
      <text x="98" y="173" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">Eutimia, hipertimia, embotamento</text>

      <rect x="184" y="144" width="152" height="36" rx="8" fill="rgba(185,28,28,0.10)" stroke="#B91C1C" stroke-width="1.3"/>
      <text x="260" y="160" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">Linguagem &amp; Psicomotr.</text>
      <text x="260" y="173" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">Fala, agitação, lentificação</text>

      <rect x="22" y="187" width="152" height="36" rx="8" fill="rgba(185,28,28,0.10)" stroke="#B91C1C" stroke-width="1.3"/>
      <text x="98" y="203" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">Volição &amp; Pragmatismo</text>
      <text x="98" y="216" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">Abulia, impulsos, autonomia</text>

      <rect x="184" y="187" width="152" height="36" rx="8" fill="rgba(185,28,28,0.10)" stroke="#B91C1C" stroke-width="1.3"/>
      <text x="260" y="203" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">Juízo &amp; Insight</text>
      <text x="260" y="216" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">Crítica da realidade e cuidado</text>

      <!-- Right Panel: Diagnóstico Categórico vs Dimensional/Contextual -->
      <rect x="358" y="10" width="272" height="225" rx="14" fill="var(--bg-elevated)" stroke="#B91C1C" stroke-width="1.8"/>
      <text x="494" y="33" text-anchor="middle" font-size="12.5" font-weight="800" fill="#B91C1C">CRITÉRIOS &amp; DIAGNÓSTICO</text>
      <text x="494" y="48" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Integração Clínica Crítica</text>

      <rect x="372" y="58" width="244" height="54" rx="10" fill="#B91C1C"/>
      <text x="494" y="76" text-anchor="middle" font-size="11.2" font-weight="800" fill="#ffffff">Categórico (DSM-5-TR / CID-11)</text>
      <text x="494" y="92" text-anchor="middle" font-size="9.2" fill="rgba(255,255,255,0.92)">Critérios operacionais &amp; linguagem comum</text>
      <text x="494" y="104" text-anchor="middle" font-size="8.8" fill="rgba(255,255,255,0.85)">Risco: reificação e excesso de comorbidades</text>

      <line x1="494" y1="115" x2="494" y2="133" stroke="#B91C1C" stroke-width="2" marker-start="url(#arr-pat)" marker-end="url(#arr-pat)"/>

      <rect x="372" y="136" width="244" height="54" rx="10" fill="rgba(185,28,28,0.14)" stroke="#B91C1C" stroke-width="1.5"/>
      <text x="494" y="154" text-anchor="middle" font-size="11.2" font-weight="800" fill="currentColor">Dimensional &amp; Contextual</text>
      <text x="494" y="170" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Espectro de intensidade, cultura &amp; história</text>
      <text x="494" y="182" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">Normalidade normativa (Canguilhem) &amp; sofrimento</text>

      <rect x="372" y="198" width="244" height="26" rx="7" fill="var(--bg-elevated)" stroke="#B91C1C" stroke-width="1.2" stroke-dasharray="4 3"/>
      <text x="494" y="214" text-anchor="middle" font-size="9.4" font-weight="700" fill="#B91C1C">Cuidar da pessoa — não reduzir ao rótulo</text>
    </svg>`
  };

  window.PsicoQuest.DIAGRAMS.escolar = {
    title: "Diagrama: Atuação Institucional na Escola (Tríade Escola–Família–Rede)",
    caption: "A Psicologia Escolar Crítica atua sobre a tríade Escola–Família–Rede (Lei nº 13.935/2019), superando a medicalização da queixa escolar em favor do PPP e da Educação Inclusiva (AEE).",
    svg: `<svg viewBox="0 0 640 245" class="lib-svg" role="img" aria-label="Diagrama de Psicologia Escolar: Tríade Escola, Família e Rede e Atuação Crítica">
      <defs>
        <marker id="arr-esc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 z" fill="#0F766E"/>
        </marker>
      </defs>

      <!-- Left Panel: Tríade Escola-Família-Rede -->
      <rect x="10" y="10" width="252" height="225" rx="14" fill="var(--bg-elevated)" stroke="#0F766E" stroke-width="1.8"/>
      <text x="136" y="33" text-anchor="middle" font-size="12" font-weight="800" fill="#0F766E">TRÍADE INSTITUCIONAL</text>
      <text x="136" y="47" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Lei nº 13.935/2019 • Atuação em Rede</text>

      <line x1="136" y1="88" x2="72" y2="162" stroke="#0F766E" stroke-width="2" marker-start="url(#arr-esc)" marker-end="url(#arr-esc)"/>
      <line x1="136" y1="88" x2="200" y2="162" stroke="#0F766E" stroke-width="2" marker-start="url(#arr-esc)" marker-end="url(#arr-esc)"/>
      <line x1="94" y1="182" x2="178" y2="182" stroke="#0F766E" stroke-width="2" marker-start="url(#arr-esc)" marker-end="url(#arr-esc)"/>

      <rect x="66" y="56" width="140" height="32" rx="9" fill="#0F766E"/>
      <text x="136" y="76" text-anchor="middle" font-size="11.2" font-weight="800" fill="#ffffff">ESCOLA &amp; DOCENTES</text>

      <rect x="20" y="165" width="102" height="34" rx="9" fill="rgba(15,118,110,0.14)" stroke="#0F766E" stroke-width="1.5"/>
      <text x="71" y="180" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">FAMÍLIA &amp;</text>
      <text x="71" y="193" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">ESTUDANTES</text>

      <rect x="150" y="165" width="102" height="34" rx="9" fill="rgba(15,118,110,0.14)" stroke="#0F766E" stroke-width="1.5"/>
      <text x="201" y="180" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">REDE PÚBLICA</text>
      <text x="201" y="193" text-anchor="middle" font-size="9" fill="var(--text-secondary)">SUS • SUAS • CT</text>

      <circle cx="136" cy="136" r="22" fill="var(--bg-elevated)" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="3 2"/>
      <text x="136" y="134" text-anchor="middle" font-size="9" font-weight="800" fill="#0F766E">Psicólogo</text>
      <text x="136" y="145" text-anchor="middle" font-size="8.2" fill="var(--text-secondary)">Escolar</text>

      <text x="136" y="221" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0F766E">Construção coletiva do PPP</text>

      <!-- Right Panel: Crítica à Medicalização vs Atuação Institucional -->
      <rect x="272" y="10" width="358" height="225" rx="14" fill="var(--bg-elevated)" stroke="#0F766E" stroke-width="1.8"/>
      <text x="451" y="33" text-anchor="middle" font-size="12.2" font-weight="800" fill="#0F766E">RUPTURA COM A MEDICALIZAÇÃO</text>
      <text x="451" y="48" text-anchor="middle" font-size="9.4" fill="var(--text-secondary)">Maria Helena Souza Patto &amp; Psicologia Escolar Crítica</text>

      <rect x="286" y="58" width="330" height="58" rx="10" fill="rgba(209,67,67,0.10)" stroke="#D14343" stroke-width="1.5"/>
      <text x="451" y="75" text-anchor="middle" font-size="11" font-weight="800" fill="#D14343">MODELO CLÍNICO-MEDICALIZANTE (Superar)</text>
      <text x="451" y="92" text-anchor="middle" font-size="9.4" fill="currentColor">Culpa o aluno ou a família pelo 'fracasso escolar'</text>
      <text x="451" y="106" text-anchor="middle" font-size="9" fill="var(--text-secondary)">Transforma questões pedagógicas/sociais em laudos e remédios</text>

      <line x1="451" y1="118" x2="451" y2="137" stroke="#0F766E" stroke-width="2.2" marker-end="url(#arr-esc)"/>
      <text x="534" y="131" font-size="8.8" font-weight="700" fill="#0F766E">Virada Crítica</text>

      <rect x="286" y="140" width="330" height="84" rx="10" fill="rgba(15,118,110,0.14)" stroke="#0F766E" stroke-width="1.6"/>
      <text x="451" y="158" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0F766E">ATUAÇÃO INSTITUCIONAL &amp; INCLUSIVA</text>
      <text x="298" y="176" font-size="9.5" fill="currentColor">• Analisa queixa escolar no contexto pedagógico e social</text>
      <text x="298" y="192" font-size="9.5" fill="currentColor">• Participa do PPP, conselhos e formação continuada docente</text>
      <text x="298" y="208" font-size="9.5" fill="currentColor">• Fortalece Educação Inclusiva, AEE e convivência sem bullying</text>
    </svg>`
  };

  window.PsicoQuest.DIAGRAMS.avaliacao = {
    title: "Diagrama: Avaliação Psicológica Multimétodo & SATEPSI",
    caption: "A Avaliação Psicológica é um processo estruturado e dinâmico (Resoluções CFP nº 31/2022 e nº 06/2019) que integra múltiplas fontes com testes favoráveis no SATEPSI, culminando em devolutiva ética.",
    svg: `<svg viewBox="0 0 640 245" class="lib-svg" role="img" aria-label="Diagrama de Avaliação Psicológica Multimétodo e SATEPSI">
      <defs>
        <marker id="arr-ava" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 1 L10 5 L0 9 z" fill="#B45309"/>
        </marker>
      </defs>

      <!-- Header -->
      <text x="320" y="25" text-anchor="middle" font-size="12.5" font-weight="800" fill="#B45309">PROCESSO DE AVALIAÇÃO PSICOLÓGICA MULTIMÉTODO (CFP 31/2022 &amp; 06/2019)</text>

      <!-- 4 Main Process Steps -->
      <rect x="12" y="40" width="134" height="118" rx="12" fill="var(--bg-elevated)" stroke="#B45309" stroke-width="1.8"/>
      <rect x="12" y="40" width="134" height="28" rx="10" fill="#B45309"/>
      <text x="79" y="58" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">1. DEMANDA</text>
      <text x="79" y="84" text-anchor="middle" font-size="9.6" font-weight="700" fill="currentColor">Objetivo &amp; Contexto</text>
      <text x="79" y="102" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">• Contrato ético e sigilo</text>
      <text x="79" y="118" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">• Hipóteses iniciais</text>
      <text x="79" y="134" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">• Plano de avaliação</text>

      <line x1="147" y1="99" x2="164" y2="99" stroke="#B45309" stroke-width="2.2" marker-end="url(#arr-ava)"/>

      <rect x="167" y="40" width="164" height="118" rx="12" fill="rgba(180,83,9,0.10)" stroke="#B45309" stroke-width="1.8"/>
      <rect x="167" y="40" width="164" height="28" rx="10" fill="#B45309"/>
      <text x="249" y="58" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">2. FONTES &amp; SATEPSI</text>
      <text x="249" y="83" text-anchor="middle" font-size="9.4" font-weight="800" fill="#B45309">Fontes Fundamentais:</text>
      <text x="249" y="98" text-anchor="middle" font-size="8.8" fill="currentColor">Entrevista, Observação &amp;</text>
      <text x="249" y="111" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">Testes Favoráveis SATEPSI</text>
      <text x="249" y="129" text-anchor="middle" font-size="8.8" font-weight="700" fill="var(--text-secondary)">+ Fontes Complementares</text>
      <text x="249" y="143" text-anchor="middle" font-size="8.4" fill="var(--text-secondary)">(Documentos, protocolos, rede)</text>

      <line x1="332" y1="99" x2="349" y2="99" stroke="#B45309" stroke-width="2.2" marker-end="url(#arr-ava)"/>

      <rect x="352" y="40" width="126" height="118" rx="12" fill="var(--bg-elevated)" stroke="#B45309" stroke-width="1.8"/>
      <rect x="352" y="40" width="126" height="28" rx="10" fill="#B45309"/>
      <text x="415" y="58" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">3. INTEGRAÇÃO</text>
      <text x="415" y="84" text-anchor="middle" font-size="9.6" font-weight="700" fill="currentColor">Raciocínio Clínico</text>
      <text x="415" y="102" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">• Cruzamento de dados</text>
      <text x="415" y="118" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">• Leitura contextual</text>
      <text x="415" y="134" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">• Sem rótulos fixos</text>

      <line x1="479" y1="99" x2="496" y2="99" stroke="#B45309" stroke-width="2.2" marker-end="url(#arr-ava)"/>

      <rect x="499" y="40" width="129" height="118" rx="12" fill="var(--bg-elevated)" stroke="#B45309" stroke-width="1.8"/>
      <rect x="499" y="40" width="129" height="28" rx="10" fill="#B45309"/>
      <text x="563.5" y="58" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">4. DEVOLUTIVA</text>
      <text x="563.5" y="84" text-anchor="middle" font-size="9.6" font-weight="700" fill="currentColor">Retorno &amp; Escrita</text>
      <text x="563.5" y="102" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">• Entrevista devolutiva</text>
      <text x="563.5" y="118" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">• Laudo / Documento</text>
      <text x="563.5" y="134" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">• Res. CFP 06/2019</text>

      <!-- Bottom Foundation Strip -->
      <rect x="12" y="172" width="198" height="60" rx="10" fill="rgba(180,83,9,0.12)" stroke="#B45309" stroke-width="1.4"/>
      <text x="111" y="193" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">PSICOMETRIA</text>
      <text x="111" y="209" text-anchor="middle" font-size="9" fill="currentColor">Validade, Fidedignidade,</text>
      <text x="111" y="222" text-anchor="middle" font-size="9" fill="var(--text-secondary)">Padronização &amp; Normas BR</text>

      <rect x="221" y="172" width="198" height="60" rx="10" fill="rgba(180,83,9,0.12)" stroke="#B45309" stroke-width="1.4"/>
      <text x="320" y="193" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">JUSTIÇA &amp; INCLUSÃO</text>
      <text x="320" y="209" text-anchor="middle" font-size="9" fill="currentColor">Equidade cultural, social</text>
      <text x="320" y="222" text-anchor="middle" font-size="9" fill="var(--text-secondary)">e acessibilidade na testagem</text>

      <rect x="430" y="172" width="198" height="60" rx="10" fill="rgba(180,83,9,0.12)" stroke="#B45309" stroke-width="1.4"/>
      <text x="529" y="193" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">SIGILO &amp; RIGOR</text>
      <text x="529" y="209" text-anchor="middle" font-size="9" fill="currentColor">Guarda ética dos testes e</text>
      <text x="529" y="222" text-anchor="middle" font-size="9" fill="var(--text-secondary)">limites de validade temporal</text>
    </svg>`
  };

  window.PsicoQuest.DIAGRAMS.saude_etica = {
    title: "Diagrama: RAPS (Rede de Atenção Psicossocial no SUS) & Pilares Éticos CFP",
    caption: "No SUS, o cuidado em saúde mental opera em rede territorial e liberdade (Lei nº 10.216/2001), integrado por Matriciamento, PTS e Redução de Danos, sempre sob os pilares éticos do CFP.",
    svg: `<svg viewBox="0 0 640 245" class="lib-svg" role="img" aria-label="Diagrama da RAPS no SUS e Pilares Éticos do CFP">
      <defs>
        <marker id="arr-sae" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 z" fill="#0D9488"/>
        </marker>
      </defs>

      <!-- Left Panel: RAPS no SUS -->
      <rect x="10" y="10" width="382" height="225" rx="14" fill="var(--bg-elevated)" stroke="#0D9488" stroke-width="1.8"/>
      <text x="201" y="33" text-anchor="middle" font-size="12.2" font-weight="800" fill="#0D9488">RAPS — REDE DE ATENÇÃO PSICOSSOCIAL (SUS)</text>
      <text x="201" y="48" text-anchor="middle" font-size="9.4" fill="var(--text-secondary)">Reforma Psiquiátrica (Lei nº 10.216/2001) • Cuidado em Liberdade</text>

      <!-- 3 RAPS Nodes -->
      <rect x="22" y="62" width="106" height="62" rx="10" fill="rgba(13,148,136,0.14)" stroke="#0D9488" stroke-width="1.5"/>
      <text x="75" y="82" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0D9488">UBS / APS</text>
      <text x="75" y="98" text-anchor="middle" font-size="8.8" fill="currentColor">ESF, eMulti &amp;</text>
      <text x="75" y="111" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">Consultório na Rua</text>

      <line x1="130" y1="93" x2="146" y2="93" stroke="#0D9488" stroke-width="2" marker-start="url(#arr-sae)" marker-end="url(#arr-sae)"/>

      <rect x="148" y="62" width="106" height="62" rx="10" fill="#0D9488"/>
      <text x="201" y="82" text-anchor="middle" font-size="11.2" font-weight="800" fill="#ffffff">CAPS</text>
      <text x="201" y="98" text-anchor="middle" font-size="8.8" fill="rgba(255,255,255,0.95)">I, II, III, i e ad</text>
      <text x="201" y="111" text-anchor="middle" font-size="8.5" fill="rgba(255,255,255,0.88)">Ordenador da rede</text>

      <line x1="256" y1="93" x2="272" y2="93" stroke="#0D9488" stroke-width="2" marker-start="url(#arr-sae)" marker-end="url(#arr-sae)"/>

      <rect x="274" y="62" width="106" height="62" rx="10" fill="rgba(13,148,136,0.14)" stroke="#0D9488" stroke-width="1.5"/>
      <text x="327" y="82" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0D9488">URGÊNCIA &amp; LEITO</text>
      <text x="327" y="98" text-anchor="middle" font-size="8.8" fill="currentColor">SAMU, UPA, SRT &amp;</text>
      <text x="327" y="111" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">Leito Hosp. Geral</text>

      <!-- 3 Care Devices below -->
      <rect x="22" y="140" width="114" height="82" rx="10" fill="var(--bg-elevated)" stroke="#0D9488" stroke-width="1.4" stroke-dasharray="3 2"/>
      <text x="79" y="160" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0D9488">Matriciamento</text>
      <text x="79" y="177" text-anchor="middle" font-size="8.6" fill="currentColor">Apoio matricial &amp;</text>
      <text x="79" y="190" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">corresponsabilização</text>
      <text x="79" y="203" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">entre APS e CAPS</text>

      <rect x="144" y="140" width="114" height="82" rx="10" fill="var(--bg-elevated)" stroke="#0D9488" stroke-width="1.4" stroke-dasharray="3 2"/>
      <text x="201" y="160" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0D9488">PTS</text>
      <text x="201" y="177" text-anchor="middle" font-size="8.6" fill="currentColor">Projeto Terapêutico</text>
      <text x="201" y="190" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">Singular construído</text>
      <text x="201" y="203" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">com usuário e família</text>

      <rect x="266" y="140" width="114" height="82" rx="10" fill="var(--bg-elevated)" stroke="#0D9488" stroke-width="1.4" stroke-dasharray="3 2"/>
      <text x="323" y="160" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0D9488">Redução de Danos</text>
      <text x="323" y="177" text-anchor="middle" font-size="8.6" fill="currentColor">Autonomia, vínculo</text>
      <text x="323" y="190" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">e baixa exigência</text>
      <text x="323" y="203" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">sem moralismo</text>

      <!-- Right Panel: Pilares Éticos CFP -->
      <rect x="402" y="10" width="228" height="225" rx="14" fill="var(--bg-elevated)" stroke="#0D9488" stroke-width="1.8"/>
      <text x="516" y="33" text-anchor="middle" font-size="12" font-weight="800" fill="#0D9488">PILARES ÉTICOS (CFP)</text>
      <text x="516" y="48" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Código de Ética (Res. 10/2005)</text>

      <rect x="414" y="59" width="204" height="36" rx="8" fill="rgba(13,148,136,0.12)" stroke="#0D9488" stroke-width="1.3"/>
      <text x="516" y="75" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">1. Direitos Humanos &amp; Laicidade</text>
      <text x="516" y="88" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">Combate a opressões e discriminações</text>

      <rect x="414" y="102" width="204" height="36" rx="8" fill="rgba(13,148,136,0.12)" stroke="#0D9488" stroke-width="1.3"/>
      <text x="516" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">2. Sigilo &amp; Menor Prejuízo</text>
      <text x="516" y="131" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">Arts. 9º–10º: proteção em risco grave</text>

      <rect x="414" y="145" width="204" height="36" rx="8" fill="rgba(13,148,136,0.12)" stroke="#0D9488" stroke-width="1.3"/>
      <text x="516" y="161" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">3. Rigor &amp; TDICs (09/2024)</text>
      <text x="516" y="174" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">Ciência, segurança digital e ética</text>

      <rect x="414" y="188" width="204" height="36" rx="8" fill="#0D9488"/>
      <text x="516" y="204" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">4. Bioética &amp; Cuidado Crítico</text>
      <text x="516" y="217" text-anchor="middle" font-size="8.5" fill="rgba(255,255,255,0.92)">Autonomia, beneficência e justiça</text>
    </svg>`
  };

  window.PsicoQuest.DIAGRAMS.juridica = {
    title: "Diagrama: Psicologia Jurídica — Autonomia Técnica & Frentes de Atuação",
    caption: "Com autonomia metodológica e separação clara entre perícia, assistência técnica e clínica (Res. CFP nº 08/2010), a Psicologia Jurídica atua em defesa da proteção integral e dos direitos humanos.",
    svg: `<svg viewBox="0 0 640 245" class="lib-svg" role="img" aria-label="Diagrama de Psicologia Jurídica: Autonomia Técnica e Frentes de Atuação">
      <defs>
        <marker id="arr-jur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 1 L10 5 L0 9 z" fill="#7C3AED"/>
        </marker>
      </defs>

      <!-- Top Banner: Autonomia Técnica e Separação de Papéis -->
      <rect x="12" y="10" width="616" height="68" rx="13" fill="#7C3AED"/>
      <text x="320" y="31" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">AUTONOMIA TÉCNICA &amp; SEPARAÇÃO DE PAPÉIS (Res. CFP 08/2010 &amp; 06/2019)</text>
      <text x="320" y="49" text-anchor="middle" font-size="9.8" fill="rgba(255,255,255,0.95)">Perito Judicial (imparcial / nomeado pelo juiz) ≠ Assistente Técnico (da parte) ≠ Psicoterapeuta (vínculo clínico)</text>
      <text x="320" y="66" text-anchor="middle" font-size="9.2" font-weight="700" fill="rgba(255,255,255,0.88)">Psicólogo subsidia a decisão com rigor ético e técnico — não julga, não sentencia e não faz inquérito policial</text>

      <!-- 4 Arrows Down -->
      <line x1="85" y1="78" x2="85" y2="98" stroke="#7C3AED" stroke-width="2" marker-end="url(#arr-jur)"/>
      <line x1="241" y1="78" x2="241" y2="98" stroke="#7C3AED" stroke-width="2" marker-end="url(#arr-jur)"/>
      <line x1="398" y1="78" x2="398" y2="98" stroke="#7C3AED" stroke-width="2" marker-end="url(#arr-jur)"/>
      <line x1="555" y1="78" x2="555" y2="98" stroke="#7C3AED" stroke-width="2" marker-end="url(#arr-jur)"/>

      <!-- 4 Domain Columns -->
      <rect x="12" y="101" width="146" height="134" rx="11" fill="var(--bg-elevated)" stroke="#7C3AED" stroke-width="1.6"/>
      <rect x="12" y="101" width="146" height="26" rx="9" fill="rgba(124,58,237,0.16)"/>
      <text x="85" y="118" text-anchor="middle" font-size="10.2" font-weight="800" fill="#7C3AED">FAMÍLIA &amp; CÍVEL</text>
      <text x="85" y="143" text-anchor="middle" font-size="9" fill="currentColor">• Guarda &amp; convivência</text>
      <text x="85" y="161" text-anchor="middle" font-size="9" fill="currentColor">• Crítica científica à SAP</text>
      <text x="85" y="179" text-anchor="middle" font-size="9" fill="currentColor">• Mediação familiar</text>
      <text x="85" y="197" text-anchor="middle" font-size="9" fill="currentColor">• Curatela &amp; LBI</text>
      <text x="85" y="217" text-anchor="middle" font-size="8.4" fill="var(--text-secondary)">Tomada de Decisão Apoiada</text>

      <rect x="168" y="101" width="146" height="134" rx="11" fill="var(--bg-elevated)" stroke="#7C3AED" stroke-width="1.6"/>
      <rect x="168" y="101" width="146" height="26" rx="9" fill="rgba(124,58,237,0.16)"/>
      <text x="241" y="118" text-anchor="middle" font-size="10.2" font-weight="800" fill="#7C3AED">INFÂNCIA &amp; ECA</text>
      <text x="241" y="143" text-anchor="middle" font-size="9" fill="currentColor">• Proteção integral</text>
      <text x="241" y="161" text-anchor="middle" font-size="9" fill="currentColor">• Acolhimento &amp; adoção</text>
      <text x="241" y="179" text-anchor="middle" font-size="9" fill="currentColor">• Lei 13.431/2017:</text>
      <text x="241" y="195" text-anchor="middle" font-size="8.6" font-weight="700" fill="#7C3AED">Escuta vs. Depoimento</text>
      <text x="241" y="217" text-anchor="middle" font-size="8.4" fill="var(--text-secondary)">Prevenção à revitimização</text>

      <rect x="325" y="101" width="146" height="134" rx="11" fill="var(--bg-elevated)" stroke="#7C3AED" stroke-width="1.6"/>
      <rect x="325" y="101" width="146" height="26" rx="9" fill="rgba(124,58,237,0.16)"/>
      <text x="398" y="118" text-anchor="middle" font-size="10.2" font-weight="800" fill="#7C3AED">SINASE &amp; PENAL</text>
      <text x="398" y="143" text-anchor="middle" font-size="9" fill="currentColor">• Medidas socioeducativas</text>
      <text x="398" y="161" text-anchor="middle" font-size="9" fill="currentColor">• Construção do PIA</text>
      <text x="398" y="179" text-anchor="middle" font-size="9" fill="currentColor">• Criminologia crítica</text>
      <text x="398" y="197" text-anchor="middle" font-size="9" fill="currentColor">• Saúde mental prisional</text>
      <text x="398" y="217" text-anchor="middle" font-size="8.4" fill="var(--text-secondary)">Crítica ao punitivismo</text>

      <rect x="482" y="101" width="146" height="134" rx="11" fill="var(--bg-elevated)" stroke="#7C3AED" stroke-width="1.6"/>
      <rect x="482" y="101" width="146" height="26" rx="9" fill="rgba(124,58,237,0.16)"/>
      <text x="555" y="118" text-anchor="middle" font-size="10.2" font-weight="800" fill="#7C3AED">DH &amp; RESTAURATIVA</text>
      <text x="555" y="143" text-anchor="middle" font-size="9" fill="currentColor">• Lei Maria da Penha</text>
      <text x="555" y="161" text-anchor="middle" font-size="9" fill="currentColor">• Acolhimento a vítimas</text>
      <text x="555" y="179" text-anchor="middle" font-size="9" fill="currentColor">• Grupos reflexivos</text>
      <text x="555" y="197" text-anchor="middle" font-size="9" fill="currentColor">• Justiça Restaurativa</text>
      <text x="555" y="217" text-anchor="middle" font-size="8.4" fill="var(--text-secondary)">Reparação &amp; cidadania</text>
    </svg>`
  };
})();
