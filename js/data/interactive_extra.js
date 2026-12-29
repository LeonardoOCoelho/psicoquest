(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.TF_BANK = window.PsicoQuest.TF_BANK || [];
  window.PsicoQuest.MATCH_BANK = window.PsicoQuest.MATCH_BANK || [];
  window.PsicoQuest.CLINICAL_CASES = window.PsicoQuest.CLINICAL_CASES || [];
  window.PsicoQuest.MINIGAMES = window.PsicoQuest.MINIGAMES || {};
  window.PsicoQuest.MINIGAMES.trueOrMyth = window.PsicoQuest.MINIGAMES.trueOrMyth || [];

  /* =========================================================================
     1. TRUE / FALSE BANK EXTRA (54 itens: tfx-01 .. tfx-54)
        - 20 Psicologia Hospitalar (hos-*)
        - 16 Institucional & Trabalho (pot-*)
        - 18 Desenvolvimento / Papalia (des-fase-*)
     ========================================================================= */
  var extraTF = [
    /* ===== PSICOLOGIA HOSPITALAR (20 itens: tfx-01 .. tfx-20) ===== */
    {
      id: "tfx-01",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-fundamentos"],
      difficulty: "facil",
      statement: "Na Psicologia Hospitalar, o atendimento psicológico tem como foco a tríade paciente, família e equipe de saúde, e não apenas o paciente isolado.",
      isTrue: true,
      explanation: "A clínica hospitalar compreende o adoecimento e a hospitalização como fenômenos relacionais que afetam o paciente, seus familiares e os profissionais envolvidos no cuidado."
    },
    {
      id: "tfx-02",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-fundamentos"],
      difficulty: "facil",
      statement: "O psicólogo hospitalar deve transpor exatamente o mesmo setting do consultório particular — sessões rígidas de 50 minutos e silêncio absoluto — para a enfermaria e o leito.",
      isTrue: false,
      explanation: "O setting hospitalar é fluido e adaptado ao contexto institucional, às intercorrências clínicas e às condições físicas do paciente, sustentando a escuta qualificada apesar das interrupções."
    },
    {
      id: "tfx-03",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-fundamentos", "hos-teoria-modelos"],
      difficulty: "medio",
      statement: "No Brasil, a Psicologia Hospitalar consolidou-se como especialidade pioneira reconhecida pelo CFP, tendo nomes históricos como Mathilde Neder e Bellkiss Romano.",
      isTrue: true,
      explanation: "O Brasil desenvolveu forte tradição própria em Psicologia Hospitalar desde a década de 1950 (com Mathilde Neder no HC-FMUSP) e a reconheceu oficialmente como especialidade pelo CFP."
    },
    {
      id: "tfx-04",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-modelos"],
      difficulty: "facil",
      statement: "O modelo biopsicossocial (George Engel) integra dimensões biológicas, psicológicas e sociais na compreensão do adoecimento, superando o reducionismo biomédico.",
      isTrue: true,
      explanation: "Diferente do modelo biomédico focado apenas na lesão orgânica, o modelo biopsicossocial considera subjetividade, contexto familiar, cultura e determinantes sociais no processo saúde-doença."
    },
    {
      id: "tfx-05",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-modelos", "hos-problema-equipe"],
      difficulty: "medio",
      statement: "Na interconsulta psicológica hospitalar, o psicólogo limita-se a atender o paciente solicitado, devendo evitar qualquer devolução ou diálogo clínico com a equipe solicitante.",
      isTrue: false,
      explanation: "A interconsulta (ou consultoria de ligação) envolve avaliar a demanda, atender o paciente/família e dialogar com a equipe solicitante sobre aspectos relacionais e plano de cuidados, preservando o sigilo ético."
    },
    {
      id: "tfx-06",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-modelos"],
      difficulty: "dificil",
      statement: "Na psicoterapia breve focal em contexto hospitalar, o trabalho prioriza a elaboração da crise desencadeada pelo adoecimento e o fortalecimento de recursos de enfrentamento (coping), em vez de uma reestruturação profunda da personalidade.",
      isTrue: true,
      explanation: "Dado o tempo limitado de internação e a urgência subjetiva do adoecimento, a intervenção hospitalar costuma ser focal, apoiando o enfrentamento da crise atual e encaminhando para a rede externa quando necessário."
    },
    {
      id: "tfx-07",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-comunicacao"],
      difficulty: "facil",
      statement: "No protocolo SPIKES para comunicação de más notícias, a letra 'P' (Perception) orienta investigar o que o paciente já sabe ou compreende sobre sua condição antes de transmitir novas informações.",
      isTrue: true,
      explanation: "Antes de informar, perguntar o que o paciente já percebe permite ajustar a linguagem, identificar negações ou expectativas irreais e respeitar seu ritmo subjetivo."
    },
    {
      id: "tfx-08",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-comunicacao", "hos-problema-oncologia"],
      difficulty: "medio",
      statement: "A 'conspiração do silêncio' — quando familiares e equipe ocultam do paciente lúcido seu diagnóstico grave para poupá-lo — costuma reduzir a ansiedade e melhorar a confiança do paciente.",
      isTrue: false,
      explanation: "A conspiração do silêncio frequentemente aumenta o isolamento, a desconfiança e a angústia do paciente (que percebe no corpo e nos olhares que algo grave ocorre), além de violar sua autonomia."
    },
    {
      id: "tfx-09",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-comunicacao"],
      difficulty: "dificil",
      statement: "No protocolo SPIKES, a etapa 'I' (Invitation) reconhece que o paciente tem tanto o direito de saber detalhes do seu prognóstico quanto o direito de escolher o quanto deseja saber naquele momento.",
      isTrue: true,
      explanation: "O convite (Invitation) respeita a autonomia e os mecanismos de defesa do paciente, evitando despejar informações brutais sem consentimento."
    },
    {
      id: "tfx-10",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-paliativos"],
      difficulty: "facil",
      statement: "Os Cuidados Paliativos só devem ser iniciados nas últimas 48 horas de vida, quando já não existe nenhum tratamento modificador da doença.",
      isTrue: false,
      explanation: "Segundo a OMS, os Cuidados Paliativos devem ser integrados precocemente desde o diagnóstico de doenças ameaçadoras da continuidade da vida, podendo caminhar junto a tratamentos curativos ou modificadores."
    },
    {
      id: "tfx-11",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-paliativos"],
      difficulty: "medio",
      statement: "O conceito de 'Dor Total', formulado por Cicely Saunders, afirma que o sofrimento do paciente grave envolve dimensões física, emocional, social e espiritual interligadas.",
      isTrue: true,
      explanation: "Cicely Saunders demonstrou que analgesia isolada não basta quando persistem angústias emocionais, conflitos familiares, preocupações financeiras ou sofrimento existencial/espiritual."
    },
    {
      id: "tfx-12",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-paliativos", "hos-problema-uti"],
      difficulty: "dificil",
      statement: "A distanásia corresponde à prática ética recomendada pelos Cuidados Paliativos, pois garante que todos os procedimentos invasivos sejam mantidos indefinidamente para adiar a morte biológica.",
      isTrue: false,
      explanation: "Distanásia é a obstinação terapêutica que prolonga artificialmente o processo de morrer com sofrimento desproporcional; os Cuidados Paliativos orientam-se pela ortotanásia (morte digna no seu tempo natural, com alívio de sintomas)."
    },
    {
      id: "tfx-13",
      approachId: "hospitalar",
      levelIds: ["hos-problema-uti"],
      difficulty: "medio",
      statement: "Na UTI, fatores ambientais como ruído contínuo, iluminação artificial permanente, imobilidade e privação de sono contribuem para o surgimento de delirium e intenso sofrimento psíquico.",
      isTrue: true,
      explanation: "A sobrecarga sensorial e a perda de referências temporais na UTI favorecem o delirium; medidas de humanização, reorientação temporal e presença de familiares atuam como proteção."
    },
    {
      id: "tfx-14",
      approachId: "hospitalar",
      levelIds: ["hos-problema-uti"],
      difficulty: "facil",
      statement: "Se um paciente na UTI está sedado ou impossibilitado de falar por intubação orotraqueal, o psicólogo não tem atuação possível junto àquele leito.",
      isTrue: false,
      explanation: "Mesmo com paciente sedado ou intubado, o psicólogo atua no acolhimento intensivo da família, na comunicação alternativa quando o paciente está desperto, no preparo para desmame ventilatório e no suporte à equipe."
    },
    {
      id: "tfx-15",
      approachId: "hospitalar",
      levelIds: ["hos-problema-oncologia"],
      difficulty: "facil",
      statement: "Na Psico-oncologia, o psicólogo deve incentivar o paciente a 'pensar sempre positivo', pois emoções como tristeza ou raiva comprovadamente causam metástases.",
      isTrue: false,
      explanation: "A 'tirania do pensamento positivo' gera culpa e silencia o sofrimento legítimo; não há comprovação de que sentir tristeza cause câncer ou metástases, e acolher emoções reais favorece melhor adaptação."
    },
    {
      id: "tfx-16",
      approachId: "hospitalar",
      levelIds: ["hos-problema-oncologia", "hos-teoria-paliativos"],
      difficulty: "medio",
      statement: "O luto antecipatório pode ser vivido tanto pelo paciente oncológico quanto por seus familiares diante das perdas progressivas de funcionalidade, papéis sociais e perspectiva de finitude.",
      isTrue: true,
      explanation: "Reconhecer o luto antecipatório permite validar dores reais antes mesmo do óbito, facilitando despedidas, reorganização de papéis e prevenção de luto complicado."
    },
    {
      id: "tfx-17",
      approachId: "hospitalar",
      levelIds: ["hos-problema-pediatria"],
      difficulty: "facil",
      statement: "Em pediatria hospitalar, o Brinquedo Terapêutico ajuda a criança a compreender procedimentos invasivos, expressar medos e recuperar senso de controle durante a internação.",
      isTrue: true,
      explanation: "O brincar estruturado e o brinquedo terapêutico (dramático, instrucional ou capacitador) traduzem a experiência hospitalar para a linguagem simbólica da infância e reduzem ansiedade pré-procedimento."
    },
    {
      id: "tfx-18",
      approachId: "hospitalar",
      levelIds: ["hos-problema-pediatria"],
      difficulty: "medio",
      statement: "Para evitar que a criança hospitalizada chore ao ver os pais, o ideal é restringir drasticamente a permanência de acompanhantes na enfermaria pediátrica.",
      isTrue: false,
      explanation: "O Estatuto da Criança e do Adolescente (ECA, art. 12) assegura a permanência em tempo integral de um dos pais ou responsável durante a internação; a separação brusca agrava o trauma e a angústia infantil."
    },
    {
      id: "tfx-19",
      approachId: "hospitalar",
      levelIds: ["hos-problema-equipe"],
      difficulty: "medio",
      statement: "Segundo as normas do CFP, o registro do psicólogo em prontuário multiprofissional deve conter apenas informações estritamente necessárias ao cuidado conjunto da equipe, preservando confidências íntimas sob sigilo.",
      isTrue: true,
      explanation: "A Resolução CFP nº 01/2009 e o Código de Ética diferenciam o prontuário multiprofissional (registro sucinto voltado à continuidade assistencial) do registro documental sigiloso de uso privativo do psicólogo."
    },
    {
      id: "tfx-20",
      approachId: "hospitalar",
      levelIds: ["hos-problema-equipe"],
      difficulty: "dificil",
      statement: "Na atuação com a equipe multiprofissional hospitalar, o psicólogo deve transformar a sala de enfermagem em psicoterapia individual formal dos colegas sempre que notar sinais de desgaste.",
      isTrue: false,
      explanation: "O psicólogo hospitalar não faz psicoterapia individual formal com colegas de equipe (o que fere fronteiras éticas e de papel), mas pode promover espaços institucionais de escuta, grupos de reflexão, discussões de caso e encaminhamento à rede."
    },

    /* ===== INSTITUCIONAL & TRABALHO (16 itens: tfx-21 .. tfx-36) ===== */
    {
      id: "tfx-21",
      approachId: "pot",
      levelIds: ["pot-teoria-institucional"],
      difficulty: "facil",
      statement: "Na Análise Institucional (René Lourau e Gregório Baremblitt), o termo 'instituição' refere-se apenas ao prédio físico ou à empresa onde as pessoas trabalham.",
      isTrue: false,
      explanation: "Para a Análise Institucional, instituição é um conjunto de lógicas, normas e valores sociais que regulam práticas (ex.: saúde, trabalho, justiça, família), materializados em organizações e estabelecimentos."
    },
    {
      id: "tfx-22",
      approachId: "pot",
      levelIds: ["pot-teoria-institucional"],
      difficulty: "medio",
      statement: "A dinâmica institucional resulta da tensão constante entre o 'instituído' (o que está cristalizado, normatizado e tende à conservação) e o 'instituinte' (as forças criativas de questionamento e transformação).",
      isTrue: true,
      explanation: "O movimento entre instituído e instituinte produz a institucionalização, impedindo que a realidade organizacional seja vista como estática ou imutável."
    },
    {
      id: "tfx-23",
      approachId: "pot",
      levelIds: ["pot-teoria-institucional", "pot-problema-conflitos-inst"],
      difficulty: "medio",
      statement: "Na intervenção institucional, a 'encomenda' é o pedido inicial formulado por quem contrata o psicólogo, enquanto a 'demanda' emerge do processo coletivo de análise e pode revelar conflitos distintos do pedido original.",
      isTrue: true,
      explanation: "Analisar a encomenda evita que o psicólogo atue apenas como executor acrítico da gestão, abrindo espaço para escutar as múltiplas demandas dos diferentes atores institucionais."
    },
    {
      id: "tfx-24",
      approachId: "pot",
      levelIds: ["pot-teoria-institucional"],
      difficulty: "dificil",
      statement: "Na Análise Institucional, o conceito de 'implicação' exige que o psicólogo seja completamente neutro e distante, eliminando seus vínculos afetivos, políticos e profissionais com a instituição analisada.",
      isTrue: false,
      explanation: "Lourau rompe com a ilusão de neutralidade: todo analista está sempre implicado (afetiva, organizacional e ideologicamente). O rigor técnico consiste justamente em analisar a própria implicação para evitar a sobreimplicação cega."
    },
    {
      id: "tfx-25",
      approachId: "pot",
      levelIds: ["pot-teoria-grupos-dispositivos"],
      difficulty: "facil",
      statement: "Nos Grupos Operativos de Enrique Pichon-Rivière, o grupo organiza-se em torno de uma tarefa (explícita e implícita) que mobiliza ansiedades básicas de perda e de ataque.",
      isTrue: true,
      explanation: "Para Pichon-Rivière, trabalhar a tarefa implica elaborar tanto o objetivo concreto (explícito) quanto os medos de mudança — medo da perda do conhecido e medo do ataque diante do novo (implícito)."
    },
    {
      id: "tfx-26",
      approachId: "pot",
      levelIds: ["pot-teoria-grupos-dispositivos", "pot-problema-conflitos-inst"],
      difficulty: "medio",
      statement: "No Grupo Operativo, o 'porta-voz' é o integrante que enuncia algo que pertence exclusivamente à sua patologia individual, sem relação com o funcionamento do grupo.",
      isTrue: false,
      explanation: "Em Pichon-Rivière, o porta-voz funciona na interseção entre sua história vertical e a dinâmica horizontal do grupo, denunciando ansiedades, conflitos ou segredos que atravessam o coletivo."
    },
    {
      id: "tfx-27",
      approachId: "pot",
      levelIds: ["pot-teoria-grupos-dispositivos"],
      difficulty: "medio",
      statement: "O ECRO (Esquema Conceitual, Referencial e Operativo) designa o conjunto de saberes, experiências e valores compartilhados que permite ao grupo operar sobre a realidade e construir linguagem comum.",
      isTrue: true,
      explanation: "A construção de um ECRO comum no Grupo Operativo possibilita comunicação mais fluida, aprendizagem coletiva e superação de estereótipos."
    },
    {
      id: "tfx-28",
      approachId: "pot",
      levelIds: ["pot-teoria-grupos-dispositivos"],
      difficulty: "dificil",
      statement: "Na Clínica da Atividade de Yves Clot, o dispositivo de autoconfrontação cruzada serve para vigiar erros individuais e aplicar sanções disciplinares aos trabalhadores mais lentos.",
      isTrue: false,
      explanation: "A autoconfrontação cruzada (filmagem e diálogo entre pares sobre o fazer real) visa ampliar o poder de agir dos trabalhadores, revitalizar o gênero profissional e estimular debates coletivos sobre o trabalho bem-feito."
    },
    {
      id: "tfx-29",
      approachId: "pot",
      levelIds: ["pot-problema-precarizacao"],
      difficulty: "facil",
      statement: "Na uberização e na gestão algorítmica do trabalho, a aparente 'autonomia sem chefe' frequentemente convive com controle digital intenso, metas opacas, avaliações punitivas e perda de proteção social.",
      isTrue: true,
      explanation: "Estudos em Psicologia do Trabalho mostram que a subordinação algorítmica transfere riscos e custos para o trabalhador enquanto intensifica jornadas e incerteza de renda."
    },
    {
      id: "tfx-30",
      approachId: "pot",
      levelIds: ["pot-problema-precarizacao"],
      difficulty: "facil",
      statement: "A atualização da NR-1 no Brasil passou a exigir que as organizações incluam a avaliação e o gerenciamento de riscos psicossociais relacionados ao trabalho no Programa de Gerenciamento de Riscos (PGR).",
      isTrue: true,
      explanation: "A inclusão dos riscos psicossociais na NR-1 reforça que fatores como sobrecarga, assédio, metas abusivas e baixa autonomia são questões de saúde e segurança ocupacional, e não falhas individuais."
    },
    {
      id: "tfx-31",
      approachId: "pot",
      levelIds: ["pot-problema-precarizacao"],
      difficulty: "medio",
      statement: "Segundo a Psicodinâmica do Trabalho de Christophe Dejours, quando um coletivo de trabalhadores desenvolve humor cínico ou negação coletiva do perigo, isso prova que eles estão completamente felizes e sem sofrimento.",
      isTrue: false,
      explanation: "Dejours identifica esses fenômenos como estratégias defensivas coletivas construídas para suportar o medo e o sofrimento no trabalho; embora ajudem a resistir, podem evoluir para ideologias defensivas que naturalizam o adoecimento."
    },
    {
      id: "tfx-32",
      approachId: "pot",
      levelIds: ["pot-problema-precarizacao"],
      difficulty: "dificil",
      statement: "O assédio moral organizacional (ou institucional) ocorre quando práticas humilhantes, metas inalcançáveis e gestão pelo medo são incorporadas como método sistemático de gestão, e não apenas como conflito isolado entre duas pessoas.",
      isTrue: true,
      explanation: "Diferente do assédio estritamente interpessoal, o assédio moral organizacional integra a própria cultura e os dispositivos de pressão por produtividade da organização."
    },
    {
      id: "tfx-33",
      approachId: "pot",
      levelIds: ["pot-problema-conflitos-inst"],
      difficulty: "facil",
      statement: "Na leitura institucional, quando uma equipe inteira passa a atribuir todos os problemas do setor a um único colega 'problemático', pode estar operando o mecanismo grupal de bode expiatório.",
      isTrue: true,
      explanation: "O bode expiatório deposita em um indivíduo as tensões estruturais e falhas de gestão do coletivo, protegendo temporariamente o grupo de rever suas próprias contradições."
    },
    {
      id: "tfx-34",
      approachId: "pot",
      levelIds: ["pot-problema-conflitos-inst"],
      difficulty: "medio",
      statement: "A resistência dos trabalhadores diante de uma reforma organizacional imposta de cima para baixo deve ser sempre interpretada como preguiça ou imaturidade psicológica da equipe.",
      isTrue: false,
      explanation: "Na Psicologia Institucional e do Trabalho, a resistência frequentemente funciona como analisador legítimo de ameaças ao saber-fazer, perda de sentido, falta de participação ou sobrecarga oculta."
    },
    {
      id: "tfx-35",
      approachId: "pot",
      levelIds: ["pot-problema-conflitos-inst"],
      difficulty: "medio",
      statement: "Em uma consultoria institucional ética, o psicólogo deve entregar à diretoria a lista nominal de quais trabalhadores fizeram críticas nas entrevistas para facilitar demissões seletivas.",
      isTrue: false,
      explanation: "Violar o sigilo pactuado destrói a confiança, fere gravemente o Código de Ética Profissional do Psicólogo e transforma a intervenção em instrumento punitivo; a devolutiva deve ser coletiva e estrutural."
    },
    {
      id: "tfx-36",
      approachId: "pot",
      levelIds: ["pot-problema-conflitos-inst", "pot-teoria-institucional"],
      difficulty: "dificil",
      statement: "Um episódio inesperado — como uma greve, um alto índice súbito de absenteísmo ou uma falha crônica de comunicação — pode atuar como 'analisador natural', revelando relações de poder normalmente ocultas na instituição.",
      isTrue: true,
      explanation: "Na Análise Institucional, analisadores são acontecimentos ou dispositivos que fazem a instituição 'falar', expondo contradições antes naturalizadas."
    },

    /* ===== DESENVOLVIMENTO HUMANO - PAPALIA (18 itens: tfx-37 .. tfx-54) ===== */
    {
      id: "tfx-37",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-prenatal-primeira"],
      difficulty: "facil",
      statement: "No desenvolvimento pré-natal (Papalia), o estágio embrionário (aproximadamente da 2ª à 8ª semana de gestação) é o período de maior vulnerabilidade a teratógenos porque nele ocorre a formação rápida dos principais órgãos e sistemas.",
      isTrue: true,
      explanation: "Durante a organogênese no estágio embrionário, a exposição a agentes teratógenos (como álcool, certas infecções ou fármacos) tem maior risco de provocar malformações estruturais graves."
    },
    {
      id: "tfx-38",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-prenatal-primeira"],
      difficulty: "medio",
      statement: "Pelo princípio proximodistal do desenvolvimento motor na primeira infância, o bebê desenvolve primeiro o controle preciso dos dedos das mãos e só muito depois o controle do tronco e dos braços.",
      isTrue: false,
      explanation: "É o inverso: o princípio proximodistal indica que o crescimento e o controle motor evoluem do centro do corpo (tronco e ombros) para as extremidades (mãos e dedos)."
    },
    {
      id: "tfx-39",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-prenatal-primeira"],
      difficulty: "medio",
      statement: "Na situação estranha de Mary Ainsworth, bebês com apego seguro costumam usar o cuidador como base segura para explorar o ambiente e conseguem ser consolados com relativa facilidade no reencontro.",
      isTrue: true,
      explanation: "O apego seguro não significa ausência total de choro na separação, mas sim confiança na disponibilidade do cuidador e capacidade de regulação emocional no reencontro."
    },
    {
      id: "tfx-40",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-segunda-infancia"],
      difficulty: "facil",
      statement: "Na segunda infância (3 a 6 anos), a criança no estágio pré-operatório pode atribuir vida e intenções a objetos inanimados — fenômeno chamado por Piaget de animismo.",
      isTrue: true,
      explanation: "Dizer que 'o sol foi dormir' ou que 'a cadeira malvada me bateu' ilustra o animismo típico do pensamento pré-operatório na segunda infância."
    },
    {
      id: "tfx-41",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-segunda-infancia"],
      difficulty: "medio",
      statement: "Nos estudos sobre estilos parentais de Diana Baumrind, o estilo autoritário (alta exigência com baixa afetividade e obediência sem diálogo) é o que consistentemente se associa a maior competência socioemocional e autoestima infantil.",
      isTrue: false,
      explanation: "O estilo mais consistentemente associado a melhores desfechos socioemocionais e acadêmicos é o estilo autoritativo (democrático), que combina afeto, diálogo e limites firmes e claros."
    },
    {
      id: "tfx-42",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-segunda-infancia"],
      difficulty: "dificil",
      statement: "Entre os 3 e os 5 anos, o desenvolvimento da Teoria da Mente permite à criança compreender gradualmente que outras pessoas podem ter crenças falsas ou diferentes das suas sobre a realidade.",
      isTrue: true,
      explanation: "As clássicas tarefas de falsa crença (como Sally-Anne) mostram esse salto sociocognitivo na segunda infância, essencial para empatia, negociação e brincadeiras compartilhadas."
    },
    {
      id: "tfx-43",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-terceira-infancia"],
      difficulty: "facil",
      statement: "Na terceira infância (6 a 11 anos), a conquista da conservação indica que a criança compreende que a quantidade de líquido ou massa permanece a mesma apesar de mudanças na forma do recipiente.",
      isTrue: true,
      explanation: "No estágio das operações concretas, a descentração e a reversibilidade permitem superar a aparência imediata e compreender a conservação."
    },
    {
      id: "tfx-44",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-terceira-infancia"],
      difficulty: "medio",
      statement: "Na terceira infância, a 'corregulação' significa que os pais devem abandonar completamente a supervisão e deixar a criança de 8 anos decidir sozinha toda a sua rotina.",
      isTrue: false,
      explanation: "Corregulação (Papalia) é um estágio de transição em que pais e filhos compartilham gradualmente o poder: os pais mantêm supervisão geral enquanto a criança exercita autorregulação no dia a dia."
    },
    {
      id: "tfx-45",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-terceira-infancia"],
      difficulty: "medio",
      statement: "Para Erik Erikson, a crise psicossocial central da terceira infância é Indústria (Produtividade) versus Inferioridade, na qual o domínio de habilidades escolares e sociais fortalece o senso de competência.",
      isTrue: true,
      explanation: "Aprender a ler, cooperar, cumprir tarefas e sentir-se capaz frente aos pares constrói a virtude da competência; fracassos repetidos sem suporte favorecem sentimentos de inferioridade."
    },
    {
      id: "tfx-46",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-adolescencia"],
      difficulty: "facil",
      statement: "Na adolescência, o descompasso entre o amadurecimento rápido do sistema límbico/recompensa e a maturação mais lenta do córtex pré-frontal ajuda a explicar maior sensibilidade emocional e busca por risco na presença de pares.",
      isTrue: true,
      explanation: "Esse descompasso neurodesenvolvimental (modelo de sistemas duais) explica por que adolescentes podem raciocinar bem a frio, mas tomar decisões mais impulsivas em situações emocionalmente carregadas com amigos."
    },
    {
      id: "tfx-47",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-adolescencia"],
      difficulty: "medio",
      statement: "Nos status de identidade de James Marcia, o adolescente em 'moratória' já abandonou qualquer exploração e assumiu sem questionar exatamente a profissão e os valores escolhidos pelos pais.",
      isTrue: false,
      explanation: "Assumir compromissos sem crise ou exploração caracteriza a execução/outorga (foreclosure); na moratória, o adolescente está em plena exploração ativa em busca de escolhas próprias."
    },
    {
      id: "tfx-48",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-adolescencia"],
      difficulty: "dificil",
      statement: "A 'fábula pessoal', descrita por David Elkind como aspecto do egocentrismo adolescente, refere-se à crença de ser único e invulnerável, como se perigos comuns não pudessem atingir a si mesmo.",
      isTrue: true,
      explanation: "Junto à 'audiência imaginária' (sentir-se observado por todos o tempo todo), a fábula pessoal compõe o egocentrismo adolescente e pode influenciar comportamentos de risco."
    },
    {
      id: "tfx-49",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-adultez-jovem"],
      difficulty: "facil",
      statement: "Jeffrey Arnett propôs o conceito de 'adultez emergente' (aproximadamente dos 18 aos 25-29 anos em contextos pós-industriais) como um período de transição marcado por exploração de identidade, instabilidade e sensação de estar 'no meio do caminho'.",
      isTrue: true,
      explanation: "Papalia destaca a adultez emergente como fenômeno culturalmente condicionado pelo prolongamento dos estudos e adiamento de marcos tradicionais como casamento e parentalidade."
    },
    {
      id: "tfx-50",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-adultez-jovem"],
      difficulty: "medio",
      statement: "O pensamento pós-formal na vida adulta caracteriza-se por buscar sempre uma única resposta lógica absoluta e rejeitar qualquer ambiguidade emocional ou contextual.",
      isTrue: false,
      explanation: "Pelo contrário: o pensamento pós-formal é flexível, relativista e dialético, integrando lógica, emoção, experiência prática e tolerância à ambiguidade nos dilemas reais da vida adulta."
    },
    {
      id: "tfx-51",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-adultez-jovem"],
      difficulty: "dificil",
      statement: "Na Teoria Triangular do Amor de Robert Sternberg, o 'amor consumado' resulta da combinação equilibrada de três componentes: intimidade, paixão e compromisso.",
      isTrue: true,
      explanation: "Sternberg mostrou que diferentes combinações desses três vértices originam formas distintas de vínculo (como amor romântico, companheiro ou consumado) ao longo do ciclo vital."
    },
    {
      id: "tfx-52",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-meia-idade-tardia"],
      difficulty: "facil",
      statement: "Na meia-idade e na adultez tardia, enquanto a inteligência fluida (velocidade de processamento em tarefas inéditas) tende a declinar gradualmente, a inteligência cristalizada (vocabulário e sabedoria acumulada) costuma manter-se estável ou até crescer.",
      isTrue: true,
      explanation: "Estudos longitudinais citados por Papalia (como o Estudo Longitudinal de Seattle de Schaie) desmontam o mito do declínio cognitivo global inevitável no envelhecimento saudável."
    },
    {
      id: "tfx-53",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-meia-idade-tardia"],
      difficulty: "medio",
      statement: "Segundo a Teoria da Seletividade Socioemocional de Laura Carstensen, pessoas idosas reduzem o tamanho de sua rede social apenas por rejeição e incapacidade de fazer novos contatos, sofrendo queda inevitável no bem-estar.",
      isTrue: false,
      explanation: "Carstensen demonstrou que, ao perceber o tempo futuro como mais limitado, pessoas mais velhas priorizam seletivamente vínculos emocionalmente significativos, frequentemente mantendo alta regulação emocional."
    },
    {
      id: "tfx-54",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-meia-idade-tardia"],
      difficulty: "dificil",
      statement: "No modelo SOC (Seleção, Otimização e Compensação) de Paul Baltes, o envelhecimento bem-sucedido envolve escolher metas prioritárias, investir recursos para maximizá-las e adotar estratégias compensatórias diante de perdas funcionais.",
      isTrue: true,
      explanation: "O modelo SOC exemplifica a plasticidade do desenvolvimento no ciclo vital: mesmo diante de limitações biológicas, estratégias adaptativas preservam autonomia e sentido de vida."
    }
  ];

  /* =========================================================================
     2. MATCH-COLUMN BANK EXTRA (18 sets de 3 pares: mx-01 .. mx-18)
        - 6 Psicologia Hospitalar (hos-*)
        - 6 Institucional & Trabalho (pot-*)
        - 6 Desenvolvimento / Papalia (des-fase-*)
     ========================================================================= */
  var extraMatch = [
    /* ===== PSICOLOGIA HOSPITALAR (6 sets: mx-01 .. mx-06) ===== */
    {
      id: "mx-01",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-fundamentos", "hos-teoria-modelos"],
      difficulty: "facil",
      prompt: "Associe cada pilar da Psicologia Hospitalar à sua definição:",
      pairs: [
        { left: "Modelo Biopsicossocial", right: "Compreensão integrada de fatores orgânicos, subjetivos e sociais" },
        { left: "Tríade Hospitalar", right: "Atuação articulada junto a paciente, família e equipe de saúde" },
        { left: "Setting Hospitalar", right: "Enquadre flexível à beira-leito adaptado às rotinas institucionais" }
      ],
      explanation: "A clínica hospitalar adapta o setting sem perder o rigor ético-técnico, cuidando do adoecimento em sua dimensão relacional e biopsicossocial."
    },
    {
      id: "mx-02",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-modelos", "hos-problema-equipe"],
      difficulty: "medio",
      prompt: "Ligue cada prática de atuação em equipe hospitalar ao seu papel:",
      pairs: [
        { left: "Interconsulta Psicológica", right: "Avaliação sob pedido da equipe com devolução clínica qualificada" },
        { left: "Prontuário Multiprofissional", right: "Registro sucinto essencial ao cuidado conjunto, preservando sigilo" },
        { left: "Psicoterapia Breve Focal", right: "Intervenção delimitada na crise do adoecimento e no coping" }
      ],
      explanation: "Esses dispositivos estruturam a inserção do psicólogo no hospital geral de forma ética, comunicativa e resolutiva."
    },
    {
      id: "mx-03",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-comunicacao"],
      difficulty: "medio",
      prompt: "Associe etapas do Protocolo SPIKES à conduta correspondente:",
      pairs: [
        { left: "S (Setting) e P (Perception)", right: "Garantir privacidade e checar o que o paciente já sabe" },
        { left: "I (Invitation) e K (Knowledge)", right: "Checar quanto quer saber e informar com clareza sem jargões" },
        { left: "E (Emotions) e S (Strategy)", right: "Acolher reações afetivas com empatia e pactuar próximos passos" }
      ],
      explanation: "O protocolo SPIKES (Baile et al.) organiza a comunicação de más notícias para combinar honestidade, sensibilidade emocional e autonomia."
    },
    {
      id: "mx-04",
      approachId: "hospitalar",
      levelIds: ["hos-teoria-paliativos"],
      difficulty: "dificil",
      prompt: "Ligue cada conceito de Cuidados Paliativos e Bioética ao seu significado:",
      pairs: [
        { left: "Dor Total (Cicely Saunders)", right: "Sofrimento multidimensional: físico, emocional, social e espiritual" },
        { left: "Ortotanásia", right: "Morte digna no tempo natural, priorizando conforto e alívio de sintomas" },
        { left: "Distanásia", right: "Obstinação terapêutica que prolonga o morrer com sofrimento inútil" }
      ],
      explanation: "Diferenciar ortotanásia de distanásia e reconhecer a Dor Total orienta decisões bioéticas centradas na dignidade da pessoa."
    },
    {
      id: "mx-05",
      approachId: "hospitalar",
      levelIds: ["hos-problema-uti", "hos-problema-oncologia"],
      difficulty: "medio",
      prompt: "Associe cada fenômeno clínico recorrente em UTI e Oncologia à sua descrição:",
      pairs: [
        { left: "Delirium em UTI", right: "Alteração aguda de atenção e consciência agravada pelo ambiente intensivo" },
        { left: "Conspiração do Silêncio", right: "Pacto de ocultar diagnóstico grave que isola o paciente lúcido" },
        { left: "Luto Antecipatório", right: "Elaboração emocional de perdas antes mesmo da ocorrência do óbito" }
      ],
      explanation: "Identificar precocemente esses quadros permite intervenções humanizadas junto ao paciente, aos familiares e à equipe."
    },
    {
      id: "mx-06",
      approachId: "hospitalar",
      levelIds: ["hos-problema-pediatria", "hos-problema-equipe"],
      difficulty: "facil",
      prompt: "Ligue cada recurso de pediatria hospitalar e saúde da equipe à sua função:",
      pairs: [
        { left: "Brinquedo Terapêutico", right: "Recurso lúdico que prepara a criança e elabora medos de procedimentos" },
        { left: "Acompanhante em Tempo Integral", right: "Direito previsto no ECA que preserva o vínculo e reduz trauma infantil" },
        { left: "Grupos de Reflexão da Equipe", right: "Espaço institucional de cuidado contra fadiga por compaixão e Burnout" }
      ],
      explanation: "Humanizar a pediatria e cuidar de quem cuida são frentes centrais da Psicologia Hospitalar contemporânea."
    },

    /* ===== INSTITUCIONAL & TRABALHO (6 sets: mx-07 .. mx-12) ===== */
    {
      id: "mx-07",
      approachId: "pot",
      levelIds: ["pot-teoria-institucional"],
      difficulty: "facil",
      prompt: "Associe os três momentos dialéticos da Análise Institucional (Lourau):",
      pairs: [
        { left: "Instituído", right: "Normas, hábitos e estruturas cristalizadas que tendem à conservação" },
        { left: "Instituinte", right: "Forças criativas e questionadoras que tensionam e transformam o status quo" },
        { left: "Institucionalização", right: "Processo contínuo no qual novas práticas instituintes se estabilizam" }
      ],
      explanation: "A dialética instituído-instituinte-institucionalização permite ler organizações como campos vivos de disputa e criação."
    },
    {
      id: "mx-08",
      approachId: "pot",
      levelIds: ["pot-teoria-institucional", "pot-problema-conflitos-inst"],
      difficulty: "medio",
      prompt: "Ligue cada conceito-ferramenta da intervenção institucional ao seu sentido:",
      pairs: [
        { left: "Encomenda", right: "Pedido inicial trazido por quem contrata ou aciona o psicólogo" },
        { left: "Demanda", right: "Necessidades e conflitos que emergem da escuta coletiva aprofundada" },
        { left: "Analisador", right: "Evento ou dispositivo que expõe contradições ocultas da instituição" }
      ],
      explanation: "Desnaturalizar a encomenda por meio de analisadores é o passo inaugural de uma prática institucional ética e crítica."
    },
    {
      id: "mx-09",
      approachId: "pot",
      levelIds: ["pot-teoria-grupos-dispositivos"],
      difficulty: "medio",
      prompt: "Associe cada conceito dos Grupos Operativos (Pichon-Rivière) ao seu papel:",
      pairs: [
        { left: "ECRO", right: "Referencial conceitual e operativo construído em comum pelo grupo" },
        { left: "Porta-voz", right: "Membro que expressa em sua fala um conflito ou ansiedade do coletivo" },
        { left: "Bode Expiatório", right: "Integrante sobre quem o grupo deposita falhas para evitar autocrítica" }
      ],
      explanation: "Pichon-Rivière oferece ferramentas precisas para coordenar grupos de trabalho focados em tarefa, comunicação e aprendizagem."
    },
    {
      id: "mx-10",
      approachId: "pot",
      levelIds: ["pot-teoria-grupos-dispositivos", "pot-problema-precarizacao"],
      difficulty: "dificil",
      prompt: "Ligue cada conceito das Clínicas do Trabalho (Dejours e Yves Clot) à sua definição:",
      pairs: [
        { left: "Trabalho Prescrito", right: "Normas, metas e procedimentos definidos previamente em manuais" },
        { left: "Trabalho Real", right: "Imprevistos do cotidiano que exigem inteligência prática do trabalhador" },
        { left: "Autoconfrontação Cruzada", right: "Dispositivo de Clot em que pares analisam filmagens do próprio fazer" }
      ],
      explanation: "Tanto a Psicodinâmica do Trabalho quanto a Clínica da Atividade investigam o hiato entre o prescrito e o real para ampliar saúde e poder de agir."
    },
    {
      id: "mx-11",
      approachId: "pot",
      levelIds: ["pot-problema-precarizacao"],
      difficulty: "facil",
      prompt: "Associe cada fenômeno da precarização do trabalho à sua característica central:",
      pairs: [
        { left: "Gestão Algorítmica", right: "Controle digital opaco por métricas, notas e bloqueios em plataformas" },
        { left: "Assédio Moral Organizacional", right: "Pressão humilhante e gestão pelo medo incorporadas como método" },
        { left: "Síndrome de Burnout (CID-11)", right: "Esgotamento ocupacional crônico com distanciamento e queda de eficácia" }
      ],
      explanation: "Compreender os determinantes organizacionais do adoecimento impede a culpabilização individual dos trabalhadores."
    },
    {
      id: "mx-12",
      approachId: "pot",
      levelIds: ["pot-problema-conflitos-inst", "pot-teoria-institucional"],
      difficulty: "dificil",
      prompt: "Ligue cada conceito ético-metodológico da prática institucional ao seu significado:",
      pairs: [
        { left: "Análise de Implicação", right: "Exame crítico dos vínculos afetivos e políticos do próprio interventor" },
        { left: "Restituição / Devolutiva", right: "Devolução coletiva e sigilosa do diagnóstico para pactuar mudanças" },
        { left: "Estratégia Defensiva Coletiva", right: "Defesa compartilhada pela equipe para suportar medo e sofrimento" }
      ],
      explanation: "Articular análise de implicação, leitura das defesas coletivas e restituição ética sustenta intervenções institucionais transformadoras."
    },

    /* ===== DESENVOLVIMENTO HUMANO - PAPALIA (6 sets: mx-13 .. mx-18) ===== */
    {
      id: "mx-13",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-prenatal-primeira"],
      difficulty: "facil",
      prompt: "Associe cada marco do período pré-natal e da primeira infância à sua descrição:",
      pairs: [
        { left: "Estágio Embrionário", right: "2ª a 8ª semana; organogênese e maior vulnerabilidade a teratógenos" },
        { left: "Princípio Cefalocaudal", right: "Desenvolvimento motor avança da cabeça em direção aos pés" },
        { left: "Base Segura (Ainsworth)", right: "Confiança no cuidador que sustenta exploração e consolo no reencontro" }
      ],
      explanation: "Os primeiros anos combinam rápida maturação neuromotora e construção dos vínculos de apego que sustentam a regulação emocional."
    },
    {
      id: "mx-14",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-segunda-infancia"],
      difficulty: "facil",
      prompt: "Ligue cada estilo parental de Diana Baumrind (segunda infância) ao seu perfil:",
      pairs: [
        { left: "Autoritativo (Democrático)", right: "Afeto elevado, diálogo aberto e limites consistentes e negociados" },
        { left: "Autoritário", right: "Alta exigência e controle rígido com baixa responsividade afetiva" },
        { left: "Permissivo", right: "Afeto presente, mas poucas regras, limites frouxos e baixa cobrança" }
      ],
      explanation: "O estilo autoritativo favorece autonomia, autorregulação e competência social ao equilibrar acolhimento e estrutura."
    },
    {
      id: "mx-15",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-terceira-infancia"],
      difficulty: "medio",
      prompt: "Associe cada conquista da terceira infância (6 a 11 anos) ao seu significado:",
      pairs: [
        { left: "Conservação e Reversibilidade", right: "Operações concretas que superam aparências na compreensão de quantidades" },
        { left: "Indústria vs. Inferioridade", right: "Crise de Erikson centrada no senso de competência escolar e social" },
        { left: "Corregulação Familiar", right: "Transição em que supervisão parental e autorregulação infantil se dividem" }
      ],
      explanation: "Na terceira infância, o pensamento lógico concreto, o grupo de pares e a corregulação preparam a autonomia pré-adolescente."
    },
    {
      id: "mx-16",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-adolescencia"],
      difficulty: "medio",
      prompt: "Ligue cada conceito da adolescência (Elkind e James Marcia) à sua definição:",
      pairs: [
        { left: "Audiência Imaginária", right: "Sensação de estar sob constante julgamento e olhar atento dos outros" },
        { left: "Moratória de Identidade", right: "Exploração ativa de papéis e valores sem compromisso definitivo ainda" },
        { left: "Outorga / Execução (Foreclosure)", right: "Assunção de identidade escolhida pelos pais sem exploração própria" }
      ],
      explanation: "Compreender o egocentrismo adolescente e os status de identidade ajuda a acolher conflitos típicos sem patologizá-los."
    },
    {
      id: "mx-17",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-adultez-jovem"],
      difficulty: "medio",
      prompt: "Associe cada constructo da adultez jovem (Papalia) à sua característica:",
      pairs: [
        { left: "Adultez Emergente (Arnett)", right: "Transição dos 18-29 anos de exploração identitária e instabilidade" },
        { left: "Pensamento Pós-Formal", right: "Raciocínio flexível que integra lógica, emoção, contexto e ambiguidade" },
        { left: "Intimidade vs. Isolamento", right: "Desafio psicossocial de Erikson voltado a vínculos profundos e recíprocos" }
      ],
      explanation: "A adultez jovem articula decisões vocacionais, amadurecimento cognitivo contextual e construção de intimidade."
    },
    {
      id: "mx-18",
      approachId: "desenvolvimento",
      levelIds: ["des-fase-meia-idade-tardia"],
      difficulty: "dificil",
      prompt: "Ligue cada teoria da meia-idade e adultez tardia à sua proposição central:",
      pairs: [
        { left: "Inteligência Cristalizada", right: "Conhecimento verbal e experiência acumulada que se preserva ou cresce" },
        { left: "Modelo SOC (Paul Baltes)", right: "Seleção de metas, otimização de recursos e compensação de perdas" },
        { left: "Seletividade Socioemocional", right: "Priorização de vínculos afetivos profundos diante do tempo percebido" }
      ],
      explanation: "As teorias contemporâneas do ciclo vital evidenciam ganhos, adaptação ativa e qualidade emocional no envelhecimento."
    }
  ];

  /* =========================================================================
     3. CLINICAL CASES EXTRA (2 casos completos de 5 etapas)
        - Case 1: Psicologia Hospitalar (Oncologia / Cuidados Paliativos)
        - Case 2: Psicologia Institucional & do Trabalho (Burnout / Encomenda)
     ========================================================================= */
  var extraCases = [
    {
      id: "case-hos-paliativos",
      title: "Dona Helena e o Silêncio à Beira-Leito",
      patientName: "Dona Helena, 68 anos (Oncologia / Cuidados Paliativos)",
      patientEmoji: "🏥",
      approachId: "hospitalar",
      approachName: "Psicologia Hospitalar",
      color: "#E11D48",
      difficulty: "medio",
      summary: "Dona Helena, professora aposentada, está internada na enfermaria de oncologia após progressão de câncer de pâncreas. A equipe indicou transição para Cuidados Paliativos exclusivos, mas sua filha Mariana pede no corredor que ninguém conte a verdade à mãe. Você é o psicólogo hospitalar acionado para acompanhar a paciente, a família e a comunicação com a equipe.",
      objective: "Praticar o manejo ético da conspiração do silêncio, a comunicação sensível inspirada no protocolo SPIKES, a escuta da Dor Total (Cicely Saunders), o acolhimento do luto antecipatório familiar e o registro sigiloso em prontuário multiprofissional.",
      turns: [
        {
          speaker: "Mariana (filha, no corredor da enfermaria)",
          context: "Conspiração do silêncio vs. autonomia — acolhendo o medo da família sem pactuar com a omissão",
          dialogue: "Psicólogo, por favor, me prometa uma coisa antes de entrar no quarto! O oncologista acabou de dizer para mim que a quimioterapia não está mais fazendo efeito e que agora são só cuidados paliativos. Eu imploro: não deixem ela saber! Se a minha mãe ouvir essa palavra, ela vai desabar e desistir de viver hoje mesmo!",
          prompt: "Como responder à filha diante desse pedido de conspiração do silêncio?",
          options: [
            {
              text: "Fique tranquila, Mariana. Como você é a filha responsável, eu prometo que vou conversar com a equipe toda para fingir que a quimioterapia vai voltar semana que vem e não assustar a Dona Helena.",
              quality: "poor",
              points: 0,
              feedback: "Pactuar com a conspiração do silêncio viola a autonomia da paciente lúcida, fragiliza a confiança na equipe e costuma aumentar o isolamento emocional de quem percebe no próprio corpo o agravamento da doença."
            },
            {
              text: "Eu escuto o quanto você ama sua mãe e o medo imenso que sente de vê-la sofrer, Mariana. Quero acolher essa dor com você. Ao mesmo tempo, não podemos prometer esconder informações se ela perguntar: quando a família tenta carregar tudo em segredo, o paciente costuma perceber no olhar e ficar ainda mais sozinho. Que tal conversarmos primeiro sobre o que você teme e depois avaliarmos, junto com o médico, o quanto a Dona Helena já percebe e deseja saber?",
              quality: "best",
              points: 2,
              feedback: "Excelente! Você validou a intenção protetora e o medo da filha, explicou com delicadeza os efeitos negativos da conspiração do silêncio e defendeu uma comunicação respeitosa, gradual e articulada em equipe."
            },
            {
              text: "Você está errada e cometendo uma violação ética de autonomia. Vou entrar agora mesmo no quarto e informar imediatamente à Dona Helena todo o prognóstico de terminalidade.",
              quality: "ok",
              points: 1,
              feedback: "Defender a autonomia é correto, mas confrontar a família com frieza e despejar o prognóstico sem preparo nem articulação médica gera trauma, rompe o vínculo e ignora o cuidado com a tríade hospitalar."
            }
          ]
        },
        {
          speaker: "Dona Helena (à beira-leito)",
          context: "Comunicação de más notícias — explorando Percepção (P), Convite (I) e Emoções (E) do SPIKES",
          dialogue: "Moço, sente aqui um pouquinho... Todo mundo entra com sorriso forçado e a Mariana sai do quarto secando o rosto. Eu sinto meu corpo mais fraco a cada semana e suspenderam a quimio. Me diz com sinceridade: eles pararam o tratamento porque não tem mais jeito para mim?",
          prompt: "Como conduzir essa escuta à beira-leito alinhada ao protocolo SPIKES e ao papel do psicólogo?",
          options: [
            {
              text: "Dona Helena, percebo o quanto a senhora está atenta ao próprio corpo e ao clima ao redor — e deve ser muito angustiante ficar tentando adivinhar o que está acontecendo. Antes de tudo, o que a senhora tem pensado sobre essa pausa da quimioterapia? E o quanto gostaria de conversar abertamente com o médico e com a Mariana sobre o seu quadro e os cuidados daqui para frente?",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Você não mentiu, não invadiu a atribuição médica de dar laudos isoladamente e aplicou o coração do SPIKES: validou a percepção (P), acolheu a emoção (E), checou o desejo de saber (I) e abriu caminho para uma conferência familiar segura."
            },
            {
              text: "Que nada, Dona Helena! Tire isso da cabeça, pensamento positivo cura tudo! A senhora só precisa descansar e não pensar em coisas tristes agora.",
              quality: "poor",
              points: 0,
              feedback: "Positividade forçada invalida a lucidez da paciente, reforça a conspiração do silêncio e impede que ela elabore suas angústias e tome decisões sobre a própria vida."
            },
            {
              text: "Sim, Dona Helena, o tumor avançou para cuidados paliativos exclusivos e a senhora tem poucos meses de vida; a partir de amanhã vamos focar só na morfina.",
              quality: "ok",
              points: 1,
              feedback: "Embora evite a mentira, comunicar um prognóstico médico fechado de maneira abrupta, sem checar o quanto ela deseja saber nem articular a conferência com a equipe médica, desrespeita o cuidado gradual do protocolo SPIKES."
            }
          ]
        },
        {
          speaker: "Dona Helena (após conferência familiar empática com o oncologista)",
          context: "Avaliação e cuidado da 'Dor Total' de Cicely Saunders",
          dialogue: "Depois que o doutor explicou que os cuidados paliativos são para cuidar de mim e não me abandonar, eu até respirei mais aliviada. A dor na barriga melhorou bastante com o remédio novo, mas ainda sinto um aperto enorme no peito à noite... Tenho medo de virar um peso para a Mariana e fico pensando no meu filho Caio, com quem briguei há dois anos. Não queria partir sem olhar nos olhos dele.",
          prompt: "Como ler e intervir diante desse sofrimento a partir do conceito de Dor Total?",
          options: [
            {
              text: "Se a dor na barriga já melhorou com a medicação, então o controle da dor foi resolvido! Esse aperto no peito é só ansiedade passageira — vou pedir ao médico para dobrar o calmante e encerrarmos por hoje.",
              quality: "poor",
              points: 0,
              feedback: "Reduzir o sofrimento apenas ao componente físico-farmacológico ignora a Dor Total de Cicely Saunders e silencia demandas emocionais, relacionais e existenciais decisivas."
            },
            {
              text: "Dona Helena, o que a senhora descreve mostra como a dor vai muito além do físico: mesmo quando a barriga alivia, dói o medo de sobrecarregar quem amamos e dói a saudade de uma reconciliação pendente com o Caio. Isso faz todo sentido. Podemos conversar sobre o que a senhora gostaria de dizer a ele e construir juntas um plano para esse reencontro e para o que é mais importante para a senhora neste tempo?",
              quality: "best",
              points: 2,
              feedback: "Brilhante! Você reconheceu as dimensões emocional, social e espiritual da Dor Total (Cicely Saunders), honrou a biografia da paciente e abriu espaço para trabalho de legado, sentido e reconciliação."
            },
            {
              text: "Entendo que a senhora sinta esse aperto, mas no hospital não temos como resolver brigas familiares antigas; o ideal é tentar esquecer o Caio para não ficar nervosa.",
              quality: "ok",
              points: 1,
              feedback: "Reconhecer o mal-estar é um início, mas desencorajar a elaboração de pendências afetivas desperdiça uma das intervenções mais potentes da Psicologia em Cuidados Paliativos."
            }
          ]
        },
        {
          speaker: "Mariana (em atendimento de suporte familiar)",
          context: "Acolhimento da cuidadora e elaboração do luto antecipatório",
          dialogue: "Eu estou exausta, não durmo direito há três semanas aqui no hospital. E vou te confessar uma coisa horrível que me faz sentir um monstro: ontem, vendo minha mãe tão fraca, passou pela minha cabeça o desejo de que tudo acabasse logo para ela descansar... e para eu também conseguir respirar. Eu sou uma filha cruel, não sou?",
          prompt: "Como acolher essa fala carregada de culpa no contexto do luto antecipatório?",
          options: [
            {
              text: "Mariana, esse pensamento não faz de você uma filha cruel — ele revela o quanto você está esgotada e o quanto ama sua mãe a ponto de sofrer ao vê-la fragilizada. No luto antecipatório, é muito humano sentir essa ambivalência: querer que ela fique para sempre e, ao mesmo tempo, desejar o fim do sofrimento. Vamos também organizar uma rede de revezamento com outros familiares para que você consiga descansar sem carregar tudo sozinha?",
              quality: "best",
              points: 2,
              feedback: "Excelente! Validar e normalizar a ambivalência do luto antecipatório dissolve a culpa patologizante, fortalece a cuidadora e articula cuidado prático de rede para prevenir colapso emocional."
            },
            {
              text: "Olha, realmente não é saudável ter esse tipo de pensamento sobre a própria mãe; tente rezar mais e substituir essa ideia por gratidão todas as vezes que vier.",
              quality: "poor",
              points: 0,
              feedback: "Julgar moralmente a ambivalência da cuidadora intensifica a culpa, bloqueia a escuta terapêutica e desconsidera a exaustão real do cuidado prolongado."
            },
            {
              text: "Você está apenas com privação de sono; durma uma noite em casa que amanhã toda essa tristeza e culpa vão desaparecer completamente.",
              quality: "ok",
              points: 1,
              feedback: "Cuidar do sono é importante, mas minimizar a dor do luto antecipatório como 'apenas cansaço' deixa de elaborar a ambivalência afetiva vivida diante da finitude."
            }
          ]
        },
        {
          speaker: "Dr. Eduardo (médico assistente, na passagem de plantão)",
          context: "Prontuário multiprofissional, sigilo ético e trabalho em equipe (Resoluções CFP)",
          dialogue: "Psicólogo, que bom que a conferência e o acompanhamento ajudaram tanto! Na sua evolução no prontuário eletrônico do hospital, pode detalhar exatamente o motivo da briga antiga da Dona Helena com o Caio e aquela fala íntima da Mariana sobre desejar que tudo acabe logo? Assim toda a equipe do plantão fica sabendo dos detalhes.",
          prompt: "Qual é a conduta ética correta para o registro no prontuário multiprofissional?",
          options: [
            {
              text: "Claro, doutor! Vou transcrever na íntegra todas as confidências familiares, a história da briga com o Caio e o relato de culpa da Mariana no prontuário compartilhado para dar total transparência.",
              quality: "poor",
              points: 0,
              feedback: "Violação grave de sigilo! Pelo Código de Ética e pela Resolução CFP nº 01/2009, confidências íntimas que não são estritamente necessárias ao cuidado multiprofissional não devem ser expostas em prontuário compartilhado."
            },
            {
              text: "Doutor, para proteger o sigilo profissional da paciente e da família conforme as normas do CFP, não registro no prontuário compartilhado detalhes íntimos de conflitos familiares ou confissões pessoais. O que vou registrar claramente são os dados pertinentes à continuidade do cuidado: boa assimilação da conferência, presença de sofrimento psicossocial em acompanhamento, mobilização de rede para visita familiar desejada pela paciente e suporte à cuidadora principal contra sobrecarga.",
              quality: "best",
              points: 2,
              feedback: "Impecável! Essa conduta integra comunicação interdisciplinar efetiva com estrito cumprimento do Código de Ética e das resoluções do CFP sobre prontuário multiprofissional versus registro documental sigiloso."
            },
            {
              text: "Por conta do sigilo psicológico, eu nunca escrevo absolutamente nada no prontuário do hospital nem participo da passagem de plantão com a equipe médica.",
              quality: "ok",
              points: 1,
              feedback: "Embora busque preservar o sigilo, recusar qualquer registro pertinente ou diálogo técnico isola o psicólogo da equipe e prejudica a integralidade do cuidado ao paciente."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Psicologia Hospitalar, você conduziu a clínica à beira-leito com rigor ético e sensibilidade: desarmou a conspiração do silêncio acolhendo o medo familiar, aplicou os princípios do protocolo SPIKES sem usurpar o papel médico, escutou as dimensões da Dor Total (Cicely Saunders), normalizou a ambivalência do luto antecipatório e equilibrou trabalho em equipe com sigilo no prontuário multiprofissional."
    },

    {
      id: "case-pot-institucional",
      title: "A Palestra de Resiliência e a Clínica Exausta",
      patientName: "Equipe da Clínica Integrada Horizonte (42 trabalhadores)",
      patientEmoji: "🏢",
      approachId: "pot",
      approachName: "Institucional & Trabalho",
      color: "#0369A1",
      difficulty: "medio",
      summary: "A Clínica Integrada Horizonte registrou nove afastamentos por Síndrome de Burnout e transtornos de ansiedade em quatro meses, além de atrasos recorrentes e atritos entre recepção e enfermagem. A diretora administrativa contrata você como psicólogo institucional pedindo uma 'palestra motivacional de uma hora sobre resiliência'.",
      objective: "Praticar a análise da encomenda versus demanda, reconhecer analisadores naturais, diferenciar trabalho prescrito e trabalho real (Dejours/Clot), manejar dispositivos grupais (Pichon-Rivière) e conduzir restituição institucional ética voltada aos riscos psicossociais.",
      turns: [
        {
          speaker: "Patrícia (Diretora Administrativa, reunião inicial)",
          context: "Análise da encomenda vs. construção da demanda institucional",
          dialogue: "Contratamos você porque tivemos nove afastamentos por Burnout em quatro meses e o clima ficou pesado. Precisamos de uma palestra bem animada de uma hora sobre resiliência e inteligência emocional para a equipe aprender a lidar melhor com a pressão e parar de adoecer. Podemos marcar para sexta-feira?",
          prompt: "Como responder à encomenda da diretora na perspectiva da Psicologia Institucional e do Trabalho?",
          options: [
            {
              text: "Fechado, Patrícia! Sexta-feira trago slides motivacionais sobre gratidão e resiliência para ensinar os funcionários a controlarem o estresse por conta própria.",
              quality: "poor",
              points: 0,
              feedback: "Aceitar acriticamente essa encomenda individualiza um adoecimento coletivo (Burnout é fenômeno ocupacional na CID-11), culpabiliza os trabalhadores e mantém intactas as causas organizacionais."
            },
            {
              text: "Entendo sua urgência diante de nove afastamentos em tão pouco tempo — é um sinal de alerta sério para a clínica. Uma palestra isolada, porém, raramente resolve um índice coletivo de Burnout, porque o esgotamento costuma estar ligado à organização do trabalho. Proponho acolher sua preocupação começando por um breve diagnóstico participativo — escutando gestão, recepção e enfermagem — para mapear a demanda real e desenhar ações consistentes de prevenção.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Você acolheu a encomenda sem hostilidade, explicou tecnicamente por que ações individualizantes não bastam diante de Burnout coletivo e propôs investigar a demanda institucional com participação dos trabalhadores."
            },
            {
              text: "Recuso a proposta: palestras de resiliência são uma farsa da gestão para explorar trabalhadores, e o problema aqui claramente é culpa exclusiva da diretoria.",
              quality: "ok",
              points: 1,
              feedback: "A crítica à individualização do sofrimento tem fundamento teórico, mas uma resposta acusatória encerra o contrato antes de construir qualquer espaço de escuta e transformação institucional."
            }
          ]
        },
        {
          speaker: "Sérgio (Coordenador de Turno, durante visita exploratória)",
          context: "Identificação de analisadores naturais na Análise Institucional",
          dialogue: "Na sala de espera lotada, o sistema de prontuário eletrônico trava pela terceira vez na semana. Uma técnica de enfermagem desabafa em voz alta: 'A meta de atendimentos sobe todo mês, o sistema não funciona e ninguém escuta quem está na linha de frente!' Sérgio puxa você de canto e sussurra: 'Ignora isso, por favor, não anota no seu relatório — ela só está estressada hoje e falou fora de hora.'",
          prompt: "Como interpretar esse acontecimento à luz da Análise Institucional?",
          options: [
            {
              text: "Concordo, Sérgio. Vou desconsiderar o comentário dela como um descontrole emocional isolado e registrar apenas os números oficiais de produtividade que você me enviar.",
              quality: "poor",
              points: 0,
              feedback: "Silenciar o episódio reforça o instituído, invisibiliza falhas reais das condições de trabalho e coloca o psicólogo em posição de sobreimplicação alinhada apenas ao controle gerencial."
            },
            {
              text: "Sérgio, eu entendo seu receio de que o episódio pareça desorganização, e não vou expor o nome dela individualmente. Mas, na Análise Institucional, uma cena espontânea assim funciona como um 'analisador natural': ela torna visíveis contradições concretas — como instabilidade do sistema e metas crescentes — que precisam ser escutadas coletivamente para entendermos os afastamentos.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Reconhecer o episódio como analisador natural (Lourau/Baremblitt), protegendo a trabalhadora de retaliação e trazendo a contradição para a análise do trabalho, é o cerne da intervenção institucional."
            },
            {
              text: "Anotado! Vou recomendar que essa técnica seja encaminhada sozinha para avaliação psiquiátrica porque demonstrou baixa tolerância à frustração em público.",
              quality: "ok",
              points: 1,
              feedback: "Patologizar uma fala que denuncia condições reais de trabalho desvia o foco do problema organizacional e silencia um sintoma coletivo legítimo."
            }
          ]
        },
        {
          speaker: "Grupo da Recepção e Enfermagem (entrevista coletiva)",
          context: "Trabalho prescrito vs. trabalho real (Christophe Dejours e Yves Clot)",
          dialogue: "O manual da clínica manda concluir cada triagem em 10 minutos cravados. Mas metade dos nossos pacientes são idosos com várias receitas e dúvidas de exames: na vida real leva uns 20 minutos! Para não levar advertência por fila atrasada, a gente pula o intervalo do café, cria planilhas paralelas no papel e se sente culpada o tempo inteiro por atender correndo.",
          prompt: "Como nomear e trabalhar essa descoberta com base nas Clínicas do Trabalho?",
          options: [
            {
              text: "O problema é que vocês não estão seguindo o protocolo de 10 minutos com disciplina suficiente; se todos decorarem o manual e falarem mais rápido, o estresse acaba.",
              quality: "poor",
              points: 0,
              feedback: "Exigir aderência cega ao trabalho prescrito ignora a variabilidade real do cuidado em saúde e intensifica o sofrimento ético e o risco de erros assistenciais."
            },
            {
              text: "O que vocês trouxeram ilustra exatamente a distância entre o 'trabalho prescrito' (a meta de 10 minutos no manual) e o 'trabalho real' (a complexidade de acolher pacientes idosos). Vocês têm usado inteligência prática e sacrificado pausas para sustentar a qualidade do cuidado sem reconhecimento. Precisamos tornar esse trabalho real visível na devolutiva para revisar metas, tempos de triagem e estabilidade do sistema, criando espaços regulares de discussão sobre o fazer.",
              quality: "best",
              points: 2,
              feedback: "Brilhante! Você aplicou a Psicodinâmica do Trabalho (Dejours) e a Clínica da Atividade (Clot), valorizando o saber-fazer real da equipe e apontando a necessidade de redesenho organizacional e espaços de deliberação."
            },
            {
              text: "Entendi que o trabalho é puxado mesmo, então vou ensinar técnicas de respiração de 2 minutos para vocês fazerem escondidas no banheiro entre uma triagem e outra.",
              quality: "ok",
              points: 1,
              feedback: "Técnicas de autorregulação trazem alívio pontual, mas sem enfrentar a contradição estrutural entre prescrição irreal e trabalho real elas apenas remediam o sintoma."
            }
          ]
        },
        {
          speaker: "Marcos (enfermeiro veterano, na 2ª roda de Grupo Operativo)",
          context: "Manejo de dispositivos grupais — porta-voz, pré-tarefa e bode expiatório (Pichon-Rivière)",
          dialogue: "Olha, falar em roda é perda de tempo! Todo mundo sabe que o único problema aqui é o pessoal da recepção, que preenche os cadastros tudo errado e joga o pepino no nosso colo. Se trocassem a equipe da recepção, a clínica funcionava perfeitamente!",
          prompt: "Como coordenar o dispositivo grupal diante dessa fala polarizada?",
          options: [
            {
              text: "Marcos, dá para ouvir o peso da sobrecarga chegando no seu setor, e sua fala expressa uma tensão que vários colegas estão sentindo. Ao mesmo tempo, quando a gente concentra toda a culpa em um único setor — como um bode expiatório —, ficamos presos na briga entre equipes e deixamos de enxergar o que falha no fluxo entre recepção, sistema e enfermagem. Como a recepção vive esse momento do cadastro, e o que ambos os setores precisam ajustar juntos?",
              quality: "best",
              points: 2,
              feedback: "Excelente manejo de Grupo Operativo (Pichon-Rivière)! Você reconheceu Marcos como porta-voz de uma tensão real, desarmou o mecanismo de bode expiatório/pré-tarefa e recolocou o coletivo em torno da tarefa compartilhada."
            },
            {
              text: "Marcos, isso é falta de respeito com os colegas! Peça desculpas agora para a recepção ou vou encerrar esta reunião imediatamente.",
              quality: "poor",
              points: 0,
              feedback: "Repreender autoritariamente bloqueia a emergência dos conflitos reais, reforça o silenciamento defensivo e impede a elaboração coletiva no grupo."
            },
            {
              text: "Obrigado pela sinceridade, Marcos. Pessoal da recepção, parece que vocês realmente precisam prestar mais atenção para não prejudicar a enfermagem.",
              quality: "ok",
              points: 1,
              feedback: "Tomar partido e validar a culpabilização de um setor alimenta a lógica de bode expiatório e agrava a fragmentação institucional."
            }
          ]
        },
        {
          speaker: "Patrícia (Diretora Administrativa, reunião de restituição institucional)",
          context: "Restituição ética, sigilo e plano de ação sobre riscos psicossociais (NR-1)",
          dialogue: "Seu relatório ficou muito claro, mas antes de apresentarmos para a equipe eu preciso que você me passe os nomes de quem criticou as metas e de quem está mais 'frágil emocionalmente', para eu chamar um por um no RH.",
          prompt: "Qual é a condução ética e técnica na restituição institucional?",
          options: [
            {
              text: "Como foi a diretoria quem pagou pela consultoria, vou te passar em sigilo a lista com os nomes dos cinco trabalhadores mais críticos para facilitar a gestão do RH.",
              quality: "poor",
              points: 0,
              feedback: "Quebra grave do Código de Ética Profissional do Psicólogo! Entregar nomes viola o sigilo pactuado, expõe trabalhadores a retaliação e destrói qualquer credibilidade da psicologia na instituição."
            },
            {
              text: "Patrícia, pelo Código de Ética e pelo contrato de confidencialidade firmado com os grupos, não compartilho nomes individuais nem exponho quem falou o quê — isso protege a confiança que tornou esse diagnóstico possível. O que entrego é o mapeamento coletivo dos riscos psicossociais (alinhado à NR-1): falhas recorrentes do sistema, metas incompatíveis com o perfil de pacientes, supressão de pausas e ruídos de fluxo entre setores — acompanhado de um plano de ação conjunto com revisão de processos, comitê participativo e indicadores de acompanhamento.",
              quality: "best",
              points: 2,
              feedback: "Exemplar! Você sustentou o sigilo ético com firmeza, realizou uma restituição institucional voltada aos determinantes coletivos de riscos psicossociais (NR-1) e construiu saídas organizacionais sustentáveis."
            },
            {
              text: "Não posso passar os nomes, então vou arquivar o diagnóstico inteiro e deixar apenas uma cartilha genérica de higiene do sono no mural do refeitório.",
              quality: "ok",
              points: 1,
              feedback: "Preservar o sigilo é essencial, mas recuar da restituição coletiva desperdiça o diagnóstico construído e deixa os riscos psicossociais sem enfrentamento."
            }
          ]
        }
      ],
      closingInsight: "Nesta intervenção de Psicologia Institucional e do Trabalho, você demonstrou postura crítica e ética: diferenciou encomenda e demanda sem individualizar o Burnout, leu um episódio cotidiano como analisador natural, deu visibilidade ao hiato entre trabalho prescrito e real (Dejours/Clot), manejou o bode expiatório no dispositivo grupal (Pichon-Rivière) e conduziu uma restituição coletiva sigilosa orientada à gestão de riscos psicossociais."
    }
  ];

  /* =========================================================================
     4. MINIGAMES TRUE OR MYTH EXTRA (12 itens: tmx-01 .. tmx-12)
        - 4 Psicologia Hospitalar
        - 4 Institucional & Trabalho
        - 4 Desenvolvimento
     ========================================================================= */
  var extraTrueOrMyth = [
    /* Psicologia Hospitalar (4) */
    {
      id: "tmx-01",
      statement: "Cuidados Paliativos significam 'desistir do paciente' e só podem ser acionados quando a morte é iminente nas próximas horas.",
      isTrue: false,
      difficulty: "facil",
      tag: "Psicologia Hospitalar",
      explanation: "Mito! Segundo a OMS, os Cuidados Paliativos são uma abordagem ativa de promoção de qualidade de vida e alívio da Dor Total, indicada precocemente em doenças ameaçadoras da vida — inclusive em paralelo a tratamentos modificadores."
    },
    {
      id: "tmx-02",
      statement: "No protocolo SPIKES para comunicação de más notícias, investigar o que o paciente já compreende sobre sua doença (etapa Perception) vem antes de transmitir novas informações clínicas.",
      isTrue: true,
      difficulty: "medio",
      tag: "Psicologia Hospitalar",
      explanation: "Verdade! Avaliar previamente a percepção do paciente evita suposições equivocadas, revela medos ou expectativas irreais e permite comunicar com clareza, empatia e respeito ao seu ritmo."
    },
    {
      id: "tmx-03",
      statement: "Esconder o diagnóstico grave de um paciente adulto lúcido ('conspiração do silêncio') é a estratégia mais recomendada para proteger sua saúde emocional no hospital.",
      isTrue: false,
      difficulty: "medio",
      tag: "Psicologia Hospitalar",
      explanation: "Mito! A conspiração do silêncio costuma gerar desconfiança, solidão e maior ansiedade, além de ferir o direito à autonomia do paciente de participar das decisões sobre seu cuidado."
    },
    {
      id: "tmx-04",
      statement: "No prontuário multiprofissional hospitalar, o psicólogo deve registrar informações sucintas úteis à continuidade do cuidado pela equipe, mantendo confidências íntimas protegidas sob sigilo profissional.",
      isTrue: true,
      difficulty: "dificil",
      tag: "Psicologia Hospitalar",
      explanation: "Verdade! Essa diretriz segue o Código de Ética Profissional e a Resolução CFP nº 01/2009, conciliando atuação interdisciplinar integrada com a proteção da privacidade do paciente."
    },

    /* Institucional & Trabalho (4) */
    {
      id: "tmx-05",
      statement: "Na Análise Institucional, o psicólogo deve aceitar literalmente o pedido inicial da gestão ('encomenda') sem investigar as demandas coletivas e as relações de poder da organização.",
      isTrue: false,
      difficulty: "facil",
      tag: "Institucional & Trabalho",
      explanation: "Mito! Diferenciar encomenda e demanda é um princípio basilar da Análise Institucional (Lourau/Baremblitt), permitindo compreender conflitos estruturais além do sintoma inicial apontado por quem contrata."
    },
    {
      id: "tmx-06",
      statement: "Nos Grupos Operativos de Enrique Pichon-Rivière, o 'porta-voz' não expressa apenas uma questão privada, mas enuncia em sua fala ansiedades e conflitos que atravessam todo o grupo.",
      isTrue: true,
      difficulty: "medio",
      tag: "Institucional & Trabalho",
      explanation: "Verdade! O porta-voz situa-se no cruzamento entre sua história singular (verticalidade) e a dinâmica coletiva do grupo (horizontalidade), denunciando o que precisa ser elaborado na tarefa."
    },
    {
      id: "tmx-07",
      statement: "Se vários trabalhadores de um setor adoecem por Burnout, a explicação principal está na falta de resiliência individual, tornando desnecessária a revisão das condições e metas de trabalho.",
      isTrue: false,
      difficulty: "facil",
      tag: "Institucional & Trabalho",
      explanation: "Mito! Reconhecida na CID-11 como fenômeno ocupacional, a Síndrome de Burnout resulta de estresse crônico laboral mal gerenciado; prevenção efetiva exige atuar sobre riscos psicossociais e organização do trabalho."
    },
    {
      id: "tmx-08",
      statement: "Na Psicodinâmica do Trabalho de Christophe Dejours, o trabalho real sempre apresenta imprevistos que escapam ao trabalho prescrito, mobilizando a inteligência prática e a cooperação dos trabalhadores.",
      isTrue: true,
      difficulty: "dificil",
      tag: "Institucional & Trabalho",
      explanation: "Verdade! Trabalhar nunca é mera execução mecânica de normas; o reconhecimento desse investimento subjetivo é decisivo para transformar sofrimento em prazer e sentido no trabalho."
    },

    /* Desenvolvimento (4) */
    {
      id: "tmx-09",
      statement: "O estágio embrionário (aproximadamente da 2ª à 8ª semana de gestação) é o período pré-natal mais vulnerável a teratógenos devido à formação acelerada dos órgãos principais.",
      isTrue: true,
      difficulty: "medio",
      tag: "Desenvolvimento",
      explanation: "Verdade! Como destaca Papalia, a organogênese torna o período embrionário crítico para riscos de anomalias estruturais diante de exposições ambientais adversas."
    },
    {
      id: "tmx-10",
      statement: "Segundo os estudos clássicos de Diana Baumrind, o estilo parental autoritário — rígido e pouco afetuoso — é o que promove maior autonomia e saúde socioemocional na infância.",
      isTrue: false,
      difficulty: "facil",
      tag: "Desenvolvimento",
      explanation: "Mito! O estilo autoritativo (democrático), que alia afeto, diálogo e limites firmes e coerentes, é o mais consistentemente associado a competência social, autorregulação e boa autoestima."
    },
    {
      id: "tmx-11",
      statement: "Na adolescência, a maturação mais precoce do sistema límbico/recompensa em relação ao córtex pré-frontal ajuda a explicar maior reatividade emocional e busca de risco diante dos pares.",
      isTrue: true,
      difficulty: "medio",
      tag: "Desenvolvimento",
      explanation: "Verdade! Essa assincronia neurodesenvolvimental explica por que o controle inibitório ainda está em consolidação na adolescência, especialmente sob forte ativação emocional e social."
    },
    {
      id: "tmx-12",
      statement: "No envelhecimento saudável, todas as capacidades cognitivas sofrem declínio rápido e uniforme a partir dos 50 anos, incluindo vocabulário e conhecimento acumulado.",
      isTrue: false,
      difficulty: "dificil",
      tag: "Desenvolvimento",
      explanation: "Mito! Enquanto a velocidade de processamento e a inteligência fluida tendem a declinar gradualmente, a inteligência cristalizada (vocabulário, repertório cultural e sabedoria prática) mantém-se estável ou pode até aumentar."
    }
  ];

  var i;
  for (i = 0; i < extraTF.length; i++) {
    window.PsicoQuest.TF_BANK.push(extraTF[i]);
  }
  for (i = 0; i < extraMatch.length; i++) {
    window.PsicoQuest.MATCH_BANK.push(extraMatch[i]);
  }
  for (i = 0; i < extraCases.length; i++) {
    window.PsicoQuest.CLINICAL_CASES.push(extraCases[i]);
  }
  for (i = 0; i < extraTrueOrMyth.length; i++) {
    window.PsicoQuest.MINIGAMES.trueOrMyth.push(extraTrueOrMyth[i]);
  }
})();
