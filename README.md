# PsicoQuest

Plataforma web gamificada para estudos de Psicologia em português (`pt-BR`), 100% estática (HTML5, CSS3 e JavaScript puro sem dependências externas).

## Conteúdo da Plataforma
- **19 áreas da Psicologia** organizadas em 4 grandes grupos (Abordagens Clínicas, Bases & Desenvolvimento, Clínica/Saúde/Avaliação e Contextos & Instituições)
- **171 níveis** (Teorias, Fases do Desenvolvimento e Problemas Específicos)
- **4.104 questões objetivas** calibradas psicometricamente (`1.368 fáceis`, `1.368 médias`, `1.368 difíceis`)
- **284 questões Verdadeiro ou Falso**, **102 de Ligar Colunas**, **15 Casos Clínicos** e **62 Mito ou Verdade**
- **Biblioteca aprofundada** com 798 conceitos e 1.022 referências bibliográficas (livros clássicos, artigos científicos e normativas do CFP/SUS/SUAS)
- **Modos de estudo**: Trilhas, Desafio Diário, Modo Relâmpago (1 min), Revisão Espaçada (SRS), Simulado e Caderno de Estudos (erros, favoritos e anotações)

## Como executar em qualquer dispositivo
Como o projeto não precisa de backend nem build:
1. **Direto no navegador**: abra o arquivo `index.html`.
2. **Servidor local simples** (opcional):
   - Com Python: `python -m http.server 8765`
   - Com Node/npx: `npx serve .`
   - Acesse `http://localhost:8765/`.

## Estrutura do Projeto
- `index.html` — página principal
- `css/` — estilos e temas
- `js/data/` — bancos de questões (35 arquivos de MCQs + V/F, ligar colunas, casos, mitos)
- `js/data/library/` — biblioteca teórica completa e diagramas
- `js/` — motor do jogo, interface, perfis, conquistas e caderno de estudos
