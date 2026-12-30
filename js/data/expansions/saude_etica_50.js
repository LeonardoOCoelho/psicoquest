(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. HISTORIA & EPISTEMOLOGIA DA PSICOLOGIA (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("sae-teoria-historia", [
    {
      id: "sae-teoria-historia-e01",
      difficulty: "facil",
      question: "Na Antiguidade grega, como o tratado 'De Anima' de Aristóteles se diferenciou da concepção dualista de alma formulada por seu mestre Platão?",
      options: [
        "Concebeu a alma (psique) como forma organizadora inseparável do corpo vivo, valorizando a observação empírica.",
        "Afirmou que a alma pré-existe eternamente no mundo das ideias perfeitas, aprisionada temporariamente no corpo.",
        "Definiu a mente como um mecanismo hidráulico de reflexos automáticos idêntico ao funcionamento de relógios.",
        "Reduziu todos os processos psicológicos a descargas elétricas cerebrais mensuráveis em laboratório experimental."
      ],
      correctIndex: 0,
      explanation: "Enquanto Platão defendia um dualismo radical entre mundo inteligível e corpo sensível, Aristóteles propôs em 'De Anima' uma visão hilemórfica na qual a psique é o princípio vital e formal do corpo organizado. Sua ênfase na observação empírica, memória e associação antecipou tradições posteriores da Psicologia (Schultz & Schultz, 2019)."
    },
    {
      id: "sae-teoria-historia-e02",
      difficulty: "facil",
      question: "No Empirismo britânico do século XVIII, quais princípios fundamentais David Hume propôs para explicar como a mente conecta impressões e ideias simples em pensamentos complexos?",
      options: [
        "Categorias inatas da razão pura, intuição mística transcendental e revelação moral universal.",
        "Condicionamento operante por reforço positivo, modelagem vicária e extinção experimental.",
        "Leis da associação mental baseadas em semelhança, contiguidade espaço-temporal e causa e efeito.",
        "Conflitos inconscientes entre instâncias psíquicas, recalque originário e sublimação pulsional."
      ],
      correctIndex: 2,
      explanation: "David Hume radicalizou o empirismo de Locke ao distinguir impressões sensoriais vívidas de ideias derivadas, propondo as leis da associação (semelhança, contiguidade e causalidade) como princípios organizadores da vida mental. Essas formulações serviram de matriz direta para o associacionismo e para as teorias clássicas da aprendizagem."
    },
    {
      id: "sae-teoria-historia-e03",
      difficulty: "facil",
      question: "Por que Immanuel Kant, ao final do século XVIII, manifestou ceticismo quanto à possibilidade de a Psicologia tornar-se uma ciência natural exata nos moldes da Física?",
      options: [
        "Porque considerava os seres humanos desprovidos de razão lógica capaz de investigar o mundo natural.",
        "Porque via os fenômenos internos como apenas temporais, sem extensão espacial nem matematização direta.",
        "Porque defendia que apenas a introspecção mística poderia substituir a metodologia científica moderna.",
        "Porque acreditava que a observação de animais bastava para esclarecer completamente a consciência humana."
      ],
      correctIndex: 1,
      explanation: "Em sua crítica filosófica, Kant argumentou que os estados internos só possuem dimensão temporal (não espacial) e que o ato de auto-observação altera o próprio fenômeno observado, impedindo experimentação e matematização rigorosas. Foi justamente esse desafio kantiano que psicofísicos como Herbart, Fechner e Wundt procuraram superar no século XIX."
    },
    {
      id: "sae-teoria-historia-e04",
      difficulty: "facil",
      question: "Em 1885, Hermann Ebbinghaus inaugurou o estudo experimental rigoroso de um processo mental superior que Wundt julgava inviável em laboratório. Qual foi sua contribuição clássica?",
      options: [
        "A criação de escalas projetivas de manchas de tinta para avaliar traços inconscientes de personalidade.",
        "O mapeamento cirúrgico da área frontal responsável pela produção articulada da fala humana.",
        "A observação clínica prolongada de sintomas histéricos tratados por meio da hipnose sugestiva.",
        "O estudo quantitativo da memória com sílabas sem sentido, estabelecendo a curva do esquecimento."
      ],
      correctIndex: 3,
      explanation: "Usando a si mesmo como sujeito e inventando milhares de sílabas sem sentido (como 'DAX' e 'ZOF') para controlar associações prévias, Ebbinghaus mediu retenção, reaprendizagem e declínio temporal. Sua 'curva do esquecimento' provou que processos cognitivos superiores podiam ser submetidos ao método experimental (Schultz & Schultz, 2019)."
    },
    {
      id: "sae-teoria-historia-e05",
      difficulty: "facil",
      question: "Antes de Gustav Fechner sistematizar a Psicofísica, o fisiologista Ernst Weber formulou a chamada Lei de Weber ao investigar o limiar diferencial sensorial. O que essa lei estabelece?",
      options: [
        "A menor diferença perceptível entre dois estímulos varia em proporção constante à intensidade inicial.",
        "Toda sensação subjetiva permanece rigorosamente idêntica mesmo quando se duplica o estímulo físico.",
        "O tempo de reação motora independe da complexidade da escolha ou da modalidade sensorial testada.",
        "A percepção humana capta exclusivamente variações absolutas fixas, sem relação com o contexto prévio."
      ],
      correctIndex: 0,
      explanation: "Ernst Weber demonstrou que a diferença apenas perceptível (JND) não é uma quantidade fixa, mas uma fração constante da intensidade do estímulo padrão (ΔI/I = k). Fechner expandiu esse achado em relação logarítmica, fornecendo a primeira ponte matemática entre o mundo físico e a experiência psicológica."
    },
    {
      id: "sae-teoria-historia-e06",
      difficulty: "facil",
      question: "Em 1896, o filósofo e psicólogo John Dewey publicou o artigo 'O Conceito de Arco Reflexo na Psicologia', marco fundador do Funcionalismo da Escola de Chicago. O que ele criticou?",
      options: [
        "A aplicação da psicologia funcionalista a problemas práticos da educação pública e da democracia.",
        "O uso de qualquer observação empírica sobre a adaptação do organismo ao meio ambiente social.",
        "A fragmentação artificial da conduta em estímulo e resposta isolados, ignorando sua coordenação total.",
        "A existência de processos conscientes adaptativos na resolução de problemas cotidianos humanos."
      ],
      correctIndex: 2,
      explanation: "No clássico exemplo da criança que vê a chama e retrai a mão, John Dewey criticou o elementarismo que quebrava o comportamento em peças mecânicas separadas (estímulo sensorial, ideia, resposta motora). Para o Funcionalismo, a ação é um circuito contínuo e coordenado cujo sentido depende da finalidade adaptativa."
    },
    {
      id: "sae-teoria-historia-e07",
      difficulty: "facil",
      question: "Em 1913, John B. Watson publicou o artigo conhecido como 'Manifesto Behaviorista'. Qual redefinição radical de objeto e método ele propôs para a Psicologia?",
      options: [
        "Investigar a estrutura íntima da consciência humana por meio de relatos introspectivos refinados.",
        "Definir a Psicologia como ciência natural objetiva focada em prever e controlar o comportamento observável.",
        "Priorizar a interpretação simbólica de sonhos e atos falhos como via régia para a vida psíquica.",
        "Integrar filosofia fenomenológica e história cultural para compreender os sentidos subjetivos vividos."
      ],
      correctIndex: 1,
      explanation: "Insatisfeito com a baixa concordância da introspecção estruturalista e funcionalista, John B. Watson propôs em 'Psychology as the Behaviorist Views It' (1913) abandonar a consciência como objeto científico e aproximar a Psicologia das ciências naturais, voltada à observação pública, previsão e controle do comportamento."
    },
    {
      id: "sae-teoria-historia-e08",
      difficulty: "facil",
      question: "Do ponto de vista epistemológico, por que a fundação da Psicanálise por Sigmund Freud no final do século XIX representou uma ruptura profunda com a psicologia da consciência então vigente?",
      options: [
        "Porque substituiu inteiramente a escuta clínica pela mensuração experimental de tempos de reação.",
        "Porque confirmou a tese cartesiana de que o sujeito racional tem transparência total sobre seus atos.",
        "Porque restringiu o estudo psicológico a comportamentos motores observáveis em laboratórios animais.",
        "Porque descentrou o eu racional ao postular processos psíquicos inconscientes dotados de sentido próprio."
      ],
      correctIndex: 3,
      explanation: "Enquanto Wundt, Titchener e James identificavam o psíquico predominantemente à consciência, Freud (especialmente a partir de 'A Interpretação dos Sonhos', 1900) postulou um inconsciente dinâmico que se expressa em sintomas, sonhos e lapsos. Essa ruptura constituiu o que o próprio Freud chamou de terceira ferida narcísica da humanidade."
    },
    {
      id: "sae-teoria-historia-e09",
      difficulty: "facil",
      question: "Contemporâneo de Wundt na Alemanha, Franz Brentano propôs a 'Psicologia do Ato' (1874), cujo conceito-chave influenciou diretamente a Fenomenologia de Edmund Husserl. Qual é esse conceito?",
      options: [
        "Intencionalidade, segundo a qual todo ato mental refere-se sempre a um objeto visado pela consciência.",
        "Reflexo condicionado, segundo o qual respostas glandulares são associadas a estímulos neutros.",
        "Apercepção elementar, que soma átomos sensoriais passivos registrados isoladamente pelo córtex.",
        "Reforço intermitente, pelo qual consequências ambientais selecionam a frequência de respostas futuras."
      ],
      correctIndex: 0,
      explanation: "Em 'Psicologia do Ponto de Vista Empírico' (1874), Brentano sustentou que o estudo psicológico não deve recair sobre conteúdos mentais estáticos (como queria Wundt), mas sobre os atos psíquicos (perceber, julgar, amar). Sua tese da intencionalidade — toda consciência é consciência de algo — tornou-se alicerce da Fenomenologia e da Gestalt."
    },
    {
      id: "sae-teoria-historia-e10",
      difficulty: "medio",
      question: "Na segunda metade do século XIX, Francis Galton inaugurou o estudo sistemático das diferenças individuais e contribuiu para a estatística aplicada (correlação). Qual controvérsia histórica marca seu legado?",
      options: [
        "A recusa absoluta em empregar métodos matemáticos ou quantitativos na avaliação psicológica.",
        "A articulação de sua psicometria inicial ao determinismo hereditário e ao movimento eugenista.",
        "A proibição da entrada de pesquisadores britânicos no laboratório experimental de Wilhelm Wundt.",
        "A defesa exclusiva de fatores ambientais e educacionais na explicação das variações intelectuais."
      ],
      correctIndex: 1,
      explanation: "Primo de Charles Darwin, Francis Galton criou testes mentais pioneiros, questionários e bases da estatística correlacional, deslocando o foco das leis gerais para as diferenças individuais. Contudo, cunhou o termo 'eugenia' (1883) e defendeu teses hereditárias deterministas que embasaram práticas discriminatórias graves no século XX."
    },
    {
      id: "sae-teoria-historia-e11",
      difficulty: "medio",
      question: "No laboratório estruturalista de Edward B. Titchener na Universidade Cornell, um observador treinado olha para uma maçã e relata 'vejo uma maçã madura'. Segundo Titchener, que falha metodológica ocorreu?",
      options: [
        "Viés de desejabilidade social provocado pelo desejo de agradar ao experimentador responsável.",
        "Efeito de teto psicométrico decorrente da simplicidade excessiva do estímulo apresentado.",
        "Racionalização inconsciente produzida por mecanismos defensivos frente a conflitos afetivos.",
        "Erro do estímulo, por nomear o objeto cotidiano em vez de descrever seus atributos sensoriais puros."
      ],
      correctIndex: 3,
      explanation: "Para Titchener, o observador em introspecção analítica deveria decompor a consciência imediata em elementos puros (matiz avermelhado, brilho, contorno, firmeza) e evitar nomear o objeto físico conhecido. Confundir a experiência sensorial imediata com o significado aprendido do objeto era classificado como o 'erro do estímulo'."
    },
    {
      id: "sae-teoria-historia-e12",
      difficulty: "medio",
      question: "Na década de 1930, os principais fundadores da Psicologia da Gestalt (Wertheimer, Köhler, Koffka) e Kurt Lewin migraram da Alemanha para os Estados Unidos. Que contexto histórico e consequência marcaram esse deslocamento?",
      options: [
        "Foram expulsos pelas universidades americanas de orientação cognitiva e encerraram suas pesquisas.",
        "Transferiram-se para fundar o Behaviorismo Radical em parceria direta com Watson e Skinner.",
        "Fugiram da ascensão do nazismo e fecundaram a Psicologia Social, a motivação e o pensamento produtivo.",
        "Abandonaram o conceito de campo organizado para adotar exclusivamente a análise fatorial britânica."
      ],
      correctIndex: 2,
      explanation: "A perseguição nazista nas universidades alemãs forçou o exílio de psicólogos judeus e dissidentes para os EUA nos anos 1930. Embora tenham encontrado forte hegemonia behaviorista no país, suas ideias transformaram a Psicologia Social (via Teoria de Campo de Lewin), a percepção, a aprendizagem e prepararam o terreno para a Psicologia Cognitiva."
    },
    {
      id: "sae-teoria-historia-e13",
      difficulty: "medio",
      question: "Nos anos 1930 e 1940, os experimentos de Edward C. Tolman com ratos em labirintos demonstraram 'aprendizagem latente' sem reforço imediato. Qual conceito ele propôs, antecipando a virada cognitiva?",
      options: [
        "Mapas cognitivos, mostrando que o organismo constrói representações internas e age com propósito.",
        "Instinto de morte, indicando que respostas motoras repetitivas independem de orientação espacial.",
        "Introspecção estrutural, provando que roedores relatam sensações elementares de modo consciente.",
        "Reflexo incondicionado simples, confirmando que aprender exige apenas contiguidade muscular mecânica."
      ],
      correctIndex: 0,
      explanation: "No seu 'Behaviorismo Propositivo', Tolman mostrou que ratos exploravam labirintos sem recompensa e, assim que o alimento era introduzido, alcançavam rapidamente a saída — evidenciando aprendizagem latente e 'mapas cognitivos'. Ao inserir variáveis intervenientes entre estímulo e resposta, Tolman construiu uma ponte histórica para o cognitivismo."
    },
    {
      id: "sae-teoria-historia-e14",
      difficulty: "medio",
      question: "Na história do Behaviorismo do século XX, qual diferença epistemológica distingue o Behaviorismo Metodológico de John B. Watson do Behaviorismo Radical proposto por B. F. Skinner?",
      options: [
        "Watson aceitava relatos introspectivos sobre a alma; Skinner proibiu falar em estímulos ambientais.",
        "Watson baseava-se no condicionamento operante; Skinner limitou-se estritamente ao reflexo pavloviano.",
        "Watson excluiu eventos privados do escopo científico; Skinner os incluiu como comportamentos encobertos.",
        "Ambos defenderam exatamente o mesmo dualismo cartesiano, variando apenas a espécie animal estudada."
      ],
      correctIndex: 2,
      explanation: "Em 'Sobre o Behaviorismo' e no artigo de 1945 sobre termos psicológicos, Skinner diferenciou seu Behaviorismo Radical do metodológico: em vez de banir pensamentos e sentimentos por não serem publicamente observáveis, trata-os como eventos privados da mesma natureza comportamental, modelados por contingências e não como causas mentais autônomas."
    },
    {
      id: "sae-teoria-historia-e15",
      difficulty: "medio",
      question: "Na consolidação da Psicologia Humanista como 'terceira força' nos anos 1950–1960, qual convergência teórica uniu autores como Abraham Maslow e Carl Rogers?",
      options: [
        "A redução do sofrimento psicológico a circuitos computacionais de entrada e saída de símbolos.",
        "A ênfase na experiência subjetiva integral, na autonomia e na tendência humana à autorrealização.",
        "A defesa de protocolos de modificação comportamental baseados unicamente em punição e extinção.",
        "A adoção de entrevistas padronizadas neutras que vedam qualquer envolvimento empático do terapeuta."
      ],
      correctIndex: 1,
      explanation: "Embora com focos distintos — Maslow voltado à motivação e hierarquia de necessidades; Rogers centrado na clínica e na tendência atualizante —, ambos rejeitaram o reducionismo mecanicista e o foco exclusivo na patologia, afirmando a dignidade, a escolha consciente e o potencial construtivo da pessoa."
    },
    {
      id: "sae-teoria-historia-e16",
      difficulty: "medio",
      question: "Em 1956 — ano frequentemente citado como marco da Revolução Cognitiva —, George A. Miller publicou um artigo clássico sobre limites da capacidade de processamento humano. Qual conceito central ele introduziu?",
      options: [
        "Lei do Efeito, estabelecendo que comportamentos seguidos de satisfação tornam-se mais prováveis.",
        "Inconsciente coletivo, postulando imagens primordiais herdadas pela espécie ao longo da evolução.",
        "Dissonância cognitiva, descrevendo o desconforto gerado pela contradição entre duas atitudes.",
        "Recodificação em blocos ('chunking'), explicando como ampliamos a memória de curto prazo (7 ± 2)."
      ],
      correctIndex: 3,
      explanation: "Em 'The Magical Number Seven, Plus or Minus Two' (1956), George Miller usou a linguagem da teoria da informação para mostrar que a memória imediata retém cerca de sete unidades, mas que o sujeito supera esse gargalo agrupando itens em blocos significativos ('chunks') — impulsionando o paradigma cognitivo."
    },
    {
      id: "sae-teoria-historia-e17",
      difficulty: "medio",
      question: "Em seu manuscrito 'O Significado Histórico da Crise da Psicologia' (1927), qual diagnóstico epistemológico Lev Vigotski formulou sobre o estado da disciplina no início do século XX?",
      options: [
        "Denunciou a cisão entre uma psicologia naturalista-explicativa e outra idealista-descritiva sem síntese.",
        "Afirmou que a Psicologia já havia alcançado consenso metodológico pleno em torno da introspecção.",
        "Propôs eliminar completamente o estudo da consciência em favor exclusivo da reflexologia animal.",
        "Concluiu que a cultura e a linguagem são variáveis irrelevantes para a formação da mente humana."
      ],
      correctIndex: 0,
      explanation: "Vigotski analisou a fragmentação da psicologia dos anos 1920 em escolas inconciliáveis, identificando uma divisão estrutural entre naturalismo reducionista (que explicava funções elementares ignorando a consciência) e idealismo subjetivista (que descrevia o espírito fora da materialidade histórica), propondo uma psicologia geral histórico-cultural para superá-la."
    },
    {
      id: "sae-teoria-historia-e18",
      difficulty: "medio",
      question: "Ao aplicar o conceito de 'paradigma' de Thomas Kuhn ('A Estrutura das Revoluções Científicas', 1962) à história da Psicologia, qual conclusão prevalece entre epistemólogos contemporâneos?",
      options: [
        "A Psicologia opera sob um único paradigma unificado desde a fundação do laboratório de Wundt.",
        "O conceito de paradigma aplica-se exclusivamente à Filosofia antiga, não dialogando com ciências empíricas.",
        "A Psicologia caracteriza-se como campo multiparadigmático, no qual escolas concorrentes coexistem.",
        "Cada nova escola psicológica eliminou por completo as anteriores por meio de refutação experimental."
      ],
      correctIndex: 2,
      explanation: "Diferentemente da física clássica descrita por Kuhn — em que um paradigma substitui o anterior após uma revolução científica —, na Psicologia abordagens como Psicanálise, Behaviorismo, Cognitivismo e Humanismo coexistem historicamente com objetos, métodos e pressupostos próprios, configurando uma ciência multiparadigmática."
    },
    {
      id: "sae-teoria-historia-e19",
      difficulty: "dificil",
      question: "Em 'Matrizes do Pensamento Psicológico' (1991), Luís Cláudio Figueiredo organiza a diversidade epistemológica da Psicologia em grandes eixos. Qual oposição estruturante ele identifica?",
      options: [
        "A oposição geográfica simples entre teorias formuladas na Europa ocidental e teorias sul-americanas.",
        "A separação administrativa entre psicólogos que atuam em hospitais e psicólogos que lecionam.",
        "A disputa exclusiva entre terapias de curta duração e atendimentos psicanalíticos sem limite temporal.",
        "A tensão entre matrizes cientificistas (ordem, lei e controle) e matrizes românticas/pós-românticas (singularidade e sentido)."
      ],
      correctIndex: 3,
      explanation: "Luís Cláudio Figueiredo mostra que o campo psicológico nasce dilacerado por matrizes epistemológicas distintas: as cientificistas (nomotética/quantificadora, funcionalista, estruturalista), voltadas à regularidade e objetividade, e as românticas e pós-românticas (vitalistas, compreensivas, fenomenológicas), centradas na expressividade, história e singularidade."
    },
    {
      id: "sae-teoria-historia-e20",
      difficulty: "dificil",
      question: "Na obra 'A Invenção do Psicológico' (1992), Luís Cláudio Figueiredo sustenta que a Psicologia moderna só pôde emergir a partir de quais condições sócio-históricas específicas?",
      options: [
        "Da permanência intacta da ordem feudal medieval, na qual a identidade individual era inteiramente fixa.",
        "Da crise das tradições coletivas na modernidade, que produziu o sujeito privatizado entre razão liberal e romantismo.",
        "Exclusivamente do aperfeiçoamento técnico de microscópios ópticos e instrumentos cirúrgicos no século XIX.",
        "Da extinção completa das religiões ocidentais e da substituição do Estado pela gestão universitária."
      ],
      correctIndex: 1,
      explanation: "Figueiredo demonstra que 'o psicológico' não é uma essência atemporal, mas uma experiência historicamente constituída na modernidade: com o esfacelamento dos referentes tradicionais, o indivíduo vê-se confrontado com sua interioridade, liberdade e desamparo — espaço de tensão entre o projeto iluminista/liberal de controle e a reação romântica."
    },
    {
      id: "sae-teoria-historia-e21",
      difficulty: "dificil",
      question: "Em 'Conjecturas e Refutações', Karl Popper utilizou a Psicanálise de Freud e a Psicologia Individual de Adler como contraexemplos de seu critério de demarcação científica. Qual foi o núcleo da crítica popperiana?",
      options: [
        "Alegou que suas hipóteses explicavam qualquer conduta oposta após o fato, faltando-lhes falseabilidade.",
        "Criticou que ambas realizavam experimentos laboratoriais excessivamente rígidos com animais de estimação.",
        "Argumentou que nenhuma teoria sobre a mente humana pode formular previsões testáveis na realidade.",
        "Sustentou que teorias científicas devem ser confirmadas apenas por consenso filosófico, sem teste empírico."
      ],
      correctIndex: 0,
      explanation: "Para Popper, uma teoria é científica não por acumular verificações, mas por assumir riscos de refutação empírica (falseabilidade). Ele criticou leituras da psicanálise que acomodavam qualquer desfecho — embora epistemólogos contemporâneos (como Grünbaum e autores pós-popperianos) debatam os limites do próprio falsificacionismo ingênuo nas ciências humanas."
    },
    {
      id: "sae-teoria-historia-e22",
      difficulty: "dificil",
      question: "No início do século XX, Oswald Külpe e a Escola de Würzburg desafiaram diretamente o laboratório de Wundt em Leipzig e o estruturalismo de Titchener com qual achado controverso?",
      options: [
        "A descoberta de que toda memória de longo prazo depende exclusivamente de imagens visuais vívidas.",
        "A demonstração de que o condicionamento operante dispensa qualquer participação do sistema nervoso.",
        "A proposição do 'pensamento sem imagens' e das 'tendências determinantes' atuando nos julgamentos.",
        "A comprovação definitiva de que a introspecção produz relatos idênticos em todos os laboratórios."
      ],
      correctIndex: 2,
      explanation: "Ao aplicar a introspecção experimental sistemática a tarefas de julgamento e resolução de problemas, Külpe e a Escola de Würzburg relataram estados de consciência — o 'pensamento sem imagens' — que não se reduziam a sensações ou imagens sensoriais. A controvérsia expôs a fragilidade da introspecção para resolver disputas teóricas, abrindo espaço ao Behaviorismo."
    },
    {
      id: "sae-teoria-historia-e23",
      difficulty: "dificil",
      question: "Na historiografia contemporânea da Psicologia (George Stocking; Schultz & Schultz), por que historiadores distinguem criticamente uma abordagem 'presentista' de uma abordagem 'historicista'?",
      options: [
        "A historicista ignora fontes primárias antigas; a presentista estuda apenas documentos do século XVII.",
        "A presentista julga o passado pelos padrões atuais como marcha linear; a historicista o lê em seu contexto.",
        "A presentista valoriza determinantes econômicos; a historicista analisa apenas biografias isoladas.",
        "Ambas consideram que o contexto cultural e político é irrelevante para o surgimento de teorias."
      ],
      correctIndex: 1,
      explanation: "A história presentista (ou whiggish) recorta o passado apenas para celebrar precursores das ideias vencedoras hoje, distorcendo sentidos originais. A historiografia historicista (frequentemente articulada à história externalista) procura compreender problemas, conceitos e controvérsias dentro das condições científicas, culturais e institucionais de sua própria época."
    },
    {
      id: "sae-teoria-historia-e24",
      difficulty: "dificil",
      question: "Em sua célebre conferência 'O que é a Psicologia?' (1958), o filósofo e epistemólogo francês Georges Canguilhem lançou uma advertência incisiva sobre a Psicologia instrumental sem crítica filosófica. Qual era o alerta?",
      options: [
        "Que a Psicologia deveria abandonar a universidade e subordinar-se integralmente à engenharia industrial.",
        "Que a clínica psicanalítica deveria ser proibida em benefício exclusivo de testes psicométricos rápidos.",
        "Que a falta de unidade teórica tornava impossível qualquer prática ética em hospitais ou escolas.",
        "Que, reduzida a técnica adaptacionista sem perguntar a quem serve, a Psicologia vira instrumento de controle."
      ],
      correctIndex: 3,
      explanation: "Na ironia célebre de que, ao sair da Sorbonne pela rua Saint-Jacques, o psicólogo pode subir ao Panthéon ou descer à delegacia de polícia, Canguilhem questionou uma psicologia que trata o ser humano como mero instrumento adaptável sem interrogar seu projeto filosófico e ético-político — texto clássico da epistemologia crítica."
    },
    {
      id: "sae-teoria-historia-e25",
      difficulty: "dificil",
      question: "Em meados do século XX, o positivismo lógico e o operacionismo (inspirado em Percy Bridgman e difundido na Psicologia por S. S. Stevens) propuseram definir conceitos psicológicos exclusivamente pelas operações de medida. Qual crítica epistemológica surgiu contra o operacionismo estrito?",
      options: [
        "Confundir o construto teórico com o instrumento gera definições fragmentadas e empobrece a validade.",
        "Impedia a criação de escalas quantitativas ou testes padronizados em psicologia experimental.",
        "Supervalorizava metáforas filosóficas especulativas em detrimento de procedimentos empíricos claros.",
        "Exigia que todos os laboratórios psicológicos utilizassem métodos qualitativos fenomenológicos."
      ],
      correctIndex: 0,
      explanation: "No operacionismo estrito, dizer que 'inteligência é o que o teste de inteligência mede' torna cada instrumento definidor de um conceito distinto, bloqueando o refinamento teórico e a crítica de validade de construto. A psicometria e a epistemologia modernas superaram esse reducionismo articulando indicadores empíricos a redes nomológicas teóricas."
    },
    {
      id: "sae-teoria-historia-e26",
      difficulty: "dificil",
      question: "Estudos recentes em História da Psicologia (como a revisão crítica das exclusões de gênero e raça e do viés 'WEIRD' de Henrich et al.) reescrevem a narrativa clássica da disciplina ao evidenciar que:",
      options: [
        "Mulheres e pesquisadores negros estiveram ausentes da psicologia científica até o final do século XX.",
        "Resultados obtidos com universitários brancos ocidentais provaram-se automaticamente universais.",
        "Barreiras institucionais apagaram pioneiras (como Calkins e Mamie Clark) e naturalizaram amostras restritas.",
        "A revisão histórica visa descartar o método científico em favor de opiniões pessoais sem evidências."
      ],
      correctIndex: 2,
      explanation: "A historiografia crítica resgata contribuições historicamente marginalizadas — como Mary Whiton Calkins (primeira mulher presidente da APA, barrada do doutorado em Harvard) e Mamie Phipps Clark (estudos sobre identidade racial que embasaram o fim da segregação escolar nos EUA) — e questiona generalizações baseadas em amostras WEIRD (ocidentais, escolarizadas, industrializadas, ricas e democráticas)."
    }
  ]);

  // =========================================================================
  // 2. PSICOLOGIA NO BRASIL: HISTORIA, LEI 4.119 & CFP (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("sae-teoria-escolas-br", [
    {
      id: "sae-teoria-escolas-br-e01",
      difficulty: "facil",
      question: "Segundo a historiografia de Marina Massimi e Mitsuko Antunes, em qual produção acadêmica do século XIX no Brasil já apareciam estudos sistemáticos sobre paixões, alienação mental e emoções antes da criação de cursos de Psicologia?",
      options: [
        "Nos relatórios anuais das primeiras fábricas automobilísticas instaladas no interior de São Paulo.",
        "Nas teses de doutoramento defendidas nas Faculdades de Medicina da Bahia e do Rio de Janeiro.",
        "Nos manuais publicados pelo Conselho Federal de Psicologia durante o Segundo Reinado imperial.",
        "Nas atas dos Centros de Atenção Psicossocial criados pela Reforma Sanitária do século XIX."
      ],
      correctIndex: 1,
      explanation: "Antes da institucionalização autônoma da disciplina, saberes psicológicos circulavam no período colonial (obras morais e pedagógicas) e, no século XIX, ganharam forma científica nas teses das Faculdades de Medicina do Rio de Janeiro e da Bahia, abordando temas como histeria, hipnotismo, memória, paixões e higiene mental (Antunes, 2012)."
    },
    {
      id: "sae-teoria-escolas-br-e02",
      difficulty: "facil",
      question: "Qual educador e pensador brasileiro instalou em 1906, no Pedagogium do Rio de Janeiro, o primeiro laboratório brasileiro de Psicologia Experimental — contando inclusive com orientações de Alfred Binet?",
      options: [
        "Franco Basaglia, durante visita oficial voltada à reforma dos hospícios cariocas.",
        "Emílio Mira y López, ao inaugurar a Fundação Getúlio Vargas no início do século XX.",
        "Oswaldo Cruz, ao estruturar o instituto bacteriológico voltado ao saneamento urbano.",
        "Manoel Bomfim, articulando a psicologia experimental à pesquisa educacional no país."
      ],
      correctIndex: 3,
      explanation: "Médico, psicólogo e educador sergipano, Manoel Bomfim estudou em Paris com Alfred Binet e instalou o Laboratório de Psicologia Experimental do Pedagogium (1906), marco inaugural da psicologia experimental brasileira voltada à compreensão do desenvolvimento infantil e da aprendizagem."
    },
    {
      id: "sae-teoria-escolas-br-e03",
      difficulty: "facil",
      question: "Na década de 1930, qual contribuição marcante de Manoel Bergström Lourenço Filho associou a Psicologia Educacional ao movimento da Escola Nova no Brasil?",
      options: [
        "A criação dos Testes ABC para avaliar a maturidade necessária à aprendizagem da leitura e escrita.",
        "A fundação da Associação Brasileira de Psicologia Social (ABRAPSO) contra o uso de testes.",
        "A redação da Lei nº 5.766/1971 que regulamentou o Conselho Federal de Psicologia no país.",
        "A implantação dos primeiros Consultórios na Rua integrados à Estratégia Saúde da Família."
      ],
      correctIndex: 0,
      explanation: "Figura central do Manifesto dos Pioneiros da Educação Nova (1932), Lourenço Filho desenvolveu os Testes ABC (1933) para verificar a maturidade perceptomotora de escolares, buscando organizar turmas homogêneas — obra de enorme impacto na consolidação da psicologia pedagógica no Brasil, embora criticada décadas depois por seus efeitos classificatórios."
    },
    {
      id: "sae-teoria-escolas-br-e04",
      difficulty: "facil",
      question: "Em 1914, a vinda do psicólogo italiano Ugo Pizzoli a São Paulo resultou em qual marco institucional relevante para a história da Psicologia brasileira?",
      options: [
        "A inauguração do primeiro curso federal de doutorado em Psicanálise clínica do país.",
        "A criação do primeiro Sindicato Nacional dos Psicólogos Clínicos Autônomos em São Paulo.",
        "A instalação do Laboratório de Psicologia Experimental na Escola Normal Secundária de São Paulo.",
        "A elaboração do Decreto presidencial que criou o Sistema Conselhos de Psicologia estaduais."
      ],
      correctIndex: 2,
      explanation: "Convidado pelo governo paulista, Ugo Pizzoli instalou o Laboratório de Psicologia Experimental da Escola Normal Secundária da Praça da República (1914), capacitando professores em métodos experimentais e antropométricos — espaço posteriormente dirigido por figuras influentes como Clemente Quaglio e Noemy Rudolfer."
    },
    {
      id: "sae-teoria-escolas-br-e05",
      difficulty: "facil",
      question: "Fundada no Rio de Janeiro em 1923 por Gustavo Riedel, a Liga Brasileira de Higiene Mental (LBHM) teve forte presença nas primeiras décadas da Psicologia no país. Qual característica histórica marcou sua atuação?",
      options: [
        "A defesa radical da abolição dos manicômios e da autonomia política dos usuários em crise.",
        "A difusão de ideais higienistas, preventivistas e, em fases críticas, teses eugenistas e normatizadoras.",
        "A promoção exclusiva da psicologia comunitária participativa inspirada em Paulo Freire.",
        "O veto categórico ao uso de testes psicológicos em escolas, hospitais e serviços militares."
      ],
      correctIndex: 1,
      explanation: "Inicialmente voltada a melhorar a assistência psiquiátrica, a LBHM expandiu-se para escolas, famílias e trabalho sob forte influência higienista e eugenista nas décadas de 1920 e 1930, buscando 'profilaxia' e ajustamento social — capítulo fundamental analisado criticamente pela historiografia brasileira (Antunes, 2012; Costa, 1989)."
    },
    {
      id: "sae-teoria-escolas-br-e06",
      difficulty: "facil",
      question: "Antes mesmo da sanção da Lei nº 4.119/1962, qual instituição inaugurou em 1953 o primeiro curso superior autônomo de formação de psicólogos no Brasil?",
      options: [
        "A Universidade de Brasília (UnB), logo após a inauguração da nova capital federal.",
        "A Universidade Federal do Amazonas (UFAM), vinculada ao programa de interiorização.",
        "A Fundação Getúlio Vargas (FGV), transformando o ISOP em faculdade de graduação.",
        "A Pontifícia Universidade Católica do Rio de Janeiro (PUC-Rio), pioneira na graduação."
      ],
      correctIndex: 3,
      explanation: "Em 1953, a PUC-Rio (sob liderança de Hanns Ludwig Lippmann e Padre Antonius Benkö) criou o primeiro curso autônomo de Psicologia no país, seguido pouco depois pela USP (1957) e pela PUC-SP — experiências curriculares decisivas que pressionaram pela regulamentação legal de 1962."
    },
    {
      id: "sae-teoria-escolas-br-e07",
      difficulty: "facil",
      question: "Qual foi o papel jurídico do Decreto nº 53.464, publicado em janeiro de 1964, em relação à Lei nº 4.119/1962?",
      options: [
        "Regulamentou a Lei nº 4.119/1962, detalhando competências, funções e condições do exercício profissional.",
        "Revogou a Lei nº 4.119/1962 durante o regime militar, suspendendo a formação de novos psicólogos.",
        "Instituiu o Sistema Único de Saúde (SUS) e determinou a contratação de psicólogos em hospitais.",
        "Criou a Resolução nº 10/2005 e transferiu o julgamento de infrações éticas para o Ministério Público."
      ],
      correctIndex: 0,
      explanation: "Enquanto a Lei nº 4.119/1962 estabeleceu as bases legais da formação e da profissão, o Decreto nº 53.464/1964 a regulamentou no plano executivo, especificando atribuições, supervisão, atuação em equipes multiprofissionais e normas administrativas para o exercício da Psicologia no Brasil."
    },
    {
      id: "sae-teoria-escolas-br-e08",
      difficulty: "facil",
      question: "Após a instalação efetiva do Conselho Federal de Psicologia na década de 1970, quando foi aprovado o primeiro Código de Ética Profissional do Psicólogo pelo CFP?",
      options: [
        "Em 1947, redigido pelo ISOP simultaneamente à fundação do curso de psicotécnica na FGV.",
        "Em 1962, anexado integralmente ao texto original da Lei Federal nº 4.119 no Congresso.",
        "Em 1975 (Resolução CFP nº 08/1975), passando depois pelas reformas de 1979, 1987 e 2005.",
        "Apenas em 2005, quando o Sistema Conselhos regulamentou pela primeira vez a conduta ética."
      ],
      correctIndex: 2,
      explanation: "O primeiro Código de Ética do CFP foi aprovado em 1975 (Res. CFP nº 08/1975), ainda fortemente marcado por uma lógica corporativista e técnica. Passou por revisões em 1979 e 1987 até a profunda reformulação democrática da Resolução CFP nº 10/2005, ancorada nos Direitos Humanos."
    },
    {
      id: "sae-teoria-escolas-br-e09",
      difficulty: "facil",
      question: "Qual legislação federal recente representou uma conquista histórica de mais de duas décadas de mobilização do Sistema Conselhos para a inserção da Psicologia na educação pública?",
      options: [
        "A Lei nº 13.935/2019, que dispõe sobre serviços de Psicologia e Serviço Social na educação básica pública.",
        "A Lei nº 4.119/1962, que já tornava obrigatória a presença de um psicólogo em cada escola estadual.",
        "A Lei nº 8.142/1990, que determinou a substituição de professores orientadores por psicólogos escolares.",
        "A Lei nº 10.216/2001, que criou ambulatórios psicoterapêuticos no interior de todas as creches."
      ],
      correctIndex: 0,
      explanation: "Sancionada em dezembro de 2019 após longa mobilização da categoria e de entidades educacionais, a Lei nº 13.935/2019 estabeleceu que as redes públicas de educação básica devem contar com serviços de Psicologia e de Serviço Social em equipes multiprofissionais voltadas à qualidade do processo de ensino-aprendizagem."
    },
    {
      id: "sae-teoria-escolas-br-e10",
      difficulty: "medio",
      question: "Na primeira metade do século XX, qual foi a contribuição pioneira do engenheiro suíço radicado no Brasil Roberto Mange para a Psicologia aplicada ao trabalho?",
      options: [
        "Criou o primeiro ambulatório público de psicanálise operária voltado a trabalhadores metalúrgicos.",
        "Introduziu a psicotécnica e seleção científica no Liceu de Artes e Ofícios, Sorocabana, IDORT e SENAI.",
        "Combateu qualquer uso de testes de aptidão profissional por considerá-los contrários à ergonomia.",
        "Fundou o primeiro curso de graduação em Psicologia do trabalho na Universidade Federal da Bahia."
      ],
      correctIndex: 1,
      explanation: "Roberto Mange foi pioneiro da psicologia organizacional e do trabalho no Brasil: a partir dos anos 1920, introduziu métodos psicotécnicos de seleção e orientação profissional na Escola Profissional Mecânica, na Estrada de Ferro Sorocabana (CFESP), no IDORT e na criação do SENAI (1942), ligando a Psicologia à industrialização brasileira."
    },
    {
      id: "sae-teoria-escolas-br-e11",
      difficulty: "medio",
      question: "Convidado para o Brasil em 1923, o psicólogo polonês Waclaw Radecki dirigiu um laboratório histórico no Rio de Janeiro que marcou a busca por autonomia científica da Psicologia. Onde atuou?",
      options: [
        "No Laboratório da Colônia de Psicopatas do Engenho de Dentro, propondo inclusive um Instituto de Psicologia.",
        "Na diretoria do Conselho Federal de Psicologia, presidindo a primeira plenária eleita em 1973.",
        "Na Escola de Aperfeiçoamento de Belo Horizonte, substituindo Helena Antipoff nos anos 1930.",
        "No Departamento de Psicologia da UnB, ao lado de Carolina Bori e Fred Keller na década de 1960."
      ],
      correctIndex: 0,
      explanation: "Waclaw Radecki estruturou em 1924 o Laboratório de Psicologia da Colônia de Psicopatas do Engenho de Dentro (RJ), produzindo pesquisas experimentais, formando assistentes (como Nilton Campos e Jayme Grabois) e transformando-o brevemente em Instituto de Psicologia (1932) — iniciativa encerrada poucos meses depois por pressões médicas e políticas."
    },
    {
      id: "sae-teoria-escolas-br-e12",
      difficulty: "medio",
      question: "Ao analisar o trabalho de Helena Antipoff em Minas Gerais (Escola de Aperfeiçoamento, Sociedade Pestalozzi e Fazenda do Rosário), qual aspecto diferencia sua prática dos higienistas mais rígidos da época?",
      options: [
        "A defesa do isolamento definitivo de crianças com deficiência em instituições fechadas sem escolarização.",
        "A recusa absoluta em formar professoras primárias ou dialogar com a psicologia europeia de Genebra.",
        "A restrição de seu trabalho exclusivamente a consultórios particulares voltados à elite de Belo Horizonte.",
        "A articulação da avaliação a uma pedagogia ativa e inclusiva ('ortopedia mental'), sensível ao meio social."
      ],
      correctIndex: 3,
      explanation: "Formada em Paris e Genebra (com Claparède), Helena Antipoff utilizou testes e escalas sem cair no determinismo biológico fatalista: reconheceu o peso das condições socioeconômicas no desempenho infantil, criou a Sociedade Pestalozzi e a Fazenda do Rosário e formou educadores rurais e de educação especial com forte perspectiva social (Campos, 2003)."
    },
    {
      id: "sae-teoria-escolas-br-e13",
      difficulty: "medio",
      question: "Durante a tramitação no Congresso Nacional do projeto que originou a Lei nº 4.119/1962 (com participação da Associação Brasileira de Psicotécnica e da Sociedade de Psicologia de São Paulo), qual disputa corporativa central precisou ser negociada?",
      options: [
        "A oposição de entidades de engenheiros contrárias ao ensino de estatística nas universidades.",
        "A resistência de setores médicos quanto ao uso do termo 'psicoterapia' e da atuação clínica por psicólogos.",
        "O veto de sindicatos docentes contra a realização de estágios supervisionados em escolas públicas.",
        "A exigência de que apenas profissionais estrangeiros pudessem requerer inscrição nos conselhos."
      ],
      correctIndex: 1,
      explanation: "A tramitação legislativa (1953–1962) envolveu intensos embates com associações médicas que reivindicavam monopólio sobre a clínica e a psicoterapia. Como solução política de compromisso, o texto final do art. 13, § 1º da Lei nº 4.119/1962 utilizou a fórmula 'solução de problemas de ajustamento', assegurando espaço clínico à nova profissão."
    },
    {
      id: "sae-teoria-escolas-br-e14",
      difficulty: "medio",
      question: "Como a Lei nº 4.119/1962 resolveu a situação de profissionais (médicos, pedagogos, filósofos e técnicos do ISOP) que já exerciam funções psicológicas no Brasil antes da existência dos cursos regulamentados?",
      options: [
        "Proibiu imediatamente que todos continuassem trabalhando até concluírem nova graduação de cinco anos.",
        "Exigiu que se registrassem obrigatoriamente como assistentes sociais subordinados a psiquiatras.",
        "Previu disposições transitórias permitindo registro como psicólogo mediante comprovação de prática prévia.",
        "Transferiu automaticamente a decisão de cada pedido para votação popular em assembleias estaduais."
      ],
      correctIndex: 2,
      explanation: "Os arts. 19 a 21 da Lei nº 4.119/1962 instituíram regras transitórias para garantir o direito adquirido de quem já atuava comprovadamente em Psicologia aplicada (por prazo mínimo legal) ou concluíra cursos pioneiros, permitindo seu registro junto ao MEC e formando a primeira geração de psicólogos regulamentados e docentes da área."
    },
    {
      id: "sae-teoria-escolas-br-e15",
      difficulty: "medio",
      question: "Em 1990, a publicação da obra 'A Produção do Fracasso Escolar', de Maria Helena Souza Patto, provocou uma inflexão histórica na Psicologia brasileira ao denunciar:",
      options: [
        "A psicologização e patologização de crianças pobres, deslocando o foco para os mecanismos institucionais da escola.",
        "A insuficiência de testes de QI individuais para separar alunos lentos em salas especiais definitivas.",
        "A necessidade de substituir todas as escolas públicas brasileiras por clínicas psicopedagógicas privadas.",
        "A irrelevância das condições sociais e pedagógicas na explicação das dificuldades de alfabetização."
      ],
      correctIndex: 0,
      explanation: "A pesquisa etnográfica e histórica de Maria Helena Souza Patto desmontou a tradição adaptacionista e psicometrista que culpava crianças pobres e suas famílias pelo fracasso escolar por supostas 'carências culturais' ou déficits cognitivos, inaugurando a Psicologia Escolar Crítica no Brasil."
    },
    {
      id: "sae-teoria-escolas-br-e16",
      difficulty: "medio",
      question: "Qual marco associativo fundado em 1980, com protagonismo decisivo de Silvia Lane, impulsionou a construção de uma Psicologia Social crítica comprometida com a realidade brasileira?",
      options: [
        "O ISOP (Instituto de Seleção e Orientação Profissional), vinculado à Fundação Getúlio Vargas.",
        "A LBHM (Liga Brasileira de Higiene Mental), dedicada à profilaxia psiquiátrica nas cidades.",
        "O SATEPSI (Sistema de Avaliação de Testes Psicológicos), voltado a critérios psicométricos.",
        "A ABRAPSO (Associação Brasileira de Psicologia Social), rompendo com o modelo experimental apolítico."
      ],
      correctIndex: 3,
      explanation: "Fundada em julho de 1980 durante a reunião anual da SBPC no Rio de Janeiro, tendo Silvia Lane como primeira presidente, a ABRAPSO articulou pesquisadores e profissionais em torno de uma Psicologia Social sócio-histórica, crítica da importação acrítica norte-americana e engajada na redemocratização."
    },
    {
      id: "sae-teoria-escolas-br-e17",
      difficulty: "medio",
      question: "Os levantamentos históricos do CFP — incluindo o 'Censo da Psicologia Brasileira' (2022) — revelam traços marcantes na configuração sociodemográfica da profissão no país. Qual perfil predomina?",
      options: [
        "Maioria masculina concentrada exclusivamente em universidades públicas e hospitais federais.",
        "Categoria majoritariamente feminina, com forte expansão do ensino privado e desafios de renda e equidade racial.",
        "Equilíbrio numérico exato entre homens e mulheres, com atuação quase exclusiva em grandes indústrias.",
        "Redução contínua do número de psicólogos ativos no Brasil desde a aprovação das DCNs de 2004."
      ],
      correctIndex: 1,
      explanation: "O Brasil concentra uma das maiores populações de psicólogos do mundo (mais de 500 mil registros ativos). Desde os levantamentos dos anos 1980 até o Censo da Psicologia Brasileira (CFP, 2022), a profissão caracteriza-se por intensa feminização (~80%), expressiva maioria formada em IES privadas, crescimento da autodeclaração negra ainda desigual na liderança e desafios salariais."
    },
    {
      id: "sae-teoria-escolas-br-e18",
      difficulty: "medio",
      question: "Na história recente de regulação técnica pelo CFP, qual objetivo estratégico guiou a criação do SATEPSI (Resolução CFP nº 02/2003, hoje atualizado pela Res. CFP nº 31/2022)?",
      options: [
        "Proibir definitivamente a utilização de qualquer teste psicométrico ou projetivo no território nacional.",
        "Transferir o controle comercial de editoras de testes psicológicos para o Poder Judiciário federal.",
        "Substituir a entrevista clínica e a observação comportamental por escores automatizados obrigatórios.",
        "Qualificar a Avaliação Psicológica exigindo requisitos mínimos científicos de validade, precisão e normas."
      ],
      correctIndex: 3,
      explanation: "Após décadas de descrédito nos anos 1980–1990 devido a testes sem padronização brasileira e usos estigmatizantes, o CFP criou em 2003 o SATEPSI (Sistema de Avaliação de Testes Psicológicos), impondo critérios psicométricos mínimos e atualização periódica de estudos de validade, precisão e normatização para uso profissional."
    },
    {
      id: "sae-teoria-escolas-br-e19",
      difficulty: "dificil",
      question: "Em 'A Psicologia no Brasil: leitura histórica sobre sua constituição', Mitsuko Antunes analisa o desenvolvimento da área em grandes períodos articulados à história social do país. Qual interpretação sintetiza sua leitura do período de autonomização (1930–1962)?",
      options: [
        "A Psicologia desenvolveu-se isolada da economia, impulsionada apenas por curiosidade filosófica pura.",
        "A industrialização, urbanização e reformas educacionais geraram demandas técnicas que consolidaram cursos e a Lei 4.119.",
        "O período foi marcado pelo fechamento de laboratórios e pela saída completa da Psicologia das escolas.",
        "A regulamentação de 1962 ocorreu por imposição externa de organismos internacionais sem mobilização local."
      ],
      correctIndex: 1,
      explanation: "Antunes (2012) articula a história interna da Psicologia às transformações estruturais do Brasil pós-1930: industrialização, expansão da escolarização e racionalização do trabalho criaram demanda por ensino superior, associações, periódicos (como Arquivos Brasileiros de Psicotécnica) e pela regulamentação de 1962."
    },
    {
      id: "sae-teoria-escolas-br-e20",
      difficulty: "dificil",
      question: "Na consolidação acadêmica e clínica das décadas de 1940 a 1960 no Brasil, quais marcos impulsionaram respectivamente a Análise do Comportamento e a Psicanálise institucionalizada no país?",
      options: [
        "A vinda de Sigmund Freud a São Paulo em 1955 e a fundação do laboratório de Wundt na Bahia em 1940.",
        "A criação da ABRAPSO por Fred Keller em 1962 e a aprovação do SUS por Durval Marcondes em 1964.",
        "O fechamento dos cursos de Filosofia na USP e a substituição integral do currículo por neurologia.",
        "A vinda de Fred Keller à USP (1961) com Carolina Bori/Azzi e a ação de Durval Marcondes e Adelheid Koch na SBPSP."
      ],
      correctIndex: 3,
      explanation: "Em 1961, Fred Keller lecionou na USP a convite de Paulo Sawaya e Carolina Bori, formando (com Rodolpho Azzi e Maria Amélia Matos) o núcleo pioneiro da Análise do Comportamento no Brasil (inclusive no projeto da UnB). Já a Psicanálise institucionalizou-se em São Paulo desde 1937 com Durval Marcondes e a analista didata Adelheid Koch."
    },
    {
      id: "sae-teoria-escolas-br-e21",
      difficulty: "dificil",
      question: "Por que a trajetória de Virgínia Leone Bicudo (1910–2003) ocupa lugar singular tanto na história da Psicanálise quanto na Psicologia das Relações Raciais no Brasil?",
      options: [
        "Foi a primeira psicanalista não médica do país e autora da pioneira dissertação sobre atitudes raciais em 1945.",
        "Presidiu a Liga Brasileira de Higiene Mental defendendo teses eugenistas nas escolas paulistas dos anos 1930.",
        "Redigiu isoladamente a Lei nº 5.766/1971 e vetou o ensino de psicanálise nos cursos de graduação em Psicologia.",
        "Fundou o primeiro laboratório de condicionamento operante da América Latina na Universidade de Brasília."
      ],
      correctIndex: 0,
      explanation: "Mulher negra, educadora sanitária e socióloga, Virgínia Leone Bicudo defendeu em 1945 na ELSP a primeira dissertação sobre preconceito de cor no Brasil ('Estudo de Atitudes Raciais de Pretos e Mulatos em São Paulo'), tornou-se a primeira psicanalista não médica do país e da América Latina e ajudou a fundar a SBPSP e o Jornal de Psicanálise."
    },
    {
      id: "sae-teoria-escolas-br-e22",
      difficulty: "dificil",
      question: "Logo após a Lei nº 4.119/1962, o Parecer CFE nº 403/1962 (relatado por Valnir Chagas) fixou o Currículo Mínimo de Psicologia. Qual estrutura de formação ele estabeleceu e qual crítica recebeu posteriormente?",
      options: [
        "Criou cursos exclusivamente de três anos voltados à saúde coletiva, criticados por ignorar a clínica privada.",
        "Estabeleceu apenas a licenciatura docente, impedindo bacharéis de atuar em consultórios até os anos 1990.",
        "Estruturou bacharelado, licenciatura e formação de psicólogo em grade rígida, criticada pelo tecnicismo e fragmentação.",
        "Aboliu estágios supervisionados e disciplinas de fisiologia em favor de um currículo totalmente eletivo."
      ],
      correctIndex: 2,
      explanation: "O Parecer CFE nº 403/1962 fixou o Currículo Mínimo com três níveis (Bacharelado, Licenciatura e Formação de Psicólogo em 5 anos) baseado em disciplinas fixas e estágios finais. A partir dos anos 1980–1990, criticou-se sua rigidez, o divórcio teoria-prática e o viés clínico-privatista, culminando nas DCNs de 2004."
    },
    {
      id: "sae-teoria-escolas-br-e23",
      difficulty: "dificil",
      question: "No debate contemporâneo da Psicologia brasileira, Ana Bock (e gestões do CFP) popularizou a bandeira do 'Compromisso Social', enquanto Oswaldo Yamamoto teceu reflexões críticas sobre o tema. Qual advertência Yamamoto formulou?",
      options: [
        "Defendeu que psicólogos devem abandonar o SUS e o SUAS para preservar o prestígio da clínica privada.",
        "Alertou que 'compromisso social' pode se tornar slogan genérico se não enfrentar a estrutura desigual e a precarização.",
        "Afirmou que a Psicologia não deve dialogar com a política nem participar de conselhos de direitos humanos.",
        "Argumentou que a simples presença de psicólogos em órgãos estatais já garante transformação emancipatória."
      ],
      correctIndex: 1,
      explanation: "Yamamoto (2007) reconhece a importância histórica da guinada ético-política simbolizada pelo 'Compromisso Social', mas adverte para o risco de esvaziamento retórico e assistencialista caso a categoria não analise criticamente o papel contraditório do Estado, o subfinanciamento das políticas sociais e as condições de trabalho."
    },
    {
      id: "sae-teoria-escolas-br-e24",
      difficulty: "dificil",
      question: "Conforme a Lei nº 5.766/1971 e o Código de Processamento Disciplinar, como se distribuem as competências legais entre o Conselho Federal de Psicologia (CFP) e os Conselhos Regionais (CRPs)?",
      options: [
        "O CFP realiza exclusivamente a cobrança de anuidades locais; os CRPs editam leis federais sobre o SUS.",
        "Os CRPs têm autonomia para revogar resoluções nacionais do CFP dentro dos limites de seus estados.",
        "O CFP normatiza em âmbito nacional e julga recursos éticos; os CRPs inscrevem, fiscalizam e julgam em 1ª instância.",
        "Ambos exercem apenas funções sindicais consultivas, cabendo ao Ministério da Saúde aplicar sanções éticas."
      ],
      correctIndex: 2,
      explanation: "A Lei nº 5.766/1971 estrutura o Sistema Conselhos de modo federativo: ao CFP compete editar resoluções nacionais, orientar o sistema e atuar como instância recursal em processos éticos; aos CRPs compete o registro profissional (CRP), a orientação e fiscalização em sua jurisdição e o julgamento disciplinar originário."
    },
    {
      id: "sae-teoria-escolas-br-e25",
      difficulty: "dificil",
      question: "Na primeira década dos anos 2000 até a sanção com vetos da Lei nº 12.842/2013 (conhecida como 'Lei do Ato Médico'), por que o CFP e demais conselhos de saúde mobilizaram-se intensamente?",
      options: [
        "Para impedir a subordinação do diagnóstico psicológico e do cuidado multiprofissional no SUS à prescrição médica prévia.",
        "Para reivindicar que psicólogos passassem a prescrever cirurgias e medicamentos controlados no SUS.",
        "Para revogar a Lei nº 4.119/1962 e fundir o Conselho Federal de Psicologia ao Conselho Federal de Medicina.",
        "Para extinguir as equipes multiprofissionais na Atenção Primária e nos Centros de Atenção Psicossocial."
      ],
      correctIndex: 0,
      explanation: "O texto original do projeto do Ato Médico restringia diagnóstico nosológico e prescrição terapêutica a médicos, ameaçando a autonomia legal das demais profissões de saúde e o modelo interdisciplinar do SUS. A mobilização do CFP e dos conselhos resultou em vetos presidenciais em 2013 que preservaram a autonomia multiprofissional."
    },
    {
      id: "sae-teoria-escolas-br-e26",
      difficulty: "dificil",
      question: "Na evolução das Diretrizes Curriculares Nacionais de Psicologia (2004, 2011 e Res. CNE/CES nº 1/2023), qual é o sentido pedagógico das 'ênfases curriculares' dentro de uma graduação generalista?",
      options: [
        "Restringir legalmente o diploma, proibindo o egresso de atuar fora da área escolhida na ênfase.",
        "Substituir o núcleo comum de fundamentos teóricos e metodológicos logo a partir do primeiro ano.",
        "Permitir que cursos totalmente a distância dispensem supervisão presencial nas práticas clínicas.",
        "Aprofundar um conjunto articulado de competências sem perder a formação básica ampla e habilitação geral."
      ],
      correctIndex: 3,
      explanation: "Nas DCNs (incluindo a Res. CNE/CES nº 1/2023), as ênfases curriculares permitem aprofundar domínios específicos (como processos clínicos, políticas públicas, avaliação ou processos educativos) sem fragmentar o curso em especializações precoces: o diploma segue generalista, exigindo núcleo comum sólido e estágios presenciais supervisionados."
    }
  ]);

  // =========================================================================
  // 3. CODIGO DE ETICA PROFISSIONAL CFP 10/2005 & SIGILO (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("sae-teoria-etica", [
    {
      id: "sae-teoria-etica-e01",
      difficulty: "facil",
      question: "Os Princípios Fundamentais II e III do Código de Ética Profissional do Psicólogo (Res. CFP nº 10/2005) definem o horizonte ético-político da profissão. Qual postura eles estabelecem?",
      options: [
        "Atuar com neutralidade técnica absoluta, evitando analisar condições econômicas ou culturais.",
        "Restringir a atuação à clínica privada de alto rendimento, mantendo distância de conflitos sociais.",
        "Promover saúde e qualidade de vida, combatendo opressões com análise crítica da realidade histórica.",
        "Subordinar a conduta ética profissional às metas comerciais definidas por clínicas e operadoras."
      ],
      correctIndex: 2,
      explanation: "O Princípio Fundamental II afirma que o psicólogo trabalhará visando promover a saúde e a qualidade de vida das pessoas e coletividades e contribuirá para eliminar quaisquer formas de negligência, discriminação, exploração, violência, crueldade e opressão; o III exige responsabilidade social mediante análise crítica da realidade política, econômica, social e cultural."
    },
    {
      id: "sae-teoria-etica-e02",
      difficulty: "facil",
      question: "Conforme os Princípios Fundamentais IV, V e VI do CEPP (Res. CFP nº 10/2005), qual compromisso permanente o psicólogo assume em relação ao conhecimento e à profissão?",
      options: [
        "Aprimoramento contínuo, contribuição científica à Psicologia e respeito à autonomia de outros profissionais.",
        "Manutenção imutável das técnicas aprendidas na graduação para preservar uniformidade teórica.",
        "Disputa direta de mercado com outras profissões de saúde visando ampliar reservas exclusivas.",
        "Sigilo sobre métodos científicos utilizados, impedindo o debate acadêmico entre diferentes abordagens."
      ],
      correctIndex: 0,
      explanation: "Os Princípios Fundamentais IV, V e VI do CEPP estabelecem que o psicólogo atuará com responsabilidade por meio do contínuo aprimoramento profissional, contribuirá para o desenvolvimento da Psicologia como campo científico e zelará para que o exercício da profissão seja efetuado com dignidade, respeitando as demais profissões."
    },
    {
      id: "sae-teoria-etica-e03",
      difficulty: "facil",
      question: "Um psicólogo recém-formado sem capacitação em avaliação neuropsicológica recebe pedido para emitir laudo complexo de demência. Segundo o art. 1º, alínea 'b' do CEPP, qual é seu dever fundamental?",
      options: [
        "Aceitar o caso e aplicar testes encontrados na internet para adquirir experiência prática imediata.",
        "Realizar a avaliação cobrando valor reduzido enquanto solicita respostas de colegas em fóruns.",
        "Emitir parecer conclusivo baseado apenas na entrevista inicial, dispensando instrumentos adequados.",
        "Assumir responsabilidades somente por atividades para as quais esteja pessoal, teórica e tecnicamente capacitado."
      ],
      correctIndex: 3,
      explanation: "O art. 1º, alínea 'b' do CEPP determina expressamente como dever fundamental assumir responsabilidades profissionais somente por atividades para as quais o psicólogo esteja capacitado pessoal, teórica e tecnicamente. Reconhecer limites e encaminhar ou buscar supervisão qualificada protege o usuário contra imperícia."
    },
    {
      id: "sae-teoria-etica-e04",
      difficulty: "facil",
      question: "Nos termos do art. 1º, alínea 'c' do Código de Ética Profissional do Psicólogo, quais elementos indispensáveis caracterizam a prestação ética de serviços psicológicos?",
      options: [
        "Adesão obrigatória a uma única teoria oficial definida anualmente pelo Conselho Regional.",
        "Qualidade técnica, condições dignas de trabalho e técnicas fundamentadas na ciência psicológica.",
        "Uso exclusivo de protocolos breves de até dez sessões independentemente da demanda apresentada.",
        "Aplicação livre de qualquer técnica popular de autoajuda desde que o usuário declare satisfação."
      ],
      correctIndex: 1,
      explanation: "O art. 1º, alínea 'c' do CEPP impõe o dever de prestar serviços psicológicos de qualidade, em condições de trabalho dignas e apropriadas à natureza desses serviços, utilizando princípios, conhecimentos e técnicas reconhecidamente fundamentados na ciência psicológica, na ética e na legislação profissional."
    },
    {
      id: "sae-teoria-etica-e05",
      difficulty: "facil",
      question: "De acordo com o art. 1º, alínea 'g' do CEPP, ao fornecer devolutiva sobre os resultados de uma avaliação ou serviço psicológico a terceiros legitimamente solicitantes (como escola ou juízo), o psicólogo deve:",
      options: [
        "Recusar qualquer devolução formal de resultados sob o argumento de que todo dado é impublicável.",
        "Anexar o histórico biográfico completo e confidências familiares do avaliado para enriquecer o texto.",
        "Transmitir somente o que for estritamente necessário para a tomada de decisões que afetem o usuário.",
        "Enviar as folhas de resposta originais dos testes aplicados para conferência direta do solicitante."
      ],
      correctIndex: 2,
      explanation: "O art. 1º, alínea 'g' do CEPP (em sintonia com a Res. CFP nº 06/2019) obriga a informar a quem de direito os resultados decorrentes da prestação de serviços psicológicos, transmitindo somente o que for necessário para a tomada de decisões que afetem o usuário ou beneficiário — preservando sua intimidade."
    },
    {
      id: "sae-teoria-etica-e06",
      difficulty: "facil",
      question: "Um amigo solicita a uma psicóloga um atestado psicológico de afastamento laboral de quinze dias sem ter passado por qualquer processo avaliativo. À luz do art. 2º, alínea 'g' do CEPP, emitir tal documento é:",
      options: [
        "Expressamente vedado, por proibir a emissão de documentos sem fundamentação e qualidade técnico-científica.",
        "Admissível em caráter excepcional quando o solicitante for conhecido próximo sem histórico de fraude.",
        "Permitido caso a psicóloga cobre honorários regulares e arquive uma cópia simples em sua agenda.",
        "Autorizado desde que o texto evite citar um código diagnóstico específico da Classificação Internacional."
      ],
      correctIndex: 0,
      explanation: "O art. 2º, alínea 'g' do CEPP proíbe emitir documentos sem fundamentação e qualidade técnico-científica, e a alínea 'h' veda declarações falsas. Todo documento psicológico (Res. CFP nº 06/2019) deve resultar de avaliação efetivamente realizada, com rigor metodológico e ausência de conflito de interesses (vínculo pessoal)."
    },
    {
      id: "sae-teoria-etica-e07",
      difficulty: "facil",
      question: "Uma psicóloga acerta com um psiquiatra o pagamento de 20% de comissão financeira por cada paciente encaminhado ao consultório dele e, ainda, mantém pacientes já recuperados em terapia sem indicação técnica. Pelo art. 2º do CEPP, essas práticas:",
      options: [
        "São aceitáveis como parceria comercial privada desde que declaradas corretamente à Receita Federal.",
        "Configuram apenas desacordo contratual civil, sem qualquer previsão normativa no Código de Ética.",
        "São permitidas quanto à comissão entre profissionais de saúde, sendo vedado apenas o prolongamento.",
        "São duplamente vedadas: proíbem-se comissões/vantagens extras e o prolongamento desnecessário do serviço."
      ],
      correctIndex: 3,
      explanation: "O art. 2º do CEPP proíbe tanto prolongar, desnecessariamente, a prestação de serviços profissionais (alínea 'n') quanto pleitear ou receber comissões, empréstimos, doações ou vantagens outras além dos honorários contratados (alínea 'o'), assim como receber, pagar remuneração ou porcentagem por encaminhamento de serviços (alínea 'p')."
    },
    {
      id: "sae-teoria-etica-e08",
      difficulty: "facil",
      question: "Segundo o art. 4º do Código de Ética Profissional do Psicólogo, quais critérios devem orientar a fixação da remuneração (honorários) pelos serviços prestados?",
      options: [
        "Aplicação obrigatória de valor único nacional tabelado sem qualquer margem para atendimento social.",
        "Justa retribuição aos serviços, consideração às condições do usuário e estipulação prévia clara.",
        "Definição livre do valor somente após o término do processo conforme o grau de melhora clínica.",
        "Cobrança vinculada a descontos promocionais sazonais divulgados abertamente como propaganda."
      ],
      correctIndex: 1,
      explanation: "O art. 4º do CEPP determina que, ao fixar a remuneração, o psicólogo levará em conta a justa retribuição aos serviços prestados e as condições do usuário ou beneficiário, estipulando o valor previamente de acordo com as características da atividade e assegurando a qualidade do serviço independentemente do valor acordado."
    },
    {
      id: "sae-teoria-etica-e09",
      difficulty: "facil",
      question: "Conforme o art. 21 do CEPP (Res. CFP nº 10/2005) e a Lei nº 5.766/1971, qual é o conjunto completo de penalidades disciplinares aplicáveis às infrações éticas cometidas por psicólogos?",
      options: [
        "Advertência verbal informal, redução obrigatória de honorários e prestação de serviço comunitário.",
        "Apenas multa pecuniária progressiva e suspensão temporária, não existindo cassação definitiva.",
        "Advertência, multa, censura pública, suspensão por até 30 dias e cassação ad referendum do CFP.",
        "Prisão administrativa decretada pelo CRP, bloqueio bancário e suspensão por prazo indeterminado."
      ],
      correctIndex: 2,
      explanation: "O art. 21 do CEPP elenca exatamente cinco penalidades disciplinares, aplicadas conforme a gravidade da infração em processo ético com amplo direito de defesa: advertência, multa, censura pública, suspensão do exercício profissional por até 30 dias (ad referendum do CFP) e cassação do exercício profissional (ad referendum do CFP)."
    },
    {
      id: "sae-teoria-etica-e10",
      difficulty: "medio",
      question: "Um estudante do 3º semestre de Psicologia pede emprestado a um psicólogo formado o manual e as pranchas de um teste privativo (Rorschach) para aplicar em vizinhos 'para treinar por conta própria'. Pelo art. 1º, alínea 'i' e art. 18 do CEPP, o psicólogo deve:",
      options: [
        "Recusar, pois deve zelar pela guarda de material privativo e não ceder técnicas que facilitem exercício ilegal.",
        "Emprestar o material mediante recibo simples, já que estudantes de graduação possuem autorização irrestrita.",
        "Entregar apenas as pranchas sem o manual técnico para impedir que o estudante emita laudo formal.",
        "Permitir a aplicação livre nos vizinhos desde que os resultados não sejam cobrados financeiramente."
      ],
      correctIndex: 0,
      explanation: "O art. 1º, 'i' impõe zelar para que comercialização, aquisição, doação, empréstimo, guarda e forma de divulgação de material privativo sigam os princípios éticos; o art. 18 veda ceder ou emprestar a leigos instrumentos que facilitem exercício ilegal. O manejo por estudantes só é lícito em atividades acadêmicas/estágios formalmente supervisionados."
    },
    {
      id: "sae-teoria-etica-e11",
      difficulty: "medio",
      question: "Uma psicóloga descobre que o diretor de sua clínica contrata pessoas sem formação nem CRP para realizar avaliações psicológicas e assina os laudos em branco no lugar delas. Segundo o art. 2º, alíneas 'd' e 'e' do CEPP, silenciar ou colaborar com isso configura:",
      options: [
        "Obediência contratual legítima ao empregador, ficando a responsabilidade restrita ao diretor.",
        "Prática administrativa irregular sem repercussão disciplinar na esfera do Conselho Regional.",
        "Infração leve punível somente quando algum paciente apresentar queixa formal à delegacia.",
        "Grave infração ética por acumpliciar-se com exercício ilegal da profissão e ser conivente com faltas éticas."
      ],
      correctIndex: 3,
      explanation: "O art. 2º proíbe acumpliciar-se com pessoas ou organizações que exerçam ou favoreçam o exercício ilegal da profissão (alínea 'd') e ser conivente com erros, faltas éticas, violação de direitos ou crimes praticados por psicólogos (alínea 'e'). Além de recusar a prática, o profissional tem o dever de comunicar irregularidades ao CRP."
    },
    {
      id: "sae-teoria-etica-e12",
      difficulty: "medio",
      question: "Em um processo seletivo corporativo, o gestor solicita à psicóloga que altere discretamente o escore de um teste de personalidade para desclassificar uma candidata grávida. Quais vedações diretas do art. 2º do CEPP seriam violadas se ela cedesse?",
      options: [
        "Apenas as regras de divulgação publicitária previstas no art. 20 sobre mídias sociais.",
        "As alíneas 'a' (discriminação/violação de direitos) e 'h' (adulterar resultados e declarações falsas).",
        "Exclusivamente o dever de repasse de prontuário em caso de desligamento profissional (art. 15).",
        "Nenhuma norma do CEPP, pois processos seletivos privados seguem livremente critérios da empresa."
      ],
      correctIndex: 1,
      explanation: "Ceder a tal ordem infringiria gravemente o art. 2º, alínea 'a' (praticar ou ser conivente com discriminação e opressão) e alínea 'h' (interferir na validade/fidedignidade de instrumentos, adulterar resultados ou fazer declarações falsas), além do art. 3º, que exige compatibilidade entre práticas organizacionais e o Código de Ética."
    },
    {
      id: "sae-teoria-etica-e13",
      difficulty: "medio",
      question: "Uma psicóloga presta consultoria de desenvolvimento estratégico simultaneamente a duas empresas rivais no mesmo nicho e utiliza dados confidenciais do clima interno da primeira para orientar a segunda. Pelo art. 2º, alínea 'm' e art. 9º do CEPP, essa conduta:",
      options: [
        "É lícita porque o sigilo profissional aplica-se apenas a pessoas físicas em consultório clínico.",
        "É permitida caso ambas as empresas desconheçam a existência do contrato paralelo da psicóloga.",
        "É vedada por prestar serviços a organizações concorrentes gerando prejuízo e por violar sigilo institucional.",
        "Constitui estratégia competitiva de mercado recomendada na Psicologia Organizacional contemporânea."
      ],
      correctIndex: 2,
      explanation: "O art. 2º, alínea 'm' proíbe prestar serviços profissionais a organizações concorrentes de modo que possa resultar em prejuízo para as partes envolvidas, decorrente de informações privilegiadas; e o art. 9º protege explicitamente a intimidade de pessoas, grupos E organizações."
    },
    {
      id: "sae-teoria-etica-e14",
      difficulty: "medio",
      question: "De acordo com o art. 3º do Código de Ética Profissional do Psicólogo, qual avaliação prévia e contínua o psicólogo deve realizar ao ingressar, associar-se ou permanecer em uma instituição?",
      options: [
        "Analisar se missão, políticas, normas e práticas institucionais são compatíveis com o CEPP.",
        "Verificar exclusivamente se o salário ofertado supera a média regional da categoria profissional.",
        "Aceitar integralmente o regimento interno da organização mesmo quando contrariar direitos humanos.",
        "Solicitar autorização prévia do plenário do CFP antes de assinar qualquer contrato de trabalho."
      ],
      correctIndex: 0,
      explanation: "O art. 3º do CEPP dispõe que, para ingressar, associar-se ou permanecer em uma organização, o psicólogo considerará a missão, filosofia, políticas, normas e práticas nela vigentes e sua compatibilidade com o Código; existindo incompatibilidade, cabe recusar a prestação de serviços e, se necessário, comunicar aos órgãos competentes."
    },
    {
      id: "sae-teoria-etica-e15",
      difficulty: "medio",
      question: "Nos termos do art. 7º do CEPP, o psicólogo NÃO intervirá na prestação de serviços psicológicos que estejam sendo efetuados por outro profissional, salvo em exceções específicas. Qual opção apresenta exceções válidas do art. 7º?",
      options: [
        "Quando discordar da abordagem teórica do colega ou considerar que cobra honorários elevados demais.",
        "Quando um familiar pedir avaliação secreta sem que o paciente nem o psicólogo atual saibam do contato.",
        "Sempre que o segundo profissional possuir título de doutorado superior ao do colega inicialmente contratado.",
        "A pedido do colega, em urgência/emergência (com ciência imediata), após interrupção definitiva ou em equipe."
      ],
      correctIndex: 3,
      explanation: "O art. 7º do CEPP proíbe interferência indevida no trabalho de outro psicólogo, admitindo exatamente quatro exceções: (a) a pedido do profissional responsável; (b) em caso de emergência ou risco ao beneficiário, dando imediata ciência ao colega; (c) quando informado expressamente por qualquer das partes da interrupção voluntária e definitiva; e (d) em trabalho multiprofissional com divisão clara."
    },
    {
      id: "sae-teoria-etica-e16",
      difficulty: "medio",
      question: "Um psicólogo clínico é intimado como testemunha em processo criminal envolvendo fatos relatados por seu paciente em psicoterapia. À luz do art. 11 do CEPP e do ordenamento jurídico brasileiro (art. 207 CPP / art. 448 CPC), qual entendimento está correto?",
      options: [
        "A intimação judicial elimina automaticamente o sigilo, obrigando o psicólogo a relatar todas as sessões.",
        "O psicólogo comparece se intimado, mas invoca o dever ético-legal de sigilo, ponderando eventual art. 10.",
        "O psicólogo deve ignorar a intimação judicial sem responder ao juízo para proteger o consultório.",
        "O psicólogo deve enviar previamente o prontuário integral ao advogado da parte contrária antes da audiência."
      ],
      correctIndex: 1,
      explanation: "O art. 11 do CEPP dispõe que, quando requisitado a depor em juízo, o psicólogo poderá prestar informações considerando o previsto no Código. Tanto o CPP (art. 207) quanto o CPC (art. 448) resguardam o sigilo profissional: o psicólogo atende à intimação (não se omite), mas informa ao juiz seu dever de sigilo, só revelando algo em situações excepcionais compatíveis com o CEPP."
    },
    {
      id: "sae-teoria-etica-e17",
      difficulty: "medio",
      question: "Ao conduzir um grupo terapêutico em consultório ou serviço público, qual cuidado específico o art. 14 do Código de Ética Profissional do Psicólogo estabelece em relação ao sigilo?",
      options: [
        "Dispensar o dever de sigilo do psicólogo, já que falas em grupo são automaticamente consideradas públicas.",
        "Exigir que cada participante assine contrato de multa judicial caso comente algo fora da sala.",
        "Esclarecer aos participantes os limites do sigilo, já que a garantia absoluta depende também dos demais membros.",
        "Gravar todas as sessões grupais em vídeo para identificar quem eventualmente comentar conteúdos externos."
      ],
      correctIndex: 2,
      explanation: "O art. 14 do CEPP estabelece que a utilização de quaisquer meios de registro e observação da prática psicológica obedecerá às normas do Código, e que em trabalhos grupais o psicólogo deve esclarecer o dever ético de sigilo e seus limites práticos, pois embora o profissional esteja rigorosamente vinculado ao sigilo, não controla de modo absoluto a conduta externa dos demais integrantes."
    },
    {
      id: "sae-teoria-etica-e18",
      difficulty: "medio",
      question: "Conforme a Resolução CFP nº 01/2009 (alterada pela Res. CFP nº 05/2010), o que é obrigatório quanto ao registro documental decorrente da prestação de serviços psicológicos e seu prazo de guarda?",
      options: [
        "Manter registro documental/prontuário em local seguro por no mínimo 5 anos, assegurando acesso ético ao usuário.",
        "Dispensar qualquer registro escrito em psicoterapia particular para reduzir riscos de vazamento de dados.",
        "Descartar as fichas psicológicas imediatamente após a última sessão para garantir esquecimento documental.",
        "Entregar o registro documental original ao Conselho Regional de Psicologia ao final de cada ano civil."
      ],
      correctIndex: 0,
      explanation: "A Resolução CFP nº 01/2009 torna obrigatório o registro documental de todos os serviços psicológicos prestados, com guarda em condições que garantam sigilo e privacidade pelo prazo mínimo de 5 anos (ampliável por lei, determinação judicial ou especificidade do caso), resguardando o acesso do usuário às informações que lhe dizem respeito."
    },
    {
      id: "sae-teoria-etica-e19",
      difficulty: "dificil",
      question: "Nos termos dos arts. 16 e 17 do CEPP, quais deveres éticos regem a realização de estudos, pesquisas, docência e supervisão de estágios conduzidos por psicólogos?",
      options: [
        "A pesquisa científica dispensa o anonimato dos participantes sempre que for publicada em revista indexada.",
        "Avaliar riscos, garantir participação voluntária e anonimato (salvo interesse manifesto) e zelar pelos estagiários.",
        "Supervisores respondem apenas pela teoria ensinada, não tendo responsabilidade ética pelos atos do estagiário.",
        "Estudantes em estágio supervisionado podem utilizar o número de CRP do supervisor como se fosse próprio."
      ],
      correctIndex: 1,
      explanation: "O art. 16 do CEPP exige avaliar riscos em estudos e pesquisas, garantir caráter voluntário da participação após esclarecimento e assegurar o anonimato de pessoas, grupos ou organizações (salvo interesse manifesto destes). Já o art. 17 dispõe que caberá aos psicólogos docentes ou supervisores esclarecer, informar, orientar e exigir dos estudantes a observância dos princípios e normas do CEPP."
    },
    {
      id: "sae-teoria-etica-e20",
      difficulty: "dificil",
      question: "Convidada para um programa televisivo de grande audiência, uma psicóloga comenta as competências da profissão e evita ensinar o público leigo a corrigir um teste projetivo ao vivo. Quais artigos do CEPP fundamentam sua postura?",
      options: [
        "Apenas o art. 4º sobre estipulação prévia de honorários em contratos institucionais privados.",
        "Exclusivamente o art. 8º referente à autorização de responsáveis legais no atendimento de crianças.",
        "Somente o art. 15 que trata do encerramento de atividades e lacração de arquivos institucionais.",
        "Os arts. 18 (vedação a divulgar/ensinar técnicas privativas a leigos) e 19 (zelar pela imagem científica na mídia)."
      ],
      correctIndex: 3,
      explanation: "O art. 18 proíbe divulgar, ensinar, ceder, emprestar ou vender a leigos instrumentos e técnicas psicológicas que permitam ou facilitem o exercício ilegal da profissão (protegendo também a validade dos testes). O art. 19 orienta que, ao participar de veículos de comunicação, o psicólogo deve disseminar o conhecimento sobre atribuições, base científica e papel social da profissão."
    },
    {
      id: "sae-teoria-etica-e21",
      difficulty: "dificil",
      question: "Um paciente insatisfeito com sua psicoterapeuta atual agenda sessão com outro psicólogo pedindo 'uma psicoterapia paralela em segredo para comparar quem trabalha melhor', sem intenção de encerrar com a primeira. À luz do art. 7º do CEPP, qual conduta ética deve adotar o segundo psicólogo?",
      options: [
        "Recusar a psicoterapia paralela sigilosa, esclarecendo o art. 7º e orientando diálogo ou desligamento prévio.",
        "Iniciar imediatamente a psicoterapia paralela em segredo, pois a livre escolha do consumidor anula o CEPP.",
        "Contatar a primeira psicoterapeuta sem ciência do paciente e relatar as queixas íntimas feitas por ele.",
        "Atender o paciente gratuitamente por dois meses até que ele decida qual dos dois profissionais prefere."
      ],
      correctIndex: 0,
      explanation: "O art. 7º veda intervir na prestação de serviços psicológicos em curso por outro colega (salvo pedido do colega, urgência com ciência imediata, interrupção voluntária definitiva informada ou equipe integrada). Sem urgência nem interrupção definitiva, o segundo psicólogo não deve conduzir terapia paralela clandestina nem violar o sigilo telefonando à colega sem anuência; deve esclarecer o limite ético e devolver ao paciente a escolha responsável."
    },
    {
      id: "sae-teoria-etica-e22",
      difficulty: "dificil",
      question: "Um psicólogo concursado em um ambulatório público do SUS percebe a fila longa de espera e passa a distribuir cartões de seu consultório particular aos usuários triados na unidade, oferecendo 'desconto especial do SUS'. À luz do art. 2º e art. 20 do CEPP, essa conduta configura:",
      options: [
        "Iniciativa solidária legítima que amplia o acesso à saúde mental complementar no município.",
        "Prática admissível desde que o atendimento particular ocorra fora do horário de expediente público.",
        "Infração ética múltipla: desvio de usuários da instituição em benefício próprio, aliciamento e preço promocional.",
        "Mera irregularidade trabalhista interna, fora do alcance ético do Código Profissional do Psicólogo."
      ],
      correctIndex: 2,
      explanation: "O art. 2º, alínea 'l' proíbe expressamente desviar para serviço particular ou de outra instituição, visando benefício próprio, pessoas ou organizações atendidas por instituição com a qual o psicólogo mantenha qualquer tipo de vínculo; somam-se ainda a indução/aliciamento (art. 2º, 'i') e o uso do preço como propaganda (art. 20, 'd')."
    },
    {
      id: "sae-teoria-etica-e23",
      difficulty: "dificil",
      question: "Os pais de um adolescente de 15 anos que autorizaram sua psicoterapia exigem que a psicóloga relate integralmente tudo o que o filho conta nas sessões, inclusive se ele iniciou vida sexual consensual protegida. Como aplicar eticamente os arts. 9º e 13 do CEPP?",
      options: [
        "Entregar o relato detalhado das sessões, pois a autorização do art. 8º transfere o sigilo aos pais.",
        "Preservar o sigilo do adolescente, comunicando aos pais apenas o estritamente essencial em seu benefício.",
        "Interromper o atendimento sem avisar os responsáveis, mantendo encontros clandestinos com o jovem.",
        "Pedir que o adolescente redija um resumo semanal obrigatório de seus segredos para entregar aos pais."
      ],
      correctIndex: 1,
      explanation: "O art. 13 do CEPP determina que, no atendimento à criança, ao adolescente ou ao interdito, deve ser comunicado aos responsáveis o estritamente essencial para se promoverem medidas em seu benefício — preservando a privacidade e a autonomia progressiva do jovem (ECA). Sem situação de risco grave ou violência, confidências íntimas permanecem sob sigilo."
    },
    {
      id: "sae-teoria-etica-e24",
      difficulty: "dificil",
      question: "Um psicólogo clínico recebe ofício judicial solicitando o envio integral das anotações de sessões psicoterápicas e das folhas originais de testes psicológicos de um paciente em litígio trabalhista. Qual procedimento respeita o CEPP (arts. 9º, 11, 12 e 18) e a Res. CFP nº 06/2019?",
      options: [
        "Enviar imediatamente todas as anotações e folhas de testes ao cartório judicial para evitar desobediência.",
        "Rasgar os documentos antes de responder ao ofício alegando extravio acidental no consultório.",
        "Enviar somente as folhas de resposta dos testes para que o juiz e os advogados façam sua própria leitura.",
        "Responder fundamentadamente invocando o sigilo e a guarda privativa, ofertando se cabível documento técnico pertinente."
      ],
      correctIndex: 3,
      explanation: "Registros documentais sigilosos e protocolos originais de testes não devem ser enviados indiscriminadamente aos autos (arts. 9º, 12 e 18 do CEPP; Res. CFP nº 01/2009 e nº 06/2019). O psicólogo responde formalmente ao juízo (jamais ignora o ofício), expõe seus deveres ético-legais de sigilo e, quando couber e mediante avaliação ética/anuência, fornece apenas documento psicológico específico com o estritamente necessário."
    },
    {
      id: "sae-teoria-etica-e25",
      difficulty: "dificil",
      question: "Na interface entre o art. 12 do CEPP e a Resolução CFP nº 01/2009, como se diferenciam o 'prontuário multiprofissional' e o 'registro documental', e como proceder quando o próprio usuário solicita acesso aos seus registros?",
      options: [
        "O prontuário compartilhado contém só o necessário à equipe; o registro documental é privativo, mas o usuário tem direito de acesso ao que lhe concerne.",
        "Ambos são documentos públicos acessíveis livremente a familiares, empregadores e auditores externos.",
        "O usuário não tem direito de acessar nenhuma informação de seu prontuário nem solicitar relatório de atendimento.",
        "No prontuário multiprofissional registram-se confidências literais, e no registro documental apenas datas de presença."
      ],
      correctIndex: 0,
      explanation: "Pela Res. CFP nº 01/2009 e arts. 6º e 12 do CEPP, no prontuário multiprofissional (serviços de saúde) registra-se apenas o estritamente necessário aos objetivos do cuidado em equipe; já o registro documental privativo fica sob guarda exclusiva do psicólogo. O usuário (ou representante legal) tem direito de acesso às informações que lhe dizem respeito, resguardando-se dados de terceiros e protocolos restritos de testes."
    },
    {
      id: "sae-teoria-etica-e26",
      difficulty: "dificil",
      question: "Em um processo ético no CRP contra psicólogo reincidente que vinculou o CRP a promessas de cura e expôs pacientes em vídeos, o plenário regional decide pela penalidade máxima de cassação do exercício profissional. Segundo o art. 21 do CEPP e o Código de Processamento Disciplinar, qual condição jurídica é exigida para a eficácia dessa penalidade?",
      options: [
        "A decisão do CRP já é definitiva e irrecorrível, produzindo efeitos sem análise do Conselho Federal.",
        "A cassação depende de votação aberta dos pacientes prejudicados em assembleia pública estadual.",
        "O processo tramita em sigilo (até eventual penalidade pública) e a cassação exige 'ad referendum' do CFP.",
        "A penalidade de cassação só pode ser aplicada após condenação criminal prévia transitada em julgado."
      ],
      correctIndex: 2,
      explanation: "Nos termos do art. 21 do CEPP e do Código de Processamento Disciplinar (Res. CFP nº 11/2019), a apuração ética tramita sob sigilo com garantia de contraditório e ampla defesa; além disso, tanto a suspensão (até 30 dias) quanto a cassação do exercício profissional aplicadas por um CRP dependem de referendo ('ad referendum') do plenário do CFP, podendo haver recurso."
    }
  ]);

  // =========================================================================
  // 4. BIOETICA, LAICIDADE & ATENDIMENTO ONLINE TDICS (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("sae-teoria-bioetica-dh", [
    {
      id: "sae-teoria-bioetica-dh-e01",
      difficulty: "facil",
      question: "Na origem histórica do termo 'Bioética' nos anos 1970, como o bioquímico Van Rensselaer Potter concebeu essa nova disciplina em sua obra 'Bioethics: Bridge to the Future' (1971)?",
      options: [
        "Como uma ponte interdisciplinar entre o saber biológico/científico e os valores éticos voltados à sobrevivência humana.",
        "Como um conjunto de normas jurídicas exclusivas para regular honorários médicos em hospitais privados.",
        "Como um ramo da genética focado apenas em técnicas laboratoriais de clonagem e engenharia celular.",
        "Como um código religioso tradicional destinado a substituir a legislação civil em debates sobre saúde."
      ],
      correctIndex: 0,
      explanation: "Van Rensselaer Potter cunhou o neologismo 'bioética' (1970/1971) propondo uma 'ciência da sobrevivência' que construísse uma ponte entre o avanço rápido das ciências biológicas e a sabedoria ética das humanidades, integrando saúde humana, ecologia e responsabilidade com o futuro."
    },
    {
      id: "sae-teoria-bioetica-dh-e02",
      difficulty: "facil",
      question: "Qual sequência de marcos internacionais estruturou a ética contemporânea em pesquisas com seres humanos após abusos históricos no século XX (como os experimentos nazistas e o estudo de Tuskegee)?",
      options: [
        "Carta de Ottawa (1986), Lei nº 8.080 (1990) e Consenso de Washington (1989).",
        "Manifesto Behaviorista (1913), Lei nº 4.119 (1962) e Reforma Psiquiátrica italiana (1978).",
        "Código de Nuremberg (1947), Declaração de Helsinque (1964) e Relatório Belmont (1978).",
        "Tratado de Tordesilhas (1494), Convenção de Viena (1961) e Protocolo de Quioto (1997)."
      ],
      correctIndex: 2,
      explanation: "O Código de Nuremberg (1947) consagrou o consentimento voluntário após os crimes nazistas; a Declaração de Helsinque (1964) detalhou salvaguardas clínicas e revisão ética independente; e o Relatório Belmont (1978), elaborado após o escândalo de Tuskegee, consolidou os princípios de respeito às pessoas, beneficência e justiça."
    },
    {
      id: "sae-teoria-bioetica-dh-e03",
      difficulty: "facil",
      question: "Na Bioética principialista (Beauchamp & Childress), quais elementos são indispensáveis para que o Consentimento Livre e Esclarecido (TCLE) expresse genuinamente o princípio da Autonomia?",
      options: [
        "Assinatura rápida de formulário técnico extenso com jargões jurídicos na entrada do serviço.",
        "Informação clara e compreensível, capacidade decisória e voluntariedade livre de coerção ou manipulação.",
        "Concordância tácita presumida sempre que o paciente comparece a uma unidade pública de saúde.",
        "Autorização exclusiva do médico ou psicólogo responsável, dispensando diálogo com o usuário."
      ],
      correctIndex: 1,
      explanation: "Para Beauchamp e Childress, autonomia não se resume a assinar um papel burocrático: exige compreensão real das informações (riscos, benefícios e alternativas), competência para deliberar e decisão voluntária sem pressões externas, sendo um processo comunicacional contínuo."
    },
    {
      id: "sae-teoria-bioetica-dh-e04",
      difficulty: "facil",
      question: "Como se aplica o princípio bioético da Justiça (Beauchamp & Childress) na organização de serviços psicológicos e na distribuição de recursos em saúde?",
      options: [
        "Oferecendo atendimento prioritário apenas a usuários que possam pagar planos privados complementares.",
        "Distribuindo recursos de maneira aleatória por sorteio sem considerar vulnerabilidades clínicas ou sociais.",
        "Restringindo o acesso a tecnologias de saúde aos grupos de maior produtividade econômica na sociedade.",
        "Buscando distribuição equitativa de benefícios, riscos e acesso ao cuidado sem discriminação arbitrária."
      ],
      correctIndex: 3,
      explanation: "O princípio da justiça (especialmente a justiça distributiva) demanda equidade na alocação de recursos escassos de saúde, acesso justo aos benefícios do conhecimento científico e combate a discriminações por raça, gênero, renda ou deficiência — dialogando diretamente com a equidade do SUS."
    },
    {
      id: "sae-teoria-bioetica-dh-e05",
      difficulty: "facil",
      question: "Na Bioética de Proteção formulada na América Latina por Fermin Roland Schramm e Miguel Kottow, qual é a distinção conceitual entre 'vulnerabilidade' e 'vulneração'?",
      options: [
        "Vulnerabilidade é condição universal de todo ser vivo; vulneração é o desamparo concreto de grupos já feridos que exige proteção ativa.",
        "Vulnerabilidade aplica-se apenas a crianças; vulneração refere-se exclusivamente a doenças genéticas raras.",
        "Vulneração descreve a capacidade individual de resiliência; vulnerabilidade designa falhas hospitalares graves.",
        "Ambos os termos indicam o mesmo grau de risco, dispensando políticas públicas diferenciadas pelo Estado."
      ],
      correctIndex: 0,
      explanation: "Schramm e Kottow distinguem a vulnerabilidade antropológica (comum a toda existência humana) da vulneração (situação concreta de grupos efetivamente atingidos pela pobreza, exclusão ou violência, sem meios próprios para se proteger), justificando o dever moral e estatal de proteção."
    },
    {
      id: "sae-teoria-bioetica-dh-e06",
      difficulty: "facil",
      question: "Qual relação jurídica e ética conecta o Estado Laico previsto na Constituição Federal de 1988 (arts. 5º, VI e 19, I) ao exercício profissional da Psicologia no Brasil?",
      options: [
        "Obriga o Estado e os psicólogos a erradicarem expressões religiosas da cultura e da vida privada.",
        "Autoriza serviços públicos de saúde mental a adotarem a doutrina religiosa majoritária da população local.",
        "Assegura a separação entre instituições públicas/ciência e dogmas confessionais, garantindo liberdade de crença e não crença.",
        "Permite que psicólogos substituam o Código de Ética por preceitos confessionais quando atuam no setor privado."
      ],
      correctIndex: 2,
      explanation: "A laicidade constitucional garante igual proteção à liberdade de consciência, crença e não crença, impedindo que o Estado ou profissões regulamentadas imponham dogmas religiosos. Na Psicologia, assegura que qualquer cidadão receba acolhimento científico, ético e livre de proselitismo ou discriminação religiosa."
    },
    {
      id: "sae-teoria-bioetica-dh-e07",
      difficulty: "facil",
      question: "Conforme a Resolução CFP nº 09/2024, o que abrange a expressão 'serviços psicológicos prestados por meio de Tecnologias Digitais da Informação e da Comunicação (TDICs)'?",
      options: [
        "Exclusivamente videochamadas individuais de psicoterapia com duração fixa de cinquenta minutos.",
        "Qualquer serviço psicológico mediado por recursos digitais — síncronos ou assíncronos — dentro do exercício profissional.",
        "Apenas o envio automatizado de testes online corrigidos sem participação direta de um psicólogo.",
        "Somente palestras públicas gravadas e disponibilizadas gratuitamente em plataformas abertas de vídeo."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 09/2024 abrange os serviços psicológicos mediados por TDICs em diferentes formatos (síncronos, como vídeo e voz em tempo real, ou assíncronos, como mensagens e recursos digitais estruturados), desde que respeitem o CEPP, o rigor técnico-científico, o sigilo e a adequação à demanda."
    },
    {
      id: "sae-teoria-bioetica-dh-e08",
      difficulty: "facil",
      question: "À luz da Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018), como são classificadas as informações sobre saúde mental, vida sexual, origem racial ou convicção religiosa coletadas pelo psicólogo?",
      options: [
        "Como dados públicos irrestritos livremente compartilháveis para fins de marketing de clínicas.",
        "Como metadados administrativos comuns dispensados de medidas específicas de segurança digital.",
        "Como registros comerciais ordinários sujeitos apenas às regras privadas das operadoras de internet.",
        "Como 'dados pessoais sensíveis', submetidos a bases legais restritas e salvaguardas reforçadas de segurança."
      ],
      correctIndex: 3,
      explanation: "O art. 5º, II da LGPD define como 'dado pessoal sensível' informações sobre origem racial ou étnica, convicção religiosa, opinião política, saúde ou vida sexual, exigindo nível elevado de proteção, sigilo, minimização de coleta e medidas técnicas contra vazamentos ou acessos não autorizados."
    },
    {
      id: "sae-teoria-bioetica-dh-e09",
      difficulty: "facil",
      question: "Aprovada em 2005 com forte protagonismo da delegação brasileira e latino-americana, qual foi a inovação central da Declaração Universal sobre Bioética e Direitos Humanos da UNESCO?",
      options: [
        "Ampliou a bioética para além do plano biomédico individual, incorporando direitos humanos, determinantes sociais e meio ambiente.",
        "Reduziu toda a bioética mundial à regulação exclusiva de patentes farmacêuticas em países desenvolvidos.",
        "Revogou o princípio do consentimento livre e esclarecido em pesquisas clínicas com populações vulneráveis.",
        "Substituiu os códigos de ética profissionais nacionais por um único tribunal internacional unificado."
      ],
      correctIndex: 0,
      explanation: "A Declaração da UNESCO (2005) superou o enfoque restrito à bioética clínica biotecnológica ao incorporar formalmente dignidade humana, direitos humanos, justiça social, acesso equitativo à saúde, respeito à diversidade cultural e proteção das gerações futuras e da biosfera (Garrafa, 2005)."
    },
    {
      id: "sae-teoria-bioetica-dh-e10",
      difficulty: "medio",
      question: "Qual diretriz ética central foi consolidada pela Resolução CFP nº 08/2020 sobre o exercício profissional da Psicologia em relação às violências de gênero?",
      options: [
        "Determina que violências conjugais devem ser tratadas sempre como falhas neutras de comunicação do casal.",
        "Autoriza o psicólogo a recomendar a manutenção do casamento mesmo diante de risco à integridade física da mulher.",
        "Restringe o atendimento de mulheres em situação de violência exclusivamente a delegacias especializadas.",
        "Veda naturalizar, banalizar ou culpabilizar mulheres pelas violências sofridas, exigindo atuação protetiva em rede."
      ],
      correctIndex: 3,
      explanation: "A Resolução CFP nº 08/2020 estabelece normas para atuação frente às violências de gênero, proibindo práticas revitimizadoras, culpabilização da vítima ou discursos que naturalizem desigualdades machistas, e orientando acolhimento ético, sigilo responsável e articulação intersetorial."
    },
    {
      id: "sae-teoria-bioetica-dh-e11",
      difficulty: "medio",
      question: "Um cliente bissexual relata em psicoterapia que seu antigo terapeuta o pressionou a 'definir logo se é hétero ou gay para amadurecer emocionalmente'. À luz da Resolução CFP nº 08/2022, essa conduta do antigo profissional:",
      options: [
        "Constitui técnica psicanalítica clássica aceita para acelerar a consolidação da identidade adulta.",
        "Viola a resolução por invalidar e patologizar a bissexualidade (monossexismo/apagamento bissexual).",
        "É admissível quando o cliente relata dúvidas afetivas temporárias no início do processo terapêutico.",
        "Não se enquadra em normas do CFP porque apenas a homossexualidade possui resolução específica."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 08/2022 normatiza especificamente a atuação frente às bissexualidades e demais orientações não monossexuais, proibindo sua patologização, a imposição da norma monossexual ('fase', 'confusão' ou 'indecisão') e qualquer tentativa de conversão ou silenciamento."
    },
    {
      id: "sae-teoria-bioetica-dh-e12",
      difficulty: "medio",
      question: "Na interface entre a Resolução CFP nº 18/2002 (relações raciais) e os Direitos Humanos na saúde, qual postura caracteriza o letramento racial ético do psicólogo diante de queixas de discriminação no trabalho ou na escola?",
      options: [
        "Adotar 'cegueira racial' afirmando que 'somos todos humanos iguais' para evitar desconforto na sessão.",
        "Atribuir o mal-estar exclusivamente à hipersensibilidade emocional do usuário frente a críticas rotineiras.",
        "Reconhecer o racismo como determinante social do sofrimento sem patologizar a vítima nem ser conivente.",
        "Orientar o paciente a não mencionar experiências de racismo para manter foco em traços individuais."
      ],
      correctIndex: 2,
      explanation: "A Resolução CFP nº 18/2002 determina que psicólogos atuarão segundo princípios éticos contribuindo para a eliminação do racismo e veda qualquer conivência com discriminação racial. Ignorar o marcador racial ('daltonismo racial') silencia uma violência real e reproduz racismo institucional no cuidado."
    },
    {
      id: "sae-teoria-bioetica-dh-e13",
      difficulty: "medio",
      question: "Ao acompanhar uma pessoa transgênero em processo de cuidado em saúde, qual diretriz da Resolução CFP nº 01/2018 deve orientar a atuação psicológica?",
      options: [
        "Respeitar a autodeterminação de gênero e o nome social, evitando usar avaliação psicológica como barreira patologizante.",
        "Exigir diagnóstico obrigatório de transtorno psiquiátrico grave antes de reconhecer o nome social do usuário.",
        "Conduzir protocolo de dissuasão prolongada visando reconduzir a pessoa ao gênero designado ao nascimento.",
        "Encaminhar compulsoriamente o usuário a internação hospitalar para confirmar a estabilidade da identidade."
      ],
      correctIndex: 0,
      explanation: "A Resolução CFP nº 01/2018 afirma que travestilidades e transexualidades não constituem patologias, proíbe terapias conversivas ou práticas coercitivas, garante respeito ao nome social e à autodeterminação e orienta uma clínica afirmativa e ética voltada à autonomia."
    },
    {
      id: "sae-teoria-bioetica-dh-e14",
      difficulty: "medio",
      question: "Segundo o posicionamento técnico do CFP sobre Psicologia, Laicidade e Relações com a Religião e a Espiritualidade, qual distinção orienta a prática clínica?",
      options: [
        "Espiritualidade e religiosidade não podem ser sequer mencionadas em pesquisas ou sessões psicológicas.",
        "Religiosidade do terapeuta deve guiar o plano terapêutico sempre que o paciente compartilhar da mesma fé.",
        "Técnicas religiosas substituem legitimamente intervenções psicológicas quando o paciente manifesta pedido explícito.",
        "A vivência religiosa/espiritual do usuário é acolhida como fenômeno subjetivo, mas práticas confessionais são vedadas como intervenção psicológica."
      ],
      correctIndex: 3,
      explanation: "A Psicologia reconhece a dimensão histórica, cultural e subjetiva da espiritualidade e religiosidade na vida das pessoas (podendo escutá-la e investigá-la cientificamente), mas preserva o caráter laico da profissão: é vedado realizar pregações, orações guiadas como técnica clínica, rituais confessionais ou imposição moral religiosa."
    },
    {
      id: "sae-teoria-bioetica-dh-e15",
      difficulty: "medio",
      question: "Na prestação de serviços mediados por TDICs sob a Resolução CFP nº 09/2024, qual cuidado ético-contratual é indispensável ao distinguir atendimentos síncronos e recursos assíncronos (como mensagens entre sessões)?",
      options: [
        "Permitir troca ilimitada de mensagens de madrugada como substituto informal de plantões de urgência.",
        "Pactuar previamente modalidade, horários, limites de resposta, sigilo digital e protocolos claros de contingência.",
        "Cobrar por mensagens assíncronas sem informar previamente o usuário sobre valores ou enquadramento.",
        "Dispensar o registro documental sempre que o atendimento ocorrer exclusivamente por troca de textos."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 09/2024 exige transparência contratual: o psicólogo deve esclarecer previamente se o serviço é síncrono ou assíncrono, os limites de disponibilidade, os riscos de segurança digital, a forma de registro documental e os caminhos adequados para situações de urgência ou falha tecnológica."
    },
    {
      id: "sae-teoria-bioetica-dh-e16",
      difficulty: "medio",
      question: "À luz da LGPD (Lei nº 13.709/2018), como um psicólogo autônomo que realiza atendimento online deve aplicar os princípios da finalidade, adequação e necessidade (minimização) no tratamento de dados clínicos?",
      options: [
        "Coletar o máximo possível de documentos pessoais e fotos familiares para eventual uso comercial futuro.",
        "Armazenar prontuários em planilhas públicas sem senha para facilitar o acesso em múltiplos dispositivos.",
        "Coletar apenas dados estritamente necessários à finalidade assistencial, protegendo-os e esclarecendo seu uso.",
        "Transferir automaticamente toda a responsabilidade legal de segurança ao paciente por meio de cláusula genérica."
      ],
      correctIndex: 2,
      explanation: "Na LGPD, o psicólogo autônomo atua tipicamente como controlador dos dados pessoais tratados em seu consultório. Deve limitar a coleta ao estritamente necessário para a prestação psicológica (princípio da necessidade), informar de modo claro a finalidade, garantir segurança técnica/administrativa e responder adequadamente a eventuais incidentes."
    },
    {
      id: "sae-teoria-bioetica-dh-e17",
      difficulty: "medio",
      question: "Nas diretrizes éticas brasileiras para pesquisas com seres humanos (Resoluções CNS nº 466/2012 e nº 510/2016), qual é o papel do Termo de Assentimento Livre e Esclarecido (TALE) quando participantes são crianças ou adolescentes?",
      options: [
        "Garantir a escuta e a concordância voluntária da própria criança/adolescente em linguagem acessível, somada à autorização legal.",
        "Substituir integralmente a autorização dos pais ou responsáveis legais a partir dos 8 anos de idade.",
        "Obrigar o menor a participar do estudo sempre que a escola e os responsáveis já tenham assinado o TCLE.",
        "Dispensar a submissão do projeto ao Comitê de Ética em Pesquisa (CEP) quando realizado em escolas públicas."
      ],
      correctIndex: 0,
      explanation: "As Resoluções CNS nº 466/2012 e nº 510/2016 exigem não apenas o consentimento dos responsáveis legais (TCLE), mas também o assentimento (TALE) da criança, do adolescente ou da pessoa legalmente incapaz, formulado em linguagem adequada ao seu desenvolvimento — respeitando sua eventual recusa em participar."
    },
    {
      id: "sae-teoria-bioetica-dh-e18",
      difficulty: "medio",
      question: "Em diálogo crítico com o principialismo clássico, qual contribuição central a Bioética Feminista e a Ética do Cuidado (Carol Gilligan; Joan Tronto) trouxeram para a deliberação ética em Psicologia e Saúde?",
      options: [
        "Rejeitaram o conceito de direitos humanos por considerá-lo incompatível com relações familiares.",
        "Propuseram substituir critérios éticos por decisões puramente emocionais sem reflexão crítica.",
        "Defenderam que apenas mulheres possuem competência moral para atuar em serviços de saúde mental.",
        "Evidenciaram a interdependência relacional, a assimetria de poder e a responsabilidade situada no cuidado."
      ],
      correctIndex: 3,
      explanation: "Carol Gilligan (1982) e Joan Tronto ampliaram o debate ético além do sujeito abstrato e autossuficiente do racionalismo liberal, destacando que somos seres interdependentes e situados em relações de poder e gênero — exigindo atenção concreta, responsabilidade, competência e responsividade no cuidado."
    },
    {
      id: "sae-teoria-bioetica-dh-e19",
      difficulty: "dificil",
      question: "Em uma enfermaria de cuidados paliativos, a equipe médica propõe procedimentos invasivos fúteis que apenas prolongam o sofrimento de um paciente terminal lúcido que registrou Diretivas Antecipadas de Vontade recusando medidas extraordinárias. Qual conceito bioético descreve a obstinação fútil e qual papel cabe ao psicólogo?",
      options: [
        "Trata-se de ortotanásia adequada; o psicólogo deve convencer o paciente a aceitar os procedimentos invasivos.",
        "Trata-se de eutanásia ativa; o psicólogo deve afastar a família para acelerar o processo de morte.",
        "Trata-se de distanásia; o psicólogo favorece a escuta da autonomia do paciente, a comunicação com a equipe e o cuidado digno (ortotanásia).",
        "Trata-se de mistanásia hospitalar; o psicólogo tem competência legal para revogar prescrições médicas diretamente."
      ],
      correctIndex: 2,
      explanation: "Distanásia (obstinação terapêutica) é o prolongamento artificial e doloroso do processo de morrer por intervenções fúteis, em oposição à ortotanásia (morte no tempo natural com controle de sintomas e dignidade). Em cuidados paliativos, o psicólogo atua na defesa da autonomia, na mediação comunicacional entre paciente, família e equipe e no acolhimento existencial."
    },
    {
      id: "sae-teoria-bioetica-dh-e20",
      difficulty: "dificil",
      question: "Cunhado por Márcio Fabri dos Anjos e amplamente debatido na Bioética latino-americana, o conceito de 'mistanásia' (ou eutanásia social) denuncia qual realidade diretamente ligada à Psicologia e aos Direitos Humanos?",
      options: [
        "A morte precoce, evitável e miserável decorrente da negação estrutural de direitos básicos, saneamento e acesso à saúde.",
        "O alívio adequado da dor em pacientes oncológicos terminais por meio de equipe multiprofissional paliativa.",
        "A recusa voluntária e esclarecida de um paciente adulto capaz em participar de ensaio clínico experimental.",
        "A morte súbita inesperada durante procedimentos cirúrgicos eletivos em hospitais de alta tecnologia."
      ],
      correctIndex: 0,
      explanation: "Diferentemente de eutanásia ou ortotanásia, a mistanásia designa a 'morte infeliz e socialmente produzida' antes da hora, causada por miséria, desassistência, violência estatal ou negligência institucional. Na Bioética de Intervenção, enfrentar a mistanásia é imperativo ético-político de justiça e direitos humanos."
    },
    {
      id: "sae-teoria-bioetica-dh-e21",
      difficulty: "dificil",
      question: "No debate bioético sobre recusa de intervenções de saúde por motivos religiosos, qual diferenciação jurídica e ética prevalece entre um adulto plenamente capaz e uma criança sob responsabilidade parental em risco iminente de morte?",
      options: [
        "Em ambos os casos, a convicção religiosa dos pais ou do paciente prevalece de modo absoluto mesmo em risco fatal infantil.",
        "No adulto capaz pondera-se fortemente a autonomia e alternativas seguras; na criança prevalece a proteção integral à vida (ECA).",
        "A laicidade proíbe a equipe de saúde de dialogar com a família sobre alternativas terapêuticas compatíveis com sua fé.",
        "O psicólogo hospitalar deve impor suas próprias convicções morais à família para encerrar rapidamente o conflito."
      ],
      correctIndex: 1,
      explanation: "Na Bioética e na jurisprudência brasileira, adultos lúcidos e esclarecidos possuem ampla esfera de autonomia corporal (buscando-se diálogo respeitoso e alternativas clínicas seguras); já em relação a crianças, o poder familiar não autoriza dispor da vida do filho, prevalecendo o princípio constitucional da proteção integral e do melhor interesse da criança (ECA), sempre com acolhimento sem estigmatização religiosa."
    },
    {
      id: "sae-teoria-bioetica-dh-e22",
      difficulty: "dificil",
      question: "Comparando a revogada Resolução CFP nº 11/2018 com a vigente Resolução CFP nº 09/2024 no atendimento mediado por TDICs a pessoas em situações de emergência, desastres, urgência ou violação de direitos, qual mudança conceitual ocorreu?",
      options: [
        "A Res. 09/2024 passou a proibir de modo absoluto qualquer contato remoto em crises ou desastres.",
        "A Res. 09/2024 determinou que crises agudas online dispensam articulação com serviços presenciais locais.",
        "A Res. 09/2024 autorizou atendimentos remotos em crise sem necessidade de registro ou avaliação de risco.",
        "Superou-se a vedação rígida de 2018 pela avaliação técnica contextualizada, exigindo gestão de risco e articulação com a rede local."
      ],
      correctIndex: 3,
      explanation: "Enquanto a antiga Res. 11/2018 listava tais contextos como 'inadequados' de forma genérica (gerando impasses na pandemia e em crises reais), a Res. CFP nº 09/2024 adotou avaliação ética e técnica situada: permite acolhimento e intervenções mediadas por TDICs quando benéficas e seguras, exigindo plano de contingência, contatos de referência e articulação com a rede presencial local."
    },
    {
      id: "sae-teoria-bioetica-dh-e23",
      difficulty: "dificil",
      question: "Um psicólogo ativa secretamente um aplicativo gratuito de Inteligência Artificial conectado à nuvem para gravar, transcrever e resumir automaticamente suas sessões online, cujos termos permitem usar os áudios para treinar algoritmos. Essa conduta viola:",
      options: [
        "Apenas boas práticas de usabilidade digital, sem impacto sobre normas éticas ou legais brasileiras.",
        "O sigilo (CEPP art. 9º), o consentimento/registro (art. 14), a Res. CFP nº 09/2024 e a proteção de dados sensíveis (LGPD).",
        "Exclusivamente os direitos autorais da plataforma de videochamada utilizada durante a sessão online.",
        "Nenhuma norma, desde que o profissional apague o resumo gerado pela IA após copiar o texto ao prontuário."
      ],
      correctIndex: 1,
      explanation: "Gravar ou submeter conteúdos íntimos de sessões a serviços externos de IA sem consentimento explícito e sem garantias robustas de sigilo/não reutilização viola frontalmente o CEPP (arts. 9º e 14), a Res. CFP nº 09/2024 (segurança da informação e responsabilidade técnica indelegável) e a LGPD (tratamento irregular de dados pessoais sensíveis)."
    },
    {
      id: "sae-teoria-bioetica-dh-e24",
      difficulty: "dificil",
      question: "Uma psicóloga contrata uma plataforma comercial de prontuário eletrônico em nuvem para armazenar evoluções de seus atendimentos online, e meses depois ocorre vazamento por falta de autenticação segura e escolha de serviço inadequado. À luz da Res. CFP nº 09/2024 e da LGPD, de quem é a responsabilidade ética pelo zelo documental?",
      options: [
        "Permanece indelegável da psicóloga escolher ferramentas seguras, gerir acessos e responder eticamente pela guarda.",
        "Transfere-se integralmente à empresa de software, isentando a psicóloga de qualquer dever de verificação prévia.",
        "Fica dividida apenas entre o paciente e o provedor de internet residencial usado durante a videochamada.",
        "Inexiste responsabilidade ética em prontuários digitais porque a Res. CFP nº 01/2009 vale só para papel."
      ],
      correctIndex: 0,
      explanation: "Tanto a Resolução CFP nº 09/2024 quanto a Res. CFP nº 01/2009 e a LGPD reforçam que a responsabilidade pela escolha crítica da plataforma, criptografia, autenticação forte, sigilo e guarda segura dos registros psicológicos é indelegável do profissional — contratar terceiros não transfere o dever ético de diligência."
    },
    {
      id: "sae-teoria-bioetica-dh-e25",
      difficulty: "dificil",
      question: "Incorporada ao ordenamento brasileiro com status constitucional (e detalhada na Lei Brasileira de Inclusão — Lei nº 13.146/2015), a Convenção da ONU sobre os Direitos das Pessoas com Deficiência transformou a bioética e a Psicologia ao substituir o modelo médico-tutelar pelo:",
      options: [
        "Modelo assistencialista filantrópico centrado na institucionalização prolongada em abrigos fechados.",
        "Modelo meritocrático neutro que elimina políticas de acessibilidade para garantir igualdade formal.",
        "Modelo social da deficiência, focando remoção de barreiras, combate ao capacitismo e tomada de decisão apoiada.",
        "Modelo biomédico estrito que define capacidade civil exclusivamente pelo escore obtido em testes de QI."
      ],
      correctIndex: 2,
      explanation: "No modelo social da deficiência (LBI/2015), a deficiência não é um 'defeito' individual a ser isolado, mas resulta da interação entre impedimentos de longo prazo e barreiras atitudinais, comunicacionais e arquitetônicas. Na bioética e na clínica, valoriza-se a autonomia, acessibilidade e institutos como a tomada de decisão apoiada, combatendo o capacitismo e a interdição total arbitrária."
    },
    {
      id: "sae-teoria-bioetica-dh-e26",
      difficulty: "dificil",
      question: "Diante de conflitos bioéticos complexos em equipes multiprofissionais de saúde, o bioeticista espanhol Diego Gracia propõe o 'método deliberativo'. Qual é a característica central dessa metodologia?",
      options: [
        "Escolher imediatamente um dos extremos binários ('ou tudo ou nada') mediante votação secreta rápida.",
        "Delegar a decisão exclusivamente ao departamento jurídico hospitalar para evitar discussões clínicas.",
        "Aplicar regras fixas universais sem analisar as circunstâncias concretas nem escutar os envolvidos.",
        "Analisar fatos, identificar valores em conflito e construir cursos de ação intermediários prudentes que preservem ao máximo os valores."
      ],
      correctIndex: 3,
      explanation: "Para Diego Gracia, dilemas bioéticos raramente se resolvem bem pela lógica polarizada ('ou sigilo absoluto ou exposição total'): a deliberação moral analisa rigorosamente os fatos clínicos, identifica os valores em tensão e busca cursos intermediários prudentes, contextualizados e justificados — em plena sintonia com o princípio do menor prejuízo do CEPP."
    }
  ]);

  // =========================================================================
  // 5. PSICOLOGIA DA SAUDE & ATENCAO PRIMARIA — UBS/ESF (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("sae-problema-hospitalar", [
    {
      id: "sae-problema-hospitalar-e01",
      difficulty: "facil",
      question: "Em 1980, Joseph Matarazzo formulou a definição clássica de Psicologia da Saúde que estruturou o campo internacionalmente. Quais quatro grandes objetivos ela engloba?",
      options: [
        "Exclusivamente a psicoterapia breve em enfermarias cirúrgicas, sem atuação preventiva ou comunitária.",
        "Promoção e manutenção da saúde, prevenção e tratamento de doenças, estudo etiológico e aprimoramento de políticas de saúde.",
        "Substituição dos exames médicos laboratoriais por testes projetivos na avaliação de doenças infecciosas.",
        "Atuação restrita à seleção de pessoal em planos privados de saúde e auditoria financeira hospitalar."
      ],
      correctIndex: 1,
      explanation: "Matarazzo (1980) definiu a Psicologia da Saúde como o conjunto de contribuições educacionais, científicas e profissionais da Psicologia para (1) promover e manter a saúde, (2) prevenir e tratar doenças, (3) identificar correlatos etiológicos e diagnósticos de saúde/doença e (4) analisar e aprimorar o sistema e as políticas de saúde."
    },
    {
      id: "sae-problema-hospitalar-e02",
      difficulty: "facil",
      question: "Além dos quatro atributos essenciais da Atenção Primária à Saúde (acesso, longitudinalidade, integralidade e coordenação), quais são os três atributos derivados sistematizados por Barbara Starfield?",
      options: [
        "Alta densidade tecnológica, internação prolongada e fragmentação por especialidades médicas.",
        "Coparticipação financeira, triagem excludente por faixa etária e centralização ambulatorial.",
        "Prescrição padronizada, medicalização preventiva e distanciamento geográfico da comunidade.",
        "Orientação familiar, orientação comunitária e competência cultural no cuidado territorial."
      ],
      correctIndex: 3,
      explanation: "Barbara Starfield (2002) acrescentou aos quatro atributos essenciais três atributos derivados que qualificam a APS: orientação familiar (avaliar o contexto e os recursos da família), orientação comunitária (reconhecer necessidades de saúde do território) e competência cultural (respeitar valores, linguagens e modos de vida locais)."
    },
    {
      id: "sae-problema-hospitalar-e03",
      difficulty: "facil",
      question: "Na organização da Estratégia Saúde da Família (ESF) prevista na Política Nacional de Atenção Básica (PNAB), qual é a composição básica da equipe de referência e o papel estratégico do Agente Comunitário de Saúde (ACS)?",
      options: [
        "Médico, enfermeiro, técnico/auxiliar de enfermagem e ACS, sendo este o elo territorial entre comunidade e UBS.",
        "Exclusivamente psicólogo, psiquiatra e assistente social operando em regime de plantão hospitalar.",
        "Apenas médicos especialistas focais sem vínculo territorial nem realização de visitas domiciliares.",
        "Fisioterapeuta, nutricionista e farmacêutico substituindo integralmente a equipe de enfermagem na UBS."
      ],
      correctIndex: 0,
      explanation: "Conforme a PNAB, a equipe de Saúde da Família (eSF) é composta minimamente por médico, enfermeiro, auxiliar/técnico de enfermagem e Agentes Comunitários de Saúde (podendo integrar saúde bucal). Por residir e circular cotidianamente no território, o ACS é parceiro indispensável da Psicologia na leitura das vulnerabilidades e vínculos locais."
    },
    {
      id: "sae-problema-hospitalar-e04",
      difficulty: "facil",
      question: "Na classificação dos níveis de prevenção de Leavell e Clark aplicada à rotina da UBS, como se distinguem a prevenção secundária e a prevenção terciária?",
      options: [
        "Ambas ocorrem apenas antes do surgimento de qualquer fator de risco ou alteração biológica.",
        "A secundária limita sequelas definitivas; a terciária consiste em campanhas de vacinação infantil.",
        "A secundária busca diagnóstico e tratamento precoces (ex.: rastreamentos); a terciária visa reabilitação e redução de sequelas.",
        "A secundária evita sobrediagnóstico; a terciária substitui a Atenção Básica por internações preventivas."
      ],
      correctIndex: 2,
      explanation: "No modelo clássico de Leavell e Clark, a prevenção secundária atua no período inicial do agravo para detecção e intervenção precoces (ex.: rastreamento do câncer do colo do útero ou hipertensão inicial), enquanto a prevenção terciária atua na reabilitação e limitação de incapacidades em condições já instaladas (ex.: reabilitação psicossocial pós-AVC)."
    },
    {
      id: "sae-problema-hospitalar-e05",
      difficulty: "facil",
      question: "Qual marco internacional de 1978 consolidou a Atenção Primária à Saúde (APS) como eixo estruturante dos sistemas de saúde, afirmando a saúde como direito humano fundamental ('Saúde para Todos')?",
      options: [
        "O Código de Nuremberg, voltado originalmente à regulação de ensaios farmacológicos militares.",
        "A Declaração de Alma-Ata (OMS/UNICEF), que definiu a APS acessível, comunitária e intersetorial.",
        "O Relatório Flexner, que centralizou a formação médica exclusivamente em hospitais laboratoriais.",
        "O Tratado de Basileia, voltado à padronização de seguros privados de saúde na Europa ocidental."
      ],
      correctIndex: 1,
      explanation: "A Conferência Internacional sobre Cuidados Primários de Saúde em Alma-Ata (1978) estabeleceu a APS como porta de entrada e base dos sistemas nacionais de saúde, articulando cuidado clínico, participação comunitária, equidade e ação intersetorial — referência direta para a Reforma Sanitária brasileira e o SUS."
    },
    {
      id: "sae-problema-hospitalar-e06",
      difficulty: "facil",
      question: "No Brasil, a 8ª Conferência Nacional de Saúde (1986) formulou o conceito ampliado de saúde posteriormente incorporado à Constituição de 1988. Segundo esse conceito, a saúde é resultante:",
      options: [
        "Exclusivamente da ausência de agentes infecciosos detectáveis em exames laboratoriais de rotina.",
        "Unicamente da predisposição genética herdada combinada ao consumo regular de vitaminas industriais.",
        "Apenas da disponibilidade quantitativa de leitos de terapia intensiva em hospitais de grande porte.",
        "Das condições de alimentação, habitação, educação, renda, meio ambiente, trabalho, transporte, lazer e liberdade."
      ],
      correctIndex: 3,
      explanation: "O relatório final da 8ª Conferência Nacional de Saúde (1986) consolidou o conceito ampliado de saúde em sentido abrangente, reconhecendo-a como direito de cidadania e dever do Estado, produzida historicamente pelas condições de vida e organização social — fundamento da Psicologia na Saúde Coletiva."
    },
    {
      id: "sae-problema-hospitalar-e07",
      difficulty: "facil",
      question: "Instituídas pela Portaria GM/MS nº 635/2023 em substituição e atualização da lógica dos antigos NASF, qual é o formato das equipes eMulti na Atenção Primária à Saúde?",
      options: [
        "Equipes multiprofissionais (Ampliada, Complementar ou Estratégica) que atuam em corresponsabilidade com a eSF/APS.",
        "Serviços hospitalares de urgência psiquiátrica que operam desvinculados das Unidades Básicas de Saúde.",
        "Consultórios privados credenciados para ofertar psicoterapia individual fora do território das UBS.",
        "Comissões administrativas estaduais destinadas apenas à auditoria contábil de medicamentos básicos."
      ],
      correctIndex: 0,
      explanation: "A Portaria GM/MS nº 635/2023 retomou o financiamento federal das equipes multiprofissionais na APS por meio das eMulti (Ampliada, Complementar e Estratégica), recompondo a atuação de psicólogos e outras categorias em ações compartilhadas, grupos, visitas domiciliares, apoio matricial e teleinterconsulta junto às equipes de Saúde da Família."
    },
    {
      id: "sae-problema-hospitalar-e08",
      difficulty: "facil",
      question: "Na Atenção Primária do SUS, diversas UBS oferecem Práticas Integrativas e Complementares em Saúde (PICS — como rodas de yoga, meditação ou fitoterapia). Qual postura ética cabe ao psicólogo diante das PICS na unidade?",
      options: [
        "Adotar qualquer prática mística sem respaldo como se fosse técnica psicológica regulamentada pelo CRP.",
        "Proibir a equipe da UBS de ofertar atividades coletivas de bem-estar previstas na política pública.",
        "Respeitar ações coletivas da equipe no SUS sem vincular o título de psicólogo a técnicas não reconhecidas.",
        "Substituir integralmente a avaliação psicológica e o PTS por práticas integrativas padronizadas."
      ],
      correctIndex: 2,
      explanation: "Na UBS, o psicólogo dialoga respeitosamente com as ações multiprofissionais e políticas do SUS (como a PNPIC), mas observa rigorosamente o art. 2º, 'f' do CEPP: não vincula o título nem o exercício privativo da Psicologia a práticas sem reconhecimento científico e técnico pela profissão."
    },
    {
      id: "sae-problema-hospitalar-e09",
      difficulty: "facil",
      question: "No marco da Clínica Ampliada na Atenção Primária (Gastão Wagner de Sousa Campos; Política Nacional de Humanização), o que significa 'ampliar o objeto de trabalho' na UBS?",
      options: [
        "Transferir todos os usuários com queixas emocionais para hospitais especializados fora do município.",
        "Considerar não apenas a doença isolada, mas o sujeito singular em sua história, vínculos e vulnerabilidades.",
        "Aumentar o número de exames de imagem solicitados por consulta para acelerar o diagnóstico orgânico.",
        "Padronizar prescrições idênticas para todos os usuários que apresentem o mesmo índice glicêmico."
      ],
      correctIndex: 1,
      explanation: "A Clínica Ampliada não nega o saber técnico sobre a doença, mas o expande: toma como objeto o sujeito concreto que adoece em determinado contexto afetivo, familiar e socioeconômico, visando simultaneamente controle clínico e produção de autonomia."
    },
    {
      id: "sae-problema-hospitalar-e10",
      difficulty: "medio",
      question: "Segundo o modelo transacional de estresse e enfrentamento (coping) de Richard Lazarus e Susan Folkman (1984), como uma usuária recém-diagnosticada com diabetes na UBS avalia e enfrenta a condição?",
      options: [
        "Reage por reflexo biológico fixo e idêntico ao de qualquer outro paciente com a mesma glicemia.",
        "Elimina o estresse apenas reprimindo emoções negativas, pois o enfrentamento emocional é sempre disfuncional.",
        "Depende exclusivamente da gravidade objetiva do exame, independentemente dos recursos que percebe ter.",
        "Realiza avaliação primária (significado/ameaça) e secundária (recursos), combinando coping focado no problema e na emoção."
      ],
      correctIndex: 3,
      explanation: "No modelo de Lazarus e Folkman (1984), o estresse resulta da transação pessoa-ambiente mediada pela avaliação primária (dano, ameaça ou desafio) e secundária (recursos disponíveis). O enfrentamento combina estratégias focadas no problema (ex.: organizar rotina e alimentação) e na emoção (ex.: regulação afetiva e apoio social), ambas úteis conforme a controlabilidade da situação."
    },
    {
      id: "sae-problema-hospitalar-e11",
      difficulty: "medio",
      question: "Na Psicologia da Saúde e na Promoção de Saúde, o modelo da Salutogênese proposto por Aaron Antonovsky desloca a pergunta clássica 'o que causa doenças?' para 'o que gera saúde?'. Qual é seu construto central?",
      options: [
        "Senso de Coerência (compreensibilidade, manejabilidade e significância) articulado aos recursos de resistência.",
        "Neuroticismo constitucional herdado como preditor exclusivo de mortalidade cardiovascular precoce.",
        "Condicionamento aversivo sistemático voltado à eliminação imediata de hábitos alimentares culturais.",
        "Higienismo comportamental centrado na vigilância punitiva de desvios individuais na comunidade."
      ],
      correctIndex: 0,
      explanation: "Aaron Antonovsky (1979; 1987) propôs a Salutogênese como contraponto ao paradigma exclusivamente patogênico: pessoas e comunidades mantêm saúde mesmo sob adversidade quando dispõem de Recursos Gerais de Resistência (apoio social, renda, cultura) e de um forte Senso de Coerência (ver a vida como compreensível, manejável e dotada de sentido)."
    },
    {
      id: "sae-problema-hospitalar-e12",
      difficulty: "medio",
      question: "Um usuário participante do grupo de tabagismo na UBS volta a fumar após quatro meses de abstinência e sente vergonha de retornar à unidade. À luz do Modelo Transteórico (Prochaska & DiClemente), como a equipe deve manejar essa recaída?",
      options: [
        "Desligar o usuário do grupo por descumprimento das regras, reservando a vaga a pacientes disciplinados.",
        "Interpretar o episódio como falta definitiva de motivação e suspender o acompanhamento pela eSF.",
        "Acolher sem julgamento, ler a mudança em espiral, mapear gatilhos da recaída e replanejar estratégias.",
        "Exigir que o usuário assine termo de punição financeira caso volte a apresentar novo lapso futuro."
      ],
      correctIndex: 2,
      explanation: "No Modelo Transteórico, a mudança comportamental raramente é linear; ocorre em espiral, na qual lapsos e recaídas são frequentes e oferecem dados valiosos sobre gatilhos emocionais e situacionais. Acolhimento sem culpabilização preserva o vínculo com a UBS e aumenta a probabilidade de sucesso sustentado."
    },
    {
      id: "sae-problema-hospitalar-e13",
      difficulty: "medio",
      question: "Na Psiconeuroimunologia e na Psicologia da Saúde (Sheldon Cohen & Thomas Wills), como atua a hipótese do 'efeito amortecedor' (stress-buffering) do apoio social em usuários submetidos a adversidades crônicas?",
      options: [
        "O apoio social elimina magicamente a necessidade de acesso a medicamentos essenciais ou acompanhamento clínico.",
        "O apoio social percebido atenua a avaliação de ameaça e reduz a reatividade fisiológica ao estresse sob alta adversidade.",
        "Redes comunitárias produzem efeitos positivos apenas sobre a autoestima, sem impacto em indicadores biológicos.",
        "Apenas o número bruto de contatos superficiais importa, independentemente da qualidade afetiva dos vínculos."
      ],
      correctIndex: 1,
      explanation: "Cohen e Wills (1985) demonstraram dois caminhos pelos quais o apoio social protege a saúde: o efeito principal (benefício contínuo de pertencimento) e o efeito amortecedor (buffering), pelo qual contar com suporte emocional e instrumental em momentos de estresse intenso reduz a ativação neuroendócrina/inflamatória e o risco de adoecimento."
    },
    {
      id: "sae-problema-hospitalar-e14",
      difficulty: "medio",
      question: "Uma equipe de Saúde da Família e a psicóloga da eMulti elaboram um Projeto Terapêutico Singular (PTS) para um idoso viúvo com diabetes descompensada, tristeza persistente e isolamento social. Quais são os quatro momentos estruturantes desse PTS?",
      options: [
        "Triagem biomédica, prescrição de dose máxima de insulina, alta rápida e arquivo do prontuário.",
        "Aplicação de testes de QI, encaminhamento isolado ao ambulatório, espera em fila e controle de faltas.",
        "Notificação policial, afastamento da residência, internação preventiva e tutela administrativa da família.",
        "Diagnóstico ampliado, definição de metas pactuadas, divisão de responsabilidades (com referência) e reavaliação."
      ],
      correctIndex: 3,
      explanation: "Na Atenção Primária (Cadernos de Atenção Básica/MS; Campos), o PTS para casos complexos envolve quatro etapas dinâmicas e participativas: diagnóstico/hipóteses ampliadas (orgânicas, psíquicas e sociais), definição de metas de curto/médio/longo prazo com o usuário, divisão clara de responsabilidades com profissional de referência e reavaliação periódica."
    },
    {
      id: "sae-problema-hospitalar-e15",
      difficulty: "medio",
      question: "Na prática cotidiana da eMulti junto à Estratégia Saúde da Família, por que a 'consulta compartilhada' (atendimento conjunto entre psicóloga e médica ou enfermeira da UBS) é considerada ferramenta estratégica da APS?",
      options: [
        "Integra olhares biopsicossociais em tempo real, evita fragmentação e promove aprendizado mútuo entre profissionais.",
        "Serve apenas para economizar tempo de agenda atendendo dois pacientes diferentes na mesma sala.",
        "Substitui integralmente o direito ao sigilo individual, permitindo dispensar escuta reservada quando necessária.",
        "Tem como finalidade exclusiva treinar médicos da UBS para aplicar testes privativos da Psicologia."
      ],
      correctIndex: 0,
      explanation: "A consulta compartilhada é dispositivo central do Apoio Matricial na APS: fortalece a corresponsabilidade da equipe de referência (evitando o encaminhamento que 'passa o caso adiante'), integra leitura clínica e subjetiva no mesmo encontro e amplia a competência relacional de toda a equipe da UBS."
    },
    {
      id: "sae-problema-hospitalar-e16",
      difficulty: "medio",
      question: "Uma idosa com baixa escolaridade retorna à UBS tomando incorretamente seus anti-hipertensivos apesar de ter recebido receita impressa detalhada. Qual conceito de Psicologia da Saúde e qual técnica comunicacional ajudam a equipe a superar essa barreira?",
      options: [
        "Negligência voluntária do paciente; aplicar advertência verbal firme para reforçar disciplina doméstica.",
        "Analfabetismo irreversível; transferir o cuidado diretamente para hospital de alta complexidade.",
        "Literacia em saúde; usar linguagem acessível, apoios visuais e a técnica 'teach-back' (pedir que explique com suas palavras).",
        "Resistência inconsciente à autoridade médica; suspender a medicação até a paciente iniciar terapia longa."
      ],
      correctIndex: 2,
      explanation: "A Literacia em Saúde (Health Literacy — OMS) não é 'defeito do usuário', mas produto da interação entre habilidades pessoais e a clareza comunicacional dos serviços. A técnica 'teach-back' (pedir gentilmente que o usuário explique como vai tomar os remédios em casa) checa a eficácia da comunicação da equipe sem constranger o paciente."
    },
    {
      id: "sae-problema-hospitalar-e17",
      difficulty: "medio",
      question: "A Carta de Ottawa (1986) definiu cinco campos de ação estratégicos para a Promoção da Saúde. Qual alternativa reúne corretamente esses eixos que embasam a atuação ampliada na APS?",
      options: [
        "Privatização hospitalar, foco curativo individual, campanhas punitivas, exames seriados e isolamento técnico.",
        "Políticas públicas saudáveis, ambientes favoráveis, ação comunitária, habilidades pessoais e reorientação dos serviços.",
        "Vacinação obrigatória, construção de manicômios, seleção laboral, psicometria escolar e vigilância policial.",
        "Diagnóstico precoce, cirurgia ambulatorial, medicina estética, prescrição em massa e gestão corporativa."
      ],
      correctIndex: 1,
      explanation: "A Carta de Ottawa estruturou cinco campos interdependentes da Promoção da Saúde: (1) elaboração de políticas públicas saudáveis, (2) criação de ambientes favoráveis à saúde, (3) reforço da ação comunitária, (4) desenvolvimento de habilidades pessoais e (5) reorientação dos serviços de saúde para além da assistência curativa fragmentada."
    },
    {
      id: "sae-problema-hospitalar-e18",
      difficulty: "medio",
      question: "Na organização do trabalho na UBS, qual é a finalidade da 'territorialização participativa' (incluindo construção de mapas falantes com ACS e lideranças locais) para o psicólogo da eMulti?",
      options: [
        "Reconhecer vulnerabilidades, equipamentos sociais, potências comunitárias e barreiras de acesso para planejar ações contextualizadas.",
        "Delimitar rigidamente quem deve ser impedido de receber acolhimento em caso de urgência no bairro.",
        "Substituir o prontuário clínico individual por levantamentos estatísticos anônimos sem escuta singular.",
        "Cumprir exigência burocrática cartográfica anual sem repercussão no planejamento de grupos ou visitas."
      ],
      correctIndex: 0,
      explanation: "A territorialização viva permite à equipe e ao psicólogo mapear áreas de risco ambiental, violência, isolamento de idosos, escolas, praças, associações e redes de apoio — orientando desde grupos de promoção de saúde até articulações intersetoriais com CRAS e educação."
    },
    {
      id: "sae-problema-hospitalar-e19",
      difficulty: "dificil",
      question: "No manejo de condições crônicas na Atenção Primária (como depressão leve/moderada, dor crônica ou diabetes), o que caracteriza a 'Tomada de Decisão Compartilhada' (Shared Decision-Making — Elwyn et al.)?",
      options: [
        "Deixar o usuário escolher sozinho qualquer tratamento sem apresentar informações científicas sobre riscos e benefícios.",
        "Convencer o usuário a aceitar a primeira opção da diretriz clínica usando linguagem técnica persuasiva.",
        "Integrar a melhor evidência científica disponível aos valores, contexto e preferências do usuário por meio de diálogo transparente.",
        "Transferir toda deliberação terapêutica para familiares adultos mesmo quando o paciente está plenamente lúcido."
      ],
      correctIndex: 2,
      explanation: "A Tomada de Decisão Compartilhada supera tanto o paternalismo biomédico quanto o abandono ('escolha sozinho'): a equipe apresenta de modo compreensível opções, benefícios, riscos e incertezas baseados em evidências, enquanto o usuário traz seus valores, rotina e prioridades para pactuar o plano de cuidado."
    },
    {
      id: "sae-problema-hospitalar-e20",
      difficulty: "dificil",
      question: "Na Saúde Coletiva latino-americana (Jaime Breilh; Asa Cristina Laurell), por que muitos autores preferem o conceito de 'Determinação Social do Processo Saúde-Doença' à expressão 'Determinantes Sociais da Saúde' usada de forma fragmentada?",
      options: [
        "Porque enfatiza processos históricos e estruturais de reprodução social (classe, raça, gênero, trabalho), não fatores isolados desconectados.",
        "Porque rejeita a existência de influências biológicas ou genéticas no adoecimento crônico da população.",
        "Porque reduz a explicação das doenças exclusivamente às escolhas individuais de dieta e exercício físico.",
        "Porque defende que equipes de Atenção Primária devem atuar apenas em movimentos partidários fora da UBS."
      ],
      correctIndex: 0,
      explanation: "Autores da Epidemiologia Crítica Latino-Americana (Breilh; Laurell) argumentam que listar 'determinantes' como variáveis estatísticas soltas pode ocultar as relações históricas de poder, exploração do trabalho, racismo e desigualdade estrutural que produzem modos distintos de viver, adoecer e morrer."
    },
    {
      id: "sae-problema-hospitalar-e21",
      difficulty: "dificil",
      question: "Um homem de 68 anos com DPOC e hipertensão diz na UBS: 'Não vou largar o cigarro de vez porque é meu único alívio desde que perdi o emprego, mas aceito diminuir de duas carteiras para dez cigarros'. Um profissional da equipe quer dar alta por 'não adesão'. Qual manejo psicológico na APS é mais técnico?",
      options: [
        "Concordar com o desligamento, pois metas parciais contrariam os protocolos clínicos da Atenção Primária.",
        "Ameaçar o usuário com fotografias chocantes de pulmões doentes para forçar cessação imediata na consulta.",
        "Ignorar o tabagismo daí em diante e evitar abordar o tema novamente para não gerar desconforto emocional.",
        "Validar a autonomia e o passo inicial via Entrevista Motivacional, manter longitudinalidade e trabalhar redução gradual e apoio."
      ],
      correctIndex: 3,
      explanation: "Na longitudinalidade da APS combinada à Entrevista Motivacional (Miller & Rollnick) e à clínica ampliada, metas intermediárias pactuadas preservam o vínculo, reduzem danos imediatos, fortalecem a autoeficácia (Bandura) e abrem caminho concreto para avanços futuros — enquanto o confronto autoritário afasta o usuário do serviço."
    },
    {
      id: "sae-problema-hospitalar-e22",
      difficulty: "dificil",
      question: "A gerência de uma UBS solicita que a psicóloga da eMulti absorva sozinha todos os casos de ansiedade, insônia e tristeza das quatro equipes de Saúde da Família, liberando médicos e enfermeiros para 'focar apenas em pressão arterial e glicemia'. Qual análise técnica sustenta a recusa construtiva dessa divisão?",
      options: [
        "A proposta é ideal, pois a integralidade do SUS exige separar rigidamente a saúde do corpo da saúde da mente.",
        "Tal divisão reproduz o dualismo biomédico e gera filas; saúde mental na APS é responsabilidade compartilhada via matriciamento.",
        "A psicóloga da eMulti deve atender apenas crianças em idade escolar, deixando adultos exclusivamente ao CAPS.",
        "Transtornos ansiosos e insônia na UBS não configuram demanda de Atenção Primária, exigindo pronto-socorro."
      ],
      correctIndex: 1,
      explanation: "Segregar o 'mental' no psicólogo e o 'orgânico' no médico/enfermeiro viola o princípio da integralidade e inviabiliza a resolutividade da APS. Conforme a PNAB e os Cadernos de Atenção Básica (Saúde Mental na AB), a equipe da eSF também realiza escuta qualificada e cuidado longitudinal, apoiada pela eMulti por meio de matriciamento, grupos, consultas conjuntas e atendimentos específicos quando indicados."
    },
    {
      id: "sae-problema-hospitalar-e23",
      difficulty: "dificil",
      question: "Em uma UBS periférica, observa-se renovação automática mensal de benzodiazepínicos há anos para dezenas de mulheres sobrecarregadas por dupla jornada, violência e pobreza. À luz da Prevenção Quaternária (Jamoulle) e da crítica à medicalização (Conrad; Caponi), qual estratégia interdisciplinar é mais consistente?",
      options: [
        "Suspender abruptamente todos os benzodiazepínicos na próxima receita sem aviso nem acompanhamento clínico.",
        "Manter a renovação automática sem consultas presenciais para evitar insatisfação na sala de espera da UBS.",
        "Revisar prescrições com a equipe, ofertar grupos/escuta psicossocial, fortalecer rede intersetorial e pactuar desmame gradual seguro.",
        "Trocar todos os benzodiazepínicos por antipsicóticos sedativos de longa ação dispensando escuta territorial."
      ],
      correctIndex: 2,
      explanation: "A renovação acrítica de psicotrópicos medicaliza sofrimentos produzidos por desigualdade de gênero e precarização, gerando dependência e risco de quedas/déficit cognitivo. A Prevenção Quaternária na APS recusa tanto a cronificação medicamentosa quanto a retirada abrupta (risco de abstinência), articulando desprescrição gradual pactuada, acolhimento grupal/singular e ações comunitárias."
    },
    {
      id: "sae-problema-hospitalar-e24",
      difficulty: "dificil",
      question: "Durante consulta na UBS, uma mulher adulta relata agressões físicas recorrentes pelo companheiro, mas teme fazer boletim de ocorrência policial imediatamente por depender financeiramente dele e temer represálias. Como a equipe da APS deve diferenciar a notificação compulsória de saúde (SINAN — Lei nº 10.778/2003) da denúncia policial?",
      options: [
        "Preencher a notificação epidemiológica sigilosa (SINAN), acolher sem julgamento, construir plano de segurança e respeitar sua autonomia na decisão policial.",
        "Acionar imediatamente a polícia militar na porta da UBS contra a vontade dela, ignorando riscos de retaliação doméstica.",
        "Omitir qualquer registro no prontuário e no SINAN para evitar envolvimento da unidade básica em questões familiares.",
        "Condicionar o atendimento clínico futuro na UBS à apresentação prévia de boletim de ocorrência na delegacia."
      ],
      correctIndex: 0,
      explanation: "A notificação compulsória de violência interpessoal no SINAN (Lei nº 10.778/2003; Portarias do MS) tem caráter epidemiológico e sigiloso — NÃO é denúncia policial nem dispensa o respeito à segurança e autonomia da mulher adulta (salvo risco iminente à vida ou envolvimento de crianças/adolescentes/idosos, que exige acionamento dos órgãos de proteção). O cuidado na APS articula escuta protetiva, plano de segurança e rede (CREAS, Defensoria, Casa da Mulher)."
    },
    {
      id: "sae-problema-hospitalar-e25",
      difficulty: "dificil",
      question: "Em uma UBS com grande demanda de sofrimento psíquico comum (ansiedade, luto, insônia e isolamento), a equipe propõe criar grupos terapêuticos e rodas comunitárias no território. Qual fundamento técnico-político justifica priorizar dispositivos grupais na APS em vez de operar apenas por filas individuais?",
      options: [
        "Grupos servem apenas como solução precária e inferior para atender mais pessoas com menos custo financeiro.",
        "O dispositivo grupal elimina completamente a necessidade de atendimentos individuais na Atenção Básica.",
        "Grupos na UBS devem funcionar como aulas expositivas rígidas nas quais usuários escutam orientações em silêncio.",
        "Grupos potencializam apoio mútuo, desindividualizam sofrimentos sociais, fortalecem laços comunitários e ampliam acesso resolutivo."
      ],
      correctIndex: 3,
      explanation: "Na Psicologia da Saúde Coletiva (Pichon-Rivière; Dimenstein; CREPOP), o trabalho grupal na APS não é um 'substituto barato' da clínica individual: possui potência terapêutica própria ao romper o isolamento, produzir identificação solidária, desnaturalizar sofrimentos sociais compartilhados e qualificar o acesso sem excluir atendimentos individuais quando clinicamente indicados."
    },
    {
      id: "sae-problema-hospitalar-e26",
      difficulty: "dificil",
      question: "Na análise do processo de trabalho em saúde formulada por Emerson Merhy (tecnologias duras, leve-duras e leves), qual papel ocupam as 'tecnologias leves' no fazer cotidiano do psicólogo na Atenção Primária?",
      options: [
        "Correspondem aos equipamentos de exame físico e computadores de prontuário eletrônico instalados na UBS.",
        "Equivalem exclusivamente aos manuais nosológicos e protocolos clínicos padronizados pelo Ministério da Saúde.",
        "Designam as tecnologias relacionais — vínculo, acolhimento, escuta e autonomização — que orientam o cuidado vivo em ato.",
        "Referem-se a procedimentos de baixa importância técnica utilizados apenas quando faltam medicamentos na farmácia."
      ],
      correctIndex: 2,
      explanation: "Emerson Merhy (2002) distingue tecnologias duras (máquinas, equipamentos, exames), leve-duras (saberes estruturados, clínica, epidemiologia) e leves (tecnologias das relações no trabalho vivo em ato: acolhimento, vínculo, responsabilização e escuta). Na APS, as tecnologias leves são o núcleo ordenador que confere sentido ético e resolutividade às demais."
    }
  ]);

  // =========================================================================
  // 6. SUS, RAPS, CAPS & REFORMA PSIQUIATRICA (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("sae-problema-sus", [
    {
      id: "sae-problema-sus-e01",
      difficulty: "facil",
      question: "Qual ruptura histórica o art. 196 da Constituição Federal de 1988 ('A saúde é direito de todos e dever do Estado') operou em relação ao antigo modelo do INAMPS?",
      options: [
        "Superou o acesso restrito a trabalhadores com carteira assinada, instituindo acesso universal como direito de cidadania.",
        "Limitou o atendimento público gratuito apenas a pessoas formalmente inscritas em previdência privada.",
        "Extinguiu a participação dos municípios na gestão da saúde, centralizando hospitais no governo federal.",
        "Substituiu a rede pública estatal por convênios obrigatórios com operadoras comerciais de planos de saúde."
      ],
      correctIndex: 0,
      explanation: "Antes da Constituição de 1988 e da criação do SUS (Lei nº 8.080/1990), a assistência pública via INAMPS era contributiva e excludente, deixando trabalhadores informais e desempregados dependentes de filantropia. A Reforma Sanitária conquistou a saúde como direito universal, gratuito e dever estatal."
    },
    {
      id: "sae-problema-sus-e02",
      difficulty: "facil",
      question: "Conforme a Lei Orgânica da Saúde (Lei nº 8.080/1990), qual enunciado diferencia corretamente os princípios doutrinários da Universalidade e da Integralidade no SUS?",
      options: [
        "Universalidade refere-se a hospitais de alta complexidade; integralidade aplica-se apenas à vacinação básica.",
        "Integralidade garante gratuidade somente a pessoas de baixa renda; universalidade restringe-se a emergências.",
        "Universalidade assegura acesso de todas as pessoas aos serviços; integralidade articula ações preventivas e curativas em todos os níveis.",
        "Ambos os princípios são organizativos e regulam exclusivamente o repasse financeiro entre União e estados."
      ],
      correctIndex: 2,
      explanation: "No art. 7º da Lei nº 8.080/1990, a universalidade assegura acesso aos serviços de saúde em todos os níveis de assistência a qualquer pessoa no território nacional; já a integralidade é entendida como conjunto articulado e contínuo das ações e serviços preventivos e curativos, individuais e coletivos, conforme a complexidade de cada caso."
    },
    {
      id: "sae-problema-sus-e03",
      difficulty: "facil",
      question: "Na Lei nº 8.142/1990, que regulamenta a participação da comunidade na gestão do SUS, qual é a diferença entre as Conferências de Saúde e os Conselhos de Saúde?",
      options: [
        "Os Conselhos reúnem-se apenas a cada dez anos; as Conferências funcionam diariamente como gestoras de hospitais.",
        "As Conferências ocorrem a cada quatro anos para propor diretrizes; os Conselhos são permanentes e deliberativos.",
        "Apenas gestores e médicos integram os Conselhos, enquanto usuários participam somente das Conferências.",
        "Ambas têm caráter meramente consultivo, sem poder de fiscalizar planos ou recursos financeiros de saúde."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 8.142/1990 instituiu as duas instâncias colegiadas de controle social do SUS: as Conferências de Saúde (reunidas a cada 4 anos para avaliar a situação e propor diretrizes da política de saúde) e os Conselhos de Saúde (permanentes e deliberativos, com 50% usuários, 25% trabalhadores e 25% gestores/prestadores)."
    },
    {
      id: "sae-problema-sus-e04",
      difficulty: "facil",
      question: "Em dezembro de 1987, o II Congresso Nacional de Trabalhadores em Saúde Mental, realizado em Bauru (SP), inaugurou o Movimento da Luta Antimanicomial sob qual lema e data simbólica anual?",
      options: [
        "'Saúde para o Mercado', celebrado anualmente em 1º de maio com foco exclusivo em hospitais privados.",
        "'Hospício Humanizado e Seguro', lembrado em 27 de agosto em referência à regulamentação profissional.",
        "'Internação Precoce e Preventiva', comemorado em 7 de abril em alusão à fundação da Organização Mundial da Saúde.",
        "'Por uma sociedade sem manicômios', marcando o 18 de maio como Dia Nacional da Luta Antimanicomial."
      ],
      correctIndex: 3,
      explanation: "O Manifesto de Bauru (1987) representou a virada radical da Reforma Psiquiátrica Brasileira: passou-se de uma busca por reformar hospícios à defesa explícita da extinção da lógica manicomial ('Por uma sociedade sem manicômios'), somando trabalhadores, usuários e familiares em torno do 18 de maio (Amarante, 2007)."
    },
    {
      id: "sae-problema-sus-e05",
      difficulty: "facil",
      question: "Quais experiências municipais pioneiras do final da década de 1980 no Brasil demonstraram na prática a viabilidade de substituir o hospital psiquiátrico por cuidado comunitário aberto?",
      options: [
        "O primeiro CAPS em São Paulo (CAPS Prof. Luiz da Rocha Cerqueira, 1987) e os NAPS em Santos após intervenção na Casa de Saúde Anchieta (1989).",
        "A construção dos grandes hospitais-colônia estaduais no interior de Minas Gerais e do Rio de Janeiro nos anos 1920.",
        "A privatização integral da rede ambulatorial de saúde mental em capitais do Sul durante a década de 1970.",
        "A criação de comunidades terapêuticas rurais fechadas coordenadas exclusivamente por associações privadas."
      ],
      correctIndex: 0,
      explanation: "A fundação do CAPS Itapeva em São Paulo (1987) e a histórica intervenção da prefeitura de Santos na Casa de Saúde Anchieta (1989), substituindo o hospício por Núcleos de Atenção Psicossocial (NAPS 24h), residências e cooperativas de trabalho, inspiraram diretamente o modelo nacional de CAPS e a Lei nº 10.216/2001."
    },
    {
      id: "sae-problema-sus-e06",
      difficulty: "facil",
      question: "Instituída pela Portaria GM/MS nº 3.088/2011, a Rede de Atenção Psicossocial (RAPS) organiza o cuidado em saúde mental no SUS em sete componentes integrados. Qual opção lista componentes legítimos da RAPS?",
      options: [
        "Manicômios judiciários, hospitais-colônia de longa permanência, clínicas privadas isoladas e delegacias.",
        "Exclusivamente CAPS especializados, sem qualquer participação da Atenção Básica ou de hospitais gerais.",
        "Atenção Básica, Atenção Psicossocial Especializada (CAPS), Urgência/Emergência, Residencial Transitório, Hospitalar, Desinstitucionalização e Reabilitação.",
        "Apenas farmácias populares, prontos-socorros psiquiátricos fechados e tribunais de interdição civil."
      ],
      correctIndex: 2,
      explanation: "A RAPS (Portaria nº 3.088/2011) é uma rede integrada — não apenas sinônimo de CAPS — composta por sete eixos: Atenção Básica (UBS, eMulti, Consultório na Rua, CECCOs), Atenção Especializada (CAPS), Urgência e Emergência (SAMU, UPA), Atenção Residencial Transitória (UAs), Atenção Hospitalar (leitos em hospital geral), Desinstitucionalização (SRT, PVC) e Reabilitação Psicossocial."
    },
    {
      id: "sae-problema-sus-e07",
      difficulty: "facil",
      question: "Criado pela Lei nº 10.708/2003 como estratégia central de desinstitucionalização na RAPS, qual é o objetivo do Programa 'De Volta para Casa' (PVC)?",
      options: [
        "Financiar a reforma arquitetônica de enfermarias fechadas em antigos hospitais psiquiátricos privados.",
        "Conceder auxílio-reabilitação psicossocial mensal diretamente a egressos de longas internações psiquiátricas para apoiar sua autonomia.",
        "Oferecer passagens aéreas gratuitas a familiares que desejam visitar pacientes mantidos em manicômios.",
        "Conceder subsídio financeiro exclusivo a gestores municipais que ampliarem leitos psiquiátricos asilares."
      ],
      correctIndex: 1,
      explanation: "O Programa De Volta para Casa (Lei nº 10.708/2003) paga um benefício pecuniário mensal diretamente ao beneficiário egresso de longa internação em hospital psiquiátrico ou hospital de custódia, ampliando seu poder contratual, autonomia financeira e reinserção cidadã na cidade (em articulação com SRT e CAPS)."
    },
    {
      id: "sae-problema-sus-e08",
      difficulty: "facil",
      question: "Na organização dos Centros de Atenção Psicossocial conforme o porte populacional dos municípios (Portaria nº 336/2002 e RAPS), qual correspondência está correta?",
      options: [
        "CAPS I exige municípios acima de 500 mil habitantes; CAPS III destina-se apenas a cidades rurais pequenas.",
        "CAPS II atende exclusivamente crianças; CAPSi atende idosos acima de 65 anos em regime de internação.",
        "CAPSad atua apenas em hospitais federais; CAPS I funciona obrigatoriamente em regime 24 horas com leitos.",
        "CAPS I atende municípios/regiões acima de 15 mil habitantes; CAPS II acima de 70 mil; e CAPS III acima de 150 mil com funcionamento 24h."
      ],
      correctIndex: 3,
      explanation: "Na estrutura da RAPS, o CAPS I atende municípios ou regiões de saúde com mais de 15 mil habitantes (todas as faixas e demandas graves); o CAPS II atende populações acima de 70 mil; o CAPS III (e CAPSad III) opera 24 horas com acolhimento noturno em regiões acima de 150 mil habitantes; e CAPSi/CAPSad atendem acima de 70 mil habitantes."
    },
    {
      id: "sae-problema-sus-e09",
      difficulty: "facil",
      question: "Dentro do componente da Atenção Básica na RAPS, qual é a função específica das equipes de Consultório na Rua (eCR)?",
      options: [
        "Ofertar atenção integral itinerante, vínculo de baixa exigência e redução de danos à população em situação de rua.",
        "Realizar recolhimento compulsório noturno de pessoas em situação de rua para internação imediata fechada.",
        "Atuar exclusivamente dentro de prontos-socorros hospitalares aguardando a chegada espontânea dos usuários.",
        "Substituir os CAPS e os CRAS no acompanhamento exclusivo de moradores domiciliados de classe média."
      ],
      correctIndex: 0,
      explanation: "As equipes de Consultório na Rua (eCR) são dispositivos multiprofissionais móveis da Atenção Básica que desenvolvem ações compartilhadas e integradas no próprio espaço da rua, combinando cuidado clínico, saúde mental, redução de danos e articulação com UBS, CAPS e rede socioassistencial (SUAS)."
    },
    {
      id: "sae-problema-sus-e10",
      difficulty: "medio",
      question: "O art. 2º, parágrafo único da Lei nº 10.216/2001 elenca garantias fundamentais da pessoa com transtorno mental. Qual direito está expressamente previsto nesse dispositivo legal?",
      options: [
        "Restrição automática da comunicação com familiares durante os primeiros trinta dias de qualquer tratamento.",
        "Prioridade absoluta de internação em instituições fechadas afastadas dos centros urbanos para evitar estresse.",
        "Tratamento menos invasivo possível, sigilo, proteção contra abusos, informações claras e livre acesso aos meios de comunicação.",
        "Substituição do consentimento do usuário pela autorização administrativa da diretoria do serviço em todos os casos."
      ],
      correctIndex: 2,
      explanation: "O art. 2º da Lei nº 10.216/2001 consagra nove direitos fundamentais — incluindo melhor tratamento do sistema de saúde, humanidade e respeito, proteção contra abuso/exploração, sigilo, livre acesso aos meios de comunicação, informações sobre doença e tratamento, meios menos invasivos possíveis e tratamento preferencial em serviços comunitários."
    },
    {
      id: "sae-problema-sus-e11",
      difficulty: "medio",
      question: "Quanto ao encerramento (alta) das modalidades de internação psiquiátrica previstas nos arts. 7º, 8º e 9º da Lei nº 10.216/2001, qual regra legal está correta?",
      options: [
        "Na internação voluntária, o usuário não pode solicitar alta por escrito antes de completar noventa dias.",
        "A voluntária termina por pedido escrito do paciente ou determinação médica; a involuntária por pedido escrito familiar/responsável ou do médico especialista (avisando o MP); e a compulsória segue determinação judicial.",
        "Na internação involuntária, apenas o governador do estado possui competência para autorizar a alta clínica.",
        "Na internação compulsória, a equipe multiprofissional está proibida de enviar relatórios técnicos sugerindo alta."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 10.216/2001 regula rigorosamente o término de cada modalidade: a voluntária encerra-se por solicitação escrita do paciente ou determinação do médico assistente (art. 7º); a involuntária por pedido escrito do familiar/responsável legal ou do especialista responsável pelo tratamento, com comunicação ao MP (art. 8º); e a compulsória é decidida pelo juiz competente com base em avaliação técnica e condições de segurança (art. 9º)."
    },
    {
      id: "sae-problema-sus-e12",
      difficulty: "medio",
      question: "Na Rede de Atenção Psicossocial (RAPS), qual é o papel específico das Unidades de Acolhimento (UA — Adulto e Infantojuvenil) do componente de Atenção Residencial de Caráter Transitório?",
      options: [
        "Funcionar como hospitais psiquiátricos permanentes sem previsão de retorno do usuário à vida comunitária.",
        "Operar como instituições punitivas fechadas sem vínculo com os Centros de Atenção Psicossocial do município.",
        "Substituir as Residências Terapêuticas destinadas exclusivamente a egressos de antigos hospícios estaduais.",
        "Oferecer moradia transitória voluntária (até 6 meses) articulada ao CAPSad para usuários em vulnerabilidade social/familiar."
      ],
      correctIndex: 3,
      explanation: "As Unidades de Acolhimento (UAA e UAI) são serviços abertos, de caráter residencial transitório (permanência de até 6 meses) e adesão voluntária, referenciados pelo CAPSad, destinados a pessoas com necessidades decorrentes do uso de álcool e outras drogas em situação de acentuada vulnerabilidade social ou familiar — preservando vínculo territorial e autonomia."
    },
    {
      id: "sae-problema-sus-e13",
      difficulty: "medio",
      question: "Dentro do componente de Reabilitação Psicossocial da RAPS, qual é a função estratégica dos Centros de Convivência e Cultura (CECCOs) e das cooperativas de Economia Solidária?",
      options: [
        "Promover sociabilidade, produção cultural, circulação na cidade e geração de trabalho/renda rompendo a segregação.",
        "Concentrar apenas oficinas fechadas exclusivas para pacientes psiquiátricos sem contato com o restante do bairro.",
        "Aplicar trabalho manual repetitivo obrigatório sem remuneração como forma disciplinar de controle comportamental.",
        "Substituir o acompanhamento clínico de crises agudas dispensando a existência de CAPS III ou leitos hospitalares."
      ],
      correctIndex: 0,
      explanation: "Os CECCOs são espaços públicos abertos a toda a comunidade (não exclusivos a usuários de saúde mental) que promovem convivência, arte e cultura, enquanto cooperativas e empreendimentos de Economia Solidária constroem trabalho com valor social e renda real — concretizando a desinstitucionalização cultural na cidade."
    },
    {
      id: "sae-problema-sus-e14",
      difficulty: "medio",
      question: "Na regulamentação dos Serviços Residenciais Terapêuticos (SRT) do SUS (Portaria nº 3.090/2011), o que distingue o SRT Tipo I do SRT Tipo II?",
      options: [
        "O Tipo I destina-se apenas a crianças e adolescentes; o Tipo II atende exclusivamente usuários de álcool e drogas.",
        "O Tipo I funciona dentro de hospitais gerais; o Tipo II corresponde a enfermarias reformadas de manicômios.",
        "O Tipo I acolhe até 8 moradores com maior autonomia; o Tipo II acolhe até 10 moradores com elevada dependência e cuidados intensivos.",
        "O Tipo I exige pagamento mensal dos familiares; o Tipo II é mantido exclusivamente por doações filantrópicas."
      ],
      correctIndex: 2,
      explanation: "Ambos os tipos são casas inseridas na comunidade para egressos de longas internações psiquiátricas sem vínculo familiar: o SRT Tipo I acolhe até 8 moradores com necessidade de suporte moderado de moradia; o SRT Tipo II acolhe até 10 moradores com acentuado nível de dependência (frequentemente idosos e pessoas com agravos físicos associados) que requerem cuidados técnicos permanentes."
    },
    {
      id: "sae-problema-sus-e15",
      difficulty: "medio",
      question: "No funcionamento cotidiano de um CAPS, uma psicóloga assume a função de 'Técnica de Referência' de um grupo de usuários. Qual atribuição define corretamente esse papel?",
      options: [
        "Centralizar todas as decisões sozinha, impedindo outros profissionais da equipe de atenderem seus usuários.",
        "Coordenar o PTS de forma compartilhada, sustentar vínculo longitudinal e articular equipe, família e território.",
        "Limitar-se a tarefas burocráticas de arquivo e marcação de consultas externas sem contato clínico direto.",
        "Decidir unilateralmente sobre medicação e alta hospitalar dispensando reuniões interdisciplinares do CAPS."
      ],
      correctIndex: 1,
      explanation: "Inspirado em Gastão Campos e nos manuais dos CAPS, o Técnico de Referência (que pode ser psicólogo, assistente social, enfermeiro, terapeuta ocupacional, médico etc.) é o elo organizador do PTS com o usuário e a família, articulando a equipe multiprofissional e a rede territorial — jamais operando como posse individualizada do caso."
    },
    {
      id: "sae-problema-sus-e16",
      difficulty: "medio",
      question: "Em 'Saúde Mental e Atenção Psicossocial', Paulo Amarante conceitua a Reforma Psiquiátrica como um 'processo social complexo' que envolve quatro dimensões indissociáveis. Quais são elas?",
      options: [
        "Dimensão farmacológica, dimensão cirúrgica, dimensão hospitalar asilar e dimensão mercadológica privada.",
        "Dimensão individual, dimensão genética, dimensão escolar e dimensão estritamente judicial punitiva.",
        "Dimensão preventiva primária, dimensão secundária, dimensão terciária e dimensão laboratorial básica.",
        "Dimensão teórico-conceitual, dimensão técnico-assistencial, dimensão jurídico-política e dimensão sociocultural."
      ],
      correctIndex: 3,
      explanation: "Paulo Amarante (2007) demonstra que a Reforma Psiquiátrica vai muito além de reformas administrativas: exige transformar conceitos/epistemologia (teórico-conceitual), construir serviços abertos (técnico-assistencial), reformar leis e direitos civis (jurídico-política) e transformar o imaginário social sobre a loucura (sociocultural)."
    },
    {
      id: "sae-problema-sus-e17",
      difficulty: "medio",
      question: "Na obra clínica e institucional de Nise da Silveira ('Imagens do Inconsciente', Engenho de Dentro e Casa das Palmeiras), qual é o papel terapêutico do conceito de 'afeto catalisador'?",
      options: [
        "O vínculo afetivo genuíno e respeitoso (com terapeutas ou animais coterapeutas) como ponte para reorganização psíquica e retorno à realidade compartilhada.",
        "A indução controlada de choque emocional intenso por meio de contenção física para interromper delírios agudos.",
        "A neutralidade afetiva rígida que proíbe qualquer demonstração de acolhimento durante atividades expressivas.",
        "A substituição de qualquer relação humana na enfermaria por protocolos padronizados de medicação sedativa."
      ],
      correctIndex: 0,
      explanation: "Nise da Silveira observou que a presença acolhedora, estável e não invasiva — o 'afeto catalisador' (inclusive por meio de cães e gatos como coterapeutas na Casa das Palmeiras) — articulada à 'emoção de lidar' na pintura e modelagem, possibilitava que pessoas gravemente dissociadas reconstruíssem laços com o mundo sem violência manicomial."
    },
    {
      id: "sae-problema-sus-e18",
      difficulty: "medio",
      question: "Na operacionalização da Lei nº 8.080/1990 e do Decreto nº 7.508/2011 (Regiões de Saúde), como se articulam a descentralização e a regionalização para garantir a RAPS em municípios de pequeno porte?",
      options: [
        "Cada município pequeno fica obrigado a construir sozinho um hospital geral e um CAPS III completo.",
        "A União assume diretamente a gestão diária de todas as UBS municipais sem participação dos estados.",
        "Municípios vizinhos organizam-se em Regiões de Saúde pactuadas (CIB/CIR), compartilhando serviços especializados de referência.",
        "Municípios abaixo de 15 mil habitantes ficam dispensados de ofertar cuidados em saúde mental na Atenção Básica."
      ],
      correctIndex: 2,
      explanation: "A descentralização municipalizada do SUS não significa autossuficiência isolada: pela regionalização e pactuação interfederativa (Comissões Intergestores Regional/Bipartite/Tripartite — CIR/CIB/CIT), municípios pequenos garantem cuidado territorial na UBS e compartilham referências regionais (CAPS, CAPS III, leitos em Hospital Geral)."
    },
    {
      id: "sae-problema-sus-e19",
      difficulty: "dificil",
      question: "Publicada pelo Conselho Nacional de Justiça em consonância com a Lei nº 10.216/2001 e a Convenção da ONU sobre Pessoas com Deficiência, qual transformação histórica instituiu a Resolução CNJ nº 487/2023?",
      options: [
        "Ampliou o número de manicômios judiciários estaduais e tornou perpétuas as medidas de segurança fechadas.",
        "Transferiu a gestão clínica dos Centros de Atenção Psicossocial das secretarias de saúde para o sistema prisional.",
        "Proibiu psicólogos do SUS de participarem da elaboração de Projetos Terapêuticos Singulares em casos judiciais.",
        "Instituiu a Política Antimanicomial do Poder Judiciário, prevendo o fechamento progressivo dos HCTPs e cuidado na RAPS."
      ],
      correctIndex: 3,
      explanation: "A Resolução CNJ nº 487/2023 enfrentou um dos últimos bastiões asilares do Brasil — os Hospitais de Custódia e Tratamento Psiquiátrico (HCTPs, antigos manicômios judiciários) — determinando seu fechamento gradual e redirecionando a atenção às pessoas com transtorno mental em conflito com a lei para a RAPS/SUS e Equipes de Avaliação e Acompanhamento (EAP)."
    },
    {
      id: "sae-problema-sus-e20",
      difficulty: "dificil",
      question: "O Relatório da Inspeção Nacional em Comunidades Terapêuticas (CFP, MPF e Mecanismo Nacional de Prevenção e Combate à Tortura, 2018) apresentou críticas incisivas a instituições de caráter asilar/fechado. Quais violações estruturais foram denunciadas?",
      options: [
        "Excesso de liberdade de circulação dos acolhidos e adoção irrestrita da estratégia de redução de danos.",
        "Privação de liberdade, isolamento familiar, imposição religiosa, trabalho forçado ('laborterapia') e ruptura com a Lei 10.216/2001.",
        "Falta de prescrição obrigatória de eletroconvulsoterapia e ausência de muros altos para contenção disciplinar.",
        "Superfinanciamento exclusivo dos CAPSad em detrimento da abertura de leitos psiquiátricos privados fechados."
      ],
      correctIndex: 1,
      explanation: "A Inspeção Nacional (CFP/MPF/MNPCT) documentou violações sistemáticas de direitos humanos em comunidades terapêuticas de lógica asilar — como internações forçadas sem laudo/comunicação ao MP, retenção de documentos, castigos, proselitismo religioso compulsório e trabalho não remunerado — incompatíveis com o modelo antimanicomial e laico da RAPS."
    },
    {
      id: "sae-problema-sus-e21",
      difficulty: "dificil",
      question: "Em 'Libertando Identidades: da reabilitação psicossocial à cidadania possível' (1999), Benedetto Saraceno critica concepções rasas de reabilitação nos serviços comunitários. Como ele define autenticamente a Reabilitação Psicossocial?",
      options: [
        "Como aumento do poder contratual e reconstrução de cidadania plena nos três cenários: habitar, rede social e trabalho com valor social.",
        "Como preenchimento do tempo ocioso dos usuários com artesanato repetitivo para mantê-los calmos dentro do CAPS.",
        "Como adaptação comportamental estrita às normas familiares, aceitando a incapacidade civil definitiva do usuário.",
        "Como etapa exclusivamente pós-cura biológica que só pode começar após remissão completa de todos os sintomas."
      ],
      correctIndex: 0,
      explanation: "Saraceno denuncia a reabilitação reduzida a mero 'entretenimento' ou 'habilitação adaptativa' que infantiliza o usuário. Propõe reabilitar como processo ético-político de ampliar o poder contratual (troca de bens, afetos e mensagens) em três eixos reais: habitar (casa, não apenas teto), rede social e trabalho (produção com valor real)."
    },
    {
      id: "sae-problema-sus-e22",
      difficulty: "dificil",
      question: "Na experiência de Trieste (Giuseppe Dell'Acqua e Roberto Mezzina) incorporada pela Atenção Psicossocial brasileira, como se reinterpreta o manejo da 'crise psíquica grave' em contraste com o modelo biomédico-asilar?",
      options: [
        "A crise é lida apenas como emergência biológica isolada que exige remoção imediata para hospital distante sem escuta.",
        "A crise deve ser deixada sem intervenção técnica para evitar qualquer interferência na liberdade individual.",
        "A crise é acolhida como momento crítico de ruptura existencial-relacional no território, com vínculo contínuo e sem ruptura de laços.",
        "A crise comprova o fracasso definitivo do acompanhamento em CAPS, exigindo interdição judicial permanente."
      ],
      correctIndex: 2,
      explanation: "Dell'Acqua e Mezzina mostraram que a resposta institucional define o curso da crise: enquanto a internação asilar rompe vínculos e cronifica, o acolhimento territorial ativo (CAPS III 24h, visitas intensivas, rede familiar, leito breve em hospital geral se necessário) atravessa a crise preservando o sujeito, seus laços e sua cidadania."
    },
    {
      id: "sae-problema-sus-e23",
      difficulty: "dificil",
      question: "Abílio da Costa-Rosa sistematizou a oposição entre o 'Modo Asilar' e o 'Modo Psicossocial' em quatro parâmetros institucionais. Qual característica distingue claramente um CAPS orientado pelo Modo Psicossocial?",
      options: [
        "Organograma vertical rígido centrado no médico, foco exclusivo no sintoma orgânico e usuário passivo.",
        "Horizontalidade interdisciplinar, implicação subjetiva do usuário, inclusão da família/território e ética da autonomia.",
        "Separação estrita entre equipe técnica e comunidade, com foco prioritário na supressão rápida de queixas por fármacos.",
        "Funcionamento fechado de portas trancadas para proteger a população do bairro contra usuários em sofrimento."
      ],
      correctIndex: 1,
      explanation: "Costa-Rosa (2000) contrasta o Modo Asilar (doença-cura, organograma vertical, sujeito-objeto passivo, segregação) com o Modo Psicossocial (sujeito-grupo inserido no território, interdisciplinaridade horizontal/cogestão, implicação ativa do usuário e ética emancipatória orientada à singularidade e cidadania)."
    },
    {
      id: "sae-problema-sus-e24",
      difficulty: "dificil",
      question: "Um município de 38 mil habitantes conta com UBS/eMulti e CAPS I diurno, mas não possui CAPS III próprio. Diante de uma crise psicótica aguda noturna com risco de autoagressão, um gestor local afirma que 'sem CAPS III, o único caminho é transferir para um hospital psiquiátrico privado a 200 km'. À luz da Portaria nº 3.088/2011 (RAPS), qual alternativa regionalizada é tecnicamente correta?",
      options: [
        "Confirmar a transferência ao hospital psiquiátrico distante, pois municípios menores não integram a RAPS.",
        "Manter o paciente sem assistência clínica em delegacia municipal até a abertura do CAPS I na manhã seguinte.",
        "Fechar o CAPS I diurno para redirecionar todo o orçamento municipal à compra de leitos em hospícios privados.",
        "Acionar a rede pactuada da Região de Saúde: SAMU/UPA, leito breve em Hospital Geral local/regional ou CAPS III regional, articulados ao CAPS I e UBS."
      ],
      correctIndex: 3,
      explanation: "Na lógica regionalizada da RAPS (Portaria nº 3.088/2011), municípios de menor porte não precisam nem devem recorrer ao asilo distante: pactuam na Região de Saúde (CIR/CIB) retaguarda noturna e de crise via SAMU 192, UPA, leitos de saúde mental em Hospital Geral próximo e/ou CAPS III regional, mantendo comunicação direta com o CAPS I e a UBS de origem."
    },
    {
      id: "sae-problema-sus-e25",
      difficulty: "dificil",
      question: "Na implementação do Apoio Matricial entre CAPS e UBS (Gastão Campos; Guia Prático de Matriciamento em Saúde Mental/MS), surgem dois impasses frequentes: a UBS quer 'passar' todos os sofrimentos leves ao CAPS, ou o CAPS se recusa a assumir casos graves alegando que 'a UBS dá conta'. Qual princípio técnico resolve ambos os extremos?",
      options: [
        "Corresponsabilização longitudinal: a UBS mantém o vínculo territorial, o CAPS apoia pedagogicamente e compartilha ou assume cuidado intensivo conforme gravidade.",
        "Hierarquia vertical rígida na qual o CAPS audita e pune equipes da UBS que enviarem encaminhamentos inadequados.",
        "Extinção dos encontros de discussão de casos para que cada unidade atue de maneira totalmente independente.",
        "Transferência automática de qualquer usuário que faça uso de antidepressivo da UBS para regime intensivo no CAPS."
      ],
      correctIndex: 0,
      explanation: "O Apoio Matricial (Campos & Domitti, 2007) não é 'devolução burocrática' nem 'desresponsabilização': opera sob lógica de corresponsabilidade entre equipe de referência (UBS) e apoiadores especializados (CAPS/eMulti), calibrando o grau de intervenção compartilhada ou especializada conforme risco, vulnerabilidade e singularidade de cada PTS."
    },
    {
      id: "sae-problema-sus-e26",
      difficulty: "dificil",
      question: "A 'Política do Ministério da Saúde para a Atenção Integral a Usuários de Álcool e Outras Drogas' (2003) representou uma inflexão ético-política no SUS. Qual paradigma ela contrapôs ao modelo moral-proibicionista da 'guerra às drogas'?",
      options: [
        "A criminalização sanitária do consumo aliada à internação compulsória generalizada como primeira escolha.",
        "A entrega do cuidado de dependentes químicos exclusivamente a entidades religiosas sem supervisão do SUS.",
        "A atenção psicossocial territorial (CAPSad), a Redução de Danos, o combate ao estigma e o reconhecimento do usuário como sujeito de direitos.",
        "A restrição do atendimento no SUS apenas a usuários que comprovem seis meses prévios de abstinência total."
      ],
      correctIndex: 2,
      explanation: "Ao assumir a questão de álcool e outras drogas como problema de saúde pública (e não apenas de segurança/justiça ou falha moral), a Política de 2003 articulou os CAPSad, a Redução de Danos, o cuidado em liberdade e a intersetorialidade — recusando o estigma e a exclusão como respostas terapêuticas."
    }
  ]);

  // =========================================================================
  // 7. PSICOLOGIA EM EMERGENCIAS, DESASTRES & CRISES (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("sae-problema-emergencias", [
    {
      id: "sae-problema-emergencias-e01",
      difficulty: "facil",
      question: "A Política Nacional de Proteção e Defesa Civil (Lei nº 12.608/2012) organiza a Gestão Integral de Riscos e Desastres em cinco ações articuladas: prevenção, mitigação, preparação, resposta e recuperação. O que caracteriza especificamente a etapa de 'mitigação'?",
      options: [
        "O socorro médico emergencial e a busca de desaparecidos nas primeiras horas após o impacto.",
        "A reconstrução definitiva de casas e estradas nos anos posteriores ao encerramento da calamidade.",
        "As medidas estruturais e não estruturais voltadas a reduzir ou limitar a intensidade dos impactos adversos de ameaças.",
        "O registro exclusivo de estatísticas criminais após a desmobilização dos abrigos temporários municipais."
      ],
      correctIndex: 2,
      explanation: "Na Gestão Integral de Riscos (Lei nº 12.608/2012; UNDRR), a prevenção visa evitar a criação de novos riscos; a mitigação busca diminuir ou limitar os impactos adversos de ameaças já existentes (ex.: obras de drenagem, sistemas de alerta e planos comunitários); a preparação capacita para responder; a resposta atua no evento; e a recuperação reconstitui o território."
    },
    {
      id: "sae-problema-emergencias-e02",
      difficulty: "facil",
      question: "Na terminologia técnica da Gestão de Riscos de Desastres (UNDRR / Defesa Civil / CREPOP), como se articulam conceitualmente 'ameaça', 'vulnerabilidade' e 'risco'?",
      options: [
        "O risco resulta da interação entre uma ameaça (física ou tecnológica), a exposição e a vulnerabilidade socioambiental.",
        "Ameaça e vulnerabilidade são sinônimos perfeitos que descrevem apenas o volume pluviométrico registrado.",
        "Vulnerabilidade indica exclusivamente fragilidade genética individual, sem relação com moradia ou infraestrutura.",
        "O risco depende unicamente da força da natureza, permanecendo idêntico em bairros ricos e periferias precárias."
      ],
      correctIndex: 0,
      explanation: "A ameaça (chuva extrema, barragem instável, seca) é o evento potencialmente danoso; a vulnerabilidade expressa as condições sociais, econômicas, físicas e ambientais que aumentam a suscetibilidade de uma comunidade ao dano. O risco de desastre emerge exatamente do encontro entre ameaça, exposição e vulnerabilidade."
    },
    {
      id: "sae-problema-emergencias-e03",
      difficulty: "facil",
      question: "No guia de Primeiros Cuidados Psicológicos (PCP) da Organização Mundial da Saúde (OMS), qual conjunto de atitudes define corretamente o princípio 'Ouvir' (Listen)?",
      options: [
        "Conduzir interrogatório cronológico minucioso sobre cada cena traumática para induzir catarse imediata.",
        "Aplicar testes projetivos padronizados no abrigo para classificar os sobreviventes em categorias diagnósticas.",
        "Falar ininterruptamente sobre a própria experiência de vida do voluntário para distrair a pessoa atingida.",
        "Aproximar-se com respeito, perguntar necessidades imediatas, acolher em silêncio empático e ajudar a acalmar sem pressionar."
      ],
      correctIndex: 3,
      explanation: "No manual da OMS (2011/2015), o princípio 'Ouvir' envolve aproximação respeitosa e não invasiva, identificar o que a pessoa precisa e teme naquele momento, escutar com atenção caso ela queira falar — respeitando o silêncio se não quiser — e oferecer presença calma que ajude na estabilização emocional."
    },
    {
      id: "sae-problema-emergencias-e04",
      difficulty: "facil",
      question: "Ainda segundo o guia de Primeiros Cuidados Psicológicos (PCP) da OMS, em que consiste na prática o terceiro princípio de ação — 'Conectar' (Link)?",
      options: [
        "Isolar o sobrevivente de familiares e vizinhos por 48 horas para evitar contágio emocional no abrigo.",
        "Ajudar a acessar necessidades básicas e serviços, oferecer informação confiável e reconectar com família e apoio social.",
        "Inserir obrigatoriamente todos os moradores afetados em listas de espera para psicoterapia individual de longo prazo.",
        "Publicar fotos dos atingidos em redes sociais para conectar doadores individuais diretamente às vítimas."
      ],
      correctIndex: 1,
      explanation: "O princípio 'Conectar' dos PCP da OMS operacionaliza o suporte prático e comunitário: orientar sobre água, abrigo, documentação e saúde, auxiliar na resolução de problemas imediatos, transmitir informações oficiais verídicas (reduzindo boatos) e facilitar o reencontro com familiares e redes locais."
    },
    {
      id: "sae-problema-emergencias-e05",
      difficulty: "facil",
      question: "O guia de Primeiros Cuidados Psicológicos da OMS traz uma lista objetiva do que NÃO fazer ao acolher sobreviventes de uma emergência. Qual conduta deve ser rigorosamente evitada?",
      options: [
        "Pressionar a pessoa a relatar detalhes do ocorrido, fazer falsas promessas ou usar frases prontas como 'pelo menos você sobreviveu'.",
        "Oferecer água, verificar se a pessoa está segura e perguntar qual é sua necessidade prática mais urgente.",
        "Respeitar o silêncio de alguém que não deseja conversar naquele momento, permanecendo disponível por perto.",
        "Adaptar a comunicação à cultura, idade, idioma e eventuais necessidades de acessibilidade da pessoa atendida."
      ],
      correctIndex: 0,
      explanation: "Frases minimizadoras ('poderia ter sido pior', 'deus quis assim'), falsas promessas ('sua casa será reconstruída semana que vem') e pressão para narrar cenas traumáticas invalidam a dor, quebram a confiança e podem agravar o sofrimento agudo — sendo expressamente contraindicadas pelos PCP da OMS."
    },
    {
      id: "sae-problema-emergencias-e06",
      difficulty: "facil",
      question: "Ao acompanhar sobreviventes de um deslizamento nas semanas seguintes ao evento, qual critério temporal (DSM-5-TR / CID-11) diferencia o Transtorno de Estresse Agudo (TEA) do Transtorno de Estresse Pós-Traumático (TEPT)?",
      options: [
        "O TEPT é diagnosticado já nas primeiras 24 horas; o TEA ocorre somente após dois anos do evento.",
        "Ambos exigem duração mínima de seis meses contínuos de sintomas dissociativos para caracterização clínica.",
        "O TEA refere-se a sintomas clinicamente significativos entre 3 dias e 1 mês; o TEPT exige persistência superior a 1 mês.",
        "TEA aplica-se apenas a crianças em idade escolar; TEPT restringe-se exclusivamente a socorristas adultos."
      ],
      correctIndex: 2,
      explanation: "Reações intensas nas primeiras 48–72h são esperadas e não devem ser patologizadas. O Transtorno de Estresse Agudo (TEA) compreende sintomas graves entre 3 dias e 1 mês após a exposição traumática; já o diagnóstico de TEPT só se coloca quando os sintomas persistem por mais de um mês com prejuízo funcional significativo."
    },
    {
      id: "sae-problema-emergencias-e07",
      difficulty: "facil",
      question: "Em um artigo consensual de referência internacional, Stevan Hobfoll e colaboradores (2007) sintetizaram cinco princípios empiricamente embasados para orientar intervenções psicossociais após traumas e desastres de massa. Quais são eles?",
      options: [
        "Isolamento preventivo, catarse forçada, sedação universal, triagem punitiva e silenciamento midiático.",
        "Promover senso de segurança, calma, autoeficácia e eficácia coletiva, conectividade social e esperança.",
        "Aplicação de debriefing obrigatório, avaliação psicométrica diária, tutela estatal, afastamento familiar e esquecimento.",
        "Individualização do sofrimento, competição por doações, discurso otimista irreal, neutralidade fria e alta imediata."
      ],
      correctIndex: 1,
      explanation: "Os cinco elementos essenciais de Hobfoll et al. (2007) fundamentam tanto os PCP da OMS quanto as diretrizes do IASC: intervenções precoces e intermediárias devem promover (1) segurança, (2) calma, (3) senso de eficácia pessoal e comunitária, (4) conectividade (vínculos) e (5) esperança realista."
    },
    {
      id: "sae-problema-emergencias-e08",
      difficulty: "facil",
      question: "De acordo com o art. 1º, alínea 'd' do Código de Ética Profissional do Psicólogo (Res. CFP nº 10/2005), qual dever ético rege a atuação do psicólogo em contextos de calamidade pública ou emergência?",
      options: [
        "Atuar exclusivamente mediante contrato prévio de honorários majorados devido ao risco ambiental.",
        "Restringir o trabalho solidário a pacientes já vinculados anteriormente ao consultório privado.",
        "Coletar depoimentos gravados de atingidos em abrigos para divulgação em campanhas promocionais pessoais.",
        "Prestar serviços profissionais em situações de calamidade pública ou emergência sem visar benefício pessoal."
      ],
      correctIndex: 3,
      explanation: "O art. 1º, alínea 'd' do CEPP consagra o dever solidário de prestar serviços profissionais em calamidade pública ou emergência sem visar benefício pessoal — o que proíbe autopromoção em redes sociais com imagens de vítimas, captação indevida de clientes em abrigos ou uso oportunista da tragédia."
    },
    {
      id: "sae-problema-emergencias-e09",
      difficulty: "facil",
      question: "Em comparação a eventos súbitos sem agente corporativo identificável, qual característica psicossocial agrava frequentemente os chamados 'desastres tecnológicos' ou crimes socioambientais (como rompimentos de barragens de mineração ou afundamento de bairros por extração mineral)?",
      options: [
        "A percepção de evitabilidade e negligência humana gera revolta, desconfiança institucional crônica e litígios prolongados.",
        "Os sobreviventes recuperam-se sempre em menos de uma semana por receberem esclarecimentos imediatos.",
        "Não há impacto emocional relevante porque perdas materiais em desastres tecnológicos são sempre facilmente reparáveis.",
        "As comunidades atingidas dispensam acompanhamento do SUS por serem atendidas integralmente por seguradoras privadas."
      ],
      correctIndex: 0,
      explanation: "A literatura em Psicologia dos Desastres (Freudenburg; Valencio; CREPOP) demonstra que desastres provocados por falhas tecnológicas e negligência corporativa/estatal produzem profunda quebra de confiança nas instituições, disputas prolongadas por reconhecimento e reparação, divisão comunitária e cronificação do sofrimento psíquico."
    },
    {
      id: "sae-problema-emergencias-e10",
      difficulty: "medio",
      question: "Articulando os estudos de Robert Bullard e as Referências Técnicas do CREPOP/CFP sobre emergências e desastres, o que explica o conceito de 'racismo ambiental' no cenário brasileiro?",
      options: [
        "A distribuição rigorosamente aleatória de enchentes e deslizamentos entre bairros de alta e baixa renda.",
        "A exposição desproporcional de populações negras, indígenas, quilombolas e periféricas a riscos climáticos, rejeitos e falta de proteção estatal.",
        "A preferência cultural espontânea de comunidades tradicionais por áreas contaminadas próximas a barragens.",
        "Um fenômeno restrito a disputas jurídicas internacionais sem expressão na saúde mental territorial brasileira."
      ],
      correctIndex: 1,
      explanation: "O racismo ambiental descreve a injustiça socioambiental estrutural pela qual territórios habitados majoritariamente por populações negras, indígenas, quilombolas e pobres concentram empreendimentos poluentes, moradias sem drenagem e menor resposta estatal — fazendo com que o impacto dos desastres e o sofrimento psíquico sejam racialmente desiguais."
    },
    {
      id: "sae-problema-emergencias-e11",
      difficulty: "medio",
      question: "Na fase de preparação comunitária com a Defesa Civil, por que moradores em áreas de risco frequentemente demoram a evacuar mesmo após receberem avisos meteorológicos de alerta?",
      options: [
        "Exclusivamente por deficiência cognitiva coletiva que impede compreender previsões do tempo simples.",
        "Porque avisos técnicos genéricos sem rota clara sempre geram obediência imediata e automática.",
        "Porque fatores psicossociais não exercem qualquer papel nas decisões de autoproteção durante alertas.",
        "Por fatores como viés de otimismo, 'fadiga de alarmes falsos', baixa confiança institucional e falta de plano prático seguro."
      ],
      correctIndex: 3,
      explanation: "Pesquisas em percepção de risco e comunicação de emergências mostram que alertas eficazes precisam de fonte confiável, linguagem clara e instruções concretas ('o que fazer e para onde ir'); caso contrário, o viés de normalidade/otimismo, experiências prévias de alarmes sem impacto e o medo de perder casa e pertences atrasam a evacuação."
    },
    {
      id: "sae-problema-emergencias-e12",
      difficulty: "medio",
      question: "Num posto avançado após o desabamento de um prédio, a psicóloga acompanha a equipe oficial na comunicação da confirmação de óbito a familiares. Qual postura técnica orienta essa comunicação de má notícia?",
      options: [
        "Ambiente reservado, informação clara e direta sem eufemismos confusos, ritmo respeitoso, acolhimento da reação e rede de suporte.",
        "Anunciar os nomes das vítimas em voz alta pelo megafone no pátio aberto para agilizar o atendimento coletivo.",
        "Usar metáforas vagas sem confirmar claramente o óbito para poupar os familiares de chorarem naquele momento.",
        "Aplicar sedação imediata antes de dar a notícia para impedir manifestações de choque, raiva ou desespero."
      ],
      correctIndex: 0,
      explanation: "Protocolos de comunicação de más notícias em emergências (adaptados de SPIKES e diretrizes de desastres/CFP) preconizam privacidade, preparo prévio da informação confirmada, linguagem clara e humana (evitando termos ambíguos), respeito ao silêncio e às reações emocionais intensas e conexão imediata com familiares e apoio prático."
    },
    {
      id: "sae-problema-emergencias-e13",
      difficulty: "medio",
      question: "No cuidado às equipes de linha de frente (bombeiros, socorristas, profissionais do SUS e SUAS) que atuam em desastres prolongados, qual diferença conceitual distingue 'Burnout', 'Estresse Traumático Secundário' e 'Trauma Vicário'?",
      options: [
        "Os três termos designam exatamente a mesma reação de cansaço físico resolvida com uma noite de sono.",
        "Burnout ocorre apenas em voluntários eventuais; trauma vicário restringe-se exclusivamente a vítimas diretas.",
        "Burnout liga-se à sobrecarga laboral crônica; estresse traumático secundário aos sintomas agudos do contato com relatos; trauma vicário (McCann & Pearlman) à alteração profunda de crenças sobre segurança e mundo.",
        "Trauma vicário significa simulação consciente de estresse para obter afastamento remunerado do trabalho."
      ],
      correctIndex: 2,
      explanation: "Distinguir esses fenômenos orienta o cuidado institucional: o burnout deriva de estressores organizacionais crônicos (exaustão, cinismo); o estresse traumático secundário envolve sintomas semelhantes ao TEPT disparados pela exposição indireta ao trauma alheio; já o trauma vicário (McCann & Pearlman) expressa transformações cumulativas nos esquemas cognitivos sobre confiança, segurança e sentido."
    },
    {
      id: "sae-problema-emergencias-e14",
      difficulty: "medio",
      question: "Para prevenir adoecimento severo em profissionais e voluntários mobilizados em grandes emergências, qual conjunto de medidas organizacionais é recomendado pela OMS e pelo IASC?",
      options: [
        "Manter turnos contínuos de 24 horas sem revezamento enquanto houver demanda e exigir debriefing emocional coletivo obrigatório.",
        "Escalas com descanso real, sistema de duplas ('buddy system'), briefings operacionais objetivos, supervisão e suporte pós-missão.",
        "Responsabilizar exclusivamente cada trabalhador pelo seu autocuidado individual fora do expediente sem ajustes de gestão.",
        "Proibir conversas informais entre colegas de equipe para evitar a circulação de emoções durante a operação."
      ],
      correctIndex: 1,
      explanation: "O autocuidado em emergências não pode ser reduzido a dever individual solitário: a OMS e o IASC enfatizam responsabilidade organizacional — rotação de turnos, limite de jornada, apoio entre pares em duplas ('buddy system'), briefings práticos claros, espaços voluntários de escuta e cuidado especial aos trabalhadores locais que também perderam casas ou parentes."
    },
    {
      id: "sae-problema-emergencias-e15",
      difficulty: "medio",
      question: "Em conformidade com o art. 11 da Convenção da ONU sobre os Direitos das Pessoas com Deficiência e as diretrizes do IASC em desastres, qual exigência é prioritária na evacuação e gestão de abrigos?",
      options: [
        "Adiar o acolhimento de pessoas com deficiência e idosos acamados até que todos os demais abrigos estejam lotados.",
        "Retirar tecnologias assistivas (cadeiras de rodas, aparelhos auditivos) na entrada do abrigo para evitar extravios.",
        "Emitir avisos de evacuação exclusivamente por sirenes sonoras sem alternativas visuais ou em língua de sinais.",
        "Garantir alertas acessíveis, rotas de evacuação assistidas, acessibilidade no abrigo e continuidade de insumos e medicamentos."
      ],
      correctIndex: 3,
      explanation: "Pessoas com deficiência e idosos apresentam taxas desproporcionalmente maiores de mortalidade e abandono em desastres quando planos de contingência são capacitistas. A gestão inclusiva exige alertas acessíveis (Libras, visuais e sonoros), mapeamento prévio pela UBS/Defesa Civil, abrigos acessíveis e manutenção de apoios, próteses e cuidadores."
    },
    {
      id: "sae-problema-emergencias-e16",
      difficulty: "medio",
      question: "Na Psicologia dos Desastres contemporânea (Norris et al., 2008; CREPOP/CFP), qual crítica se faz ao uso individualista do termo 'resiliência' em comunidades atingidas por tragédias?",
      options: [
        "Tratar resiliência como virtude heroica individual culpabiliza quem sofre e oculta que ela depende de redes sociais e políticas públicas.",
        "O conceito de resiliência comunitária comprova que comunidades solidárias dispensam indenização e reconstrução estatal.",
        "Apenas indivíduos sem vínculos comunitários conseguem demonstrar capacidade de recuperação pós-desastre.",
        "Resiliência significa ausência total de tristeza, medo ou luto diante da perda de familiares e moradias."
      ],
      correctIndex: 0,
      explanation: "Fran Norris e colaboradores (2008) definem a resiliência comunitária como conjunto dinâmico de capacidades adaptativas ancoradas em desenvolvimento econômico equitativo, capital social, informação/comunicação confiável e competência comunitária. Glorificar a 'resiliência' como superação solitária desresponsabiliza o Estado e invisibiliza o sofrimento."
    },
    {
      id: "sae-problema-emergencias-e17",
      difficulty: "medio",
      question: "Em emergências de saúde pública causadas por epidemias e pandemias (conforme guias da OMS e da Fiocruz), quais estressores psicossociais específicos demandam estratégias diferenciadas da Psicologia?",
      options: [
        "Apenas danos arquitetônicos imediatos causados por ventos fortes, sem repercussões sobre vínculos ou rituais.",
        "Ausência completa de estigma social, já que doenças transmissíveis geram sempre solidariedade uniforme.",
        "Medo difuso de contágio, isolamento prolongado, impedimento de rituais fúnebres presenciais, infodemia e estigma.",
        "Dispensa total de cuidado à saúde mental dos profissionais de saúde, pois o risco é apenas biológico."
      ],
      correctIndex: 2,
      explanation: "Emergências sanitárias como epidemias e pandemias apresentam ameaça invisível e prolongada: alteram profundamente rituais de despedida (gerando lutos complicados), produzem isolamento social, estigma contra doentes/trabalhadores, sobrecarga extrema em UTIs/UBS e ansiedade amplificada por desinformação (infodemia)."
    },
    {
      id: "sae-problema-emergencias-e18",
      difficulty: "medio",
      question: "Como se transformam os objetivos e dispositivos prioritários da Psicologia na transição entre a fase de 'resposta imediata' (primeiros dias) e a fase de 'recuperação/reconstrução' (meses seguintes) após uma grande inundação?",
      options: [
        "Na resposta aplica-se psicoterapia psicanalítica profunda; na recuperação suspendem-se todos os serviços da RAPS.",
        "Na resposta priorizam-se segurança, PCP e organização protetiva; na recuperação fortalecem-se RAPS local, busca ativa, luto e reconstrução de projetos de vida.",
        "Em ambas as fases o psicólogo restringe-se exclusivamente à distribuição de cestas básicas sem escuta clínica ou institucional.",
        "Na recuperação a demanda por saúde mental desaparece naturalmente após o trigésimo dia, encerrando o papel da Psicologia."
      ],
      correctIndex: 1,
      explanation: "No pós-desastre imediato, o foco é estabilização, segurança básica, PCP e coordenação em rede; nos meses subsequentes — quando a imprensa vai embora e emergem os desastres secundários (desemprego, demora habitacional, luto prolongado, depressão, violência doméstica e risco suicida) — torna-se crucial fortalecer longitudinalmente a UBS, o CAPS e o SUAS locais."
    },
    {
      id: "sae-problema-emergencias-e19",
      difficulty: "dificil",
      question: "Nos estudos críticos de Norma Valencio sobre sociologia e psicologia dos desastres no Brasil, qual alerta central ela formula sobre o modo como abrigos provisórios frequentemente tratam pessoas 'desabrigadas'?",
      options: [
        "Que abrigos devem adotar regime disciplinar militarizado rigoroso para educar moralmente as famílias atingidas.",
        "Que pessoas abrigadas perdem temporariamente o direito de opinar sobre regras de convivência e alimentação.",
        "Que desabrigados e desalojados possuem exatamente o mesmo perfil habitacional, dispensando políticas distintas.",
        "Que a gestão tutelar e desumanizante pode converter o abrigo em espaço de destituição cidadã, estigma e 'vida provisória' crônica."
      ],
      correctIndex: 3,
      explanation: "Valencio diferencia desalojados (que vão para casas de parentes/amigos) de desabrigados (que dependem de abrigos públicos) e alerta que abrigos sem privacidade, regras impostas de cima para baixo e espera indefinida por moradia operam como instituições totais precárias, violando dignidade e autonomia — exigindo gestão participativa e garantia célere do direito à moradia."
    },
    {
      id: "sae-problema-emergencias-e20",
      difficulty: "dificil",
      question: "Após o afundamento geológico de bairros urbanos ou o rompimento de uma barragem, moradores enfrentam deslocamento forçado definitivo. Por que a Psicologia dos Desastres e os direitos humanos recomendam reassentamento coletivo participativo em vez de apenas indenizações individuais pulverizadas?",
      options: [
        "Porque indenizações individuais garantem sempre valorização imobiliária superior para todas as famílias.",
        "Porque moradores atingidos não têm capacidade técnica para participar de decisões urbanísticas ou arquitetônicas.",
        "Porque a dispersão individual destrói redes de vizinhança, parentesco, sustento e identidade territorial, agravando luto e desamparo.",
        "Porque o reassentamento coletivo dispensa qualquer acompanhamento posterior pelas políticas de saúde e assistência."
      ],
      correctIndex: 2,
      explanation: "Em desastres socioambientais (como Mariana/Bento Rodrigues ou Maceió), a perda não é apenas de um imóvel isolado, mas de um território relacional de pertencimento, economia solidária e apoio mútuo. Negociações individuais assimétricas fragmentam a comunidade, enfraquecem a luta por reparação e intensificam sofrimento psíquico e isolamento."
    },
    {
      id: "sae-problema-emergencias-e21",
      difficulty: "dificil",
      question: "Uma equipe multiprofissional chega a uma comunidade indígena e ribeirinha atingida pela contaminação do rio após um desastre de mineração. Qual postura ética e metodológica (CREPOP/CFP) evita práticas colonialistas na atuação psicológica?",
      options: [
        "Construir ações em diálogo com lideranças locais, respeitando cosmologias, língua, rituais coletivos e a ligação vital com o território/rio.",
        "Aplicar diretamente protocolos ocidentais padronizados de consultório sem consultar lideranças nem pajés locais.",
        "Explicar aos moradores que o sofrimento pela morte do rio é irracional, já que caminhões-pipa suprem a água potável.",
        "Deslocar imediatamente toda a comunidade para conjuntos habitacionais urbanos afastados para facilitar o atendimento clínico."
      ],
      correctIndex: 0,
      explanation: "Para povos indígenas, quilombolas e ribeirinhos, o rio e a terra não são meros 'recursos naturais', mas seres e fundamentos da cosmologia, saúde coletiva e identidade. A atuação ética (CREPOP; IASC) exige humildade cultural, pactuação com lideranças, valorização de saberes e rituais próprios e defesa dos direitos territoriais."
    },
    {
      id: "sae-problema-emergencias-e22",
      difficulty: "dificil",
      question: "Poucas horas após um deslizamento, uma mãe chega ao ponto de acolhimento hiperventilando, trêmula e desorientada, repetindo 'onde está meu filho?'. Dentro dos Primeiros Cuidados Psicológicos (OMS), qual manejo de estabilização imediata é mais adequado?",
      options: [
        "Dizer imediatamente 'fique tranquila, seu filho certamente está vivo e seguro' mesmo sem nenhuma confirmação oficial.",
        "Apresentar-se com voz calma, oferecer lugar seguro, orientar respiração lenta/aterramento ('grounding') e buscar informação real com a equipe.",
        "Pedir que relate em detalhes cada segundo do desabamento da casa para descarregar a ansiedade acumulada.",
        "Afastá-la sozinha para uma sala fechada até que pare de chorar por conta própria antes de iniciar qualquer conversa."
      ],
      correctIndex: 1,
      explanation: "Na estabilização em PCP (OMS; NCTSN), nunca se inventam falsas garantias que destruirão a confiança depois, nem se força relato traumático. Usa-se presença calma, contato visual respeitoso, orientação ao presente (aterramento sensorial e respiração pausada) e ação concreta imediata junto à Defesa Civil/triagem para buscar informações verídicas sobre a criança."
    },
    {
      id: "sae-problema-emergencias-e23",
      difficulty: "dificil",
      question: "Durante uma enchente severa, áudios falsos em aplicativos de mensagens anunciam o suposto rompimento iminente de uma usina local, gerando pânico, correria e abandono caótico de abrigos seguros. Qual leitura psicossocial e atuação técnica cabem à Psicologia nesse cenário de infodemia?",
      options: [
        "Ignorar os boatos, pois informações falsas em redes sociais não interferem no comportamento coletivo em crises.",
        "Repassar o áudio nos grupos da equipe para alertar preventivamente os abrigados mesmo sem checagem oficial.",
        "Diagnosticar o episódio como psicose coletiva patológica e solicitar contenção policial imediata dos abrigados.",
        "Compreender que incerteza e medo amplificam rumores e articular com a Defesa Civil comunicação oficial transparente, rápida e acessível."
      ],
      correctIndex: 3,
      explanation: "Em crises agudas, o vácuo de informação confiável alimenta boatos que elevam o estresse agudo e colocam vidas em risco real. A Psicologia colabora com a sala de situação/Defesa Civil e lideranças locais para assegurar canais claros, frequentes, transparentes e empáticos de informação, reduzindo pânico e desinformação."
    },
    {
      id: "sae-problema-emergencias-e24",
      difficulty: "dificil",
      question: "Duas semanas após uma grande enchente municipal, equipes voluntárias externas de psicólogos preparam-se para deixar a cidade. Qual princípio ético-operacional (CREPOP/CFP; IASC) deve orientar desde o primeiro dia a relação com a rede local e a desmobilização?",
      options: [
        "Atuar de forma paralela sem dialogar com a prefeitura e encerrar os atendimentos bruscamente ao final da viagem.",
        "Levar consigo todos os registros clínicos produzidos para a cidade de origem dos voluntários sem informar o SUS local.",
        "Integrar-se à gestão local fortalecendo (nunca substituindo) trabalhadores do SUS/SUAS e realizar passagem planejada e segura dos casos.",
        "Recomendar aos sobreviventes que aguardem novas caravanas voluntárias mensais em vez de procurar a UBS ou o CAPS."
      ],
      correctIndex: 2,
      explanation: "A resposta humanitária responsável segue o princípio de não causar dano ('do no harm') e sustentabilidade local: equipes externas somam forças sob coordenação da rede municipal (SUS/SUAS), capacitam e cuidam também dos profissionais locais e executam desmobilização gradual com encaminhamento qualificado e guarda ética dos registros (CEPP art. 15)."
    },
    {
      id: "sae-problema-emergencias-e25",
      difficulty: "dificil",
      question: "Aplicando o conceito de 'trauma psicossocial' de Ignácio Martín-Baró a desastres socioambientais marcados por negligência e impunidade, qual limitação apresenta uma resposta reduzida apenas a atendimentos clínicos individuais?",
      options: [
        "Despolitiza uma ferida produzida socialmente, ignorando que memória, verdade, justiça e reconstrução coletiva integram a reparação psíquica.",
        "Proíbe o uso de psicoterapia individual para sobreviventes com TEPT ou luto prolongado após a tragédia.",
        "Demonstra que a escuta clínica não possui utilidade alguma diante de perdas provocadas por grandes catástrofes.",
        "Comprova que o sofrimento coletivo só existe quando há interesse financeiro direto por indenizações judiciais."
      ],
      correctIndex: 0,
      explanation: "Para Martín-Baró, o trauma psicossocial não está apenas 'dentro' da mente individual, mas inscrito nas relações sociais feridas pela violência e impunidade. Assim, o cuidado clínico individual é necessário para quem dele precisa, mas insuficiente se dissociado de processos coletivos de reconhecimento, memória, participação política e justiça reparatória."
    },
    {
      id: "sae-problema-emergencias-e26",
      difficulty: "dificil",
      question: "Estudos longitudinais sobre trajetórias psicológicas após eventos potencialmente traumáticos e desastres (George Bonanno et al.) identificaram quatro padrões predominantes ao longo dos meses seguintes. Como esse conhecimento orienta a vigilância em saúde mental na RAPS?",
      options: [
        "Mostra que 100% dos expostos desenvolvem TEPT crônico, justificando medicação preventiva universal na primeira semana.",
        "Indica que quem está bem no primeiro mês nunca desenvolverá sofrimento posterior, dispensando busca ativa futura.",
        "Confirma que apenas o debriefing único precoce define quem seguirá uma trajetória de recuperação emocional.",
        "Evidencia trajetórias distintas (estabilidade/resiliência, recuperação, sofrimento tardio e cronicidade), justificando acompanhamento longitudinal e cuidado escalonado."
      ],
      correctIndex: 3,
      explanation: "Bonanno e colaboradores demonstraram que a maioria das pessoas exibe estabilidade ou recuperação gradual com apoio social, enquanto minorias expressivas seguem trajetórias de sofrimento crônico ou de início tardio (muitas vezes disparado por estressores secundários meses depois). Por isso, a RAPS precisa de monitoramento contínuo e cuidado escalonado, não apenas ação pontual na primeira semana."
    }
  ]);

  // =========================================================================
  // 8. PREVENCAO AO SUICIDIO, CRISE & POSVENCAO (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("sae-problema-suicidio-prevencao", [
    {
      id: "sae-problema-suicidio-prevencao-e01",
      difficulty: "facil",
      question: "Na obra de referência 'Crise Suicida: Avaliação e Manejo' (2015), Neury Botega destaca três estados psíquicos característicos que frequentemente convergem na pessoa em crise suicida. Quais são eles?",
      options: [
        "Euforia constante, memória fotográfica ampliada e desapego emocional completo de conflitos.",
        "Ambivalência (vontade simultânea de viver e cessar a dor), impulsividade e rigidez cognitiva ('visão em túnel').",
        "Hipersociabilidade espontânea, ausência de desesperança e planejamento racional frio de longo prazo.",
        "Desorientação espacial exclusiva, perda total da linguagem falada e amnésia biográfica permanente."
      ],
      correctIndex: 1,
      explanation: "Botega (2015) ressalta três marcas psicológicas da crise suicida: a ambivalência (o sujeito oscila entre o desejo de pôr fim à dor e o apego à vida — espaço crucial da prevenção), a impulsividade (precipitando atos em momentos de estresse agudo) e a rigidez cognitiva ou constrição ('visão em túnel', em que alternativas deixam de ser enxergadas)."
    },
    {
      id: "sae-problema-suicidio-prevencao-e02",
      difficulty: "facil",
      question: "O suicidologista Edwin Shneidman cunhou o conceito de 'psychache' (dor psíquica intolerável) como núcleo psicológico comum ao comportamento suicida. O que esse conceito enfatiza na escuta clínica?",
      options: [
        "Que o comportamento suicida resulta exclusivamente de uma lesão neurológica estrutural irreversível.",
        "Que a pessoa em crise deseja a morte em si mesma como objetivo prazeroso e definitivo.",
        "Que apenas dores físicas crônicas graves guardam relação significativa com ideação suicida.",
        "Que o suicídio costuma expressar a busca desesperada por interromper uma dor psicológica percebida como insuportável."
      ],
      correctIndex: 3,
      explanation: "Para Shneidman (1993), o denominador comum do suicídio é a 'psychache' — dor psíquica excruciante ligada a necessidades psicológicas frustradas (pertencimento, vergonha, desespero). Reconhecer que a pessoa quer acabar com a dor, e não necessariamente com a vida, orienta uma clínica focada em aliviar o sofrimento e restaurar alternativas."
    },
    {
      id: "sae-problema-suicidio-prevencao-e03",
      difficulty: "facil",
      question: "Na avaliação psicossocial do comportamento suicida (OMS; Botega), qual conjunto reúne exemplos legítimos de fatores de proteção que devem ser fortalecidos no plano de cuidado?",
      options: [
        "Vínculos afetivos significativos, senso de pertencimento, habilidades de enfrentamento, razões para viver e acesso à rede de saúde.",
        "Isolamento residencial absoluto, silenciamento sobre emoções difíceis e facilidade de acesso a medicações em estoque.",
        "Exposição diária a coberturas midiáticas sensacionalistas e contratos jurídicos punitivos contra recaídas.",
        "Autossuficiência extrema que dispensa procurar amigos, familiares ou serviços públicos de saúde mental."
      ],
      correctIndex: 0,
      explanation: "Fatores de proteção (apoio familiar/comunitário, bom vínculo terapêutico, responsabilidade afetiva, repertório de resolução de problemas, projetos de vida e acesso contínuo à RAPS) amortecem o impacto dos estressores. Contudo, Botega lembra que fatores protetores não 'anulam' automaticamente um risco agudo elevado, que ainda exige manejo ativo."
    },
    {
      id: "sae-problema-suicidio-prevencao-e04",
      difficulty: "facil",
      question: "Qual combinação representa sinais de alerta comportamentais e comunicacionais importantes que demandam investigação cuidadosa de risco suicida na clínica ou na comunidade?",
      options: [
        "Oscilações breves de humor após um dia cansativo acompanhadas de busca espontânea por apoio de amigos.",
        "Participação regular em atividades comunitárias, sono preservado e planejamento concreto de metas futuras.",
        "Falas de despedida ou de ser um fardo, doação de pertences queridos, isolamento abrupto e busca por meios letais.",
        "Expressão aberta de tristeza durante a primeira semana de um luto recente mantendo rede de apoio ativa."
      ],
      correctIndex: 2,
      explanation: "Embora nenhum sinal isolado seja determinístico, verbalizações de desesperança ('sou um peso', 'logo não darei mais trabalho'), despedidas incomuns, doação de objetos pessoais valorizados, retraimento súbito, aumento brusco de uso de álcool/drogas e pesquisa de métodos constituem alertas prioritários que pedem escuta direta e avaliação clínica."
    },
    {
      id: "sae-problema-suicidio-prevencao-e05",
      difficulty: "facil",
      question: "No guia estratégico 'LIVE LIFE' publicado pela Organização Mundial da Saúde (2021) para orientar países na prevenção do suicídio, quais quatro intervenções-chave baseadas em evidências compõem o núcleo da proposta?",
      options: [
        "Internação compulsória universal, proibição de falar sobre suicídio, triagem policial e campanhas punitivas.",
        "Limitar acesso a meios letais, promover mídia responsável, desenvolver habilidades socioemocionais em jovens e identificar/acompanhar precocemente pessoas em risco.",
        "Substituir a RAPS por aplicativos automatizados, exigir contratos de não suicídio, encerrar o CVV e focar apenas em medicação.",
        "Criar memoriais escolares grandiosos, divulgar métodos na imprensa, aplicar escalas fechadas isoladas e restringir atendimento na UBS."
      ],
      correctIndex: 1,
      explanation: "O pacote 'LIVE LIFE' da OMS (2021) sintetiza as quatro intervenções populacionais e clínicas com maior respaldo empírico global: (1) restrição do acesso a meios letais; (2) articulação com a mídia para cobertura responsável; (3) fortalecimento de habilidades socioemocionais de vida em adolescentes; e (4) detecção precoce, avaliação, manejo e seguimento de pessoas afetadas."
    },
    {
      id: "sae-problema-suicidio-prevencao-e06",
      difficulty: "facil",
      question: "Aplicando a classificação da OMS em prevenção universal, seletiva e indicada ao campo da prevenção do suicídio, qual associação está correta?",
      options: [
        "Prevenção indicada volta-se à população geral sem sinais; prevenção universal foca apenas quem já tentou suicídio.",
        "Prevenção seletiva proíbe qualquer intervenção em escolas; prevenção indicada consiste apenas em palestras abertas.",
        "Os três níveis representam exatamente a mesma ação hospitalar de emergência aplicada após uma tentativa grave.",
        "Universal atinge toda a população (ex.: restrição de meios/mídia); seletiva foca grupos vulneráveis (ex.: enlutados); indicada foca indivíduos já em crise/risco."
      ],
      correctIndex: 3,
      explanation: "Na saúde pública (OMS, 2014), estratégias universais beneficiam toda a coletividade (redução do estigma, barreira física em pontes, controle de pesticidas/armas, mídia responsável); seletivas direcionam-se a subgrupos sob maior vulnerabilidade (sobreviventes de desastres, enlutados por suicídio, populações discriminadas); e indicadas oferecem cuidado clínico específico a pessoas com ideação ou tentativa prévia."
    },
    {
      id: "sae-problema-suicidio-prevencao-e07",
      difficulty: "facil",
      question: "Um paciente acompanhado por depressão grave e desesperança intensa chega à consulta subitamente calmo, sereno e dizendo que 'finalmente resolveu tudo e não precisa mais se preocupar'. Por que a suicidologia clínica (Botega) orienta investigar cuidadosamente essa 'melhora súbita'?",
      options: [
        "Porque uma tranquilidade abrupta inexplicável pode sinalizar que a pessoa tomou a decisão pelo suicídio ou recuperou energia antes de remitir a desesperança.",
        "Porque toda melhora rápida em psicoterapia comprova cura definitiva imediata e indica alta na mesma sessão.",
        "Porque esse fenômeno prova que o paciente estava simulando sintomas depressivos nas semanas anteriores.",
        "Porque a calma repentina impede o psicólogo de perguntar diretamente sobre pensamentos de morte ou planos."
      ],
      correctIndex: 0,
      explanation: "A chamada 'calmaria antes da tempestade' (alívio aparente após cessar a angústia da indecisão) ou o retorno precoce da volição/energia em quadros depressivos graves antes da melhora do humor e da desesperança constituem momentos clinicamente sensíveis. Cabe explorar delicada e diretamente o que mudou, sem presumir remissão automática."
    },
    {
      id: "sae-problema-suicidio-prevencao-e08",
      difficulty: "facil",
      question: "Nas políticas públicas de prevenção ao suicídio (OMS), qual é o papel específico da capacitação de 'guardiões' (gatekeepers — como Agentes Comunitários de Saúde, professores e líderes locais)?",
      options: [
        "Habilitar pessoas leigas a realizarem psicoterapia clínica independente e prescreverem planos terapêuticos.",
        "Transformar professores e agentes comunitários em fiscais disciplinares encarregados de denunciar alunos à polícia.",
        "Qualificar atores do cotidiano para reconhecer sinais de alerta, oferecer escuta acolhedora sem julgamento e conectar à rede de saúde.",
        "Substituir os psicólogos da UBS e dos CAPS nas avaliações de risco complexo e no manejo de crises agudas."
      ],
      correctIndex: 2,
      explanation: "O treinamento de guardiões (gatekeeper training) amplia a capilaridade comunitária da prevenção: capacita pessoas-chave que convivem diariamente com a população (ACS, docentes, equipes da assistência) para identificar sinais precoces, oferecer primeiro acolhimento empático e encaminhar de forma segura para UBS, CAPS ou urgências."
    },
    {
      id: "sae-problema-suicidio-prevencao-e09",
      difficulty: "facil",
      question: "Qual relação clínica e epidemiológica une o uso nocivo ou a intoxicação aguda por álcool ao comportamento suicida?",
      options: [
        "O consumo agudo de álcool atua como fator protetor confiável porque seda temporariamente a ideação suicida.",
        "O álcool aumenta o risco tanto de forma crônica (depressão/perdas) quanto aguda (desinibição, impulsividade e estreitamento cognitivo).",
        "Apenas pessoas com dependência alcoólica há mais de vinte anos sofrem influência do álcool em tentativas de suicídio.",
        "O uso de substâncias psicoativas não interfere no plano de segurança nem na avaliação de risco imediato."
      ],
      correctIndex: 1,
      explanation: "Segundo a OMS e Neury Botega (2015), o álcool tem duplo papel crítico: o uso crônico agrava transtornos de humor, conflitos e isolamento, enquanto a intoxicação aguda reduz o freio inibitório, intensifica a impulsividade e agrava a rigidez cognitiva — estando presente em parcela expressiva das tentativas letais."
    },
    {
      id: "sae-problema-suicidio-prevencao-e10",
      difficulty: "medio",
      question: "Estudos de autópsia psicológica mostram forte associação entre suicídio e transtornos mentais (depressão, transtorno bipolar, uso de substâncias, esquizofrenia e personalidade borderline). Qual leitura clínica evita tanto a negligência quanto o reducionismo?",
      options: [
        "Reconhecer e tratar adequadamente transtornos mentais é essencial, sem reduzir o suicídio a doença isolada nem ignorar determinantes sociais e existenciais.",
        "Todo suicídio equivale mecanicamente a um defeito neuroquímico único, dispensando escuta de lutos, violência ou desemprego.",
        "Transtornos mentais não possuem relação estatística alguma com o comportamento suicida, sendo irrelevante avaliá-los.",
        "Apenas pessoas com diagnóstico prévio formal de depressão podem apresentar risco real de morte por suicídio."
      ],
      correctIndex: 0,
      explanation: "Botega (2015) e a OMS destacam que transtornos mentais (especialmente quando não diagnosticados ou sem seguimento adequado) elevam muito o risco, mas a maioria das pessoas com transtorno mental não morre por suicídio — e há suicídios em contextos de crise aguda, violência ou desamparo social sem quadro prévio clássico. A leitura deve ser biopsicossocial e singular."
    },
    {
      id: "sae-problema-suicidio-prevencao-e11",
      difficulty: "medio",
      question: "No Modelo Motivacional-Volitivo Integrado do Comportamento Suicida (IMV — Rory O'Connor, 2011/2018), qual diferença teórica fundamental ajuda a explicar por que a maioria das pessoas com ideação suicida não chega a fazer uma tentativa?",
      options: [
        "A passagem da ideação para o ato depende exclusivamente de herança genética sem influência do ambiente.",
        "Sentimentos de derrota e aprisionamento provocam tentativas imediatas em todos os indivíduos sem mediação.",
        "A fase motivacional (derrota e aprisionamento/'entrapment') gera ideação, enquanto moderadores volitivos (acesso a meios, planejamento, exposição, impulsividade) mediam a passagem ao ato.",
        "Ideação e tentativa são estágios idênticos que se diferenciam apenas pela idade cronológica do paciente."
      ],
      correctIndex: 2,
      explanation: "Inserido nos modelos contemporâneos 'ideação-para-ação' (junto a Joiner e Klonsky), o modelo IMV de Rory O'Connor distingue os fatores que geram o desejo de morrer (humilhação/derrota + percepção de aprisionamento sem saída) dos moderadores volitivos que transformam o pensamento em ação (acesso a meios letais, planejamento concreto, impulsividade e habituação à dor)."
    },
    {
      id: "sae-problema-suicidio-prevencao-e12",
      difficulty: "medio",
      question: "Na avaliação clínica do risco suicida conduzida na entrevista psicológica (Botega, 2015), como deve ser feita a abordagem verbal das perguntas e qual é o papel adequado de instrumentos estruturados como a escala Columbia (C-SSRS)?",
      options: [
        "Substituir integralmente a conversa clínica por um formulário autoaplicável preenchido na sala de espera.",
        "Evitar perguntas sobre plano e acesso a meios para não constranger o paciente durante o primeiro atendimento.",
        "Usar o escore da C-SSRS isoladamente como prova matemática definitiva para liberar ou internar qualquer paciente.",
        "Progredir com empatia de perguntas abertas sobre sofrimento para perguntas diretas sobre ideação, plano, meios e intenção, usando escalas como apoio complementar."
      ],
      correctIndex: 3,
      explanation: "Botega propõe uma entrevista clínica sensível e progressiva (da dor e desesperança até perguntas francas sobre pensamentos de morte, plano específico, acesso a meios, intenção, tentativas anteriores e fatores protetores). Instrumentos como a C-SSRS (Posner et al.) auxiliam a sistematizar e documentar o continuum da ideação/comportamento, mas jamais substituem a formulação clínica relacional."
    },
    {
      id: "sae-problema-suicidio-prevencao-e13",
      difficulty: "medio",
      question: "Na epidemiologia global e brasileira do suicídio, observa-se o chamado 'paradoxo de gênero'. Qual fenômeno ele descreve e quais fatores psicossociais contribuem para explicá-lo?",
      options: [
        "Homens tentam suicídio muito mais vezes, mas mulheres apresentam mortalidade três vezes maior em todas as faixas.",
        "Mulheres registram mais tentativas, enquanto homens têm taxas bem maiores de óbito, ligadas a meios mais letais e normas de masculinidade que inibem busca de ajuda.",
        "Homens e mulheres apresentam taxas idênticas tanto de tentativas quanto de mortalidade por suicídio no Brasil.",
        "O paradoxo ocorre exclusivamente por diferenças cromossômicas fixas sem influência de gênero, trabalho ou acesso a meios."
      ],
      correctIndex: 1,
      explanation: "Dados da OMS e do Ministério da Saúde confirmam que, no Brasil e na maioria dos países, homens respondem por cerca de 75–80% das mortes por suicídio (pelo uso de meios de maior letalidade imediata, maior abuso de álcool e socialização masculina que estigmatiza expressar vulnerabilidade e buscar cuidado), enquanto mulheres apresentam taxas maiores de tentativas não fatais."
    },
    {
      id: "sae-problema-suicidio-prevencao-e14",
      difficulty: "medio",
      question: "Revisões sistemáticas identificam psicoterapias focadas especificamente no risco suicida (em vez de tratar apenas a depressão indiretamente) como as mais eficazes na redução de novas tentativas. Quais modelos destacam-se por forte evidência empírica?",
      options: [
        "Terapia Cognitivo-Comportamental para Prevenção do Suicídio (TCC-PS), Terapia Comportamental Dialética (DBT) e abordagem CAMS (David Jobes).",
        "Debriefing psicológico obrigatório em sessão única e contratos formais assinados de não suicídio.",
        "Exclusivamente terapias corporais não regulamentadas associadas a aconselhamento moral diretivo.",
        "Acompanhamento passivo sem foco na crise suicida aguardando remissão espontânea em doze meses."
      ],
      correctIndex: 0,
      explanation: "A suicidologia baseada em evidências destaca intervenções que abordam diretamente os determinantes da crise suicida: a TCC-PS (Brown & Wenzel — plano de segurança, reestruturação de desesperança e prevenção de recaída), a DBT (Marsha Linehan — regulação emocional, tolerância ao mal-estar e análise em cadeia) e o CAMS (David Jobes — avaliação e manejo colaborativos voltados aos 'drivers' do suicídio)."
    },
    {
      id: "sae-problema-suicidio-prevencao-e15",
      difficulty: "medio",
      question: "No estudo clássico de Jerome Motto e Alan Bostrom (2001) — que originou a intervenção 'Caring Contacts' recomendada em transições pós-alta —, qual estratégia simples demonstrou redução significativa de mortes por suicídio em pacientes que haviam recusado seguimento ambulatorial contínuo?",
      options: [
        "Aplicação de multas administrativas enviadas por correspondência a pacientes faltosos após alta hospitalar.",
        "Acompanhamento policial mensal na residência dos egressos para checar uso regular de medicação.",
        "Envio periódico de cartas/mensagens curtas, calorosas e sem cobrança expressando cuidado e disponibilidade de ajuda.",
        "Proibição de qualquer contato institucional após a alta para estimular independência emocional imediata."
      ],
      correctIndex: 2,
      explanation: "Motto e Bostrom (2001) enviaram breves cartas afetivas e não exigentes ('Lembramos de você e esperamos que esteja bem; caso queira escrever ou conversar, estamos aqui') a pacientes após alta psiquiátrica que recusaram tratamento regular, reduzindo significativamente a mortalidade por suicídio nos dois primeiros anos — evidenciando o poder protetor do pertencimento e da continuidade do cuidado."
    },
    {
      id: "sae-problema-suicidio-prevencao-e16",
      difficulty: "medio",
      question: "À luz das recomendações da Organização Mundial da Saúde (OMS, 2023) para profissionais de mídia e campanhas educativas (incluindo o debate crítico sobre o Setembro Amarelo no Brasil), qual prática de comunicação é recomendada?",
      options: [
        "Usar manchetes dramáticas com fotos de pontes ou cordas para causar forte impacto emocional no público.",
        "Empregar a expressão criminalizante 'cometeu suicídio' e explicar a morte por uma única causa simples.",
        "Publicar o conteúdo literal de cartas de despedida para sensibilizar jovens sobre a dor dos enlutados.",
        "Evitar descrição de método/local, preferir 'morreu por suicídio', destacar complexidade e divulgar canais reais de ajuda (CVV 188/RAPS)."
      ],
      correctIndex: 3,
      explanation: "A OMS (2023) e a ABP/CFP recomendam abandonar 'cometeu suicídio' (termo herdado da criminalização/pecado) em favor de 'morreu por suicídio', nunca detalhar método, local ou bilhetes, evitar reducionismo monocausal, combater imagens de meios letais e focar em histórias de enfrentamento (Efeito Papageno) com indicação clara de serviços de acolhimento."
    },
    {
      id: "sae-problema-suicidio-prevencao-e17",
      difficulty: "medio",
      question: "Uma adolescente de 14 anos em psicoterapia revela plano estruturado para ingerir medicações guardadas no quarto dos pais naquela mesma semana, mas suplica que a psicóloga não conte nada à família. À luz do CEPP (arts. 9º, 10º e 13º) e do ECA, qual condução é ética e clinicamente mais protetiva?",
      options: [
        "Manter segredo absoluto frente aos pais para não perder a confiança da adolescente e reavaliar na semana seguinte.",
        "Explicar com acolhimento a necessidade de protegê-la, planejar com ela como avisar os responsáveis (ou rede protetiva) e restringir acesso ao meio.",
        "Telefonar escondido aos pais após a sessão expondo todas as confidências íntimas da adolescente sem avisá-la.",
        "Suspender o atendimento por quebra de contrato e encaminhar a adolescente sozinha para buscar uma UPA."
      ],
      correctIndex: 1,
      explanation: "Diante de risco concreto de suicídio envolvendo adolescente, o dever de proteção à vida e o menor prejuízo (CEPP arts. 10º e 13º; ECA) exigem acionar os responsáveis (salvo se forem agressores, caso em que se aciona outro adulto protetor/rede). Envolver a jovem de forma transparente sobre o que e como será comunicado preserva ao máximo o vínculo terapêutico e garante segurança (restrição dos medicamentos)."
    },
    {
      id: "sae-problema-suicidio-prevencao-e18",
      difficulty: "medio",
      question: "Pesquisas brasileiras (Maria Cecília de Souza Minayo & Fátima Gonçalves Cavalcante; Botega) chamam atenção para a elevada mortalidade por suicídio entre pessoas idosas (acima de 70 anos). Qual característica clínica torna esse grupo especialmente vulnerável e subdetectado na Atenção Primária?",
      options: [
        "Alta intencionalidade letal com menor número de tentativas prévias, somada a perdas de autonomia, dor crônica, lutos e naturalização da tristeza na velhice.",
        "Caráter predominantemente impulsivo e superficial das tentativas em idosos, quase sempre sem letalidade real.",
        "Baixíssima prevalência de doenças físicas ou solidão entre homens idosos acompanhados em Unidades Básicas.",
        "Inexistência de ideação suicida na terceira idade quando o idoso reside junto a filhos ou netos adultos."
      ],
      correctIndex: 0,
      explanation: "Minayo e Cavalcante demonstram que idosos — especialmente homens — apresentam a menor razão entre tentativas e mortes (atos mais planejados e letais). Além disso, queixas depressivas e desejo de morrer são frequentemente subestimados por equipes e famílias como 'coisas normais da idade', exigindo investigação ativa de risco, dor, isolamento e sentido de vida na UBS."
    },
    {
      id: "sae-problema-suicidio-prevencao-e19",
      difficulty: "dificil",
      question: "Durante o atendimento de um adulto em crise suicida aguda dominado pela 'visão em túnel' (rigidez cognitiva), ele repete: 'Não existe nenhuma saída, morrer é a única forma de descansar'. Como o psicólogo maneja clinicamente a ambivalência sem invalidar a dor nem entrar em debate argumentativo estéril?",
      options: [
        "Refutar logicamente o paciente listando dez motivos pelos quais a vida é maravilhosa e exigindo otimismo imediato.",
        "Concordar integralmente que não há saída visível no momento para demonstrar empatia irrestrita com sua visão.",
        "Validar a intensidade da exaustão, explorar a parte que veio pedir ajuda (ambivalência), nomear o estreitamento da crise e pactuar segurança de curto prazo.",
        "Evitar mencionar o desejo de viver e concentrar a sessão inteira em relembrar fracassos antigos da biografia."
      ],
      correctIndex: 2,
      explanation: "Em crise aguda, discussões racionalistas ou otimismo forçado ('olha tanta coisa boa que você tem!') aumentam a sensação de incompreensão e solidão. A técnica clínica (Botega; Linehan; Jobes) valida a dor real, resgata o fato concreto de que o paciente buscou/aceitou conversar como expressão de ambivalência, ajuda a reconhecer que a crise estreita o campo de visão e negocia passos concretos para atravessar as próximas horas com segurança."
    },
    {
      id: "sae-problema-suicidio-prevencao-e20",
      difficulty: "dificil",
      question: "À luz da Lei nº 10.216/2001 e das diretrizes clínicas contemporâneas em suicidologia (Botega; NICE), qual critério fundamenta a indicação excepcional de internação breve protetiva em leito de Hospital Geral ou acolhimento noturno em CAPS III frente a uma crise suicida?",
      options: [
        "Qualquer relato isolado de ideação suicida passiva, independentemente de rede familiar ou plano estruturado.",
        "Exclusivamente a solicitação unilateral de familiares ansiosos, mesmo sem avaliação técnica de risco iminente.",
        "A intenção de manter o paciente isolado por seis meses consecutivos para prevenir qualquer recaída futura.",
        "Risco letal imediato refratário à pactuação de segurança, ausência de suporte seguro no território ou comorbidade aguda grave (ex.: psicose/intoxicação), sempre com breve duração e transição pactuada à RAPS."
      ],
      correctIndex: 3,
      explanation: "A hospitalização não é tratamento universal nem inócuo (internações coercitivas desnecessárias podem romper vínculos e aumentar risco pós-alta). Pela Lei nº 10.216/2001 e boas práticas clínicas, recorre-se à proteção breve em CAPS III 24h ou leito em Hospital Geral quando recursos extra-hospitalares imediatos não garantem segurança diante de risco letal iminente, já planejando desde a admissão o retorno seguro e o contato ativo pós-alta."
    },
    {
      id: "sae-problema-suicidio-prevencao-e21",
      difficulty: "dificil",
      question: "Após meses de acompanhamento dedicado em um CAPS, um usuário morre por suicídio. A psicóloga de referência relata culpa paralisante, insônia, medo de processos e evita atender novos casos de risco. Qual conduta institucional expressa adequadamente a posvenção voltada à equipe de saúde?",
      options: [
        "Abrir inquérito culpabilizador imediato apontando a psicóloga como única responsável pelo desfecho fatal.",
        "Oferecer acolhimento emocional à equipe, supervisão protetiva e revisão clínica construtiva (não punitiva) para aprendizado e cuidado.",
        "Proibir que os profissionais conversem sobre a morte do usuário nas reuniões do CAPS para manter o ritmo de consultas.",
        "Afastar definitivamente a psicóloga do atendimento em saúde mental por demonstrar reação emocional diante da perda."
      ],
      correctIndex: 1,
      explanation: "A morte de um paciente por suicídio é um dos eventos mais impactantes da prática clínica (Chemtob; Botega; OMS). Sem posvenção institucional, profissionais sofrem trauma secundário, burnout e adotam práticas defensivas prejudiciais. Recomenda-se acolhimento empático à equipe, suporte psicológico/supervisão e revisão de processo orientada à melhoria do cuidado — jamais caça às bruxas."
    },
    {
      id: "sae-problema-suicidio-prevencao-e22",
      difficulty: "dificil",
      question: "Uma jovem sobrevive a uma tentativa de suicídio por intoxicação medicamentosa, relata ter sofrido comentários moralistas e hostis no pronto-socorro ('ocupando vaga de quem quer viver') e comparece retraída ao primeiro acolhimento na UBS/CAPS. Qual condução clínica inicial é decisiva nesse reencontro?",
      options: [
        "Acolher sem julgamento validando a dor e a violência institucional sofrida, reconstruir a cadeia de gatilhos, co-construir o Plano de Segurança e assegurar continuidade ativa.",
        "Repreendê-la por ter ingerido os medicamentos e exigir promessa verbal firme de que jamais repetirá o gesto.",
        "Adiar a discussão sobre a tentativa para meses depois, evitando tocar no assunto para não reativar memórias ruins.",
        "Encaminhá-la de volta ao mesmo pronto-socorro por considerar que o manejo pós-tentativa não compete à UBS ou ao CAPS."
      ],
      correctIndex: 0,
      explanation: "Maus-tratos e estigma em emergências afastam sobreviventes do tratamento justamente no período de maior risco de nova tentativa (Botega, 2015). O acolhimento pós-tentativa na RAPS precisa reparar o vínculo com o sistema de saúde, validar sem moralismo, compreender os precipitantes do episódio, estruturar o Plano de Segurança (incluindo meios) e pactuar retornos próximos com busca ativa."
    },
    {
      id: "sae-problema-suicidio-prevencao-e23",
      difficulty: "dificil",
      question: "Estudos epidemiológicos do Ministério da Saúde e da Fiocruz apontam taxas alarmantes de suicídio entre jovens indígenas em diversas regiões do Brasil. Qual compreensão técnica e intercultural fundamenta estratégias eficazes de prevenção junto a esses povos?",
      options: [
        "Aplicar isoladamente protocolos individuais padronizados de centros urbanos sem dialogar com lideranças ou pajés.",
        "Explicar o fenômeno exclusivamente por predisposição genética étnica independente da história colonial brasileira.",
        "Articular cuidado psicossocial intercultural (DSEI/RAPS) ao enfrentamento da violência territorial, valorização da língua, protagonismo juvenil e saberes tradicionais.",
        "Remover jovens indígenas em sofrimento de suas aldeias para internação definitiva em grandes capitais estaduais."
      ],
      correctIndex: 2,
      explanation: "A alta mortalidade por suicídio em povos indígenas (como em regiões do Alto Rio Negro e Mato Grosso do Sul) vincula-se profundamente à espoliação territorial, racismo, perda de horizontes geracionais e violências históricas. Diretrizes da OMS, MS e CFP/CREPOP afirmam que a prevenção eficaz exige competência intercultural, escuta das lideranças e mulheres/jovens indígenas, fortalecimento cultural e garantia de direitos territoriais."
    },
    {
      id: "sae-problema-suicidio-prevencao-e24",
      difficulty: "dificil",
      question: "Em um município pequeno, três adolescentes da mesma rede de convivência morrem por suicídio em menos de dois meses, acompanhados de intensa circulação de homenagens dramáticas em redes sociais (fenômeno de 'cluster' ou conglomerado). Qual resposta intersetorial coordenada é recomendada?",
      options: [
        "Promover grandes cerimônias públicas televisivas detalhando as histórias trágicas para comover a cidade inteira.",
        "Interromper todas as aulas e serviços de saúde mental locais por tempo indeterminado até que o tema desapareça.",
        "Punir disciplinarmente adolescentes que mencionarem tristeza nas redes sociais para conter a discussão do tema.",
        "Ativar plano intersetorial de posvenção (saúde/educação/mídia local): identificar pares vulneráveis, orientar famílias/redes digitais contra glamourização e ampliar acesso imediato à RAPS."
      ],
      correctIndex: 3,
      explanation: "Clusters de suicídio (especialmente entre jovens) envolvem contágio social, identificação emocional e exposição repetida a narrativas romantizadas. Protocolos internacionais (CDC; OMS) recomendam resposta comunitária coordenada sem sensacionalismo: triagem/escuta ativa de amigos próximos e pares vulneráveis, orientação respeitosa sobre redes sociais e mídia local, suporte às famílias/escolas e retaguarda ágil de cuidado."
    },
    {
      id: "sae-problema-suicidio-prevencao-e25",
      difficulty: "dificil",
      question: "Na literatura contemporânea de posvenção, Julie Cerel e colaboradores propuseram o modelo do 'Continuum de Sobrevivência' (Continuum of Survivorship), revisando o antigo cálculo de que cada suicídio afetaria apenas cerca de seis pessoas. O que essa pesquisa demonstrou para as políticas de saúde mental?",
      options: [
        "Cada morte por suicídio expõe mais de uma centena de pessoas (família, amigos, colegas, equipe), sendo dezenas impactadas profundamente e precisando de posvenção escalonada.",
        "Apenas parentes de primeiro grau consanguíneo sofrem impacto emocional relevante após uma morte por suicídio.",
        "Sobreviventes de tentativas próprias e sobreviventes enlutados têm demandas clínicas idênticas que dispensam distinção conceitual.",
        "O luto por suicídio tende a resolver-se mais rapidamente do que lutos por causas naturais devido ao choque inicial."
      ],
      correctIndex: 0,
      explanation: "Cerel et al. (2019) evidenciaram que uma única morte por suicídio expõe em média cerca de 135 pessoas em diferentes graus do continuum (expostos, afetados, enlutados de curto prazo e enlutados de longo prazo). Isso fundamenta políticas públicas de posvenção em camadas (informação comunitária, grupos de apoio a enlutados e clínica especializada), além de distinguir sobreviventes de tentativa própria de sobreviventes enlutados."
    },
    {
      id: "sae-problema-suicidio-prevencao-e26",
      difficulty: "dificil",
      question: "Uma paciente com transtorno de personalidade borderline relata há anos pensamentos passivos recorrentes de morte sempre que enfrenta frustrações intensas, mas mantém vínculo sólido em psicoterapia, nega plano ou intenção imediata e utiliza seu Plano de Segurança com sucesso. Qual é o risco clínico de recorrer a internações defensivas repetidas diante de qualquer menção à ideação crônica, e qual estratégia baseada em evidências é superior?",
      options: [
        "Internações repetidas são sempre a única resposta ética, pois a ideação crônica exige vigilância hospitalar permanente.",
        "A estratégia superior é ignorar por completo a ideação crônica e nunca reavaliar escaladas agudas de risco.",
        "Internações defensivas podem reforçar desamparo e romper autonomia; diferencia-se linha de base crônica de escalada aguda ('acute-on-chronic'), priorizando manejo ambulatorial colaborativo (DBT/CAMS/Plano de Segurança).",
        "Deve-se exigir assinatura de termo isentando o terapeuta de responsabilidade clínica sempre que houver ideação passiva."
      ],
      correctIndex: 2,
      explanation: "Na suicidologia clínica moderna (Linehan; Jobes; Bryan & Rudd), distinguir risco crônico de base de descompensação aguda ('acute-on-chronic') é crucial: hospitalizações defensivas automáticas para ideação crônica sem iminência letal podem ser iatrogênicas e minar a autoeficácia. O manejo de excelência combina formulação dinâmica contínua, regulação emocional (DBT/CAMS), Plano de Segurança atualizado e documentação clínica rigorosa."
    }
  ]);
})();
