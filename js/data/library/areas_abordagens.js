(function () {
  if (!window.PsicoQuest || !window.PsicoQuest.LibraryAPI) return;
  var registerArea = window.PsicoQuest.LibraryAPI.registerArea;

  /* =====================================================================
   * 1. TERAPIA COGNITIVO-COMPORTAMENTAL (TCC)
   * ===================================================================== */
  registerArea({
    id: "tcc",
    tagline: "Não são os acontecimentos em si que nos perturbam, mas a interpretação que fazemos deles.",
    summary: "A Terapia Cognitivo-Comportamental (TCC) é uma família de psicoterapias estruturadas, colaborativas e empiricamente sustentadas que estuda como interpretações cognitivas, emoções, respostas fisiológicas e comportamentos se influenciam mutuamente. Parte da premissa de que padrões de pensamento distorcidos ou rígidos, somados a estratégias de evitação, mantêm o sofrimento psíquico ao longo do tempo. Em sessão, terapeuta e paciente trabalham juntos como pesquisadores para identificar crenças disfuncionais, testar previsões na realidade e construir repertórios comportamentais mais saudáveis. Hoje, a TCC abrange desde o modelo clássico de Aaron Beck e a TREC de Albert Ellis até abordagens de terceira onda como ACT, DBT, Terapia dos Esquemas, CFT e Terapia Metacognitiva.",

    epistemology: {
      origin: "A TCC emergiu nos Estados Unidos entre meados da década de 1950 e o início da década de 1960, no contexto da Revolução Cognitiva e do crescente questionamento empírico tanto ao modelo psicanalítico dominante na psiquiatria quanto ao behaviorismo estritamente estímulo-resposta. Em 1955, Albert Ellis apresentou a Terapia Racional-Emotiva Comportamental (TREC), sistematizada em 'Reason and Emotion in Psychotherapy' (1962), inspirando-se no estoicismo clássico de Epicteto para demonstrar como crenças absolutistas geram perturbação emocional. Paralelamente, o psiquiatra Aaron Temkin Beck, então treinado em psicanálise na Universidade da Pensilvânia, tentou validar empiricamente a hipótese freudiana da depressão como hostilidade voltada contra si mesmo e descobriu nos relatos de seus pacientes temas recorrentes de perda, fracasso e autodesvalorização. Em artigos seminais de 1963 e 1964 nos 'Archives of General Psychiatry' e no manual clássico 'Cognitive Therapy of Depression' (Beck et al., 1979), Beck formulou a Terapia Cognitiva como um modelo testável de processamento de informação. Essa ruptura inaugurou uma psicoterapia orientada por formulação de caso explícita, mensuração de resultados e diálogo contínuo com a psicologia experimental.",
      historicalContext: "A trajetória histórica da família cognitivo-comportamental costuma ser descrita em três grandes ondas (ou gerações) que se complementam em vez de se anularem. A primeira onda, nas décadas de 1950 e 1960, consolidou a Terapia Comportamental baseada nos princípios de condicionamento clássico e operante, com técnicas como dessensibilização sistemática (Wolpe) e exposição. A segunda onda, nos anos 1970 e 1980, integrou a mediação cognitiva com Beck, Ellis, Donald Meichenbaum e David Clark, desenvolvendo protocolos específicos e de alta eficácia para depressão, pânico, fobia social, TAG e TOC. A partir dos anos 1990 e 2000, emergiu a chamada terceira onda — ou terapias cognitivo-comportamentais contextuais e integrativas —, ampliando o foco do conteúdo dos pensamentos para a relação que a pessoa estabelece com seus eventos internos, a regulação emocional e os processos interpessoais. Nessa expansão consolidaram-se a Terapia Comportamental Dialética (DBT) de Marsha Linehan (1993), a Terapia de Aceitação e Compromisso (ACT) de Steven Hayes (1999), a Terapia Cognitiva Baseada em Mindfulness (MBCT) de Segal, Williams e Teasdale, a Terapia dos Esquemas de Jeffrey Young (2003), a Terapia Focada na Compaixão (CFT) de Paul Gilbert e a Terapia Metacognitiva (MCT) de Adrian Wells. Atualmente, a área caminha para modelos transdiagnósticos e baseados em processos, como a Terapia Baseada em Processos (PBT), integrando neurociência afetiva e ciência clínica.",
      objectAndPurpose: "O objeto de estudo clínico da TCC é a interação dinâmica entre cognição (pensamentos automáticos, atenção, memória, crenças e metacognições), emoção, fisiologia e comportamento dentro de contextos ambientais e relacionais específicos. Sua concepção de ser humano é a de um organismo ativo e construtor de significados, cujo sistema de processamento de informações evoluiu para prever ameaças e orientar ações, mas que pode desenvolver vieses sistemáticos e esquemas rígidos sob influência de vulnerabilidades biológicas e experiências de aprendizagem. A saúde psicológica é entendida como flexibilidade cognitiva, emocional e comportamental — a capacidade de avaliar a realidade com precisão proporcional, tolerar desconfortos inevitáveis e agir segundo valores pessoais. O sofrimento psicopatológico surge quando crenças disfuncionais, metacognições ruminativas e comportamentos de esquiva ou segurança se retroalimentam em ciclos autossustentados. Assim, a finalidade clínica da TCC é aliviar sintomas, modificar mecanismos mantenedores e ensinar habilidades duradouras de autogerenciamento para que o paciente se torne, progressivamente, seu próprio terapeuta."
    },

    authors: [
      {
        name: "Aaron Temkin Beck",
        period: "1921–2021",
        landmarkWorks: "Depression: Clinical, Experimental, and Theoretical Aspects (1967); Cognitive Therapy of Depression (1979); Anxiety Disorders and Phobias (1985)",
        contribution: "Psiquiatra norte-americano considerado o pai da Terapia Cognitiva, formulou o modelo cognitivo hierárquico que distingue pensamentos automáticos, crenças intermediárias e crenças centrais. Descreveu a Tríade Cognitiva Negativa da depressão e desenvolveu instrumentos psicométricos mundialmente usados, como o Inventário de Depressão de Beck (BDI). Introduziu o empirismo colaborativo e o questionamento socrático como pilares da relação terapêutica, submetendo a psicoterapia a ensaios clínicos randomizados rigorosos."
      },
      {
        name: "Albert Ellis",
        period: "1913–2007",
        landmarkWorks: "Reason and Emotion in Psychotherapy (1962); A Guide to Rational Living (1961)",
        contribution: "Psicólogo clínico pioneiro da revolução cognitiva na psicoterapia, criou na década de 1950 a Terapia Racional-Emotiva Comportamental (TREC). Estruturou o influente modelo ABCDE, demonstrando que crenças irracionais baseadas em exigências absolutistas ('devo', 'tenho que') geram consequências emocionais disfuncionais e baixa tolerância à frustração. Defendeu o debate filosófico ativo e o cultivo da aceitação incondicional de si, dos outros e da vida como antídotos contra a autodepreciação."
      },
      {
        name: "Jeffrey E. Young",
        period: "1950–",
        landmarkWorks: "Cognitive Therapy for Personality Disorders: A Schema-Focused Approach (1990); Schema Therapy: A Practitioner's Guide (2003)",
        contribution: "Discípulo de Aaron Beck que observou os limites da TCC padrão em pacientes com transtornos da personalidade e sofrimento crônico de origem desenvolvimental. Criou a Terapia dos Esquemas integrando teoria do apego, psicodinâmica, Gestalt e TCC, propondo 18 Esquemas Iniciais Desadaptativos agrupados em cinco domínios de necessidades emocionais não atendidas. Introduziu o trabalho com Modos Esquemáticos, técnicas vivenciais de imagens e a reparentalização limitada como elemento curativo central."
      },
      {
        name: "Marsha M. Linehan",
        period: "1943–",
        landmarkWorks: "Cognitive-Behavioral Treatment of Borderline Personality Disorder (1993); DBT Skills Training Manual (2015)",
        contribution: "Psicóloga clínica que desenvolveu a Terapia Comportamental Dialética (DBT) originalmente para pacientes com Transtorno da Personalidade Borderline, autolesão e suicidalidade crônica. Formulou a teoria biossocial da desregulação emocional, explicando como vulnerabilidade emocional biológica interage com um ambiente invalidante. Articulou dialeticamente estratégias de aceitação radical e validação com técnicas comportamentais de mudança, organizando o treinamento em quatro módulos: mindfulness, tolerância ao mal-estar, regulação emocional e efetividade interpessoal."
      },
      {
        name: "Steven C. Hayes",
        period: "1948–",
        landmarkWorks: "Acceptance and Commitment Therapy (1999); Relational Frame Theory (2001); Get Out of Your Mind and Into Your Life (2005)",
        contribution: "Principal articulador da Terapia de Aceitação e Compromisso (ACT) e da Teoria dos Quadros Relacionais (RFT), fundando uma vertente contextual-funcional da terceira onda cognitivo-comportamental. Demonstrou como a linguagem humana gera fusão cognitiva e esquiva experiencial, transformando a tentativa rígida de controlar emoções no próprio motor do sofrimento. Propôs o modelo Hexaflex, composto por seis processos integrados voltados à construção da flexibilidade psicológica e de ações comprometidas com valores."
      }
    ],

    deepConcepts: [
      {
        term: "Modelo Cognitivo Hierárquico (Beck)",
        shortPlain: "Estrutura a mente em três camadas: pensamentos automáticos na superfície, regras intermediárias no meio e crenças centrais profundas. As interpretações de um evento determinam as reações emocionais e comportamentais que se seguem.",
        deepAnalysis: "Formulado por Aaron Beck (1979) e sistematizado pedagogicamente por Judith Beck, o modelo cognitivo organiza o processamento de informação em três níveis interdependentes. Na camada mais profunda residem as crenças centrais (ou esquemas nucleares), proposições globais, rígidas e supergeneralizadas formadas na infância sobre si mesmo (frequentemente agrupadas nos eixos de desamparo, desamor e desvalor), sobre os outros e sobre o mundo. Na camada intermediária operam regras, atitudes e pressupostos condicionais do tipo 'se... então...' (por exemplo, 'se eu não agradar a todos, serei rejeitado'), que funcionam como estratégias compensatórias para evitar a ativação da dor da crença central. Na superfície surgem os pensamentos automáticos — palavras ou imagens rápidas, involuntárias e plausíveis que emergem diante de uma situação específica e modulam imediatamente emoções, respostas fisiológicas e ações. A relação é bidirecional: o comportamento adotado (como evitar ou hipercompensar) confirma a crença central e reforça o ciclo. Compreender essa arquitetura permite ao clínico intervir inicialmente na superfície para alívio sintomático e, posteriormente, reestruturar as crenças nucleares para prevenção de recaídas.",
        clinicalOrPracticalIllustration: "Diante de um atraso do parceiro em responder uma mensagem, uma pessoa com crença central de desamor ('sou indigna de ser amada') e regra intermediária ('preciso monitorar sinais de abandono') tem o pensamento automático 'ele perdeu o interesse em mim', sente angústia intensa e envia várias cobranças ou se distancia friamente."
      },
      {
        term: "Distorções Cognitivas e Empirismo Colaborativo",
        shortPlain: "Distorções cognitivas são atalhos sistemáticos e enviesados de pensamento que ampliam o sofrimento emocional. Na TCC, elas são investigadas junto com o paciente como hipóteses testáveis, e não como verdades absolutas.",
        deepAnalysis: "Desde seus estudos iniciais sobre depressão (Beck, 1963), Aaron Beck identificou que pessoas em sofrimento psíquico apresentam erros sistemáticos de processamento de informação — as distorções cognitivas — que filtram a realidade em congruência com seus esquemas ativados. Entre as mais estudadas estão a catastrofização (prever o pior cenário possível ignorando desfechos prováveis), o pensamento dicotômico ou tudo-ou-nada, a leitura mental, o filtro mental seletivo, a personalização e a generalização excessiva. Contudo, a TCC não trata essas distorções por meio de persuasão autoritária ou otimismo forçado, mas pelo empirismo colaborativo (Beck et al., 1979). Nessa postura, terapeuta e paciente formam uma equipe científica: o pensamento é tratado como uma hipótese a ser examinada por meio de questionamento socrático, levantamento de evidências a favor e contra, busca de explicações alternativas e experimentos comportamentais no mundo real. O objetivo não é 'pensar positivo', mas desenvolver um pensamento realista, proporcional e funcionalmente útil.",
        clinicalOrPracticalIllustration: "Um estudante que tira nota 7 em uma prova pensa 'sou um fracasso completo e nunca vou me formar' (pensamento tudo-ou-nada e catastrofização). No Registro de Pensamentos Disfuncionais (RPD), ele analisa seu histórico de aprovações, identifica o que faltou estudar naquela matéria específica e formula uma avaliação equilibrada."
      },
      {
        term: "Modelo ABCDE e Crenças Irracionais (Ellis)",
        shortPlain: "Proposto por Albert Ellis na TREC, mostra que um Evento Ativador (A) não causa diretamente a Consequência emocional (C), mas sim as Crenças (B) sobre ele. Ao Disputar (D) exigências rígidas, constrói-se uma nova filosofia Eficaz (E).",
        deepAnalysis: "Em 'Reason and Emotion in Psychotherapy' (1962), Albert Ellis estruturou a Terapia Racional-Emotiva Comportamental (TREC) em torno do modelo ABCDE para demonstrar o papel determinante das avaliações filosóficas na perturbação psicológica. O 'A' representa o evento ativador (real ou imaginado); o 'B' corresponde ao sistema de crenças racionais (preferências flexíveis) ou irracionais (exigências absolutistas expressas em 'devo', 'tenho que' e 'preciso'); e o 'C' refere-se às consequências emocionais e comportamentais. Ellis distinguiu emoções negativas saudáveis (tristeza, frustração, preocupação, arrependimento), decorrentes de preferências frustradas, de emoções negativas disfuncionais (depressão clínica, raiva destrutiva, pânico, vergonha paralisante), alimentadas por quatro núcleos irracionais: exigência absolutista, catastrofização, baixa tolerância à frustração e condenação global de si ou dos outros. A intervenção passa pelo 'D' (Disputa lógica, empírica e pragmática das crenças) visando o 'E' (Efeito ou nova filosofia racional pautada em aceitação incondicional e flexibilidade).",
        clinicalOrPracticalIllustration: "Após receber uma crítica no trabalho (A), o profissional pensa 'eu jamais deveria errar; errar prova que sou incompetente' (B irracional), sentindo vergonha paralisante (C). Ao disputar essa exigência (D), substitui-a por 'prefiro acertar, mas sou humano e falível; posso aprender com o retorno' (E), sentindo apenas desapontamento manejável."
      },
      {
        term: "Esquemas Iniciais Desadaptativos e Modos (Young)",
        shortPlain: "Na Terapia dos Esquemas, são temas emocionais e cognitivos profundos nascidos na infância quando necessidades afetivas centrais não foram atendidas. Quando ativados na vida adulta, disparam estados transitórios chamados Modos.",
        deepAnalysis: "Em 'Schema Therapy: A Practitioner's Guide' (2003), Jeffrey Young, Janet Klosko e Marjorie Weishaar ampliaram o conceito beckiano de esquema para explicar padrões crônicos, egossintônicos e resistentes à reestruturação puramente verbal. Os Esquemas Iniciais Desadaptativos (EIDs) são padrões amplos compostos por memórias corporais, emoções, cognições e sensações somáticas que se desenvolvem na infância e adolescência a partir da interação entre temperamento inato e frustração crônica de cinco necessidades emocionais nucleares (vínculo seguro, autonomia/competência, limites realistas, livre expressão de necessidades e espontaneidade/lazer). Young mapeou 18 EIDs — como Abandono, Privação Emocional, Defectividade/Vergonha e Padrões Inflexíveis — diante dos quais o sujeito reage por três estilos de enfrentamento: resignação, evitação ou hipercompensação. Em casos complexos, o clínico trabalha diretamente com os Modos Esquemáticos, que são estados emocionais ativados no momento presente (Modos Criança Vulnerável ou Zangada, Modos Pais Disfuncionais Críticos/Exigentes, Modos de Enfrentamento Protetor Desligado e o Modo Adulto Saudável, que a terapia visa fortalecer).",
        clinicalOrPracticalIllustration: "Uma adulta com esquema de Privação Emocional e Defectividade sente um vazio súbito (Modo Criança Vulnerável) quando um amigo desmarca um encontro, ouve uma voz interna cruel ('ninguém nunca vai gostar de você' — Modo Pai Punitivo) e se isola assistindo séries por horas sem sentir nada (Modo Protetor Desligado)."
      },
      {
        term: "Flexibilidade Psicológica e Modelo Hexaflex (ACT)",
        shortPlain: "Objetivo central da Terapia de Aceitação e Compromisso (Hayes): estar plenamente presente, aberto às emoções difíceis e capaz de agir conforme seus valores pessoais, mesmo diante de pensamentos desconfortáveis.",
        deepAnalysis: "Desenvolvida por Steven Hayes, Kirk Strosahl e Kelly Wilson em 'Acceptance and Commitment Therapy' (1999) e fundamentada empiricamente na Teoria dos Quadros Relacionais (RFT), a ACT parte do princípio de que grande parte do sofrimento psicopatológico decorre da inflexibilidade psicológica produzida pela fusão cognitiva e pela esquiva experiencial. Fusão cognitiva é o processo pelo qual a pessoa trata pensamentos verbais como verdades literais que comandam seu comportamento ('sou incapaz' funciona como fato objetivo, não como evento mental); esquiva experiencial é o esforço crônico para suprimir, evitar ou escapar de emoções, memórias e sensações indesejadas, frequentemente encolhendo a vida do sujeito. Para reverter esse quadro, o modelo Hexaflex articula seis processos dinâmicos interconectados: Aceitação (abrir espaço para experiências internas sem luta inútil), Desfusão Cognitiva (observar o pensamento como pensamento), Contato com o Momento Presente, Self-como-Contexto (perspectiva observadora estável), Clarificação de Valores (direções de vida escolhidas) e Ação Comprometida. Estudos de revisão (Hayes et al., 2006) mostram que aumentar a flexibilidade psicológica medeia melhoras clínicas em amplo espectro de transtornos.",
        clinicalOrPracticalIllustration: "Em vez de tentar eliminar totalmente o medo antes de procurar um novo emprego, o paciente pratica desfusão ('estou notando o pensamento de que vou falhar'), acolhe a ansiedade corporal e envia seu currículo porque o valor de autonomia e crescimento profissional é mais importante que o desconforto momentâneo."
      },
      {
        term: "Síndrome Cognitivo-Atencional (CAS) e Regulação Dialética (MCT & DBT)",
        shortPlain: "A terceira onda aprofunda como lidamos com pensamentos e emoções extremas: a MCT (Wells) trata a ruminação mantida por crenças sobre o pensar, enquanto a DBT (Linehan) integra validação e habilidades para crises emocionais intensas.",
        deepAnalysis: "Tanto a Terapia Metacognitiva (MCT) de Adrian Wells quanto a Terapia Comportamental Dialética (DBT) de Marsha Linehan (1993) demonstram que a manutenção do sofrimento depende menos da ocorrência isolada de pensamentos ou emoções negativas do que da maneira como o indivíduo responde a eles. Na MCT, Wells propõe o modelo S-REF e a Síndrome Cognitivo-Atencional (CAS): um estilo perseverativo composto por preocupação crônica, ruminação, monitoramento constante de ameaças e estratégias contraproducentes de supressão mental, sustentado por crenças metacognitivas positivas ('preocupar-me me protege') e negativas ('meus pensamentos são incontroláveis e vão me enlouquecer'). Na DBT, Linehan descreve a desregulação emocional severa pela teoria biossocial e propõe a síntese dialética entre aceitação radical e mudança comportamental, orientando o paciente rumo à 'Mente Sábia' (integração entre Mente Emocional e Mente Racional) por meio de habilidades concretas como TIPP para crises fisiológicas e DEAR MAN para efetividade interpessoal. Ambas exemplificam o rigor processual da TCC contemporânea ao oferecerem intervenções diretas sobre atenção, metacognição e fisiologia emocional.",
        clinicalOrPracticalIllustration: "Um paciente com TAG percebe que passar duas horas ruminando sobre doenças não traz segurança (MCT) e aplica Atenção Plena Desapegada para deixar o pensamento intrusivo passar sem engajar nele; já uma paciente em crise de angústia intensa (DBT) usa água fria no rosto e respiração cadenciada (TIPP) para reduzir a ativação fisiológica antes de tomar decisões impulsivas."
      }
    ],

    methodology: {
      settingAndStance: "O setting da TCC caracteriza-se por estrutura colaborativa, transparência técnica e foco em metas mensuráveis pactuadas com o paciente. As sessões costumam seguir uma agenda construída conjuntamente — revisão do humor e das tarefas entre sessões, trabalho aprofundado sobre problemas e formulação de caso, síntese e plano de ação semanal — mantendo flexibilidade conforme a urgência emocional do cliente. A postura do terapeuta combina acolhimento empático genuíno com diretividade colaborativa: ele não impõe respostas prontas, mas guia o paciente por meio do empirismo colaborativo e da descoberta guiada. A conceitualização cognitiva é compartilhada abertamente, desmistificando o tratamento e promovendo autonomia progressiva.",
      coreTechniques: [
        {
          name: "Conceitualização Cognitiva de Caso",
          howItWorks: "Mapa clínico vivo que articula história desenvolvimental, crenças centrais, regras intermediárias, estratégias compensatórias e ciclos atuais de manutenção do problema. Orienta cada escolha técnica e é revisada continuamente conforme surgem novos dados em sessão."
        },
        {
          name: "Questionamento Socrático e Registro de Pensamentos (RPD)",
          howItWorks: "Por meio de perguntas abertas e investigativas, o terapeuta ajuda o paciente a examinar evidências, identificar distorções cognitivas e testar explicações alternativas para pensamentos automáticos. O RPD sistematiza situação, emoção, pensamento automático, resposta alternativa e reavaliação emocional."
        },
        {
          name: "Exposição Gradual e Experimentos Comportamentais",
          howItWorks: "Enfrentamento planejado e progressivo de estímulos temidos externos ou interoceptivos sem recorrer a comportamentos de segurança ou rituais de neutralização (como na EPR para TOC e no modelo de Clark para pânico). Permite desconfirmar previsões catastróficas na prática e construir nova aprendizagem inibitória."
        },
        {
          name: "Ativação Comportamental e Treino de Habilidades (DBT/ACT)",
          howItWorks: "Na depressão, a Ativação Comportamental mapeia a relação entre rotina e humor para reintroduzir atividades com prazer, domínio e valor antes mesmo que a motivação espontânea retorne. Em quadros complexos, integram-se treinos de desfusão cognitiva, mindfulness, autocompaixão e regulação emocional."
        }
      ],
      ethicalBoundaries: "A prática ética da TCC exige que a estruturação das sessões jamais se sobreponha à empatia, à singularidade cultural e à validação da dor do paciente; aplicar protocolos mecanicamente sem aliança terapêutica sólida configura má prática clínica. Em casos de psicose aguda, mania grave, risco suicida iminente ou trauma complexo desestabilizado, o clínico deve priorizar estabilização, avaliação de risco, plano de segurança e articulação interdisciplinar com psiquiatria e rede de apoio. O terapeuta deve ainda respeitar os limites de sua qualificação em modelos específicos (como DBT completa ou Terapia dos Esquemas), recorrendo a supervisão clínica continuada."
    },

    branches: [
      { name: "Terapia Cognitiva Clássica (Aaron Beck)", desc: "Modelo cognitivo em três níveis, tríade negativa, distorções, empirismo colaborativo e RPD.", levelId: "tcc-teoria-modelo" },
      { name: "TREC — Albert Ellis", desc: "Modelo ABCDE, disputa de exigências absolutistas e cultivo da aceitação incondicional.", levelId: "tcc-teoria-trec" },
      { name: "Terapia dos Esquemas (Jeffrey Young)", desc: "18 Esquemas Iniciais Desadaptativos, modos esquemáticos, técnicas vivenciais e reparentalização limitada.", levelId: "tcc-teoria-esquemas" },
      { name: "ACT — Aceitação e Compromisso (Steven Hayes)", desc: "Hexaflex, desfusão cognitiva, aceitação experiencial, valores e ação comprometida.", levelId: "tcc-teoria-act-dbt" },
      { name: "DBT — Comportamental Dialética (Marsha Linehan)", desc: "Teoria biossocial, validação, Mente Sábia, manejo de crises (TIPP) e efetividade interpessoal (DEAR MAN).", levelId: "tcc-teoria-dbt" },
      { name: "CFT — Terapia Focada na Compaixão (Paul Gilbert)", desc: "Três sistemas de regulação emocional (ameaça, busca e calma), manejo da vergonha e mente compassiva.", levelId: "tcc-teoria-cft-mct" },
      { name: "MCT — Terapia Metacognitiva (Adrian Wells)", desc: "Síndrome Cognitivo-Atencional (CAS), crenças sobre o pensar, Atenção Plena Desapegada e ATT.", levelId: "tcc-teoria-mct" },
      { name: "Distorções Cognitivas & Mindfulness (MBCT)", desc: "Identificação de vieses de pensamento e prevenção de recaída depressiva via consciência plena.", levelId: "tcc-teoria-distorcoes" }
    ],

    everydayExample: {
      title: "Na prática: O ciclo do medo antes de uma reunião importante",
      scenario: "Marina recebe um convite para apresentar resultados para a diretoria na sexta-feira. Imediatamente sente um aperto no peito, sua mente dispara pensamentos de fracasso e ela cogita inventar uma indisposição para não comparecer.",
      breakdown: [
        "1. Pensamento automático e distorção: Marina pensa 'vou gaguejar, todos vão perceber que sou uma fraude e serei demitida' (catastrofização e leitura mental), ativando sua crença central de incompetência.",
        "2. Resposta emocional e fisiológica: A interpretação de perigo imediato dispara ansiedade intensa, taquicardia e tensão muscular, que ela erroneamente interpreta como prova de que vai perder o controle.",
        "3. Armadilha da esquiva: Se Marina faltar à reunião, sentirá alívio imediato (reforço negativo), mas confirmará para si mesma que não consegue lidar com a exposição, fortalecendo o medo futuro.",
        "4. Intervenção TCC: Ela registra as evidências reais de sua competência, formula um pensamento alternativo realista, pratica respiração e realiza a apresentação como um experimento comportamental sem comportamentos excessivos de segurança, comprovando que consegue atravessar o desconforto."
      ]
    },

    clinicalView: {
      title: "Compreensão Clínica do Sofrimento Psíquico",
      items: [
        {
          label: "Depressão e Tríade Cognitiva Negativa",
          text: "No modelo de Beck (1979), a depressão envolve uma visão negativamente enviesada de si ('sou incapaz'), do mundo ('tudo é opressor e injusto') e do futuro ('nada vai mudar'). Esse padrão reduz o engajamento em atividades prazerosas e de domínio, diminuindo o reforço positivo do ambiente e aprofundando a inércia. A intervenção combina Ativação Comportamental para romper o isolamento com reestruturação cognitiva e prevenção de recaídas."
        },
        {
          label: "Transtornos de Ansiedade, Pânico e TOC",
          text: "A ansiedade patológica é mantida pela superestimação da probabilidade e gravidade de ameaças somada à subestimação dos próprios recursos de enfrentamento. No pânico (Clark, 1986), sensações corporais benignas são interpretadas catastroficamente como sinal de infarto ou loucura; no TOC, pensamentos intrusivos normais recebem significado ameaçador de hiper-responsabilidade. O tratamento foca na desconfirmação de previsões via exposição gradual, eliminação de comportamentos de segurança e prevenção de resposta."
        },
        {
          label: "Desregulação Emocional e Padrões Crônicos",
          text: "Em transtornos da personalidade, trauma relacional ou sofrimento recorrente, os sintomas expressam vulnerabilidades emocionais intensas, esquemas interpessoais rígidos ou ambientes invalidantes precoces. Abordagens como Terapia dos Esquemas, DBT e CFT trabalham diretamente o vínculo terapêutico, a vergonha tóxica, os modos protetores e o desenvolvimento de regulação emocional e compaixão."
        }
      ]
    },

    myths: [
      {
        myth: "A TCC é apenas 'pensamento positivo' ou frases motivacionais superficiais.",
        reality: "A TCC não propõe otimismo ilusório; pelo contrário, busca avaliações realistas e baseadas em evidências, reconhecendo dores legítimas e contextos adversos reais antes de buscar estratégias eficazes de enfrentamento."
      },
      {
        myth: "A TCC ignora o passado, a infância e as emoções do paciente.",
        reality: "Embora foque nos mecanismos que mantêm o sofrimento no presente, a TCC investiga a história desenvolvimental na conceitualização de caso para compreender como crenças centrais e esquemas se formaram — e modelos como Terapia dos Esquemas, DBT e CFT trabalham intensamente emoções profundas e vínculos precoces."
      },
      {
        myth: "A TCC é fria, engessada e trata todos os pacientes com o mesmo roteiro mecânico.",
        reality: "Uma boa aliança terapêutica empática é condição indispensável na TCC. Protocolos funcionam como guias baseados em evidências que são sempre adaptados à formulação singular, aos valores e ao ritmo de cada paciente."
      }
    ],

    critiquesAndDebates: "Apesar de ser a família psicoterapêutica com maior volume de ensaios clínicos randomizados e metanálises favoráveis (Hofmann et al., 2012), a TCC enfrenta debates teóricos e epistemológicos relevantes dentro e fora do próprio campo. Críticos apontam o risco de 'manualização excessiva' e redução do sofrimento humano — frequentemente atravessado por desigualdades sociais, precariedade laboral e conflitos estruturais — a meros erros individuais de processamento cognitivo. Dentro da própria tradição cognitivo-comportamental, pesquisas de componentes (como os estudos de Jacobson nos anos 1990 sobre depressão) provocaram intenso debate sobre o peso relativo da reestruturação cognitiva direta frente à ativação comportamental e aos processos contextuais de terceira onda (ACT/RFT). Também se discute o fenômeno das taxas de recaída em transtornos crônicos, o papel dos fatores comuns (como aliança terapêutica) e a necessidade de maior diversidade cultural nos ensaios clínicos. Em resposta, a TCC contemporânea tem migrado de protocolos rígidos centrados em categorias do DSM para abordagens transdiagnósticas e baseadas em processos, mais sensíveis à história de vida, à cultura e à complexidade interpessoal.",

    studyQuestions: [
      "Como o modelo cognitivo hierárquico de Aaron Beck diferencia pensamentos automáticos, crenças intermediárias e crenças centrais, e por que essa distinção altera o planejamento terapêutico?",
      "De que modo a terceira onda (como ACT, DBT, Terapia dos Esquemas e MCT) desloca o foco clínico em comparação à TCC clássica de segunda onda?",
      "Por que os comportamentos de esquiva e de segurança aliviam a ansiedade no curto prazo, mas funcionam como os principais mantenedores dos transtornos ansiosos no longo prazo?"
    ],

    references: {
      books: [
        "Beck, A. T., Rush, A. J., Shaw, B. F., & Emery, G. (1979). Cognitive therapy of depression. Guilford Press.",
        "Ellis, A. (1962). Reason and emotion in psychotherapy. Lyle Stuart.",
        "Linehan, M. M. (1993). Cognitive-behavioral treatment of borderline personality disorder. Guilford Press.",
        "Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (1999). Acceptance and commitment therapy: An experiential approach to behavior change. Guilford Press.",
        "Young, J. E., Klosko, J. S., & Weishaar, M. E. (2003). Schema therapy: A practitioner's guide. Guilford Press."
      ],
      articles: [
        "Beck, A. T. (1963). Thinking and depression: I. Idiosyncratic content and cognitive distortions. Archives of General Psychiatry, 9(4), 324–333.",
        "Clark, D. M. (1986). A cognitive approach to panic. Behaviour Research and Therapy, 24(4), 461–470.",
        "Hayes, S. C., Luoma, J. B., Bond, F. W., Masuda, A., & Lillis, J. (2006). Acceptance and Commitment Therapy: Model, processes and outcomes. Behaviour Research and Therapy, 44(1), 1–25.",
        "Hofmann, S. G., Asnaani, A., Vonk, I. J. J., Sawyer, A. T., & Fang, A. (2012). The efficacy of cognitive behavioral therapy: A review of meta-analyses. Cognitive Therapy and Research, 36(5), 427–440."
      ]
    }
  });

  /* =====================================================================
   * 2. PSICANÁLISE
   * ===================================================================== */
  registerArea({
    id: "psicanalise",
    tagline: "O Eu não é senhor em sua própria casa.",
    summary: "A Psicanálise, fundada por Sigmund Freud na Viena da virada do século XIX para o XX, é simultaneamente um método de investigação dos processos psíquicos inconscientes, uma prática clínica baseada na escuta da palavra e uma teoria metapsicológica do sujeito. Ela demonstra que grande parte de nossos desejos, conflitos, escolhas amorosas e sintomas escapa ao controle consciente, manifestando-se por meio de sonhos, atos falhos, chistes, repetições e formações sintomáticas. No consultório, o analisando é convidado à associação livre enquanto a relação transferencial atualiza modos inconscientes de vínculo que podem ser elaborados. Após Freud, o campo diversificou-se em escolas rigorosas — como as de Melanie Klein, Donald Winnicott, Wilfred Bion e Jacques Lacan — que ampliaram a clínica para crianças, psicoses e impasses contemporâneos.",

    epistemology: {
      origin: "A Psicanálise nasceu na Viena imperial das décadas de 1880 e 1890, a partir da ruptura epistemológica operada pelo neurologista Sigmund Freud diante dos limites da medicina anátomo-clínica de sua época. Ao estudar casos de histeria com Jean-Martin Charcot na Salpêtrière (Paris, 1885–1886) e acompanhar o tratamento de Anna O. conduzido por Josef Breuer — publicado em 'Estudos sobre a Histeria' (1895) —, Freud constatou que paralisias e dores sem lesão neurológica obedeciam a uma anatomia imaginária e cediam quando lembranças afetivamente carregadas encontravam expressão verbal. Abandonando gradualmente a hipnose e a sugestão por perceber que encobriam a resistência, Freud instituiu a associação livre e publicou em 1900 a obra inaugural 'A Interpretação dos Sonhos', estabelecendo o inconsciente dinâmico como objeto rigoroso de estudo. Em 'Três Ensaios sobre a Teoria da Sexualidade' (1905), rompeu com o reducionismo biológico ao demonstrar a sexualidade infantil perverso-polimorfa e o conceito de pulsão situado na fronteira entre o somático e o psíquico. Essa virada promoveu o que o próprio Freud chamou de terceira ferida narcísica da humanidade: após Copérnico e Darwin, a consciência deixava de ser o centro soberano do sujeito.",
      historicalContext: "A partir do início do século XX, o movimento psicanalítico expandiu-se internacionalmente e atravessou profundas elaborações teóricas tanto no próprio percurso freudiano quanto nas escolas pós-freudianas. O próprio Freud reformulou sua metapsicologia em 1920 com 'Além do Princípio do Prazer' (introduzindo a pulsão de morte e a compulsão à repetição) e em 1923 com 'O Eu e o Id' (propondo a segunda tópica: Id, Ego e Superego). Entre as décadas de 1920 e 1950, a escola inglesa das Relações Objetais e da Psicologia do Ego protagonizou as célebres Controvérsias de Londres entre Anna Freud e Melanie Klein; Klein (1946) aprofundou a clínica infantil e as fantasias precoces das posições esquizoparanoide e depressiva, enquanto Donald Winnicott (1953, 1971) e o Grupo Independente enfatizaram o papel constituinte do ambiente, do holding e do brincar, e Wilfred Bion (1962) investigou a função alfa, a rêverie e o pensamento nas psicoses. Na França, a partir dos anos 1950, Jacques Lacan promoveu um 'retorno a Freud' em diálogo com a linguística estrutural de Saussure, a antropologia de Lévi-Strauss e a filosofia, formulando que 'o inconsciente é estruturado como uma linguagem' e propondo os registros Real, Simbólico e Imaginário. Contemporaneamente, a psicanálise dialoga com a psicopatologia do contemporâneo (casos-limite, adicções, depressões narcísicas), a saúde pública, a filosofia política e pesquisas empíricas de efetividade psicodinâmica.",
      objectAndPurpose: "O objeto de estudo da Psicanálise é o inconsciente dinâmico e os processos de constituição do sujeito do desejo, investigados em três perspectivas metapsicológicas articuladas por Freud: tópica (sistemas ou instâncias psíquicas), dinâmica (conflito entre forças pulsionais e defesas) e econômica (circulação e investimento da energia psíquica ou libido). Sua concepção de ser humano é a de um ser constitucionalmente dividido, marcado pela linguagem, pela falta, pelo desamparo originário e pela história singular de seus vínculos infantis — jamais redutível a uma máquina adaptativa perfeita. Na perspectiva psicanalítica, saúde não significa ausência total de conflito ou adequação passiva às normas sociais, mas ampliação da capacidade de amar, trabalhar, simbolizar e sustentar o próprio desejo com menor aprisionamento em repetições mortíferas. O sintoma não é um mero defeito a ser extirpado, mas uma formação de compromisso que carrega simultaneamente uma defesa e uma satisfação pulsional cifrada. A finalidade clínica da análise é oferecer um espaço de fala e transferência no qual o sujeito possa escutar a si mesmo, elaborar conflitos recalcados e encontrar novas saídas singulares para o seu sofrimento."
    },

    authors: [
      {
        name: "Sigmund Freud",
        period: "1856–1939",
        landmarkWorks: "A Interpretação dos Sonhos (1900); Três Ensaios sobre a Teoria da Sexualidade (1905); O Eu e o Id (1923)",
        contribution: "Fundador da Psicanálise, descobriu o inconsciente dinâmico, o recalque, a transferência e a sexualidade infantil como pilares da constituição subjetiva. Formulou a primeira tópica (Inconsciente, Pré-Consciente e Consciente), a segunda tópica (Id, Ego e Superego), a teoria das pulsões de vida e de morte e a centralidade estruturante do Complexo de Édipo. Criou o dispositivo clínico baseado na associação livre e na atenção flutuante, revolucionando a compreensão da psicopatologia e da cultura."
      },
      {
        name: "Melanie Klein",
        period: "1882–1960",
        landmarkWorks: "A Psicanálise de Crianças (1932); Notas sobre Alguns Mecanismos Esquizoides (1946); Inveja e Gratidão (1957)",
        contribution: "Pioneira da análise infantil por meio da técnica do brincar como equivalente da associação livre e principal fundadora da Teoria das Relações Objetais. Descreveu um psiquismo precoce povoado por objetos internos parciais e totais, formulando as posições esquizoparanoide (marcada por cisão, idealização e identificação projetiva) e depressiva (marcada por integração ambivalente, culpa e impulso de reparação). Suas descobertas permitiram estender a compreensão psicanalítica a estados psicóticos e fronteiriços."
      },
      {
        name: "Donald Woods Winnicott",
        period: "1896–1971",
        landmarkWorks: "Da Pediatria à Psicanálise (1958); O Ambiente e os Processos de Maturação (1965); O Brincar e a Realidade (1971)",
        contribution: "Pediatra e psicanalista britânico que enfatizou a interdependência radical entre o bebê e o ambiente cuidador ('não existe essa coisa chamada bebê' sem quem o sustente). Cunhou conceitos clínicos fundamentais como mãe suficientemente boa, holding, handling, objeto transicional, espaço potencial e a diferenciação entre Verdadeiro Self e Falso Self. Transformou o manejo clínico de pacientes regredidos e casos-limite ao destacar o brincar e a confiabilidade do setting como condições para a criatividade e o sentimento de existir."
      },
      {
        name: "Jacques Lacan",
        period: "1901–1981",
        landmarkWorks: "Escritos (1966); O Seminário, Livro 11: Os Quatro Conceitos Fundamentais da Psicanálise (1964/1973)",
        contribution: "Psiquiatra e psicanalista francês que empreendeu um retorno rigoroso aos textos de Freud a partir da linguística estrutural, da topologia e da antropologia. Formulou a tríade Real, Simbólico e Imaginário (RSI), o Estádio do Espelho na constituição do Eu, a distinção entre o pequeno outro e o Grande Outro e a releitura estrutural do Édipo como Metáfora Paterna (Nome-do-Pai). Redefiniu a ética da psicanálise em torno do desejo, do objeto a e do corte da sessão como ato interpretativo."
      },
      {
        name: "Wilfred Ruprecht Bion",
        period: "1897–1979",
        landmarkWorks: "Experiências com Grupos (1961); Aprendendo com a Experiência (1962); Elementos de Psicanálise (1963)",
        contribution: "Analista britânico pós-kleiniano que investigou os processos grupais e a origem do aparelho de pensar os pensamentos. Desenvolveu o modelo continente-contido, descrevendo como a capacidade materna de rêverie acolhe e transforma elementos sensoriais brutos e intoleráveis (elementos beta) em elementos simbolizáveis (elementos alfa) por meio da função alfa. Sua recomendação clínica de escutar 'sem memória e sem desejo' aprofundou a presença analítica diante de pacientes psicóticos e de estados mentais primitivos."
      }
    ],

    deepConcepts: [
      {
        term: "Inconsciente Dinâmico e as Duas Tópicas (Freud)",
        shortPlain: "Para Freud, o inconsciente não é apenas o que esquecemos, mas um sistema ativo de desejos e representações recalcadas que segue leis próprias. Na 2ª Tópica, o psiquismo é visto no conflito entre Id, Ego e Superego.",
        deepAnalysis: "Em 'A Interpretação dos Sonhos' (1900) e no artigo metapsicológico 'O Inconsciente' (1915), Freud formulou a primeira tópica dividindo o aparelho psíquico em Inconsciente (Ics), Pré-Consciente (Pcs) e Consciente (Cs). O inconsciente freudiano é dinâmico porque seu conteúdo foi ativamente barrado da consciência pelo recalque e pressiona continuamente para retornar em formações substitutivas (sonhos, lapsos, sintomas), regido pelo processo primário — deslocamento, condensação, atemporalidade e ausência de contradição. Ao constatar que as próprias resistências e o sentimento inconsciente de culpa também operam fora da consciência, Freud introduziu a segunda tópica em 'O Eu e o Id' (1923), sem abandonar a primeira: o Id constitui o polo pulsional regido pelo princípio do prazer; o Ego (Eu) atua como instância mediadora que busca conciliar o princípio de realidade, as exigências pulsionais do Id e os imperativos morais; e o Superego concentra a consciência moral crítica e o Ideal do Eu. O conflito estrutural entre essas três instâncias explica por que o sujeito frequentemente sofre com contradições que a pura razão não resolve.",
        clinicalOrPracticalIllustration: "Um profissional que se considera totalmente tranquilo antes de uma promoção comete um ato falho dizendo 'espero que eu fracasse' em vez de 'espero que dê tudo certo', revelando um conflito inconsciente entre o desejo de ascensão e a culpa punitiva do Superego."
      },
      {
        term: "Complexo de Édipo e Castração (Freud)",
        shortPlain: "Trama inconsciente central da infância em que a criança passa da relação dual com o cuidador para a triangulação, lidando com desejos amorosos, rivalidade e limites. Sua resolução pela angústia de castração estrutura o Superego e insere o sujeito na lei simbólica.",
        deepAnalysis: "Considerado por Freud o núcleo das neuroses e eixo estruturante da subjetividade — antecipado em 'A Interpretação dos Sonhos' (1900) e articulado com precisão em 'O Eu e o Id' (1923) e 'A Dissolução do Complexo de Édipo' (1924) —, o Complexo de Édipo marca a passagem da criança de uma relação dual fusionada para a triangulação simbólica na fase fálica (aproximadamente entre 3 e 5 anos). Nessa trama, a criança dirige investimentos libidinais amorosos intensos à figura cuidadora primordial e vivencia ambivalência de admiração e rivalidade em relação ao terceiro que interdita a posse exclusiva (em sua forma completa, o Édipo combina vertentes positiva e negativa, com afetos amorosos e hostis dirigidos a ambos os polos parentais). O ponto de virada ocorre pela incidência do Complexo de Castração: a percepção da diferença sexual e da interdição simbólica (a proibição do incesto) desperta a angústia de castração, levando a criança a renunciar ao objeto incestuoso primário para preservar sua integridade narcísica. Em 1924, Freud demonstra que o Édipo não é apenas recalcado, mas se dissolve e dá lugar à identificação com as figuras parentais e à internalização da lei: nasce assim o Superego como 'herdeiro do Complexo de Édipo', orientando tanto proibições quanto o Ideal do Eu e abrindo caminho para escolhas amorosas exogâmicas futuras. Na releitura estrutural de Jacques Lacan ('Escritos', 1966), o Édipo deixa de depender de figuras biológicas literais e opera como a Metáfora Paterna: a inscrição do significante Nome-do-Pai substitui o desejo enigmático da mãe, barra o gozo absoluto e funda o sujeito no campo simbólico da linguagem e da falta.",
        clinicalOrPracticalIllustration: "Na clínica de adultos, impasses edípicos aparecem quando alguém repete sistematicamente triângulos amorosos impossíveis, sente culpa paralisante ao superar simbolicamente o sucesso profissional dos pais ou se submete a um Superego tirânico que nunca considera suas conquistas suficientes."
      },
      {
        term: "Pulsão, Recalque e Mecanismos de Defesa",
        shortPlain: "A pulsão é uma força constante situada entre o corpo e o psiquismo que busca satisfação por objetos variados e históricos. Para lidar com desejos conflitantes, o Eu emprega o recalque e outras defesas inconscientes.",
        deepAnalysis: "Em 'Três Ensaios sobre a Teoria da Sexualidade' (1905) e 'As Pulsões e seus Destinos' (1915), Freud distinguiu radicalmente a pulsão (Trieb) do instinto animal fixo: enquanto o instinto possui objeto e roteiro hereditários rígidos, a pulsão é uma pressão constante composta por fonte corporal, força (impulso), meta (satisfação) e um objeto eminentemente variável e contingente. Em 'Além do Princípio do Prazer' (1920), Freud revisou o dualismo pulsional propondo a tensão permanente entre Eros (pulsão de vida, que liga, conserva e cria laços) e Tânatos (pulsão de morte, que tende à descarga absoluta, desligamento e compulsão à repetição). Quando uma representação ligada a um desejo pulsional se mostra incompatível com as exigências do Eu e do Superego, opera o recalque (Verdrängung), afastando a ideia da consciência enquanto o afeto pode se deslocar para o corpo (conversão histérica), para um objeto externo (fobia) ou para ideias intrusivas (neurose obsessiva). Além do recalque, Anna Freud ('O Ego e os Mecanismos de Defesa', 1936) e Melanie Klein detalharam defesas como projeção, negação, formação reativa, racionalização, cisão, identificação projetiva e sublimação.",
        clinicalOrPracticalIllustration: "Uma pessoa que nutre raiva intensa de um irmão, mas julga esse sentimento moralmente inaceitável, recalca a hostilidade e desenvolve preocupação excessiva e sufocante com a segurança dele (formação reativa), ou canaliza sua agressividade para a criação artística e o debate intelectual (sublimação)."
      },
      {
        term: "Transferência, Resistência e Elaboração",
        shortPlain: "Na análise, o paciente inconscientemente transfere para o analista afetos, expectativas e conflitos vividos em vínculos primordiais. Em vez de ser um obstáculo, a transferência é o próprio motor do tratamento.",
        deepAnalysis: "Inicialmente percebida por Freud como um empecilho técnico no caso Dora (1905), a transferência foi rapidamente reconhecida nos artigos sobre técnica — como 'A Dinâmica da Transferência' (1912) e 'Recordar, Repetir e Elaborar' (1914) — como o campo decisivo da cura analítica. Na transferência, o analisando atualiza em ato, na relação viva com o analista, protótipos inconscientes de amor, hostilidade, demanda de aprovação ou desconfiança originados nas relações infantis. Paradoxalmente, ela atua ao mesmo tempo como a mais poderosa resistência (quando o paciente repete em vez de recordar e falar) e como a ferramenta terapêutica mais fecunda, pois torna o conflito inconsciente presente e manejável no aqui-e-agora do setting. O analista sustenta a abstinência — sem responder do lugar de amigo, juiz ou objeto amoroso real — e monitora sua própria contratransferência (suas reações afetivas ao paciente, valorizadas especialmente a partir de Paula Heimann e da escola inglesa) para interpretar o que se repete. A mudança duradoura não advém de uma revelação intelectual súbita, mas da elaboração (Durcharbeiten): o trabalho paciente de atravessar repetições até que novas posições subjetivas se tornem possíveis.",
        clinicalOrPracticalIllustration: "Um analisando passa semanas irritado acusando o analista de indiferença toda vez que a sessão termina no horário. Em vez de se defender ou prolongar a sessão, o analista escuta essa cena e ajuda o paciente a perceber como revive ali a sensação infantil de só ser notado quando protestava com raiva."
      },
      {
        term: "Relações Objetais, Posições (Klein) e Holding/Objeto Transicional (Winnicott)",
        shortPlain: "A escola britânica mostrou como a mente se constrói desde os primeiros meses nos vínculos precoces. Klein descreveu a passagem da cisão à integração ambivalente; Winnicott destacou o cuidado suficientemente bom e o espaço do brincar.",
        deepAnalysis: "Expandindo a clínica para bebês, crianças e pacientes com sofrimentos narcísicos graves, Melanie Klein e Donald Winnicott revolucionaram a psicanálise do século XX a partir de perspectivas complementares. Em 'Notas sobre Alguns Mecanismos Esquizoides' (1946), Klein propôs que o psiquismo oscila ao longo da vida entre duas posições: na posição esquizoparanoide, predominam ansiedades persecutórias e cisão radical entre objeto totalmente bom e totalmente mau, acompanhadas de identificação projetiva; na posição depressiva, o sujeito reconhece que o objeto amado e o odiado são a mesma pessoa inteira, experimentando tristeza, culpa e desejo criativo de reparação. Winnicott, em 'Transitional Objects and Transitional Phenomena' (1953) e 'O Brincar e a Realidade' (1971), enfatizou o papel decisivo do ambiente real: a 'mãe suficientemente boa' oferece holding (sustentação física e psíquica) e adapta-se às necessidades iniciais do bebê, desiludindo-o gradualmente. Entre a realidade interna e o mundo externo forma-se a área transicional — inaugurada pelo paninho ou ursinho (objeto transicional) — onde nascem o brincar, o símbolo e a cultura; quando o ambiente falha cronicamente e impõe submissão precoce, o bebê organiza um Falso Self defensivo para proteger seu Verdadeiro Self espontâneo.",
        clinicalOrPracticalIllustration: "Um paciente que sempre se moldou perfeitamente às expectativas familiares relata sentir um vazio crônico e a impressão de 'interpretar um personagem' (Falso Self). A confiabilidade constante do analista (holding) permite que ele comece a experimentar espontaneidade, raiva e desejo próprio sem temer colapso."
      },
      {
        term: "Real, Simbólico, Imaginário e Estádio do Espelho (Lacan)",
        shortPlain: "Jacques Lacan organizou a experiência humana em três registros entrelaçados: o Imaginário (imagens e identificação do Eu), o Simbólico (linguagem, leis e cultura) e o Real (o que escapa à simbolização e irrompe no trauma).",
        deepAnalysis: "Ao reler Freud com os instrumentos da linguística estrutural e da antropologia em seus 'Escritos' (1966) e nos Seminários, Jacques Lacan formulou a topologia dos três registros — Imaginário, Simbólico e Real (RSI) — que se enlaçam como um nó borromeano na estruturação subjetiva. No ensaio sobre o Estádio do Espelho (1949), Lacan demonstrou que o Eu (moi) não é uma unidade natural inata, mas uma construção imaginária: o bebê, ainda motoramente fragmentado, antecipa uma imagem unificada de seu corpo no espelho, autenticado pelo olhar e pela palavra do Outro, o que marca o Eu com uma alienação fundante e com rivalidades especulares. O Simbólico refere-se à ordem da linguagem, dos significantes e das leis culturais — o campo do Grande Outro — que preexiste ao sujeito e no qual o inconsciente se articula por metáfora (condensação) e metonímia (deslocamento). Já o Real designa aquilo que resiste radicalmente à simbolização e à imagem, o impossível de dizer por inteiro que se faz sentir na angústia, no trauma, no gozo excessivo e nos encontros inesperados da vida. Essa arquitetura permitiu a Lacan diferenciar clinicamente as estruturas neurótica (recalque), psicótica (foraclusão do Nome-do-Pai) e perversa (desmentido).",
        clinicalOrPracticalIllustration: "Um sujeito preso ao registro Imaginário compara-se obsessivamente a colegas em redes sociais, oscilando entre grandiosidade e colapso. Ao falar em análise, desloca-se para o Simbólico e escuta que busca responder a um significante familiar antigo ('você precisa ser o orgulho da casa') que nunca escolheu de fato."
      }
    ],

    methodology: {
      settingAndStance: "O setting psicanalítico é estruturado para favorecer o relaxamento da censura consciente e a emergência das formações do inconsciente, podendo utilizar o divã (na análise clássica) ou o atendimento face a face (frequentemente em psicoterapias psicanalíticas, entrevistas preliminares ou casos específicos). Do lado do analisando vigora a regra fundamental da associação livre: falar tudo o que vier à mente sem selecionar por importância, lógica ou pudor. Do lado do analista vigora a atenção uniformemente flutuante, a neutralidade ética (não impor ideais morais próprios) e a abstinência, escutando nas entrelinhas os equívocos, repetições, afetos e silêncios. O manejo da transferência e o respeito rigoroso ao enquadre (horários, honorários, sigilo) garantem a segurança necessária para o trabalho de simbolização.",
      coreTechniques: [
        {
          name: "Associação Livre e Atenção Flutuante",
          howItWorks: "Regra fundamental que convida o paciente a suspender o controle lógico habitual para que cadeias associativas inconscientes emerjam em sua fala. Em contrapartida, o analista evita fixar-se em hipóteses prévias rígidas, mantendo escuta aberta aos significantes, lapsos e tonalidades afetivas."
        },
        {
          name: "Interpretação, Pontuação e Construção",
          howItWorks: "Intervenções verbais cirúrgicas com as quais o analista assinala sentidos latentes, repetições ou contradições na fala do sujeito — na clínica lacaniana, frequentemente por meio da pontuação ou do corte da sessão. Em vez de explicar teoricamente ao paciente, a boa interpretação abre novos deslizamentos associativos e produz efeitos de verdade singular."
        },
        {
          name: "Manejo da Transferência e da Contratransferência",
          howItWorks: "O analista observa de que lugar simbólico está sendo convocado pelo paciente (como figura punitiva, salvadora, sedutora ou ausente) e usa essa atualização viva como material clínico. Nas escolas pós-freudianas (Klein, Bion, Winnicott), a análise cuidadosa da contratransferência serve ainda como bússola para captar comunicações emocionais pré-verbais."
        },
        {
          name: "Escuta dos Sonhos, Atos Falhos e do Brincar",
          howItWorks: "Sonhos são trabalhados a partir das associações do próprio sonhador sobre seus fragmentos (conteúdo manifesto), e não por dicionários simbólicos fixos, revelando desejos e conflitos latentes. Na clínica com crianças (Klein e Winnicott), o brincar, o desenho e o jogo do rabisco operam como via privilegiada de expressão e elaboração inconsciente."
        }
      ],
      ethicalBoundaries: "A ética da psicanálise repousa sobre a responsabilidade do analista por sua formação contínua, sustentada no tripé clássico proposto por Freud: análise pessoal aprofundada, estudo teórico rigoroso e supervisão clínica permanente. A neutralidade analítica nunca equivale a frieza ou omissão diante de risco grave de suicídio, violência ou vulneração de direitos, situações que exigem manejo cuidadoso de proteção e trabalho em rede sem violar desnecessariamente o sigilo. É eticamente inadmissível usar o poder transferencial para doutrinação moral, exploração financeira, envolvimento afetivo-sexual ou imposição de interpretações selvagens desconectadas do tempo subjetivo do analisando."
    },

    branches: [
      { name: "Psicanálise Freudiana (1ª e 2ª Tópica)", desc: "Inconsciente dinâmico, sonhos, atos falhos, sexualidade infantil, pulsões e Complexo de Édipo.", levelId: "psi-teoria-freud" },
      { name: "Psicanálise Lacaniana (Jacques Lacan)", desc: "Real, Simbólico e Imaginário, Estádio do Espelho, Grande Outro, significante e Metáfora Paterna.", levelId: "psi-teoria-lacan" },
      { name: "Donald Winnicott — Ambiente & Brincar", desc: "Mãe suficientemente boa, holding, objeto transicional, espaço potencial e Verdadeiro/Falso Self.", levelId: "psi-teoria-winnicott-klein" },
      { name: "Melanie Klein & Wilfred Bion", desc: "Relações objetais, posições esquizoparanoide e depressiva, identificação projetiva, função alfa e rêverie.", levelId: "psi-teoria-klein" },
      { name: "Mecanismos de Defesa & Transferência", desc: "Recalque, projeção, sublimação, manejo transferencial, resistência e elaboração clínica.", levelId: "psi-teoria-posfreud" }
    ],

    everydayExample: {
      title: "Na prática: O padrão repetitivo nos relacionamentos amorosos",
      scenario: "Carlos, 32 anos, procura análise frustrado porque, em seus últimos três relacionamentos, apaixonou-se intensamente por parceiras emocionalmente indisponíveis e entrou em crise toda vez que alguém demonstrava afeto estável e recíproco.",
      breakdown: [
        "1. Compulsão à repetição: Em vez de atribuir o padrão a 'azar', a escuta psicanalítica investiga por que o sujeito retorna inconscientemente à mesma cena dolorosa que busca dominar ou reparar.",
        "2. Associações e história edípica: Ao associar livremente sobre sua infância, Carlos recorda a busca constante pela atenção de uma figura cuidadora imprevisível e o temor inconsciente de que a intimidade estável implique aprisionamento ou perda de autonomia.",
        "3. Atualização na transferência: Durante meses, Carlos falta a sessões justamente quando sente que o analista o compreendeu profundamente, reproduzindo no setting o mesmo afastamento diante da proximidade.",
        "4. Elaboração subjetiva: Ao nomear esse circuito na transferência e elaborar o luto pelas demandas infantis não correspondidas, Carlos reduz o império da repetição e abre espaço para escolhas afetivas mais livres."
      ]
    },

    clinicalView: {
      title: "Compreensão Clínica do Sofrimento Psíquico",
      items: [
        {
          label: "Neuroses: Histeria, Obsessiva e Fobia",
          text: "Na clínica estrutural freudiana, os sintomas neuróticos são formações de compromisso resultantes do retorno do recalcado. Na histeria, o conflito converte-se no corpo ou na insatisfação do desejo; na neurose obsessiva, defesas como isolamento do afeto e anulação retroativa produzem dúvida torturante e rituais contra impulsos ambivalentes; na fobia (como no caso do Pequeno Hans), a angústia desloca-se para um objeto externo evitável. O tratamento visa simbolizar o conflito subjacente em vez de apenas silenciar o sintoma."
        },
        {
          label: "Luto, Melancolia e Feridas Narcísicas",
          text: "No clássico ensaio 'Luto e Melancolia' (Freud, 1917), o luto é descrito como trabalho psíquico doloroso mas gradual de desligamento de um objeto perdido, enquanto na melancolia a perda permanece em parte inconsciente e 'a sombra do objeto cai sobre o Eu'. As recriminações ambivalentes originalmente dirigidas ao objeto amado-odiado voltam-se cruelmente contra o próprio sujeito sob a ferocidade do Superego. A escuta permite diferenciar a dor elaborativa do luto do empobrecimento narcísico melancólico."
        },
        {
          label: "Psicoses e Casos-Limite (Borderline)",
          text: "As escolas pós-freudianas ampliaram profundamente o cuidado a sujeitos cuja organização não se estrutura pelo recalque neurótico clássico. Lacan analisa a psicose pela foraclusão do Nome-do-Pai, valorizando o delírio como tentativa de estabilização e amarração simbólica; Klein e Bion exploram ansiedades psicóticas primitivas e a necessidade de continência (rêverie); Winnicott focaliza falhas ambientais precoces que exigem manejo de holding e sustentação da continuidade de ser."
        }
      ]
    },

    myths: [
      {
        myth: "A Psicanálise resume tudo a sexo literal e culpa os pais por todos os problemas.",
        reality: "A sexualidade em Freud (psicossexualidade) é um conceito amplo ligado ao prazer, ao afeto, ao corpo pulsional e aos vínculos, não reduzido ao ato genital. Além disso, a psicanálise não busca 'culpar' os pais, mas investigar como o sujeito interpretou e fantasiou suas experiências infantis para que hoje possa responsabilizar-se pelo próprio desejo."
      },
      {
        myth: "A Psicanálise não tem nenhuma evidência científica de eficácia clínica.",
        reality: "Embora sua epistemologia seja hermenêutica e singular — diferente do modelo biomédico padrão —, revisões sistemáticas e metanálises robustas em periódicos de alto impacto (como Shedler, 2010, na American Psychologist) demonstram tamanhos de efeito significativos e duradouros da psicoterapia psicodinâmica, inclusive com ganhos que continuam crescendo após o término do tratamento."
      },
      {
        myth: "O psicanalista fica completamente mudo atrás do divã durante anos sem dizer nada.",
        reality: "O silêncio em psicanálise é um recurso técnico pontual para dar espaço à escuta do próprio sujeito, nunca uma regra de mudez ou frieza. Analistas intervêm por meio de pontuações, perguntas, interpretações, construções e manejo transferencial ativo, variando conforme a escola e a estrutura clínica do paciente."
      }
    ],

    critiquesAndDebates: "Ao longo de mais de um século, a Psicanálise suscitou debates filosóficos, científicos e políticos intensos. Epistemólogos como Karl Popper questionaram a falseabilidade empírica de certas proposições metapsicológicas clássicas, enquanto Adolf Grünbaum debateu a validade das inferências clínicas obtidas no consultório; em resposta, pesquisadores contemporâneos (como Jonathan Shedler, Peter Fonagy e a neuropsicanálise de Mark Solms) desenvolveram estudos controlados, pesquisas de processo-resultado e diálogos com a neurociência afetiva. Teóricas feministas e estudos de gênero (como Judith Butler, Gayle Rubin e psicanalistas contemporâneas) criticaram formulações falocêntricas e normativas do Édipo clássico na obra freudiana e lacaniana, impulsionando releituras críticas sobre gênero, parentalidades plurais e raça. Também são discutidos o tempo prolongado, o custo histórico da análise privada e a necessidade de democratização da escuta no SUS, nos CAPS e em clínicas públicas — movimento hoje muito vigoroso na psicanálise latino-americana e brasileira.",

    studyQuestions: [
      "Como Freud explica a articulação entre triangulação edípica, angústia de castração e formação do Superego em 'A Dissolução do Complexo de Édipo' (1924), e como Lacan relê esse processo na Metáfora Paterna?",
      "Qual a diferença clínica entre tratar um sintoma como erro a ser eliminado e escutá-lo, na perspectiva psicanalítica, como formação de compromisso ligada ao inconsciente?",
      "De que maneiras Klein, Winnicott e Bion ampliam a compreensão freudiana sobre os primeiros vínculos e o manejo clínico de pacientes regredidos ou psicóticos?"
    ],

    references: {
      books: [
        "Freud, S. (1900/2019). A interpretação dos sonhos (Obras Completas, Vol. 4). Companhia das Letras.",
        "Freud, S. (1905/2016). Três ensaios sobre a teoria da sexualidade (Obras Completas, Vol. 6). Companhia das Letras.",
        "Freud, S. (1923/2011). O Eu e o Id, 'Autobiografia' e outros textos (Obras Completas, Vol. 16). Companhia das Letras.",
        "Lacan, J. (1966/1998). Escritos. Zahar.",
        "Winnicott, D. W. (1971/1975). O brincar e a realidade. Imago."
      ],
      articles: [
        "Klein, M. (1946). Notes on some schizoid mechanisms. The International Journal of Psycho-Analysis, 27(3–4), 99–110.",
        "Winnicott, D. W. (1953). Transitional objects and transitional phenomena: A study of the first not-me possession. The International Journal of Psycho-Analysis, 34(2), 89–97.",
        "Bion, W. R. (1962). The psycho-analytic study of thinking. The International Journal of Psycho-Analysis, 43(4–5), 306–310.",
        "Shedler, J. (2010). The efficacy of psychodynamic psychotherapy. American Psychologist, 65(2), 98–109."
      ]
    }
  });

  /* =====================================================================
   * 3. PSICOLOGIA SISTÊMICA, FAMÍLIA & CASAIS
   * ===================================================================== */
  registerArea({
    id: "sistemica",
    tagline: "O todo é mais do que a soma das partes: ninguém sofre isoladamente de suas relações.",
    summary: "A Psicologia Sistêmica desloca o olhar clínico do indivíduo isolado para a rede de relações, comunicações, fronteiras e histórias geracionais em que o sofrimento ganha sentido. Inspirada na Teoria Geral dos Sistemas e na Cibernética, compreende que comportamentos e sintomas fazem parte de ciclos interacionais circulares, nos quais todos os membros se influenciam mutuamente sem um único 'culpado' linear. Embora historicamente associada à terapia familiar e de casais, sua lente é igualmente aplicada ao atendimento individual, institucional e comunitário. Do modelo estrutural de Salvador Minuchin e da abordagem intergeracional de Murray Bowen às terapias narrativa, focada na solução e focada nas emoções (EFT), a sistêmica mobiliza recursos relacionais para transformar padrões rígidos.",

    epistemology: {
      origin: "A Psicologia Sistêmica e a Terapia Familiar emergiram nos Estados Unidos e na Europa entre as décadas de 1940 e 1950 a partir de uma convergência interdisciplinar inédita entre a Teoria Geral dos Sistemas do biólogo Ludwig von Bertalanffy (1950/1968), a Cibernética do matemático Norbert Wiener (1948) e a Teoria da Comunicação Humana. O marco fundador ocorreu em Palo Alto, Califórnia, quando o antropólogo Gregory Bateson reuniu pesquisadores como Don Jackson, Jay Haley e John Weakland no Projeto Bateson, publicando em 1956 o artigo seminal 'Toward a Theory of Schizophrenia' (que propôs o conceito de duplo vínculo) e fundando o Mental Research Institute (MRI). Na mesma década, clínicos provenientes da psiquiatria e do serviço social — como Nathan Ackerman, Murray Bowen, Virginia Satir, Carl Whitaker e Salvador Minuchin — perceberam que pacientes internados melhoravam no hospital mas recaíam ao voltar para casa, pois o sintoma cumpria uma função na homeostase do sistema familiar. Em 1967, Paul Watzlawick, Janet Bavelas e Don Jackson consolidaram a base comunicacional da área em 'Pragmatics of Human Communication'. Essa ruptura desafiou o paradigma intrapsíquico individualista e inaugurou o pensamento relacional e circular na psicoterapia.",
      historicalContext: "A evolução intelectual do pensamento sistêmico é classicamente organizada na passagem da Cibernética de Primeira Ordem para a Cibernética de Segunda Ordem e as abordagens pós-modernas. Na primeira fase (anos 1950–1970), o terapeuta era visto como observador relativamente externo capaz de diagnosticar e reestruturar disfunções familiares por meio de diretivas: destacaram-se a Terapia Estrutural de Salvador Minuchin (1974), a Terapia Estratégica de Jay Haley e do MRI, a Terapia Familiar Intergeracional de Murray Bowen (1978), a Escola Experiencial de Virginia Satir e a primeira fase da Escola de Milão (Mara Selvini Palazzoli, Boscolo, Cecchin e Prata, 1980). A partir dos anos 1980, sob influência da biologia do conhecer de Humberto Maturana e Francisco Varela, da cibernética de Heinz von Foerster e do construcionismo social (Kenneth Gergen), consolidou-se a Cibernética de Segunda Ordem (Lynn Hoffman, 1985): o terapeuta passou a reconhecer-se como parte integrante do sistema observante, abandonando a ilusão de neutralidade absoluta e controle unilateral. Dessa virada dialógica e linguística floresceram a Terapia Narrativa de Michael White e David Epston (1990), a Terapia Focada na Solução de Steve de Shazer e Insoo Kim Berg, a Terapia Colaborativa de Harlene Anderson e Harold Goolishian e a Terapia Focada nas Emoções (EFT) para casais de Sue Johnson, integrando teoria do apego e processos sistêmicos.",
      objectAndPurpose: "O objeto de estudo da Psicologia Sistêmica não é uma mente encapsulada, mas os padrões de interação, comunicação, significado, estrutura hierárquica e lealdades transgeracionais que organizam sistemas humanos (indivíduos em relação, casais, famílias, equipes e redes). O ser humano é concebido como um ser radicalmente relacional e contextual, cuja identidade e sofrimento se co-constroem continuamente na linguagem e nos vínculos significativos ao longo do ciclo de vida familiar. A saúde sistêmica corresponde à capacidade de um sistema equilibrar estabilidade (homeostase) e transformação adaptativa (morfogênese) frente às transições evolutivas e crises inesperadas, preservando fronteiras claras e pertencimento sem anular a individuação. O sintoma — frequentemente portado por um 'paciente identificado' — é lido como expressão comunicacional de um impasse relacional ou tentativa disfuncional de proteger o equilíbrio do grupo. A finalidade clínica é ampliar a percepção da circularidade, desconstruir narrativas saturadas pelo problema, renegociar fronteiras e ativar recursos autônomos de cuidado e mudança no sistema."
    },

    authors: [
      {
        name: "Gregory Bateson",
        period: "1904–1980",
        landmarkWorks: "Steps to an Ecology of Mind (1972); Mind and Nature (1979)",
        contribution: "Antropólogo, epistemólogo e ciberneticista britânico cuja mente interdisciplinar fundou as bases teóricas da terapia sistêmica em Palo Alto. Liderou a pesquisa que descreveu os padrões comunicacionais paradoxais (duplo vínculo) e formulou o conceito de 'ecologia da mente', mostrando que processos mentais não se restringem ao crânio, mas circulam nos circuitos de retroalimentação entre pessoas e ambiente. Sua distinção entre escalada simétrica e complementaridade moldou toda a clínica de casais e famílias."
      },
      {
        name: "Salvador Minuchin",
        period: "1921–2017",
        landmarkWorks: "Families and Family Therapy (1974); Family Therapy Techniques (1981)",
        contribution: "Psiquiatra argentino radicado nos Estados Unidos e criador da Terapia Familiar Estrutural, um dos modelos clínicos mais influentes do mundo. Descreveu a família como um sistema organizado em subsistemas (conjugal, parental, fraternal) regulados por fronteiras claras, difusas (emaranhamento) ou rígidas (desligamento) e por hierarquias funcionais. Desenvolveu intervenções vivenciais e ativas como a associação (joining), a encenação (enactment) e o desequilíbrio estrutural para reorganizar coalizões e aliviar o paciente identificado."
      },
      {
        name: "Murray Bowen",
        period: "1913–1990",
        landmarkWorks: "Family Therapy in Clinical Practice (1978)",
        contribution: "Psiquiatra norte-americano fundador da Teoria dos Sistemas Familiares Intergeracionais, que compreende a família como uma unidade emocional transmitida através de múltiplas gerações. Formulou oito conceitos interligados, entre eles a Diferenciação do Self (capacidade de equilibrar proximidade afetiva e autonomia emocional), os Triângulos emocionais como unidade relacional básica sob ansiedade, o Processo de Projeção Familiar e o Corte Emocional. Inspirou diretamente o desenvolvimento sistemático do Genograma familiar por Monica McGoldrick."
      },
      {
        name: "Virginia Satir",
        period: "1916–1988",
        landmarkWorks: "Conjoint Family Therapy (1964); Peoplemaking (1972)",
        contribution: "Assistente social e pioneira da Terapia Familiar Experiencial e Humanista, conhecida por integrar rigor sistêmico, afetividade calorosa e foco na autoestima. Identificou quatro posturas comunicacionais defensivas sob estresse — apaziguador, acusador, super-razoável (computador) e distrator — em contraste com a comunicação congruente. Criou técnicas corporais e metafóricas marcantes, como a Escultura Familiar e a Reconstrução Familiar, para tornar visíveis dinâmicas emocionais implícitas."
      },
      {
        name: "Michael White",
        period: "1948–2008",
        landmarkWorks: "Narrative Means to Therapeutic Ends (com David Epston, 1990); Maps of Narrative Practice (2007)",
        contribution: "Assistente social australiano cofundador da Terapia Narrativa, articulando o construcionismo social sistêmico às análises de poder e discurso de Michel Foucault. Criou a prática da Externalização do Problema ('a pessoa não é o problema; o problema é o problema') para desfazer identidades patologizantes e culposas. Desenvolveu mapas conversacionais para identificar acontecimentos extraordinários (exceções) e co-construir histórias alternativas mais ricas e coerentes com os valores das pessoas."
      }
    ],

    deepConcepts: [
      {
        term: "Causalidade Circular, Homeostase e Morfogênese",
        shortPlain: "Em vez de procurar quem começou um conflito (causa linear), a sistêmica observa como as reações de todos se retroalimentam em ciclos. Todo sistema oscila entre preservar sua estabilidade (homeostase) e mudar para crescer (morfogênese).",
        deepAnalysis: "Herdados da Teoria Geral dos Sistemas e da Cibernética de Norbert Wiener e Gregory Bateson (1972), os conceitos de causalidade circular, feedback negativo (homeostase) e feedback positivo (morfogênese) definem a epistemologia sistêmica. Na causalidade linear clássica ('A causa B'), busca-se um culpado único para um conflito conjugal ou sintoma infantil; na causalidade circular ('A influencia B, que retroalimenta A'), reconhece-se que cada participante pontua arbitrariamente a sequência de eventos segundo sua perspectiva ('eu me afasto porque você cobra' versus 'eu cobro porque você se afasta'). A homeostase representa a tendência do sistema de manter equilíbrio e previsibilidade diante de perturbações — mecanismo vital de proteção, mas que pode tornar-se rígido e aprisionador quando impede o amadurecimento dos filhos ou a superação de um luto. Já a morfogênese expressa a capacidade criativa de reorganizar regras e papéis diante de crises desenvolvimentais (nascimento, adolescência, aposentadoria). O trabalho clínico não demoniza a homeostase, mas ajuda o sistema a reconhecer seus ciclos recursivos e ampliar repertórios de mudança de segunda ordem (mudança das próprias regras do sistema, e não apenas 'mais do mesmo').",
        clinicalOrPracticalIllustration: "Num casal em crise, quanto mais um parceiro critica pedindo proximidade, mais o outro se cala e se afasta para evitar briga — o que intensifica o pânico de abandono e as críticas do primeiro. Nomear o ciclo como inimigo comum interrompe a busca linear por culpados."
      },
      {
        term: "Axiomas da Comunicação Humana (Escola de Palo Alto)",
        shortPlain: "Watzlawick, Bavelas e Jackson formularam cinco leis da comunicação, começando pela ideia de que é impossível não comunicar. Toda mensagem transmite tanto um conteúdo literal quanto uma definição silenciosa da relação.",
        deepAnalysis: "Na obra clássica 'Pragmatics of Human Communication' (1967), Paul Watzlawick, Janet Bavelas e Don Jackson sistematizaram cinco axiomas pragmáticos que transformaram a análise das interações clínicas. Primeiro: é impossível não comunicar, pois silêncios, atrasos, sintomas e ausências possuem valor de mensagem e influenciam o outro. Segundo: toda comunicação tem um aspecto de conteúdo (relato informacional) e um aspecto relacional (metacomunicação que define 'como devo ser entendido' e quem tem poder sobre a relação). Terceiro: a natureza de uma relação depende da pontuação das sequências comunicacionais adotada por cada interlocutor. Quarto: seres humanos comunicam-se nos modos digital (palavras verbais, lógicas e precisas) e analógico (postura, tom de voz, ritmo, expressão facial — mais ambíguo e carregado de emoção), sendo incongruências entre ambos fonte frequente de confusão e duplo vínculo. Quinto: todas as trocas comunicacionais são simétricas (baseadas em igualdade e risco de escalada competitiva) ou complementares (baseadas em diferença de posições, como cuidador–cuidado, com risco de rigidez).",
        clinicalOrPracticalIllustration: "Um pai diz com voz áspera e rosto tenso 'claro que você pode escolher sua faculdade, filho' (mensagem digital de liberdade contradita pela mensagem analógica de desaprovação), colocando o jovem em impasse comunicacional."
      },
      {
        term: "Subsistemas, Fronteiras e Paciente Identificado (Minuchin)",
        shortPlain: "Para Salvador Minuchin, famílias organizam-se em subsistemas separados por fronteiras que regulam proximidade e autonomia. Muitas vezes, um membro sintomático (Paciente Identificado) expressa um desequilíbrio estrutural de toda a família.",
        deepAnalysis: "Em 'Families and Family Therapy' (1974), Salvador Minuchin descreveu a arquitetura invisível que rege as interações familiares cotidianas por meio de subsistemas (individual, conjugal, parental e fraternal) e de suas fronteiras — regras implícitas sobre quem participa de quê e de que maneira. Fronteiras claras permitem apoio afetivo sem sufocar a autonomia de cada subsistema; fronteiras difusas geram emaranhamento (superenvolvimento, perda de privacidade e reatividade emocional exagerada entre membros); e fronteiras rígidas produzem desligamento (distância afetiva e falha em acionar ajuda nos momentos de crise). Quando há conflito não resolvido no subsistema conjugal, podem surgir coalizões transgeracionais (um genitor alinha-se ao filho contra o outro) ou a parentalização de uma criança que assume responsabilidades de adulto. Nesse contexto, o chamado Paciente Identificado — por exemplo, o adolescente que desenvolve recusa escolar ou sintomas psicossomáticos — funciona como 'porta-voz' involuntário que desvia a atenção da crise conjugal e mantém a família unida em torno do cuidado ao sintoma.",
        clinicalOrPracticalIllustration: "Um menino de 10 anos tem crises de dor de barriga todas as noites, fazendo os pais — que mal se falam — unirem-se temporariamente para cuidar dele e dormirem no mesmo quarto. A intervenção estrutural fortalece o subsistema conjugal e restabelece fronteiras claras para que a criança volte a ocupar o lugar de filho."
      },
      {
        term: "Diferenciação do Self, Triangulação e Genograma (Bowen & McGoldrick)",
        shortPlain: "Diferenciação do Self é a capacidade de manter identidade própria sem romper laços afetivos nem se fundir ansiosamente com a família. Sob tensão, duas pessoas tendem a envolver uma terceira (triangulação), padrão mapeável pelo Genograma.",
        deepAnalysis: "Na Teoria Familiar Intergeracional de Murray Bowen ('Family Therapy in Clinical Practice', 1978), toda família oscila entre duas forças vitais: o impulso de proximidade/pertencimento e o impulso de individualidade/autonomia. A Diferenciação do Self mede a capacidade intrapsíquica e interpessoal de distinguir pensamentos e valores próprios da reatividade emocional imediata do grupo, mantendo contato íntimo sem submissão fusional nem fuga por corte emocional (afastamento radical que, paradoxalmente, mantém alta reatividade não resolvida). Quando a ansiedade sobe numa díade (como um casal), o par tende automaticamente a recrutar uma terceira pessoa ou tema — um filho, uma sogra, o trabalho ou um amante — formando um triângulo emocional que alivia momentaneamente a tensão dual sem resolver o conflito original. Para tornar visíveis esses padrões transgeracionais, mitos, perdas, repetições de doenças e cortes emocionais em pelo menos três gerações, Monica McGoldrick e Randy Gerson ('Genograms: Assessment and Intervention', 2008) padronizaram o Genograma, instrumento gráfico e narrativo indispensável na clínica sistêmica.",
        clinicalOrPracticalIllustration: "Ao construir o Genograma de três gerações, uma mulher percebe que tanto sua avó quanto sua mãe se afastaram abruptamente das famílias de origem após conflitos (corte emocional) e que ela repete o mesmo padrão ao se sentir criticada, trabalhando em terapia maneiras diferenciadas de impor limites sem desaparecer."
      },
      {
        term: "Hipotetização, Circularidade e Neutralidade (Escola de Milão)",
        shortPlain: "O grupo de Milão desenvolveu uma metodologia investigativa baseada em hipóteses sistêmicas provisórias, perguntas circulares que revelam diferenças de percepção e uma postura imparcial aliada a todos os membros ao mesmo tempo.",
        deepAnalysis: "No artigo clássico publicado na revista 'Family Process' (1980), Mara Selvini Palazzoli, Luigi Boscolo, Gianfranco Cecchin e Giuliana Prata definiram três diretrizes técnicas que revolucionaram a condução de entrevistas sistêmicas. A Hipotetização consiste na formulação contínua, pela equipe ou terapeuta, de hipóteses provisórias sobre o funcionamento relacional do sintoma — não para prová-las como verdades fixas, mas para guiar perguntas organizadas e ser prontamente descartada quando a família traz novas informações. A Circularidade opera principalmente pelas perguntas circulares, nas quais um membro é convidado a descrever a relação entre outros dois ou comparar comportamentos antes e depois de um evento ('quando sua mãe chora, quem se aproxima primeiro e o que seu pai faz?'), introduzindo novas conexões de sentido no sistema. A Neutralidade — posteriormente refinada por Cecchin como 'curiosidade' — não significa indiferença afetiva, mas a habilidade de aliar-se equitativamente com todos os pontos de vista sem ser capturado por coalizões, somada à conotação positiva que reconhece a intenção protetora subjacente aos comportamentos do sistema antes de propor mudanças.",
        clinicalOrPracticalIllustration: "Em vez de perguntar diretamente ao adolescente 'por que você está rebelde?', o terapeuta pergunta à irmã mais nova: 'Quando seu irmão briga com seu pai, quem em casa fica mais preocupado e como sua mãe costuma reagir?', revelando imediatamente a coreografia familiar."
      },
      {
        term: "Externalização Narrativa (White) e Apego Adulto na EFT (Sue Johnson)",
        shortPlain: "As vertentes contemporâneas integram linguagem e emoção: a Terapia Narrativa separa a pessoa do problema para reescrever histórias, enquanto a EFT trabalha ciclos de casal à luz das necessidades universais de apego seguro.",
        deepAnalysis: "Representando a vitalidade contemporânea do campo sistêmico pós-moderno e integrativo, a Terapia Narrativa (White & Epston, 1990) e a Terapia Focada nas Emoções para Casais (EFT, Sue Johnson) expandiram o alcance clínico da sistêmica para dimensões discursivas e emocionais profundas. Na Terapia Narrativa, o sofrimento agrava-se quando histórias dominantes culturalmente reforçadas colonizam a identidade ('eu sou um depressivo', 'sou um fracassado'); por meio da externalização ('como a Ansiedade tem convencido você a desistir de seus planos?') e do rastreamento de acontecimentos extraordinários (momentos em que o sujeito resistiu ao problema), co-constrói-se uma narrativa alternativa de autoria e agência. Já na EFT, Sue Johnson articula a teoria sistêmica dos ciclos interacionais à Teoria do Apego de John Bowlby: sob a raiva ou o distanciamento defensivo (emoções secundárias) escondem-se emoções primárias vulneráveis de medo do abandono, solidão e anseio por segurança ('você está aí para mim?'). Ao desacelerar o ciclo perseguidor-distanciador e facilitar conversas acessíveis, responsivas e engajadas, a EFT promove reparação profunda do vínculo conjugal com forte respaldo empírico.",
        clinicalOrPracticalIllustration: "Na terapia de casal via EFT, o parceiro distanciador consegue dizer, sob a fachada de frieza, 'quando você levanta a voz, eu congelo porque sinto que nunca sou bom o suficiente e que você vai me deixar', quebrando o ciclo defensivo e despertando acolhimento na esposa."
      }
    ],

    methodology: {
      settingAndStance: "O setting sistêmico é flexível e pode acolher famílias inteiras, casais, subsistemas específicos ou atendimentos individuais conduzidos sob lente relacional. Historicamente associado a equipes reflexivas, espelho unidirecional e sessões um pouco mais longas ou espaçadas, hoje adapta-se amplamente ao consultório particular e a serviços públicos de saúde e assistência social. A postura do terapeuta contemporâneo une acolhimento, curiosidade respeitosa (postura do não-saber na colaborativa) e multiparcialidade — a capacidade de validar simultaneamente a dor e a perspectiva de cada participante sem tomar partido. Mais do que 'consertar' a família de fora, o terapeuta atua como facilitador de novos diálogos e reorganizações autônomas.",
      coreTechniques: [
        {
          name: "Genograma Multigeracional",
          howItWorks: "Construção gráfica colaborativa de ao menos três gerações da família utilizando simbologia padronizada (McGoldrick). Mapeia estrutura, alianças, conflitos, cortes emocionais, mitos familiares e padrões repetitivos de saúde, luto e vínculos."
        },
        {
          name: "Perguntas Circulares e Reflexivas",
          howItWorks: "Questões que investigam diferenças, conexões relacionais, futuros hipotéticos e percepções cruzadas entre os membros. Ajudam a família a deslocar-se de acusações lineares para a percepção de como cada ação afeta o todo."
        },
        {
          name: "Encenação (Enactment) e Reenquadramento",
          howItWorks: "Na Terapia Estrutural, o terapeuta convida os familiares a dialogarem diretamente entre si na sessão para observar ao vivo suas fronteiras e experimentar novas formas de negociação. O reenquadramento oferece um novo significado relacional e menos patologizante para comportamentos antes vistos apenas como hostilidade."
        },
        {
          name: "Externalização e Pergunta do Milagre",
          howItWorks: "A externalização narrativa separa a identidade do sujeito do problema, reduzindo culpa e abrindo espaço para estratégias conjuntas contra o sintoma. Na Terapia Focada na Solução (de Shazer), a Pergunta do Milagre e as escalas de 0 a 10 identificam exceções concretas e passos realistas rumo ao futuro desejado."
        }
      ],
      ethicalBoundaries: "A prática sistêmica exige atenção redobrada ao sigilo compartilhado em atendimentos de casal e família, pactuando-se desde o início políticas claras sobre segredos individuais (como infidelidade) para evitar coalizões ocultas que inviabilizem o tratamento. Em contextos de violência doméstica ativa, abuso sexual infantil ou coerção grave, a terapia conjunta de casal ou família é formalmente contraindicada antes que a segurança das vítimas seja garantida: aplicar 'circularidade' ou 'neutralidade' para corresponsabilizar a vítima pela violência configura erro técnico e ético severo. O terapeuta deve respeitar a diversidade de configurações familiares (monoparentais, homoafetivas, reconstituídas, extensas), recusando modelos normativos excludentes."
    },

    branches: [
      { name: "Teoria dos Sistemas & Cibernética", desc: "Circularidade, homeostase, morfogênese, retroalimentação e os cinco axiomas da comunicação.", levelId: "sis-teoria-sistemas" },
      { name: "Genograma & Mapeamento Familiar", desc: "Simbologia de McGoldrick, leitura de três gerações, padrões relacionais e cortes emocionais.", levelId: "sis-teoria-genograma" },
      { name: "Terapia Estrutural (Salvador Minuchin)", desc: "Subsistemas, fronteiras claras/difusas/rígidas, hierarquia, coalizões e encenação clínica.", levelId: "sis-teoria-estrutural-estrategica" },
      { name: "Terapia Estratégica (Haley & MRI)", desc: "Solução tentada como mantenedora do problema, diretivas paradoxais e mudança de 2ª ordem.", levelId: "sis-teoria-estrategica" },
      { name: "Escola de Milão & Intergeracional (Bowen)", desc: "Hipotetização, perguntas circulares, diferenciação do self, triangulação e lealdades invisíveis.", levelId: "sis-teoria-milao-bowen" },
      { name: "Terapia Narrativa (White & Epston)", desc: "Externalização do problema, acontecimentos extraordinários, re-autoria e desconstrução cultural.", levelId: "sis-teoria-narrativa-solucoes" },
      { name: "Terapia Focada na Solução (Steve de Shazer)", desc: "Pergunta do milagre, rastreamento de exceções, escalas 0–10 e ampliação de recursos.", levelId: "sis-teoria-solucoes" },
      { name: "Experiencial (Virginia Satir & Carl Whitaker)", desc: "Autoestima, congruência, quatro posturas sob estresse e escultura familiar.", levelId: "sis-teoria-satir-colaborativa" },
      { name: "EFT (Sue Johnson) & Abordagem Colaborativa", desc: "Apego adulto, emoções primárias em casais e postura dialógica do não-saber (Harlene Anderson).", levelId: "sis-teoria-eft-colaborativa" }
    ],

    everydayExample: {
      title: "Na prática: O adolescente 'rebelde' e a crise silenciosa em casa",
      scenario: "Os pais de Pedro, 15 anos, buscam terapia dizendo que o filho 'mudou de repente', ficou agressivo na escola e se recusa a obedecer. Eles pedem que o psicólogo 'conserte' o comportamento do garoto.",
      breakdown: [
        "1. Deslocamento do Paciente Identificado: Em vez de patologizar apenas Pedro, a avaliação sistêmica investiga o que mudou na família no último ano — descobrindo que os pais atravessam um distanciamento conjugal silencioso e ameaçam se separar.",
        "2. Mapeamento da triangulação e fronteiras: Pedro passa a ser o centro das preocupações e discussões diárias, o que mantém os pais ocupados juntos como 'equipe de crise' (função homeostática do sintoma), enquanto a mãe confidencia mágoas conjugais ao filho (fronteira difusa).",
        "3. Perguntas circulares e encenação: Em sessão conjunta, a família consegue expressar o medo de ruptura sem atacar Pedro; os pais assumem a responsabilidade adulta por resolver o casamento sem envolver o adolescente como mediador.",
        "4. Mudança de 2ª ordem: Com a restauração das fronteiras geracionais e da clareza comunicacional, a tensão alivia e o comportamento escolar de Pedro melhora progressivamente sem necessidade de rótulos estigmatizantes."
      ]
    },

    clinicalView: {
      title: "Compreensão Clínica do Sofrimento Psíquico",
      items: [
        {
          label: "Sintomas Individuais em Contexto Familiar",
          text: "Transtornos alimentares, uso abusivo de substâncias, crises ansiosas ou problemas escolares são examinados na interface entre vulnerabilidades individuais e padrões relacionais. Sem culpabilizar a família, a clínica investiga como tentativas bem-intencionadas de proteção (como supercontrole ou silêncio sobre segredos) podem manter involuntariamente o sintoma, mobilizando a rede familiar como aliada decisiva da recuperação."
        },
        {
          label: "Conflitos Conjugais e Ciclos de Apego",
          text: "No atendimento a casais, crises frequentes raramente se resumem aos temas manifestos (dinheiro, tarefas domésticas, rotina), mas refletem danças interacionais rígidas (como o ciclo perseguidor-distanciador) e indicadores críticos de erosão descritos por John Gottman (crítica, desprezo, defensividade e bloqueio). O trabalho clínico atua sobre a segurança emocional, a reparação após rupturas de confiança e a renegociação de acordos."
        },
        {
          label: "Transições do Ciclo Vital e Famílias Reconstituídas",
          text: "Muitos sofrimentos irrompem nas passagens normativas ou imprevistas do ciclo de vida familiar (nascimento de filhos, saída de casa, divórcio, recasamento, doenças crônicas e envelhecimento) quando regras antigas já não servem à nova fase. Em divórcios e famílias reconstituídas, a sistêmica diferencia conjugalidade de parentalidade, prevenindo conflitos de lealdade nas crianças e apoiando a construção de coparentalidade saudável."
        }
      ]
    },

    myths: [
      {
        myth: "Terapia Sistêmica só funciona se a família inteira comparecer às sessões.",
        reality: "A sistêmica é antes de tudo uma epistemologia relacional, não um número mínimo de cadeiras na sala. É perfeitamente possível realizar psicoterapia sistêmica individual trabalhando o sistema internalizado, o genograma e mudanças na posição relacional do paciente que repercutem em toda a sua rede."
      },
      {
        myth: "A abordagem sistêmica culpa a família (ou os pais) pelos transtornos mentais de um filho.",
        reality: "Essa leitura linear contraria o princípio central da sistêmica. O olhar circular substitui a culpa pela compreensão de padrões compartilhados e trata a família como recurso fundamental de cuidado, afeto e transformação — não como vilã."
      },
      {
        myth: "Terapia de casal sistêmica tem como objetivo obrigatório salvar o casamento a qualquer custo.",
        reality: "O compromisso ético do terapeuta não é com a manutenção forçada de um vínculo, mas com a saúde emocional e a lucidez das pessoas envolvidas. Em alguns casos, o melhor desfecho terapêutico é apoiar uma separação respeitosa e uma coparentalidade protegida."
      }
    ],

    critiquesAndDebates: "A Psicologia Sistêmica passou por intensas revisões autocríticas que enriqueceram sua maturidade teórica e ética. A partir da década de 1970 e 1980, teóricas feministas sistêmicas (como Rachel Hare-Mustin, Marianne Walters, Betty Carter e Monica McGoldrick) demonstraram que o uso ingênuo dos conceitos de circularidade e neutralidade ocultava assimetrias reais de poder de gênero, classe e raça — especialmente em situações de violência doméstica, onde não existe corresponsabilidade simétrica entre agressor e vítima. Também foram debatidas a hipótese inicial do duplo vínculo na esquizofrenia (que hoje é compreendida como transtorno de forte base neurobiológica modulada por fatores ambientais como emoção expressa, jamais 'causado' pela comunicação materna) e a tensão entre o rigor da cibernética de segunda ordem e a demanda por protocolos mensuráveis de eficácia. Em resposta, revisões contemporâneas (como Carr, 2019) consolidaram forte evidência empírica para intervenções sistêmicas e familiares em depressão, transtornos alimentares, conflitos conjugais (EFT), abuso de substâncias e problemas infantojuvenis, articulando justiça social, interseccionalidade e clínica relacional.",

    studyQuestions: [
      "Por que a passagem da causalidade linear para a causalidade circular transforma a forma como o terapeuta compreende tanto o 'paciente identificado' quanto as brigas de um casal?",
      "Qual a diferença entre Cibernética de Primeira Ordem e Cibernética de Segunda Ordem quanto ao papel, ao saber e à postura do terapeuta no setting?",
      "Em quais situações éticas e clínicas a aplicação acrítica de 'neutralidade' ou 'circularidade' é contraindicada na terapia familiar e de casais?"
    ],

    references: {
      books: [
        "Watzlawick, P., Bavelas, J. B., & Jackson, D. D. (1967). Pragmatics of human communication: A study of interactional patterns, pathologies, and paradoxes. W. W. Norton.",
        "Minuchin, S. (1974). Families and family therapy. Harvard University Press.",
        "Bowen, M. (1978). Family therapy in clinical practice. Jason Aronson.",
        "White, M., & Epston, D. (1990). Narrative means to therapeutic ends. W. W. Norton.",
        "McGoldrick, M., Gerson, R., & Petry, S. (2008). Genograms: Assessment and intervention (3rd ed.). W. W. Norton."
      ],
      articles: [
        "Bateson, G., Jackson, D. D., Haley, J., & Weakland, J. (1956). Toward a theory of schizophrenia. Behavioral Science, 1(4), 251–264.",
        "Selvini Palazzoli, M., Boscolo, L., Cecchin, G., & Prata, G. (1980). Hypothesizing—circularity—neutrality: Three guidelines for the conductor of the session. Family Process, 19(1), 3–12.",
        "Hoffman, L. (1985). Beyond power and control: Toward a 'second order' family systems therapy. Family Systems Medicine, 3(4), 381–396.",
        "Carr, A. (2019). Family therapy and systemic interventions for child-focused problems: The current evidence base. Journal of Family Therapy, 41(2), 153–213."
      ]
    }
  });

  /* =====================================================================
   * 4. BEHAVIORISMO & ANÁLISE DO COMPORTAMENTO
   * ===================================================================== */
  registerArea({
    id: "behaviorismo",
    tagline: "Os homens agem sobre o mundo, modificam-no e, por sua vez, são modificados pelas consequências de sua ação.",
    summary: "O Behaviorismo e a Análise do Comportamento formam uma tradição científica e clínica que compreende o comportamento humano — incluindo ações públicas, pensamentos e sentimentos — como resultado da interação contínua entre organismo e ambiente. Longe de limitar-se a reflexos simples, o Behaviorismo Radical de B. F. Skinner estuda como nossas ações são selecionadas pelas consequências que produzem (reforçamento, extinção e punição) e organizadas por histórias de aprendizagem e práticas culturais. Na clínica, a Análise Funcional (ABC) investiga qual função cada comportamento cumpre na vida da pessoa, orientando intervenções precisas em fobias, depressão, hábitos, relações interpessoais e desenvolvimento atípico. Hoje, a área abrange da Análise do Comportamento Aplicada (ABA) a terapias clínicas contextuais como FAP, Ativação Comportamental e IBCT.",

    epistemology: {
      origin: "O Behaviorismo surgiu oficialmente nos Estados Unidos em 1913 com a publicação do manifesto 'Psychology as the Behaviorist Views It', de John Broadus Watson, na revista 'Psychological Review'. Insatisfeito com a falta de objetividade e reprodutibilidade do método introspectivo do estruturalismo (Wundt e Titchener), Watson propôs fundar uma psicologia rigorosamente naturalista e experimental cujo objeto fosse o comportamento observável, apoiando-se nas descobertas do fisiologista russo Ivan Pavlov sobre o condicionamento clássico (reflexos condicionados) e nos estudos de Edward Thorndike sobre a Lei do Efeito. Na década de 1930, porém, Burrhus Frederic Skinner operou uma ruptura filosófica e científica decisiva com o behaviorismo metodológico de Watson: em 'The Behavior of Organisms' (1938) e no artigo 'The Operational Analysis of Psychological Terms' (1945), Skinner fundou o Behaviorismo Radical e a Análise Experimental do Comportamento. Ao contrário de Watson, Skinner não negou a existência de pensamentos e sentimentos — classificando-os como eventos privados regidos pelas mesmas leis comportamentais —, mas rejeitou o mentalismo (explicar o comportamento por entidades internas imateriais) e demonstrou o poder do condicionamento operante. Em 'Science and Human Behavior' (1953) e 'Verbal Behavior' (1957), estendeu essa ciência à clínica, à educação, à linguagem e à cultura.",
      historicalContext: "Ao longo do século XX e XXI, a tradição comportamental desdobrou-se em vertentes complementares de grande impacto científico e social. Entre as décadas de 1950 e 1960, Joseph Wolpe, Hans Eysenck e outros clínicos consolidaram a Modificação do Comportamento e a Terapia Comportamental (dessensibilização sistemática, exposição e treino assertivo), enquanto Donald Baer, Montrose Wolf e Todd Risley (1968) estabeleceram as sete dimensões científicas da Análise do Comportamento Aplicada (ABA), hoje referência mundial em educação especial e intervenção no Transtorno do Espectro Autista (TEA). Paralelamente, Albert Bandura (1977) desenvolveu a Teoria da Aprendizagem Social e posteriormente a Teoria Social Cognitiva, demonstrando a aprendizagem observacional (experimento do boneco Bobo), o determinismo recíproco e o papel da autoeficácia. A partir do final dos anos 1980 e 1990, diante da demanda por uma clínica analítico-comportamental voltada a adultos ambulatoriais com sofrimento verbal e interpessoal complexo, floresceram as Terapias Comportamentais Contextuais: a Psicoterapia Analítica Funcional (FAP) de Robert Kohlenberg e Mavis Tsai (1991), a Terapia Comportamental Integrativa de Casal (IBCT) de Neil Jacobson e Andrew Christensen, a Ativação Comportamental contemporânea (Martell e Jacobson) e a Terapia de Aceitação e Compromisso (ACT) de Steven Hayes, além da robusta tradição da Terapia Analítico-Comportamental (TAC) no Brasil.",
      objectAndPurpose: "O objeto de estudo da Análise do Comportamento é o comportamento em si — definido não como um movimento muscular isolado, mas como a relação funcional entre a atividade de um organismo vivo e os eventos ambientais que a antecedem e a sucedem. Na visão skinneriana ('Selection by Consequences', 1981), o ser humano é um organismo único, indivisível e histórico, moldado continuamente por três níveis entrelaçados de seleção por consequências: filogenético (evolução biológica da espécie), ontogenético (história singular de aprendizagens operantes e respondentes) e cultural (práticas verbais e sociais transmitidas entre gerações). A saúde comportamental caracteriza-se por um repertório amplo, flexível e sensível às contingências atuais, predominantemente mantido por reforçamento positivo e capaz de gerar autonomia e relações gratificantes. O sofrimento psíquico resulta de contingências aversivas crônicas, escassez de reforçadores positivos, excesso de controle por esquiva ou regras rígidas insensíveis à experiência. A finalidade clínica é compreender a função dos comportamentos no contexto de vida do cliente e promover novos arranjos de contingências que ampliem liberdade prática, repertório e bem-estar."
    },

    authors: [
      {
        name: "Burrhus Frederic Skinner",
        period: "1904–1990",
        landmarkWorks: "Science and Human Behavior (1953); Verbal Behavior (1957); About Behaviorism (1974)",
        contribution: "Psicólogo norte-americano fundador do Behaviorismo Radical e da Análise do Comportamento, sistematizou o condicionamento operante, os esquemas de reforçamento, a modelagem e o modelo de seleção por consequências em três níveis (filogenético, ontogenético e cultural). Recusou a exclusão dos eventos privados feita pelo behaviorismo metodológico, integrando pensamentos e sentimentos como comportamentos encobertos explicáveis pelas contingências ambientais. Sua análise funcional do comportamento verbal (mando, tato, ecoico, intraverbal) fundamentou intervenções clínicas e educacionais decisivas."
      },
      {
        name: "Ivan Petrovich Pavlov",
        period: "1849–1936",
        landmarkWorks: "Conditioned Reflexes: An Investigation of the Physiological Activity of the Cerebral Cortex (1927)",
        contribution: "Fisiologista russo laureado com o Prêmio Nobel de Fisiologia ou Medicina (1904) que descobriu e sistematizou empiricamente o condicionamento clássico (ou respondente). Demonstrou como estímulos inicialmente neutros, quando emparelhados repetidamente a estímulos incondicionados, passam a eliciar respostas fisiológicas e emocionais condicionadas, além de descrever processos de generalização, discriminação e extinção respondente. Suas leis permanecem centrais para explicar respostas emocionais automáticas, fobias, trauma e terapias de exposição."
      },
      {
        name: "John Broadus Watson",
        period: "1878–1958",
        landmarkWorks: "Psychology as the Behaviorist Views It (1913); Behaviorism (1924)",
        contribution: "Psicólogo norte-americano que inaugurou o Behaviorismo Clássico (Metodológico), propondo romper com a introspecção subjetiva e transformar a Psicologia em uma ciência natural objetiva focada na previsão e controle do comportamento. Conduziu o famoso (e hoje eticamente inaceitável) estudo do 'Pequeno Albert' (1920) para demonstrar o condicionamento de respostas emocionais de medo por associação de estímulos. Apesar de suas limitações empiristas extremas, abriu caminho para a metodologia experimental rigorosa na psicologia."
      },
      {
        name: "Albert Bandura",
        period: "1925–2021",
        landmarkWorks: "Social Learning Theory (1977); Social Foundations of Thought and Action (1986); Self-Efficacy (1997)",
        contribution: "Psicólogo canadense-americano que ampliou os limites do behaviorismo tradicional ao demonstrar, por meio do clássico experimento do boneco Bobo (1961), que seres humanos aprendem comportamentos complexos por observação e imitação de modelos (aprendizagem vicária), mesmo sem reforço direto imediato. Propôs o determinismo recíproco triádico — interação mútua entre comportamento, ambiente e fatores pessoais/cognitivos — e formulou o conceito de autoeficácia, um dos preditores mais estudados de mudança comportamental e desempenho."
      },
      {
        name: "Robert J. Kohlenberg",
        period: "1937–2021",
        landmarkWorks: "Functional Analytic Psychotherapy (com Mavis Tsai, 1991); A Guide to Functional Analytic Psychotherapy (2009)",
        contribution: "Psicólogo clínico norte-americano que, em parceria com Mavis Tsai, criou a Psicoterapia Analítica Funcional (FAP), levando o rigor do behaviorismo radical diretamente para a intensidade da relação terapêutica. Formulou os Comportamentos Clinicamente Relevantes — CRB1 (problemas que ocorrem ao vivo na sessão), CRB2 (melhoras comportamentais em sessão) e CRB3 (interpretações funcionais feitas pelo cliente) — e as cinco regras clínicas que orientam o terapeuta a evocar e reforçar naturalmente repertórios saudáveis no aqui-e-agora."
      }
    ],

    deepConcepts: [
      {
        term: "Condicionamento Clássico (Respondente) vs. Condicionamento Operante",
        shortPlain: "No condicionamento clássico (Pavlov), o organismo associa estímulos e aprende respostas involuntárias e emocionais. No operante (Skinner), o indivíduo age sobre o ambiente e a probabilidade de repetir a ação depende de suas consequências.",
        deepAnalysis: "A distinção entre comportamento respondente e operante constitui a espinha dorsal da ciência comportamental. No condicionamento clássico (Pavlov, 1927), um estímulo neutro (EN) emparelhado a um estímulo incondicionado (EI) que já elicia naturalmente uma resposta incondicionada (RI) torna-se um estímulo condicionado (EC) capaz de eliciar uma resposta condicionada (RC) — explicando, por exemplo, taquicardia e pavor diante de um lugar onde houve um assalto. No condicionamento operante (Skinner, 1953), o comportamento não é meramente eliciado por um estímulo anterior, mas emitido pelo organismo e selecionado por suas consequências ambientais: o reforçamento (positivo, por apresentação de estímulo desejável; ou negativo, por remoção/evitação de estímulo aversivo) aumenta a frequência futura da classe de respostas, enquanto a punição (positiva ou negativa) tende a suprimi-la temporariamente, gerando porém efeitos colaterais como medo, contracontrole e esquiva. Na clínica, os dois processos atuam juntos: na Teoria dos Dois Fatores de Mowrer, uma fobia é frequentemente adquirida por condicionamento respondente e mantida indefinidamente por reforço negativo operante (esquiva).",
        clinicalOrPracticalIllustration: "Após passar mal dentro de um elevador (condicionamento clássico), um adulto sente ansiedade intensa só de ver a porta metálica e passa a subir oito andares de escada. O alívio imediato ao evitar o elevador reforça negativamente a esquiva (condicionamento operante), perpetuando a fobia."
      },
      {
        term: "Análise Funcional e Tríplice Contingência (ABC)",
        shortPlain: "Ferramenta central do analista do comportamento para descobrir para que um comportamento serve, examinando seus Antecedentes (A), o Comportamento (B) e as Consequências (C). Duas ações idênticas podem ter funções completamente diferentes.",
        deepAnalysis: "Na Análise do Comportamento (Skinner, 1953), a forma aparente de uma ação (sua topografia) nunca basta para explicá-la: é indispensável investigar sua função por meio da Tríplice Contingência (Sd — R — Sr, ou modelo ABC). O Antecedente (A) compreende tanto os estímulos discriminativos (que sinalizam a disponibilidade de determinadas consequências) quanto as operações motivadoras (estados de privação, saciação ou dor que alteram momentaneamente o valor de um reforçador). O Comportamento (B) envolve respostas públicas e encobertas da pessoa naquele contexto. A Consequência (C) indica o evento imediatamente subsequente que seleciona e mantém a resposta — seja acesso a atenção social, ganho tangível, alívio de ansiedade (fuga/esquiva) ou estimulação sensorial. Além disso, os esquemas de reforçamento (razão fixa/variável e intervalo fixo/variável) explicam padrões de persistência: o reforço intermitente em razão variável, por exemplo, gera respostas altíssimamente resistentes à extinção, como ocorre em jogos de azar, redes sociais e relacionamentos abusivos intermitentemente afetuosos.",
        clinicalOrPracticalIllustration: "Duas crianças choram alto na sala de aula (mesma topografia): para uma, o choro resulta em sair de uma tarefa difícil (função de fuga/esquiva por reforço negativo); para a outra, traz imediatamente atenção afetuosa da professora (função de atenção por reforço positivo). Cada caso exige uma intervenção funcional distinta."
      },
      {
        term: "Behaviorismo Radical e Eventos Privados (Skinner)",
        shortPlain: "Ao contrário do mito de que o behaviorismo nega sentimentos e pensamentos, Skinner incluiu o mundo 'sob a pele' em sua ciência. Pensar e sentir são comportamentos reais e encobertos, mas não são causas autônomas que explicam tudo sozinhas.",
        deepAnalysis: "Em 'The Operational Analysis of Psychological Terms' (1945) e 'About Behaviorism' (1974), B. F. Skinner estabeleceu a diferença crucial entre o Behaviorismo Metodológico (que descartava experiências internas por não permitirem observação pública consensual) e o Behaviorismo Radical. Para Skinner, eventos privados — como dor de dente, pensamentos silenciosos, imagens mentais e emoções — possuem exatamente a mesma natureza física e obedecem às mesmas leis de aprendizagem dos comportamentos públicos, diferenciando-se apenas pela acessibilidade restrita ao próprio indivíduo. A comunidade verbal ensina a criança a nomear ('tatear') seus estados privados a partir de pistas públicas concomitantes e respostas colaterais, razão pela qual nosso autoconhecimento emocional é socialmente construído e frequentemente impreciso. O que o Behaviorismo Radical rejeita é o mentalismo: tratar um sentimento ou traço interno ('ele fugiu porque tem uma mente ansiosa') como causa última do comportamento, interrompendo a investigação das contingências ambientais históricas e atuais que produzem tanto o sentir quanto o agir.",
        clinicalOrPracticalIllustration: "Um cliente diz 'não consigo procurar emprego porque estou desmotivado'. O analista do comportamento acolhe a dor desse estado privado, mas não o trata como causa final: investiga o histórico de rejeições recentes (extinção) e a antecipação aversiva que geram simultaneamente o sentimento de desânimo e a paralisação."
      },
      {
        term: "Comportamento Verbal e Comportamento Governado por Regras",
        shortPlain: "Para Skinner, a linguagem é comportamento operante mediado por ouvintes treinados em uma comunidade verbal. Regras verbais permitem aprender sem tentativa e erro, mas podem nos tornar insensíveis quando o ambiente muda.",
        deepAnalysis: "Em 'Verbal Behavior' (1957), Skinner propôs uma análise funcional pioneira da linguagem, definindo comportamento verbal como aquele reforçado por meio da mediação de outra pessoa especialmente treinada pela comunidade verbal. Em vez de classificar palavras apenas por gramática, identificou operantes verbais primários segundo suas variáveis de controle: o mando (pedido controlado por privação/aversão, que especifica seu reforçador), o tato (nomeação controlada por estímulos do ambiente), o ecoico (repetição vocal ponto a ponto), o intraverbal (respostas conversacionais controladas por estímulos verbais anteriores) e o autoclitico (que modifica o efeito de outros operantes verbais). A partir dessa base, a Análise do Comportamento distinguiu o comportamento modelado diretamente pelas contingências (aprender pela experiência direta) do comportamento governado por regras (seguir instruções verbais ou autorregras). Embora regras sejam vitais para a cultura e a sobrevivência ('não toque no fio desencapado'), o seguimento rígido de regras — como a aquiescência social excessiva (pliance) — pode produzir insensibilidade às contingências reais, mantendo sofrimento mesmo quando o contexto já mudou.",
        clinicalOrPracticalIllustration: "Um adulto segue rigidamente a autorregra aprendida na infância 'nunca demonstre fraqueza ou será humilhado'. Mesmo rodeado hoje por amigos acolhedores, ele se fecha em silêncio nos momentos difíceis, perdendo a chance de experimentar reforço natural de apoio e intimidade."
      },
      {
        term: "Aprendizagem Social e Autoeficácia (Bandura)",
        shortPlain: "Albert Bandura demonstrou que não precisamos vivenciar cada erro na pele: aprendemos observando modelos sociais e suas consequências. Nossa crença na própria capacidade de executar uma tarefa (autoeficácia) molda esforço e persistência.",
        deepAnalysis: "Com 'Social Learning Theory' (1977) e os célebres estudos do boneco Bobo na Universidade de Stanford, Albert Bandura ampliou a análise comportamental ao mostrar que a aprendizagem observacional (modelação) ocorre em quatro subprocessos coordenados: atenção ao modelo, retenção simbólica, reprodução motora e motivação modulada por reforçamento vicário (observar se o modelo foi recompensado ou punido). Bandura propôs o determinismo recíproco triádico, segundo o qual fatores pessoais/cognitivos, comportamento e ambiente determinam-se mutuamente de forma dinâmica. Outro pilar de sua obra é a autoeficácia percebida: o julgamento situado sobre a própria capacidade de organizar e executar cursos de ação necessários para alcançar determinados resultados. Alimentada por quatro fontes principais — experiências diretas de domínio (a mais potente), experiências vicárias, persuasão verbal e interpretação de estados fisiológicos —, a autoeficácia influencia diretamente que desafios escolhemos, quanto esforço investimos e nossa resiliência diante de obstáculos.",
        clinicalOrPracticalIllustration: "Uma paciente com medo de dirigir ganha confiança ao observar alguém semelhante a ela superando o mesmo receio (experiência vicária) e, em seguida, ao realizar trajetos curtos bem-sucedidos em ruas calmas (experiência direta de domínio), elevando sua autoeficácia."
      },
      {
        term: "Terapias Clínicas Comportamentais: FAP, ABA e IBCT",
        shortPlain: "Na prática aplicada contemporânea, a ABA transforma a aprendizagem no neurodesenvolvimento com ensino respeitoso e funcional, enquanto a FAP e a IBCT usam o vínculo vivo e a aceitação na clínica com adultos e casais.",
        deepAnalysis: "A ciência comportamental contemporânea traduz seus princípios em dispositivos clínicos altamente refinados. A Análise do Comportamento Aplicada (ABA), estruturada por Baer, Wolf e Risley (1968) em sete dimensões (aplicada, comportamental, analítica, tecnológica, conceitualmente sistemática, eficaz e generalizável), é o padrão-ouro empírico em intervenções precoces e naturalísticas para pessoas no Transtorno do Espectro Autista (TEA), priorizando comunicação funcional, autonomia, reforçamento diferencial e qualidade de vida — rejeitando práticas punitivas ou normalizadoras rígidas. Na psicoterapia ambulatorial de adultos, a Psicoterapia Analítica Funcional (FAP; Kohlenberg & Tsai, 1991) trata a própria relação terapêutica como microcosmo das contingências interpessoais do cliente: o terapeuta observa CRB1s (dificuldades ao vivo, como desviar de intimidade), evoca e reforça genuinamente CRB2s (avanços como expressar vulnerabilidade em sessão) e promove generalização para fora do consultório. Já a Terapia Comportamental Integrativa de Casal (IBCT; Jacobson & Christensen) equilibra estratégias clássicas de mudança com aceitação emocional de diferenças insolúveis, reduzindo ciclos coercitivos.",
        clinicalOrPracticalIllustration: "Durante uma sessão de FAP, um cliente que costuma agradar excessivamente os outros por medo de rejeição consegue dizer pela primeira vez ao terapeuta 'não concordei com o que você disse agora' (CRB2). O terapeuta acolhe e valoriza genuinamente sua franqueza, fornecendo reforço natural imediato que fortalece a assertividade fora da clínica."
      }
    ],

    methodology: {
      settingAndStance: "O setting da Análise do Comportamento na clínica é acolhedor, colaborativo, transparente e orientado por análise funcional contínua de cada caso. Longe da caricatura fria de um laboratório, o terapeuta analítico-comportamental (especialmente em TAC, FAP e Ativação Comportamental) cultiva uma audiência não punitiva — uma relação segura em que o cliente pode falar de dores, erros e emoções sem julgamento, enfraquecendo a esquiva e permitindo contato genuíno com seus sentimentos. As metas terapêuticas são construídas em conjunto, monitoradas empiricamente e ajustadas conforme os efeitos reais no cotidiano do cliente. Em intervenções ABA com crianças, o setting expande-se frequentemente para a casa, a escola e contextos naturais, com participação ativa da família.",
      coreTechniques: [
        {
          name: "Análise Funcional Molecular e Molar",
          howItWorks: "Mapeamento contínuo das relações entre antecedentes, respostas e consequências tanto em episódios específicos (análise molecular) quanto em padrões amplos de vida e contexto histórico-cultural (análise molar). É o alicerce de toda decisão interventiva."
        },
        {
          name: "Modelagem e Reforçamento Diferencial",
          howItWorks: "Construção gradual de repertórios novos e complexos reforçando aproximações sucessivas em direção ao comportamento-alvo (modelagem) e fortalecendo respostas funcionais alternativas enquanto comportamentos problemáticos deixam de ser mantidos (DRA/DRI)."
        },
        {
          name: "Exposição Gradual e Controle de Estímulos",
          howItWorks: "A exposição sistemática permite que o cliente entre em contato seguro com estímulos temidos sem fugir, promovendo extinção respondente e nova aprendizagem operante. O controle de estímulos reorganiza o ambiente cotidiano (gatilhos, rotinas e barreiras) para facilitar hábitos saudáveis e reduzir recaídas."
        },
        {
          name: "Intervenção nas Contingências da Relação Terapêutica (FAP)",
          howItWorks: "Uso intencional e autêntico do vínculo em sessão para identificar problemas interpessoais ao vivo (CRB1), evocar novas respostas mais corajosas ou íntimas (CRB2) e oferecer reforçamento natural imediato com foco em generalização para a vida cotidiana."
        }
      ],
      ethicalBoundaries: "A ética analítico-comportamental — expressa inclusive nos códigos internacionais de ABA e no Código de Ética Profissional do Psicólogo — proíbe o uso de punição ou controle aversivo quando existem alternativas baseadas em reforçamento positivo e rearranjo ambiental. Em intervenções com pessoas autistas ou com deficiência intelectual, é imperativo respeitar a neurodiversidade, o assentimento do aprendiz, sua dignidade e objetivos socialmente relevantes (validade social), rechaçando treinos robóticos ou a supressão de estereotipias inofensivas. Todo plano de intervenção deve ser pautado em evidências, consentimento informado claro e compromisso com a autonomia e a emancipação do sujeito — jamais com submissão dócil a interesses institucionais abusivos."
    },

    branches: [
      { name: "Condicionamento Clássico & Operante", desc: "Reflexos condicionados (Pavlov), reforço positivo/negativo, punição e seleção por consequências.", levelId: "beh-teoria-condicionamento" },
      { name: "Análise Funcional & Esquemas de Reforço", desc: "Tríplice contingência (ABC), operações motivadoras, extinção, modelagem e reforço intermitente.", levelId: "beh-teoria-funcional" },
      { name: "Aprendizagem Social (Albert Bandura)", desc: "Modelação, reforço vicário, experimento do boneco Bobo, determinismo recíproco e autoeficácia.", levelId: "beh-teoria-bandura" },
      { name: "Comportamento Verbal & Regras (Skinner)", desc: "Operantes verbais (mando, tato, ecoico, intraverbal), eventos privados e governança por regras.", levelId: "beh-teoria-verbal" },
      { name: "Terapias Clínicas: FAP, IBCT & ABA", desc: "CRB1/CRB2 na FAP, aceitação conjugal na IBCT e as sete dimensões científicas da ABA.", levelId: "beh-teoria-vertentes" }
    ],

    everydayExample: {
      title: "Na prática: Por que adiamos tarefas importantes (Procrastinação)",
      scenario: "Rafael precisa escrever um relatório difícil, mas toda vez que abre o documento sente desconforto, pega o celular e passa uma hora em vídeos curtos, terminando a noite culpado.",
      breakdown: [
        "1. Antecedente aversivo (A): Abrir o documento sinaliza risco de erro, tédio e esforço cognitivo prolongado, funcionando como estímulo aversivo condicionado.",
        "2. Comportamento de fuga/esquiva (B): Rafael pega o smartphone e abre as redes sociais, interrompendo imediatamente o contato com a tarefa difícil.",
        "3. Competição de consequências (C): No curto prazo, o celular oferece duplo reforço poderoso — alívio imediato do desconforto (reforço negativo) somado a novidades em esquema de razão variável (reforço positivo imediato) —, derrotando o reforçador atrasado de entregar o relatório na semana seguinte.",
        "4. Rearranjo funcional: Em vez de contar apenas com 'força de vontade', Rafael muda o controle de estímulos (deixa o celular em outro cômodo), fraciona o relatório em metas de 15 minutos e programa recompensas imediatas contingentes ao cumprimento de cada bloco."
      ]
    },

    clinicalView: {
      title: "Compreensão Clínica do Sofrimento Psíquico",
      items: [
        {
          label: "Depressão como Perda de Reforçadores e Excesso de Esquiva",
          text: "Desde a formulação clássica de Charles Ferster (1973) e Peter Lewinsohn, a depressão é entendida como resultado de drástica redução de reforçadores positivos contingentes ao comportamento, frequentemente combinada à exposição crônica a eventos aversivos incontroláveis e ao predomínio de comportamentos de esquiva (isolamento, ruminação). A Ativação Comportamental intervém diretamente nessas contingências para reconstruir rotinas conectadas a fontes genuínas de reforço natural."
        },
        {
          label: "Fobias, Ansiedade e Ciclo da Esquiva",
          text: "No modelo dos dois fatores (Mowrer), o medo condicionado por experiências traumáticas ou vicárias (respondente) mantém-se ativo porque a fuga e a esquiva produzem alívio imediato (reforço negativo), impedindo que o organismo descubra que o estímulo já não representa perigo real. A exposição gradual planejada permite o processo de extinção e o fortalecimento de repertórios de enfrentamento."
        },
        {
          label: "Desenvolvimento Atípico e Intervenção Naturalística (ABA)",
          text: "No Transtorno do Espectro Autista (TEA) e em atrasos do desenvolvimento, dificuldades comunicativas ou comportamentos autolesivos são investigados funcionalmente — frequentemente revelando tentativas legítimas de pedir ajuda, escapar de sobrecarga sensorial ou obter interação. A intervenção ABA contemporânea ensina habilidades comunicativas alternativas (como mandos vocais ou comunicação aumentativa/alternativa), autonomia e regulação por meio de ensino estruturado e naturalístico centrado na dignidade da pessoa."
        }
      ]
    },

    myths: [
      {
        myth: "O Behaviorismo nega a existência de emoções, pensamentos e consciência, tratando humanos como robôs.",
        reality: "Essa crítica aplica-se no máximo ao behaviorismo metodológico antigo de Watson (1913). No Behaviorismo Radical de Skinner (1945, 1974), pensamentos, sentimentos e autoconhecimento existem e são fundamentais na clínica — apenas são compreendidos como comportamentos encobertos modulados pela história de vida, e não como causas místicas separadas do ambiente."
      },
      {
        myth: "Análise do Comportamento é sinônimo de adestramento com balas, castigos e manipulação.",
        reality: "Skinner foi um dos maiores críticos científicos da punição justamente por seus efeitos colaterais nocivos (ansiedade, evasão e agressividade). Na clínica contemporânea (TAC, FAP, ABA ética), o foco é compreender funções, construir reforçadores naturais e ampliar a liberdade e a autonomia do sujeito."
      },
      {
        myth: "A terapia comportamental ignora a relação terapêutica e a história de vida do paciente.",
        reality: "A história ontogenética de aprendizagem é o próprio núcleo da formulação de caso comportamental, e vertentes como a FAP (Kohlenberg & Tsai) colocam o vínculo terapêutico autêntico e intenso no centro absoluto do processo de mudança."
      }
    ],

    critiquesAndDebates: "O Behaviorismo protagonizou alguns dos debates mais marcantes da história da Psicologia moderna. Em 1959, o linguista Noam Chomsky publicou uma célebre resenha crítica ao livro 'Verbal Behavior' (1957) de Skinner, argumentando que a criatividade gramatical humana exigiria estruturas inatas específicas e não seria explicável apenas por condicionamento operante — debate respondido posteriormente por analistas do comportamento (como Kenneth MacCorquodale, 1970) e pela pesquisa contemporânea sobre equivalência de estímulos (Murray Sidman) e Teoria dos Quadros Relacionais (RFT). A Revolução Cognitiva também criticou modelos comportamentais estritos por subestimarem arquiteturas representacionais e processos neurocognitivos internos. No campo aplicado, pessoas autistas adultas e defensores da neurodiversidade levantaram críticas éticas legítimas contra práticas históricas rígidas, aversivas ou voltadas à camuflagem forçada em programas mal conduzidos de ABA, impulsionando uma profunda reforma contemporânea rumo a uma ABA compassiva, centrada no assentimento e no bem-estar. Finalmente, discute-se continuamente como articular a análise das contingências individuais a macrocontingências políticas, econômicas e culturais que produzem sofrimento em larga escala.",

    studyQuestions: [
      "Qual é a diferença filosófica fundamental entre o Behaviorismo Metodológico de Watson e o Behaviorismo Radical de Skinner quanto aos eventos privados (pensamentos e emoções)?",
      "Por que, na Análise Funcional (ABC), duas pessoas com o mesmo comportamento observável (mesma topografia) podem precisar de intervenções clínicas completamente diferentes?",
      "De que modo a distinção entre comportamento modelado por contingências e comportamento governado por regras ajuda a compreender a rigidez e o sofrimento clínico em adultos?"
    ],

    references: {
      books: [
        "Skinner, B. F. (1953). Science and human behavior. Macmillan.",
        "Skinner, B. F. (1957). Verbal behavior. Appleton-Century-Crofts.",
        "Skinner, B. F. (1974). About behaviorism. Alfred A. Knopf.",
        "Bandura, A. (1977). Social learning theory. Prentice-Hall.",
        "Kohlenberg, R. J., & Tsai, M. (1991). Functional Analytic Psychotherapy: Creating intense and curative therapeutic relationships. Plenum Press."
      ],
      articles: [
        "Watson, J. B. (1913). Psychology as the behaviorist views it. Psychological Review, 20(2), 158–177.",
        "Skinner, B. F. (1945). The operational analysis of psychological terms. Psychological Review, 52(5), 270–277.",
        "Baer, D. M., Wolf, M. M., & Risley, T. R. (1968). Some current dimensions of applied behavior analysis. Journal of Applied Behavior Analysis, 1(1), 91–97.",
        "Skinner, B. F. (1981). Selection by consequences. Science, 213(4507), 501–504."
      ]
    }
  });

  /* =====================================================================
   * 5. PSICOLOGIA HUMANISTA, GESTALT & EXISTENCIAL
   * ===================================================================== */
  registerArea({
    id: "humanismo",
    tagline: "O curioso paradoxo é que quando me aceito exatamente como sou, então posso mudar.",
    summary: "O campo Humanista, Fenomenológico-Existencial e da Gestalt-Terapia consolidou-se como a chamada 'Terceira Força' da Psicologia, propondo uma compreensão do ser humano irredutível tanto ao determinismo pulsional quanto ao mecanicismo ambiental. Em vez de priorizar rótulos diagnósticos ou técnicas padronizadas, coloca no centro a experiência vivida em primeira pessoa, a liberdade situada, a responsabilidade, o encontro autêntico e a busca de sentido. Engloba tradições ricas e distintas — como a Abordagem Centrada na Pessoa de Carl Rogers, a Psicologia da Autorrealização de Abraham Maslow, a Gestalt-Terapia de Fritz e Laura Perls, a Logoterapia de Viktor Frankl e a Daseinsanalyse inspirada em Heidegger. Na clínica, o vínculo genuíno e a ampliação da consciência no aqui-e-agora abrem caminho para autenticidade e transformação.",

    epistemology: {
      origin: "Este grande campo articulou-se a partir de duas matrizes históricas que convergiram em meados do século XX: a tradição filosófica fenomenológico-existencial europeia (anos 1920–1940) e o movimento da Psicologia Humanista norte-americana (anos 1950–1960). Na Europa, a fenomenologia de Edmund Husserl (retorno às 'coisas mesmas' e suspensão de juízos prévios pela epoché) e a ontologia existencial de Martin Heidegger ('Ser e Tempo', 1927) inspiraram psiquiatras como Ludwig Binswanger e Medard Boss a fundar a Daseinsanalyse, enquanto o neurologista e psiquiatra vienense Viktor Frankl forjava a Logoterapia — consolidada após sua sobrevivência aos campos de concentração nazistas em 'Em Busca de Sentido' (1946). Nos Estados Unidos, em reação ao que percebiam como o pessimismo determinista da psicanálise ortodoxa e o reducionismo mecanicista do behaviorismo clássico, Abraham Maslow ('A Theory of Human Motivation', 1943; 'Motivation and Personality', 1954), Carl Rogers ('Counseling and Psychotherapy', 1942; 'On Becoming a Person', 1961), Rollo May e Charlotte Bühler organizaram a 'Terceira Força' da Psicologia, fundando a Associação Americana de Psicologia Humanista em 1961. Paralelamente, Fritz Perls, Laura Perls e Paul Goodman publicaram em 1951 a obra fundadora 'Gestalt Therapy: Excitement and Growth in the Human Personality', sintetizando psicologia da Gestalt, fenomenologia, psicanálise dissidente, holismo de Kurt Goldstein e filosofia oriental.",
      historicalContext: "Ao longo das décadas seguintes, cada vertente desse campo amadureceu epistemologicamente e desenvolveu pesquisas e clínicas próprias. Carl Rogers revolucionou a pesquisa científica em psicoterapia ao gravar e transcrever sessões completas pela primeira vez, formulando em 1957 as 'Condições Necessárias e Suficientes da Mudança Terapêutica da Personalidade' (empatia, congruência e aceitação positiva incondicional) e expandindo a Abordagem Centrada na Pessoa (ACP) para educação, grupos de encontro e mediação de conflitos internacionais. A Gestalt-Terapia, após uma fase intensamente teatral e contracultural nos anos 1960 em Esalen, aprofundou sua rigorosa base fenomenológica e dialógica (inspirada em Martin Buber — relação Eu-Tu) com autores como Erving e Miriam Polster, Joseph Zinker, Gary Yontef e Jorge Ponciano Ribeiro no Brasil. No eixo existencial, Rollo May e Irvin Yalom ('Existential Psychotherapy', 1980) sistematizaram o enfrentamento clínico das quatro preocupações últimas da existência (morte, liberdade, isolamento e falta de sentido), enquanto a Daseinsanalyse manteve diálogo estreito com a filosofia heideggeriana. Contemporaneamente, pesquisas empíricas rigorosas sobre terapias humanistas-experienciais — incluindo a Terapia Focada nas Emoções (EFT individual) de Leslie Greenberg e as metanálises de Robert Elliott (2018) sobre empatia — confirmaram o peso decisivo da relação terapêutica e da experiência emocional nos desfechos clínicos.",
      objectAndPurpose: "O objeto de estudo das abordagens humanistas, gestálticas e existenciais é a experiência subjetiva vivida (vivência intencional), os modos singulares de ser-no-mundo, o processo de contato na fronteira organismo-ambiente e a construção de sentidos diante da finitude e da liberdade. O ser humano é concebido como um ser aberto, inacabado, intencional e relacional, dotado de potencial criativo e capaz de posicionar-se frente às suas circunstâncias biológicas, históricas e sociais — nunca um objeto totalmente determinado do exterior. A saúde psicológica não é a perfeição estática, mas a fluidez existencial: congruência entre o que se sente e o que se expressa (Rogers), ajustamento criativo no contato com o mundo (Gestalt) e abertura responsável para escolhas com sentido (Frankl e Daseinsanalyse). O sofrimento instala-se na cristalização dos modos de existir — incongruência imposta por condições de valor, interrupções rígidas do contato, restrição das possibilidades de ser ou vazio existencial. A finalidade clínica é oferecer um encontro humano autêntico que permita ao cliente ampliar sua consciência (awareness), apropriar-se de suas escolhas e retomar seu movimento singular de crescimento."
    },

    authors: [
      {
        name: "Carl Ransom Rogers",
        period: "1902–1987",
        landmarkWorks: "Client-Centered Therapy (1951); On Becoming a Person (1961); A Way of Being (1980)",
        contribution: "Psicólogo norte-americano criador da Abordagem Centrada na Pessoa (ACP) e um dos maiores pioneiros da pesquisa empírica sobre o processo psicoterapêutico. Postulou a Tendência Atualizante — impulso organísmico construtivo rumo à diferenciação e ao crescimento — e demonstrou que a mudança terapêutica floresce sob três atitudes facilitadoras do terapeuta: empatia, congruência (autenticidade) e consideração positiva incondicional. Substituiu o termo 'paciente' por 'cliente' para afirmar a autonomia e a agência do sujeito sobre o próprio processo."
      },
      {
        name: "Abraham Harold Maslow",
        period: "1908–1970",
        landmarkWorks: "Motivation and Personality (1954); Toward a Psychology of Being (1962)",
        contribution: "Um dos principais articuladores intelectuais da Psicologia Humanista ('Terceira Força'), deslocou o foco exclusivo da psicopatologia para o estudo da motivação humana plena e da saúde psicológica. Formulou a célebre hierarquia das necessidades humanas (fisiológicas, segurança, pertencimento/amor, estima e autorrealização), diferenciando motivações de deficiência (D-motivações) de motivações de crescimento ou Ser (B-motivações). Investigou as experiências de pico e a autotranscendência, inspirando décadas de pesquisas em bem-estar e psicologia organizacional e clínica."
      },
      {
        name: "Fritz Perls (e Laura Perls)",
        period: "1893–1970 (Laura: 1905–1990)",
        landmarkWorks: "Ego, Hunger and Aggression (1942); Gestalt Therapy: Excitement and Growth in the Human Personality (com Hefferline & Goodman, 1951)",
        contribution: "Psiquiatra e psicanalista alemão que, em parceria intelectual decisiva com Laura Perls e Paul Goodman, fundou a Gestalt-Terapia. Articulou a psicologia da percepção (figura-fundo), o método fenomenológico, a teoria organísmica e o existencialismo numa clínica focada na experiência imediata do aqui-e-agora e na ampliação da awareness. Descreveu o processo de contato na fronteira organismo-ambiente, os ajustamentos criativos, as gestalts abertas (assuntos inacabados) e os mecanismos de interrupção do contato."
      },
      {
        name: "Viktor Emil Frankl",
        period: "1905–1997",
        landmarkWorks: "Em Busca de Sentido (1946/2008); Psicoterapia e Sentido da Vida (1946); A Vontade de Sentido (1969)",
        contribution: "Neurologista e psiquiatra austríaco fundador da Logoterapia e Análise Existencial — conhecida como a Terceira Escola Vienense de Psicoterapia (após Freud e Adler). Postulou que a força motivacional primária do ser humano não é o prazer nem o poder, mas a vontade de sentido, realizável através de valores de criação, vivência e atitude diante do sofrimento inevitável. Descreveu o vazio existencial (e a 'neurose dominical') e criou técnicas clínicas originais como a intenção paradoxal e a derreflexão."
      },
      {
        name: "Irvin D. Yalom",
        period: "1931–",
        landmarkWorks: "The Theory and Practice of Group Psychotherapy (1970); Existential Psychotherapy (1980); Quando Nietzsche Chorou (1992)",
        contribution: "Psiquiatra norte-americano que se tornou a maior referência contemporânea em Psicoterapia Existencial e psicoterapia de grupo. Em 'Existential Psychotherapy' (1980), estruturou a clínica existencial ao redor de quatro preocupações últimas inerentes à condição humana: morte, liberdade (e responsabilidade), isolamento existencial e falta de sentido. Valorizou o encontro autêntico no aqui-e-agora da relação terapêutica ('é a relação que cura') e a transparência cuidadosa do terapeuta como companheiro de viagem."
      }
    ],

    deepConcepts: [
      {
        term: "Tendência Atualizante e as Condições Facilitadoras (Rogers)",
        shortPlain: "Para Carl Rogers, todo ser vivo possui uma tendência inata ao crescimento e à realização, que pode ser bloqueada por ambientes julgadores. Empatia, congruência e aceitação positiva incondicional recriam o clima seguro para essa retomada.",
        deepAnalysis: "Em seu artigo clássico 'The Necessary and Sufficient Conditions of Therapeutic Personality Change' (1957) e em 'On Becoming a Person' (1961), Carl Rogers formulou a tese revolucionária de que a eficácia da psicoterapia não depende de diagnósticos sofisticados ou técnicas diretivas, mas da qualidade relacional do encontro. O alicerce antropológico da ACP é a Tendência Atualizante: uma força motivacional organísmica direcionada à manutenção, diferenciação e desenvolvimento pleno das potencialidades do sujeito. Quando a criança só recebe afeto mediante 'condições de valor' ('só te amo se você for obediente e nunca sentir raiva'), ela distorce ou nega sua experiência organísmica real para preservar o vínculo, gerando incongruência entre o Self real (experiência vivida) e o Self idealizado. Na psicoterapia, o terapeuta oferece três atitudes integradas — Congruência (autenticidade e transparência interna), Consideração Positiva Incondicional (acolhimento sem julgamentos morais ou exigências de desempenho) e Compreensão Empática acurada (entrar no quadro de referência interno do cliente 'como se' fosse seu, sem jamais perder o 'como se') — que, quando percebidas pelo cliente, dissolvem defesas e permitem o reencontro consigo mesmo.",
        clinicalOrPracticalIllustration: "Um cliente que sempre reprimiu sua tristeza por ouvir na infância que 'chorar é fraqueza' encontra na sessão um espaço livre de julgamento e conselhos apressados; ao sentir-se genuinamente compreendido, entra em contato com sua dor real e descobre o que verdadeiramente deseja mudar."
      },
      {
        term: "Hierarquia das Necessidades e Autorrealização (Maslow)",
        shortPlain: "Maslow organizou as motivações humanas desde necessidades básicas de sobrevivência e pertencimento até a busca por autorrealização e sentido. Ele diferenciou agir por carência (motivações-D) de agir por plenitude e criação (motivações-B).",
        deepAnalysis: "Publicado originalmente em 'A Theory of Human Motivation' (1943) e ampliado em 'Motivation and Personality' (1954), o modelo de Abraham Maslow descreveu a motivação humana de forma holística e dinâmica, rejeitando a ideia de que somos movidos apenas por redução de tensões biológicas. Maslow organizou cinco níveis de necessidades preponderantes: fisiológicas, segurança, amor/pertencimento, estima (autoestima e reconhecimento) e autorrealização — acrescentando em seus escritos tardios a autotranscendência (dedicação a causas que ultrapassam o próprio ego). Diferentemente da versão simplificada de uma 'pirâmide rígida' (imagem que Maslow jamais desenhou em seus textos originais), o autor destacou que essas necessidades coexistem em graus variados e podem inverter-se conforme cultura e valores individuais. Sua distinção mais fecunda é entre necessidades de deficiência (D-motivações, movidas pela falta e pelo alívio) e necessidades de crescimento ou do Ser (B-motivações, ligadas à verdade, beleza, justiça e criatividade), frequentemente vividas em 'experiências de pico' de intensa presença e unidade.",
        clinicalOrPracticalIllustration: "Uma profissional que alcançou estabilidade financeira e reconhecimento (estima) procura terapia sentindo um vazio inesperado: suas necessidades de deficiência estão supridas, mas ela ainda não encontrou espaços de expressão criativa e propósito alinhados à sua autorrealização."
      },
      {
        term: "Awareness, Ciclo de Contato e Teoria Paradoxal da Mudança (Gestalt)",
        shortPlain: "Na Gestalt-Terapia, awareness é a consciência viva, corporal e integrada do que acontece no aqui-e-agora. Paradoxalmente, a mudança autêntica acontece quando nos tornamos plenamente quem somos, e não quando tentamos forçar ser quem não somos.",
        deepAnalysis: "Em 'Gestalt Therapy' (1951), Fritz Perls, Laura Perls e Paul Goodman redefiniram a psicologia a partir do campo organismo-ambiente: a experiência organiza-se dinamicamente na relação figura-fundo conforme emergem necessidades dominantes que buscam fechamento (gestalt) através do contato. A awareness designa o processo contínuo de perceber-se por inteiro — sensações corporais, emoções, pensamentos e ambiente — no momento presente, sem dissociar mente e corpo. Quando experiências dolorosas não puderam ser assimiladas no passado, formam-se 'gestalts abertas' (assuntos inacabados) e ajustamentos defensivos cristalizados que interrompem o ciclo do contato, tais como introjeção (engolir regras alheias sem digerir), projeção, retroflexão (voltar contra si o que faria ao outro), confluência (perder limites próprios) e deflexão (desviar do contato direto). Como sintetizou Arnold Beisser em sua clássica Teoria Paradoxal da Mudança (1970), a transformação genuína ocorre não pela coerção contra si mesmo, mas quando a pessoa entra em contato pleno com sua experiência atual — aceitando onde está para poder mover-se com liberdade.",
        clinicalOrPracticalIllustration: "Um cliente diz 'eu não estou com raiva', enquanto cerra os punhos e tensiona a mandíbula (retroflexão). O gestalt-terapeuta convida-o gentilmente a observar o que acontece em suas mãos e respiração agora, ampliando sua awareness corporal até que ele reconheça sua indignação contida."
      },
      {
        term: "Método Fenomenológico e Daseinsanalyse (Husserl, Heidegger & Boss)",
        shortPlain: "A fenomenologia propõe suspender rótulos e teorias prévias (epoché) para descrever como o mundo aparece à consciência do sujeito. Na Daseinsanalyse, o humano é visto como Dasein — um ser-aí sempre em relação aberta com o mundo.",
        deepAnalysis: "Fundamentada na fenomenologia filosófica de Edmund Husserl e na analítica existencial de Martin Heidegger ('Ser e Tempo', 1927), a Daseinsanalyse (desenvolvida clinicamente por Ludwig Binswanger e, em colaboração direta com Heidegger nos Seminários de Zollikon, por Medard Boss) opera uma crítica radical à separação moderna entre sujeito encapsulado e mundo externo. O método fenomenológico exige a epoché (redução fenomenológica): o terapeuta coloca entre parênteses preconceitos diagnósticos, teorias causais explicativas e juízos morais para descrever rigorosamente o fenômeno tal como ele se mostra na experiência vivida do cliente. Para Heidegger e Boss, o ser humano é Dasein ('ser-aí'): não uma coisa ou aparelho psíquico fechado com 'conteúdos internos', mas uma abertura luminosa que existe essencialmente como ser-no-mundo, ser-com-os-outros e ser-para-a-morte, atravessado pela temporalidade e pelo cuidado (Sorge). O adoecimento psíquico é compreendido como um estreitamento ou privação das possibilidades livres de corresponder aos apelos do mundo, e não como defeito mecânico de um órgão mental.",
        clinicalOrPracticalIllustration: "Diante de uma pessoa em crise de pânico que relata 'o espaço inteiro parece fechar sobre mim', o terapeuta daseinsanalítico não traduz de imediato a fala para um conceito oculto, mas descreve e explora com ela como sua espacialidade, temporalidade e relação de confiança com o mundo se restringiram."
      },
      {
        term: "Vontade de Sentido, Vazio Existencial e Liberdade (Frankl)",
        shortPlain: "Viktor Frankl propôs que a busca por sentido é a principal motivação humana e que sua frustração gera o vazio existencial. Mesmo sob circunstâncias extremas, preservamos a liberdade interior de escolher nossa atitude diante do destino.",
        deepAnalysis: "Nascida na Viena dos anos 1930 e testada na experiência limite dos campos de concentração nazistas relatada em 'Em Busca de Sentido' (1946), a Logoterapia de Viktor Frankl concebe o ser humano em três dimensões integradas: somática (corpo), psíquica (emoções e condicionamentos) e noética (dimensão espiritual/existencial de liberdade, responsabilidade, valores e autotranscendência). A dimensão noética não adoece da mesma forma que o corpo ou a psique; ela permite o 'autodistanciamento' (inclusive pelo senso de humor) e a 'autotranscendência' — a capacidade de sair de si em direção a uma tarefa ou a alguém que se ama. Quando o ser humano perde vínculos com valores e tradições sem construir sentidos singulares, surge o vazio existencial (tédio crônico, apatia e 'neurose dominical'), frequentemente compensado por consumismo, dependência química ou depressão noogênica. Para Frankl, o sentido não é inventado arbitrariamente, mas descoberto concretamente em cada situação da vida por três vias: valores criativos (o que oferecemos ao mundo), valores vivenciais (o que recebemos da beleza, da cultura e do amor) e valores de atitude (a postura digna que assumimos frente a um sofrimento inevitável).",
        clinicalOrPracticalIllustration: "Um paciente aposentado recentemente cai em apatia profunda nos fins de semana ('neurose dominical'). Em logoterapia, ele não busca distrações passageiras, mas redescobre causas concretas em que sua experiência de vida ainda é única e necessária, como mentoria comunitária e novos vínculos."
      },
      {
        term: "As Quatro Preocupações Últimas da Existência (Irvin Yalom)",
        shortPlain: "Irvin Yalom identificou quatro dilemas inevitáveis da condição humana: morte, liberdade, isolamento existencial e falta de sentido. Boa parte da angústia clínica nasce de nossas defesas contra encarar essas verdades.",
        deepAnalysis: "Em sua obra monumental 'Existential Psychotherapy' (1980), Irvin Yalom articulou a tradição filosófica existencial europeia (Kierkegaard, Nietzsche, Sartre, Camus, Heidegger) à prática psicoterapêutica contemporânea. Diferentemente das terapias centradas em pulsões reprimidas ou distorções cognitivas isoladas, a psicoterapia existencial investiga o conflito fundamental entre o ser humano e os 'dados inevitáveis' da existência: (1) Morte — a tensão entre a consciência da finitude e o desejo de continuar existindo; (2) Liberdade — o vertiginoso reconhecimento de que não há um roteiro externo pronto e somos responsáveis pela autoria de nossa própria vida; (3) Isolamento existencial — o abismo intransponível de que, por mais íntimos que sejam nossos vínculos, nascemos e morremos sozinhos; e (4) Falta de sentido — a necessidade de criar propósito coerente em um universo que não entrega respostas prontas. Para Yalom, sintomas neuróticos e dependências afetivas frequentemente funcionam como defesas rígidas contra essas angústias ontológicas; enfrentá-las com coragem na relação terapêutica ('aqui-e-agora') desperta não desespero, mas maior vitalidade, autenticidade e amor maduro.",
        clinicalOrPracticalIllustration: "Após sobreviver a um diagnóstico grave, um paciente entra em angústia intensa ao perceber quantos anos adiou sonhos pessoais para agradar terceiros. Encarar a finitude em terapia (preocupação com a morte e a liberdade) funciona como catalisador de escolhas existenciais corajosas."
      }
    ],

    methodology: {
      settingAndStance: "O setting humanista, gestáltico e existencial prioriza o encontro horizontal de pessoa para pessoa (relação Eu-Tu de Martin Buber), evitando a distância hierárquica do terapeuta como 'especialista que conserta um objeto'. As sessões costumam ser abertas, fluidas e centradas na experiência presente do cliente, sem roteiros rígidos ou tarefas padronizadas obrigatórias. A postura clínica articula redução fenomenológica (epoché), empatia profunda, autenticidade (congruência) e atenção sensível ao corpo, ao tom de voz e ao modo como o cliente estabelece contato na própria sessão. O vínculo terapêutico não é apenas o 'pano de fundo' para aplicar técnicas, mas o próprio solo transformador onde novas formas de existir são experimentadas.",
      coreTechniques: [
        {
          name: "Escuta Empática e Reflexão de Sentimentos (ACP)",
          howItWorks: "O terapeuta acompanha cuidadosamente o fluxo experiencial do cliente, refletindo não apenas suas palavras literais, mas os afetos sutis e significados implícitos. Longe de ser repetição mecânica, essa devolução sensível ajuda o cliente a simbolizar emoções difusas e escutar sua própria verdade organísmica."
        },
        {
          name: "Experimentos no Aqui-e-Agora e Cadeira Vazia (Gestalt)",
          howItWorks: "Propostas vivenciais co-construídas na hora — como focalizar uma postura corporal, amplificar um gesto ou dialogar na técnica da Cadeira Vazia com uma pessoa ausente ou com uma polaridade interna (ex.: parte crítica vs. parte vulnerável). Visam transformar falas abstratas sobre o passado em experiência viva e fechamento de gestalts abertas."
        },
        {
          name: "Descrição Fenomenológica e Questionamento Existencial",
          howItWorks: "Em vez de perguntar 'por quê?' (que convida à racionalização intelectual), o terapeuta investiga 'o quê?' e 'como?' ('como você sente isso no corpo agora?', 'o que essa escolha protege ou fecha na sua vida?'). Favorece a apropriação da liberdade e da responsabilidade pessoal."
        },
        {
          name: "Intenção Paradoxal e Derreflexão (Logoterapia)",
          howItWorks: "Na intenção paradoxal, usada em ansiedade antecipatória e fobias, convida-se o paciente a desejar com humor exatamente o sintoma que teme (ex.: tentar suar o máximo possível), quebrando o círculo vicioso do medo do medo. Na derreflexão, desloca-se a hiperatenção ansiosa de si mesmo (como na insônia) para valores e tarefas significativas externas."
        }
      ],
      ethicalBoundaries: "A rejeição a rótulos psicopatológicos reducionistas não autoriza o terapeuta humanista ou existencial a ignorar a gravidade clínica de quadros como depressão severa com risco suicida, mania, psicoses agudas ou demandas neurológicas que exigem cuidado interdisciplinar e avaliação psiquiátrica. Na Gestalt-Terapia, experimentos emocionais intensos (como a Cadeira Vazia) jamais devem ser aplicados de forma abrupta, exibicionista ou sem suporte suficiente de campo e vínculo, sob risco de retraumatização. A autenticidade (congruência) do terapeuta nunca significa desabafo pessoal ou inversão de papéis: qualquer autorrevelação deve estar estritamente a serviço do processo e do bem-estar ético do cliente."
    },

    branches: [
      { name: "ACP — Abordagem Centrada na Pessoa (Carl Rogers)", desc: "Tendência atualizante, empatia, congruência, aceitação positiva incondicional e incongruência do Self.", levelId: "hum-teoria-rogers-maslow" },
      { name: "Psicologia Humanista — Abraham Maslow", desc: "Hierarquia das necessidades, motivações-D vs. motivações-B, autorrealização e experiências de pico.", levelId: "hum-teoria-maslow" },
      { name: "Gestalt-Terapia (Fritz & Laura Perls)", desc: "Aqui-e-agora, awareness, figura-fundo, ciclo de contato, mecanismos de bloqueio e Teoria Paradoxal da Mudança.", levelId: "hum-teoria-gestalt-fenom" },
      { name: "Fenomenologia & Daseinsanalyse", desc: "Husserl (epoché), Heidegger (Dasein), Binswanger, Medard Boss e compreensão do ser-no-mundo.", levelId: "hum-teoria-dasein" },
      { name: "Logoterapia (Frankl) & Existencial (Yalom)", desc: "Vontade de sentido, vazio existencial, liberdade, responsabilidade e preocupações últimas.", levelId: "hum-teoria-existencial" }
    ],

    everydayExample: {
      title: "Na prática: A crise de autenticidade diante das expectativas alheias",
      scenario: "Camila, 27 anos, seguiu a carreira escolhida pela família, cumpre todas as metas e parece bem-sucedida para todos, mas sente uma angústia silenciosa aos domingos e a sensação crescente de estar 'vivendo a vida de outra pessoa'.",
      breakdown: [
        "1. Incongruência e condições de valor (ACP): Camila percebe que internalizou a condição de valor 'só mereço orgulho e afeto se nunca decepcionar meus pais', desconectando-se de sua avaliação organísmica real.",
        "2. Interrupção do contato (Gestalt): Ela reconhece uma introjeção rígida ('engoliu' inteira a expectativa familiar sem mastigar se fazia sentido para si) e usa a awareness em sessão para escutar o peso físico dessa submissão.",
        "3. Vazio existencial e liberdade (Frankl & Yalom): No espaço terapêutico seguro, encara a angústia da liberdade — perceber que agradar a todos a protegia do risco de escolher por conta própria e frustrar alguém.",
        "4. Movimento autêntico: Sem precisar romper agressivamente com a família, Camila começa a fazer escolhas profissionais e cotidianas mais congruentes com seus valores genuínos, recuperando vitalidade e sentido."
      ]
    },

    clinicalView: {
      title: "Compreensão Clínica do Sofrimento Psíquico",
      items: [
        {
          label: "Incongruência do Self e Autoestima Frágil",
          text: "Na perspectiva rogeriana, a baixa autoestima e a ansiedade crônica de desempenho nascem do abismo entre o Self real (o que o organismo genuinamente sente e necessita) e um Self ideal moldado por condições externas de valor. Quanto mais a pessoa tenta sustentar uma fachada aceitável, mais vulnerável se torna à crítica e ao esgotamento. A aceitação positiva incondicional na terapia permite internalizar um olhar autêntico e autoacolhedor."
        },
        {
          label: "Vazio Existencial, Tédio e Depressão Noogênica",
          text: "Frankl diferenciou depressões com forte componente biológico ou reativo das crises noogênicas geradas pela frustração da vontade de sentido. Em sociedades hiperconectadas e orientadas ao desempenho, muitas pessoas sofrem não por falta de meios para viver, mas por falta de um 'para quê' viver. A escuta existencial ajuda a reconectar o sujeito a projetos criativos, vínculos genuínos e valores escolhidos com responsabilidade."
        },
        {
          label: "Luto, Finitude e Ajustamento Criativo",
          text: "Perdas graves confrontam abruptamente o ser humano com a finitude e rompem o mundo presumido. Em vez de patologizar a dor legítima do luto ou apressar sua 'superação', o cuidado fenomenológico-existencial sustenta presença compassiva diante do indizível, favorecendo o fechamento de gestalts inacabadas e a lenta construção de novos sentidos possíveis após a perda."
        }
      ]
    },

    myths: [
      {
        myth: "A Psicologia Humanista é apenas 'abraço, conversa amigável e otimismo ingênuo' sem base teórica ou científica.",
        reality: "Carl Rogers foi um dos fundadores da pesquisa empírica moderna em psicoterapia, e metanálises rigorosas contemporâneas (como Elliott et al., 2018) comprovam que empatia, congruência e psicoterapias humanistas-experienciais produzem resultados clínicos robustos e equivalentes aos de outras abordagens reconhecidas."
      },
      {
        myth: "Abordagens humanistas e existenciais ignoram o sofrimento trágico, a maldade ou os limites sociais reais.",
        reality: "Pelo contrário: autores como Viktor Frankl (sobrevivente de Auschwitz), Rollo May, Medard Boss e Irvin Yalom enfrentam diretamente a tragédia, a culpa, a finitude, o isolamento e a dor inevitável — defendendo não um otimismo ingênuo, mas a coragem lúcida diante da condição humana."
      },
      {
        myth: "Na abordagem centrada na pessoa, o terapeuta é passivo e só repete a última frase que o cliente disse.",
        reality: "A escuta empática rogeriana é altamente ativa, disciplinada e exigente: requer presença integral, precisão fenomenológica para captar nuances emocionais ainda mal formuladas e autenticidade genuína — jamais repetição mecânica em estilo 'papagaio'."
      }
    ],

    critiquesAndDebates: "O campo Humanista, Gestáltico e Existencial enfrenta debates ricos sobre epistemologia, política e pesquisa clínica. Uma crítica histórica recorrente — formulada tanto por psicólogos sociais críticos quanto por pensadores europeus — aponta que certas vertentes norte-americanas dos anos 1960 (como leituras simplificadas da autorrealização em Maslow) carregavam um viés individualista e otimista demais, correndo o risco de subestimar condicionantes estruturais como pobreza, racismo, patriarcado e desigualdade material. Pesquisadores positivistas também questionaram a operacionalização empírica de conceitos filosóficos densos como 'tendência atualizante', 'Dasein' ou 'vontade de sentido', bem como o menor volume de ensaios clínicos randomizados específicos para a Daseinsanalyse ou a Gestalt clássica em comparação à TCC. Em contrapartida, a pesquisa contemporânea sobre fatores comuns e terapias experienciais (Elliott et al., 2018; Greenberg) demonstrou que as variáveis relacionais descobertas por Rogers estão entre os preditores mais fortes de sucesso em todas as psicoterapias, enquanto correntes críticas latino-americanas vêm articulando fenomenologia, existência e compromisso ético-político com realidades vulnerabilizadas.",

    studyQuestions: [
      "Como as três atitudes facilitadoras propostas por Carl Rogers (1957) atuam juntas para reduzir a incongruência entre Self real e Self ideal?",
      "Explique a Teoria Paradoxal da Mudança na Gestalt-Terapia (Beisser) e dê um exemplo concreto de como a ampliação da awareness difere da tentativa forçada de autocontrole.",
      "Qual a diferença entre abordar a angústia humana como sintoma a ser rapidamente silenciado e compreendê-la, na perspectiva de Frankl, Heidegger e Yalom, como apelo existencial ligado à liberdade e ao sentido?"
    ],

    references: {
      books: [
        "Rogers, C. R. (1961). On becoming a person: A therapist's view of psychotherapy. Houghton Mifflin.",
        "Maslow, A. H. (1954). Motivation and personality. Harper & Row.",
        "Perls, F., Hefferline, R. F., & Goodman, P. (1951). Gestalt therapy: Excitement and growth in the human personality. Julian Press.",
        "Frankl, V. E. (1946/2008). Em busca de sentido: Um psicólogo no campo de concentração. Vozes / Sinodal.",
        "Yalom, I. D. (1980). Existential psychotherapy. Basic Books."
      ],
      articles: [
        "Maslow, A. H. (1943). A theory of human motivation. Psychological Review, 50(4), 370–396.",
        "Rogers, C. R. (1957). The necessary and sufficient conditions of therapeutic personality change. Journal of Consulting Psychology, 21(2), 95–103.",
        "Rogers, C. R. (1975). Empathic: An unappreciated way of being. The Counseling Psychologist, 5(2), 2–10.",
        "Elliott, R., Bohart, A. C., Watson, J. C., & Murphy, D. (2018). Therapist empathy and client outcome: An updated meta-analysis. Psychotherapy, 55(4), 399–410."
      ]
    }
  });

  /* =====================================================================
   * 6. PSICOLOGIA ANALÍTICA / JUNGUIANA
   * ===================================================================== */
  registerArea({
    id: "jung",
    tagline: "Quem olha para fora sonha; quem olha para dentro desperta.",
    summary: "A Psicologia Analítica, fundada pelo psiquiatra suíço Carl Gustav Jung no início do século XX, compreende a psique como um sistema vivo, simbólico e autorregulador orientado não apenas pelo passado, mas por um propósito de desenvolvimento contínuo chamado Individuação. Além do inconsciente pessoal (onde residem complexos e memórias reprimidas), Jung postulou o Inconsciente Coletivo, camada profunda compartilhada pela espécie humana e estruturada por padrões universais — os Arquétipos. Na clínica junguiana, sintomas, crises existenciais e sonhos não são meros erros a suprimir, mas mensagens compensatórias que convidam o sujeito a integrar sua Sombra e flexibilizar sua Persona rumo à totalidade do Self. Hoje, o campo se desdobra nas escolas clássica, desenvolvimentista (Fordham) e arquetípica (Hillman), além de dialogar com a arte, a mitologia e a clínica contemporânea.",

    epistemology: {
      origin: "A Psicologia Analítica nasceu em Zurique, na Suíça, entre 1900 e 1913, a partir da prática psiquiátrica de Carl Gustav Jung no célebre Hospital Burghölzli sob a direção de Eugen Bleuler e de seu intenso encontro — e posterior ruptura — com Sigmund Freud. Antes mesmo de conhecer Freud pessoalmente (1907), Jung já havia conquistado reconhecimento científico internacional com o Teste de Associação de Palavras (1904–1910), fornecendo evidência experimental para a existência dos complexos emocionalmente carregados. A colaboração estreita entre ambos, que levou Jung à presidência da Associação Psicanalítica Internacional (IPA), entrou em crise teórica e pessoal irreversível em 1912–1913 com a publicação de 'Símbolos da Transformação': Jung recusou a redução da libido à energia exclusivamente sexual, ampliando-a como energia psíquica geral, e propôs uma leitura prospectiva (finalista) do inconsciente e da fantasia em pacientes psicóticos. Após o rompimento, Jung atravessou entre 1913 e 1917 um período de profundo confronto com o próprio inconsciente — registrado no célebre 'Livro Vermelho' (Liber Novus) — que gerou a matriz de toda sua obra madura, consolidada em 'Tipos Psicológicos' (1921) e nos estudos sobre arquétipos, individuação e alquimia.",
      historicalContext: "A obra junguiana evoluiu de seus estudos experimentais e tipológicos iniciais (anos 1900–1920) para uma investigação comparada monumental de mitologias, religiões orientais e ocidentais, contos de fadas e tratados alquímicos (anos 1930–1950), nos quais Jung reconheceu projeções simbólicas dos processos de transformação psicológica. Após sua morte em 1961, o campo pós-junguiano organizou-se segundo a influente classificação de Andrew Samuels em três grandes escolas complementares. A Escola Clássica (Zurique), liderada por colaboradoras diretas como Marie-Louise von Franz, Jolande Jacobi e Emma Jung, manteve o foco central no Self, nos sonhos, na amplificação simbólica de mitos e contos e no processo de individuação, especialmente na segunda metade da vida. A Escola Desenvolvimentista (Londres), fundada por Michael Fordham, articulou a psicologia analítica à clínica infantil, à psicanálise de relações objetais (Klein e Winnicott) e à teoria do apego, propondo o conceito de Self primário do bebê, os ciclos de deintegração/reintegração e o trabalho intenso com transferência e contratransferência. Já a Escola Arquetípica, criada por James Hillman ('Re-Visioning Psychology', 1975), propôs uma psicologia politéista e imaginal centrada na 'alma' (anima) e na riqueza das imagens em si mesmas ('fique com a imagem'), criticando interpretações literais ou excessivamente focadas no desenvolvimento linear do Ego. No Brasil, a médica Nise da Silveira revolucionou a psiquiatria e a clínica junguiana ao integrar arte, afeto e leitura simbólica no cuidado humanizado de pacientes psicóticos no Engenho de Dentro.",
      objectAndPurpose: "O objeto de estudo da Psicologia Analítica é a psique total — abarcando a consciência, o inconsciente pessoal e o inconsciente coletivo — compreendida como um sistema energético autorregulador que opera por polaridades dinâmicas e compensação simbólica. Sua concepção de ser humano integra causalidade passada e finalidade prospectiva (teleologia): o sujeito não é apenas produto de traumas infantis, mas um ser orientado para a realização de sua singularidade total (individuação) em diálogo criativo com o inconsciente e a cultura. A saúde psíquica corresponde ao equilíbrio dinâmico entre consciência e inconsciente, capaz de sustentar a tensão dos opostos sem cair em unilateralidade rígida, inflação egóica ou submissão absoluta à Persona. O sofrimento e a neurose surgem frequentemente como sinais de desequilíbrio unilateral — quando a consciência reprime conteúdos vitais na Sombra ou insiste em viver segundo máscaras que já não respondem à fase atual da vida. A finalidade clínica é ampliar a consciência, dialogar com os símbolos emergentes em sonhos e sintomas, integrar aspectos rejeitados e sustentar a jornada singular de individuação."
    },

    authors: [
      {
        name: "Carl Gustav Jung",
        period: "1875–1961",
        landmarkWorks: "Tipos Psicológicos (1921); Os Arquétipos e o Inconsciente Coletivo (1959); Memórias, Sonhos, Reflexões (1961)",
        contribution: "Psiquiatra suíço fundador da Psicologia Analítica, ampliou a psicologia profunda ao formular os conceitos de inconsciente coletivo, arquétipos, complexos, Persona, Sombra, Anima/Animus, Self, tipos psicológicos, sincronicidade e individuação. Desenvolveu uma metodologia clínica singular que combina diálogo face a face, análise compensatória dos sonhos, amplificação simbólica e imaginação ativa. Sua visão prospectiva do símbolo e da espiritualidade humana influenciou profundamente a psicoterapia, a arte, a antropologia e os estudos culturais."
      },
      {
        name: "Marie-Louise von Franz",
        period: "1915–1998",
        landmarkWorks: "A Interpretação dos Contos de Fadas (1970); Puer Aeternus (1970); Alquimia: Introdução ao Simbolismo e à Psicologia (1980)",
        contribution: "Filóloga e analista suíça, principal discípula e colaboradora direta de Jung durante quase três décadas e expoente máxima da Escola Clássica de Zurique. Demonstrou como contos de fadas populares expressam de forma mais pura e desnudada a anatomia dos processos arquetípicos da psique coletiva. Aprofundou o estudo clínico da Sombra, do arquétipo do Puer Aeternus (eterno adolescente), da alquimia simbólica e da função inferior nos tipos psicológicos."
      },
      {
        name: "Michael Fordham",
        period: "1905–1995",
        landmarkWorks: "New Developments in Analytical Psychology (1957); Children as Individuals (1969)",
        contribution: "Psiquiatra infantil e analista britânico fundador da Escola Desenvolvimentista pós-junguiana e primeiro editor do 'Journal of Analytical Psychology'. Preencheu a lacuna deixada por Jung sobre a primeira infância propondo que o recém-nascido já possui um Self primário original que se desenvolve por ciclos rítmicos de deintegração (abertura ao mundo e ao cuidador) e reintegração (assimilação interna). Aproximou a clínica junguiana da análise da transferência, da contratransferência sintônica e dos estudos contemporâneos de apego."
      },
      {
        name: "James Hillman",
        period: "1926–2011",
        landmarkWorks: "Re-Visioning Psychology (1975); O Sonho e o Mundo das Trevas (1979); O Código do Ser (1996)",
        contribution: "Psicólogo norte-americano fundador da Psicologia Arquetípica, que deslocou o centro da clínica do Ego heroico para a imaginação poética da alma ('fazer alma'). Propôs uma psique intrinsecamente plural e politeísta, valorizando o encontro direto com as imagens dos sonhos e dos sintomas sem reduzi-las a conceitos abstratos ou metas padronizadas de 'cura' adaptativa. Criticou o individualismo de consultório ao lembrar a 'anima mundi' (alma do mundo), conectando sofrimento psíquico à estética das cidades e da ecologia."
      },
      {
        name: "Nise da Silveira",
        period: "1905–1999",
        landmarkWorks: "Jung: Vida e Obra (1968); Imagens do Inconsciente (1981); O Mundo das Imagens (1992)",
        contribution: "Psiquiatra brasileira pioneira da reforma antimanicomial que recusou métodos agressivos como eletrochoque e lobotomia, fundando em 1946 a Seção de Terapêutica Ocupacional no Hospital Pedro II (Engenho de Dentro, RJ) e o Museu de Imagens do Inconsciente. Em correspondência direta com Carl Gustav Jung sobre as mandalas pintadas espontaneamente por seus pacientes esquizofrênicos, demonstrou o potencial reorganizador da expressão artística e do afeto catalisador (inclusive com animais coterapeutas) diante da dissociação psicótica."
      }
    ],

    deepConcepts: [
      {
        term: "Inconsciente Pessoal, Inconsciente Coletivo, Complexos e Arquétipos",
        shortPlain: "Para Jung, além do inconsciente pessoal (feito de memórias e complexos individuais), herdamos o inconsciente coletivo, povoado por arquétipos — matrizes universais de organizar grandes experiências humanas.",
        deepAnalysis: "Em 'Os Arquétipos e o Inconsciente Coletivo' (1959) e em seus estudos iniciais sobre o Teste de Associação de Palavras (1910), Jung estruturou a psique profunda em duas camadas articuladas. O inconsciente pessoal contém experiências esquecidas, reprimidas ou subliminares da biografia individual, agrupadas em torno de Complexos — aglomerados de memórias, ideias e afetos de alta carga emocional que possuem relativa autonomia e podem 'constelar-se' subitamente, tomando o controle momentâneo do Ego ('as pessoas não têm complexos; os complexos têm as pessoas'). Mais profundamente jaz o inconsciente coletivo: uma camada estrutural filogenética compartilhada por toda a humanidade, cujos elementos organizadores são os Arquétipos. Jung enfatizou rigorosamente que não herdamos imagens prontas (isso seria um equívoco comum), mas predisposições formais vazias — semelhantes aos eixos de formação de um cristal — que, ao encontrarem experiências culturais e biográficas concretas, geram imagens arquetípicas (como a Grande Mãe, o Herói, o Velho Sábio, o Trickster) capazes de mobilizar intensa carga emocional e simbólica.",
        clinicalOrPracticalIllustration: "Um adulto reage com fúria desproporcional a uma observação neutra de seu chefe porque foi constelado um complexo paterno negativo (inconsciente pessoal), cuja força emocional é amplificada pelo núcleo arquetípico da autoridade tirânica (inconsciente coletivo)."
      },
      {
        term: "Persona, Sombra e Projeção",
        shortPlain: "A Persona é a máscara social necessária para conviver no mundo, enquanto a Sombra reúne tudo aquilo que rejeitamos e escondemos de nós mesmos. O que não reconhecemos na própria Sombra tende a ser projetado e atacado nos outros.",
        deepAnalysis: "Dois arquétipos estruturantes da relação entre Ego e mundo desempenham papel cotidiano na clínica junguiana ('O Eu e o Inconsciente', 1928; 'Aion', 1951). A Persona (termo derivado das máscaras do teatro grego) é o sistema de adaptação social que media o sujeito e as expectativas coletivas (profissão, status, papéis familiares); é saudável e indispensável quando flexível, mas torna-se patológica quando o Ego se identifica totalmente com ela, sufocando a vida interior. Em polo oposto reside a Sombra — composta por impulsos, vulnerabilidades, egoísmos, raivas e também potenciais criativos não vividos ('Sombra Dourada') que foram incompatíveis com o ideal consciente da Persona e relegados ao inconsciente pessoal. Pela lei da autorregulação psíquica, quanto mais rigidamente o sujeito nega sua Sombra, mais escura e autônoma ela se torna, manifestando-se por meio da projeção psicológica: enxergamos com irritação moral exagerada ou fascínio obsessivo em outras pessoas exatamente os traços que recusamos reconhecer em nós mesmos. Integrar a Sombra não significa agir destrutivamente, mas assumir lucidamente a própria ambivalência humana e resgatar energia vital aprisionada.",
        clinicalOrPracticalIllustration: "Alguém identificado rigidamente com uma Persona de 'pessoa sempre bondosa e pacífica' sente irritação desmedida contra colegas assertivos ou competitivos — projetando neles sua própria agressividade saudável e ambição relegadas à Sombra."
      },
      {
        term: "Tipos Psicológicos e Funções Psíquicas (Jung)",
        shortPlain: "Jung descreveu duas atitudes básicas de direção da energia psíquica (Introversão e Extroversão) e quatro funções de orientação da consciência: Pensamento, Sentimento, Sensação e Intuição.",
        deepAnalysis: "Na obra monumental 'Tipos Psicológicos' (1921), Jung buscou compreender por que pessoas diferentes (inclusive ele próprio, Freud e Adler) interpretam a mesma realidade de modos tão distintos e incompatíveis. Ele identificou duas atitudes fundamentais no fluxo da libido: a Extroversão (energia voltada prioritariamente para o objeto externo, pessoas e ações) e a Introversão (energia voltada prioritariamente para o mundo interno, reflexões e impressões subjetivas). Cruzadas a essas atitudes operam quatro funções psíquicas dispostas em pares opostos: duas funções racionais/avaliadoras — Pensamento (julga por lógica e coerência) e Sentimento (julga por valor afetivo e relevância humana) — e duas funções irracionais/perceptivas — Sensação (capta fatos concretos pelos sentidos no presente) e Intuição (capta possibilidades ocultas e padrões futuros por via inconsciente). Ao longo do desenvolvimento, cada pessoa diferencia uma função dominante e uma auxiliar, deixando a função oposta à dominante como Função Inferior — menos consciente, mais arcaica e hipersensível, mas justamente a porta privilegiada de entrada para o inconsciente e a renovação criativa na segunda metade da vida.",
        clinicalOrPracticalIllustration: "Um executivo cuja função dominante é o Pensamento Extrovertido resolve problemas técnicos com maestria, mas sofre crises emocionais repentinas e desproporcionais nos vínculos íntimos — manifestação de sua função inferior (Sentimento Introvertido) pouco diferenciada."
      },
      {
        term: "Anima/Animus, Self e Processo de Individuação",
        shortPlain: "Individuação é a jornada contínua de tornar-se o indivíduo único e inteiro que se é, superando o conformismo da Persona. Seu centro orientador é o Self — arquétipo da totalidade que abraça consciência e inconsciente.",
        deepAnalysis: "O coração da psicologia junguiana ('O Eu e o Inconsciente', 1928; 'Mysterium Coniunctionis', 1955–1956) é o processo de Individuação: o movimento contínuo de diferenciação e integração psíquica pelo qual o sujeito deixa de ser mera cópia das normas coletivas ou refém de seus complexos para realizar sua singularidade autêntica em diálogo com a coletividade (individuação jamais significa egoísmo ou isolamento, pois aumenta a capacidade de vínculo genuíno). Enquanto o Ego é apenas o centro da consciência, o Self (Si-Mesmo) representa simultaneamente o centro ordenador e a totalidade da psique consciente e inconsciente — simbolizado universalmente por mandalas, círculos quaternários e imagens de totalidade. Nessa travessia, especialmente intensificada na meia-idade, o Ego confronta a Persona, integra a Sombra e encontra os arquétipos contrassexuais ou de alteridade interna descritos por Jung como Anima (dimensão relacional, afetiva e imaginal classicamente associada ao feminino inconsciente) e Animus (dimensão de discriminação, foco e ação associada ao masculino inconsciente) — hoje relidos pela clínica pós-junguiana de modo não essencialista e aberto à pluralidade de gênero como pontes simbólicas entre o Ego e o inconsciente profundo.",
        clinicalOrPracticalIllustration: "Aos 45 anos, após construir carreira e família conforme o roteiro esperado, uma pessoa atravessa uma crise de sentido em que o sucesso externo perde brilho; o trabalho analítico lê essa crise não como colapso, mas como chamado do Self para a segunda metade da individuação."
      },
      {
        term: "Símbolo Vivo, Função Transcendente e Alquimia Psicológica",
        shortPlain: "Diferente de um signo (que tem tradução única), o símbolo junguiano aponta para um sentido ainda desconhecido e vivo. Ao sustentar a tensão entre consciência e inconsciente, a Função Transcendente gera um símbolo novo que transforma o impasse.",
        deepAnalysis: "Na epistemologia simbólica de Jung ('Tipos Psicológicos', 1921; 'Psicologia e Alquimia', 1944; 'O Homem e seus Símbolos', 1964), o signo (como uma placa de trânsito ou uma abreviação) remete a algo já conhecido e traduzível em uma única explicação, enquanto o símbolo genuíno é a melhor expressão possível de uma realidade psíquica ainda parcialmente inconsciente, prenhe de múltiplos sentidos e capaz de transformar a energia psíquica (libido). Quando o sujeito fica paralisado entre duas exigências opostas irreconciliáveis pela lógica puramente racional, a Função Transcendente opera sustentando a tensão dos opostos até que o inconsciente produza um 'terceiro elemento' simbólico que supera a polarização e inaugura uma nova atitude consciente. Jung encontrou nos tratados da alquimia medieval — com suas fases de Nigredo (dissolução sombria e crise), Albedo (purificação e clareza reflexiva) e Rubedo (encarnação vital da totalidade) — uma metáfora histórica precisa da transformação analítica e do trabalho com a matéria prima do sofrimento.",
        clinicalOrPracticalIllustration: "Durante um luto profundo (fase de Nigredo), uma paciente sonha repetidamente com uma árvore queimada de cujas raízes brota um ramo verde. Em vez de reduzir a imagem a um código fixo, o diálogo terapêutico acolhe esse símbolo vivo como sinal emergente de reorganização psíquica."
      },
      {
        term: "Sonhos Compensatórios, Amplificação e Sincronicidade",
        shortPlain: "Para Jung, os sonhos não disfarçam um desejo proibido, mas revelam simbolicamente o que falta à consciência para restaurar o equilíbrio. A clínica os explora pela amplificação e reconhece coincidências significativas chamadas sincronicidade.",
        deepAnalysis: "Em contraste direto com a teoria freudiana do sonho como disfarce censurado de um desejo infantil, Jung propôs em 'A Natureza da Psique' e 'Ab-Reação, Análise dos Sonhos e Transferência' que o sonho é uma autorrepresentação espontânea e simbólica da situação atual do inconsciente com função predominantemente compensatória: ele apresenta o ponto de vista negligenciado pela atitude consciente unilateral (por exemplo, sonhos de queda ou humildade em alguém inflado pelo orgulho). Para trabalhar sonhos e imagens sem reduzi-los, Jung criou o método da Amplificação: primeiro colhem-se as associações pessoais do sonhador em torno da imagem (circunambulação) e, quando emergem motivos arquetípicos, enriquecem-se com paralelos culturais, mitológicos e artísticos que iluminam seu alcance humano universal. Em colaboração intelectual com o físico quântico Wolfgang Pauli, Jung formulou ainda em 1952 o conceito de Sincronicidade — um princípio de conexão acausal em que um estado psíquico interno e um evento externo objetivo coincidem de maneira profundamente significativa para o sujeito, sem relação direta de causa e efeito mecânico.",
        clinicalOrPracticalIllustration: "Um cliente que se julga totalmente autossuficiente sonha que dirige um carro veloz sem freios em uma estrada de neblina. Ao trabalhar o sonho em terapia sem julgamento, ele reconhece o alerta compensatório do inconsciente sobre o ritmo insustentável em que vem vivendo."
      }
    ],

    methodology: {
      settingAndStance: "Na clínica junguiana clássica, analista e analisando sentam-se face a face em poltronas confortáveis, enfatizando que a análise é um encontro dialético entre duas psiques inteiras — como duas substâncias químicas que, ao entrarem em contato, transformam-se mutuamente. A postura do analista combina acolhimento empático, humildade diante do mistério do inconsciente e sólida cultura simbólica, evitando interpretações dogmáticas que matem o símbolo vivo. Além da conversa verbal, o setting junguiano frequentemente acolhe diários de sonhos, desenhos, pintura, caixa de areia (Sandplay, desenvolvida por Dora Kalff) e recursos expressivos que dão forma concreta a imagens internas. A frequência e o ritmo são ajustados à singularidade do processo de individuação de cada paciente.",
      coreTechniques: [
        {
          name: "Análise Compensatória de Sonhos e Amplificação",
          howItWorks: "Os sonhos são acompanhados em séries ao longo do tempo para revelar tendências profundas da psique. O analista investiga primeiro as associações pessoais do sonhador com cada imagem e, quando pertinente, utiliza a amplificação mítica e simbólica para iluminar significados coletivos."
        },
        {
          name: "Imaginação Ativa",
          howItWorks: "Método criado por Jung para estabelecer diálogo consciente com figuras do inconsciente (como personagens de sonhos ou emoções personificadas) em estado de vigília. Sem forçar o roteiro nem perder o senso ético do Ego, o paciente interage com a imagem por escrita, diálogo interno, desenho ou movimento, promovendo a Função Transcendente."
        },
        {
          name: "Recursos Expressivos e Terapia do Sandplay",
          howItWorks: "Utilização de pintura, modelagem em argila, colagem, escrita criativa ou da Caixa de Areia com miniaturas (Sandplay) para permitir que conteúdos pré-verbais, traumáticos ou arquetípicos ganhem forma visível em um espaço livre e protegido."
        },
        {
          name: "Trabalho com Complexos e Transferência Alquímica",
          howItWorks: "Identificação dos momentos de constelação de complexos (quedas afetivas súbitas, projeções intensas) e elaboração da transferência/contratransferência — entendida por Jung, à luz do tratado alquímico Rosarium Philosophorum, como campo relacional profundo em que ambos os participantes precisam de consciência ética."
        }
      ],
      ethicalBoundaries: "A prática junguiana exige cautela rigorosa contra a inflação psíquica — tanto do paciente quanto do analista seduzido por um papel de 'guru espiritual' —, mantendo sempre os pés na realidade cotidiana, nas responsabilidades concretas e na ética profissional do psicólogo. Técnicas poderosas como a Imaginação Ativa são formalmente contraindicadas em pacientes com estrutura egóica muito fragilizada, psicose aguda ou risco de desorganização grave, casos em que se priorizam estabilização, acolhimento concreto, recursos expressivos estruturados e acompanhamento psiquiátrico integrado. Além disso, o analista deve distinguir claramente a investigação psicológica dos símbolos religiosos e culturais de qualquer forma de proselitismo místico, esoterismo sem critério ou promessa de cura mágica."
    },

    branches: [
      { name: "Inconsciente Coletivo & Arquétipos", desc: "Estrutura da psique profunda, complexos emocionalmente carregados, Persona e imagens arquetípicas.", levelId: "jung-teoria-arquetipos" },
      { name: "Tipos Psicológicos & Funções Psíquicas", desc: "Introversão/extroversão, pensamento, sentimento, sensação, intuição e o papel da função inferior.", levelId: "jung-teoria-tipos" },
      { name: "Self, Anima/Animus & Individuação", desc: "Jornada rumo à totalidade psíquica, diálogo com o inconsciente e Função Transcendente.", levelId: "jung-teoria-individuacao" },
      { name: "Símbolos, Sincronicidade & Alquimia", desc: "Diferença entre signo e símbolo, amplificação, nigredo/albedo/rubedo e eventos acausais.", levelId: "jung-teoria-simbolos" },
      { name: "Escolas Pós-Junguianas (Clássica, Fordham & Hillman)", desc: "Marie-Louise von Franz, o Self primário infantil de Fordham e a Psicologia Arquetípica de Hillman.", levelId: "jung-teoria-posjung" }
    ],

    everydayExample: {
      title: "Na prática: A crise da meia-idade e o esgotamento da Persona",
      scenario: "Eduardo, 44 anos, advogado muito respeitado e sempre impecável no papel de provedor racional, começa a sofrer insônia, apatia inexplicável e sonhos recorrentes em que perde o terno e caminha descalço por uma floresta desconhecida.",
      breakdown: [
        "1. Esgotamento da Persona e unilateralidade: Durante vinte anos, Eduardo investiu toda sua energia psíquica em uma Persona hipercompetente e na função dominante do Pensamento, deixando sua vida afetiva, corporal e criativa na Sombra.",
        "2. Enantiodromia e sintoma prospectivo: Os sintomas de apatia e insônia são lidos não apenas como defeito a medicar, mas como regressão necessária da energia psíquica que recusa continuar sustentando um modo de vida unilateral.",
        "3. Escuta simbólica dos sonhos: A imagem de perder o terno e entrar descalço na floresta aponta simbolicamente para o despojamento da máscara social e o contato com uma natureza psíquica instintiva e viva ainda inexplorada.",
        "4. Passo de individuação: Em análise, Eduardo integra aspectos esquecidos de sua sensibilidade e criatividade (função inferior e Sombra Dourada), reequilibrando sua rotina sem precisar destruir tudo o que construiu."
      ]
    },

    clinicalView: {
      title: "Compreensão Clínica do Sofrimento Psíquico",
      items: [
        {
          label: "Sombra, Projeções e Conflitos Relacionais",
          text: "Muitos impasses afetivos crônicos resultam de projeções recíprocas da Sombra ou de imagens idealizadas de Anima/Animus: apaixonamo-nos por uma projeção arquetípica e depois nos enfurecemos quando o parceiro real não corresponde ao mito. Recolher essas projeções em análise permite relacionamentos menos compulsivos e mais capazes de enxergar o outro em sua alteridade concreta."
        },
        {
          label: "Crises Existenciais, Depressão e Transições da Vida",
          text: "Jung observou que muitos pacientes na segunda metade da vida não apresentavam neuroses clássicas de origem exclusivamente infantil, mas uma perda profunda de significado e conexão simbólica. A depressão é frequentemente acolhida como um recolhimento da libido que desce às camadas profundas da psique em busca de valores e energias esquecidos — uma travessia de Nigredo que, acompanhada com cuidado técnico e ético, pode inaugurar renovação."
        },
        {
          label: "Psicoses, Inundação Arquetípica e Expressão Simbólica",
          text: "Desde o Burghölzli, Jung compreendeu que delírios e alucinações não são ruídos cerebrais totalmente sem sentido, mas irrupções intensas de conteúdos arquetípicos que inundam um Ego fragilizado. Como demonstrou Nise da Silveira no Brasil, oferecer continência afetiva, estabilidade e meios expressivos plásticos ajuda o Ego a dar contorno simbólico ao caos interno e reconstruir pontes com a realidade compartilhada."
        }
      ]
    },

    myths: [
      {
        myth: "Psicologia Junguiana é esoterismo, astrologia ou religião disfarçada de terapia.",
        reality: "Jung estudou mitos, religiões e alquimia com postura fenomenológica e empírica enquanto documentos históricos da psique humana — nunca como dogmas místicos ou práticas divinatórias. A psicologia analítica contemporânea é uma psicoterapia clínica rigorosa com formação internacional regulamentada e estudos de efetividade publicados em periódicos científicos."
      },
      {
        myth: "A Sombra é apenas o 'lado mau' e maligno que precisamos eliminar de dentro de nós.",
        reality: "A Sombra reúne tudo o que a consciência rejeitou — tanto impulsos egoístas ou destrutivos quanto qualidades criativas, vitalidade, espontaneidade e assertividade ('Sombra Dourada'). Além disso, a Sombra nunca é 'eliminada'; quanto mais a combatemos cegamente, mais perigosa fica — o caminho clínico é reconhecê-la e integrá-la com responsabilidade ética."
      },
      {
        myth: "O teste MBTI de redes sociais representa fielmente a teoria dos Tipos Psicológicos de Jung.",
        reality: "Embora inspirado na obra de 1921 de Jung, o MBTI popularizado em ambientes corporativos e internet tende a cristalizar rótulos fixos em 16 caixinhas. Para Jung, a tipologia era uma bússola clínica dinâmica e fluida para compreender desequilíbrios da consciência e a função inferior — jamais um carimbo estático de identidade."
      }
    ],

    critiquesAndDebates: "A Psicologia Analítica sustenta diálogos e debates profundos com a ciência contemporânea, a psicanálise e as ciências humanas. Críticos das ciências empíricas e biológicas frequentemente apontaram ambiguidades na formulação original dos arquétipos (por vezes confundidos com herança lamarckiana de ideias) e na noção de sincronicidade; em resposta, teóricos pós-junguianos contemporâneos — como Jean Knox (2004), em diálogo com a ciência cognitiva do desenvolvimento e a teoria do apego — reformularam os arquétipos como esquemas imagéticos emergentes da interação entre predisposições neurobiológicas inatas e experiências ambientais precoces. Estudos de revisão empírica (como Roesler, 2013) documentaram eficácia clínica consistente e duradoura da psicoterapia junguiana, embora reconheçam a necessidade de mais ensaios controlados randomizados. Também são objeto de revisão crítica e ética as formulações datadas de Jung sobre gênero (Anima/Animus binários), cultura e sua atuação controversa no contexto europeu dos anos 1930, amplamente debatidas e superadas pela clínica pós-junguiana contemporânea comprometida com diversidade, direitos humanos e rigor acadêmico.",

    studyQuestions: [
      "Por que Jung rompeu com Freud em 1912–1913 em torno dos conceitos de libido, inconsciente e função dos sonhos, e como isso definiu a identidade própria da Psicologia Analítica?",
      "Explique como Persona, Sombra e projeção interagem nos conflitos cotidianos e o que significa integrar a Sombra no processo de individuação.",
      "Em que diferem as três escolas pós-junguianas — Clássica (von Franz), Desenvolvimentista (Fordham) e Arquetípica (Hillman) — na forma de compreender o Self e conduzir a clínica?"
    ],

    references: {
      books: [
        "Jung, C. G. (1921/2013). Tipos psicológicos (Obras Completas, Vol. 6). Vozes.",
        "Jung, C. G. (1959/2014). Os arquétipos e o inconsciente coletivo (Obras Completas, Vol. 9/1). Vozes.",
        "Jung, C. G. (1961/2016). Memórias, sonhos, reflexões (A. Jaffé, Org.). Nova Fronteira.",
        "Jung, C. G. (1964/2008). O homem e seus símbolos. Nova Fronteira.",
        "Hillman, J. (1975). Re-visioning psychology. Harper & Row."
      ],
      articles: [
        "Jung, C. G. (1910). The association method. American Journal of Psychology, 21(2), 219–269.",
        "Fordham, M. (1957). Reflections on image and symbol. Journal of Analytical Psychology, 2(1), 85–92.",
        "Knox, J. (2004). From archetypes to reflective function. Journal of Analytical Psychology, 49(1), 1–19.",
        "Roesler, C. (2013). Evidence for the effectiveness of Jungian psychotherapy: A review of empirical studies. Behavioral Sciences, 3(4), 562–575."
      ]
    }
  });
})();
