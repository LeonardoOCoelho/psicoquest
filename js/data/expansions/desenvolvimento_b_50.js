(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. TERCEIRA INFÂNCIA / IDADE ESCOLAR 6–11 ANOS (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("des-fase-terceira-infancia", [
    {
      id: "des-fase-terceira-infancia-e01",
      difficulty: "facil",
      question: "Durante a terceira infância (6 a 11 anos), ocorre um marco odontológico visível que acompanha o crescimento facial lento e constante descrito por Papalia e Martorell. Qual é esse marco?",
      options: [
        "O surgimento tardio dos primeiros dentes decíduos apenas após o início da escolarização formal aos sete anos.",
        "A perda gradual dos dentes decíduos (de leite) a partir dos 6 anos, substituídos progressivamente pelos permanentes.",
        "A interrupção completa da mineralização óssea maxilar até o início do estirão puberal da adolescência.",
        "A troca simultânea de toda a arcada dentária em um único semestre entre o quinto e o sexto ano de vida."
      ],
      correctIndex: 1,
      explanation: "Segundo Papalia e Martorell, a queda dos dentes de leite inicia-se tipicamente por volta dos 6 anos, com substituição média de cerca de quatro dentes por ano ao longo dos cinco anos seguintes. Esse processo acompanha o alongamento gradual da face e exige cuidados preventivos em saúde bucal."
    },
    {
      id: "des-fase-terceira-infancia-e02",
      difficulty: "facil",
      question: "No recreio escolar, crianças de 7 a 10 anos frequentemente envolvem-se em lutas de brincadeira, empurrões simulados e perseguições risonhas ('brincar turbulento' ou rough-and-tumble play). Como Papalia e Martorell interpretam essa conduta?",
      options: [
        "Como indicador confiável de transtorno de conduta agressiva que demanda interrupção punitiva imediata.",
        "Como regressão motora à primeira infância causada pela ausência de regras claras nos esportes escolares.",
        "Como atividade adaptativa universal que exercita força, habilidades sociais, limites físicos e avaliação de domínio.",
        "Como comportamento exclusivo de crianças rejeitadas pelos pares que não compreendem combinados coletivos."
      ],
      correctIndex: 2,
      explanation: "Papalia e Martorell destacam que o brincar turbulento atinge seu auge na terceira infância e distingue-se da agressão real por sorrisos, alternância de papéis e manutenção da amizade após o jogo. Evolutivamente, favorece o desenvolvimento muscular, a regulação de impulsos e a leitura de sinais sociais."
    },
    {
      id: "des-fase-terceira-infancia-e03",
      difficulty: "facil",
      question: "No estágio operatório concreto descrito por Jean Piaget e retomado por Papalia e Martorell, qual tipo de raciocínio lógico é mais facilmente dominado pela criança de 7 a 10 anos?",
      options: [
        "O raciocínio indutivo, que parte de observações particulares concretas para formular conclusões gerais aproximadas.",
        "O raciocínio hipotético-dedutivo puro, que opera sobre premissas verbais contrafactuais sem apoio concreto.",
        "O raciocínio transdutivo mágico, que liga dois eventos simultâneos sem qualquer relação causal real.",
        "O raciocínio pós-formal dialético, que integra contradições filosóficas e relativismo ético em dilemas adultos."
      ],
      correctIndex: 0,
      explanation: "Piaget observou que crianças no estágio operatório concreto utilizam com segurança o raciocínio indutivo ('meu cachorro late e o do vizinho também, logo cachorros latem'), enquanto o raciocínio dedutivo puramente abstrato só se consolida plenamente no estágio operatório formal. A transdução pertence à fase pré-operatória."
    },
    {
      id: "des-fase-terceira-infancia-e04",
      difficulty: "facil",
      question: "Em comparação com a segunda infância, qual avanço no raciocínio espacial permite a uma criança de 9 anos ir sozinha da escola até a casa de um amigo próximo e estimar distâncias?",
      options: [
        "O domínio precoce de geometria tridimensional abstrata sem necessidade de pontos de referência visuais.",
        "A substituição da experiência concreta de caminhar pelo bairro por coordenadas cartográficas exclusivamente verbais.",
        "A eliminação completa da dependência de marcos físicos locais já no início do primeiro ano escolar.",
        "A capacidade de construir mapas mentais coerentes, coordenar pontos de referência e estimar tempo e distância."
      ],
      correctIndex: 3,
      explanation: "Na terceira infância, conforme Papalia e Martorell, a descentração espacial operatória concreta permite integrar relações entre múltiplos pontos de referência, calcular trajetos de ida e volta e usar mapas simples. A familiaridade prática com o ambiente potencializa significativamente essa competência."
    },
    {
      id: "des-fase-terceira-infancia-e05",
      difficulty: "facil",
      question: "Durante uma aula movimentada, uma aluna de 9 anos consegue concentrar-se na explicação da professora e ignorar conversas paralelas no corredor. Qual processo executivo amadurecido explica essa capacidade?",
      options: [
        "Memória icônica imediata, que retém estímulos visuais por frações de segundo sem filtragem consciente.",
        "Atenção dividida automática, que impede o cérebro escolar de selecionar apenas um foco relevante por vez.",
        "Atenção seletiva, sustentada pelo controle inibitório crescente que filtra estímulos irrelevantes à tarefa.",
        "Centração perceptiva, que restringe o foco da criança a uma única característica visual estática."
      ],
      correctIndex: 2,
      explanation: "Papalia e Martorell apontam o avanço da atenção seletiva como ganho central do processamento da informação na terceira infância: a maturação pré-frontal aprimora o controle inibitório, permitindo suprimir distratores e manter o foco em informações pertinentes às demandas escolares."
    },
    {
      id: "des-fase-terceira-infancia-e06",
      difficulty: "facil",
      question: "Qual é a estratégia de memória mais frequente e precocemente utilizada por crianças escolares (e até por pré-escolares) no contexto do desenvolvimento da metamemória descrito por Papalia e Martorell?",
      options: [
        "Auxiliares externos de memória, como anotar tarefas na agenda, fazer listas ou deixar o caderno na mochila.",
        "Elaboração semântica complexa, criando metáforas abstratas para encadear conceitos científicos extensos.",
        "Organização taxonômica hierárquica espontânea, empregada com eficiência plena já aos cinco anos de idade.",
        "Revisão sistemática espaçada em calendários digitais sem qualquer lembrete ou mediação de adultos."
      ],
      correctIndex: 0,
      explanation: "O recurso a auxiliares externos (listas, bilhetes, colocar o livro junto à porta) é a estratégia mnemônica mais comum e acessível no início da idade escolar, antecedendo o uso maduro e espontâneo de estratégias internas mais exigentes como organização categorial e elaboração."
    },
    {
      id: "des-fase-terceira-infancia-e07",
      difficulty: "facil",
      question: "No desenvolvimento da linguagem durante a terceira infância (6 a 11 anos), qual progresso sintático e semântico diferencia a criança escolar da criança pré-escolar?",
      options: [
        "A criança escolar passa a utilizar frases telegráficas curtas para economizar esforço na comunicação oral.",
        "A criança compreende múltiplos sentidos das palavras, metáforas simples e estruturas complexas como voz passiva.",
        "A expansão vocabular estaciona por volta dos 7 anos, dando lugar exclusivamente ao aprendizado da ortografia.",
        "A sobrerregularização de verbos irregulares atinge seu pico máximo apenas aos 10 anos de idade."
      ],
      correctIndex: 1,
      explanation: "Segundo Papalia e Martorell, na idade escolar a criança amplia rapidamente o vocabulário, capta ambiguidades lexicais e trocadilhos (como 'banco' de sentar ou instituição financeira) e domina gradualmente construções sintáticas sofisticadas, incluindo voz passiva e orações subordinadas."
    },
    {
      id: "des-fase-terceira-infancia-e08",
      difficulty: "facil",
      question: "Na terceira infância, como costuma organizar-se espontaneamente o convívio social entre pares no ambiente escolar, segundo dados revisados por Papalia e Martorell?",
      options: [
        "Em grupos predominantemente mistos voltados precocemente à experimentação de namoros diádicos estáveis.",
        "Em interações centradas quase exclusivamente em adultos, com forte redução do tempo livre com colegas.",
        "Em redes totalmente fluidas sem qualquer critério de afinidade, proximidade ou semelhança de interesses.",
        "Em grupos segregados por gênero, com meninos e meninas preferindo frequentemente pares do mesmo sexo."
      ],
      correctIndex: 3,
      explanation: "Papalia e Martorell destacam que a segregação espontânea por gênero é marcante na terceira infância, contribuindo para o treino de habilidades de interação, estilos de brincadeira e consolidação de papéis sociais antes da maior integração em grupos mistos na adolescência."
    },
    {
      id: "des-fase-terceira-infancia-e09",
      difficulty: "facil",
      question: "Segundo Erik Erikson e pesquisas sobre autoestima na terceira infância (Susan Harter; Papalia & Martorell), qual fator mais fortalece uma autoestima saudável durante a idade escolar?",
      options: [
        "A percepção de competência real em áreas valorizadas pela criança aliada ao apoio social de pais e pares.",
        "Elogios constantes e genéricos desvinculados do esforço real para evitar qualquer contato com erros escolares.",
        "A manutenção da visão global inflada da pré-escola, impedindo comparações sociais com os colegas de turma.",
        "A competição individual rigorosa em que apenas o primeiro colocado recebe reconhecimento emocional dos adultos."
      ],
      correctIndex: 0,
      explanation: "Para Erikson (crise produtividade vs. inferioridade) e Susan Harter, a autoestima escolar consolida-se na confluência entre senso genuíno de competência nas áreas que a criança considera importantes e aprovação afetiva de figuras significativas, não em elogios vazios."
    },
    {
      id: "des-fase-terceira-infancia-e10",
      difficulty: "medio",
      question: "Uma criança de 8 anos já compreende que um objeto grande de isopor pode pesar menos que uma pedra pequena e resolve contas simples usando contagem mental ('seguir contando a partir do maior número'). Esses avanços exemplificam:",
      options: [
        "Centração numérica e realismo mágico, ainda dependentes da contagem concreta nos dedos das mãos.",
        "Raciocínio combinatório formal e manipulação algébrica de variáveis abstratas sem suporte visual.",
        "Raciocínio causal mais preciso sobre atributos físicos e domínio progressivo da estimativa e aritmética mental.",
        "Deficiência de mediação cognitiva, pois a criança abandona estratégias concretas antes de dominá-las."
      ],
      correctIndex: 2,
      explanation: "Papalia e Martorell salientam que, no estágio operatório concreto, a criança descobre relações causais mais realistas (diferenciando tamanho de peso) e aprimora o raciocínio matemático, passando da contagem total para estratégias como 'contar a partir do maior' e estimar magnitudes numa reta numérica mental."
    },
    {
      id: "des-fase-terceira-infancia-e11",
      difficulty: "medio",
      question: "Nos estudos sobre desenvolvimento de estratégias mnemônicas na terceira infância, como se diferencia a 'deficiência de produção' da 'deficiência de mediação'?",
      options: [
        "Na deficiência de produção a criança cria estratégias excessivas; na de mediação recusa ajuda docente.",
        "Na deficiência de mediação a criança usa bem a estratégia sozinha; na de produção só aprende após os 12 anos.",
        "Ambas descrevem a mesma incapacidade definitiva de reter listas verbais na memória de curto prazo escolar.",
        "Na deficiência de produção não gera a estratégia sozinha mas beneficia-se se ensinada; na de mediação nem com instrução melhora."
      ],
      correctIndex: 3,
      explanation: "A sequência clássica em metamemória (Flavell) avança da deficiência de mediação (mesmo instruída, a estratégia não ajuda ainda) para a deficiência de produção (não usa espontaneamente, mas lucra quando orientada), depois utilização e, enfim, uso maduro e eficaz na terceira infância."
    },
    {
      id: "des-fase-terceira-infancia-e12",
      difficulty: "medio",
      question: "Ao avaliar modelos educacionais para crianças bilíngues na idade escolar, qual abordagem recebe maior apoio nas evidências revisadas por Papalia e Martorell?",
      options: [
        "A aprendizagem em dois idiomas (imersão dual), que valoriza a língua materna junto à segunda língua e favorece a flexibilidade cognitiva.",
        "A imersão exclusiva imediata na língua majoritária com proibição da língua de origem, pois o bilinguismo causa atraso permanente.",
        "O adiamento do contato com uma segunda língua até o ensino médio para não confundir a decodificação fonêmica inicial.",
        "O ensino puramente oral da língua materna sem alfabetização formal em nenhum dos dois idiomas durante a idade escolar."
      ],
      correctIndex: 0,
      explanation: "Pesquisas revisadas por Papalia e Martorell refutam o mito de que o bilinguismo prejudique a cognição: programas de imersão dual preservam a identidade cultural, apoiam o rendimento acadêmico e frequentemente associam-se a ganhos em controle executivo e consciência metalinguística."
    },
    {
      id: "des-fase-terceira-infancia-e13",
      difficulty: "medio",
      question: "Por que psicólogos do desenvolvimento discutem os limites dos testes psicométricos tradicionais de QI (como as escalas Wechsler) ao avaliar crianças escolares de diferentes contextos culturais?",
      options: [
        "Porque esses testes não apresentam nenhuma correlação estatística com o desempenho escolar em língua e matemática.",
        "Porque itens verbais e referências acadêmicas podem refletir escolarização e repertório cultural, não apenas potencial bruto.",
        "Porque os escores de QI permanecem completamente instáveis de uma semana para outra durante a idade escolar.",
        "Porque testes padronizados avaliam exclusivamente criatividade artística e ignoram raciocínio lógico-verbal."
      ],
      correctIndex: 1,
      explanation: "Papalia e Martorell ressaltam que, embora testes como o WISC tenham validade preditiva para desempenho acadêmico, não existem instrumentos totalmente 'livres de cultura': diferenças socioeconômicas, linguísticas e de escolarização influenciam os escores, exigindo interpretação contextual e, por vezes, avaliação dinâmica (Vygotsky)."
    },
    {
      id: "des-fase-terceira-infancia-e14",
      difficulty: "medio",
      question: "Na visão piagetiana do raciocínio moral na terceira infância (aproximadamente 7 a 11 anos), qual avanço marca a transição da rigidez pré-escolar rumo à flexibilidade crescente?",
      options: [
        "A consolidação da justiça imanente, acreditando que acidentes físicos punem automaticamente desobediências.",
        "A rejeição total de combinados coletivos em favor de decisões individualistas baseadas em interesse próprio.",
        "A percepção de que regras são acordos modificáveis e que a intenção do agente pesa mais do que o dano material.",
        "A aplicação plena de princípios éticos pós-convencionais abstratos independentes das convenções do grupo."
      ],
      correctIndex: 2,
      explanation: "No segundo estágio moral piagetiano (flexibilidade crescente, 7–11 anos), impulsionado pela interação cooperativa com pares e pela descentração operatória concreta, a criança abandona a obediência cega à autoridade, passa a considerar intenções e, perto dos 11–12 anos, incorpora noções de equidade."
    },
    {
      id: "des-fase-terceira-infancia-e15",
      difficulty: "medio",
      question: "Nos estudos sociométricos clássicos sobre status entre pares na idade escolar (Coie, Dodge & Coppotelli), o que diferencia a criança 'negligenciada' da criança 'controversa'?",
      options: [
        "A negligenciada recebe muitas nomeações negativas; a controversa não recebe nenhuma indicação positiva nem negativa.",
        "A negligenciada recebe poucas nomeações (positivas ou negativas); a controversa recebe muitas indicações de ambos os tipos.",
        "Ambas sofrem rejeição unânime dos colegas e apresentam o mesmo perfil elevado de risco clínico na adolescência.",
        "A controversa é sempre tímida e invisível no pátio; a negligenciada lidera grupos por meio de agressão relacional."
      ],
      correctIndex: 1,
      explanation: "Na sociometria escolar, crianças negligenciadas recebem raras indicações de preferência ou rejeição (costumam ser quietas, mas nem sempre infelizes e frequentemente mudam de status), enquanto crianças controversas combinam traços pró-sociais/liderança com comportamentos disruptivos, despertando simultaneamente forte admiração e antipatia."
    },
    {
      id: "des-fase-terceira-infancia-e16",
      difficulty: "medio",
      question: "Ao esbarrar acidentalmente em um colega no corredor da escola, um menino de 9 anos reage com um soco certo de que o colega 'fez de propósito para provocá-lo'. Qual processo sociocognitivo (Dodge; Papalia & Martorell) opera nessa cena?",
      options: [
        "Agressão puramente instrumental, voltada apenas à posse imediata de um objeto escolar desejado.",
        "Descentração empática madura, que interpreta equívocos ambíguos com benefício da dúvida ao colega.",
        "Reversibilidade moral, que iguala a consequência física involuntária ao mérito de uma boa intenção.",
        "Viés de atribuição hostil, tendência a interpretar ações ambíguas ou acidentais de pares como ataque intencional."
      ],
      correctIndex: 3,
      explanation: "Kenneth Dodge demonstrou que crianças escolarmente agressivas e rejeitadas frequentemente apresentam viés de atribuição hostil: leem gestos neutros ou esbarrões acidentais como provocações deliberadas, retroalimentando ciclos de retaliação e exclusão no grupo de pares."
    },
    {
      id: "des-fase-terceira-infancia-e17",
      difficulty: "medio",
      question: "Na terceira infância, como Papalia e Martorell diferenciam o 'transtorno de ansiedade de separação' da 'fobia escolar' (recusa escolar ligada ao ambiente)?",
      options: [
        "Na ansiedade de separação o medo central é afastar-se dos cuidadores; na fobia escolar o temor foca aspectos da própria escola.",
        "A ansiedade de separação ocorre apenas em pré-escolares até 4 anos; a fobia escolar surge só no ensino médio.",
        "Ambas resultam exclusivamente de déficit intelectual não diagnosticado e resolvem-se mantendo a criança em casa.",
        "A fobia escolar indica ausência de vínculo com os pais; a ansiedade de separação caracteriza apego seguro elevado."
      ],
      correctIndex: 0,
      explanation: "Papalia e Martorell diferenciam a recusa escolar motivada pelo medo catastrófico de separar-se das figuras de apego (ansiedade de separação) da fobia escolar propriamente dita, vinculada a fatores escolares reais ou temidos (bullying, professor rígido, exposição social). Evitar a escola prolongadamente agrava ambos os quadros."
    },
    {
      id: "des-fase-terceira-infancia-e18",
      difficulty: "medio",
      question: "Sobre sono e saúde física na terceira infância (6 a 11 anos), qual relação as pesquisas revisadas por Papalia e Martorell confirmam?",
      options: [
        "A necessidade diária de sono cai para 6 a 7 horas aos 8 anos, liberando tempo noturno para telas educativas.",
        "Problemas de sono na idade escolar afetam apenas o crescimento estatural, sem interferir na aprendizagem.",
        "Crianças escolares ainda precisam de cerca de 9 a 11 horas de sono; sua privação prejudica atenção, humor e memória.",
        "A prática de esportes organizados deve substituir totalmente o brincar livre para acelerar o amadurecimento motor."
      ],
      correctIndex: 2,
      explanation: "Na terceira infância, o sono adequado (cerca de 9–11 horas por noite) é vital para consolidação mnemônica, regulação emocional e atenção em sala; televisores ou telas no quarto e rotinas irregulares associam-se a pior desempenho acadêmico e maior irritabilidade."
    },
    {
      id: "des-fase-terceira-infancia-e19",
      difficulty: "dificil",
      question: "Em exames de neuroimagem longitudinal citados por Papalia e Martorell, qual padrão de maturação cerebral caracteriza especificamente a terceira infância?",
      options: [
        "Expansão contínua da espessura da substância cinzenta em todo o córtex acompanhada de queda da substância branca.",
        "Perda gradual de densidade de substância cinzenta (poda seletiva) combinada a aumento de substância branca (mielinização).",
        "Conclusão definitiva da maturação do córtex pré-frontal dorsolateral aos 9 anos, igualando o controle adulto.",
        "Aumento súbito da poda no cerebelo sem alterações mensuráveis na conectividade do corpo caloso ou lobo parietal."
      ],
      correctIndex: 1,
      explanation: "Estudos longitudinais (como os de Giedd/NIMH revisados por Papalia & Martorell) mostram que o cérebro escolar torna-se mais eficiente pela poda de sinapses pouco usadas (afinamento da substância cinzenta em ondas parietais/frontais) somada à intensa mielinização (aumento da substância branca e do corpo caloso)."
    },
    {
      id: "des-fase-terceira-infancia-e20",
      difficulty: "dificil",
      question: "O que evidencia o chamado 'efeito Flynn' observado internacionalmente ao longo do século XX na avaliação intelectual de crianças e jovens em idade escolar?",
      options: [
        "A queda progressiva das pontuações médias de QI a cada geração em decorrência da escolarização em massa.",
        "A comprovação de que o QI infantil é determinado em 100% pela hereditariedade sem influência ambiental.",
        "O aumento exclusivo da memória mecânica decorada sem modificação em testes de raciocínio fluido abstrato.",
        "O aumento geracional substancial nos escores médios de QI, apontando forte impacto de nutrição, escola e estímulos."
      ],
      correctIndex: 3,
      explanation: "James Flynn documentou ganhos médios expressivos nos testes de QI (sobretudo em raciocínio abstrato/fluido) entre gerações num intervalo curto demais para mudança genética. Isso reforça a tese de Papalia e Martorell sobre o peso da escolarização, saúde, nutrição e ambientes cognitivamente complexos."
    },
    {
      id: "des-fase-terceira-infancia-e21",
      difficulty: "dificil",
      question: "Como a psicologia do desenvolvimento contemporânea (Papalia & Martorell) define a dislexia do desenvolvimento identificada tipicamente na terceira infância?",
      options: [
        "Transtorno neurobiológico específico da leitura ligado sobretudo a déficit no processamento fonológico, compatível com inteligência média ou alta.",
        "Problema puramente oftalmológico de inversão visual de letras que se resolve integralmente com lentes coloridas.",
        "Sinal inequívoco de deficiência intelectual global incompatível com bom desempenho em raciocínio lógico ou oral.",
        "Consequência direta e exclusiva de falta de motivação familiar, desaparecendo espontaneamente sem intervenção fonológica."
      ],
      correctIndex: 0,
      explanation: "Evidências neurocognitivas revisadas por Papalia e Martorell demonstram que a dislexia decorre principalmente de dificuldades no processamento fonológico (segmentar e conectar sons às letras), ocorrendo apesar de instrução adequada e inteligência preservada, e respondendo melhor à intervenção fonológica sistemática precoce."
    },
    {
      id: "des-fase-terceira-infancia-e22",
      difficulty: "dificil",
      question: "Aos 9 anos, uma criança recebe um presente de aniversário de que não gostou, mas sorri e agradece à tia, explicando depois à mãe: 'Fiquei chateada, mas não quis deixá-la triste'. Qual avanço socioemocional da terceira infância isso ilustra?",
      options: [
        "Supressão emocional patológica típica de crianças criadas em ambientes familiares negligentes.",
        "Hipocrisia aparente adolescente, caracterizada pelo contraste entre ideais abstratos e práticas diárias.",
        "Compreensão de emoções mistas e domínio consciente das regras culturais de exibição emocional (display rules).",
        "Incapacidade pré-operatória de reconhecer simultaneamente dois estados afetivos ligados ao mesmo evento."
      ],
      correctIndex: 2,
      explanation: "Na terceira infância, conforme Papalia e Martorell, a criança passa a reconhecer que uma situação pode despertar emoções simultâneas e conflitantes e distingue o sentimento interno da expressão externa, aplicando voluntariamente regras culturais de exibição emocional motivadas por empatia."
    },
    {
      id: "des-fase-terceira-infancia-e23",
      difficulty: "dificil",
      question: "Nas pesquisas sobre pobreza crônica e desenvolvimento na idade escolar revisadas por Papalia e Martorell, qual mecanismo explica com maior precisão o impacto da privação econômica sobre a criança?",
      options: [
        "A pobreza prejudica exclusivamente a nutrição física, sem repercussão alguma sobre a dinâmica emocional familiar.",
        "O efeito é puramente genético e mantém-se inalterado mesmo quando políticas de renda reduzem o estresse parental.",
        "Crianças escolares de baixa renda não apresentam capacidade de resiliência independentemente do vínculo familiar.",
        "A pobreza atua de modo indireto ao elevar o estresse parental e fragilizar a consistência disciplinar e os recursos escolares."
      ],
      correctIndex: 3,
      explanation: "O modelo de estresse familiar (Conger; McLoyd; Papalia & Martorell) evidencia que a pobreza persistente prejudica o desenvolvimento infantil sobretudo por sobrecarregar emocionalmente os cuidadores, elevar conflitos e limitar acesso a escolas seguras e estímulos — efeito fortemente amortecido por parentalidade acolhedora e redes de suporte."
    },
    {
      id: "des-fase-terceira-infancia-e24",
      difficulty: "dificil",
      question: "Ao examinar o papel dos jogos com regras (como pega-pega estruturado, bola de gude ou jogos de tabuleiro) na terceira infância, qual contribuição desenvolvimental Jean Piaget destacou?",
      options: [
        "Eles retardam o abandono do egocentrismo porque obrigam a criança a obedecer passivamente a árbitros adultos.",
        "A negociação horizontal de regras entre pares promove reciprocidade, descentração e passagem à autonomia moral.",
        "Eles substituem a necessidade de operações lógicas concretas ao estimular apenas memorização motora.",
        "A competição em jogos com regras na idade escolar compromete inevitavelmente a formação de amizades íntimas."
      ],
      correctIndex: 1,
      explanation: "Em 'O Juízo Moral na Criança' (1932), Piaget analisou como os jogos com regras entre escolares de 7 a 11 anos exigem cooperar entre iguais, debater combinados e respeitar decisões consensuais — motor essencial da transição da heteronomia baseada na autoridade adulta para a moralidade autônoma."
    },
    {
      id: "des-fase-terceira-infancia-e25",
      difficulty: "dificil",
      question: "Diante de uma nota baixa em matemática, Sofia (10 anos) pensa 'eu sou burra e nunca vou aprender' e desiste de tentar; já Pedro pensa 'preciso mudar meu jeito de estudar e pedir ajuda'. Como Carol Dweck (e estudos sobre a crise diligência vs. inferioridade) analisa esse contraste?",
      options: [
        "Sofia exibe padrão de desamparo aprendido ligado a mentalidade fixa; Pedro demonstra orientação para domínio e esforço.",
        "Sofia manifesta autoavaliação realista madura; Pedro manifesta ilusão egocêntrica típica da pré-escola.",
        "Ambos os padrões refletem apenas diferenças herdadas de velocidade de processamento sem relação com feedbacks adultos.",
        "Pedro apresenta deficiência de utilização estratégica; Sofia apresenta alta autoeficácia acadêmica preventiva."
      ],
      correctIndex: 0,
      explanation: "Os estudos de Carol Dweck sobre atribuição de sucesso e fracasso na idade escolar mostram que elogiar traços fixos ('você é genial') favorece vulnerabilidade ao desamparo diante de erros, enquanto valorizar estratégias e esforço promove orientação para domínio (mastery orientation), fortalecendo a virtude da competência em Erikson."
    },
    {
      id: "des-fase-terceira-infancia-e26",
      difficulty: "dificil",
      question: "De acordo com metanálises sobre prevenção do bullying na idade escolar (Olweus; Papalia & Martorell), qual estratégia escolar demonstra maior eficácia sustentada?",
      options: [
        "Mediar encontros forçados de reconciliação imediata apenas entre agressor e vítima como se fossem iguais.",
        "Aplicar suspensões punitivas isoladas sem trabalhar o clima escolar nem envolver espectadores e famílias.",
        "Intervenções sistêmicas em toda a escola, envolvendo regras claras, supervisão, famílias e ativação pró-social dos espectadores.",
        "Instruir a vítima a enfrentar fisicamente o agressor para restaurar equilíbrio de poder sem envolver docentes."
      ],
      correctIndex: 2,
      explanation: "Como o bullying envolve desequilíbrio de poder e é frequentemente reforçado pela plateia de colegas, mediações simétricas simples e punições isoladas falham. Programas sistêmicos (como o Olweus Bullying Prevention Program) modificam normas do grupo, capacitam professores e transformam espectadores em defensores pró-sociais."
    }
  ]);

  // =========================================================================
  // 2. ADOLESCÊNCIA 11–20 ANOS (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("des-fase-adolescencia", [
    {
      id: "des-fase-adolescencia-e01",
      difficulty: "facil",
      question: "Como ocorre tipicamente o estirão de crescimento puberal em meninas e meninos segundo os dados apresentados por Papalia e Martorell?",
      options: [
        "Inicia-se simultaneamente aos 14 anos em ambos os sexos, produzindo crescimento simétrico imediato de tronco e membros.",
        "Começa cerca de dois anos mais cedo nos meninos, razão pela qual eles costumam ser mais altos aos 11 anos.",
        "Atinge seu pico apenas aos 19 anos na maioria dos jovens, após a conclusão da maturação reprodutiva completa.",
        "Começa em média cerca de dois anos mais cedo nas meninas (~9,5–10 anos) do que nos meninos (~12 anos), com assincronia inicial."
      ],
      correctIndex: 3,
      explanation: "Segundo Papalia e Martorell, o estirão puberal inicia-se antes nas meninas (por isso elas costumam ser temporariamente mais altas que os meninos entre 11 e 13 anos). Além disso, mãos, pés e pernas crescem antes do tronco, gerando a desarmonia ou assincronia corporal transitória."
    },
    {
      id: "des-fase-adolescencia-e02",
      difficulty: "facil",
      question: "O que indica a chamada 'tendência secular' documentada por Papalia e Martorell no estudo histórico da puberdade ao longo do último século?",
      options: [
        "O atraso progressivo da idade da menarca e da estatura média em países industrializados nas últimas décadas.",
        "A antecipação gradual do início da puberdade e o aumento da estatura média adulta, ligados à melhor nutrição e saúde.",
        "A eliminação completa de diferenças individuais na idade de início da gonadarca em populações urbanas.",
        "A mudança exclusiva na duração do ensino médio sem alterações fisiológicas mensuráveis na maturação sexual."
      ],
      correctIndex: 1,
      explanation: "A tendência secular refere-se a transformações observadas ao longo de várias gerações: melhorias sanitárias, controle de infecções e maior disponibilidade calórica levaram à antecipação da menarca (de cerca de 15–16 anos no século XIX para cerca de 12–13 anos) e ao ganho de estatura média."
    },
    {
      id: "des-fase-adolescencia-e03",
      difficulty: "facil",
      question: "Na caracterização das formas imaturas do pensamento adolescente propostas por David Elkind (1967), o que manifesta a 'tendência à discussão' e a 'busca de falhas em figuras de autoridade'?",
      options: [
        "O exercício entusiástico do novo raciocínio formal abstrato, confrontando o mundo ideal com as imperfeições dos adultos.",
        "A perda súbita da empatia cognitiva causada pela poda sináptica precoce do sistema límbico na puberdade.",
        "A ausência completa de vínculo afetivo com pais e professores que caracteriza a ruptura universal da adolescência.",
        "O retorno funcional ao animismo pré-operatório diante da recusa de aceitar regras escolares básicas."
      ],
      correctIndex: 0,
      explanation: "David Elkind identificou seis traços de imaturidade cognitiva ligados à recém-adquirida abstração formal: o adolescente descobre o prazer de testar argumentos (tendência à discussão) e compara figuras reais de autoridade a ideais perfeitos, encontrando facilmente contradições nos adultos."
    },
    {
      id: "des-fase-adolescencia-e04",
      difficulty: "facil",
      question: "Um adolescente de 15 anos demora muito para decidir que roupa vestir ou qual atividade extracurricular escolher porque imagina simultaneamente dezenas de cenários possíveis. Segundo David Elkind, qual característica cognitiva isso expressa?",
      options: [
        "Hipocrisia aparente, pois ele critica escolhas dos colegas enquanto adota comportamentos contraditórios.",
        "Fábula pessoal, pois ele acredita que sua indecisão jamais foi experimentada por nenhum outro ser humano.",
        "Indecisão adolescente, ligada à dificuldade de escolher quando a mente passa a conceber múltiplas alternativas ao mesmo tempo.",
        "Difusão identitária crônica, caracterizada pela recusa total de refletir sobre qualquer escolha cotidiana."
      ],
      correctIndex: 2,
      explanation: "Para David Elkind, a capacidade recém-conquistada de manter muitas possibilidades simultaneamente na mente (própria do estágio operatório formal) ainda carece de estratégias práticas de filtragem, gerando indecisão acentuada até mesmo em escolhas triviais."
    },
    {
      id: "des-fase-adolescencia-e05",
      difficulty: "facil",
      question: "Na teoria do desenvolvimento moral de Lawrence Kohlberg, qual critério orienta os dois estágios do Nível Pré-Convencional (Estágios 1 e 2)?",
      options: [
        "A adesão consciente ao contrato social democrático e aos direitos humanos universais acima das leis locais.",
        "A busca pela manutenção da ordem institucional e pelo cumprimento rigoroso dos deveres cívicos formais.",
        "O cuidado relacional empático voltado a equilibrar necessidades próprias e responsabilidades afetivas.",
        "O controle externo por consequências imediatas: evitar punições (Estágio 1) e satisfazer interesses e trocas próprias (Estágio 2)."
      ],
      correctIndex: 3,
      explanation: "No nível pré-convencional de Kohlberg, as normas ainda são externas ao sujeito: no Estágio 1 age-se para escapar de castigos e obedecer à autoridade; no Estágio 2 prevalece o propósito instrumental ('você me ajuda e eu te ajudo'). Os níveis convencional e pós-convencional internalizam regras sociais e princípios éticos."
    },
    {
      id: "des-fase-adolescencia-e06",
      difficulty: "facil",
      question: "No dilema de Heinz de Lawrence Kohlberg, uma adolescente de 13 anos argumenta: 'Ele deveria roubar o remédio porque um bom marido faz tudo para salvar a esposa e as pessoas o julgariam mal se não fizesse'. Essa justificativa exemplifica:",
      options: [
        "O Estágio 1 (orientação para punição e obediência), centrado no medo de ser preso pela polícia.",
        "O Estágio 3 (manutenção de relações mútuas e aprovação dos outros — 'bom menino/boa menina'), do nível convencional.",
        "O Estágio 5 (contrato social e direitos individuais), do nível pós-convencional.",
        "O Estágio 6 (princípios éticos universais autônomos), independente do julgamento da comunidade."
      ],
      correctIndex: 1,
      explanation: "No Estágio 3 de Kohlberg (início do nível convencional, muito frequente na adolescência inicial), o julgamento moral baseia-se em corresponder às expectativas de papel social ('bom marido', 'boa filha'), preservar confiança interpessoal e conquistar a aprovação de pessoas próximas."
    },
    {
      id: "des-fase-adolescencia-e07",
      difficulty: "facil",
      question: "Nos quatro estados de identidade sistematizados por James Marcia (1966), qual configuração define o estado de 'Conquista da Identidade' (Identity Achievement)?",
      options: [
        "Compromisso firme com escolhas ocupacionais e ideológicas estabelecido após um período ativo de exploração pessoal.",
        "Compromisso precoce e inquestionado com planos familiares assumidos sem atravessar crise ou busca de alternativas.",
        "Exploração intensa e ansiosa de valores e carreiras sem ainda firmar qualquer compromisso coerente.",
        "Ausência simultânea de reflexão exploratória e de definição de metas pessoais ou valores centrais."
      ],
      correctIndex: 0,
      explanation: "Para James Marcia, a Conquista da Identidade reúne presença de crise/exploração prévia e presença de compromisso autêntico, associando-se a maior autoestima, flexibilidade cognitiva e maturidade moral. As outras três opções descrevem, respectivamente, outorga/execução, moratória e difusão."
    },
    {
      id: "des-fase-adolescencia-e08",
      difficulty: "facil",
      question: "Como tendem a transformar-se as relações entre irmãos durante a adolescência segundo pesquisas revisadas por Papalia e Martorell?",
      options: [
        "Tornam-se mais conflituosas e hierárquicas a cada ano, rompendo o contato afetivo antes da maioridade.",
        "Substituem totalmente a necessidade de amizades escolares devido à queda na busca por grupos de pares.",
        "Tornam-se menos intensas no tempo diário, porém gradualmente mais igualitárias e menos assimétricas que na infância.",
        "Mantêm o padrão exato da terceira infância, no qual o irmão mais velho exerce autoridade parental constante."
      ],
      correctIndex: 2,
      explanation: "Papalia e Martorell apontam que, à medida que os adolescentes ganham autonomia e investem em pares fora de casa, passam menos tempo juntos com os irmãos; todavia, o desequilíbrio de poder diminui e o vínculo tende a ficar mais igualitário e cooperativo ao final da adolescência."
    },
    {
      id: "des-fase-adolescencia-e09",
      difficulty: "facil",
      question: "Qual avanço no domínio da linguagem na adolescência descrito por Papalia e Martorell reflete diretamente a chegada do pensamento operatório formal?",
      options: [
        "A aquisição inicial de sentenças simples com sujeito, verbo e objeto sem erros de concordância.",
        "A compreensão e o uso fluente de conceitos abstratos, ironia sofisticada, metáforas e adaptação de registros sociais.",
        "A redução drástica do vocabulário formal substituído integralmente por gírias que impedem leitura escolar.",
        "O surgimento do mapeamento rápido para nomear objetos concretos presentes no campo perceptivo imediato."
      ],
      correctIndex: 1,
      explanation: "Com o pensamento abstrato e a maior tomada de perspectiva social, o vocabulário adolescente alcança dezenas de milhares de termos abstratos (justiça, liberdade, paradoxo), permitindo manejar ironia, sarcasmo, debate argumentativo e adaptar o discurso conforme interlocutores (pais, professores, amigos)."
    },
    {
      id: "des-fase-adolescencia-e10",
      difficulty: "medio",
      question: "Qual sinal hormonal e metabólico desempenha papel-chave na ativação do hipotálamo (GnRH) que dispara a gonadarca na puberdade, segundo Papalia e Martorell?",
      options: [
        "O acúmulo de níveis críticos do hormônio leptina (ligado à gordura corporal) e a ação da kisspeptina no eixo HHG.",
        "A interrupção súbita da secreção de hormônio do crescimento (GH) pela hipófise anterior aos dez anos.",
        "A queda abrupta da melatonina diurna substituída pela prolactina no sistema nervoso periférico.",
        "O bloqueio completo dos andrógenos adrenais (DHEA) que encerra a fase pré-puberal da adrenarca."
      ],
      correctIndex: 0,
      explanation: "Papalia e Martorell descrevem que o acúmulo suficiente de leptina (secretada pelo tecido adiposo) sinaliza ao cérebro reserva energética adequada para a reprodução, interagindo com a proteína kisspeptina para disparar GnRH no hipotálamo e os hormônios hipofisários LH e FSH sobre ovários e testículos."
    },
    {
      id: "des-fase-adolescencia-e11",
      difficulty: "medio",
      question: "No enfoque do processamento da informação na adolescência, Papalia e Martorell distinguem 'mudanças estruturais' de 'mudanças funcionais'. Qual alternativa diferencia corretamente ambos os processos?",
      options: [
        "Mudanças estruturais são alterações de humor hormonal; mudanças funcionais são escolhas de carreira profissional.",
        "Mudanças funcionais restringem-se ao aumento físico da massa encefálica; estruturais referem-se às gírias juvenis.",
        "Ambas desaparecem ao final da terceira infância porque a memória de trabalho atinge seu teto aos 10 anos.",
        "Estruturais envolvem expansão da memória de trabalho e da base de conhecimento; funcionais envolvem agilidade na obtenção e uso de informações."
      ],
      correctIndex: 3,
      explanation: "No processamento da informação adolescente (Papalia & Martorell), mudanças estruturais incluem ampliação da capacidade da memória de trabalho e crescimento dos conhecimentos declarativo, procedimental e conceitual na memória de longo prazo; já mudanças funcionais abrangem ganhos contínuos em velocidade de processamento, controle inibitório e tomada de decisão."
    },
    {
      id: "des-fase-adolescencia-e12",
      difficulty: "medio",
      question: "Como a psicologia do desenvolvimento (Papalia & Martorell) interpreta o chamado 'pubileto' — o dialeto social repleto de gírias e expressões próprias criado por grupos adolescentes?",
      options: [
        "Como deterioração irreversível da norma culta associada a déficit na memória semântica escolar.",
        "Como ferramenta de coesão grupal, diferenciação geracional e afirmação identitária em constante renovação.",
        "Como sintoma clínico de isolamento comunicativo que impede a compreensão de metáforas abstratas.",
        "Como repetição passiva de vocabulário infantil preservado desde o período pré-escolar."
      ],
      correctIndex: 1,
      explanation: "O pubileto cumpre função psicossocial ativa na adolescência: fortalece o sentimento de pertencimento ao grupo de pares, marca fronteiras em relação ao mundo adulto e evidencia criatividade linguística — coexistindo com o domínio da linguagem formal quando exigida pelo contexto."
    },
    {
      id: "des-fase-adolescencia-e13",
      difficulty: "medio",
      question: "Em sua teoria da Ética do Cuidado formulada em resposta a Kohlberg, quais são os três níveis progressivos descritos por Carol Gilligan (1982)?",
      options: [
        "Obediência punitiva, conformidade legal rigorosa e contrato social abstrato baseado em direitos individuais.",
        "Anomia inicial, heteronomia rígida baseada na autoridade adulta e autonomia por reciprocidade lógica.",
        "Orientação para sobrevivência individual, bondade como autossacrifício e moralidade da não violência integrando cuidado consigo e com os outros.",
        "Egoísmo instrumental, busca por aprovação do grupo de pares e distanciamento emocional em nome da imparcialidade."
      ],
      correctIndex: 2,
      explanation: "Carol Gilligan propôs três níveis na ética do cuidado: no nível 1 foca-se a sobrevivência própria; no nível 2 prioriza-se o outro por autossacrifício; no nível 3 alcança-se equilíbrio maduro — a moralidade da não violência — reconhecendo interdependência e cuidando tanto dos outros quanto de si mesma."
    },
    {
      id: "des-fase-adolescencia-e14",
      difficulty: "medio",
      question: "O que levou Lawrence Kohlberg, em revisões tardias de sua própria teoria, a reavaliar o papel empírico do Estágio 6 (Princípios Éticos Universais)?",
      options: [
        "A constatação de que a maioria dos adolescentes de 14 anos já operava cotidianamente no Estágio 6.",
        "A descoberta de que o Estágio 6 coincide exatamente com o cumprimento literal das leis estatais vigentes.",
        "A conclusão de que princípios éticos universais surgem apenas na velhice avançada após os 75 anos.",
        "A observação de que raríssimas pessoas atingiam esse estágio nas entrevistas, levando-o a tratá-lo mais como ideal filosófico."
      ],
      correctIndex: 3,
      explanation: "Nas pesquisas longitudinais de Kohlberg e colaboradores, pouquíssimos participantes (menos de uma pequena fração de adultos, e raramente adolescentes) demonstravam raciocínio consistente de Estágio 6. Kohlberg passou a considerar o Estágio 5 o teto empírico habitual, mantendo o 6 como horizonte teórico-filosófico."
    },
    {
      id: "des-fase-adolescencia-e15",
      difficulty: "medio",
      question: "Inspirada nos estados de identidade de James Marcia, Jean Phinney propôs estágios para o desenvolvimento da identidade étnico-racial na adolescência. Qual sequência sintetiza seu modelo?",
      options: [
        "Identidade étnica não examinada, busca/moratória da identidade étnica e identidade étnica alcançada.",
        "Negação permanente das origens, assimilação forçada ao grupo majoritário e isolamento étnico definitivo.",
        "Conquista imediata na infância escolar seguida de difusão obrigatória durante a puberdade.",
        "Separação total entre identidade pessoal e pertencimento racial sem influência na autoestima juvenil."
      ],
      correctIndex: 0,
      explanation: "Jean Phinney adaptou Marcia para explicar como jovens de grupos minoritários constroem pertencimento étnico-racial: partem de uma identidade não examinada (difusão ou outorga de visões externas), passam por exploração/moratória (muitas vezes disparada por vivências de discriminação) e alcançam afirmação integrada e protetiva."
    },
    {
      id: "des-fase-adolescencia-e16",
      difficulty: "medio",
      question: "Segundo estudos longitudinais revisados por Papalia e Martorell sobre o momento da puberdade em meninos, qual contraste aparece entre maturação precoce e maturação tardia?",
      options: [
        "Meninos com maturação precoce sofrem forte rejeição esportiva e têm menor liderança social que os pares.",
        "Meninos precoces costumam ter vantagens iniciais de status e esportes, mas também maior risco de condutas de risco precoces; tardios podem sentir insegurança inicial, mas desenvolvem boa flexibilidade.",
        "Meninos com maturação tardia apresentam risco permanente de depressão severa que nunca se reduz na vida adulta.",
        "O timing puberal não produz nenhuma repercussão psicossocial em meninos, afetando exclusivamente meninas."
      ],
      correctIndex: 1,
      explanation: "Papalia e Martorell observam um quadro matizado: meninos que amadurecem cedo frequentemente ganham estatura, força e prestígio social inicial, porém podem enfrentar expectativas adultas precoces e maior contato com substâncias; já meninos tardios podem viver insegurança transitória, mas muitas vezes cultivam humor e flexibilidade adaptativa."
    },
    {
      id: "des-fase-adolescencia-e17",
      difficulty: "medio",
      question: "O que indicam as pesquisas apresentadas por Papalia e Martorell sobre o comportamento pró-social e o voluntariado durante a adolescência?",
      options: [
        "O egocentrismo adolescente bloqueia o engajamento comunitário até a entrada no mercado de trabalho adulto.",
        "Adolescentes que praticam voluntariado tendem a reduzir seu rendimento escolar por falta de foco acadêmico.",
        "O engajamento em atividades pró-sociais e voluntariado associa-se a maior empatia, autoestima, senso cívico e menor risco comportamental.",
        "O comportamento pró-social na adolescência depende exclusivamente do nível pré-convencional de recompensas."
      ],
      correctIndex: 2,
      explanation: "Papalia e Martorell destacam que o avanço na empatia e no raciocínio moral amplia a pró-socialidade na adolescência. Jovens envolvidos em voluntariado comunitário — frequentemente incentivados por pais acolhedores — tendem a desenvolver senso de competência, identidade cívica positiva e maior proteção contra condutas de risco."
    },
    {
      id: "des-fase-adolescencia-e18",
      difficulty: "medio",
      question: "Como evoluem tipicamente os relacionamentos românticos ao longo da adolescência, segundo Bradford Brown e a síntese de Papalia e Martorell?",
      options: [
        "Iniciam-se aos 11 anos por compromissos exclusivos de longa duração voltados ao planejamento conjugal.",
        "Mantêm-se centrados apenas em status e aparência física até o final da adultez emergente sem intimidade.",
        "Substituem precocemente todos os vínculos de amizade por ciúme normativo aos treze anos de idade.",
        "Evoluem de interações em grupos mistos e foco em status/atração para vínculos diádicos com maior intimidade e apoio emocional."
      ],
      correctIndex: 3,
      explanation: "Conforme Bradford Brown (citado em Papalia & Martorell), os relacionamentos amorosos adolescentes progridem da fase de iniciação e status dentro de turmas mistas (início da adolescência) para o afeto e vínculos diádicos mais duradouros e reciprocamente apoiadores (meio e fim da adolescência), sendo o namoro muito precoce (<13 anos) associado a maiores riscos."
    },
    {
      id: "des-fase-adolescencia-e19",
      difficulty: "dificil",
      question: "Por que a intensa remodelação cerebral da adolescência (poda sináptica seletiva, mielinização e reconfiguração dopaminérgica) eleva a vulnerabilidade neurobiológica ao uso precoce de álcool e outras substâncias?",
      options: [
        "Porque o cérebro adolescente já perdeu toda neuroplasticidade e não consegue metabolizar substâncias psicoativas.",
        "Porque o álcool acelera beneficamente a poda sináptica, porém gera dependência apenas após os 25 anos.",
        "Porque circuitos de recompensa hiper-reativos e conexões pré-frontais ainda em consolidação tornam o cérebro mais suscetível a neuroadaptações e prejuízos mnemônicos duradouros.",
        "Porque o sistema límbico permanece inativo até o fim da puberdade, exigindo doses maiores para gerar qualquer efeito."
      ],
      correctIndex: 2,
      explanation: "Papalia e Martorell e a neurociência do desenvolvimento ressaltam que a alta plasticidade adolescente funciona como faca de dois gumes: favorece aprendizagens sofisticadas, mas torna o hipocampo e os circuitos frontoestriatais particularmente vulneráveis à neurotoxicidade do álcool e à consolidação rápida de padrões de dependência."
    },
    {
      id: "des-fase-adolescencia-e20",
      difficulty: "dificil",
      question: "Além da crítica de gênero formulada por Carol Gilligan, quais outras limitações científicas pesquisas contemporâneas apontam no modelo de desenvolvimento moral de Lawrence Kohlberg?",
      options: [
        "Subestimação das emoções morais e intuições, viés cultural individualista ocidental e lacuna entre raciocínio verbal e conduta real.",
        "Ênfase excessiva na empatia afetiva em detrimento de dilemas lógicos hipotéticos baseados na justiça.",
        "Ausência total de validação longitudinal mostrando progressão etária entre os estágios 1 e 4.",
        "Exclusão de adolescentes do sexo masculino nas amostras originais que fundamentaram os seis estágios."
      ],
      correctIndex: 0,
      explanation: "Pesquisadores como Jonathan Haidt, Elliot Turiel e estudos transculturais revisados por Papalia e Martorell apontam que Kohlberg privilegiou o raciocínio verbal abstrato de matriz ocidental (subestimando valores coletivistas de harmonia e dever), deu pouco peso às emoções morais e verificou que julgar bem em dilemas hipotéticos não garante agir eticamente na prática."
    },
    {
      id: "des-fase-adolescencia-e21",
      difficulty: "dificil",
      question: "A Teoria dos Domínios Sociais (Elliot Turiel; Judith Smetana) oferece uma explicação refinada para os conflitos cotidianos entre pais e adolescentes. Qual é o eixo central desses desacordos?",
      options: [
        "Adolescentes rejeitam princípios morais universais sobre não ferir o próximo, defendendo relativismo total.",
        "Pais e filhos concordam integralmente sobre o que pertence à jurisdição pessoal, brigando só por valores religiosos.",
        "Os conflitos decorrem exclusivamente de hostilidade hormonal sem relação com limites de autonomia.",
        "Pais tendem a enquadrar certos temas (quarto, roupas, amizades) como convenção social ou prudência, enquanto adolescentes os reivindicam como domínio pessoal."
      ],
      correctIndex: 3,
      explanation: "Judith Smetana demonstrou que adolescentes reconhecem legitimidade na autoridade parental em questões morais (justiça, danos) e de segurança, mas entram em atrito quando os pais regulam o que o jovem já considera jurisdição pessoal — negociação que impulsiona a individuação saudável."
    },
    {
      id: "des-fase-adolescencia-e22",
      difficulty: "dificil",
      question: "Segundo estudos epidemiológicos e psicossociais revisados por Papalia e Martorell (incluindo Susan Nolen-Hoeksema), por que a prevalência de depressão aumenta marcadamente em meninas a partir da adolescência?",
      options: [
        "Apenas por determinação hormonal direta do estrogênio, sem interação com estressores interpessoais ou imagem corporal.",
        "Pela convergência entre mudanças puberais, maior pressão sobre imagem corporal, estressores interpessoais e estilo de enfrentamento ruminativo.",
        "Porque meninos adolescentes são biologicamente imunes a transtornos depressivos até a vida adulta intermediária.",
        "Porque meninas apresentam menor capacidade cognitiva no estágio operatório formal para lidar com frustrações."
      ],
      correctIndex: 1,
      explanation: "A partir da puberdade, a taxa de depressão eleva-se em ambos os sexos, mas passa a ser cerca de duas vezes maior em meninas. Pesquisas apontam modelo multifatorial: puberdade precoce, insatisfação corporal incentivada culturalmente, sobrecarga de estressores relacionais e tendência maior à ruminação (Nolen-Hoeksema) em vez de distração ativa."
    },
    {
      id: "des-fase-adolescencia-e23",
      difficulty: "dificil",
      question: "Ao correlacionar os quatro status de identidade de James Marcia com variáveis psicológicas na adolescência tardia, qual perfil clínico-desenvolvimental corresponde a cada estado?",
      options: [
        "Conquista associa-se a maior autoestima e maturidade; Moratória a busca ativa com ansiedade transitória; Outorga a menor ansiedade porém maior rigidez; Difusão a maior apatia e vulnerabilidade.",
        "Outorga associa-se à maior abertura à diversidade e flexibilidade cognitiva; Moratória à ausência total de ansiedade.",
        "Difusão associa-se a decisões vocacionais maduras e estáveis; Conquista associa-se a conformismo autoritário.",
        "Todos os quatro status apresentam perfis idênticos de autoestima e regulação emocional ao longo do ensino médio."
      ],
      correctIndex: 0,
      explanation: "A literatura empírica sobre o paradigma de Marcia mostra que jovens em Conquista exibem maior autonomia, intimidade e estabilidade emocional; os em Moratória vivenciam ansiedade produtiva típica da exploração; os em Outorga mostram segurança inicial com maior rigidez/conformismo; e os em Difusão apresentam maior risco de desorganização e vulnerabilidade."
    },
    {
      id: "des-fase-adolescencia-e24",
      difficulty: "dificil",
      question: "Quais fatores motivacionais e ecológicos mais protegem adolescentes contra o desengajamento e o abandono escolar segundo Papalia e Martorell e Albert Bandura?",
      options: [
        "Ênfase exclusiva em recompensas financeiras externas e punições rígidas por baixo rendimento nas provas.",
        "Redução das exigências acadêmicas associada ao afastamento da família para estimular autossuficiência precoce.",
        "Alta autoeficácia acadêmica, envolvimento parental apoiador, clima escolar acolhedor e engajamento ativo em atividades da escola.",
        "Classificação rígida de alunos em turmas separadas por escore de QI já no início do ensino fundamental II."
      ],
      correctIndex: 2,
      explanation: "Papalia e Martorell destacam que estudantes com forte senso de autoeficácia (crença na própria capacidade de dominar desafios — Bandura), estilo parental autoritativo, professores acolhedores e senso de pertencimento escolar mantêm maior persistência acadêmica e menor risco de evasão."
    },
    {
      id: "des-fase-adolescencia-e25",
      difficulty: "dificil",
      question: "Sobre educação sexual e prevenção de ISTs e gravidez não planejada na adolescência, o que demonstram as revisões empíricas citadas em Papalia e Martorell?",
      options: [
        "Programas baseados exclusivamente em abstinência reduzem mais eficazmente a gravidez adolescente do que programas abrangentes.",
        "Programas abrangentes (informação científica, contracepção e habilidades de negociação) não antecipam o início sexual e aumentam práticas seguras.",
        "Conversar abertamente sobre sexualidade e contracepção em casa e na escola acelera precocemente a iniciação sexual.",
        "O acesso à informação científica dispensa habilidades socioemocionais, pois adolescentes decidem sempre por cognição fria."
      ],
      correctIndex: 1,
      explanation: "Metanálises revisadas por Papalia e Martorell demonstram que programas restritos à abstinência não reduzem taxas de iniciação sexual nem de gravidez, enquanto programas abrangentes — combinando diálogo familiar aberto, informação acurada e treino de assertividade — favorecem o uso de preservativos e atrasam ou protegem o início sexual."
    },
    {
      id: "des-fase-adolescencia-e26",
      difficulty: "dificil",
      question: "Na análise desenvolvimental da adolescência, como se distingue a 'autonomia emocional saudável' (individuação conectada) do 'distanciamento emocional defensivo' frente aos pais?",
      options: [
        "A autonomia saudável exige romper a comunicação afetiva com os pais aos 15 anos para formar identidade própria.",
        "O distanciamento defensivo caracteriza-se por diálogo aberto com os pais aliado a decisões independentes.",
        "Ambos produzem o mesmo nível elevado de autoestima e proteção contra pressão negativa de pares.",
        "A autonomia saudável combina iniciativa e julgamento próprio com manutenção de vínculo seguro; o distanciamento defensivo expressa alienação e maior vulnerabilidade."
      ],
      correctIndex: 3,
      explanation: "Pesquisas contemporâneas (Steinberg; Allen; Papalia & Martorell) mostram que adolescentes desenvolvem melhor autonomia quando podem expressar desacordos e tomar decisões crescentes mantendo uma base segura de apoio parental. Já o afastamento emocional abrupto por conflito crônico associa-se a maior suscetibilidade à pressão de pares e sofrimento psíquico."
    }
  ]);

  // =========================================================================
  // 3. INÍCIO DA VIDA ADULTA & ADULTEZ EMERGENTE 20–40 (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("des-fase-adultez-jovem", [
    {
      id: "des-fase-adultez-jovem-e01",
      difficulty: "facil",
      question: "Nas pesquisas de Jeffrey Arnett sobre a adultez emergente (Papalia & Martorell), quais três critérios psicológicos e práticos os jovens contemporâneos mais apontam como definidores de 'tornar-se adulto'?",
      options: [
        "Assumir responsabilidade por si mesmo, tomar decisões independentes e conquistar independência financeira.",
        "Casar-se formalmente antes dos 25 anos, ter o primeiro filho e comprar a casa própria definitiva.",
        "Concluir o ensino médio aos 18 anos, obter carteira de habilitação e votar na primeira eleição geral.",
        "Atingir a estatura máxima biológica, encerrar a puberdade e afastar-se emocionalmente da família de origem."
      ],
      correctIndex: 0,
      explanation: "Jeffrey Arnett verificou que, diferentemente de gerações anteriores que valorizavam marcos demográficos (casamento, paternidade), adultos emergentes definem a entrada na adultez por critérios individualistas e graduais: responsabilidade pessoal, autonomia decisória e autossuficiência financeira."
    },
    {
      id: "des-fase-adultez-jovem-e02",
      difficulty: "facil",
      question: "O que define o conceito de 'recentramento' (recentering), proposto por Jennifer Tanner e apresentado por Papalia e Martorell no estudo da transição para a vida adulta?",
      options: [
        "O retorno prolongado do jovem adulto à dependência integral dos pais em função de crises financeiras.",
        "A concentração exclusiva do indivíduo em metas profissionais com eliminação de vínculos afetivos íntimos.",
        "O processo gradual de deslocamento de uma identidade inserida na família de origem para a autonomia e compromissos adultos próprios.",
        "A reorganização cognitiva da velhice voltada à revisão biográfica e ao legado após a aposentadoria."
      ],
      correctIndex: 2,
      explanation: "Jennifer Tanner (2006) descreveu o recentramento como o núcleo psicossocial da adultez emergente: o eixo de agência, responsabilidade e pertencimento migra progressivamente da família de origem para a autonomia pessoal e, depois, para novos compromissos de carreira, parceria e família própria."
    },
    {
      id: "des-fase-adultez-jovem-e03",
      difficulty: "facil",
      question: "Entre as cinco características da adultez emergente descritas por Jeffrey Arnett, o que expressa a 'idade das possibilidades'?",
      options: [
        "A garantia econômica objetiva de que todos os jovens alcançarão mobilidade social ascendente sem obstáculos.",
        "A ausência completa de instabilidade residencial ou profissional entre os dezoito e os vinte e nove anos.",
        "A crença adolescente egocêntrica de invulnerabilidade física diante de acidentes de trânsito e riscos.",
        "O otimismo elevado quanto ao futuro e a percepção de abertura para redirecionar a própria trajetória de vida."
      ],
      correctIndex: 3,
      explanation: "Na formulação de Arnett (2000, 2015), a 'idade das possibilidades' reflete o sentimento generalizado de esperança e múltiplos caminhos ainda abertos — inclusive para jovens vindos de contextos familiares difíceis que enxergam a chance de construir uma trajetória diferente da de origem."
    },
    {
      id: "des-fase-adultez-jovem-e04",
      difficulty: "facil",
      question: "Por que Jeffrey Arnett alerta para não confundir a característica de 'foco em si' (self-focused) da adultez emergente com simples egoísmo ou narcisismo?",
      options: [
        "Porque adultos emergentes não demonstram interesse por projetos individuais nem por escolhas pessoais.",
        "Porque ter menos obrigações com cônjuges e filhos permite desenvolver autoconhecimento e autonomia necessários para futuros compromissos.",
        "Porque o foco em si ocorre somente em jovens que vivem em total isolamento afetivo sem amigos ou família.",
        "Porque essa característica desaparece antes dos 20 anos, pertencendo exclusivamente à terceira infância."
      ],
      correctIndex: 1,
      explanation: "Arnett esclarece que ser 'focado em si' na adultez emergente significa dispor de liberdade cotidiana temporária (menos deveres parentais ou conjugais fixos) para aprender a gerir a própria vida, refletir sobre metas e adquirir autossuficiência antes de assumir responsabilidades por outros."
    },
    {
      id: "des-fase-adultez-jovem-e05",
      difficulty: "facil",
      question: "Na Teoria Triangular do Amor de Robert Sternberg (1986), qual distinção separa o 'amor romântico' do 'amor vazio'?",
      options: [
        "O amor romântico combina intimidade e paixão sem compromisso duradouro; o amor vazio mantém apenas o compromisso, sem intimidade nem paixão.",
        "O amor romântico reúne intimidade, paixão e compromisso; o amor vazio combina paixão intensa e intimidade.",
        "O amor vazio apresenta alta intimidade e amizade profunda; o amor romântico baseia-se só em decisão formal.",
        "Ambos os padrões incluem compromisso estável de longo prazo, diferindo apenas pelo tempo de casamento."
      ],
      correctIndex: 0,
      explanation: "Na combinação dos três vértices de Sternberg (intimidade, paixão e compromisso), o amor romântico une proximidade emocional e atração apaixonada sem decisão de permanência (ex.: amores de verão), enquanto o amor vazio persiste apenas pela decisão/compromisso formal em relações desgastadas ou arranjadas."
    },
    {
      id: "des-fase-adultez-jovem-e06",
      difficulty: "facil",
      question: "Ainda segundo a Teoria Triangular do Amor de Robert Sternberg, como se denominam os padrões em que existe apenas intimidade (sem paixão nem compromisso) e apenas paixão (sem intimidade nem compromisso)?",
      options: [
        "Amor companheiro e amor fátuo, respectivamente.",
        "Amor consumado e amor romântico, respectivamente.",
        "Gostar/afeição (amizade verdadeira) e paixão pura (paixonite/infatuação), respectivamente.",
        "Amor vazio e ausência de amor (não amor), respectivamente."
      ],
      correctIndex: 2,
      explanation: "Sternberg classifica as formas de vértice único como 'gostar' ou afeição (apenas intimidade, típica de amizades calorosas), 'paixonite' ou infatuação (apenas paixão/atração intensa, sem conhecimento profundo nem compromisso) e 'amor vazio' (apenas compromisso). Sem nenhum dos três, tem-se o não amor."
    },
    {
      id: "des-fase-adultez-jovem-e07",
      difficulty: "facil",
      question: "No modelo tipológico de desenvolvimento da personalidade proposto por Jack Block e discutido por Papalia e Martorell no início da vida adulta, quais são os três grandes tipos de personalidade?",
      options: [
        "Tipo seguro, tipo ansioso-preocupado e tipo evitativo-desdenhoso frente à intimidade conjugal.",
        "Tipo resiliente do ego, tipo supercontrolado e tipo subcontrolado, diferenciados por adaptação e controle emocional.",
        "Tipo analítico, tipo criativo e tipo prático, diferenciados pela resolução de problemas ocupacionais.",
        "Tipo introvertido, tipo ambivertido e tipo extrovertido, avaliados exclusivamente pelo grau de sociabilidade."
      ],
      correctIndex: 1,
      explanation: "Jack Block identificou três perfis tipológicos amplos que mostram continuidade da infância à vida adulta: resilientes do ego (bem ajustados, flexíveis e confiantes), supercontrolados (tímidos, rígidos e propensos à ansiedade) e subcontrolados (impulsivos, ativos e mais sujeitos a dificuldades de autorregulação)."
    },
    {
      id: "des-fase-adultez-jovem-e08",
      difficulty: "facil",
      question: "Sobre comportamentos de risco à saúde no início da vida adulta (especialmente entre 18 e 25 anos), qual padrão Papalia e Martorell destacam como particularmente prevalente?",
      options: [
        "Declínio abrupto do metabolismo basal associado à osteoporose grave já aos vinte e dois anos.",
        "Perda sensorial simultânea da visão de perto e da audição de altas frequências na entrada da universidade.",
        "Eliminação espontânea de hábitos de tabagismo e sedentarismo logo após a conclusão do ensino médio.",
        "Consumo episódico excessivo de álcool (binge drinking), privação de sono e comportamentos sexuais desprotegidos."
      ],
      correctIndex: 3,
      explanation: "Embora adultos jovens apresentem excelentes indicadores biológicos gerais, a adultez emergente concentra picos de consumo pesado episódico de álcool (binge drinking), uso de drogas ilícitas, sono insuficiente e exposição a ISTs, muitas vezes amplificados pela saída de casa e pela vida universitária."
    },
    {
      id: "des-fase-adultez-jovem-e09",
      difficulty: "facil",
      question: "Qual tendência contemporânea nos estilos de vida conjugais e não conjugais do início da vida adulta é destacada por Papalia e Martorell?",
      options: [
        "O casamento precoce antes dos 20 anos voltou a ser o padrão majoritário nas sociedades urbanizadas.",
        "Permanecer solteiro aos 30 anos configura hoje critério clínico de isolamento eriksoniano patológico.",
        "A idade média do primeiro casamento subiu, ampliando-se a solteirice voluntária, a coabitação e arranjos familiares diversos.",
        "A coabitação pré-marital desapareceu nas últimas décadas com o retorno exclusivo ao casamento tradicional."
      ],
      correctIndex: 2,
      explanation: "Papalia e Martorell evidenciam a profunda flexibilização do relógio social no início da vida adulta: maior escolarização feminina, autonomia econômica e mudanças culturais adiaram o casamento e ampliaram a legitimidade da vida de solteiro, da coabitação, de casais sem filhos e de uniões homoafetivas."
    },
    {
      id: "des-fase-adultez-jovem-e10",
      difficulty: "medio",
      question: "Segundo Jennifer Tanner (citada por Papalia & Martorell), quais são os três estágios sequenciais do processo de 'recentramento' na transição para a adultez?",
      options: [
        "Estágio de aquisição acadêmica, estágio de consolidação conjugal e estágio de aposentadoria planejada.",
        "Estágio de difusão identitária, estágio de outorga familiar e estágio de crise da meia-idade.",
        "Estágio de dependência infantil, estágio de ruptura afetiva definitiva com os pais e estágio de isolamento.",
        "Estágio 1 (inserido na família de origem), Estágio 2 (conectado à família mas com explorações temporárias) e Estágio 3 (independência com compromissos estáveis)."
      ],
      correctIndex: 3,
      explanation: "No modelo de recentramento de Tanner, o jovem passa de uma posição ainda centrada na família de origem (Estágio 1) para a adultez emergente propriamente dita — na qual explora papéis sem compromissos definitivos (Estágio 2) — até firmar autonomia e compromissos adultos duradouros em carreira e vínculos (Estágio 3)."
    },
    {
      id: "des-fase-adultez-jovem-e11",
      difficulty: "medio",
      question: "No modelo de estágios cognitivos do ciclo vital de K. Warner Schaie, qual diferença funcional distingue o 'Estágio de Responsabilidade' do 'Estágio Executivo'?",
      options: [
        "O Estágio de Responsabilidade foca problemas práticos da própria família e trabalho; o Executivo abrange sistemas sociais e organizações amplas.",
        "O Estágio de Responsabilidade restringe-se à universidade; o Executivo ocorre obrigatoriamente em todos os adultos aos 25 anos.",
        "O Estágio Executivo substitui o raciocínio pós-formal por memorização rotineira; o de Responsabilidade é exclusivo da velhice.",
        "Ambos ocorrem na infância escolar e precedem a transição para o estágio de aquisição de conhecimentos."
      ],
      correctIndex: 0,
      explanation: "Para Schaie, após a realização individual do início da vida adulta, o adulto assume o Estágio de Responsabilidade (gerenciar metas pessoais, cônjuge, filhos e equipe próxima); alguns — não todos — alcançam também o Estágio Executivo, coordenando instituições, políticas ou sistemas sociais complexos."
    },
    {
      id: "des-fase-adultez-jovem-e12",
      difficulty: "medio",
      question: "Na abordagem de Gisela Labouvie-Vief sobre o desenvolvimento cognitivo no início da vida adulta, qual é o traço central da maturidade do pensamento pós-formal?",
      options: [
        "O abandono completo da subjetividade e das emoções para atingir pureza lógica estritamente matemática.",
        "A coordenação equilibrada entre cognição objetiva e subjetividade afetiva, superando o dualismo rígido certo/errado.",
        "A adoção de relativismo absoluto no qual qualquer opinião equivale a outra sem necessidade de evidências.",
        "O retorno ao pensamento intuitivo pré-operatório diante da complexidade das relações profissionais."
      ],
      correctIndex: 1,
      explanation: "Gisela Labouvie-Vief demonstrou que o pensamento adulto maduro não se limita à lógica fria: integra análise racional objetiva com compreensão emocional, valores e contexto social, reconhecendo limites do conhecimento sem cair no relativismo paralisante."
    },
    {
      id: "des-fase-adultez-jovem-e13",
      difficulty: "medio",
      question: "No modelo de Julgamento Reflexivo proposto por Patricia King e Karen Kitchener (Papalia & Martorell), como progride a epistemologia pessoal do final da adolescência ao início da vida adulta?",
      options: [
        "Da aceitação crítica de evidências probabilísticas para a busca de certezas absolutas fornecidas por autoridades.",
        "Do pensamento concreto direto para a memorização de dogmas sem avaliação de fontes divergentes.",
        "Do pensamento pré-reflexivo (verdade absoluta certa) para o quase-reflexivo (tudo é opinião) e enfim ao reflexivo (juízos fundamentados em evidências revisáveis).",
        "Do estágio sensório-motor para o estágio de aquisição sem passar por conflitos epistemológicos."
      ],
      correctIndex: 2,
      explanation: "King e Kitchener descrevem sete estágios agrupados em três níveis: pré-reflexivo (supõe conhecimento certo e imediato), quase-reflexivo (reconhece incerteza, mas tende a ver crenças como idiossincráticas) e reflexivo (constrói julgamentos mais defensáveis pesando evidências e aberto a revisão)."
    },
    {
      id: "des-fase-adultez-jovem-e14",
      difficulty: "medio",
      question: "Na teoria das 'estruturas de vida' de Daniel Levinson sobre o desenvolvimento adulto inicial, qual papel desempenha a construção do 'Sonho' (The Dream) e a 'Transição dos 30 anos'?",
      options: [
        "O Sonho é a visão imaginada de si no mundo adulto que guia escolhas iniciais; a Transição dos 30 revisa e reajusta a estrutura de vida construída nos 20.",
        "O Sonho refere-se apenas à análise psicanalítica de sonhos noturnos; a Transição dos 30 encerra qualquer mudança ocupacional.",
        "Levinson demonstrou que mulheres e homens seguem exatamente a mesma sequência linear e imutável sem tensões de papel.",
        "A estrutura de vida mantém-se inalterada dos 18 aos 60 anos sem alternância entre períodos estáveis e de transição."
      ],
      correctIndex: 0,
      explanation: "Daniel Levinson propôs que a vida adulta alterna fases estáveis de construção de estrutura de vida e fases de transição: nos 20 anos o jovem formula um 'Sonho' ocupacional/pessoal e testa escolhas; por volta dos 28–33 anos (Transição dos 30), reavalia compromissos antes de assentar raízes mais sólidas."
    },
    {
      id: "des-fase-adultez-jovem-e15",
      difficulty: "medio",
      question: "Ao revisar estudos sobre coabitação pré-marital e estabilidade conjugal subsequente, qual explicação metodológica Papalia e Martorell destacam para a associação histórica entre coabitação e maior taxa de divórcio?",
      options: [
        "A coabitação provoca inevitavelmente perda de intimidade em todos os casais independentemente do compromisso.",
        "Casais que coabitam após já estarem noivos apresentam taxas de divórcio muito superiores às de casais sem planos.",
        "A estabilidade do casamento independe da idade, renda, escolaridade ou estilo de comunicação do casal.",
        "O 'efeito de seleção' e o 'deslizar sem decidir': pesam mais valores prévios, idade jovem e coabitar sem compromisso claro do que morar junto em si."
      ],
      correctIndex: 3,
      explanation: "Pesquisas contemporâneas revisadas por Papalia e Martorell mostram que, quando se controlam idade, escolaridade e intenção prévia de compromisso, o risco não decorre de coabitar em si, mas do efeito de seleção e de 'deslizar' (sliding) para morar junto por conveniência financeira sem decisão deliberada."
    },
    {
      id: "des-fase-adultez-jovem-e16",
      difficulty: "medio",
      question: "Qual impacto o ensino superior e a convivência universitária exercem sobre o desenvolvimento cognitivo e psicossocial de adultos emergentes segundo Papalia e Martorell?",
      options: [
        "Reduzem o pensamento reflexivo ao forçar adesão exclusiva a respostas fechadas e únicas em todas as áreas.",
        "Estimulam flexibilidade cognitiva, pensamento pós-formal/reflexivo e abertura à diversidade por meio de desafios intelectuais e sociais.",
        "Eliminam completamente disparidades de gênero na escolha de carreiras em ciência, tecnologia e cuidado.",
        "Substituem a necessidade de exploração identitária, fixando todos os estudantes no status de outorga."
      ],
      correctIndex: 1,
      explanation: "Estudos sobre desenvolvimento universitário (Perry; Pascarella & Terenzini; Papalia & Martorell) mostram que o currículo amplo, o debate com pares diversos e a exposição a perspectivas conflitantes impulsionam o abandono do pensamento dualista rumo ao julgamento reflexivo e à revisão de valores."
    },
    {
      id: "des-fase-adultez-jovem-e17",
      difficulty: "medio",
      question: "Na Teoria Triangular do Amor de Robert Sternberg, como tendem a comportar-se ao longo do tempo os três componentes em relacionamentos conjugais duradouros?",
      options: [
        "A paixão cresce continuamente década após década, enquanto intimidade e compromisso declinam logo no primeiro ano.",
        "Os três componentes mantêm exatamente a mesma curva linear estável do namoro inicial aos trinta anos de união.",
        "A paixão costuma atingir o pico rapidamente e estabilizar em patamar moderado, enquanto intimidade e compromisso crescem gradualmente se cultivados.",
        "O compromisso surge instantaneamente no primeiro encontro e a intimidade só aparece após a chegada do primeiro filho."
      ],
      correctIndex: 2,
      explanation: "Sternberg destaca a dinâmica temporal distinta de cada vértice: a paixão dispara com rapidez e tende à habituação se não for renovada, ao passo que a intimidade e o compromisso constroem-se de forma gradual e sustentada — explicando por que manter o amor consumado exige investimento contínuo."
    },
    {
      id: "des-fase-adultez-jovem-e18",
      difficulty: "medio",
      question: "Como se caracteriza tipicamente a inserção ocupacional e a construção de carreira na adultez emergente segundo Papalia e Martorell?",
      options: [
        "Por exploração ocupacional gradual, maior rotatividade de empregos e busca de alinhamento entre vocação, identidade e subsistência.",
        "Pela permanência vitalícia na primeira função obtida aos 18 anos com estabilidade contratual garantida.",
        "Pela separação total entre escolarização e trabalho, visto que universitários raramente exercem atividades remuneradas.",
        "Pela conclusão definitiva da identidade vocacional antes dos 21 anos na quase totalidade dos jovens."
      ],
      correctIndex: 0,
      explanation: "Na economia contemporânea analisada por Papalia e Martorell, adultos emergentes costumam experimentar múltiplos empregos e estágios, alternando estudo e trabalho em busca não apenas de renda, mas de sentido identitário — o que pode gerar tanto descoberta vocacional quanto insegurança diante da precarização."
    },
    {
      id: "des-fase-adultez-jovem-e19",
      difficulty: "dificil",
      question: "Por que a faixa etária entre o final da adolescência e o início da vida adulta (cerca de 18 a 29 anos) é considerada epidemiologicamente uma janela crítica para a saúde mental?",
      options: [
        "Porque a prevalência de transtornos ansiosos e depressivos atinge seu nível mais baixo de todo o ciclo vital aos 22 anos.",
        "Porque coincide a transição de múltiplos papéis e menor suporte estruturado com o período típico de eclosão de transtornos depressivos, bipolares, ansiosos e psicóticos.",
        "Porque a maturação final do córtex pré-frontal aos 25 anos desencadeia biologicamente transtornos de humor na maioria dos adultos.",
        "Porque psicoterapias e intervenções preventivas apresentam baixa eficácia nessa faixa etária em comparação à meia-idade."
      ],
      correctIndex: 1,
      explanation: "Dados epidemiológicos revisados por Papalia e Martorell mostram que a maioria dos transtornos psiquiátricos severos (esquizofrenia, transtorno bipolar, depressão maior, transtornos por uso de substâncias) emerge até a metade dos 20 anos, período em que o jovem simultaneamente perde estruturas protetivas escolares e enfrenta alta instabilidade."
    },
    {
      id: "des-fase-adultez-jovem-e20",
      difficulty: "dificil",
      question: "No início da vida adulta tardio (30 a 40 anos), o adiamento da parentalidade amplia a relevância clínica do tema da fertilidade e infertilidade. Qual síntese reflete as evidências de Papalia e Martorell?",
      options: [
        "A fertilidade diminui exclusivamente nas mulheres após os 35 anos, não havendo nenhum efeito da idade paterna sobre riscos genéticos.",
        "Técnicas de reprodução assistida eliminam completamente a sobrecarga emocional e o luto associados a tentativas frustradas.",
        "A fertilidade feminina declina mais nitidamente a partir dos 30–35 anos (e a qualidade espermática também cai com a idade), envolvendo impactos psicológicos e conjugais relevantes.",
        "A infertilidade conjugal resulta de fatores exclusivamente femininos em mais de 90% dos casais avaliados clinicamente."
      ],
      correctIndex: 2,
      explanation: "Papalia e Martorell ressaltam que tanto fatores femininos quanto masculinos (em proporções próximas) explicam a infertilidade, e que o avanço da idade reduz a fertilidade feminina e eleva certos riscos genéticos associados também à idade paterna avançada — exigindo suporte psicológico ao casal durante tratamentos."
    },
    {
      id: "des-fase-adultez-jovem-e21",
      difficulty: "dificil",
      question: "Ao comparar criticamente os quatro grandes modelos de desenvolvimento psicossocial adulto (estágios normativos, momento dos eventos, traços Big Five e tipológico de Block), qual síntese metodológica é correta?",
      options: [
        "Cada modelo ilumina uma camada distinta: crises/tarefas comuns (estágios), normas culturais de tempo (eventos), estabilidade/maturação dimensional (traços) e organização integrada do ego (tipos).",
        "Os modelos de traços (Costa & McCrae) e de estágios normativos (Erikson) são empiricamente idênticos em suas previsões.",
        "O modelo do momento dos eventos (Neugarten) comprovou que os traços de personalidade mudam de forma aleatória após os 30 anos.",
        "O modelo tipológico de Jack Block rejeita qualquer continuidade longitudinal entre infância e adultez jovem."
      ],
      correctIndex: 0,
      explanation: "Papalia e Martorell apresentam os quatro paradigmas como lentes complementares: Erikson e Levinson mapeiam tarefas normativas; Neugarten destaca a força do relógio social e eventos fora de hora; Costa & McCrae mostram continuidade relativa com maturação normativa; e Block examina configurações holísticas de funcionamento do ego."
    },
    {
      id: "des-fase-adultez-jovem-e22",
      difficulty: "dificil",
      question: "Nas pesquisas longitudinais sobre estabilidade conjugal e preditores de divórcio no início da vida adulta (John Gottman; Papalia & Martorell), quais quatro padrões comunicativos ('Quatro Cavaleiros') mais predizem a dissolução do casamento?",
      options: [
        "Divergências sobre finanças, diferenças de lazer, silêncio reflexivo temporário e negociação de tarefas.",
        "Discussões frequentes com pedido de desculpas, expressão de vulnerabilidade, humor compartilhado e limites claros.",
        "Redução gradual da paixão inicial, rotina de trabalho intensa, chegada de filhos e amizades independentes.",
        "Crítica ao caráter do parceiro, desprezo/desdém, postura defensiva crônica e bloqueio emocional (stonewalling)."
      ],
      correctIndex: 3,
      explanation: "John Gottman demonstrou que ter conflitos não prediz divórcio; o que corrói o vínculo conjugal é a escalada destrutiva de crítica pessoal, desprezo (o preditor mais tóxico), defensividade e bloqueio/afastamento rígido, sem tentativas bem-sucedidas de reparação afetiva."
    },
    {
      id: "des-fase-adultez-jovem-e23",
      difficulty: "dificil",
      question: "Na avaliação científica da Inteligência Emocional no início da vida adulta (Salovey & Mayer vs. modelos mistos), qual distinção metodológica a psicologia contemporânea enfatiza?",
      options: [
        "Medidas de autorrelato capturam com perfeição o desempenho cognitivo real na leitura de emoções complexas.",
        "Modelos de habilidade (medidos por tarefas de desempenho como o MSCEIT) distinguem-se de modelos mistos de autorrelato, que frequentemente se sobrepõem a traços do Big Five.",
        "A inteligência emocional prediz integralmente o sucesso profissional, tornando irrelevantes a inteligência fluida e a conscienciosidade.",
        "Não existe nenhuma evidência empírica de relação entre competências emocionais e qualidade de relacionamentos adultos."
      ],
      correctIndex: 1,
      explanation: "Pesquisadores como Mayer, Salovey e Caruso distinguem a IE como habilidade cognitivo-emocional (avaliada por testes de desempenho como o MSCEIT) de modelos populares amplos baseados em questionários que misturam motivação e traços de personalidade (Big Five). A IE contribui significativamente para relacionamentos e trabalho, mas de forma complementar — não substitutiva — a outras competências."
    },
    {
      id: "des-fase-adultez-jovem-e24",
      difficulty: "dificil",
      question: "Expandindo Hazan e Shaver, Kim Bartholomew e Leonard Horowitz propuseram um modelo bidimensional de quatro estilos de apego adulto (modelos internos de si e do outro). Como se diferenciam os estilos 'evitativo-desdenhoso' (dismissing) e 'evitativo-temeroso' (fearful)?",
      options: [
        "Ambos combinam visão negativa de si com visão positiva dos outros, buscando validação incessante no parceiro.",
        "O desdenhoso teme rejeição intensa e deseja intimidade; o temeroso sente-se autossuficiente e sem interesse em afeto.",
        "O desdenhoso combina modelo positivo de si e negativo do outro (autossuficiência defensiva); o temeroso combina modelo negativo de si e do outro (deseja vínculo mas evita por medo de ferir-se).",
        "O temeroso corresponde ao apego seguro conquistado em psicoterapia; o desdenhoso corresponde ao estilo preocupado."
      ],
      correctIndex: 2,
      explanation: "Bartholomew e Horowitz (1991) cruzaram ansiedade (modelo de si) e evitação (modelo do outro): seguro (+si/+outro), preocupado (-si/+outro), desdenhoso (+si/-outro, minimiza a necessidade de vínculos) e temeroso (-si/-outro, anseia por proximidade mas recua temendo rejeição e dor)."
    },
    {
      id: "des-fase-adultez-jovem-e25",
      difficulty: "dificil",
      question: "À luz do conceito de 'relógio social' de Bernice Neugarten, por que eventos de vida 'fora de hora' (off-time) no início da vida adulta — como viuvez aos 28 anos ou desemprego crônico aos 32 — tendem a gerar maior estresse psicossocial?",
      options: [
        "Porque eventos normativos no prazo nunca exigem adaptação emocional nem reorganização de rotinas.",
        "Porque o relógio social é determinado exclusivamente por leis trabalhistas sem relação com expectativas de pares.",
        "Porque adultos jovens são biologicamente incapazes de acionar estratégias de enfrentamento antes dos 40 anos.",
        "Porque oferecem menos preparação antecipatória, menos modelos de pares na mesma situação e frequentemente ativam estigma ou sensação de atraso."
      ],
      correctIndex: 3,
      explanation: "Bernice Neugarten mostrou que eventos 'no prazo' (on-time) contam com ensaio antecipatório e rede de pares compartilhando a experiência; já eventos inesperados ou 'fora de hora' surpreendem o sujeito com menor suporte social específico e maior dissonância frente às expectativas normativas do grupo."
    },
    {
      id: "des-fase-adultez-jovem-e26",
      difficulty: "dificil",
      question: "Nas pesquisas sobre conciliação trabalho-família na transição para a parentalidade de casais de dupla renda (Papalia & Martorell; Arlie Hochschild), o que caracteriza a 'segunda jornada' e seu efeito conjugal?",
      options: [
        "A persistência de divisão desigual do trabalho doméstico e de cuidado — recaindo majoritariamente sobre mulheres mesmo trabalhando fora — associada a sobrecarga e queda na satisfação conjugal.",
        "A igualdade plena alcançada automaticamente na divisão de tarefas domésticas quando ambos os cônjuges têm emprego formal.",
        "O aumento exclusivo da carga horária masculina em tarefas domésticas após o nascimento do primeiro filho.",
        "Um fenômeno econômico sem impacto mensurável sobre estresse parental, intimidade conjugal ou carreira."
      ],
      correctIndex: 0,
      explanation: "Papalia e Martorell observam que, embora pais contemporâneos participem mais dos cuidados do que gerações passadas, após a chegada dos filhos os papéis frequentemente se retradicionalizam: a percepção de injustiça na divisão do trabalho doméstico e mental ('segunda jornada') é um dos principais preditores de estresse e conflito conjugal."
    }
  ]);

  // =========================================================================
  // 4. VIDA ADULTA INTERMEDIÁRIA 40–65 & TARDIA 65+ (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("des-fase-meia-idade-tardia", [
    {
      id: "des-fase-meia-idade-tardia-e01",
      difficulty: "facil",
      question: "Entre as alterações físicas graduais da vida adulta intermediária (40 a 65 anos) descritas por Papalia e Martorell, o que ocorre tipicamente com a densidade óssea e a massa muscular na ausência de hábitos preventivos?",
      options: [
        "Ambas aumentam de forma espontânea após os 45 anos graças à elevação natural da capacidade vital pulmonar.",
        "A densidade óssea permanece estável durante toda a vida e a força muscular só muda após os 85 anos.",
        "Ocorre perda gradual de densidade óssea (mais acentuada em mulheres após a menopausa) e redução progressiva de massa muscular, amenizáveis com exercício de força.",
        "A perda muscular é completamente irreversível na meia-idade, tornando o treinamento resistido contraindicado."
      ],
      correctIndex: 2,
      explanation: "Papalia e Martorell destacam que na meia-idade há redução gradual da densidade óssea (risco de osteoporose, sobretudo pós-menopausa) e perda paulatina de massa muscular (sarcopenia) e capacidade vital. Contudo, dieta adequada e exercícios aeróbicos e de resistência preservam vigor e funcionalidade."
    },
    {
      id: "des-fase-meia-idade-tardia-e02",
      difficulty: "facil",
      question: "Sobre as mudanças hormonais masculinas na meia-idade, qual afirmação alinha-se às evidências científicas apresentadas por Papalia e Martorell?",
      options: [
        "Os níveis de testosterona diminuem muito gradualmente após os 30–40 anos, sem um evento súbito equivalente à menopausa nem fim abrupto da fertilidade.",
        "Homens passam por uma interrupção abrupta da produção hormonal aos 50 anos que elimina totalmente a capacidade reprodutiva.",
        "A disfunção erétil na meia-idade decorre exclusivamente de declínio normal inevitável, sem relação com saúde vascular ou diabetes.",
        "Os níveis masculinos de testosterona elevam-se bruscamente aos 55 anos, causando crise emocional normativa universal."
      ],
      correctIndex: 0,
      explanation: "Diferentemente da menopausa feminina, Papalia e Martorell esclarecem que não existe uma 'andropausa' súbita universal: o declínio de testosterona masculina é lento e progressivo (~1% ao ano após os 30), mantendo-se a fertilidade potencial até idades avançadas, e alterações eréteis frequentemente ligam-se a fatores vasculares, metabólicos ou emocionais."
    },
    {
      id: "des-fase-meia-idade-tardia-e03",
      difficulty: "facil",
      question: "Na psicologia da vida adulta intermediária, o que caracteriza o fenômeno dos 'filhos bumerangue' (também chamado de síndrome da porta giratória) abordado por Papalia e Martorell?",
      options: [
        "A saída precoce dos filhos aos 16 anos seguida de rompimento definitivo de contato com os pais de meia-idade.",
        "O retorno de filhos adultos jovens à casa dos pais após estudos, divórcio ou dificuldades econômicas, exigindo renegociação de papéis.",
        "A recusa sistemática de avós de meia-idade em manter convivência afetiva com netos durante a aposentadoria.",
        "A migração repetida de casais de meia-idade entre diferentes cidades logo após o início da menopausa."
      ],
      correctIndex: 1,
      explanation: "A síndrome da porta giratória (filhos bumerangue) descreve jovens adultos que retornam ao lar parental diante de instabilidade laboral, custo de moradia ou separações. Segundo Papalia e Martorell, a adaptação tende a ser positiva quando pais e filhos renegociam expectativas adultas de autonomia, privacidade e divisão de responsabilidades."
    },
    {
      id: "des-fase-meia-idade-tardia-e04",
      difficulty: "facil",
      question: "Qual distinção demográfica e biológica Papalia e Martorell estabelecem entre 'expectativa de vida' e 'longevidade' (ou tempo máximo de vida humana)?",
      options: [
        "Expectativa de vida é o limite biológico fixo de 122 anos; longevidade é a média estatística de um país.",
        "Ambos os termos indicam a média de anos que um recém-nascido viverá independentemente de condições sanitárias.",
        "Longevidade refere-se apenas aos anos vividos sem qualquer doença crônica; expectativa de vida refere-se à idade de aposentadoria.",
        "Expectativa de vida é a média estatística de anos esperada para uma população; tempo máximo de vida é o limite biológico estimado da espécie (~120 anos)."
      ],
      correctIndex: 3,
      explanation: "Segundo Papalia e Martorell, avanços em saneamento, vacinas e medicina ampliaram drasticamente a expectativa de vida média nas últimas décadas, aproximando mais pessoas da velhice avançada, enquanto o limite biológico máximo de vida humana (longevidade máxima observada) permanece em torno de 120–122 anos."
    },
    {
      id: "des-fase-meia-idade-tardia-e05",
      difficulty: "facil",
      question: "Na vida adulta tardia (65+ anos), quais condições oftalmológicas frequentemente comprometem a visão — distinguindo-se da simples presbiopia da meia-idade — e elevam o risco de quedas e isolamento se não tratadas?",
      options: [
        "Apenas astigmatismo leve e miopia infantil estável sem repercussão na mobilidade cotidiana.",
        "Catarata (opacificação do cristalino), degeneração macular relacionada à idade e glaucoma.",
        "Presbiacusia coclear bilateral associada à perda completa da visão cromática já aos sessenta anos.",
        "Aumento fisiológico da transparência do cristalino que produz hipersensibilidade visual noturna."
      ],
      correctIndex: 1,
      explanation: "Papalia e Martorell destacam que, além da redução da adaptação ao escuro e do contraste, doenças oculares como catarata (altamente tratável por cirurgia), degeneração macular (perda da visão central) e glaucoma (lesão do nervo óptico por pressão ocular) impactam fortemente leitura, direção e autonomia na velhice."
    },
    {
      id: "des-fase-meia-idade-tardia-e06",
      difficulty: "facil",
      question: "Nos três estágios tardios do modelo cognitivo do ciclo vital de K. Warner Schaie (reorganizador, reintegrativo e criação de legado), qual foco caracteriza o 'Estágio Reintegrativo' na velhice?",
      options: [
        "Acumular indiscriminadamente novos conhecimentos técnicos visando promoções corporativas competitivas.",
        "Gerenciar grandes sistemas políticos ou corporativos com jornadas extensas de trabalho administrativo.",
        "Redigir testamentos e organizar formalmente bens materiais exclusivamente nos últimos meses de vida.",
        "Tornar-se mais seletivo quanto a onde investir energia cognitiva, concentrando-se em tarefas com sentido pessoal."
      ],
      correctIndex: 3,
      explanation: "No modelo de Schaie, na meia-idade tardia/início da velhice ocorre o estágio Reorganizador (planejar vida e lazer pós-aposentadoria); na velhice avançada o Reintegrativo (selecionar atividades significativas poupando energia, em sintonia com Baltes e Carstensen); e no fim da vida a Criação de Legado (histórias, memórias e disposições finais)."
    },
    {
      id: "des-fase-meia-idade-tardia-e07",
      difficulty: "facil",
      question: "No estudo da finitude e do processo de morrer em Papalia e Martorell, qual é o objetivo central dos 'cuidados paliativos' (e da filosofia hospice)?",
      options: [
        "Aliviar dor e sofrimento físico, emocional, social e espiritual, promovendo dignidade e qualidade de vida ao paciente e à família.",
        "Acelerar ativamente o término da vida do paciente terminal por meio de procedimentos de eutanásia clínica.",
        "Prolongar artificialmente as funções orgânicas a qualquer custo tecnológico mesmo diante de sofrimento fútil.",
        "Interromper todo atendimento médico e psicológico assim que um diagnóstico incurável é comunicado."
      ],
      correctIndex: 0,
      explanation: "Os cuidados paliativos — impulsionados pelo movimento hospice de Cicely Saunders e destacados por Papalia e Martorell — não antecipam nem prolongam artificialmente a morte: centram-se no controle impecável da dor, na escuta da pessoa e de sua família e na preservação da autonomia e dignidade."
    },
    {
      id: "des-fase-meia-idade-tardia-e08",
      difficulty: "facil",
      question: "Na tanatologia apresentada por Papalia e Martorell, qual distinção conceitual separa 'luto' (grief) de 'enlutamento/rituais de luto' (mourning) diante da perda de um ente querido?",
      options: [
        "Luto refere-se apenas à perda financeira; enlutamento refere-se exclusivamente à depressão clínica crônica.",
        "Ambos designam unicamente a cerimônia religiosa do sepultamento sem envolver dimensões emocionais subjetivas.",
        "Luto (grief) é a resposta emocional, cognitiva e física interna à perda; enlutamento (mourning) são os comportamentos e rituais culturalmente expressos.",
        "Enlutamento ocorre apenas em crianças e adolescentes; luto ocorre apenas em idosos viúvos após os 70 anos."
      ],
      correctIndex: 2,
      explanation: "Papalia e Martorell distinguem bereavement (a condição objetiva de perda/privação), grief (a vivência emocional interna de dor, saudade e adaptação) e mourning (os costumes, vestimentas, velórios e práticas culturais que organizam a expressão pública da perda em cada sociedade)."
    },
    {
      id: "des-fase-meia-idade-tardia-e09",
      difficulty: "facil",
      question: "Como Papalia e Martorell caracterizam o papel contemporâneo dos avós na meia-idade e na vida adulta tardia?",
      options: [
        "Como um papel homogêneo e secundário que perdeu relevância afetiva com o aumento da longevidade.",
        "Como um papel diversificado (de companheirismo afetivo a cuidadores em tempo integral), frequentemente gratificante, mas exigente quando assume guarda plena.",
        "Como uma função restrita a idosos acima de 80 anos que residem em instituições de longa permanência.",
        "Como fonte inevitável de conflito intergeracional que substitui sempre a autoridade dos pais jovens."
      ],
      correctIndex: 1,
      explanation: "Graças à maior longevidade, muitos adultos tornam-se avós ainda na meia-idade e convivem décadas com os netos. O papel varia enormemente conforme cultura e necessidade familiar: traz forte realização geracional, embora avós que assumem criação exclusiva em tempo integral ('famílias que pulam uma geração') enfrentem maior estresse financeiro e de saúde."
    },
    {
      id: "des-fase-meia-idade-tardia-e10",
      difficulty: "medio",
      question: "O que indicam as pesquisas revisadas por Papalia e Martorell sobre sexualidade na meia-idade e na vida adulta tardia?",
      options: [
        "O desejo e o prazer sexual cessam biologicamente para a maioria das mulheres e homens logo após os 55 anos.",
        "A resposta sexual permanece idêntica em velocidade à dos 20 anos, dispensando qualquer adaptação afetiva.",
        "A atividade sexual na velhice é contraindicada do ponto de vista cardiovascular mesmo em idosos saudáveis.",
        "Embora a excitação possa tornar-se fisiologicamente mais lenta, o prazer e a intimidade sexual mantêm-se ativos quando há saúde, parceria e ausência de tabus."
      ],
      correctIndex: 3,
      explanation: "Papalia e Martorell desmontam o estereótipo assexuado da meia-idade e velhice: alterações hormonais e vasculares apenas desaceleram a resposta física (exigindo mais estimulação e lubrificação), mas muitos casais relatam maior liberdade, intimidade e satisfação quando livres de medos de gravidez e preconceitos etaristas."
    },
    {
      id: "des-fase-meia-idade-tardia-e11",
      difficulty: "medio",
      question: "Nos estudos sobre criatividade ao longo do ciclo vital (Dean Keith Simonton; Papalia & Martorell), como costuma evoluir a produção criativa na meia-idade em comparação à juventude adulta?",
      options: [
        "A criatividade extingue-se completamente aos 40 anos em todas as áreas artísticas, científicas e humanísticas.",
        "Embora o ritmo bruto possa desacelerar em campos como física teórica, a qualidade integrativa e a síntese frequentemente atingem picos na meia-idade e velhice, sobretudo em humanidades e artes.",
        "A criatividade depende exclusivamente de inteligência fluida rápida, não se beneficiando da experiência acumulada.",
        "Apenas pessoas sem formação especializada conseguem inovar após os cinquenta anos de idade."
      ],
      correctIndex: 1,
      explanation: "Simonton demonstrou que o pico criativo varia por domínio: áreas altamente abstratas (matemática pura, poesia lírica) frequentemente atingem picos mais cedo, enquanto história, filosofia, literatura épica e liderança clínica atingem obras-primas na meia-idade e velhice graças à integração profunda de experiência e sabedoria."
    },
    {
      id: "des-fase-meia-idade-tardia-e12",
      difficulty: "medio",
      question: "Expandindo o conceito eriksoniano de generatividade na meia-idade, o que Dan McAdams identificou como padrão narrativo característico de adultos altamente generativos?",
      options: [
        "O 'eu redentor' (redemptive self): narrativas de vida em que dificuldades passadas são transformadas em crescimento, compaixão e compromisso com o bem futuro.",
        "A negação defensiva de eventos dolorosos da juventude para manter uma autoimagem perfeccionista e imutável.",
        "A restrição exclusiva da generatividade à criação de filhos biológicos, excluindo mentoria, arte ou engajamento cívico.",
        "O foco exclusivo no acúmulo de patrimônio financeiro sem preocupação com valores legados às novas gerações."
      ],
      correctIndex: 0,
      explanation: "Dan McAdams (citado em Papalia & Martorell) mostrou que adultos altamente generativos constroem identidades narrativas marcadas por sequências de redenção (converter sofrimentos em propósito e cuidado pelo próximo) e expressam generatividade na família, no trabalho, na mentoria e na vida comunitária."
    },
    {
      id: "des-fase-meia-idade-tardia-e13",
      difficulty: "medio",
      question: "Na meia-idade, o que designam respectivamente os conceitos de 'maturidade filial' e 'guardião dos vínculos familiares' (kinkeeper) discutidos por Papalia e Martorell?",
      options: [
        "Inversão autoritária em que o filho passa a mandar nos pais e afastamento afetivo de parentes distantes.",
        "Dependência financeira vitalícia dos filhos adultos e disputa hereditária durante a aposentadoria.",
        "Maturidade filial é aprender a equilibrar amor, autonomia e auxílio aos pais idosos; kinkeeper é quem organiza encontros e preserva a coesão familiar.",
        "Rejeição dos papéis familiares tradicionais e institucionalização automática de pais acima de 70 anos."
      ],
      correctIndex: 2,
      explanation: "Na vida adulta intermediária, alcançar maturidade filial significa enxergar os pais de forma realista e oferecer apoio respeitando sua dignidade — sem infantilizá-los. Paralelamente, o papel de kinkeeper (frequentemente exercido por mulheres de meia-idade) mantém viva a rede intergeracional de apoio e memória familiar."
    },
    {
      id: "des-fase-meia-idade-tardia-e14",
      difficulty: "medio",
      question: "David Gutmann propôs a hipótese da 'inversão de papéis de gênero' (gender crossover) na meia-idade, frequentemente contrastada por Papalia e Martorell com estudos de personalidade do Big Five. Qual síntese é correta?",
      options: [
        "Gutmann afirmou que traços masculinos e femininos tornam-se mais rígidos e polarizados após os 50 anos.",
        "Pesquisas atuais confirmam que a personalidade sofre inversão abrupta aos 45 anos sem continuidade prévia.",
        "Os estudos do Big Five mostram colapso total da amabilidade e da estabilidade emocional na meia-idade.",
        "Gutmann observou maior integração de traços antes reprimidos (homens mais acolhedores, mulheres mais assertivas) quando filhos crescem, enquanto estudos de traços mostram continuidade com leve maturação."
      ],
      correctIndex: 3,
      explanation: "Gutmann (inspirado em Jung) sugeriu que, diminuídas as demandas reprodutivas tradicionais, homens expressam mais sensibilidade/cuidado e mulheres mais assertividade e liderança. Já estudos longitudinais do Big Five indicam forte continuidade dos traços básicos associada a ganhos graduais de estabilidade, amabilidade e maturidade."
    },
    {
      id: "des-fase-meia-idade-tardia-e15",
      difficulty: "medio",
      question: "Ao avaliar a memória prospectiva (lembrar-se de executar uma ação futura) na vida adulta tardia, qual diferença as pesquisas cognitivas (Einstein & McDaniel; Papalia & Martorell) observam?",
      options: [
        "Idosos falham igualmente em todas as tarefas prospectivas, mesmo quando há pistas ambientais claras ou alarmes.",
        "Idosos costumam ir bem na memória prospectiva baseada em eventos (pista externa: 'tomar remédio ao jantar'), mas têm mais dificuldade na baseada em tempo sem lembretes.",
        "A memória prospectiva melhora espontaneamente sob estresse e atenção dividida após os 75 anos.",
        "Apenas jovens adultos conseguem utilizar agendas e lembretes externos com eficácia prática cotidiana."
      ],
      correctIndex: 1,
      explanation: "Pesquisas sobre memória prospectiva na velhice mostram padrão seletivo: tarefas guiadas por pistas concretas (baseadas em eventos, como entregar um recado ao ver alguém) preservam-se muito bem, enquanto tarefas autoiniciadas baseadas em tempo ('ligar às 15h') exigem mais controle executivo e beneficiam-se de estratégias compensatórias (alarmes, listas)."
    },
    {
      id: "des-fase-meia-idade-tardia-e16",
      difficulty: "medio",
      question: "Por que a gerontologia contemporânea (Neugarten; Papalia & Martorell) distingue subgrupos etários como 'idosos jovens' (65–74), 'idosos intermediários' (75–84) e 'idosos mais velhos/longevos' (85+)?",
      options: [
        "Porque a partir dos 65 anos todas as pessoas apresentam exatamente o mesmo perfil de fragilidade física e cognitiva.",
        "Porque apenas os idosos acima de 85 anos têm direito legal à aposentadoria e à assistência psicossocial.",
        "Porque a velhice abrange décadas extremamente heterogêneas em saúde, funcionalidade e papéis sociais, evitando generalizações etaristas.",
        "Porque a idade cronológica isolada determina com precisão absoluta o grau de dependência de cada indivíduo."
      ],
      correctIndex: 2,
      explanation: "Bernice Neugarten já chamava atenção para a enorme diversidade da velhice (velhos-jovens vs. velhos-velhos): entre 65 e 74 anos a maioria mantém elevada vitalidade, trabalho ou voluntariado, ao passo que a incidência de multimorbidades e fragilidade concentra-se sobretudo após os 85 anos — ainda assim com ampla variabilidade individual."
    },
    {
      id: "des-fase-meia-idade-tardia-e17",
      difficulty: "medio",
      question: "Sobre trabalho na meia-idade tardia e transições para a aposentadoria, qual tendência contemporânea Papalia e Martorell destacam?",
      options: [
        "A aposentadoria deixou de ser um corte abrupto único para muitos, incluindo aposentadoria em fases, empregos-ponte, voluntariado e segundas carreiras.",
        "Permanecer trabalhando em tempo parcial após os 60 anos prejudica sistematicamente a cognição e a saúde cardiovascular.",
        "Trabalhadores mais velhos apresentam invariavelmente menor produtividade e maior absenteísmo do que jovens adultos.",
        "A adaptação à aposentadoria independe de saúde prévia, planejamento financeiro ou senso de propósito cotidiano."
      ],
      correctIndex: 0,
      explanation: "Papalia e Martorell ressaltam que trabalhadores maduros frequentemente superam jovens em assiduidade, julgamento prático e estabilidade; além disso, transições graduais (empregos-ponte, redução de jornada, mentoria e planejamento prévio) facilitam preservar identidade, rede social e satisfação pós-aposentadoria."
    },
    {
      id: "des-fase-meia-idade-tardia-e18",
      difficulty: "medio",
      question: "O que demonstraram as pesquisas longitudinais de George Bonanno sobre as trajetórias de reação ao luto (citadas em Papalia & Martorell), desafiando pressupostos tradicionais sobre 'ausência de dor prolongada'?",
      options: [
        "Que qualquer pessoa enlutada que retoma o equilíbrio emocional em poucos meses sofre de luto reprimido patológico.",
        "Que o luto crônico incapacitante superior a dois anos ocorre em mais de 80% dos cônjuges idosos viúvos.",
        "Que a terapia obrigatória de exposição à perda deve ser imposta imediatamente a todos os enlutados resilientes.",
        "Que o padrão mais comum é a resiliência (dor genuína inicial com retorno gradual à funcionalidade), coexistindo com trajetórias de recuperação lenta e luto prolongado."
      ],
      correctIndex: 3,
      explanation: "George Bonanno mostrou empiricamente que não existe um único modo 'correto' de enlutar-se: muitos enlutados exibem resiliência (sentem saudade e dor, mas mantêm afeto positivo e funcionalidade sem repressão patológica), enquanto uma parcela menor (cerca de 10–15%) desenvolve luto prolongado e precisa de intervenção clínica especializada."
    },
    {
      id: "des-fase-meia-idade-tardia-e19",
      difficulty: "dificil",
      question: "Na neurociência cognitiva do envelhecimento, o que propõe o modelo HAROLD (Hemispheric Asymmetry Reduction in Older Adults), formulado por Roberto Cabeza?",
      options: [
        "Que idosos com alto desempenho cognitivo frequentemente recrutam ambos os hemisférios pré-frontais em tarefas que jovens executam de forma unilateral, sugerindo recrutamento compensatório.",
        "Que a redução do volume hipocampal na velhice impede qualquer forma de plasticidade ou reorganização funcional cortical.",
        "Que o hemisfério direito desativa-se progressivamente a partir dos 65 anos, concentrando toda a cognição no hemisfério esquerdo.",
        "Que o recrutamento bilateral na velhice ocorre apenas em pacientes com diagnóstico confirmado de doença de Alzheimer avançada."
      ],
      correctIndex: 0,
      explanation: "Estudos de neuroimagem funcional (Roberto Cabeza, 2002) revelaram que cérebros idosos saudáveis exibem menor lateralização pré-frontal (modelo HAROLD), ativando redes bilaterais para sustentar o desempenho em memória e controle executivo — evidência marcante de plasticidade e compensação neurocognitiva tardia."
    },
    {
      id: "des-fase-meia-idade-tardia-e20",
      difficulty: "dificil",
      question: "Por que estudos longitudinais revisados por Papalia e Martorell consideram a meia-idade (40 a 65 anos) uma janela preventiva decisiva para a saúde cerebral na velhice?",
      options: [
        "Porque o risco de demência é determinado exclusivamente por genes herdados na concepção, sem modulação na meia-idade.",
        "Porque apenas intervenções iniciadas após os 80 anos conseguem influenciar a perfusão cerebrovascular tardia.",
        "Porque hipertensão, diabetes, obesidade abdominal, sedentarismo e estresse crônico na meia-idade elevam significativamente o risco de declínio cognitivo e demência décadas depois.",
        "Porque a inteligência cristalizada sofre sua queda mais severa aos 50 anos se não houver uso de suplementos hormonais."
      ],
      correctIndex: 2,
      explanation: "A abordagem do ciclo vital (Baltes; Papalia & Martorell) mostra continuidade cumulativa entre fases: controlar fatores de risco cardiometabólicos na meia-idade, manter atividade física aeróbica, sono reparador e engajamento intelectual protege a vasculatura cerebral e reduz substancialmente o risco de demência vascular e Alzheimer na velhice."
    },
    {
      id: "des-fase-meia-idade-tardia-e21",
      difficulty: "dificil",
      question: "Ao examinar o enfrentamento do estresse na meia-idade e velhice sob as lentes de George Vaillant e Richard Lazarus, qual mudança adaptativa tende a emergir com o amadurecimento adulto?",
      options: [
        "Aumento progressivo de mecanismos imaturos como atuação impulsiva e projeção paranoide após os 50 anos.",
        "Maior uso de defesas adaptativas maduras (altruísmo, humor, antecipação, sublimação) e alternância flexível entre coping focado no problema e focado na emoção.",
        "Substituição completa do enfrentamento focado no problema pela evitação passiva em todos os desafios cotidianos.",
        "Incapacidade crescente de reavaliar cognitivamente situações adversas devido à rigidez emocional da meia-idade."
      ],
      correctIndex: 1,
      explanation: "No Estudo de Grant (George Vaillant), adultos na meia-idade e velhice tendem a empregar mais defesas maduras (humor, altruísmo, supressão consciente, antecipação), correlacionadas a melhor saúde e satisfação; paralelamente, Richard Lazarus destacou o uso flexível de enfrentamento focado no problema (quando modificável) e na emoção (diante de perdas inalteráveis)."
    },
    {
      id: "des-fase-meia-idade-tardia-e22",
      difficulty: "dificil",
      question: "Na distinção clínica contemporânea (DSM-5-TR e pesquisas de Holly Prigerson e Katherine Shear) entre luto agudo normativo e Transtorno do Luto Prolongado na meia-idade e velhice, qual critério é decisivo?",
      options: [
        "Qualquer choro ou saudade intensa após trinta dias do falecimento já caracteriza transtorno psiquiátrico grave.",
        "A manutenção de lembranças afetivas e conversas internas simbólicas com o falecido define necessariamente patologia.",
        "O luto prolongado equivale exatamente à depressão maior clássica e nunca envolve anseio específico pelo ente perdido.",
        "Saudade intensa e persistente ou preocupação com o falecido acompanhada de prejuízo funcional marcante e dificuldade de reengajar-se na vida além de 12 meses (em adultos), excedendo normas culturais."
      ],
      correctIndex: 3,
      explanation: "Enquanto o luto normativo permite gradual oscilação entre dor e restauração (Stroebe & Schut) preservando vínculos simbólicos saudáveis, o Transtorno do Luto Prolongado (DSM-5-TR) caracteriza-se por anseio incapacitante, descrença, entorpecimento e ruptura identitária persistentes (>12 meses em adultos), exigindo intervenção focalizada no luto e não apenas antidepressivos."
    },
    {
      id: "des-fase-meia-idade-tardia-e23",
      difficulty: "dificil",
      question: "Ao aprofundar o legado de Robert Butler sobre a revisão de vida na velhice, pesquisadores (como Paul Wong e Jeffrey Webster) distinguiram funções diferentes da reminiscência. Qual contraste é clinicamente relevante?",
      options: [
        "A reminiscência integrativa e instrumental favorece aceitação, significado e resolução de problemas; a reminiscência obsessiva (ruminação de culpas) ou escapista associa-se a maior depressão.",
        "Toda forma de recordar o passado na velhice produz igualmente redução imediata de sintomas depressivos.",
        "A reminiscência obsessiva representa o caminho mais rápido para alcançar a integridade do ego em Erikson.",
        "Revisar episódios difíceis do passado em psicoterapia é sempre contraindicado após os 70 anos."
      ],
      correctIndex: 0,
      explanation: "Nem toda recordação é terapêutica: estudos pós-Butler distinguem reminiscência integrativa (construir sentido e coerência biográfica) e instrumental (resgatar estratégias que já funcionaram) da reminiscência obsessiva (ficar preso em amargura e culpa sem elaboração), sendo papel do psicólogo facilitar a ressignificação construtiva."
    },
    {
      id: "des-fase-meia-idade-tardia-e24",
      difficulty: "dificil",
      question: "Nas discussões bioéticas sobre finitude e terminalidade abordadas por Papalia e Martorell e pela bioética brasileira (Resolução CFM nº 1.995/2012), qual distinção conceitual está rigorosamente correta?",
      options: [
        "Ortotanásia é prolongar artificialmente a agonia com intervenções fúteis; distanásia é permitir morte digna sem dor.",
        "Distanásia é a obstinação terapêutica fútil que prolonga o sofrimento; ortotanásia é a morte no tempo natural com cuidados paliativos; diretivas antecipadas registram previamente a vontade do paciente.",
        "Diretivas antecipadas de vontade (testamento vital) autorizam exclusivamente a eutanásia ativa imediata.",
        "Os cuidados paliativos são eticamente incompatíveis com a ortotanásia e com a autonomia do paciente lúcido."
      ],
      correctIndex: 1,
      explanation: "Na bioética da finitude, a ortotanásia promove morte digna com conforto paliativo sem abreviação ativa (eutanásia) nem obstinação terapêutica fútil (distanásia). As diretivas antecipadas de vontade (testamento vital) asseguram que os valores e limites terapêuticos da pessoa sejam respeitados caso perca a capacidade decisória."
    },
    {
      id: "des-fase-meia-idade-tardia-e25",
      difficulty: "dificil",
      question: "O que indicam os dados demográficos e psicossociais revisados por Papalia e Martorell sobre o impacto diferencial da viuvez entre homens e mulheres na vida adulta tardia?",
      options: [
        "Homens ficam viúvos com muito maior frequência do que mulheres e sofrem menor risco de isolamento social.",
        "Mulheres viúvas tendem a recasar-se em proporção muito maior do que homens viúvos na faixa acima dos 70 anos.",
        "A viuvez não apresenta qualquer relação com vulnerabilidade financeira nem com aumento temporário de risco de mortalidade.",
        "Mulheres têm maior probabilidade de ficar viúvas (maior longevidade) e enfrentam maior risco econômico; homens viúvos, embora menos numerosos, sofrem maior risco agudo de isolamento e mortalidade."
      ],
      correctIndex: 3,
      explanation: "Por viverem em média mais e frequentemente casarem-se com parceiros um pouco mais velhos, mulheres representam a ampla maioria das pessoas viúvas na velhice e enfrentam maior vulnerabilidade econômica; já homens viúvos costumavam depender mais da esposa como principal confidente/organizadora social, apresentando maior vulnerabilidade ao isolamento e ao 'efeito viuvez' em saúde."
    },
    {
      id: "des-fase-meia-idade-tardia-e26",
      difficulty: "dificil",
      question: "Ao comparar arranjos de moradia na vida adulta tardia — envelhecer em casa ('aging in place') versus Instituições de Longa Permanência para Idosos (ILPIs) — qual determinante psicológico mais protege a saúde mental segundo Papalia e Martorell?",
      options: [
        "A substituição completa de decisões cotidianas do idoso por rotinas padronizadas pela equipe institucional.",
        "A proibição de visitas familiares frequentes em ILPIs para acelerar o desengajamento afetivo do residente.",
        "A preservação de senso de controle pessoal, privacidade, continuidade de vínculos e engajamento significativo, tanto em casa adaptada quanto em ILPIs de qualidade.",
        "A mudança compulsória para a casa dos filhos aos 75 anos independentemente do desejo de autonomia do idoso."
      ],
      correctIndex: 2,
      explanation: "Pesquisas clássicas (como o célebre estudo de Rodin e Langer sobre senso de controle em residentes idosos) e revisões de Papalia e Martorell mostram que a maioria prefere envelhecer no próprio lar ('aging in place') com adaptações; quando uma ILPI é necessária, o principal preditor de bem-estar e longevidade é manter agência, escolhas diárias, respeito à privacidade e laços afetivos."
    }
  ]);

  // =========================================================================
  // 5. INFÂNCIA, BRINCAR & SINAIS DE ALERTA (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("des-problema-infancia", [
    {
      id: "des-problema-infancia-e01",
      difficulty: "facil",
      question: "Na vigilância clínica dos marcos motores durante o primeiro ano de vida, qual conjunto de observações configura sinal de alerta que justifica avaliação pediátrica e multiprofissional precoce?",
      options: [
        "Preferir rolar antes de engatinhar e iniciar os primeiros passos independentes apenas aos 14 meses.",
        "Hipotonia acentuada ('bebê molinho'), assimetria persistente nos movimentos de um lado do corpo ou ausência de sustento cefálico após 4 meses.",
        "Usar apoio nos móveis para ficar de pé aos 10 meses sem ainda caminhar sozinho em campo aberto.",
        "Alternar entre engatinhar tradicional e deslocar-se sentado sobre o quadril antes de adquirir marcha."
      ],
      correctIndex: 1,
      explanation: "Na vigilância do neurodesenvolvimento (Ministério da Saúde; Papalia & Martorell), pequenas variações de ritmo (como andar aos 14 meses ou pular o engatinhar) são frequentemente normais, mas hipotonia marcada, rigidez, assimetria motora persistente ou atraso importante no controle cefálico e no sentar (9+ meses) são sinais de alerta objetivos."
    },
    {
      id: "des-problema-infancia-e02",
      difficulty: "facil",
      question: "Durante a avaliação de uma criança entre 12 e 24 meses, quais indicadores na comunicação e na linguagem representam sinais de alerta relevantes para encaminhamento e estimulação precoce?",
      options: [
        "Pronunciar algumas consoantes com trocas fonológicas leves aos 20 meses mantendo gestos comunicativos ricos.",
        "Usar combinações de duas palavras simples ('dá água') aos 22 meses compreendendo pedidos rotineiros.",
        "Apontar objetos de interesse olhando para o cuidador e imitar sons de animais durante a leitura de livros.",
        "Não responder ao próprio nome, ausência de gestos comunicativos (apontar, dar tchau) aos 12–15 meses ou ausência de palavras isoladas aos 18 meses."
      ],
      correctIndex: 3,
      explanation: "A comunicação precede a fala fluente: não atender pelo nome (exigindo sempre descartar perda auditiva), não usar gestos comunicativos ou atenção compartilhada após 12–15 meses e não emitir palavras isoladas aos 16–18 meses nem combinações de duas palavras aos 24 meses são sinais precoces que demandam investigação imediata."
    },
    {
      id: "des-problema-infancia-e03",
      difficulty: "facil",
      question: "Na psicologia do desenvolvimento (Piaget, Vygotsky e Winnicott), qual função central o brincar simbólico (faz de conta) desempenha na infância?",
      options: [
        "Permite elaborar vivências emocionais, ensaiar papéis sociais, expandir a linguagem narrativa e treinar autorregulação.",
        "Serve apenas como entretenimento recreativo secundário que atrasa a alfabetização se mantido após os 4 anos.",
        "Impede a criança de distinguir realidade e fantasia, devendo ser substituído por tarefas acadêmicas formais.",
        "Atua exclusivamente sobre a força muscular grossa sem impacto sobre teoria da mente ou funções executivas."
      ],
      correctIndex: 0,
      explanation: "O brincar simbólico é uma atividade estruturante da infância: para Vygotsky, cria uma Zona de Desenvolvimento Proximal em que a criança pratica regras implícitas e autorregulação; para Piaget e Winnicott, sustenta a função semiótica, a criatividade e a elaboração simbólica de angústias e conflitos cotidianos."
    },
    {
      id: "des-problema-infancia-e04",
      difficulty: "facil",
      question: "Sara Smilansky (a partir de Piaget) classificou os níveis cognitivos do brincar infantil em quatro tipos progressivos. Qual alternativa apresenta essa sequência corretamente?",
      options: [
        "Brincar cooperativo, brincar solitário, brincar observador e brincar desocupado na pré-escola.",
        "Jogos com regras, brincar dramático, brincar funcional e brincar construtivo nessa ordem etária.",
        "Brincar funcional (sensório-motor), brincar construtivo (criar objetos), brincar dramático (faz de conta) e jogos com regras.",
        "Brincar digital dirigido, brincar esportivo competitivo, brincar acadêmico e brincar paralelo."
      ],
      correctIndex: 2,
      explanation: "Na tipologia cognitiva de Smilansky (citada em Papalia & Martorell), a criança evolui da exploração repetitiva sensório-motora (funcional) para montar e construir algo (construtivo), depois criar enredos imaginários (dramático/simbólico) e, na idade escolar, engajar-se em jogos estruturados por regras combinadas."
    },
    {
      id: "des-problema-infancia-e05",
      difficulty: "facil",
      question: "Na terceira infância, como os jogos com regras (jogos de tabuleiro, brincadeiras coletivas estruturadas) contribuem para o desenvolvimento socioemocional da criança?",
      options: [
        "Exercitam esperar a vez, lidar com frustração ao perder, negociar combinados e desenvolver reciprocidade moral.",
        "Eliminam a necessidade de empatia entre colegas por incentivar a vitória individual acima de qualquer acordo.",
        "Devem ser evitados antes dos 12 anos porque crianças escolares não conseguem compreender regras compartilhadas.",
        "Substituem integralmente o diálogo com os pais na construção da autoestima e da disciplina cotidiana."
      ],
      correctIndex: 0,
      explanation: "Os jogos com regras mobilizam funções executivas (controle inibitório, planejamento, flexibilidade) e competências socioemocionais cruciais: respeitar turnos, aceitar derrotas sem desorganização intensa e construir senso de justiça e respeito mútuo com os pares."
    },
    {
      id: "des-problema-infancia-e06",
      difficulty: "facil",
      question: "Na orientação parental diante de queixas de agitação, irritabilidade e desatenção escolar em crianças, por que o psicólogo deve avaliar sistematicamente a qualidade e duração do sono infantil?",
      options: [
        "Porque crianças com privação de sono sempre apresentam sonolência silenciosa e nunca exibem hiperatividade.",
        "Porque o déficit crônico de sono em crianças frequentemente manifesta-se como hiperatividade, impulsividade e labilidade emocional, podendo mimetizar quadros de TDAH.",
        "Porque a higiene do sono só passa a influenciar funções executivas e memória a partir da puberdade.",
        "Porque telas antes de dormir aceleram o relaxamento neural infantil e substituem rituais calmos de leitura."
      ],
      correctIndex: 1,
      explanation: "Diferentemente de adultos sonolentos, crianças privadas de sono frequentemente ficam paradoxalmente agitadas, irritadiças e desatentas — levando a falsos diagnósticos ou agravamento de dificuldades existentes. Estabelecer horários regulares e retirar telas antes de dormir constitui intervenção de primeira linha."
    },
    {
      id: "des-problema-infancia-e07",
      difficulty: "facil",
      question: "Na orientação parental contemporânea e à luz da Lei nº 13.010/2014 (Lei Menino Bernardo, que alterou o ECA), qual diretriz fundamenta a educação sem castigos físicos ou tratamentos humilhantes?",
      options: [
        "Substituir castigos físicos pela ausência total de regras, evitando qualquer frustração à criança.",
        "Permitir punições corporais leves como método disciplinar principal para acelerar a obediência moral.",
        "Trocar agressões físicas por retirada prolongada de afeto e críticas globais à identidade da criança.",
        "Estabelecer limites firmes, previsíveis e respeitosos por meio de disciplina indutiva, consequências lógicas e diálogo adequado à idade."
      ],
      correctIndex: 3,
      explanation: "Metanálises extensas (como as de Elizabeth Gershoff) demonstram que castigos físicos associam-se a maior agressividade, ansiedade e prejuízo no vínculo sem melhorar a internalização moral. A Lei Menino Bernardo reforça o direito da criança de ser educada sem violência, em consonância com a parentalidade autoritativa e a disciplina indutiva."
    },
    {
      id: "des-problema-infancia-e08",
      difficulty: "facil",
      question: "Por que a manutenção de rotinas cotidianas previsíveis (horários de sono, refeições, brincadeira e tarefas) funciona como fator de proteção emocional na infância?",
      options: [
        "Porque rotinas rígidas e inflexíveis impedem o surgimento da criatividade e do brincar simbólico espontâneo.",
        "Porque dispensa a presença afetiva dos cuidadores uma vez que a criança automatiza o cronograma diário.",
        "Porque a previsibilidade oferece segurança psicológica, reduz ansiedade diante de transições e sustenta a autorregulação.",
        "Porque a rotina só traz benefícios para crianças com transtornos graves do neurodesenvolvimento."
      ],
      correctIndex: 2,
      explanation: "Rotinas consistentes — porém flexíveis e acolhedoras — ajudam a criança a antecipar eventos do dia, diminuindo batalhas de poder e sobrecarga emocional. Em contextos de estresse familiar ou transições (divórcio, mudança de escola), preservar âncoras de rotina atua como amortecedor protetor reconhecido na pesquisa sobre resiliência."
    },
    {
      id: "des-problema-infancia-e09",
      difficulty: "facil",
      question: "Qual benefício integrado o brincar livre ao ar livre (correr, escalar, explorar natureza com segurança supervisionada) proporciona ao desenvolvimento infantil segundo evidências atuais?",
      options: [
        "Promove coordenação motora, avaliação realista de riscos, criatividade, saúde física, regulação do estresse e interação social.",
        "Prejudica o rendimento acadêmico na alfabetização por retirar horas diárias de aplicativos educativos em tablets.",
        "Eleva cronicamente os níveis de cortisol infantil e dificulta a concentração em atividades escolares posteriores.",
        "Tem valor exclusivamente recreativo sem efeitos mensuráveis sobre funções executivas ou saúde ocular."
      ],
      correctIndex: 0,
      explanation: "Pesquisas em psicologia do desenvolvimento e pediatria mostram que o brincar ativo ao ar livre estimula o sistema vestibular e proprioceptivo, fortalece atenção restaurada, reduz o risco de miopia e obesidade e permite à criança calibrar autonomia e gestão de pequenos desafios físicos com segurança."
    },
    {
      id: "des-problema-infancia-e10",
      difficulty: "medio",
      question: "Na avaliação infantil na atenção primária e na clínica, qual é a distinção técnica indispensável entre um instrumento de 'rastreio/triagem' (como M-CHAT-R/F ou Denver II) e uma 'avaliação diagnóstica'?",
      options: [
        "Um escore alterado em instrumento de rastreio já fecha definitivamente o diagnóstico clínico de TEA ou atraso intelectual.",
        "Instrumentos de triagem só podem ser aplicados após os 6 anos de idade, quando a linguagem está completa.",
        "O rastreio identifica rapidamente crianças em risco que precisam de investigação aprofundada e suporte; o diagnóstico exige avaliação clínica longitudinal e multiprofissional.",
        "A avaliação diagnóstica substitui totalmente a observação do brincar por exames laboratoriais de sangue."
      ],
      correctIndex: 2,
      explanation: "Instrumentos de triagem têm alta sensibilidade para captar sinais precoces de risco e evitar a perda da janela de neuroplasticidade, mas não fecham diagnósticos sozinhos. Um rastreio positivo orienta encaminhamento para avaliação abrangente (histórico, observação lúdica, família, escola e equipe interdisciplinar) e início de estimulação."
    },
    {
      id: "des-problema-infancia-e11",
      difficulty: "medio",
      question: "Desenvolvido por pesquisadores brasileiros (Maria Cristina Kupfer e colaboradores), qual é o foco central do instrumento IRDI (Indicadores Clínicos de Risco para o Desenvolvimento Infantil) aplicado entre 0 e 18 meses?",
      options: [
        "Acompanhar a constituição psíquica e a qualidade do laço bebê-cuidador por meio de quatro eixos (suposição de sujeito, estabelecimento de demanda, alternância presença/ausência e função paterna).",
        "Mensurar exclusivamente o quociente de inteligência verbal de recém-nascidos por meio de testes psicométricos padronizados.",
        "Avaliar somente a força muscular e a circunferência craniana de bebês prematuros em unidades de terapia intensiva.",
        "Substituir a Caderneta da Criança do Ministério da Saúde na prescrição de medicações psiquiátricas precoces."
      ],
      correctIndex: 0,
      explanation: "O IRDI (pesquisa multicêntrica brasileira validada para 0–18 meses) integra a leitura psicanalítica do desenvolvimento à saúde pública: observa sinais sutis na interação bebê-cuidador para detectar precocemente entraves na constituição subjetiva e intervir na relação antes da cristalização de psicopatologias graves."
    },
    {
      id: "des-problema-infancia-e12",
      difficulty: "medio",
      question: "Por que sintomas internalizantes na infância (como transtornos de ansiedade ou depressão infantil) passam frequentemente despercebidos por escolas e famílias em comparação a sintomas externalizantes?",
      options: [
        "Porque crianças abaixo de 11 anos são biologicamente incapazes de vivenciar ansiedade clínica ou sofrimento depressivo.",
        "Porque tendem a gerar menos perturbação disciplinar em sala, manifestando-se por retraimento, perfeccionismo, medos intensos ou queixas somáticas (dor de barriga, cefaleia).",
        "Porque sintomas externalizantes (agitação e oposição) nunca coexistem com sofrimento ansioso ou tristeza infantil.",
        "Porque transtornos internalizantes infantis desaparecem sempre espontaneamente na transição para a adolescência."
      ],
      correctIndex: 1,
      explanation: "Enquanto comportamentos externalizantes chamam rapidamente a atenção de professores por atrapalhar a rotina escolar, crianças ansiosas ou deprimidas frequentemente são vistas como 'quietas' ou 'boazinhas', expressando sofrimento via dores abdominais recorrentes, recusa escolar, irritabilidade ou preocupação excessiva."
    },
    {
      id: "des-problema-infancia-e13",
      difficulty: "medio",
      question: "Na observação clínica de crianças pré-escolares de 4 a 5 anos segundo Mildred Parten, qual diferença entre 'brincar associativo' e 'brincar cooperativo' ajuda a avaliar a maturidade social?",
      options: [
        "No brincar associativo a criança brinca totalmente isolada sem notar os colegas; no cooperativo apenas observa de longe.",
        "Ambos exigem que um adulto defina todas as falas e distribua os brinquedos sem iniciativa espontânea das crianças.",
        "O brincar cooperativo aparece antes do brincar paralelo, logo aos 18 meses de idade na maioria das crianças.",
        "No associativo há trocas de brinquedos e conversas sem meta comum estruturada; no cooperativo há divisão de papéis e coordenação em torno de um objetivo ou enredo compartilhado."
      ],
      correctIndex: 3,
      explanation: "A progressão social de Parten mostra o ganho de reciprocidade e teoria da mente: no brincar associativo as crianças compartilham materiais e comentam a atividade umas das outras, mas cada qual segue seu curso; no cooperativo coordenam papéis complementares (ex.: médico e paciente, construir uma ponte juntos)."
    },
    {
      id: "des-problema-infancia-e14",
      difficulty: "medio",
      question: "Na clínica psicológica com crianças (ludoterapia e avaliação lúdica), por que o brincar é considerado o principal meio expressivo e interventivo — e não um mero 'quebra-gelo' para conversar?",
      options: [
        "Porque crianças pequenas possuem repertório abstrato verbal idêntico ao adulto mas recusam falar por oposição.",
        "Porque a caixa lúdica deve ser usada apenas para aplicar testes projetivos padronizados sem vínculo terapêutico.",
        "Porque, antes da consolidação do pensamento abstrato, a criança comunica afetos, fantasias, traumas e recursos principalmente pela ação simbólica e pela metáfora do brincar.",
        "Porque na ludoterapia o psicólogo interpreta imediatamente cada brinquedo escolhido como símbolo fixo universal."
      ],
      correctIndex: 2,
      explanation: "Da psicanálise infantil (Melanie Klein, Winnicott, Anna Freud) à clínica cognitivo-comportamental e centrada na criança (Virginia Axline), o brincar é reconhecido como a linguagem natural da infância: através de personagens e cenários simbólicos, a criança expressa conflitos com segurança emocional e ensaia novas estratégias de enfrentamento."
    },
    {
      id: "des-problema-infancia-e15",
      difficulty: "medio",
      question: "Segundo o modelo neurobiológico do estresse tóxico infantil (Jack Shonkoff; Harvard Center on the Developing Child), quais estruturas cerebrais em desenvolvimento são particularmente afetadas pela ativação prolongada do eixo HPA sem proteção adulta?",
      options: [
        "Hipertrofia/hiper-reatividade da amígdala (alerta ao perigo) combinada a prejuízos na conectividade do hipocampo (memória) e do córtex pré-frontal (funções executivas).",
        "Aumento protetor do volume pré-frontal acompanhado de desativação completa da amígdala frente a ameaças reais.",
        "Alteração restrita aos nervos periféricos motores sem repercussão na arquitetura límbica ou na memória escolar.",
        "Destruição irreversível da área visual primária sem qualquer relação com regulação emocional ou aprendizagem."
      ],
      correctIndex: 0,
      explanation: "Shonkoff e colaboradores demonstram que níveis cronicamente elevados de cortisol e mediadores inflamatórios na ausência de amortecimento por adulto responsivo sensibilizam circuitos de ameaça (amígdala) e fragilizam a arquitetura sináptica do hipocampo e do córtex pré-frontal, prejudicando aprendizagem e autorregulação — efeitos mitigáveis com intervenção precoce e vínculos seguros."
    },
    {
      id: "des-problema-infancia-e16",
      difficulty: "medio",
      question: "Na intervenção precoce para atrasos do desenvolvimento ou TEA na primeira infância, por que os modelos contemporâneos preconizam a 'intervenção centrada na família' e em ambientes naturais?",
      options: [
        "Porque dispensa completamente profissionais especializados, transferindo responsabilidade diagnóstica aos pais.",
        "Porque capacitar cuidadores para aproveitar rotinas diárias (banho, refeições, brincadeiras) multiplica oportunidades de aprendizagem e fortalece o vínculo e a generalização.",
        "Porque a criança pequena generaliza automaticamente para casa tudo o que treina isoladamente por 40 minutos semanais em consultório.",
        "Porque incluir pais na orientação terapêutica reduz a eficácia das estratégias fonoaudiológicas e psicológicas."
      ],
      correctIndex: 1,
      explanation: "A intervenção precoce naturalista centrada na família (ex.: modelos inspirados em ESDM, PACT e rotinas funcionais) reconhece que os pais passam muito mais horas com a criança do que qualquer clínica: empoderar cuidadores como parceiros ativos amplia trocas comunicativas cotidianas, reduz o estresse parental e favorece generalização real."
    },
    {
      id: "des-problema-infancia-e17",
      difficulty: "medio",
      question: "Ao orientar pais sobre como comunicar a morte de um ente querido a uma criança pequena (4 a 7 anos), qual diretriz alinha-se à psicologia do desenvolvimento (Papalia & Martorell; Maria Julia Kovács)?",
      options: [
        "Dizer que a pessoa 'foi dormir para sempre' ou 'fez uma viagem longa' para poupar a criança de qualquer tristeza.",
        "Omitir totalmente o falecimento até que a criança complete 12 anos e alcance o estágio operatório formal.",
        "Exigir que a criança não chore para demonstrar força e proteger os adultos enlutados do sofrimento.",
        "Usar linguagem honesta, concreta e afetuosa explicando que o corpo parou de funcionar, evitando eufemismos ambíguos e acolhendo perguntas e sentimentos."
      ],
      correctIndex: 3,
      explanation: "Crianças pré-escolares têm pensamento concreto e mágico: eufemismos como 'foi dormir' ou 'foi viajar' podem gerar medo de adormecer ou sensação de abandono. Explicações claras, verdadeiras e acolhedoras, ajustadas à faixa etária e acompanhadas de segurança sobre quem cuidará dela, favorecem a elaboração saudável do luto infantil."
    },
    {
      id: "des-problema-infancia-e18",
      difficulty: "medio",
      question: "No modelo ecológico de resiliência infantil (Ann Masten; Urie Bronfenbrenner), como se distribuem os fatores de proteção que amortecem adversidades na infância?",
      options: [
        "Concentram-se exclusivamente na genética individual da criança, sem dependência de escola ou políticas públicas.",
        "Dependem apenas da renda financeira familiar, sendo irrelevante a qualidade do vínculo afetivo ou da escola.",
        "Articulam múltiplos níveis: recursos individuais (autorregulação), familiares (ao menos um adulto responsivo e rotinas) e comunitários (escola acolhedora, rede de apoio).",
        "Operam apenas quando a criança é totalmente poupada de qualquer frustração ou desafio normativo."
      ],
      correctIndex: 2,
      explanation: "Ann Masten ('Ordinary Magic', 2014) e a teoria bioecológica de Bronfenbrenner demonstram que a resiliência não é um atributo individual isolado, mas resultado da interação dinâmica entre sistemas protetores na criança, na família, na escola e na comunidade — justificando políticas públicas e redes de cuidado."
    },
    {
      id: "des-problema-infancia-e19",
      difficulty: "dificil",
      question: "Ao avaliar os marcos do neurodesenvolvimento de um bebê nascido prematuro com 28 semanas de gestação e atualmente com 6 meses de idade cronológica, qual procedimento metodológico é obrigatório até cerca dos 2 anos?",
      options: [
        "Comparar o bebê estritamente pela idade cronológica desde o nascimento para acelerar diagnósticos de deficiência.",
        "Aguardar até os 5 anos para realizar qualquer triagem motora ou comunicativa em bebês nascidos pré-termo.",
        "Somar três meses extras à idade cronológica para exigir marcos antecipados de linguagem expressiva.",
        "Utilizar a idade corrigida (descontando as semanas que faltaram para completar 40 semanas gestacionais), evitando falsos positivos de atraso sem descuidar do acompanhamento."
      ],
      correctIndex: 3,
      explanation: "Em prematuros (nascidos antes de 37 semanas), o sistema nervoso central continuou amadurecendo fora do útero; calcular a idade corrigida até os 24 meses (ou mais em prematuros extremos) evita rotular erroneamente variações esperadas como atraso patológico, ao mesmo tempo em que mantém vigilância rigorosa e estimulação precoce."
    },
    {
      id: "des-problema-infancia-e20",
      difficulty: "dificil",
      question: "Como o Modelo Transacional do Desenvolvimento de Arnold Sameroff (1975, 2009) explica a evolução — ou a remissão — de sinais precoces de risco na infância?",
      options: [
        "Os riscos biológicos iniciais determinam de maneira linear e imutável o desfecho escolar independentemente do ambiente.",
        "Criança e ambiente transformam-se continuamente por trocas bidirecionais ao longo do tempo: características da criança alteram respostas dos pais, que por sua vez remodelam o desenvolvimento infantil.",
        "Apenas o ambiente familiar molda passivamente a criança, cujo temperamento ou perfil sensorial não influencia os cuidadores.",
        "Intervenções sobre os pais não modificam trajetórias infantis quando há prematuridade ou temperamento difícil."
      ],
      correctIndex: 1,
      explanation: "No modelo transacional de Sameroff, o desfecho não é soma estática de 'genes + ambiente', mas cadeia contínua de transações: um bebê muito irritável pode gerar exaustão e menor responsividade parental, agravando a desregulação — porém apoiar os pais interrompe esse ciclo e redireciona positivamente toda a trajetória."
    },
    {
      id: "des-problema-infancia-e21",
      difficulty: "dificil",
      question: "Uma criança de 26 meses não responde ao chamado pelo nome, fala poucas palavras e interage pouco com outras crianças na creche. Qual conduta de diagnóstico diferencial é tecnicamente indispensável desde o início?",
      options: [
        "Realizar avaliação audiológica objetiva para descartar perda auditiva, além de investigar desenvolvimento global, linguagem, interação sociocomunicativa (TEA) e contexto ambiental.",
        "Fechar imediatamente diagnóstico de Transtorno do Espectro Autista em uma única consulta de 20 minutos dispensando exame auditivo.",
        "Atribuir o quadro automaticamente à preguiça infantil e orientar a família a retornar apenas aos 4 anos de idade.",
        "Iniciar medicação estimulante de primeira linha antes de observar a comunicação espontânea e o brincar."
      ],
      correctIndex: 0,
      explanation: "Pelo princípio da equifinalidade, não responder ao nome e atraso de fala podem decorrer de deficiência auditiva (incluindo otites recorrentes com efusão), atraso de linguagem, TEA, atraso global ou privação severa. Por isso, avaliar a audição e fazer investigação clínica ampla enquanto se inicia estimulação precoce é regra de ouro."
    },
    {
      id: "des-problema-infancia-e22",
      difficulty: "dificil",
      question: "O que as metanálises clínicas comprovam sobre programas estruturados de treinamento e orientação parental baseados em evidências (como Incredible Years, Triple P e PCIT) frente a problemas precoces de conduta e oposição infantil?",
      options: [
        "São menos eficazes do que atender apenas a criança isoladamente sem envolver os cuidadores no manejo cotidiano.",
        "Baseiam-se em técnicas punitivas severas para suprimir rapidamente o choro e a autonomia infantil.",
        "Constituem intervenção de primeira linha altamente eficaz, fortalecendo vínculo positivo, atenção contingente a comportamentos pró-sociais, comandos claros e limites consistentes não violentos.",
        "Só apresentam resultados positivos em famílias de altíssima escolaridade e sem estressores econômicos."
      ],
      correctIndex: 2,
      explanation: "Programas parentais estruturados (como PCIT — Terapia de Interação Pais-Filhos —, Incredible Years e Triple P) possuem robusta evidência internacional e brasileira: atuam primeiro ampliando calor afetivo e brincadeira dirigida pela criança para, então, estruturar limites consistentes e comunicação calma, reduzindo drasticamente escaladas coercitivas."
    },
    {
      id: "des-problema-infancia-e23",
      difficulty: "dificil",
      question: "Na pesquisa contemporânea sobre apego e prevenção de maus-tratos infantis, como o conceito de 'mentalização parental' (ou função reflexiva — Peter Fonagy; Arietta Slade) atua como fator protetor?",
      options: [
        "Leva o cuidador a atribuir malícia intencional ao choro do bebê para impor disciplina precoce e firme.",
        "Consiste na capacidade de prever o futuro acadêmico da criança por meio de testes precoces de QI.",
        "Indica a supressão das próprias emoções parentais para manter distância afetiva neutra diante da criança.",
        "É a capacidade do cuidador de conceber a criança como sujeito com estados mentais próprios (medo, cansaço, necessidade), respondendo com sintonia em vez de reatividade punitiva."
      ],
      correctIndex: 3,
      explanation: "Peter Fonagy e Arietta Slade demonstraram que a função reflexiva parental — perguntar-se 'o que meu filho está sentindo ou tentando comunicar com esse comportamento?' em vez de ler o choro como provocação — é um dos mais fortes preditores de apego seguro e de interrupção de ciclos intergeracionais de violência."
    },
    {
      id: "des-problema-infancia-e24",
      difficulty: "dificil",
      question: "O que propõe a Teoria da Suscetibilidade Diferencial formulada por Jay Belsky e Bruce Ellis (metáfora das 'crianças orquídea' e 'crianças dente-de-leão') para a avaliação de risco e intervenção precoce?",
      options: [
        "Certas crianças biologicamente mais reativas são mais vulneráveis a ambientes adversos ('para pior'), mas também se beneficiam desproporcionalmente mais de ambientes acolhedores e intervenções ('para melhor').",
        "Crianças com temperamento reativo carregam vulnerabilidade genética fixa que impede bons resultados mesmo em ambientes muito favoráveis.",
        "Todas as crianças respondem com a mesma magnitude linear tanto à negligência quanto a programas de intervenção precoce.",
        "Apenas crianças com temperamento 'fácil' ('dente-de-leão') conseguem desenvolver resiliência frente a estressores familiares."
      ],
      correctIndex: 0,
      explanation: "Superando o modelo clássico de diátese-estresse (focado apenas em vulnerabilidade ao negativo), Jay Belsky e Thomas Boyce mostraram que a alta plasticidade/reatividade neurobiológica atua nos dois sentidos: em meios hostis gera piores desfechos, mas em ambientes enriquecidos e cuidadores sensíveis gera os maiores ganhos desenvolvimentais."
    },
    {
      id: "des-problema-infancia-e25",
      difficulty: "dificil",
      question: "Por que a exposição crônica da criança à violência interparental (mesmo quando a criança não é agredida fisicamente de forma direta) é considerada na clínica e na legislação uma forma grave de vitimização e estresse tóxico?",
      options: [
        "Porque afeta a criança apenas quando ela compreende verbalmente os motivos jurídicos da briga dos pais.",
        "Porque crianças pré-escolares não percebem conflitos violentos domésticos enquanto brincam em outro cômodo.",
        "Porque mina a sensação de base segura, ativa hipervigilância autonômica crônica e eleva riscos de sintomas internalizantes, externalizantes e dificuldades escolares.",
        "Porque gera efeitos psicológicos restritos ao dia da discussão, desaparecendo sem deixar repercussões duradouras."
      ],
      correctIndex: 2,
      explanation: "Estudos sobre trauma do desenvolvimento e a Lei nº 13.431/2017 (Escuta Especializada) reconhecem que testemunhar violência doméstica compromete a segurança do sistema de apego, mantém o eixo do estresse em alerta constante e associa-se a ansiedade, sintomas pós-traumáticos, problemas de sono e aprendizagem — exigindo proteção integral em rede."
    },
    {
      id: "des-problema-infancia-e26",
      difficulty: "dificil",
      question: "No cuidado a uma criança de 5 anos em situação de vulnerabilidade psicossocial grave (negligência crônica, atraso de linguagem e sofrimento emocional), qual modelo de atuação expressa a diretriz da intersetorialidade no Brasil?",
      options: [
        "Manter atendimento clínico isolado no consultório sem dialogar com a escola, a unidade básica de saúde ou a rede socioassistencial.",
        "Construir Projeto Terapêutico Singular articulando saúde (UBS/CAPSij), educação (escola/AEE), assistência social (CRAS/CREAS) e sistema de garantia de direitos (Conselho Tutelar).",
        "Transferir integralmente a condução terapêutica para o Conselho Tutelar, encerrando o acompanhamento psicológico na saúde.",
        "Priorizar o acolhimento institucional definitivo da criança antes de acionar suporte sociofamiliar e rede de proteção."
      ],
      correctIndex: 1,
      explanation: "Sob a doutrina da proteção integral (ECA) e as políticas do SUS/SUAS, problemas complexos da infância não se resolvem em intervenções fragmentadas: o trabalho em rede intersetorial articula clínica, suporte familiar, inclusão escolar e garantia de direitos, preservando os vínculos familiares sempre que possível com segurança."
    }
  ]);

  // =========================================================================
  // 6. ADOLESCÊNCIA & IDENTIDADE (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("des-problema-adolescencia", [
    {
      id: "des-problema-adolescencia-e01",
      difficulty: "facil",
      question: "Na formulação original de Erik Erikson (1968), qual função saudável desempenha a 'moratória psicossocial' durante a adolescência?",
      options: [
        "Um período patológico de paralisação afetiva que impede o adolescente de assumir responsabilidades escolares.",
        "Um intervalo de obediência irrestrita no qual o jovem adota sem questionamento a profissão escolhida pelos pais.",
        "Um tempo socialmente sancionado de experimentação de papéis, valores e projetos antes de compromissos adultos definitivos.",
        "Um afastamento permanente do grupo de pares voltado a prevenir conflitos de autonomia com a família."
      ],
      correctIndex: 2,
      explanation: "Para Erik Erikson, a moratória psicossocial é um espaço protetor que a cultura oferece ao jovem para testar identificações, interesses vocacionais e valores com margem para erros reversíveis, favorecendo uma síntese identitária autêntica — diferente da difusão apática ou da outorga rígida."
    },
    {
      id: "des-problema-adolescencia-e02",
      difficulty: "facil",
      question: "Segundo William Damon (2008) e estudos contemporâneos sobre adolescência, como a construção de um 'projeto de vida' (propósito vital) atua sobre a saúde mental juvenil?",
      options: [
        "Oferece direção estável e significativa voltada tanto ao próprio desenvolvimento quanto à contribuição ao mundo, protegendo contra desesperança e comportamentos de risco.",
        "Exige que o adolescente decida de maneira imutável aos 14 anos uma única profissão sob pena de fracasso futuro.",
        "Foca exclusivamente o sucesso financeiro individual imediato, desvinculado de pertencimento comunitário ou valores.",
        "Substitui a necessidade de apoio familiar e escolar porque o propósito nasce inteiramente de reflexão solitária."
      ],
      correctIndex: 0,
      explanation: "William Damon define propósito/projeto de vida como intenção estável e generalizada de realizar algo pessoalmente significativo e consequente para o mundo além de si. Pesquisas confirmam que projetos de vida — flexíveis e revisáveis — aumentam engajamento escolar, resiliência e bem-estar psicológico."
    },
    {
      id: "des-problema-adolescencia-e03",
      difficulty: "facil",
      question: "Quais características estruturais do cyberbullying frequentemente amplificam seu impacto emocional em adolescentes quando comparado ao bullying restrito ao ambiente escolar presencial?",
      options: [
        "Ocorre apenas durante o horário de aula, permitindo alívio imediato assim que o adolescente retorna para casa.",
        "Envolve exclusivamente desconhecidos anônimos sem qualquer relação com a rede de colegas da escola.",
        "Produz menor sofrimento psicológico porque não envolve agressão física direta nem humilhação pública.",
        "Possibilita alcance contínuo 24 horas (invadindo o lar), audiência massiva rápida, permanência digital do conteúdo e menor percepção imediata do sofrimento da vítima."
      ],
      correctIndex: 3,
      explanation: "No cyberbullying, a vítima perde o refúgio seguro do lar, os ataques podem viralizar em segundos com registro permanente e o distanciamento da tela reduz a empatia inibitória do agressor — elevando significativamente riscos de ansiedade, depressão, recusa escolar e ideação suicida."
    },
    {
      id: "des-problema-adolescencia-e04",
      difficulty: "facil",
      question: "Ao abordar a influência de pares na adolescência junto a pais e educadores, qual esclarecimento científico corrige o mito de que os pares exercem apenas efeito negativo?",
      options: [
        "Pares influenciam apenas a escolha de roupas e músicas, sem efeito real sobre estudo ou comportamentos.",
        "A mesma sensibilidade social adolescente também impulsiona influência pró-social: amigos engajados favorecem desempenho escolar, empatia e hábitos saudáveis.",
        "Adolescentes com forte vínculo de amizade apresentam sistematicamente maior distanciamento afetivo dos pais.",
        "A pressão de pares ocorre exclusivamente por coerção explícita e ameaças verbais diretas dentro do grupo."
      ],
      correctIndex: 1,
      explanation: "Estudos de neurociência e psicologia social (Steinberg; Crone & Dahl) mostram que a influência de pares é bidirecional: assim como pares desviantes elevam riscos, pares pró-sociais reforçam estudo, voluntariado, solidariedade e regulação emocional — e geralmente operam por normas implícitas e busca de pertencimento, não apenas coerção."
    },
    {
      id: "des-problema-adolescencia-e05",
      difficulty: "facil",
      question: "Como a Orientação Profissional e de Carreira contemporânea concebe o processo de escolha vocacional na adolescência?",
      options: [
        "Como aplicação de um teste único que descobre uma vocação inata, fixa e imutável para toda a vida.",
        "Como decisão exclusivamente individual desvinculada de fatores familiares, econômicos e culturais.",
        "Como processo dinâmico de autoconhecimento, exploração da realidade ocupacional e leitura crítica das condições socioeconômicas.",
        "Como escolha que deve ser delegada integralmente aos pais para evitar a ansiedade típica da moratória."
      ],
      correctIndex: 2,
      explanation: "Superando o antigo modelo psicométrico-determinista ('homem certo no lugar certo'), a orientação profissional contemporânea (Bock; Bohoslavsky; Savickas) entende a escolha como processo histórico e contínuo: integra interesses, valores, habilidades, expectativas familiares e oportunidades concretas do mundo do trabalho."
    },
    {
      id: "des-problema-adolescencia-e06",
      difficulty: "facil",
      question: "Embora os estudos sobre insatisfação corporal na adolescência tenham historicamente focado meninas, qual padrão contemporâneo merece crescente atenção clínica em meninos adolescentes?",
      options: [
        "A busca obsessiva por hipermuscularidade e baixo percentual de gordura ('dismorfia muscular'), associada ao uso arriscado de suplementos e anabolizantes.",
        "A imunidade psicológica dos meninos às imagens editadas exibidas em plataformas de vídeo e redes sociais.",
        "A ausência completa de quadros de anorexia nervosa ou compulsão alimentar na população masculina juvenil.",
        "A restrição da insatisfação corporal masculina exclusivamente a meninos com maturação puberal precoce."
      ],
      correctIndex: 0,
      explanation: "Pesquisas recentes evidenciam o crescimento da insatisfação corporal masculina impulsionada por conteúdos fitness idealizados em redes sociais: enquanto meninas enfrentam maior pressão por magreza/curvas específicas, meninos frequentemente desenvolvem preocupação intensa com ganho muscular, exercícios compulsivos e uso precoce de esteroides anabolizantes."
    },
    {
      id: "des-problema-adolescencia-e07",
      difficulty: "facil",
      question: "Na orientação a pais diante de conflitos frequentes de autonomia com filhos adolescentes, qual postura comunicativa tende a reduzir escaladas defensivas e manter o diálogo aberto?",
      options: [
        "Reagir a todo desacordo com sermões prolongados e comparações com irmãos ou colegas mais obedientes.",
        "Abdicar completamente de combinados e horários para evitar qualquer desconforto emocional no adolescente.",
        "Monitorar secretamente mensagens privadas sem diálogo prévio para garantir controle absoluto sobre riscos.",
        "Praticar escuta ativa validando a perspectiva do jovem, negociar espaços progressivos de autonomia e manter poucos limites claros e justificados."
      ],
      correctIndex: 3,
      explanation: "Conforme estudos sobre parentalidade na adolescência (Steinberg; Stattin & Kerr), limites claros combinados à escuta respeitosa e à negociação progressiva favorecem a revelação espontânea do adolescente e reduzem batalhas de poder improdutivas, preservando a autoridade legítima baseada em vínculo e confiança."
    },
    {
      id: "des-problema-adolescencia-e08",
      difficulty: "facil",
      question: "Na atuação psicológica e de saúde pública com adolescentes no Brasil (ECA e diretrizes do Ministério da Saúde), qual princípio orienta a abordagem da sexualidade e dos direitos reprodutivos?",
      options: [
        "Tratar a sexualidade adolescente exclusivamente como problema disciplinar a ser reprimido por medo e culpa.",
        "Assegurar escuta acolhedora sem julgamento, acesso à informação científica qualificada, privacidade/sigilo ético e educação para consentimento e autocuidado.",
        "Condicionar qualquer orientação sobre saúde sexual à presença obrigatória dos pais em todas as etapas da conversa.",
        "Postergar informações sobre contracepção e consentimento até que o jovem complete 18 anos de idade."
      ],
      correctIndex: 1,
      explanation: "O Estatuto da Criança e do Adolescente e o Ministério da Saúde reconhecem adolescentes como sujeitos de direitos com autonomia progressiva. O acesso a acolhimento confidencial (respeitando limites legais em casos de risco grave ou violência), educação sexual científica e diálogo sobre consentimento protege contra ISTs, gestação não planejada e abusos."
    },
    {
      id: "des-problema-adolescencia-e09",
      difficulty: "facil",
      question: "Por que o sentimento de 'pertencimento escolar' (sentir-se visto, seguro e respeitado por professores e colegas) é apontado pela OMS como um dos maiores fatores protetores na adolescência?",
      options: [
        "Porque garante automaticamente notas máximas mesmo em adolescentes sob privação severa de sono.",
        "Porque substitui totalmente a necessidade de políticas públicas de saúde mental e assistência social.",
        "Porque reduz o interesse do jovem por amizades fora da escola, facilitando o controle comportamental.",
        "Porque associa-se a menor evasão escolar, menos sintomas depressivos, menor uso de substâncias e maior engajamento em projetos futuros."
      ],
      correctIndex: 3,
      explanation: "O pertencimento escolar (school connectedness) figura consistentemente nas revisões da OMS e da psicologia do desenvolvimento como forte amortecedor de riscos: jovens que se sentem valorizados e conectados a ao menos um adulto confiável na escola apresentam melhores indicadores de saúde mental, permanência acadêmica e proteção contra violência."
    },
    {
      id: "des-problema-adolescencia-e10",
      difficulty: "medio",
      question: "Expandindo o modelo clássico de James Marcia para capturar processos dinâmicos cotidianos na adolescência, quais três dimensões compõem o modelo de identidade de Elisabetta Crocetti e Wim Meeus?",
      options: [
        "Difusão fixa, outorga definitiva e encerramento identitário ao final do ensino médio.",
        "Compromisso (escolhas firmadas), Exploração em Profundidade (refletir sobre compromissos atuais) e Reconsideração do Compromisso (comparar com novas alternativas).",
        "Audiência imaginária, fábula pessoal e hipocrisia aparente medidas longitudinalmente.",
        "Confiança básica, iniciativa lúdica e produtividade acadêmica aplicadas à orientação vocacional."
      ],
      correctIndex: 1,
      explanation: "Crocetti, Rubini e Meeus (2008) criaram um modelo processual de três fatores que refina Marcia: o jovem não apenas assume compromissos, mas os aprofunda continuamente (exploração em profundidade) e, quando deixam de fazer sentido, reconsidera-os frente a novas alternativas — permitindo inclusive diferenciar 'moratória' de 'moratória em busca'."
    },
    {
      id: "des-problema-adolescencia-e11",
      difficulty: "medio",
      question: "Na teoria desenvolvimental de carreira de Donald Super (e sua atualização em Construção de Carreira por Mark Savickas), o que caracteriza a 'adaptabilidade de carreira' na adolescência?",
      options: [
        "A obediência passiva às oscilações do mercado sem desenvolver valores ou critérios pessoais de escolha.",
        "A fixação rígida em um único cargo tradicional ignorando transformações tecnológicas e ocupacionais.",
        "A eliminação completa da fase de exploração vocacional por meio de especialização precoce aos 13 anos.",
        "Recursos psicossociais — preocupação com o futuro, controle, curiosidade exploratória e confiança — para enfrentar transições ocupacionais previsíveis e imprevistas."
      ],
      correctIndex: 3,
      explanation: "Enquanto Donald Super descreveu a adolescência como estágio de exploração (cristalização e especificação de preferências), Mark Savickas atualizou o paradigma com os 4 Cs da adaptabilidade de carreira (Concern, Control, Curiosity, Confidence), essenciais para jovens lidarem com um mundo do trabalho instável e não linear."
    },
    {
      id: "des-problema-adolescencia-e12",
      difficulty: "medio",
      question: "A Teoria da Auto-Objetificação (Barbara Fredrickson & Tomi-Ann Roberts) ajuda a explicar o vínculo entre redes sociais visuais e imagem corporal na adolescência. Qual mecanismo central essa teoria descreve?",
      options: [
        "A internalização do olhar avaliativo externo, levando o adolescente a monitorar obsessivamente o próprio corpo como objeto visual em vez de vivenciá-lo como sujeito funcional.",
        "A valorização exclusiva da saúde física e da força funcional do corpo em detrimento da aparência estética.",
        "O aumento espontâneo da autoestima corporal quanto maior o tempo dedicado a editar selfies com filtros digitais.",
        "A proteção natural oferecida por comentários públicos de estranhos contra sintomas de ansiedade social."
      ],
      correctIndex: 0,
      explanation: "Fredrickson e Roberts (1997) mostraram que a exposição contínua a padrões objetificantes leva à vigilância corporal habitual (body surveillance), vergonha corporal e menor consciência interoceptiva — fenômeno fortemente amplificado por plataformas centradas em fotos, filtros e validação por curtidas na adolescência."
    },
    {
      id: "des-problema-adolescencia-e13",
      difficulty: "medio",
      question: "Na avaliação clínica do consumo de substâncias psicoativas na adolescência (incluindo álcool, cannabis e cigarros eletrônicos/vapes), por que importa diferenciar 'uso experimental' de 'uso nocivo' e 'dependência'?",
      options: [
        "Porque o uso experimental de cigarros eletrônicos com nicotina é completamente inofensivo para o cérebro adolescente.",
        "Porque qualquer primeiro contato com álcool aos 17 anos exige imediatamente internação psiquiátrica compulsória.",
        "Porque a intervenção deve ser proporcional ao padrão de uso, função (ex.: automedicação emocional) e prejuízos — sem minimizar riscos da nicotina/cannabis precoce nem estigmatizar o jovem.",
        "Porque adolescentes não desenvolvem síndrome de dependência química antes da maturidade pré-frontal aos 25 anos."
      ],
      correctIndex: 2,
      explanation: "A clínica baseada em evidências evita dois extremos: banalizar riscos (vapes entregam altas doses de nicotina em cérebro altamente plástico; cannabis precoce e frequente associa-se a prejuízos cognitivos e risco psicótico em vulneráveis) ou rotular moralmente. Avaliar frequência, contexto, função regulatória e rede de proteção orienta o cuidado adequado."
    },
    {
      id: "des-problema-adolescencia-e14",
      difficulty: "medio",
      question: "Thomas Dishion e colaboradores documentaram um efeito iatrogênico conhecido como 'treinamento para o desvio' (deviancy training) em intervenções com adolescentes. Em que consiste esse fenômeno?",
      options: [
        "No ensino deliberado de habilidades de resolução de conflitos em oficinas escolares mistas.",
        "No reforçamento mútuo de falas e condutas antissociais (por risos e aprovação) quando adolescentes com problemas graves de conduta são agrupados apenas entre si sem mediação estruturada.",
        "Na redução imediata da impulsividade quando adolescentes infratores são mantidos em internação prolongada.",
        "No efeito protetor produzido pela convivência exclusiva entre jovens em situação de evasão escolar."
      ],
      correctIndex: 1,
      explanation: "Dishion, McCord e Poulin (1999) demonstraram que agrupar exclusivamente adolescentes com histórico antissocial pode piorar os desfechos por contágio social e reforço entre pares ('deviancy training'). Por isso, intervenções eficazes privilegiam atendimento familiar (como MST/FFT), grupos mistos pró-sociais ou condução altamente estruturada."
    },
    {
      id: "des-problema-adolescencia-e15",
      difficulty: "medio",
      question: "Na psicoterapia com adolescentes, qual pactuação inicial com o jovem e seus responsáveis sustenta simultaneamente a aliança terapêutica e o rigor ético do psicólogo?",
      options: [
        "Prometer ao adolescente sigilo absoluto incondicional mesmo diante de risco iminente de morte ou violência grave.",
        "Relatar integralmente aos pais, após cada sessão, todo o conteúdo sigiloso compartilhado pelo adolescente.",
        "Excluir completamente os responsáveis do processo clínico, recusando qualquer devolutiva ou orientação familiar.",
        "Combinar desde a primeira sessão o direito ao sigilo do adolescente, explicando com transparência as exceções protetivas (risco grave à vida ou violação de direitos) e o modo como os pais serão orientados."
      ],
      correctIndex: 3,
      explanation: "A clareza contratual desde o início é decisiva na clínica adolescente: sem confidencialidade, o jovem não confia para falar de temas sensíveis; sem explicitar os limites protetivos (Código de Ética do CFP e ECA), uma quebra emergencial parece traição. Pactuar comunicação transparente protege tanto o vínculo quanto a segurança."
    },
    {
      id: "des-problema-adolescencia-e16",
      difficulty: "medio",
      question: "Por que o Transtorno de Ansiedade Social frequentemente eclode na adolescência (pico em torno de 13 anos) e muitas vezes demora anos para receber cuidado clínico?",
      options: [
        "Porque coincide com maior sensibilidade à avaliação dos pares (audiência imaginária) e costuma ser minimizado por adultos como simples 'timidez' ou 'falta de esforço'.",
        "Porque adolescentes raramente sentem medo de julgamento negativo em apresentações escolares ou interações grupais.",
        "Porque a ansiedade social na adolescência nunca prejudica o rendimento acadêmico nem predispõe a depressão.",
        "Porque a terapia cognitivo-comportamental com exposição gradual é contraindicada antes dos dezoito anos."
      ],
      correctIndex: 0,
      explanation: "A adolescência é a principal janela de início da ansiedade social devido ao salto na autoconsciência e centralidade dos pares. Diferente da timidez temperamental comum, o transtorno gera evitação incapacitante (recusa de apresentar trabalhos, isolamento, sofrimento somático) e responde muito bem a intervenções precoces baseadas em TCC e treino social."
    },
    {
      id: "des-problema-adolescencia-e17",
      difficulty: "medio",
      question: "O hábito contemporâneo conhecido como 'vamping' — permanecer conectado a smartphones e redes sociais durante a madrugada — interage com a biologia adolescente gerando qual ciclo de risco?",
      options: [
        "Compensa o atraso circadiano puberal ao acelerar a produção endógena de melatonina pela luz azul da tela.",
        "Aumenta exclusivamente o desempenho escolar matutino graças ao treino contínuo de multitarefa digital.",
        "A luz azul suprime a melatonina e o conteúdo desperta alerta emocional, agravando a privação crônica de sono e elevando irritabilidade, desatenção, depressão e impulsividade.",
        "Não altera o ritmo circadiano adolescente desde que o jovem durma quatro horas nos dias de semana."
      ],
      correctIndex: 2,
      explanation: "Somando-se ao atraso fisiológico da fase circadiana na puberdade, o uso noturno de telas no quarto bloqueia a sinalização de melatonina e mantém ativação cognitivo-emocional (FOMO, notificações). A privação crônica resultante compromete o controle pré-frontal já em maturação, potencializando sofrimento emocional e riscos comportamentais."
    },
    {
      id: "des-problema-adolescencia-e18",
      difficulty: "medio",
      question: "Ao trabalhar projeto de vida e orientação profissional com adolescentes de contextos periféricos e baixa renda no Brasil, qual postura ética e técnica o psicólogo deve adotar?",
      options: [
        "Reforçar um discurso meramente meritocrático afirmando que basta esforço individual para superar qualquer barreira.",
        "Articular escuta dos desejos e potências do jovem com análise realista das barreiras estruturais, mapeando políticas públicas, bolsas, redes comunitárias e caminhos plurais possíveis.",
        "Desestimular aspirações de ensino superior para evitar frustrações, direcionando-os apenas a subempregos imediatos.",
        "Aplicar modelos padronizados pensados exclusivamente para jovens de alta renda com moratória prolongada."
      ],
      correctIndex: 1,
      explanation: "A Psicologia brasileira (Ana Bock; Marcelo Ribeiro; Maria Célia Lassance) adverte contra dois erros: a ilusão meritocrática que culpabiliza o jovem por desigualdades estruturais e o fatalismo que apequena seus sonhos. Orientar com justiça social significa validar desejos, ampliar repertórios de mundo do trabalho e conectar o adolescente a direitos e oportunidades concretas."
    },
    {
      id: "des-problema-adolescencia-e19",
      difficulty: "dificil",
      question: "No modelo de individuação familiar de Harold Grotevant e Catherine Cooper (1985), qual equilíbrio entre duas dimensões familiares promove melhor exploração identitária e tomada de perspectiva na adolescência?",
      options: [
        "Separação rígida sem afeto combinada à ausência total de expressão de opiniões divergentes em casa.",
        "Fusão simbiótica emocional em que pais e filhos concordam sobre todas as escolhas sem diferenciação.",
        "Controle psicológico elevado combinado à proibição de amizades externas ao núcleo familiar.",
        "Individualidade (autoafirmação e separação respeitada) articulada à conectividade (permeabilidade/escuta e mutualidade afetiva)."
      ],
      correctIndex: 3,
      explanation: "Grotevant e Cooper demonstraram que a exploração identitária madura floresce em famílias que toleram e valorizam pontos de vista distintos (individualidade) dentro de um clima de apoio, respeito e escuta recíproca (conectividade) — superando o falso dilema entre 'ou autonomia ou vínculo familiar'."
    },
    {
      id: "des-problema-adolescencia-e20",
      difficulty: "dificil",
      question: "Na abordagem de 'Life Design' (Construção de Vida) proposta por Mark Savickas e colaboradores internacionais para orientação vocacional de adolescentes e jovens contemporâneos, qual mudança paradigmática ocorre?",
      options: [
        "Substitui-se a narrativa subjetiva do jovem exclusivamente por algoritmos preditivos baseados em notas escolares.",
        "Passa-se de prever o encaixe estático em uma ocupação fixa para co-construir narrativas identitárias flexíveis, significados de trabalho e adaptabilidade ao longo de toda a vida.",
        "Elimina-se o papel do contexto sociocultural focando apenas traços inatos de personalidade medidos aos 15 anos.",
        "Recomenda-se adiar qualquer reflexão sobre futuro e trabalho até depois dos 30 anos de idade."
      ],
      correctIndex: 1,
      explanation: "O paradigma Life Design (Savickas et al., 2009) responde à instabilidade e precarização do trabalho no século XXI: em vez de buscar um único perfil vocacional imutável, ajuda o jovem a reconhecer temas de vida, fortalecer narrativas de agência, explorar múltiplos cenários e desenvolver adaptabilidade contínua."
    },
    {
      id: "des-problema-adolescencia-e21",
      difficulty: "dificil",
      question: "Na avaliação clínica diferencial entre Autolesão Não Suicida (ALNS) e comportamento suicida na adolescência (Matthew Nock; David Klonsky), qual análise é tecnicamente precisa?",
      options: [
        "ALNS e tentativa de suicídio possuem sempre a mesma intenção letal imediata, não havendo diferença funcional.",
        "Como a ALNS não tem intenção de morrer naquele ato, ela descarta risco futuro de comportamento suicida.",
        "Distinguem-se pela ausência de intenção letal na ALNS (função típica de alívio afetivo imediato), mas a ALNS repetitiva é um forte fator de risco prospectivo para tentativas futuras, exigindo avaliação cuidadosa.",
        "Apenas adolescentes com diagnóstico prévio de transtorno bipolar apresentam episódios de autolesão não suicida."
      ],
      correctIndex: 2,
      explanation: "Klonsky e Nock esclarecem que diferenciar intenção letal evita tanto hospitalizações desnecessárias quanto subestimação fatal: embora a ALNS vise primordialmente aliviar dor emocional sem desejo de morrer, sua recorrência eleva a capacidade adquirida para o dano físico (Teoria Interpessoal do Suicídio de Joiner) e prediz risco suicida aumentado se não tratada."
    },
    {
      id: "des-problema-adolescencia-e22",
      difficulty: "dificil",
      question: "Na Terapia Comportamental Dialética adaptada para adolescentes (DBT-A — Alec Miller, Jill Rathus & Marsha Linehan), qual módulo adicional específico foi criado para abordar conflitos familiares e identidade juvenil?",
      options: [
        "O módulo 'Caminhando pelo Caminho do Meio' (Walking the Middle Path), trabalhando dialética familiar, validação mútua e equilíbrio entre aceitação e mudança.",
        "O módulo de interpretação exclusiva de sonhos infantis sem participação dos cuidadores nas sessões de habilidades.",
        "O módulo de abstinência digital absoluta sem treino de regulação emocional ou tolerância ao mal-estar.",
        "O módulo de confronto autoritário em grupo voltado a extinguir rapidamente expressões emocionais intensas."
      ],
      correctIndex: 0,
      explanation: "A DBT-A possui sólida evidência na redução de autolesão e ideação suicida em adolescentes: além de mindfulness, tolerância ao mal-estar, regulação emocional e efetividade interpessoal, inclui pais/cuidadores no treino multifamiliar com o módulo 'Caminhando pelo Caminho do Meio', superando polarizações rígidas entre pais e filhos."
    },
    {
      id: "des-problema-adolescencia-e23",
      difficulty: "dificil",
      question: "Na prevenção do suicídio e da autolesão entre adolescentes em ambientes escolares e mídias digitais (diretrizes da OMS), qual distinção orienta a comunicação responsável?",
      options: [
        "O efeito Werther descreve a proteção gerada por relatos gráficos de métodos; o efeito Papageno indica risco de contágio.",
        "Falar abertamente sobre superação, busca de ajuda e redes de apoio eleva o contágio comportamental entre pares.",
        "Recomenda-se divulgar detalhadamente o método e cartas de despedida na escola para chocar e dissuadir colegas.",
        "O efeito Werther alerta para contágio diante de cobertura sensacionalista ou detalhamento de métodos; o efeito Papageno mostra efeito protetor em narrativas de enfrentamento e busca de ajuda."
      ],
      correctIndex: 3,
      explanation: "As diretrizes da OMS para mídia e escolas baseiam-se na evidência dos efeitos Werther (risco de contágio/imitação — particularmente elevado em adolescentes — quando há romantização ou descrição de métodos) e Papageno (proteção ao destacar histórias realistas de enfrentamento da crise e acesso a ajuda qualificada)."
    },
    {
      id: "des-problema-adolescencia-e24",
      difficulty: "dificil",
      question: "Integrando o Modelo de Estresse de Minoria (Ilan Meyer) e os achados do Family Acceptance Project (Caitlin Ryan) sobre adolescentes LGBTQIA+ e minorias étnico-raciais, qual conclusão orienta a clínica?",
      options: [
        "As maiores taxas de depressão e risco suicida decorrem intrinsecamente da orientação sexual ou identidade em si.",
        "O sofrimento aumentado resulta do estresse crônico de estigma, discriminação e rejeição; comportamentos concretos de aceitação familiar reduzem drasticamente depressão, abuso de substâncias e risco suicida.",
        "Manter neutralidade distante diante de violência homofóbica ou racista na escola protege o adolescente de conflitos.",
        "Apenas o afastamento total da família de origem melhora a saúde mental, sem utilidade de psicoeducação parental."
      ],
      correctIndex: 1,
      explanation: "Ilan Meyer demonstrou que estressores distais (discriminação, violência) e proximais (estigma internalizado, ocultamento) explicam disparidades em saúde mental. Caitlin Ryan comprovou que mesmo pequenas mudanças nos pais rumo à aceitação e defesa do filho geram quedas expressivas no risco de depressão e suicídio."
    },
    {
      id: "des-problema-adolescencia-e25",
      difficulty: "dificil",
      question: "Por que a Entrevista Motivacional (William Miller & Stephen Rollnick) mostra elevada adequação clínica com adolescentes frequentemente encaminhados contra a própria vontade por pais ou escolas (ex.: uso de substâncias ou baixo engajamento)?",
      options: [
        "Porque evita confronto autoritário ('reflexo de endireitamento'), respeita a autonomia crescente do jovem e evoca suas próprias razões e valores diante da ambivalência.",
        "Porque utiliza persuasão diretiva intensa e alertas amedrontadores para quebrar rapidamente a resistência juvenil.",
        "Porque transfere aos pais a definição unilateral de todas as metas comportamentais do tratamento.",
        "Porque exige que o adolescente já chegue no estágio de ação plena antes de iniciar qualquer diálogo clínico."
      ],
      correctIndex: 0,
      explanation: "Confrontar adolescentes ambivalentes costuma disparar reatância psicológica e fortalecimento da fala de manutenção. A Entrevista Motivacional alinha-se diretamente às tarefas desenvolvimentais da adolescência: postura colaborativa, escuta reflexiva, respeito à autonomia e evocação de 'fala de mudança' conectada às metas do próprio jovem."
    },
    {
      id: "des-problema-adolescencia-e26",
      difficulty: "dificil",
      question: "No âmbito do Estatuto da Criança e do Adolescente (ECA) e da atuação psicológica nas políticas públicas (SUAS e SINASE), qual diretriz fundamenta a abordagem frente a adolescentes em conflito com a lei?",
      options: [
        "A privação de liberdade em regime fechado constitui a medida prioritária para qualquer ato infracional leve.",
        "O psicólogo atua prioritariamente como perito punitivo voltado a confirmar periculosidade inata do jovem.",
        "A excepcionalidade e brevidade da internação, priorizando medidas socioeducativas em meio aberto (LA/PSC), escolarização, fortalecimento de vínculos familiares e projeto de vida.",
        "A suspensão de direitos educacionais e de saúde mental durante o cumprimento da medida socioeducativa."
      ],
      correctIndex: 2,
      explanation: "O ECA e o SINASE (Lei nº 12.594/2012) concebem o adolescente como pessoa em condição peculiar de desenvolvimento: medidas em meio aberto (Liberdade Assistida e Prestação de Serviços à Comunidade) têm prioridade e melhores evidências de reintegração do que a institucionalização, cabendo ao psicólogo construir projetos de responsabilização, cuidado e garantia de direitos."
    }
  ]);

  // =========================================================================
  // 7. ENVELHECIMENTO SAUDÁVEL (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("des-problema-envelhecimento", [
    {
      id: "des-problema-envelhecimento-e01",
      difficulty: "facil",
      question: "No Relatório Mundial de Envelhecimento e Saúde da Organização Mundial da Saúde (OMS), como é definido o conceito contemporâneo de 'Envelhecimento Saudável'?",
      options: [
        "Como o processo de desenvolver e manter a capacidade funcional — fruto da interação entre capacidade intrínseca e ambiente — que permite o bem-estar na idade avançada.",
        "Como a ausência absoluta de qualquer doença crônica diagnosticada, como hipertensão ou diabetes, após os 60 anos.",
        "Como a manutenção obrigatória do desempenho físico e da velocidade cognitiva idênticos aos dos vinte e cinco anos.",
        "Como a responsabilidade exclusivamente individual de evitar o envelhecimento biológico por meio de estética e suplementos."
      ],
      correctIndex: 0,
      explanation: "A OMS (2015, Década do Envelhecimento Saudável 2021–2030) superou a visão biomédica restrita à ausência de doenças: envelhecer de forma saudável significa preservar a capacidade funcional para ser e fazer aquilo que a pessoa valoriza, combinando saúde intrínseca com ambientes acessíveis, seguros e inclusivos."
    },
    {
      id: "des-problema-envelhecimento-e02",
      difficulty: "facil",
      question: "Na avaliação da autonomia funcional na velhice (escalas de Katz e de Lawton & Brody), qual diferença separa corretamente Atividades Básicas de Vida Diária (ABVDs) de Atividades Instrumentais de Vida Diária (AIVDs)?",
      options: [
        "ABVDs incluem gerenciar finanças e usar transporte público; AIVDs incluem banhar-se e alimentar-se sozinho.",
        "AIVDs são perdidas primeiro no envelhecimento normal saudável; ABVDs nunca são afetadas em demências avançadas.",
        "Ambas avaliam exclusivamente força muscular de membros superiores, sem relação com funções executivas.",
        "ABVDs envolvem autocuidado elementar (banho, vestir-se, alimentação, continência); AIVDs envolvem tarefas complexas na comunidade (finanças, medicação, compras, transporte)."
      ],
      correctIndex: 3,
      explanation: "Na psicogerontologia, as AIVDs (gerir dinheiro, preparar refeições, organizar remédios, locomover-se na cidade) demandam maior integridade executiva e costumam ser os primeiros indicadores sensíveis de declínio funcional em processos patológicos, enquanto as ABVDs abrangem o autocuidado corporal básico."
    },
    {
      id: "des-problema-envelhecimento-e03",
      difficulty: "facil",
      question: "O que propõe a Teoria da Atividade (Robert Havighurst, 1961) sobre a promoção de satisfação e bem-estar após a aposentadoria e na velhice?",
      options: [
        "Que o afastamento progressivo de papéis sociais e comunitários é desejável e inevitável para preservar energia.",
        "Que permanecer social, física e mentalmente ativo — substituindo papéis perdidos por novos engajamentos significativos — favorece autoestima e qualidade de vida.",
        "Que apenas atividades profissionais remuneradas em tempo integral mantêm a satisfação vital na terceira idade.",
        "Que a quantidade bruta de compromissos cansativos supera a qualidade afetiva ou o sentido pessoal das tarefas."
      ],
      correctIndex: 1,
      explanation: "Formulada como contraponto à Teoria do Desengajamento, a Teoria da Atividade de Havighurst sustenta que manter engajamento social, projetos comunitários, lazer ativo e vínculos significativos sustenta o senso de utilidade e o bem-estar na velhice, especialmente quando os papéis são escolhidos pelo próprio idoso."
    },
    {
      id: "des-problema-envelhecimento-e04",
      difficulty: "facil",
      question: "Como a Teoria da Continuidade, desenvolvida por Robert Atchley (1989), complementa a compreensão do envelhecimento bem-sucedido?",
      options: [
        "Afirmando que pessoas idosas devem rejeitar toda sua biografia anterior e reinventar completamente a personalidade aos 65 anos.",
        "Defendendo que idosos mais introspectivos só atingem bem-estar se adotarem agendas sociais agitadas e extrovertidas.",
        "Mostrando que adultos mais velhos buscam preservar continuidade interna (valores, identidade, interesses) e externa (hábitos e laços), adaptando-os às novas fases.",
        "Sugerindo que a personalidade se cristaliza rigidamente na velhice, impedindo qualquer ajuste frente a perdas."
      ],
      correctIndex: 2,
      explanation: "Robert Atchley (1989) demonstrou que o envelhecimento adaptativo não segue uma receita única de hiperatividade: pessoas que sempre valorizaram leitura e poucos amigos íntimos prosperam mantendo esse estilo adaptado, conectando passado, presente e futuro com coerência identitária."
    },
    {
      id: "des-problema-envelhecimento-e05",
      difficulty: "facil",
      question: "Qual impacto psicossocial os programas e espaços de convivência intergeracional (reunindo pessoas idosas, jovens e crianças) promovem no combate ao etarismo?",
      options: [
        "Reforçam o estereótipo de fragilidade dos idosos ao restringi-los ao papel passivo de receptores de caridade.",
        "Aumentam o conflito geracional e a solidão dos idosos por expô-los a ritmos comunicativos diferentes.",
        "Beneficiam exclusivamente as crianças e adolescentes, sem efeito mensurável sobre humor ou cognição dos idosos.",
        "Desconstroem estereótipos etaristas nos jovens e fortalecem senso de generatividade, propósito, pertencimento e vitalidade nos idosos."
      ],
      correctIndex: 3,
      explanation: "Estudos sobre convivência intergeracional (alinhados à OMS no combate ao idadismo) confirmam benefícios mútuos: o contato cooperativo horizontal reduz preconceitos etários em gerações mais novas e ativa propósito, estimulação cognitiva e valorização da memória histórica entre pessoas idosas."
    },
    {
      id: "des-problema-envelhecimento-e06",
      difficulty: "facil",
      question: "Entre as intervenções de estilo de vida mais respaldadas para promover envelhecimento saudável e neuroproteção na velhice, qual papel desempenha a prática regular de exercício físico (aeróbico e de força)?",
      options: [
        "Preserva massa muscular e equilíbrio (prevenindo quedas), melhora o humor e o sono, otimiza a circulação cerebral e estimula neuroplasticidade.",
        "É desaconselhada após os 70 anos pelo risco elevado de acelerar a perda de densidade óssea e massa muscular.",
        "Traz benefícios estritamente estéticos e cardiológicos, sem impacto sobre sintomas depressivos ou funções executivas.",
        "Substitui integralmente o acompanhamento médico e a estimulação social em quadros de depressão geriátrica."
      ],
      correctIndex: 0,
      explanation: "A atividade física adaptada às condições individuais (caminhada, treino de força/resistência, equilíbrio como tai chi) é uma das intervenções mais potentes da gerontologia: reduz risco de quedas e sarcopenia, eleva fatores neurotróficos (como BDNF), protege o hipocampo e atua como antidepressivo e ansiolítico adjuvante."
    },
    {
      id: "des-problema-envelhecimento-e07",
      difficulty: "facil",
      question: "Como a inclusão digital orientada (uso seguro de smartphones, videochamadas, serviços bancários e redes de interesse) pode favorecer o envelhecimento saudável?",
      options: [
        "Deve ser evitada após os 65 anos porque o cérebro idoso perdeu a plasticidade necessária para aprender ferramentas digitais.",
        "Substitui por completo o valor dos encontros presenciais, eliminando a importância de centros de convivência.",
        "Amplia a autonomia funcional cotidiana, estimula novas aprendizagens cognitivas e facilita a manutenção de vínculos afetivos à distância.",
        "Elimina sozinha o risco de golpes financeiros, dispensando educação digital preventiva e suporte familiar."
      ],
      correctIndex: 2,
      explanation: "Aprender tecnologias digitais com mediação respeitosa (evitando impaciência etarista) comprova na prática a neuroplasticidade tardia, fortalece a autoeficácia, facilita acesso a serviços de saúde e comunicação com familiares distantes e reduz o isolamento — devendo incluir orientação sobre segurança contra fraudes."
    },
    {
      id: "des-problema-envelhecimento-e08",
      difficulty: "facil",
      question: "No acolhimento clínico e de saúde a pessoas idosas, qual conduta combate o mito etarista da 'velhice assexuada'?",
      options: [
        "Evitar abordar intimidade, afetividade e saúde sexual em consultas com maiores de 65 anos por respeito moral.",
        "Reconhecer o direito ao prazer, ao afeto e à intimidade na velhice, oferecendo escuta livre de julgamentos e informação sobre prevenção de ISTs e adaptações fisiológicas.",
        "Presumir que o interesse afetivo-sexual em pessoas idosas viúvas indica invariavelmente desinibição demencial.",
        "Orientar que apenas vínculos conjugais iniciados na juventude são socialmente saudáveis após a aposentadoria."
      ],
      correctIndex: 1,
      explanation: "O preconceito de que pessoas idosas não têm desejos afetivos ou sexuais invisibiliza sua subjetividade e contribui inclusive para o aumento de ISTs nessa faixa etária por falta de orientação preventiva. Escuta respeitosa legitima afetividade, autocuidado e novas parcerias na velhice."
    },
    {
      id: "des-problema-envelhecimento-e09",
      difficulty: "facil",
      question: "À luz do Estatuto da Pessoa Idosa (Lei nº 10.741/2003) e da Rede de Proteção no Brasil, quais formas de violência contra a pessoa idosa exigem identificação ativa e notificação pelos profissionais de saúde?",
      options: [
        "Violência física, psicológica (humilhação/ameaça), financeira/patrimonial (apropriação de aposentadoria), negligência/abandono, sexual e autonegligência.",
        "Apenas agressões físicas com lesões corporais visíveis praticadas por pessoas desconhecidas fora do ambiente doméstico.",
        "Somente maus-tratos ocorridos dentro de instituições asilares, uma vez que conflitos familiares são estritamente privados.",
        "Exclusivamente a violência patrimonial envolvendo heranças, não cabendo notificação em casos de negligência de cuidados."
      ],
      correctIndex: 0,
      explanation: "A maioria das violações contra pessoas idosas ocorre no próprio ambiente familiar ou de cuidado, com altíssima prevalência de negligência, violência psicológica e abuso financeiro/patrimonial. O art. 19 do Estatuto da Pessoa Idosa torna obrigatória a comunicação de suspeita ou confirmação de violência pelos profissionais de saúde."
    },
    {
      id: "des-problema-envelhecimento-e10",
      difficulty: "medio",
      question: "Segundo os critérios do DSM-5-TR e a avaliação neuropsicológica do envelhecimento, qual divisor clínico distingue o 'Transtorno Neurocognitivo Leve' (Comprometimento Cognitivo Leve) do 'Transtorno Neurocognitivo Maior' (Demência)?",
      options: [
        "No transtorno leve ocorre perda imediata da linguagem e da capacidade de vestir-se sozinho logo nos primeiros meses.",
        "No transtorno leve não existe nenhuma diferença de desempenho cognitivo em relação ao envelhecimento normal.",
        "O transtorno neurocognitivo leve progride obrigatoriamente em 100% dos pacientes para Doença de Alzheimer em um ano.",
        "No transtorno leve o declínio cognitivo é modesto e a independência nas atividades cotidianas (AIVDs) permanece preservada (com mais esforço/compensação); no maior há comprometimento da independência funcional."
      ],
      correctIndex: 3,
      explanation: "Na classificação do DSM-5-TR, o critério funcional é central: no Transtorno Neurocognitivo Leve (CCL), há queda objetiva em um ou mais domínios além da senescência, mas o idoso mantém independência funcional usando estratégias compensatórias (listas, agendas) — sendo janela preciosa para controle de fatores de risco e reabilitação."
    },
    {
      id: "des-problema-envelhecimento-e11",
      difficulty: "medio",
      question: "Nos relatórios internacionais da Comissão Lancet sobre Prevenção de Demência (Livingston et al., 2020/2024), por que a perda auditiva não tratada a partir da meia-idade destaca-se entre os maiores fatores de risco modificáveis para declínio cognitivo?",
      options: [
        "Porque a presbiacusia lesiona diretamente o córtex motor primário, causando paralisia progressiva dos membros.",
        "Porque o esforço auditivo constante sobrecarrega recursos cognitivos, reduz estimulação auditiva-cortical e promove afastamento social e isolamento.",
        "Porque o uso de aparelhos auditivos agrava a confusão mental e deve ser evitado em idosos acima de 70 anos.",
        "Porque a perda auditiva indica sempre demência já instalada e não responde a nenhuma forma de reabilitação."
      ],
      correctIndex: 1,
      explanation: "A Comissão Lancet aponta a deficiência auditiva não reabilitada como um dos fatores modificáveis de maior peso populacional para demência: dificuldade para acompanhar conversas leva o idoso a retrair-se socialmente (isolamento/depressão) e gera sobrecarga executiva permanente. Avaliar a audição e adaptar aparelhos auditivos protege cognição e vínculos."
    },
    {
      id: "des-problema-envelhecimento-e12",
      difficulty: "medio",
      question: "Nos estudos de Yaakov Stern sobre envelhecimento cerebral saudável, qual é a diferença técnica entre 'reserva cerebral' (modelo passivo) e 'reserva cognitiva' (modelo ativo)?",
      options: [
        "Reserva cerebral refere-se a aspectos estruturais quantitativos (volume cerebral, número de neurônios/sinapses); reserva cognitiva refere-se à eficiência, flexibilidade e recrutamento compensatório de redes construídas por experiências ao longo da vida.",
        "Reserva cerebral constrói-se apenas após os 60 anos com jogos digitais; reserva cognitiva é estritamente genética.",
        "Ambos os conceitos descrevem a imunidade biológica absoluta contra placas beta-amiloides e acidentes vasculares.",
        "Reserva cognitiva depende exclusivamente de testes de QI na infância, não sendo modulada por trabalho, línguas ou lazer."
      ],
      correctIndex: 0,
      explanation: "Yaakov Stern diferencia a capacidade estrutural do hardware encefálico (reserva cerebral) da flexibilidade funcional do 'software' (reserva cognitiva), alimentada continuamente por educação, ocupação desafiadora, bilinguismo, artes, atividade física e interações sociais ricas — permitindo sustentar funcionamento mesmo diante de patologia cerebral."
    },
    {
      id: "des-problema-envelhecimento-e13",
      difficulty: "medio",
      question: "Na psicogerontologia baseada em evidências, o que caracteriza uma oficina de estimulação cognitiva ou reabilitação neuropsicológica eticamente conduzida com pessoas idosas?",
      options: [
        "Vender jogos digitais padronizados prometendo cura definitiva da Doença de Alzheimer em poucas semanas.",
        "Aplicar exercícios repetitivos infantilizados descolados das necessidades reais do cotidiano da pessoa idosa.",
        "Combinar estímulo de funções executivas/memória com estratégias compensatórias ecológicas (agendas, pistas, organização ambiental), psicoeducação e fortalecimento de autoeficácia.",
        "Exigir desempenho rápido sob forte pressão competitiva para expor publicamente quem tem lapsos de memória."
      ],
      correctIndex: 2,
      explanation: "Estudos como o ensaio clínico ACTIVE e revisões de reabilitação neuropsicológica (Malloy-Diniz et al.) mostram que o treino cognitivo traz maiores ganhos funcionais reais quando integra estratégias aplicáveis à vida diária (compensação externa/interna, rotina, foco em metas significativas) em clima acolhedor, sem promessas pseudocientíficas."
    },
    {
      id: "des-problema-envelhecimento-e14",
      difficulty: "medio",
      question: "Sobre a psicoterapia com pessoas idosas (como TCC adaptada, Terapia Interpessoal e Terapia de Revisão de Vida), o que comprovam as metanálises clínicas contemporâneas?",
      options: [
        "Pessoas acima de 65 anos apresentam rigidez psicológica excessiva que inviabiliza ganhos significativos em psicoterapia.",
        "Apenas o tratamento medicamentoso mostra eficácia para depressão e ansiedade na velhice, dispensando escuta clínica.",
        "Psicoterapeutas devem adotar metas mínimas de mero conforto passivo, evitando trabalhar novos projetos de vida.",
        "A psicoterapia apresenta eficácia equivalente à obtida em adultos mais jovens, beneficiando-se de ajustes respeitosos (ritmo, acessibilidade sensorial, foco em perdas, papéis e sentido)."
      ],
      correctIndex: 3,
      explanation: "A crença histórica de que idosos são 'velhos demais para mudar' (atribuída inclusive a visões antigas que hoje foram superadas) é um mito etarista refutado por amplas metanálises: TCC, Terapia Interpessoal, Terapia de Resolução de Problemas e Revisão de Vida apresentam alta eficácia na redução de depressão, ansiedade e desesperança na velhice."
    },
    {
      id: "des-problema-envelhecimento-e15",
      difficulty: "medio",
      question: "O Modelo de Comboio Social (Convoy Model), proposto por Toni Antonucci e Robert Kahn, oferece uma lente complementar à teoria de Carstensen sobre suporte social na velhice. O que ele propõe?",
      options: [
        "Que cada pessoa atravessa a vida cercada por círculos concêntricos de vínculos (íntimos, próximos e periféricos) que evoluem em estrutura e função, sendo a qualidade percebida do apoio mais protetora do que o número bruto de contatos.",
        "Que os círculos de apoio social permanecem estáticos e idênticos da infância até os 90 anos sem renovação.",
        "Que apenas laços familiares consanguíneos — nunca amizades escolhidas — oferecem suporte emocional eficaz na velhice.",
        "Que receber ajuda excessiva e unilateral sem oportunidade de retribuir sempre eleva a autoestima da pessoa idosa."
      ],
      correctIndex: 0,
      explanation: "No Modelo de Comboio Social de Antonucci e Kahn, o círculo mais interno (cônjuge, filhos, melhores amigos) tende a manter grande estabilidade e centralidade afetiva, enquanto círculos externos variam com trabalho e transições. Pesquisas confirmam ainda que poder também dar apoio (reciprocidade) fortalece dignidade e saúde mental no idoso."
    },
    {
      id: "des-problema-envelhecimento-e16",
      difficulty: "medio",
      question: "Após sofrer uma queda em casa sem fratura grave, uma senhora de 76 anos passa a evitar sair à rua, abandona o grupo de dança e restringe caminhadas por pavor de cair novamente. Qual ciclo psicofuncional ('síndrome pós-queda') está em curso?",
      options: [
        "Uma adaptação prudente do Modelo SOC que preserva força muscular e reduz automaticamente o risco de novas quedas.",
        "Um ciclo de evitação ansiogênica: o medo excessivo reduz mobilidade, acelera fraqueza muscular/perda de equilíbrio, amplia isolamento e, paradoxalmente, aumenta o risco real de cair.",
        "Uma expressão saudável da Teoria da Seletividade Socioemocional voltada a concentrar afetos dentro de casa.",
        "Um sinal patognomônico de demência frontotemporal que contraindica fisioterapia ou suporte psicológico."
      ],
      correctIndex: 1,
      explanation: "O medo de cair (síndrome pós-queda) é frequente e altamente incapacitante: a restrição drástica de atividades provoca descondicionamento físico, perda de confiança, depressão e isolamento. Intervenções integradas — fisioterapia de equilíbrio, adaptação ambiental segura e abordagem psicológica do medo — quebram esse ciclo."
    },
    {
      id: "des-problema-envelhecimento-e17",
      difficulty: "medio",
      question: "Qual diferença os estudos organizacionais e gerontológicos encontram entre aposentadoria voluntária/planejada (incluindo Programas de Preparação para Aposentadoria — PPA) e aposentadoria involuntária (por demissão ou adoecimento súbito)?",
      options: [
        "Ambas geram exatamente o mesmo nível de satisfação vital porque o tempo livre compensa qualquer perda.",
        "A aposentadoria voluntária costuma produzir pior adaptação emocional devido à excessiva reflexão prévia.",
        "A aposentadoria involuntária associa-se a maior risco de sintomas depressivos, perda de controle e piora de saúde, enquanto planejamento prévio de projetos, finanças e redes protege o bem-estar.",
        "Os PPAs devem focar exclusivamente cálculos previdenciários, evitando discutir identidade, lazer ou vínculos."
      ],
      correctIndex: 2,
      explanation: "A sensação de controle e agência sobre a transição é determinante: quem se aposenta abruptamente por demissão etarista ou doença sofre ruptura identitária e maior vulnerabilidade emocional. Programas de Preparação para Aposentadoria (PPAs) ampliam o repertório de projetos, autocuidado, vínculos comunitários e educação financeira antes do desligamento."
    },
    {
      id: "des-problema-envelhecimento-e18",
      difficulty: "medio",
      question: "Em uma consulta psicológica ou médica à qual um idoso lúcido de 79 anos comparece acompanhado da filha, o profissional dirige todas as perguntas apenas à filha e decide o plano terapêutico sem consultar o paciente. Qual violação ética e técnica ocorre?",
      options: [
        "Conduta protetiva padrão recomendada para poupar a memória de trabalho do paciente idoso.",
        "Aplicação correta do modelo de decisão paternalista voltado a reduzir a sobrecarga da cuidadora familiar.",
        "Estratégia válida de comunicação assertiva prevista no Estatuto da Pessoa Idosa para maiores de 75 anos.",
        "Idadismo institucional que viola a autonomia decisória do idoso lúcido; o profissional deve dirigir-se diretamente a ele, integrando a família de modo colaborativo e com consentimento."
      ],
      correctIndex: 3,
      explanation: "Tratar o idoso acompanhado como 'terceira pessoa ausente' na própria consulta é forma cotidiana de etarismo clínico que infantiliza, reduz adesão terapêutica e fere o direito à autonomia garantido pelo Estatuto da Pessoa Idosa e pelo Código de Ética do CFP. A pessoa idosa lúcida é sempre a interlocutora central de seu cuidado."
    },
    {
      id: "des-problema-envelhecimento-e19",
      difficulty: "dificil",
      question: "No Modelo Ecológico do Envelhecimento (Pressão Ambiental / Competência-Pressão), formulado por M. Powell Lawton e Lucille Nahemow (1973), qual princípio orienta intervenções ambientais para preservar a autonomia de idosos?",
      options: [
        "O comportamento e o bem-estar resultam do ajuste entre a competência pessoal do idoso e a demanda do ambiente: ambientes bem calibrados (acessíveis mas estimulantes) evitam tanto sobrecarga quanto hipoestimulação.",
        "Quanto menor for qualquer exigência ambiental (fazendo tudo pelo idoso), maior será automaticamente sua autonomia funcional e satisfação.",
        "As características físicas da moradia e da cidade não modificam o nível de dependência de pessoas com perdas sensoriais.",
        "Apenas pessoas com altíssima competência física beneficiam-se de adaptações ambientais como barras de apoio e boa iluminação."
      ],
      correctIndex: 0,
      explanation: "A hipótese da docilidade ambiental de Lawton e Nahemow mostra que, à medida que a competência física ou sensorial diminui, o ambiente pesa ainda mais sobre a funcionalidade: excesso de barreiras gera ansiedade e incapacidade, enquanto superproteção extrema ('fazer tudo por ele') gera desuso e perda de habilidades. O ideal é a 'zona de máximo desempenho e conforto'."
    },
    {
      id: "des-problema-envelhecimento-e20",
      difficulty: "dificil",
      question: "Por que a clássica Teoria do Desengajamento (Elaine Cumming & William Henry, 1961) foi amplamente refutada pela psicogerontologia contemporânea e criticada do ponto de vista ético-político?",
      options: [
        "Porque propunha que idosos deveriam permanecer em empregos de alta carga horária até os 90 anos.",
        "Porque ignorou a existência da finitude biológica ao defender que não ocorrem perdas físicas na velhice.",
        "Porque postulava o afastamento mútuo entre idoso e sociedade como universal, inevitável e benéfico — falhando empiricamente e arriscando legitimar políticas excludentes e abandono social.",
        "Porque fundamentava-se na Teoria da Seletividade Socioemocional de Laura Carstensen sem validar escolhas afetivas."
      ],
      correctIndex: 2,
      explanation: "Cumming e Henry (1961) retrataram o desligamento social da velhice como norma funcional universal. Pesquisas subsequentes provaram que muitos idosos afastados sofrem exclusão involuntária e depressão, enquanto a seletividade descrita por Carstensen é escolha ativa focada em qualidade emocional — e não retirada passiva imposta pela sociedade."
    },
    {
      id: "des-problema-envelhecimento-e21",
      difficulty: "dificil",
      question: "Segundo a síntese de evidências da Comissão Lancet (Livingston et al., 2020/2024), cerca de 40% a 45% dos casos mundiais de demência poderiam ser prevenidos ou retardados atuando sobre fatores modificáveis ao longo de toda a vida. Qual conjunto reúne corretamente fatores de diferentes etapas do ciclo vital?",
      options: [
        "Apenas herança genética APOE-e4, idade cronológica acima de 80 anos e cor dos olhos.",
        "Baixa escolaridade precoce; hipertensão, perda auditiva, obesidade, traumatismo craniano e LDL alto na meia-idade; tabagismo, depressão, isolamento social, sedentarismo, poluição, diabetes e perda visual não tratada na velhice.",
        "Exclusivamente uso de suplementos vitamínicos após os 75 anos e resolução diária de palavras cruzadas isoladas.",
        "Apenas privação de redes sociais digitais na adolescência sem influência de saúde cardiovascular ou escolaridade."
      ],
      correctIndex: 1,
      explanation: "O modelo de curso de vida da Comissão Lancet demonstra que a saúde cerebral tardia se constrói desde cedo e nunca é tarde demais para agir: ampliar escolaridade, tratar audição/visão, controlar pressão/glicemia/colesterol, tratar depressão, praticar exercícios e combater o isolamento social exercem impacto preventivo maciço."
    },
    {
      id: "des-problema-envelhecimento-e22",
      difficulty: "dificil",
      question: "Nas pesquisas de John Cacioppo e Julianne Holt-Lunstad sobre solidão crônica e isolamento social na velhice, quais mecanismos psicobiológicos explicam o aumento expressivo de morbimortalidade (comparável a fatores clássicos como tabagismo moderado)?",
      options: [
        "O efeito é meramente simbólico e restrito à tristeza subjetiva, sem alterações cardiovasculares ou imunológicas.",
        "A solidão eleva exclusivamente a inteligência cristalizada por ampliar o tempo disponível para leitura solitária.",
        "Apenas pessoas sem filhos biológicos apresentam risco aumentado por solidão, independente da rede de amigos.",
        "Hipervigilância crônica a ameaças sociais, ativação prolongada do eixo HPA, inflamação sistêmica, sono fragmentado e menor adesão a comportamentos de autocuidado."
      ],
      correctIndex: 3,
      explanation: "John Cacioppo (neurociência social da solidão) e as metanálises de Julianne Holt-Lunstad provaram que a solidão crônica sinaliza perigo evolutivo ao cérebro, desencadeando respostas neuroendócrinas e inflamatórias sustentadas, elevação da pressão arterial, pior sono e maior risco de declínio cognitivo e mortalidade precoce — tornando o vínculo social uma questão de saúde pública."
    },
    {
      id: "des-problema-envelhecimento-e23",
      difficulty: "dificil",
      question: "No manejo de Sintomas Comportamentais e Psicológicos das Demências (SCPD — como agitação, desorientação ou angústia vespertina), qual princípio fundamenta intervenções psicossociais não farmacológicas recomendadas como primeira linha?",
      options: [
        "Compreender o comportamento como comunicação de necessidade não atendida (dor, medo, ruído, confusão), usando validação emocional, musicoterapia, rotina calma e ambiente previsível em vez de confronto rígido.",
        "Confrontar repetidamente e corrigir com firmeza cada erro de memória do idoso para forçá-lo a aceitar a realidade atual.",
        "Recorrer prioritariamente à contenção física ou sedação antipsicótica imediata antes de avaliar dor, infecção ou gatilhos ambientais.",
        "Mudar diariamente os móveis e cuidadores de referência para estimular novidade constante em quadros demenciais avançados."
      ],
      correctIndex: 0,
      explanation: "Modelos centrados na pessoa (Tom Kitwood; Terapia de Validação de Naomi Feil) mostram que discutir logicamente com um idoso com demência moderada/avançada ('sua mãe já morreu há 30 anos!') amplifica pânico e agitação. Investigar dor/desconforto, validar a emoção subjacente, oferecer música afetiva e ambientes tranquilos e previsíveis reduz sofrimento e uso desnecessário de psicofármacos."
    },
    {
      id: "des-problema-envelhecimento-e24",
      difficulty: "dificil",
      question: "Na avaliação psicológica e neuropsicológica de pessoas idosas no Brasil (especialmente com instrumentos de rastreio como MEEM e MoCA), qual cuidado psicométrico é indispensável para evitar falsos diagnósticos de demência?",
      options: [
        "Aplicar os mesmos pontos de corte norte-americanos padronizados para universitários a idosos brasileiros com baixa escolaridade.",
        "Considerar pontos de corte normatizados para a escolaridade brasileira, avaliar déficits visuais/auditivos prévios, escolarização qualitativa e integrar entrevista funcional com informante.",
        "Substituir completamente a anamnese clínica e a avaliação das AIVDs pela pontuação isolada de um único teste breve.",
        "Ignorar uso de benzodiazepínicos, privação de sono e sintomas depressivos ao interpretar escores cognitivos baixos."
      ],
      correctIndex: 1,
      explanation: "No Brasil (Brucki et al.; Bertolucci et al.; Malloy-Diniz et al.), a heterogeneidade educacional é enorme: aplicar cortes únicos de MEEM ou MoCA sem ajuste de escolaridade gera altíssima taxa de falsos positivos em idosos pouco escolarizados e falsos negativos em altamente escolarizados. Avaliar visão/audição, fármacos, humor e funcionalidade cotidiana é indispensável."
    },
    {
      id: "des-problema-envelhecimento-e25",
      difficulty: "dificil",
      question: "Refinando a Teoria da Seletividade Socioemocional de Carstensen, Susan Charles (2010) formulou o modelo SAVI (Strength and Vulnerability Integration — Integração de Força e Vulnerabilidade) sobre emoção no envelhecimento. O que esse modelo acrescenta?",
      options: [
        "Que idosos regulam qualquer tipo de estresse melhor do que adultos jovens, mesmo em crises agudas inescapáveis.",
        "Que idosos perdem integralmente a força de regulação emocional cotidiana a partir dos 65 anos.",
        "Que a regulação emocional tardia depende exclusivamente de medicações ansiolíticas e não de experiência vivida.",
        "Que idosos possuem 'força' (experiência e seleção para evitar/desescalar estressores cotidianos), mas enfrentam maior 'vulnerabilidade' fisiológica quando expostos a estresse intenso, crônico e inescapável."
      ],
      correctIndex: 3,
      explanation: "O modelo SAVI de Susan Charles (2010) explica brilhantemente quando a vantagem emocional da velhice funciona e quando falha: no dia a dia, idosos usam experiência e seletividade para evitar conflitos e manter bem-estar; porém, diante de estressores severos e inevitáveis (dor crônica, perda de rede, pobreza extrema, doença grave), a menor flexibilidade autonômica dificulta a recuperação fisiológica."
    },
    {
      id: "des-problema-envelhecimento-e26",
      difficulty: "dificil",
      question: "No marco legal e das políticas públicas brasileiras de proteção ao envelhecimento saudável (Constituição Federal art. 230, Estatuto da Pessoa Idosa e SUAS/SUS), como se estrutura a responsabilidade pelo cuidado e pela prevenção do isolamento?",
      options: [
        "Como obrigação exclusiva das filhas mulheres da família nuclear, isentando o Estado de ofertar serviços de apoio.",
        "Como dever restrito à institucionalização em ILPIs públicas assim que surge qualquer dependência nas AIVDs.",
        "Como responsabilidade compartilhada entre família, sociedade e Estado, articulando atenção básica em saúde, Centros de Convivência, Centros-Dia (alívio ao cuidador) e garantia de direitos.",
        "Como política voltada unicamente à distribuição de benefícios previdenciários sem ações comunitárias ou de saúde mental."
      ],
      correctIndex: 2,
      explanation: "Tanto a Constituição Federal (art. 230) quanto o Estatuto da Pessoa Idosa (Lei nº 10.741/2003) estabelecem corresponsabilidade tripartite (família, sociedade e Estado). Fortalecer equipamentos intermediários — como Centros de Convivência, Centros-Dia, apoio domiciliar e grupos para cuidadores — previne isolamento, sobrecarga familiar, violência e institucionalização precoce."
    }
  ]);
})();
