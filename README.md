# PsicoQuest — Plataforma Completa de Estudos em Psicologia

**Acesse o site publicado:** https://leonardoocoelho.github.io/psicoquest/

Plataforma web gratuita e interativa para estudos de Psicologia (graduação, estágios, concursos e residência), construída em **HTML5, CSS3 e JavaScript puro** (sem dependências de build) com sincronização opcional na nuvem via Supabase e suporte de interface em **Português (Brasil), English e Español**.

---

## O que a plataforma oferece

- **19 áreas da Psicologia em 4 Eixos Curriculares:**
  1. *Bases Científicas*: Processos Psicológicos Básicos, Desenvolvimento Humano (autores + fases de Papalia & Martorell), Neuropsicologia & Psicofarmacologia, Pesquisa & Evidências.
  2. *Abordagens Psicoterapêuticas*: Psicanálise, Behaviorismo, TCC (Beck, Ellis/TREC, Esquemas, ACT, DBT, Mindfulness), Humanismo & Existencial, Psicologia Analítica (Jung), Terapia Sistêmica.
  3. *Clínica, Avaliação & Saúde*: Psicopatologia, Avaliação Psicológica & SATEPSI, Psicologia Hospitalar, História, Ética (CFP) & SUS.
  4. *Contextos Aplicados*: Psicologia Social & Comunitária (SUAS), Escolar & Educação, Organizacional & do Trabalho (POT), Jurídica & Forense, Esporte & e-Sports.
- **8.550 questões objetivas** (50 questões em cada um dos **171 módulos**, calibradas em Fácil, Médio e Difícil) + **Prática Geral (Mix Completo)** por área + **Verdadeiro ou Falso** e **Ligar Colunas**.
- **55 Casos Clínicos interativos** (5 turnos cada, organizados nos mesmos 4 Eixos das Trilhas, com busca e filtros por dificuldade, status e área).
- **Simulados Personalizados**: filtro por áreas e teorias específicas (ex.: Aaron Beck ou Albert Ellis na TCC), cronômetro opcional, **Modo Prova** (feedback somente ao final), relatório de ponto forte/fraco e **impressão / PDF**.
- **762 Flashcards SRS** (repetição espaçada de termos técnicos com link direto para a Biblioteca) + **Minijogos** (Modo Relâmpago 60s e *"Qual abordagem disse isso?"*).
- **Caderno Inteligente**: anotações pessoais (com impressão/PDF), questões favoritadas e fila SRS dos últimos 30 erros ativos (com limpeza automática ao dominar).
- **Biblioteca Aprofundada**: modos *Reduzido* e *Completo*, diagramas visuais, comparador clínico *"1 Situação, 6 Olhares"*, glossário descomplicado e referências bibliográficas.
- **Gamificação & Personalização**: **27 Missões Diárias** rotativas (Fácil/Média/Difícil), **35 Conquistas**, **Mapa de Domínio por Eixo**, **Foco de Estudo + Abordagem**, foto de perfil da galeria, **5 paletas de cor**, modo noturno e recursos de acessibilidade.

---

## Como executar localmente

Como o projeto é 100% estático:
1. Clone ou baixe o repositório.
2. Sirva a pasta com qualquer servidor estático simples (ou abra `index.html`):
   - Python: `python -m http.server 8765`
   - Node: `npx serve .`
3. Acesse `http://localhost:8765/`.

---

## Estrutura do Projeto

- `index.html` — página principal e metadados SEO/Open Graph
- `css/base.css`, `css/components.css`, `css/views.css` — estilos modulares, paletas, tema noturno e folha `@media print`
- `js/engine.js`, `js/auth.js`, `js/loader.js`, `js/i18n.js`, `js/i18n_content.js`, `js/app.js` — motor adaptativo, sincronização Supabase, carregamento sob demanda e traduções
- `js/views/` — telas modulares (Início, Trilhas, Praticar, Caderno, Simulado, Quiz, Biblioteca, Perfil, Configurações e Onboarding)
- `js/data/` e `js/data/expansions/` — bancos de questões (8.550 MCQs), 55 casos clínicos, itens interativos e biblioteca completa (`js/data/library/`)
- `scripts/validate_questions.ps1` — validador automatizado de integridade do banco de questões
