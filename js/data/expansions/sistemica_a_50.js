(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  add("sis-teoria-sistemas", [
    {
      id: "sis-teoria-sistemas-e01",
      difficulty: "facil",
      question: "Na Teoria Geral dos Sistemas de Ludwig von Bertalanffy (1968), o que diferencia essencialmente um sistema aberto de um sistema fechado?",
      options: [
        "O sistema aberto realiza trocas contínuas de matéria, energia e informação com o meio; o fechado permanece isolado.",
        "O sistema aberto bloqueia a entrada de informações externas para evitar conflitos; o fechado amplia trocas sociais.",
        "O sistema aberto mantém estrutura imutável ao longo do tempo; o fechado adapta-se rapidamente às crises ambientais.",
        "O sistema aberto aplica-se apenas a máquinas termodinâmicas; o fechado descreve famílias e organismos biológicos."
      ],
      correctIndex: 0,
      explanation: "Bertalanffy (1968) distinguiu sistemas físicos fechados (que não trocam matéria/energia com o ambiente e tendem à degradação) de sistemas vivos abertos, como organismos e famílias, cuja sobrevivência depende de intercâmbio constante com o meio."
    },
    {
      id: "sis-teoria-sistemas-e02",
      difficulty: "facil",
      question: "Na física e na Teoria Geral dos Sistemas (Bertalanffy, 1968; Wiener, 1948), qual termo designa a capacidade de um sistema aberto importar informação e energia para combater a desorganização e manter ordem complexa?",
      options: [
        "Entropia máxima, associada à homogeneização definitiva de todos os elementos do sistema.",
        "Negentropia (entropia negativa), que sustenta organização crescente e diferenciação interna.",
        "Somatividade linear, ligada à simples adição aritmética das características individuais.",
        "Cismogênese simétrica, voltada à amplificação competitiva de respostas equivalentes."
      ],
      correctIndex: 1,
      explanation: "Bertalanffy (1968) e Norbert Wiener (1948) mostraram que, diferentemente de sistemas fechados que evoluem para entropia crescente, sistemas vivos abertos produzem negentropia ao importar informação e reorganizar-se em níveis mais complexos."
    },
    {
      id: "sis-teoria-sistemas-e03",
      difficulty: "facil",
      question: "Ao aplicar a noção de níveis hierárquicos da Teoria Geral dos Sistemas (Bertalanffy, 1968) à clínica, como se articulam os conceitos de subsistema, sistema e suprassistema?",
      options: [
        "São categorias fixas e absolutas nas quais a família ocupa sempre o nível máximo de análise possível.",
        "Representam etapas cronológicas sucessivas que o sistema atravessa desde o nascimento até o fim.",
        "Dependem do recorte do observador: um sistema contém subsistemas internos e integra suprassistemas maiores.",
        "Indicam exclusivamente a ordem de poder financeiro entre indivíduos, empresas e instituições públicas."
      ],
      correctIndex: 2,
      explanation: "Na Teoria Geral dos Sistemas (Bertalanffy, 1968), toda unidade é relativa ao foco escolhido: uma família pode ser observada como sistema composto por subsistemas menores e, simultaneamente, como parte de suprassistemas comunitários e culturais."
    },
    {
      id: "sis-teoria-sistemas-e04",
      difficulty: "facil",
      question: "Complementando a equifinalidade na Teoria Geral dos Sistemas (Bertalanffy, 1968), o que enuncia o princípio da 'multifinalidade' em sistemas abertos?",
      options: [
        "Condições iniciais idênticas produzem invariavelmente o mesmo desfecho sintomático em todas as famílias.",
        "Um sistema aberto só consegue manter estabilidade quando possui uma única meta interna imutável.",
        "Toda interação comunicacional conduz inevitavelmente à escalada simétrica entre os participantes.",
        "Condições iniciais semelhantes podem gerar trajetórias e estados finais muito diversos conforme o processo."
      ],
      correctIndex: 3,
      explanation: "A multifinalidade (Bertalanffy, 1968; Buckley, 1967) contrapõe-se ao determinismo linear: dois irmãos ou famílias com pontos de partida parecidos podem alcançar desfechos radicalmente distintos dependendo das interações e contextos subsequentes."
    },
    {
      id: "sis-teoria-sistemas-e05",
      difficulty: "facil",
      question: "Em 'Steps to an Ecology of Mind' (1972), como Gregory Bateson definiu epistemologicamente a unidade elementar de 'informação' nos sistemas vivos e comunicacionais?",
      options: [
        "Como 'uma diferença que faz uma diferença', percebida e processada por um sistema vivo.",
        "Como uma quantidade física de energia transferida mecanicamente de um corpo emissor para um receptor.",
        "Como um conjunto de palavras literais registradas em código digital sem interferência do contexto.",
        "Como a soma objetiva de fatos históricos arquivados independentemente de qualquer observador."
      ],
      correctIndex: 0,
      explanation: "Bateson (1972) revolucionou a epistemologia sistêmica ao propor que sistemas mentais respondem a diferenças, não a forças mecânicas: apenas uma variação capaz de gerar distinção significativa no sistema receptor constitui informação."
    },
    {
      id: "sis-teoria-sistemas-e06",
      difficulty: "facil",
      question: "Na obra 'Pragmatics of Human Communication' (1967), de Watzlawick, Bavelas e Jackson, o que designa o termo 'metacomunicação'?",
      options: [
        "A troca silenciosa de sinais fisiológicos automáticos que ocorre fora da percepção dos interlocutores.",
        "A comunicação sobre a própria comunicação, explicitando regras, intenções e sentidos da interação.",
        "A substituição completa de expressões faciais e gestos analógicos por mensagens escritas formais.",
        "A incapacidade crônica de uma díade concordar sobre qual evento originou uma sequência de atritos."
      ],
      correctIndex: 1,
      explanation: "Para Watzlawick, Bavelas e Jackson (1967), metacomunicar é falar sobre como estamos nos comunicando (ex.: 'quando você aumenta o tom, eu entendo como ordem, não pedido'). A capacidade de metacomunicar é vital para desfazer impasses relacionais."
    },
    {
      id: "sis-teoria-sistemas-e07",
      difficulty: "facil",
      question: "Cunhada por Norbert Wiener em 1948 a partir do grego 'kybernetes' (timoneiro), a Cibernética influenciou diretamente a terapia sistêmica ao investigar:",
      options: [
        "A classificação nosológica dos transtornos mentais segundo critérios estritamente neuroanatômicos.",
        "A interpretação simbólica de conteúdos oníricos reprimidos na primeira infância do paciente.",
        "Os processos de controle, autorregulação e comunicação por circuitos de retroalimentação em sistemas.",
        "A aplicação exclusiva de testes psicométricos padronizados para prever desempenho escolar infantil."
      ],
      correctIndex: 2,
      explanation: "Norbert Wiener (1948) definiu a Cibernética como a ciência do controle e da comunicação no animal e na máquina, centrada em circuitos de retroalimentação (feedback) que permitem aos sistemas corrigir desvios e regular seu rumo."
    },
    {
      id: "sis-teoria-sistemas-e08",
      difficulty: "medio",
      question: "Em um voo longo, um passageiro que não quer conversar com o vizinho fecha os olhos, finge sono profundo e depois alega forte enxaqueca sempre que o outro puxa assunto. À luz das patologias do 1º axioma de Watzlawick et al. (1967), essa manobra ilustra:",
      options: [
        "Aceitação franca da comunicação com abertura direta para metacomunicação sobre limites pessoais.",
        "Escalada simétrica competitiva voltada a disputar quem detém maior autoridade verbal na conversa.",
        "Complementaridade rígida estável sustentada por papéis claramente acordados entre os dois viajantes.",
        "O uso do sintoma como comunicação para evitar interagir sem assumir explicitamente a recusa."
      ],
      correctIndex: 3,
      explanation: "Watzlawick, Bavelas e Jackson (1967) listaram quatro respostas diante da impossibilidade de não comunicar: aceitação, rejeição, desqualificação e o sintoma como comunicação — recurso que atribui a recusa a uma força 'fora de controle', evitando confronto direto."
    },
    {
      id: "sis-teoria-sistemas-e09",
      difficulty: "medio",
      question: "Ao analisar o 2º axioma da comunicação (nível de relação), Watzlawick, Bavelas e Jackson (1967) distinguem confirmação, rejeição e desconfirmação. Por que a 'desconfirmação' é considerada a resposta relacional mais destrutiva?",
      options: [
        "Porque não diz apenas 'você está errado' (rejeição), mas transmite a mensagem radical 'você não existe'.",
        "Porque expressa discordância explícita sobre o conteúdo factual, impedindo qualquer acordo racional.",
        "Porque força ambos os interlocutores a negociarem abertamente as regras hierárquicas da conversa.",
        "Porque ocorre exclusivamente no modo digital escrito, eliminando a ambiguidade da linguagem corporal."
      ],
      correctIndex: 0,
      explanation: "Para Watzlawick et al. (1967), a rejeição ainda reconhece a existência do outro como interlocutor válido ao discordar dele; já a desconfirmação ignora ou invalida a própria realidade subjetiva do sujeito, comprometendo gravemente seu senso de identidade."
    },
    {
      id: "sis-teoria-sistemas-e10",
      difficulty: "medio",
      question: "Convencido de que os colegas não gostam dele, um profissional entra nas reuniões com expressão fechada e respostas ríspidas; os colegas então se afastam, e ele conclui: 'Eu sabia que eles me rejeitavam'. Na Pragmática da Comunicação (Watzlawick et al., 1967), esse fenômeno decorre de:",
      options: [
        "Uma incompatibilidade biológica entre sinais analógicos involuntários e sintaxe verbal planejada.",
        "Uma profecia autorrealizadora ancorada na pontuação linear arbitrária de uma sequência circular.",
        "Um mecanismo de morfogênese adaptativa que reorganiza espontaneamente as normas do grupo.",
        "Uma negentropia comunicacional que protege o indivíduo contra a invasão de informações externas."
      ],
      correctIndex: 1,
      explanation: "Watzlawick, Bavelas e Jackson (1967) mostraram que a pontuação distorcida do 3º axioma gera profecias autorrealizadoras: o sujeito age como se estivesse apenas reagindo à hostilidade alheia, mas sua postura defensiva provoca exatamente a rejeição que teme."
    },
    {
      id: "sis-teoria-sistemas-e11",
      difficulty: "medio",
      question: "Em 1963, Magoroh Maruyama ampliou a teoria cibernética ao destacar processos de retroalimentação positiva amplificadora de desvios. Como essa contribuição se traduz na tensão entre 'morfostase' e 'morfogênese' nos sistemas familiares?",
      options: [
        "A morfostase deve ser eliminada da clínica porque toda estabilidade impede o desenvolvimento humano.",
        "A morfogênese ocorre apenas por retroalimentação negativa quando o sistema reprime mudanças novas.",
        "Sistemas saudáveis equilibram morfostase (coesão e continuidade) e morfogênese (criação de novas regras).",
        "Morfostase e morfogênese são termos sinônimos usados por Maruyama para descrever sistemas fechados."
      ],
      correctIndex: 2,
      explanation: "Maruyama (1963) e posteriormente Speer e Hoffman mostraram que a cibernética inicial supervalorizava a estabilidade (morfostase/homeostase). Sistemas vivos saudáveis articulam morfostase (identidade e previsibilidade) com morfogênese (mudança evolutiva via feedback positivo)."
    },
    {
      id: "sis-teoria-sistemas-e12",
      difficulty: "medio",
      question: "Antes de ser formalizado no 5º axioma de Watzlawick et al. (1967), o estudo das interações simétricas e complementares nasceu da pesquisa antropológica de Gregory Bateson em 'Naven' (1936). Como ele denominou o processo de diferenciação progressiva e escalada dessas normas relacionais?",
      options: [
        "Autopoiese dialógica, referente à conservação da organização viva por meio da linguagem.",
        "Equifinalidade cultural, relativa à convergência de tribos distintas para rituais semelhantes.",
        "Pontuação pragmática, ligada ao recorte subjetivo de início e fim nos diálogos cotidianos.",
        "Cismogênese, descrevendo espirais cumulativas tanto de competição simétrica quanto de polarização complementar."
      ],
      correctIndex: 3,
      explanation: "Em 'Naven' (1936), Bateson observou o povo Iatmul e cunhou o termo 'cismogênese' para processos interacionais progressivos sem freio: na cismogênese simétrica ambos escalam comportamentos iguais; na complementar, acentuam-se posições opostas (ex.: domínio crescente versus submissão crescente)."
    },
    {
      id: "sis-teoria-sistemas-e13",
      difficulty: "medio",
      question: "Durante uma entrevista, sempre que o cônjuge faz uma pergunta direta sobre finanças, o outro muda abruptamente de assunto, responde com provérbios obscuros ou se contradiz na frase seguinte. Segundo Watzlawick et al. (1967), trata-se da manobra patológica chamada:",
      options: [
        "Desqualificação comunicacional, que invalida a própria mensagem ou a do outro para escapar do compromisso.",
        "Confirmação relacional indireta, destinada a preservar o vínculo afetivo evitando temas estressantes.",
        "Tradução digital precisa, convertendo conflitos analógicos ambíguos em enunciados lógicos claros.",
        "Metacomunicação cooperativa, utilizada para renegociar as regras pragmáticas do diálogo conjugal."
      ],
      correctIndex: 0,
      explanation: "Watzlawick, Bavelas e Jackson (1967) descreveram a desqualificação como uma forma de tentar 'não comunicar' sem assumir rejeição aberta: frases incompletas, tangencialidade, contradições e interpretações literais de metáforas esvaziam o sentido da troca."
    },
    {
      id: "sis-teoria-sistemas-e14",
      difficulty: "medio",
      question: "Na cibernética de Ross Ashby, Gregory Bateson e Paul Watzlawick, o que representa o conceito de 'calibração' (ou função degrau) no funcionamento homeostático de um sistema?",
      options: [
        "A paralisia definitiva das trocas com o ambiente após um episódio de crise aguda no sistema.",
        "O reajuste do patamar de referência do sistema para operar em novo nível estável diante de mudanças.",
        "A eliminação completa de qualquer retroalimentação negativa para acelerar transformações contínuas.",
        "A substituição de trocas verbais digitais por sinais corporais analógicos em momentos de tensão."
      ],
      correctIndex: 1,
      explanation: "Assim como recalibrar um termostato altera a faixa de temperatura regulada, a calibração (função degrau) em sistemas familiares muda o conjunto de regras de referência — permitindo, por exemplo, passar da regulação infantil para a autonomia adolescente sem perder estabilidade."
    },
    {
      id: "sis-teoria-sistemas-e15",
      difficulty: "dificil",
      question: "Na biologia do conhecer de Humberto Maturana e Francisco Varela, fundamento da Cibernética de 2ª Ordem, como se articula o conceito de 'acoplamento estrutural' com a autonomia de um sistema vivo?",
      options: [
        "O ambiente programa diretamente os estados internos do organismo por causalidade linear instrutiva.",
        "O sistema vivo isola-se totalmente do meio para conservar sua autopoiese sem sofrer perturbações.",
        "Sistema e meio desencadeiam perturbações mútuas recorrentes, mas a resposta é sempre definida pela estrutura interna.",
        "O acoplamento estrutural ocorre apenas quando dois indivíduos atingem consenso verbal absoluto na sessão."
      ],
      correctIndex: 2,
      explanation: "Para Maturana e Varela, sistemas autopoiéticos são fechados quanto à organização, mas abertos a interações: no acoplamento estrutural, meio e organismo coevoluem mediante perturbações mútuas, porém o que ocorre no sistema é especificado por sua própria estrutura, jamais instruído de fora."
    },
    {
      id: "sis-teoria-sistemas-e16",
      difficulty: "dificil",
      question: "Qual implicação ética e clínica imediata decorre da adoção da 'objetividade entre parênteses' proposta por Humberto Maturana na passagem para a Cibernética de 2ª Ordem?",
      options: [
        "O terapeuta deve abdicar de qualquer rigor metodológico, pois todas as ações geram efeitos idênticos.",
        "O clínico assume acesso privilegiado a uma realidade única independente do observador para corrigir a família.",
        "A comunicação humana torna-se impossível, já que cada membro habita um sistema fechado sem linguagem.",
        "O clínico substitui a busca de uma verdade única pela convivência no multiverso, assumindo responsabilidade pelo que distingue."
      ],
      correctIndex: 3,
      explanation: "Maturana contrapôs 'objetividade sem parênteses' (que gera autoritarismo ao exigir obediência a uma verdade única) à 'objetividade entre parênteses': reconhecendo múltiplos domínios legítimos de realidade (multiverso), o terapeuta escuta sem impor dogmas e responde eticamente por suas descrições."
    },
    {
      id: "sis-teoria-sistemas-e17",
      difficulty: "dificil",
      question: "Gregory Bateson (1972) classificou a aprendizagem em níveis lógicos hierárquicos (Aprendizagem Zero, I, II e III). Na clínica sistêmica, o que caracteriza especificamente a 'Aprendizagem II' (deuteroaprendizagem)?",
      options: [
        "Aprender a aprender: adquirir padrões estáveis de pontuar contextos relacionais e expectativas de interação.",
        "Responder de modo rígido e automático a um estímulo específico sem qualquer correção por erro.",
        "Reorganizar radicalmente as premissas mais profundas da identidade em uma experiência de ruptura rara.",
        "Corrigir uma escolha pontual dentro de um conjunto fixo de alternativas sem alterar o enquadre contextual."
      ],
      correctIndex: 0,
      explanation: "Bateson (1972) definiu Aprendizagem I como correção de erro dentro de um mesmo conjunto de opções; Aprendizagem II (deuteroaprendizagem) envolve incorporar 'hábitos de pontuação' e caráter (ex.: ver o mundo como hostil ou confiável); e Aprendizagem III reorganiza as próprias premissas do nível II."
    },
    {
      id: "sis-teoria-sistemas-e18",
      difficulty: "dificil",
      question: "Apoiados na Teoria dos Tipos Lógicos de Russell e Whitehead, Bateson (1956) e Watzlawick et al. (1967) diferenciaram uma 'contradição simples' de um 'paradoxo pragmático' (como no duplo vínculo). Qual é essa diferença?",
      options: [
        "Na contradição simples há proibição absoluta de escolha; no paradoxo pragmático basta escolher uma alternativa.",
        "Na contradição simples escolhe-se uma opção perdendo a outra; no paradoxo pragmático cumprir uma ordem implica violá-la.",
        "A contradição simples ocorre apenas em mensagens analógicas; o paradoxo pragmático restringe-se à fala digital.",
        "Ambos os fenômenos são logicamente idênticos e produzem exatamente o mesmo efeito de bloqueio relacional."
      ],
      correctIndex: 1,
      explanation: "Watzlawick, Bavelas e Jackson (1967) mostraram que em uma contradição ('fique ou saia') uma escolha é viável. Já no paradoxo pragmático (confusão de tipos lógicos, como 'desobedeça a esta ordem' ou 'seja espontâneo'), a obediência só ocorre mediante desobediência, paralisando a ação."
    },
    {
      id: "sis-teoria-sistemas-e19",
      difficulty: "dificil",
      question: "Ao formular a Cibernética de 2ª Ordem ('cibernética da cibernética'), Heinz von Foerster (1974/1981) introduziu o princípio da 'autorreferência' do observador. O que isso transforma na posição do terapeuta sistêmico?",
      options: [
        "O terapeuta passa a operar como técnico neutro atrás do espelho para impedir contaminação do sistema observado.",
        "O terapeuta deixa de formular hipóteses sobre relações e limita-se a registrar comportamentos isolados.",
        "O terapeuta reconhece que suas descrições revelam tanto o observador quanto a família, incluindo-se no sistema.",
        "O terapeuta adota causalidade linear reversa para isolar qual variável externa disparou a homeostase."
      ],
      correctIndex: 2,
      explanation: "Von Foerster (1981) sintetizou a virada na máxima de que 'tudo o que é dito é dito por um observador' (em diálogo com Maturana): na 2ª ordem, o clínico abandona a ficção de neutralidade externa e reconhece que sua presença, perguntas e vieses co-constituem o sistema terapêutico."
    },
    {
      id: "sis-teoria-sistemas-e20",
      difficulty: "dificil",
      question: "Na Teoria Geral dos Sistemas de Ludwig von Bertalanffy (1968), o conceito de 'isomorfismo' descreve correspondências formais entre princípios de sistemas diferentes. Como a clínica sistêmica contemporânea utiliza o isomorfismo na supervisão terapêutica?",
      options: [
        "Exigindo que todas as famílias adotem a mesma estrutura interna considerada normativamente saudável.",
        "Reduzindo fenômenos familiares complexos a equações mecânicas idênticas às da termodinâmica fechada.",
        "Impedindo qualquer envolvimento emocional do supervisor para evitar espelhamento de dados clínicos.",
        "Observando como padrões relacionais da família (ex.: rigidez ou impotência) podem replicar-se entre terapeuta e supervisor."
      ],
      correctIndex: 3,
      explanation: "Partindo do isomorfismo de Bertalanffy (1968), autores sistêmicos (Liddle; White & Russell) observaram que dinâmicas presentes na família frequentemente se replicam na relação terapeuta-família e na supervisão; transformar o padrão na supervisão gera ressonância clínica útil."
    }
  ]);

  add("sis-teoria-genograma", [
    {
      id: "sis-teoria-genograma-e01",
      difficulty: "facil",
      question: "Na convenção gráfica padronizada do genograma (McGoldrick, Gerson & Petry, 2008/2020), em qual ordem espacial devem ser desenhados os filhos de um casal?",
      options: [
        "Da esquerda para a direita, organizados cronologicamente do primogênito ao caçula.",
        "Da direita para a esquerda, destacando primeiro o filho que possui maior vínculo com a mãe.",
        "Em ordem alfabética dos prenomes, independentemente do ano de nascimento de cada irmão.",
        "Do centro para as extremidades, colocando sempre o paciente identificado no meio exato."
      ],
      correctIndex: 0,
      explanation: "Na padronização de McGoldrick, Gerson e Petry (2008/2020), a prole é disposta sob a linha parental da esquerda para a direita, do mais velho para o mais novo. Essa ordenação facilita identificar rapidamente a posição fraterna e intervalos entre nascimentos."
    },
    {
      id: "sis-teoria-genograma-e02",
      difficulty: "facil",
      question: "Ao observar um genograma clínico, nota-se uma grande linha tracejada ou pontilhada contornando simultaneamente a mãe, dois filhos e a avó materna. O que essa convenção gráfica indica?",
      options: [
        "Que esses quatro familiares mantêm um padrão de corte emocional recíproco há vários anos.",
        "Que esses quatro membros residem juntos na mesma unidade doméstica (coabitação atual).",
        "Que esses familiares compartilham exclusivamente a mesma condição médica hereditária.",
        "Que esses quatro integrantes formam uma coalizão oculta contra todos os parentes externos."
      ],
      correctIndex: 1,
      explanation: "Segundo McGoldrick e Gerson (2008/2012), traçar uma linha pontilhada ou tracejada envolvendo um grupo de símbolos delimita quem mora no mesmo domicílio no momento da avaliação, diferenciando laços de parentesco da convivência cotidiana."
    },
    {
      id: "sis-teoria-genograma-e03",
      difficulty: "facil",
      question: "Na simbologia gráfica do genograma (McGoldrick, Gerson & Petry), como são representados respectivamente uma gravidez em curso, um aborto espontâneo e um aborto induzido?",
      options: [
        "Círculo vazio para gravidez, quadrado pontilhado para aborto espontâneo e barra dupla para induzido.",
        "Estrela para gravidez, linha em zigue-zague para aborto espontâneo e losango para induzido.",
        "Triângulo para gravidez, pequeno círculo preenchido para aborto espontâneo e pequeno 'X' para induzido.",
        "Contorno duplo para gravidez, traço vertical curto para aborto espontâneo e seta dupla para induzido."
      ],
      correctIndex: 2,
      explanation: "Na convenção de McGoldrick et al. (2008/2020), a gestação atual é marcada por um triângulo, o aborto espontâneo por um pequeno círculo preto preenchido e o aborto induzido por um pequeno 'X' (já o natimorto usa quadrado ou círculo menor com 'X'). Registrar perdas gestacionais ilumina lutos silenciados."
    },
    {
      id: "sis-teoria-genograma-e04",
      difficulty: "facil",
      question: "Como o genograma padrão diferencia graficamente gêmeos dizigóticos (fraternos) de gêmeos monozigóticos (idênticos)?",
      options: [
        "Desenhando gêmeos dizigóticos com símbolos maiores e monozigóticos dentro de um mesmo círculo.",
        "Unindo gêmeos dizigóticos por linha em zigue-zague e monozigóticos por linha pontilhada.",
        "Desenhando gêmeos dizigóticos em gerações diferentes e monozigóticos sobre a linha do casal.",
        "Ligando ambos a um ponto comum na linha parental, mas unindo os monozigóticos por uma barra horizontal."
      ],
      correctIndex: 3,
      explanation: "De acordo com McGoldrick, Gerson e Petry (2008/2020), irmãos gêmeos partem do mesmo vértice na linha parental em forma de 'V' invertido; nos monozigóticos (idênticos), acrescenta-se uma barra horizontal conectando as duas hastes para indicar identidade genética."
    },
    {
      id: "sis-teoria-genograma-e05",
      difficulty: "facil",
      question: "De acordo com a padronização de McGoldrick, Gerson e Petry (2008/2020), como se representa graficamente um filho adotivo na descendência de um casal?",
      options: [
        "Por uma linha tracejada (ou pontilhada) ligando o símbolo do filho à linha dos pais adotivos.",
        "Por um símbolo colocado fora da árvore familiar, sem ligação gráfica com os pais adotivos.",
        "Por uma linha em zigue-zague ligando a criança exclusivamente ao genitor que assinou a guarda.",
        "Por um contorno triplo sobre o símbolo da criança, dispensando qualquer linha de filiação."
      ],
      correctIndex: 0,
      explanation: "Na simbologia de McGoldrick et al. (2008/2020), filhos biológicos ligam-se por linha contínua e filhos adotivos por linha tracejada (ou linha mista/anotação 'A' quando há vínculos biológicos também mapeados), reconhecendo plenamente a filiação afetiva e legal."
    },
    {
      id: "sis-teoria-genograma-e06",
      difficulty: "facil",
      question: "Onde costumam ser anotadas a idade atual de cada familiar e as datas de nascimento e falecimento na leitura limpa de um genograma segundo McGoldrick e Gerson?",
      options: [
        "A idade é omitida do desenho e apenas a profissão aparece dentro do quadrado ou círculo.",
        "A idade atual (ou ao falecer) aparece dentro do símbolo e as datas acima ou ao lado dele.",
        "As datas de nascimento vão dentro do símbolo e os nomes completos são listados em folha separada.",
        "Apenas o ano de nascimento do paciente identificado é registrado para preservar simplicidade."
      ],
      correctIndex: 1,
      explanation: "McGoldrick, Gerson e Petry (2008/2012) recomendam inserir a idade dentro do quadrado ou círculo (e, em caso de óbito, a idade ao morrer ou as datas 'n.–m.' acima do símbolo) junto ao nome abaixo, facilitando visualizar sincronias e etapas do ciclo vital."
    },
    {
      id: "sis-teoria-genograma-e07",
      difficulty: "facil",
      question: "Na codificação das linhas relacionais do genograma (McGoldrick et al., 2008/2020), qual par de símbolos distingue uma relação 'próxima' de uma relação 'distante'?",
      options: [
        "Linha em zigue-zague para relação próxima e três linhas paralelas para relação distante.",
        "Linha com barra dupla central para relação próxima e linha contínua única para relação distante.",
        "Duas linhas paralelas contínuas para relação próxima e linha tracejada/pontilhada para relação distante.",
        "Setas bidirecionais curvas para relação próxima e um 'X' grande sobre o meio para relação distante."
      ],
      correctIndex: 2,
      explanation: "Na legenda relacional de McGoldrick, Gerson e Petry (2008/2020), duas linhas paralelas representam vínculo próximo/afetivo (três linhas indicam fusão/emaranhamento), enquanto uma linha pontilhada ou tracejada representa distanciamento emocional."
    },
    {
      id: "sis-teoria-genograma-e08",
      difficulty: "facil",
      question: "Nas edições atualizadas de 'Genograms: Assessment and Treatment' (McGoldrick, Gerson & Petry, 2008/2020), qual símbolo relacional passou a registrar quando dois familiares retomam contato após um rompimento prolongado?",
      options: [
        "Apaga-se completamente o histórico do corte, desenhando apenas uma linha única como se nunca tivesse ocorrido.",
        "Mantém-se o símbolo de corte emocional fechado e adiciona-se um quadrado ao redor de ambos.",
        "Desenha-se uma linha em zigue-zague dupla indicando que a reaproximação produzirá conflito inevitável.",
        "O símbolo de 'corte emocional reparado', mostrando a linha de corte atravessada por traço de reconexão."
      ],
      correctIndex: 3,
      explanation: "McGoldrick, Gerson e Petry (2008/2020) incluíram o símbolo de 'corte reparado' (cutoff repaired) para honrar movimentos de reconciliação e amadurecimento sem apagar a memória histórica do período em que houve rompimento."
    },
    {
      id: "sis-teoria-genograma-e09",
      difficulty: "facil",
      question: "Além do diagrama gráfico em si, qual recurso complementar McGoldrick e Gerson recomendam construir junto ao genograma para localizar crises e sincronias ao longo dos anos?",
      options: [
        "A cronologia familiar (linha do tempo), listando em sequência eventos nodais, perdas, mudanças e sintomas.",
        "Uma tabela psicométrica de escores fatoriais de personalidade aplicada obrigatoriamente a todos os parentes.",
        "Um contrato jurídico assinado pela família determinando quem terá permissão para ler o diagrama.",
        "Uma lista restrita aos diagnósticos psiquiátricos formais, excluindo eventos sociais ou migrações."
      ],
      correctIndex: 0,
      explanation: "A cronologia familiar (McGoldrick, Gerson & Petry, 2008/2012) ordena temporalmente eventos nodais (nascimentos, mortes, migrações, separações, demissões, início de sintomas), permitindo enxergar correlações temporais que passariam despercebidas em relatos soltos."
    },
    {
      id: "sis-teoria-genograma-e10",
      difficulty: "facil",
      question: "Na simbologia relacional do genograma (McGoldrick, Gerson & Petry, 2008/2020), por que a representação de abuso físico, emocional ou sexual utiliza uma linha com seta direcional?",
      options: [
        "Para indicar que a violência familiar é sempre simétrica e distribuída igualmente entre os dois polos.",
        "Para sinalizar claramente a assimetria e a direção da agressão — de quem pratica para quem sofre.",
        "Para mostrar exclusivamente a ordem cronológica em que os familiares buscaram atendimento médico.",
        "Para substituir o registro de notificações legais obrigatórias em casos de violência infantil."
      ],
      correctIndex: 1,
      explanation: "Na convenção de McGoldrick et al. (2008/2020), linhas de abuso (físico, emocional ou sexual) possuem seta apontando do perpetrador para a vítima, marcando explicitamente a direção da violência e evitando leituras circulares que diluam responsabilidade."
    },
    {
      id: "sis-teoria-genograma-e11",
      difficulty: "facil",
      question: "Por que um genograma clinicamente útil não se limita a desenhar nomes e parentescos biológicos, incorporando também escolaridade, ocupação, migrações e condições de saúde?",
      options: [
        "Para preencher requisitos estatísticos padronizados que dispensam a escuta da queixa emocional.",
        "Para comprovar qual ramo familiar detém superioridade socioeconômica ou intelectual sobre o outro.",
        "Para contextualizar recursos, estressores, papéis sociais e vulnerabilidades que moldam o sistema.",
        "Para classificar rigidamente a família em categorias fixas de sucesso ou fracasso intergeracional."
      ],
      correctIndex: 2,
      explanation: "Para McGoldrick, Gerson e Petry (2008/2012), dados demográficos, funcionais e de saúde (perdas, profissões, migrações, adoecimentos, abuso de álcool) enriquecem o mapa sistêmico, revelando pressões contextuais, perdas acumuladas e recursos protetores."
    },
    {
      id: "sis-teoria-genograma-e12",
      difficulty: "medio",
      question: "Ao mapear um homem que teve três uniões conjugais sucessivas (dois divórcios e um casamento atual com filhos em cada relacionamento), qual diretriz gráfica de McGoldrick e Gerson organiza esse histórico com clareza?",
      options: [
        "Omitir os casamentos anteriores do diagrama para evitar sobrecarga visual e registrar apenas o atual.",
        "Desenhar todas as três parceiras sobrepostas no mesmo círculo, diferenciando-as apenas por cor.",
        "Colocar os filhos das três uniões juntos sob a linha do casamento atual sem indicar os genitores biológicos.",
        "Posicionar as uniões em ordem cronológica da esquerda para a direita, com datas e filhos sob cada ligação."
      ],
      correctIndex: 3,
      explanation: "McGoldrick, Gerson e Petry (2008/2012) estabelecem a organização cronológica da esquerda para a direita em recasamentos múltiplos, sinalizando separações/divórcios com suas datas e conectando cada filho à união correspondente para preservar a clareza das famílias reconstituídas."
    },
    {
      id: "sis-teoria-genograma-e13",
      difficulty: "medio",
      question: "Na sistematização de McGoldrick, Gerson e Petry (2008/2012), a interpretação do genograma apoia-se em categorias articuladas. Qual análise pertence especificamente à categoria de 'estrutura e composição familiar'?",
      options: [
        "Examinar constelação fraterna, configurações domésticas (nuclear, monoparental, recasada) e proporção de gêneros.",
        "Investigar exclusivamente as metas futuras definidas pela família através da pergunta do milagre.",
        "Avaliar apenas o grau de congruência corporal observado em uma escultura familiar feita na sala.",
        "Mensurar o número de prescrições paradoxais necessárias para interromper soluções tentadas."
      ],
      correctIndex: 0,
      explanation: "A primeira categoria interpretativa de McGoldrick e Gerson analisa a estrutura familiar visível no mapa: composição do domicílio, constelação de irmãos (posição, gênero, espaçamento), famílias reconstituídas ou monoparentais e configurações incomuns (como vários filhos do mesmo gênero)."
    },
    {
      id: "sis-teoria-genograma-e14",
      difficulty: "medio",
      question: "Na categoria interpretativa de 'adaptação ao ciclo de vida familiar' no genograma (McGoldrick, Gerson & Petry, 2008/2012), o que desperta atenção clínica especial ao revisar datas e idades?",
      options: [
        "Apenas eventos que ocorram exatamente na média etária estatística da população local.",
        "Transições fora de tempo ('off-time'), como viuvez precoce, casamento muito jovem ou maternidade tardia isolada.",
        "Somente doenças genéticas raras diagnosticadas antes do primeiro ano de vida do paciente índice.",
        "A quantidade de sobrenomes compostos registrados nos documentos civis da terceira geração."
      ],
      correctIndex: 1,
      explanation: "McGoldrick et al. (2008/2012) destacam que eventos 'fora de tempo' no ciclo vital (como perder um genitor na infância, casar-se na adolescência para fugir de casa ou assumir cuidados de idosos muito jovem) exigem reorganizações bruscas e costumam deixar marcas sistêmicas duradouras."
    },
    {
      id: "sis-teoria-genograma-e15",
      difficulty: "medio",
      question: "No genograma de uma família, o terapeuta percebe que o paciente identificado nasceu nove meses após a morte trágica de um tio materno jovem e recebeu exatamente o mesmo nome dele, sendo tratado com superproteção ansiosa. Essa coincidência sinaliza a hipótese de:",
      options: [
        "Um padrão típico de fronteiras rígidas e desligamento afetivo entre a mãe e o filho caçula.",
        "Uma mera casualidade nominal que deve ser desconsiderada para não introduzir interpretações subjetivas.",
        "Uma 'criança de substituição' ligada a luto não elaborado, carregando expectativas e projeções da perda.",
        "Uma escalada simétrica aberta entre o tio falecido e o subsistema conjugal atual."
      ],
      correctIndex: 2,
      explanation: "McGoldrick, Gerson e Petry (2008/2012) alertam para coincidências temporais entre mortes e nascimentos acompanhadas de repetição de nomes: o conceito de 'criança de substituição' (replacement child) ajuda a investigar como um luto inacabado pode moldar superproteção ou missões invisíveis."
    },
    {
      id: "sis-teoria-genograma-e16",
      difficulty: "medio",
      question: "Ao examinar a categoria de 'equilíbrio e desequilíbrio familiar' no genograma (McGoldrick, Gerson & Petry, 2008/2012), qual padrão funcional o clínico procura mapear entre os membros?",
      options: [
        "A equivalência exata de renda salarial entre todas as gerações representadas no papel.",
        "A simetria geométrica entre o número de homens e mulheres desenhados nos dois lados da folha.",
        "A presença exclusiva de diagnósticos idênticos em todos os irmãos da família nuclear.",
        "A distribuição de papéis, recursos e sobrecargas — como quem superfunciona cuidando de todos e quem fica subfuncional."
      ],
      correctIndex: 3,
      explanation: "Na categoria de equilíbrio/desequilíbrio (McGoldrick et al., 2008/2012), o genograma revela como papéis e recursos se distribuem ou se concentram: frequentemente o superfuncionamento exaustivo de um integrante equilibra-se de modo complementar com o subfuncionamento ou sintoma de outro."
    },
    {
      id: "sis-teoria-genograma-e17",
      difficulty: "medio",
      question: "Para evitar que o genograma se transforme em um inventário apenas de traumas, doenças e rupturas, como opera a perspectiva do 'genograma focado em recursos e resiliência' (McGoldrick et al.; Walsh)?",
      options: [
        "Mapeia deliberadamente figuras protetoras, talentos, redes de apoio, superações e valores nutritivos herdados.",
        "Omite propositalmente conflitos, mortes e cortes emocionais para manter o otimismo durante a entrevista.",
        "Restringe o desenho aos familiares que nunca apresentaram dificuldades emocionais ou financeiras.",
        "Substitui todas as linhas relacionais negativas por elogios gerais padronizados ao final da sessão."
      ],
      correctIndex: 0,
      explanation: "Tanto McGoldrick, Gerson e Petry (2008/2020) quanto Froma Walsh enfatizam mapear forças, mentores, vínculos seguros e histórias de resiliência no genograma: reconhecer de onde vêm coragem e cuidado sem negar dores equilibra o olhar clínico e fortalece esperança."
    },
    {
      id: "sis-teoria-genograma-e18",
      difficulty: "medio",
      question: "Durante a confecção do genograma, em vez de apenas pedir datas e nomes, o terapeuta pergunta: 'Quando seu pai perdeu o emprego, quem na família se aproximou mais da sua mãe e quem se afastou?'. Qual função essa condução cumpre?",
      options: [
        "Desviar o foco da entrevista estruturada, comprometendo a padronização gráfica dos símbolos.",
        "Integrar perguntas relacionais ao desenho, transformando a coleta em reflexão sistêmica viva sobre padrões.",
        "Investigar causalidade linear para descobrir qual parente foi culpado pela crise financeira familiar.",
        "Avaliar a memória episódica de longo prazo antes de aplicar testes cognitivos complementares."
      ],
      correctIndex: 1,
      explanation: "Para McGoldrick, Gerson e Petry (2008/2012), o genograma ganha potência terapêutica quando acoplado a perguntas sistêmicas e circulares: indagar quem se aproximou, quem assumiu cuidados e como cada um reagiu revela triângulos, alianças e repertórios de enfrentamento."
    },
    {
      id: "sis-teoria-genograma-e19",
      difficulty: "medio",
      question: "Na 4ª edição de 'Genograms: Assessment and Treatment' (McGoldrick, Gerson & Petry, 2020), qual orientação orienta o registro gráfico de pessoas transgênero e não-binárias no genograma?",
      options: [
        "Registrar obrigatoriamente apenas o sexo designado no nascimento, ignorando a identidade autodeclarada.",
        "Utilizar apenas a inicial do nome sem desenhar qualquer figura geométrica para evitar ambiguidades.",
        "Empregar símbolos inclusivos (como símbolo interno/externo ou formas não-binárias) respeitando a autoidentificação.",
        "Posicionar pessoas LGBTQIA+ à margem do diagrama fora das linhas convencionais de filiação e parceria."
      ],
      correctIndex: 2,
      explanation: "McGoldrick, Gerson e Petry (2020) atualizaram a simbologia com convenções afirmativas (como círculo dentro de quadrado ou quadrado dentro de círculo conforme o gênero vivido quando pertinente, e formas específicas ou losangos para pessoas não-binárias), sempre pactuadas com respeito à autoidentificação do cliente."
    },
    {
      id: "sis-teoria-genograma-e20",
      difficulty: "medio",
      question: "Ao analisar a constelação fraterna no genograma (McGoldrick & Gerson, baseados em Walter Toman e Murray Bowen), que cuidado interpretativo é necessário diante de dois irmãos nascidos com nove anos de diferença?",
      options: [
        "Concluir automaticamente que ambos replicarão a disputa clássica entre irmãos de idades próximas.",
        "Desenhar o irmão mais novo na geração dos netos para refletir o grande intervalo cronológico.",
        "Ignorar o irmão mais velho no diagrama, pois já não pertence ao subsistema fraternal contemporâneo.",
        "Considerar que intervalos acima de seis anos tendem a gerar posições funcionais próximas às de filhos únicos."
      ],
      correctIndex: 3,
      explanation: "McGoldrick, Gerson e Petry (2008/2012) ressaltam que a posição fraterna é funcional, não mecânica: grande espaçamento etário (geralmente mais de seis anos), gênero, mortes ou adoecimentos podem fazer irmãos vivenciarem a infância quase como filhos únicos, modulando suas expectativas relacionais."
    },
    {
      id: "sis-teoria-genograma-e21",
      difficulty: "medio",
      question: "Na Atenção Primária à Saúde e na Estratégia Saúde da Família (ESF/SUS), onde o genograma é amplamente adotado como ferramenta de abordagem familiar, qual é sua principal contribuição para a equipe multiprofissional?",
      options: [
        "Integrar rapidamente estrutura doméstica, cuidadores, riscos hereditários e dinâmicas que afetam a adesão ao cuidado.",
        "Substituir integralmente o prontuário clínico individual e os exames laboratoriais de rotina.",
        "Definir isoladamente quais usuários devem receber prescrição de psicofármacos sem consulta médica.",
        "Estabelecer critérios punitivos para famílias que não seguem o modelo nuclear tradicional."
      ],
      correctIndex: 0,
      explanation: "Nos Cadernos de Atenção Básica do Ministério da Saúde e na medicina/psicologia de família (McGoldrick et al., 2012), o genograma — frequentemente combinado ao ecomapa — oferece síntese visual rápida de cuidadores, doenças crônicas, vulnerabilidades e redes de apoio no cuidado longitudinal."
    },
    {
      id: "sis-teoria-genograma-e22",
      difficulty: "medio",
      question: "Na entrevista inicial para elaboração do genograma, por que McGoldrick, Gerson e Petry (2008/2012) recomendam geralmente começar pela queixa atual e pela família nuclear imediata antes de recuar aos avós?",
      options: [
        "Porque informações sobre a geração dos avós raramente influenciam os conflitos vividos no presente.",
        "Porque conectar o desenho ao motivo que trouxe a família garante sentido clínico, vínculo e engajamento.",
        "Porque o Código de Ética proíbe perguntar sobre parentes falecidos durante as primeiras sessões.",
        "Porque começar pelos avós impede tecnicamente o uso correto das linhas relacionais de proximidade."
      ],
      correctIndex: 1,
      explanation: "McGoldrick et al. (2008/2012) orientam 'começar onde o cliente está': ancorar o genograma na queixa presente e no núcleo doméstico imediato evita a impressão de interrogatório burocrático e permite expandir gradualmente para pais e avós à medida que conexões fazem sentido."
    },
    {
      id: "sis-teoria-genograma-e23",
      difficulty: "dificil",
      question: "Proposto por Kenneth Hardy e Tracey Laszloffy (1995) e incorporado à literatura do genograma por McGoldrick et al. (2008/2020), qual é o propósito central do 'Genograma Cultural'?",
      options: [
        "Substituir os símbolos de parentesco por mapas geográficos sem analisar relações afetivas internas.",
        "Classificar grupos étnicos em perfis psicológicos fixos para prever comportamentos familiares padronizados.",
        "Explorar como etnia, raça, classe, migração, religião e traumas históricos geram princípios organizadores e sensibilidade cultural.",
        "Restringir o atendimento clínico a terapeutas que pertençam exatamente à mesma origem cultural da família."
      ],
      correctIndex: 2,
      explanation: "O Genograma Cultural (Hardy & Laszloffy, 1995; McGoldrick et al., 2020) investiga 'princípios organizadores' e questões de orgulho/vergonha ligados a raça, migração, classe, gênero e opressões históricas, promovendo competência e humildade cultural no terapeuta e na família."
    },
    {
      id: "sis-teoria-genograma-e24",
      difficulty: "dificil",
      question: "Ao cruzar o genograma com a cronologia familiar, o clínico observa que, nos dezoito meses seguintes à morte da matriarca que centralizava a família, ocorreram um divórcio, dois adoecimentos graves e a saída brusca de um neto de casa. Como Bowen e McGoldrick nomeiam esse fenômeno?",
      options: [
        "Morfogênese normativa esperada, demonstrando que o sistema já elaborou integralmente a perda.",
        "Desconfirmação comunicacional simultânea produzida pela ambiguidade entre código digital e analógico.",
        "Profecia autorrealizadora causada pela pontuação linear de conflitos antigos no subsistema fraternal.",
        "Onda de choque emocional (emotional shock wave), cadeia de sintomas desencadeada após perda nodal."
      ],
      correctIndex: 3,
      explanation: "Murray Bowen (1978) e McGoldrick, Gerson & Petry (2008/2012) descreveram a 'onda de choque emocional': uma rede de repercussões físicas, emocionais ou relacionais em vários membros após a morte ou perda de uma figura-chave, muitas vezes sem que a família perceba a conexão com o luto."
    },
    {
      id: "sis-teoria-genograma-e25",
      difficulty: "dificil",
      question: "Na formação e supervisão clínica sistêmica (Bowen; McGoldrick; Hardy & Laszloffy), qual é a finalidade técnica de o próprio psicólogo elaborar e analisar seu genograma pessoal?",
      options: [
        "Reconhecer pontos cegos, temas gatilho, lealdades e vieses culturais que podem interferir no atendimento.",
        "Garantir a eliminação definitiva de qualquer reação emocional do terapeuta diante das famílias atendidas.",
        "Demonstrar aos clientes durante as sessões que o terapeuta atingiu grau pleno de diferenciação.",
        "Cumprir uma exigência legal obrigatória para poder utilizar genogramas em prontuários clínicos."
      ],
      correctIndex: 0,
      explanation: "Trabalhar o próprio genograma (McGoldrick et al., 2008; Bowen, 1978) é um pilar da formação sistêmica: conhecer próprios triângulos, perdas silenciadas e crenças culturais ajuda o clínico a evitar triangulações inconscientes ou alianças enviesadas com as famílias que atende."
    },
    {
      id: "sis-teoria-genograma-e26",
      difficulty: "dificil",
      question: "Por que McGoldrick, Gerson e Petry (2008/2020) definem o genograma como um 'documento vivo e evolutivo' que merece ser revisitado em etapas posteriores da psicoterapia?",
      options: [
        "Porque as regras de simbologia gráfica mudam a cada trimestre, exigindo refazer o diagrama do zero.",
        "Porque novas memórias, mudanças de vínculo e maior segurança relacional revelam dados e sentidos antes ocultos.",
        "Porque o paciente frequentemente fornece datas falsas na primeira entrevista para testar o terapeuta.",
        "Porque o genograma só adquire validade clínica quando alcança no mínimo cinco gerações completas."
      ],
      correctIndex: 1,
      explanation: "À medida que o vínculo terapêutico se aprofunda e a família conquista novos recursos, segredos antes indizíveis podem emergir, cortes emocionais podem ser reparados e o próprio olhar sobre antepassados muda — razão pela qual revisitar o genograma espelha e consolida a transformação clínica."
    },
    {
      id: "sis-teoria-genograma-e27",
      difficulty: "dificil",
      question: "Em um genograma de três gerações, nota-se que em cada núcleo conjugal um cônjuge assume controle total das finanças e decisões enquanto o outro desenvolve depressão incapacitante ou alcoolismo. Qual leitura sistêmica (Bowen; McGoldrick) sintetiza essa repetição?",
      options: [
        "Uma sequência aleatória de transtornos individuais sem conexão com a organização relacional dos casais.",
        "Uma demonstração de diferenciação elevada do cônjuge que assume sozinho todas as responsabilidades.",
        "Um padrão transgeracional de complementaridade rígida entre superfuncionamento e subfuncionamento sob estresse.",
        "Uma evidência de que fronteiras rígidas impedem qualquer influência emocional entre os cônjuges."
      ],
      correctIndex: 2,
      explanation: "Bowen (1978) e McGoldrick et al. (2008/2012) descrevem a reciprocidade superfuncionamento–subfuncionamento como um dos padrões mais comuns no genograma: ambos os polos refletem reatividade à ansiedade e se retroalimentam — quanto mais um assume tudo, mais o outro perde competência e vice-versa."
    },
    {
      id: "sis-teoria-genograma-e28",
      difficulty: "dificil",
      question: "Ao revisar os nomes próprios no genograma, o clínico observa que três gerações de homens receberam o nome do patriarca fundador — lembrado como 'inabalável' — e que o neto atual entra em pânico diante de qualquer sinal de vulnerabilidade. Que hipótese essa pista apoia?",
      options: [
        "Confirma que nomes próprios determinam biologicamente a expressão sintomática em linhagens masculinas.",
        "Sugere apenas preferência estética sem relevância para mitos, papéis ou expectativas familiares.",
        "Indica necessidade de sugerir imediatamente a alteração registral do nome civil do paciente.",
        "Aponta para mitos e legados familiares transmitidos simbolicamente pelo nome, pressionando a identidade do neto."
      ],
      correctIndex: 3,
      explanation: "McGoldrick, Gerson e Petry (2008/2012) enfatizam observar escolhas de nomes e apelidos no genograma: carregar o nome de um ancestral idealizado, heróico ou marginalizado frequentemente vincula a criança a mitos e expectativas implícitas de lealdade."
    },
    {
      id: "sis-teoria-genograma-e29",
      difficulty: "dificil",
      question: "Na terapia de casal, construir o genograma conjunto dos dois cônjuges lado a lado na mesma folha produz frequentemente qual efeito terapêutico específico?",
      options: [
        "Desloca acusações pessoais ao mostrar como cada parceiro traz scripts, regras de conflito e lealdades distintos de sua origem.",
        "Comprova objetivamente qual das duas famílias de origem é mais disfuncional e culpada pela crise conjugal.",
        "Substitui a necessidade de trabalhar a comunicação atual do casal por um foco exclusivo na infância.",
        "Induz ambos os cônjuges a realizarem corte emocional com suas famílias extensas para proteger a díade."
      ],
      correctIndex: 0,
      explanation: "Desenhar os dois ramos familiares lado a lado (McGoldrick et al., 2008/2012) ajuda o casal a enxergar que diferenças sobre afeto, dinheiro, silêncio ou briga muitas vezes refletem 'culturas familiares' herdadas, e não má intenção do parceiro — reduzindo defesa e abrindo negociação criativa."
    },
    {
      id: "sis-teoria-genograma-e30",
      difficulty: "dificil",
      question: "No mapeamento multigeracional, observa-se que o conflito crônico da avó com o avô recrutou a mãe como confidente; hoje, a mãe repete a dinâmica recrutando o filho adolescente contra o pai. Na leitura de Bowen e McGoldrick, essa cadeia ilustra:",
      options: [
        "Um corte emocional reparado que interrompeu com sucesso a transmissão da ansiedade familiar.",
        "Triângulos entrelaçados (interlocking triangles), nos quais a tensão não resolvida migra de um triângulo para o seguinte.",
        "Uma fronteira externa excessivamente rígida que impede a família de interagir com a comunidade.",
        "Um desvio de conflito protetor exclusivo da primeira infância sem vínculo com a geração anterior."
      ],
      correctIndex: 1,
      explanation: "Bowen (1978) e McGoldrick et al. (2008/2012) chamam de 'triângulos entrelaçados' o encadeamento em que a ansiedade que transborda de um triângulo (avós–mãe) ativa automaticamente outro triângulo na geração seguinte (pais–filho), visibilizado com nitidez no genograma."
    },
    {
      id: "sis-teoria-genograma-e31",
      difficulty: "dificil",
      question: "Qual limite metodológico e epistemológico o psicólogo deve respeitar ao interpretar padrões observados no genograma clínico?",
      options: [
        "As linhas relacionais do genograma fornecem mensuração psicométrica definitiva do grau de psicopatologia.",
        "Padrões repetidos em três gerações comprovam relação causal linear irreversível entre passado e presente.",
        "O genograma gera hipóteses sistêmicas provisórias a validar no diálogo, não substituindo avaliação clínica integral.",
        "O genograma deve ser interpretado de forma estritamente padronizada sem considerar significados locais da família."
      ],
      correctIndex: 2,
      explanation: "McGoldrick, Gerson e Petry (2008/2020) reiteram que o genograma é um mapa de hipóteses — não um teste diagnóstico fechado nem profecia determinista. Suas leituras devem ser checadas colaborativamente com a família e integradas à entrevista clínica e à avaliação de risco."
    },
    {
      id: "sis-teoria-genograma-e32",
      difficulty: "dificil",
      question: "Ao construir o genograma em sessão familiar conjunta, a irmã mais velha pede que se desenhe 'relação muito próxima' com a mãe, enquanto o irmão protesta afirmando que a relação é 'conflituosa e sufocante'. Qual manejo é coerente com a clínica sistêmica contemporânea?",
      options: [
        "Decidir como especialista qual dos dois irmãos está objetivamente correto e desenhar apenas uma linha.",
        "Suspender definitivamente o uso do genograma porque divergências inviabilizam a validade do mapa.",
        "Pedir que a mãe vote para desempatar e impor uma versão oficial única da dinâmica familiar.",
        "Acolher a divergência como dado rico, registrando e explorando as múltiplas percepções relacionais no desenho."
      ],
      correctIndex: 3,
      explanation: "Na perspectiva sistêmica de 2ª ordem e no uso colaborativo do genograma (McGoldrick et al., 2008/2020), visões divergentes entre familiares não são erros a eliminar: revelam como cada integrante ocupa posições distintas no sistema e abrem conversas preciosas sobre pertencimento e diferença."
    }
  ]);

  add("sis-teoria-estrutural-estrategica", [
    {
      id: "sis-teoria-estrutural-estrategica-e01",
      difficulty: "facil",
      question: "Em 'Families and Family Therapy' (1974), como Salvador Minuchin define conceitualmente o termo 'estrutura familiar'?",
      options: [
        "O conjunto invisível de exigências funcionais que organiza os padrões repetitivos de interação entre os membros.",
        "A soma dos perfis temperamentais individuais e dos diagnósticos médicos acumulados pelos moradores da casa.",
        "A disposição arquitetônica dos cômodos da residência combinada à renda mensal do casal parental.",
        "O histórico de eventos traumáticos ocorridos há três gerações e preservados em segredo pelos avós."
      ],
      correctIndex: 0,
      explanation: "Minuchin (1974) definiu a estrutura familiar como o conjunto invisível de exigências funcionais que organiza as transações cotidianas (como, quando e com quem cada membro se relaciona), operando por meio de regras implícitas e subsistemas."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e02",
      difficulty: "facil",
      question: "Na Terapia Familiar Estrutural de Salvador Minuchin (1974), qual função caracteriza o chamado 'subsistema executivo' da família?",
      options: [
        "Reunir exclusivamente os irmãos mais jovens para mediar conflitos financeiros da família extensa.",
        "Exercer liderança, proteção, organização de limites e decisões de cuidado pelos adultos responsáveis.",
        "Isolar o casal conjugal de qualquer contato afetivo com os filhos para garantir fronteiras rígidas.",
        "Transferir temporariamente a autoridade da casa ao paciente identificado durante crises agudas."
      ],
      correctIndex: 1,
      explanation: "Para Minuchin (1974), toda família necessita de um subsistema executivo com autoridade protetora clara — em geral ocupado pelos pais, mas que em famílias monoparentais ou extensas pode incluir uma avó ou outro cuidador adulto legítimo."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e03",
      difficulty: "facil",
      question: "Na teoria estrutural de Salvador Minuchin (1974), qual é a diferença entre 'fronteiras internas' e 'fronteiras externas' do sistema familiar?",
      options: [
        "Fronteiras internas são sempre difusas em famílias saudáveis; fronteiras externas devem ser sempre rígidas.",
        "Fronteiras internas regulam a renda doméstica; fronteiras externas regulam a herança transgeracional.",
        "Fronteiras internas diferenciam os subsistemas dentro da casa; fronteiras externas regulam trocas com o meio social.",
        "Fronteiras internas aplicam-se somente ao casal; fronteiras externas aplicam-se exclusivamente aos avós."
      ],
      correctIndex: 2,
      explanation: "Minuchin (1974) distinguiu fronteiras internas (que separam e articulam subsistemas conjugal, parental e fraternal) de fronteiras externas (que regulam o intercâmbio da família com escola, trabalho, pares e serviços comunitários sem isolamento nem invasão)."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e04",
      difficulty: "facil",
      question: "No vocabulário técnico de Salvador Minuchin (1974), o que designa o conceito de 'alinhamento' (alignment) dentro da estrutura familiar?",
      options: [
        "O consenso absoluto entre todos os membros sobre valores políticos e religiosos da cultura local.",
        "A sincronização corporal adotada pelo terapeuta ao imitar o tom de voz dos pais durante o joining.",
        "A ordenação cronológica dos filhos do mais velho ao mais novo no mapeamento de três gerações.",
        "A junção ou oposição de um membro em relação a outro durante a execução de uma operação familiar."
      ],
      correctIndex: 3,
      explanation: "Para Minuchin (1974), alinhamento refere-se ao modo como os integrantes se unem ou se opõem ao realizar tarefas familiares, abrangendo tanto alianças saudáveis e flexíveis quanto coalizões rígidas contra terceiros."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e05",
      difficulty: "facil",
      question: "Ao receber uma família na primeira sessão, o terapeuta estrutural respeita o hábito de o pai falar primeiro e valida a preocupação da mãe antes de propor qualquer mudança. Qual operação de acomodação/joining de Minuchin (1974) é essa?",
      options: [
        "Manutenção (maintenance), apoiando deliberadamente a estrutura existente para conquistar acesso ao sistema.",
        "Desequilibração (unbalancing), rompendo imediatamente a hierarquia vigente logo nos minutos iniciais.",
        "Intensidade espacial, rearranjando as cadeiras para provocar desconforto produtivo na díade parental.",
        "Desvio de conflito protetor, concentrando toda a conversa na fragilidade emocional do filho mais novo."
      ],
      correctIndex: 0,
      explanation: "Em Minuchin (1974), a manutenção é uma das operações centrais de acomodação (junto ao rastreamento e à mimese): o clínico respeita e apoia provisoriamente as regras e posições de poder vigentes para construir confiança antes de reestruturar."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e06",
      difficulty: "facil",
      question: "Na notação clássica do mapa estrutural de Salvador Minuchin (1974), quais linhas gráficas representam respectivamente fronteira clara, fronteira difusa (emaranhada) e fronteira rígida (desligada)?",
      options: [
        "Linha em zigue-zague para clara, barra dupla para difusa e três linhas paralelas para rígida.",
        "Linha tracejada para clara, linha pontilhada para difusa e linha contínua grossa para rígida.",
        "Linha contínua grossa para clara, linha em arco para difusa e linha tracejada para rígida.",
        "Linha pontilhada para clara, linha contínua dupla para difusa e seta direcional para rígida."
      ],
      correctIndex: 1,
      explanation: "Minuchin (1974) criou símbolos intuitivos para o mapa estrutural: linha tracejada (- - -) representa fronteira clara e permeável; linha pontilhada (. . .) indica fronteira difusa/emaranhada; e linha contínua grossa (___) indica fronteira rígida/desligada."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e07",
      difficulty: "facil",
      question: "Um casal com mágoas conjugais não ditas evita brigar entre si, mas une-se diariamente para criticar, vigiar e punir o filho de 12 anos, rotulado como 'o problema da casa'. Na tipologia de tríades rígidas de Minuchin (1974), trata-se de:",
      options: [
        "Desvio de conflito protetor, no qual os pais se unem tratando o filho como frágil e doente.",
        "Aliança fraternal funcional, protegendo os irmãos menores das exigências excessivas da escola.",
        "Desvio de conflito de ataque (detouring-attacking), unindo o casal em oposição ao filho bode expiatório.",
        "Desligamento homogêneo, em que os pais permanecem indiferentes ao comportamento escolar do filho."
      ],
      correctIndex: 2,
      explanation: "Minuchin (1974) descreveu duas modalidades de desvio de conflito (detouring): na modalidade protetora o filho é visto como frágil/doente; na modalidade de ataque (detouring-attacking), o casal mantém harmonia aparente unindo-se contra o filho rotulado como mau ou rebelde."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e08",
      difficulty: "medio",
      question: "Em 'Técnicas de Terapia Familiar' (1981), Minuchin e Fishman descrevem três posições de proximidade que o terapeuta alterna durante o 'joining'. Como se diferenciam a posição próxima, a intermediária e a distante?",
      options: [
        "Referem-se exclusivamente à distância física em metros entre a cadeira do terapeuta e a dos pais.",
        "Correspondem às três gerações da família entrevistadas em sessões separadas ao longo do mês.",
        "Classificam as famílias em emaranhadas (próxima), equilibradas (intermediária) e desligadas (distante).",
        "Próxima confirma afetivamente; intermediária escuta e rastreia com neutralidade ativa; distante dirige contextos como especialista."
      ],
      correctIndex: 3,
      explanation: "Minuchin e Fishman (1981) mostraram que o joining é dinâmico: na posição próxima o clínico acolhe e valida emoções; na intermediária acompanha relatos incentivando o diálogo; na distante atua como 'diretor' que organiza cenários e apoia mudanças estruturais."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e09",
      difficulty: "medio",
      question: "Segundo Minuchin e Fishman (1981), quais são os três movimentos sequenciais que compõem uma aplicação completa da técnica de 'encenação' (enactment) na sessão estrutural?",
      options: [
        "Observar transações espontâneas, provocar a cena disfuncional ao vivo e guiar interações alternativas na sala.",
        "Desenhar o genograma de três gerações, aplicar perguntas circulares e entregar uma carta terapêutica.",
        "Realizar entrevista individual com o pai, prescrever o sintoma para casa e revisar a nota em escala.",
        "Manter silêncio observacional durante toda a hora, redigir hipótese atrás do espelho e encerrar sem diretivas."
      ],
      correctIndex: 0,
      explanation: "Em Minuchin & Fishman (1981), a encenação passa por três estágios: (1) observar interações espontâneas, (2) criar um cenário para que a família encene o padrão problemático diante do terapeuta e (3) intervir no aqui-e-agora para que experimentem uma transação alternativa funcional."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e10",
      difficulty: "medio",
      question: "Ao classificar as 'tríades rígidas' envolvendo pais e filhos, Salvador Minuchin (1974) diferencia 'triangulação' propriamente dita de 'coalizão estável'. Qual diferença distingue esses dois arranjos?",
      options: [
        "Na triangulação os pais concordam plenamente; na coalizão estável a criança afasta-se de ambos os genitores.",
        "Na triangulação cada genitor exige lealdade do filho contra o outro; na coalizão estável um genitor une-se fixamente ao filho contra o outro.",
        "A triangulação ocorre apenas no subsistema fraternal; a coalizão estável envolve apenas avós e tios.",
        "Na triangulação há fronteiras rígidas entre todos; na coalizão estável todas as fronteiras são claras."
      ],
      correctIndex: 1,
      explanation: "Minuchin (1974) diferenciou quatro padrões rígidos: na triangulação, ambos os pais puxam a criança simultaneamente para o seu lado (paralisando-a em conflito de lealdade); na coalizão estável, um dos pais forma aliança rígida e duradoura com o filho contra o cônjuge excluído."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e11",
      difficulty: "medio",
      question: "Na sala de atendimento, a mãe senta-se colada ao filho de 10 anos respondendo por ele, enquanto o pai permanece numa cadeira afastada olhando o celular. O terapeuta pede ao pai que troque de lugar com ele, sente-se ao lado do filho e combine juntos as regras do videogame enquanto a mãe apenas observa. Qual recurso estrutural é empregado?",
      options: [
        "Escultura familiar experiencial de Virginia Satir, simbolizando emoções ocultas por metáforas corporais.",
        "Conotação positiva da Escola de Milão, validando o afastamento paterno como gesto de respeito.",
        "Demarcação espacial de fronteiras (boundary making), usando o arranjo físico para reorganizar proximidade e subsistemas.",
        "Terapia da ordália, associando o uso do celular a uma atividade trabalhosa para extinguir o hábito."
      ],
      correctIndex: 2,
      explanation: "Minuchin e Fishman (1981) utilizavam a proximidade espacial e a troca de assentos como intervenções concretas de demarcação de fronteiras: reposicionar corpos na sala altera o canal comunicacional, reduz o emaranhamento mãe-filho e ativa a competência paterna ao vivo."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e12",
      difficulty: "medio",
      question: "Em sessão, uma mãe queixa-se de que o filho de 16 anos é 'completamente irresponsável', enquanto o terapeuta mostra ao vivo que, cada vez que o jovem hesita por três segundos, a mãe toma a tarefa de suas mãos e a conclui por ele. Em Minuchin e Fishman (1981), essa manobra que desafia a causalidade linear chama-se:",
      options: [
        "Manutenção por mimese, confirmando a descrição unilateral da mãe para evitar reatividade defensiva.",
        "Prescrição do sintoma, ordenando que o adolescente erre mais vezes durante a semana seguinte.",
        "Desligamento estrutural, instruindo a mãe a não conversar com o filho até o próximo encontro.",
        "Complementaridade, evidenciando que o sintoma e a resposta familiar fazem parte de uma mesma dança recíproca."
      ],
      correctIndex: 3,
      explanation: "A técnica da complementaridade (Minuchin & Fishman, 1981) desafia a pontuação linear ('ele é irresponsável') demonstrando como ações aparentemente individuais são faces da mesma moeda relacional (a superproteção materna e a passividade do filho sustentam-se mutuamente)."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e13",
      difficulty: "medio",
      question: "Em 'Families and Family Therapy' (1974), Salvador Minuchin discutiu o arranjo do 'filho parental' (parental child). Segundo sua análise clínica, quando a delegação de tarefas a um irmão mais velho permanece funcional em vez de tornar-se disfuncional?",
      options: [
        "Quando a delegação é clara, proporcional à idade e os pais mantêm a liderança executiva final e o cuidado.",
        "Quando os pais abdicam integralmente da autoridade para que o primogênito desenvolva maturidade precoce.",
        "Quando o filho mais velho assume o papel de confidente conjugal para aliviar a solidão de um dos genitores.",
        "Nunca, pois qualquer participação de irmãos mais velhos no cuidado doméstico configura parentificação grave."
      ],
      correctIndex: 0,
      explanation: "Minuchin (1974) evitou patologizar culturas ou famílias numerosas/monoparentais: delegar cuidados proporcionais a um irmão mais velho pode ser adaptativo e fortalecer competência, desde que os pais continuem sustentando a autoridade executiva e não sobrecarreguem a criança além de sua etapa evolutiva."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e14",
      difficulty: "medio",
      question: "A Terapia Familiar Estrutural nasceu nos anos 1960 a partir do trabalho de Salvador Minuchin e colegas na Wiltwyck School ('Families of the Slums', 1967), atendendo famílias em vulnerabilidade social severa. Como esse contexto moldou a metodologia estrutural?",
      options: [
        "Levou à adoção de interpretações verbais longas e sessões individuais livres de diretivas concretas.",
        "Fomentou intervenções ativas, visíveis, concretas no aqui-e-agora e atentas ao contexto socioinstitucional.",
        "Consolidou o uso exclusivo de cartas narrativas escritas e equipes ocultas atrás do espelho unidirecional.",
        "Restringiu o modelo a famílias de classe média com alta escolaridade e queixas exclusivamente conjugais."
      ],
      correctIndex: 1,
      explanation: "Ao trabalhar com famílias empobrecidas e desorganizadas na Wiltwyck School (Minuchin et al., 1967) e depois na Philadelphia Child Guidance Clinic, Minuchin desenvolveu um método pragmático, ativo e experiencial (encenações, espaço físico, fortalecimento parental) que superou a dependência exclusiva do insight verbal."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e15",
      difficulty: "dificil",
      question: "Em 'Psychosomatic Families' (1978), Salvador Minuchin, Bernice Rosman e Lester Baker estudaram famílias com filhos portadores de anorexia nervosa, asma severa e diabetes lábil. Quais quatro características transacionais definem o modelo estrutural clássico dessas famílias?",
      options: [
        "Desligamento extremo, negligência afetiva, escalada simétrica aberta e fronteiras externas hiperpermeáveis.",
        "Corte emocional, diferenciação elevada, comunicação digital pura e ausência de subsistema parental.",
        "Emaranhamento, superproteção, rigidez diante de mudanças e ausência de resolução de conflitos.",
        "Coalizão fraternal aberta, parentificação executiva, baixa coesão e conflitos conjugais explícitos."
      ],
      correctIndex: 2,
      explanation: "Minuchin, Rosman e Baker (1978) identificaram quatro traços transacionais recorrentes nas famílias psicossomáticas — emaranhamento, superproteção, rigidez e evitação/falta de resolução de conflitos — somados ao envolvimento do filho sintomático na evitação das tensões parentais."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e16",
      difficulty: "dificil",
      question: "Em 'Técnicas de Terapia Familiar' (1981), Minuchin e Fishman agrupam as intervenções estruturais em três grandes eixos de desafio clínico. Qual correspondência associa corretamente cada eixo às suas técnicas típicas?",
      options: [
        "Desafiar o sintoma (desequilibração); desafiar a estrutura (enquadramento); desafiar a realidade (encenação).",
        "Desafiar o sintoma (busca de competências); desafiar a estrutura (rastreamento); desafiar a realidade (mimese).",
        "Desafiar o sintoma (genograma); desafiar a estrutura (conotação positiva); desafiar a realidade (ordália).",
        "Desafiar o sintoma (encenação, foco e intensidade); desafiar a estrutura (fronteiras, desequilíbrio e complementaridade); desafiar a realidade (constructos e competências)."
      ],
      correctIndex: 3,
      explanation: "Minuchin e Fishman (1981) organizaram a caixa de ferramentas estrutural em três grupos: desafiar o sintoma (encenação, foco, intensidade), desafiar a estrutura familiar (fixação de fronteiras, desequilíbrio, complementaridade) e desafiar a realidade/visão de mundo familiar (constructos cognitivos, busca de competências e paradoxos)."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e17",
      difficulty: "dificil",
      question: "Na técnica estrutural de 'busca de competências' (Minuchin & Fishman, 1981), ao atender pais convencidos de que o filho de 13 anos é 'incapaz e destrutivo', o terapeuta destaca ativamente o momento em que o garoto cuidou do irmão menor e negociou com calma na sala. Qual é a função estrutural desse movimento?",
      options: [
        "Desafiar a realidade familiar rígida, ampliando a visão de mundo da família para incluir alternativas de interação.",
        "Aplicar um elogio incondicional para encerrar a sessão sem tocar nas fronteiras do subsistema parental.",
        "Externalizar a 'Incapacidade' como entidade cultural opressiva independente das transações domésticas.",
        "Neutralizar o terapeuta perante a família garantindo que nenhum subsistema seja desafiado na sessão."
      ],
      correctIndex: 0,
      explanation: "Para Minuchin e Fishman (1981), famílias presas a sintomas costumam manter uma visão estreita e deficitária de seus membros; apontar competências reais ao vivo desafia a 'realidade familiar' rígida e cria abertura para novos papéis e expectativas."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e18",
      difficulty: "dificil",
      question: "Salvador Minuchin (1974; Minuchin & Fishman, 1981) adverte frequentemente terapeutas em formação sobre o risco de 'indução' (induction) pelo sistema familiar. O que acontece quando o clínico sofre indução?",
      options: [
        "O clínico consegue afiliar-se com sucesso ao estilo afetivo da família para liderar a reestruturação.",
        "O clínico é absorvido pelas regras homeostáticas da família (ex.: agindo como juiz ou mediador), perdendo capacidade de desafiar o sistema.",
        "A família adota espontaneamente o vocabulário técnico estrutural após ouvir explicações teóricas.",
        "O terapeuta induz intencionalmente uma crise conjugal para observar como os filhos se triangulam."
      ],
      correctIndex: 1,
      explanation: "Minuchin (1974) explicou que toda família exerce forte atração homeostática sobre o terapeuta: se o clínico se deixa induzir (por exemplo, acalmando conflitos evitados ou falando no lugar do pai periférico), acaba reforçando a mesma estrutura disfuncional em vez de transformá-la."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e19",
      difficulty: "dificil",
      question: "Segundo Salvador Minuchin (1974), os padrões transacionais que sustentam a estrutura familiar são regulados por dois sistemas complementares de coerção (restrição). Quais são eles?",
      options: [
        "O sistema genético hereditário e o sistema econômico extrafamiliar imposto pelas políticas públicas.",
        "O sistema digital verbal consciente e o sistema analógico inconsciente de expressão emocional.",
        "Um sistema genérico (regras universais de hierarquia e complementaridade) e um sistema idiossincrático (expectativas mútuas negociadas por aquela família).",
        "Um sistema homeostático restrito aos pais e um sistema morfogenético restrito aos filhos adolescentes."
      ],
      correctIndex: 2,
      explanation: "Em 'Families and Family Therapy' (1974), Minuchin distinguiu o sistema genérico — regras universais que governam a organização familiar, como hierarquia de poder entre pais e filhos e complementaridade de funções — do sistema idiossincrático, formado pelas expectativas mútuas implícitas construídas ao longo de anos de convivência."
    },
    {
      id: "sis-teoria-estrutural-estrategica-e20",
      difficulty: "dificil",
      question: "Na visão de saúde familiar de Salvador Minuchin (1974), qual critério fundamental diferencia uma família funcional de uma família disfuncional quando confrontada por crises do ciclo vital ou estressores externos?",
      options: [
        "A família funcional é isenta de conflitos, desentendimentos e ansiedade diante de mudanças externas.",
        "A família funcional mantém fronteiras rígidas que impedem que estressores sociais entrem na casa.",
        "A família funcional preserva intactas as mesmas regras da infância dos filhos em todas as etapas futuras.",
        "A família funcional demonstra flexibilidade para mobilizar padrões transacionais alternativos e reorganizar fronteiras sob estresse."
      ],
      correctIndex: 3,
      explanation: "Minuchin (1974) enfatizou que nenhuma família é livre de estresse ou conflito: o marcador de funcionalidade estrutural é a adaptabilidade — a capacidade de transformar regras e fronteiras diante de novas demandas — enquanto a patologia nasce da rigidez que congela o sistema em respostas obsoletas."
    }
  ]);

  add("sis-teoria-estrategica", [
    {
      id: "sis-teoria-estrategica-e01",
      difficulty: "facil",
      question: "Na obra 'Mudança' (1974), de Watzlawick, Weakland e Fisch (MRI de Palo Alto), qual diferença separa uma 'dificuldade' comum de um 'problema' clínico?",
      options: [
        "A dificuldade é um contratempo cotidiano com saída prática ou convivência; o problema é o impasse mantido por soluções tentadas ineficazes.",
        "A dificuldade decorre exclusivamente de conflitos inconscientes infantis; o problema deriva de fatores biológicos.",
        "A dificuldade ocorre apenas no ambiente escolar; o problema manifesta-se apenas no subsistema conjugal adulto.",
        "A dificuldade exige terapia intergeracional de longo prazo; o problema resolve-se sempre espontaneamente sem ajuda."
      ],
      correctIndex: 0,
      explanation: "Watzlawick, Weakland e Fisch (1974) distinguiram dificuldades (situações desagradáveis comuns da vida) de problemas clínicos: estes surgem e se cronificam quando uma dificuldade é manejada repetitivamente de modo inadequado, aprisionando o sistema em um ciclo vicioso."
    },
    {
      id: "sis-teoria-estrategica-e02",
      difficulty: "facil",
      question: "No modelo clássico da Terapia Breve do Mental Research Institute (Fisch, Weakland & Segal, 1982), qual característica define seu enquadre temporal e foco de intervenção?",
      options: [
        "Atendimento aberto sem limite de encontros voltado à reestruturação global da personalidade individual.",
        "Contrato breve (classicamente até cerca de dez sessões) centrado em interromper o ciclo específico da queixa atual.",
        "Protocolo fixo de três anos destinado a mapear cinco gerações no genograma antes de qualquer diretiva.",
        "Sessão única exclusivamente em grupo com testemunhas externas e envio de certificados narrativos."
      ],
      correctIndex: 1,
      explanation: "O Brief Therapy Center do MRI (Fisch, Weakland & Segal, 1982) estruturou um modelo pragmático de até cerca de dez sessões, focado na queixa concreta apresentada e orientado a produzir uma ruptura estratégica mínima que desencadeie mudança sustentável."
    },
    {
      id: "sis-teoria-estrategica-e03",
      difficulty: "facil",
      question: "Qual é a posição clássica da Terapia Estratégica (Haley, 1976; Watzlawick et al., 1974) acerca da necessidade de 'insight' sobre as origens passadas do sintoma para haver mudança clínica?",
      options: [
        "Sem insight profundo sobre traumas da infância, qualquer melhora comportamental gera necessariamente substituição de sintoma.",
        "O insight racional sobre os cinco axiomas da comunicação é a única técnica autorizada pelo grupo do MRI.",
        "O insight sobre causas passadas não é condição indispensável: alterar a sequência interacional presente já transforma o problema.",
        "O terapeuta deve proibir o cliente de mencionar emoções ou lembranças para preservar o foco puramente orgânico."
      ],
      correctIndex: 2,
      explanation: "Tanto Jay Haley (1976) quanto o grupo do MRI (Watzlawick et al., 1974) romperam com a exigência de insight histórico prévio: compreender por que o problema começou raramente interrompe o que hoje o mantém; mudar a ação no presente costuma gerar novos entendimentos como consequência."
    },
    {
      id: "sis-teoria-estrategica-e04",
      difficulty: "facil",
      question: "Na metodologia clínica do MRI de Palo Alto (Fisch, Weakland & Segal, 1982), o que orienta a fórmula tática conhecida como 'giro de 180 graus'?",
      options: [
        "Trocar o terapeuta no meio do tratamento para surpreender a homeostase do grupo familiar.",
        "Inverter a disposição das cadeiras da sala para testar a adaptação espacial dos cônjuges.",
        "Passar da terapia de família para o acompanhamento psicanalítico individual logo na quinta sessão.",
        "Identificar o impulso básico da solução tentada ineficaz e propor uma ação orientada exatamente na direção oposta."
      ],
      correctIndex: 3,
      explanation: "Para Fisch, Weakland e Segal (1982), depois de identificar o tema comum das soluções tentadas (ex.: 'pressionar mais para o filho falar'), o terapeuta planeja um giro de 180 graus (ex.: 'parar de perguntar e aguardar'), quebrando o circuito de 'mais do mesmo'."
    },
    {
      id: "sis-teoria-estrategica-e05",
      difficulty: "facil",
      question: "No modelo breve do MRI (Fisch, Weakland & Segal, 1982), quem deve ser priorizado como 'cliente' (comprador) nas sessões estratégicas quando nem todos os membros da família querem comparecer?",
      options: [
        "Quem demonstra maior incômodo com o problema e disposição para agir diferente, mesmo não sendo o portador do sintoma.",
        "Exclusivamente o paciente identificado, sendo impossível trabalhar se ele recusar comparecer ao consultório.",
        "Obrigatoriamente todos os integrantes de três gerações simultaneamente na mesma sala de atendimento.",
        "Apenas o membro que paga as consultas, independentemente de seu envolvimento direto no ciclo da queixa."
      ],
      correctIndex: 0,
      explanation: "Diferentemente de escolas que exigem a família inteira, o MRI (Fisch, Weakland & Segal, 1982) trabalha com quem é 'cliente' (motivado a mudar), pois alterar a solução tentada de um único ator-chave já modifica todo o ciclo interacional mantenedor do sintoma."
    },
    {
      id: "sis-teoria-estrategica-e06",
      difficulty: "facil",
      question: "Por que o terapeuta do MRI de Palo Alto (Fisch, Weakland & Segal, 1982) adota deliberadamente uma postura clínica chamada 'one-down' (posição modesta/inferior)?",
      options: [
        "Para demonstrar insegurança técnica e transferir ao cliente a responsabilidade de formular diretivas.",
        "Para evitar disputas de poder simétricas, reduzir resistência e preservar margem de manobra estratégica.",
        "Para replicar a postura de neutralidade fria atrás do espelho sem oferecer qualquer sugestão prática.",
        "Para confirmar ao paciente que o problema é insolúvel e induzir aceitação resignada imediata."
      ],
      correctIndex: 1,
      explanation: "Em 'Táticas da Mudança' (Fisch, Weakland & Segal, 1982), a postura 'one-down' (reconhecer limites, perguntar com humildade, evitar postura professoral) desarma lutas de poder e torna o cliente muito mais receptivo a experimentar diretivas e reenquadramentos."
    },
    {
      id: "sis-teoria-estrategica-e07",
      difficulty: "facil",
      question: "Ao negociar objetivos no modelo breve do MRI (Fisch, Weakland & Segal, 1982), qual é a vantagem clínica de estabelecer uma 'meta mínima' concreta em vez de um ideal amplo e abstrato?",
      options: [
        "Garantir que o paciente permaneça satisfeito com resultados medíocres sem esperar evoluções futuras.",
        "Evitar que o terapeuta precise compreender qual solução tentada está mantendo a queixa atual.",
        "Traduzir o desejo vago em um primeiro passo observável cujo êxito gera efeito bola de neve no sistema.",
        "Substituir a avaliação das interações familiares pela aplicação de testes padronizados de humor."
      ],
      correctIndex: 2,
      explanation: "Fisch, Weakland e Segal (1982) enfatizam definir metas mínimas e comportamentais ('qual seria o menor sinal concreto de que as coisas começaram a melhorar?'): pequenas vitórias rompem a paralisia, geram esperança e desencadeiam mudanças mais amplas por retroalimentação positiva."
    },
    {
      id: "sis-teoria-estrategica-e08",
      difficulty: "facil",
      question: "Em 'Terapia para Resolver Problemas' (1976), Jay Haley estruturou a primeira entrevista familiar em quatro etapas sequenciais clássicas. Qual opção apresenta corretamente essa sequência?",
      options: [
        "Pré-sessão em equipe, perguntas circulares, pausa atrás do espelho e leitura de conotação positiva.",
        "Construção do genograma, análise da posição fraterna, identificação de cortes e coaching individual.",
        "Externalização do problema, busca de acontecimentos extraordinários, re-autoria e documento escrito.",
        "Fase social, fase do problema, fase de interação familiar e definição das mudanças desejadas (metas)."
      ],
      correctIndex: 3,
      explanation: "Jay Haley (1976) organizou a entrevista inicial em quatro fases: (1) fase social (acolhimento de todos), (2) fase do problema (escuta da queixa sob a ótica de cada membro), (3) fase de interação (fazer a família dialogar entre si) e (4) definição de metas concretas (antes da diretiva)."
    },
    {
      id: "sis-teoria-estrategica-e09",
      difficulty: "facil",
      question: "Na primeira etapa da entrevista estratégica de Jay Haley (1976) — a 'fase social' —, qual atitude clínica é recomendada logo nos primeiros minutos com a família?",
      options: [
        "Cumprimentar todos os presentes (inclusive crianças), acolher o grupo e observar discretamente o clima e as alianças.",
        "Perguntar imediatamente ao paciente identificado quais sintomas ele apresentou durante a semana.",
        "Confrontar diretamente os pais sobre possíveis coalizões transgeracionais antes de ouvirem a queixa.",
        "Apresentar um resumo teórico detalhado sobre a Teoria dos Tipos Lógicos e a mudança de 2ª ordem."
      ],
      correctIndex: 0,
      explanation: "Para Haley (1976), a fase social funciona como receber visitas em casa: cumprimentar cada membro (sem ignorar crianças) deixa a família à vontade, demonstra liderança respeitosa e permite observar espontaneamente quem senta perto de quem e como se organizam."
    },
    {
      id: "sis-teoria-estrategica-e10",
      difficulty: "facil",
      question: "Para Jay Haley ('Terapia para Resolver Problemas', 1976), por que o uso planejado de 'diretivas' ocupa lugar central no processo terapêutico estratégico?",
      options: [
        "Porque diretivas servem apenas para testar a obediência moral dos filhos perante o terapeuta.",
        "Porque provocam novas experiências comportamentais e revelam, pelo modo como a família reage, a dinâmica do sistema.",
        "Porque eliminam completamente a necessidade de observar interações ou construir vínculo com os pais.",
        "Porque impedem que o casal discuta questões financeiras ou afetivas fora do horário da sessão."
      ],
      correctIndex: 1,
      explanation: "Haley (1976) ressaltou três funções das diretivas: (1) fazer as pessoas agirem diferente para viverem novas experiências, (2) intensificar a relação terapêutica ao estender a presença do clínico para casa e (3) coletar informações diagnósticas valiosas conforme a família cumpre, adapta ou resiste à tarefa."
    },
    {
      id: "sis-teoria-estrategica-e11",
      difficulty: "facil",
      question: "Em sua influente obra 'Saindo de Casa' ('Leaving Home', 1980), qual transição crítica do ciclo de vida familiar Jay Haley investigou sob a ótica da Terapia Estratégica?",
      options: [
        "A adaptação do casal recém-casado durante o primeiro trimestre após o nascimento do primogênito.",
        "O manejo do luto conjugal na terceira idade após a perda de um dos cônjuges de longa data.",
        "Crises severas de jovens adultos (como uso de drogas, psicose ou fracasso) que paralisam sua emancipação.",
        "Dificuldades de alfabetização na entrada da criança no ensino fundamental com foco psicopedagógico."
      ],
      correctIndex: 2,
      explanation: "Em 'Leaving Home' (1980), Haley analisou como sintomas graves no início da vida adulta frequentemente irrompem na transição de saída de casa, mantendo o jovem dependente e estabilizando o casamento parental ao adiar o 'ninho vazio'."
    },
    {
      id: "sis-teoria-estrategica-e12",
      difficulty: "medio",
      question: "Um estudante com medo de falar em público recusa todas as apresentações até 'sentir-se completamente calmo e seguro', mas cada recusa aumenta ainda mais sua apreensão diante do próximo seminário. Entre as soluções tentadas clássicas do MRI (Fisch, Weakland & Segal, 1982), qual padrão opera aqui?",
      options: [
        "Confirmar suspeitas do acusador por meio de autodefesa excessiva em discussões recorrentes.",
        "Exigir submissão espontânea de terceiros por meio de ordens contraditórias e ameaças afetivas.",
        "Buscar acordo conjugal escalando críticas simétricas diante de divergências domésticas.",
        "Tentar dominar um evento temido adiando-o ou evitando-o, o que preserva o medo intacto e alimenta a evitação."
      ],
      correctIndex: 3,
      explanation: "Fisch, Weakland e Segal (1982) classificaram cinco grandes famílias de soluções tentadas; tentar vencer o medo evitando ou adiando o enfrentamento impede experiências corretivas e amplia a ansiedade antecipatória — revertido estrategicamente por exposição graduada ou tarefas de controle."
    },
    {
      id: "sis-teoria-estrategica-e13",
      difficulty: "medio",
      question: "Pais indignados dizem ao filho de 15 anos: 'Não queremos mandar em você, queremos que você estude e arrume o quarto por iniciativa própria — e enquanto não fizer isso por vontade própria, ficará sem celular!'. Na tipologia do MRI (Fisch et al., 1982), essa solução tentada ilustra:",
      options: [
        "Tentar obter obediência ou espontaneidade por decreto, criando paradoxo que intensifica a resistência do jovem.",
        "Restringir a mudança de forma estratégica para estimular a autonomia responsável do adolescente.",
        "Aplicar a técnica do faz-de-conta de Cloe Madanes para transformar o conflito em jogo cooperativo.",
        "Adotar a postura 'one-down' recomendada pelo MRI para dissolver disputas hierárquicas familiares."
      ],
      correctIndex: 0,
      explanation: "Exigir 'submissão benevolente espontânea' ('faça porque quer, não porque mandei') é uma das soluções tentadas típicas catalogadas por Fisch, Weakland e Segal (1982): o pedido paradoxal gera rebeldia crônica, sendo revertido quando os pais assumem pedidos diretos e claros sem exigir 'vontade interior'."
    },
    {
      id: "sis-teoria-estrategica-e14",
      difficulty: "medio",
      question: "Desconfiado de traição, um cônjuge interroga a parceira sobre cada minuto do dia; ela tenta provar fidelidade mostrando faturas, senhas e justificativas detalhadas, mas quanto mais ela se defende, mais ele suspeita que algo está sendo ocultado. No catálogo do MRI (Fisch et al., 1982), trata-se de:",
      options: [
        "Tentativa de forçar espontaneidade fisiológica durante a intimidade do casal.",
        "Confirmar as suspeitas do acusador por meio da própria defesa, alimentando circularmente a desconfiança.",
        "Desvio de conflito protetor envolvendo terceiros da família extensa na crise conjugal.",
        "Sabotagem benevolente aplicada de modo involuntário para encerrar discussões noturnas."
      ],
      correctIndex: 1,
      explanation: "Fisch, Weakland e Segal (1982) identificaram o padrão 'confirmar suspeitas pela defesa': em ciclos de ciúme ou acusação, justificar-se incessantemente reforça a premissa de que há algo a provar e cria novos detalhes a contestar; interromper a defesa compulsiva quebra o ciclo."
    },
    {
      id: "sis-teoria-estrategica-e15",
      difficulty: "medio",
      question: "Em 'Táticas da Mudança' (1982), Fisch, Weakland e Segal destacam a importância de avaliar cuidadosamente a 'posição do cliente' (client position) antes de apresentar uma diretiva. Qual é a utilidade prática desse conceito?",
      options: [
        "Classificar o cliente em nível alto ou baixo de diferenciação do self antes de iniciar as tarefas.",
        "Verificar se o cliente sentou-se mais próximo do pai ou da mãe durante a fase social da entrevista.",
        "Embalar e 'vender' a intervenção dentro dos valores, linguagem e crenças do próprio cliente, evitando confronto.",
        "Convencer o cliente a abandonar sua visão de mundo e adotar a terminologia cibernética do terapeuta."
      ],
      correctIndex: 2,
      explanation: "Inspirado no princípio ericksoniano de utilização, o MRI (Fisch, Weakland & Segal, 1982) mapeia a posição do cliente (ex.: se valoriza disciplina, sacrifício, proteção ou autonomia) para enquadrar a tarefa em termos que lhe pareçam coerentes e atraentes."
    },
    {
      id: "sis-teoria-estrategica-e16",
      difficulty: "medio",
      question: "Pais exaustos travam batalhas diárias sem sucesso com o filho de 16 anos que exige privilégios e desrespeita todos os combinados. O terapeuta do MRI orienta os pais a pararem de brigar, declararem-se 'sem forças para controlá-lo' e, 'por cansaço', passarem a esquecer de lavar suas roupas preferidas ou atrasar caronas. Essa manobra clássica é chamada de:",
      options: [
        "Terapia da ordália punitiva, impondo tarefas físicas exaustivas após cada desobediência.",
        "Encenação estrutural ao vivo para reforçar a fronteira rígida do subsistema executivo.",
        "Prescrição invariável de Milão, criando um segredo conjugal para excluir o adolescente.",
        "Sabotagem benevolente (benevolent sabotage), desarmando a disputa direta via postura one-down e consequências indiretas."
      ],
      correctIndex: 3,
      explanation: "Na sabotagem benevolente (Fisch, Weakland & Segal, 1982), os pais abandonam sermões ineficazes e assumem posição 'one-down' ('você venceu, não consigo mais impor regras'), enquanto pequenos 'esquecimentos' naturais removem confortos mantidos pelos adultos sem abrir frente para briga."
    },
    {
      id: "sis-teoria-estrategica-e17",
      difficulty: "medio",
      question: "Após duas semanas de progresso rápido e inesperado em um caso de crises de pânico situacionais, o terapeuta estratégico elogia o avanço, mas adverte calmamente: 'É muito provável que nas próximas semanas ocorra uma pequena recaída, o que faz parte do processo'. Qual efeito clínico busca a técnica de 'prever uma recaída'?",
      options: [
        "Retirar o pânico de um eventual tropeço e criar um enquadre ganha-ganha em que tanto recair quanto não recair fortalece o processo.",
        "Desencorajar o cliente a encerrar a terapia precocemente para prolongar o contrato além de dez sessões.",
        "Induzir sugestivamente o retorno do sintoma para comprovar que a mudança inicial foi apenas de 1ª ordem.",
        "Testar se o cliente consegue aplicar perguntas circulares com a família caso o sintoma retorne."
      ],
      correctIndex: 0,
      explanation: "Prever uma recaída (Watzlawick et al., 1974; Haley, 1976; Fisch et al., 1982) desarma o efeito catastrófico de um deslize e cria um duplo vínculo benéfico: se o sintoma reaparece, está 'dentro do previsto' e sob controle; se não reaparece, o cliente prova sua autonomia e consolida o ganho."
    },
    {
      id: "sis-teoria-estrategica-e18",
      difficulty: "medio",
      question: "Em 'Ordeal Therapy' (1984), Jay Haley especificou requisitos rigorosos para desenhar uma ordália clinicamente eficaz e eticamente responsável. Qual conjunto de critérios atende corretamente às exigências de Haley?",
      options: [
        "Ser secreta, humilhante, aplicada por terceiros sem ciência do cliente e mais leve que o sintoma.",
        "Ser mais trabalhosa que manter o sintoma, porém segura, benéfica à pessoa, exequível e pactuada eticamente.",
        "Consistir exclusivamente em restrições financeiras severas aplicadas aos pais do paciente identificado.",
        "Ser idêntica e padronizada para todos os casos de ansiedade ou insônia independentemente da rotina do cliente."
      ],
      correctIndex: 1,
      explanation: "Haley (1984) estabeleceu que uma boa ordália deve ser mais custosa do que o sintoma (para tornar vantajoso abrir mão dele), mas rigorosamente benéfica ou construtiva (ex.: exercitar-se, estudar, organizar pendências), inofensiva, viável e aceita pelo cliente."
    },
    {
      id: "sis-teoria-estrategica-e19",
      difficulty: "medio",
      question: "Durante a 'fase do problema' na primeira entrevista estratégica, Jay Haley (1976) sugere frequentemente ouvir primeiro o adulto que parece mais periférico ou menos envolvido (em vez de começar pelo paciente identificado ou pelo genitor mais aflito). Qual é a razão estratégica dessa escolha?",
      options: [
        "Punir o membro mais falante por tentar monopolizar a narrativa da família na sessão inicial.",
        "Confirmar antecipadamente que o membro periférico é o verdadeiro causador linear dos sintomas.",
        "Engajar quem tende a se afastar, evitar rotular o paciente identificado de saída e equilibrar a participação.",
        "Seguir um protocolo fixo de entrevista padronizada que proíbe crianças de falarem na primeira meia hora."
      ],
      correctIndex: 2,
      explanation: "Haley (1976) observou que começar pelo membro periférico (muitas vezes um pai distante que veio a contragosto) valoriza sua perspectiva, evita que o foco recaia imediatamente sobre o filho rotulado como 'problema' e traz o familiar afastado para dentro da solução."
    },
    {
      id: "sis-teoria-estrategica-e20",
      difficulty: "medio",
      question: "No protocolo estratégico de Jay Haley ('Saindo de Casa', 1980) para famílias com jovens adultos em crises severas (como uso grave de substâncias ou surtos repetidos), qual movimento hierárquico precede a emancipação do jovem?",
      options: [
        "Promover corte emocional imediato exigindo que os pais expulsem o jovem sem qualquer rede de apoio.",
        "Alinhar-se ao jovem contra os pais para defendê-lo de regras domésticas vistas como autoritárias.",
        "Manter os pais excluídos das sessões para que o jovem resolva sozinho suas crises em terapia individual.",
        "Reunir provisoriamente os pais unidos no comando da rotina de reabilitação, restaurando a hierarquia antes da saída."
      ],
      correctIndex: 3,
      explanation: "Em 'Leaving Home' (1980), Haley mostrou que muitos jovens sintomáticos oscilam entre instituições e casa porque a hierarquia parental está dividida ou paralisada: recolocar os pais cooperando no comando de regras básicas estabiliza o jovem e cria condições reais para sua independência posterior."
    },
    {
      id: "sis-teoria-estrategica-e21",
      difficulty: "medio",
      question: "Na evolução da Terapia Estratégica desenvolvida por Cloe Madanes ('Sex, Love, and Violence', 1990), como ela ampliou o foco clássico de poder e hierarquia ao abordar ofensas graves e violência intrafamiliar?",
      options: [
        "Integrou dimensões de amor, proteção e responsabilização ética (como atos concretos de reparação à vítima).",
        "Propôs substituir a responsabilização do agressor pela prescrição paradoxal de novos episódios leves.",
        "Abandonou totalmente a noção de hierarquia geracional em favor da neutralidade distante sem diretivas.",
        "Defendeu que conflitos violentos devem ser tratados exclusivamente por meio de brincadeiras de faz-de-conta."
      ],
      correctIndex: 0,
      explanation: "Cloe Madanes (1990) expandiu o modelo estratégico para além da dinâmica de poder, articulando quatro motivações humanas (dominar/controlar, ser amado, amar/proteger e arrepender-se/perdoar) e desenvolvendo protocolos transparentes de responsabilização e reparação diante de ofensas graves."
    },
    {
      id: "sis-teoria-estrategica-e22",
      difficulty: "medio",
      question: "Para que um 'reenquadramento' (reframing) proposto segundo Watzlawick, Weakland e Fisch (1974) produza mudança real de 2ª ordem em vez de ser rejeitado pela família, qual condição técnica é indispensável?",
      options: [
        "Negar os fatos dolorosos vividos pela família, substituindo-os por frases otimistas genéricas.",
        "A nova moldura deve ajustar-se perfeitamente aos mesmos fatos observados e ser plausível aos valores da família.",
        "O terapeuta deve impor o novo significado de forma autoritária utilizando jargões acadêmicos complexos.",
        "A família precisa concordar previamente que sua interpretação anterior resultava de distorção cognitiva."
      ],
      correctIndex: 1,
      explanation: "Watzlawick et al. (1974) salientaram que um bom reenquadramento jamais briga com os fatos nem soa artificial: ele encaixa exatamente os mesmos eventos concretos em uma classe de sentido alternativa, verossímil na visão de mundo do cliente, que por si só transforma a resposta emocional."
    },
    {
      id: "sis-teoria-estrategica-e23",
      difficulty: "dificil",
      question: "Em 'Mudança' (1974), Watzlawick, Weakland e Fisch descrevem três mecanismos pelos quais soluções mal aplicadas transformam dificuldades em problemas crônicos: negação, paradoxo e 'síndrome da utopia'. Em que consiste a síndrome da utopia?",
      options: [
        "A recusa absoluta em buscar qualquer meta clínica por pessimismo crônico sobre a natureza humana.",
        "A criação de uma coalizão encoberta entre pais e avós para sabotar a autonomia dos adolescentes.",
        "A busca perfeccionista por uma solução ideal inatingível (ou ausência total de dor), cujo fracasso vira o próprio problema.",
        "A prescrição de tarefas paradoxais excessivamente complexas que confundem a família durante a semana."
      ],
      correctIndex: 2,
      explanation: "Watzlawick, Weakland e Fisch (1974) definiram a síndrome da utopia como o erro de ver solução onde não há problema real ou exigir perfeição absoluta (ex.: 'um bom casamento nunca tem atritos'): perseguir a utopia gera frustração crônica, depressão ou extremismo reformador."
    },
    {
      id: "sis-teoria-estrategica-e24",
      difficulty: "dificil",
      question: "Ainda em 'Mudança' (1974), Watzlawick, Weakland e Fisch analisam a armadilha da 'simplificação terrível' (terrible simplification) como geradora de problemas. Qual situação exemplifica esse erro estratégico?",
      options: [
        "Reduzir o contrato terapêutico para dez sessões focadas em metas mínimas observáveis.",
        "Utilizar linguagem simples e cotidiana para embalar uma diretiva dentro da posição do cliente.",
        "Interromper cobranças repetitivas diante de um episódio de insônia para permitir sono espontâneo.",
        "Negar a existência de um problema real e rotular quem o aponta como louco, pessimista ou mal-intencionado."
      ],
      correctIndex: 3,
      explanation: "Para Watzlawick et al. (1974), a 'simplificação terrível' ocorre quando se age como se um problema legítimo não existisse — e quem o denuncia passa a ser tratado como o problema ('não há crise aqui; você é que é desequilibrado por inventar isso'), agravando drasticamente o impasse."
    },
    {
      id: "sis-teoria-estrategica-e25",
      difficulty: "dificil",
      question: "Para fundamentar matematicamente a distinção entre mudança de 1ª e de 2ª ordem em 'Mudança' (1974), Watzlawick, Weakland e Fisch recorreram à 'Teoria dos Grupos' e à 'Teoria dos Tipos Lógicos'. O que cada uma dessas teorias explica no modelo do MRI?",
      options: [
        "A Teoria dos Grupos explica mudanças internas que mantêm o sistema invariável (1ª ordem); a dos Tipos Lógicos explica o salto de nível que muda as regras (2ª ordem).",
        "A Teoria dos Grupos descreve a dinâmica de terapias comunitárias; a dos Tipos Lógicos classifica diagnósticos psiquiátricos.",
        "A Teoria dos Grupos explica o salto paradoxal de 2ª ordem; a dos Tipos Lógicos explica o ciclo de mais do mesmo.",
        "Ambas demonstram que qualquer mudança dentro de um sistema humano depende exclusivamente de retroalimentação negativa."
      ],
      correctIndex: 0,
      explanation: "Em 'Mudança' (1974), Watzlawick et al. usaram a propriedade de fechamento da Teoria dos Grupos para ilustrar a 1ª ordem (combinações diferentes de elementos que sempre retornam ao mesmo conjunto) e a Teoria dos Tipos Lógicos (Russell & Whitehead) para explicar a 2ª ordem como salto descontínuo para um metanível."
    },
    {
      id: "sis-teoria-estrategica-e26",
      difficulty: "dificil",
      question: "Um executivo sofre intenso temor de tremer ou gaguejar ao falar em reuniões; quanto mais tenta esconder o nervosismo, mais treme e trava. O terapeuta do MRI propõe que ele abra a próxima reunião dizendo: 'Quero avisar que estou muito nervoso hoje e posso tremer um pouco'. Qual tática do MRI (Fisch et al., 1982) é aplicada?",
      options: [
        "Sabotagem benevolente, visando transferir a liderança da reunião para colegas mais experientes.",
        "'Anunciar em vez de esconder' (advertising instead of concealing), rompendo a solução tentada de ocultamento tenso.",
        "Simplificação terrível, negando diante da plateia a existência de qualquer desconforto emocional.",
        "Terapia da ordália, associando a fala em público a uma punição física posterior caso ocorra tremor."
      ],
      correctIndex: 1,
      explanation: "No repertório do MRI (Watzlawick et al., 1974; Fisch, Weakland & Segal, 1982), quando o esforço de disfarçar um sintoma visível (suor, tremor, rubor, gagueira) é o motor da ansiedade, 'anunciar em vez de esconder' faz um giro de 180 graus que desarma instantaneamente a hipervigilância."
    },
    {
      id: "sis-teoria-estrategica-e27",
      difficulty: "dificil",
      question: "Em 'Táticas da Mudança' (1982), Fisch, Weakland e Segal descrevem a manobra do 'Pacto com o Diabo' (Devil's Pact) para casos de impasse crônico em que o cliente rejeita antecipadamente qualquer sugestão. Como funciona essa tática?",
      options: [
        "O clínico ameaça encerrar imediatamente o atendimento caso o cliente não elimine o sintoma em uma semana.",
        "O clínico assina um documento narrativo com testemunhas externas validando a história alternativa do cliente.",
        "O clínico obtém compromisso prévio do cliente para cumprir uma tarefa eficaz (ética e segura) antes de revelar qual é a tarefa.",
        "O clínico ordena que o casal discuta seus piores defeitos durante toda a madrugada até atingir exaustão."
      ],
      correctIndex: 2,
      explanation: "O 'Pacto com o Diabo' (Fisch, Weakland & Segal, 1982) é usado criteriosamente com clientes muito desesperados e céticos que tendem a desqualificar toda ideia de antemão: o terapeuta só revela a diretiva (sempre ética, simples e benéfica) se o cliente decidir livremente comprometer-se a executá-la primeiro."
    },
    {
      id: "sis-teoria-estrategica-e28",
      difficulty: "dificil",
      question: "Ao aplicar uma diretiva paradoxal de 'prescrição do sintoma' (Haley, 1976; Watzlawick et al., 1974), o que o terapeuta deve fazer se a família realmente cumprir a tarefa à risca e produzir o sintoma no horário combinado?",
      options: [
        "Reconhecer que a intervenção fracassou totalmente e abandonar o modelo estratégico na sessão seguinte.",
        "Aumentar o tom de voz confrontando a família por estar boicotando o processo psicoterapêutico.",
        "Mudar imediatamente para uma entrevista de genograma de três gerações sem comentar a tarefa realizada.",
        "Validar o cumprimento como evidência concreta de que agora eles conseguem controlar e produzir o sintoma voluntariamente."
      ],
      correctIndex: 3,
      explanation: "Na lógica estratégica do duplo vínculo terapêutico (Haley, 1976; Watzlawick et al., 1974), cumprir a prescrição não é fracasso, mas vitória clínica: se conseguem iniciar, modular e encerrar o sintoma com hora marcada, o mito da 'incontrolabilidade involuntária' já foi rompido."
    },
    {
      id: "sis-teoria-estrategica-e29",
      difficulty: "dificil",
      question: "Na Terapia Estratégica de Jay Haley (1976) e Cloe Madanes (1981), qual é o princípio clínico da 'tarefa metafórica' quando abordar frontalmente um tema sensível (como intimidade sexual ou medo de abandono) gera intenso bloqueio defensivo?",
      options: [
        "Prescrever uma interação concreta em outro domínio cotidiano análogo cuja reorganização se generaliza ao tema sensível.",
        "Interpretar verbalmente o conteúdo latente dos sonhos do casal até que o bloqueio defensivo desapareça.",
        "Evitar qualquer intervenção prática até que a família consiga nomear explicitamente todos os tabus da casa.",
        "Substituir o atendimento conjunto por cartas poéticas escritas sem nenhuma tarefa comportamental."
      ],
      correctIndex: 0,
      explanation: "Inspirados em Milton Erickson, Haley (1976) e Madanes (1981) usavam tarefas metafóricas: se um casal trava ao falar de intimidade sexual, trabalhar cooperação e prazer em um domínio análogo (ex.: planejar surpresas ou cozinhar juntos) reestrutura a mesma sequência relacional sem acionar defesas diretas."
    },
    {
      id: "sis-teoria-estrategica-e30",
      difficulty: "dificil",
      question: "No modelo breve do MRI (Fisch, Weakland & Segal, 1982), qual postura o terapeuta adota no encerramento bem-sucedido do tratamento para consolidar a mudança e prevenir recaídas?",
      options: [
        "Celebrar efusivamente a cura definitiva, atribuindo o sucesso integralmente à genialidade das manobras clínicas.",
        "Manter postura sóbria e modesta ('one-down'), creditando os avanços ao cliente e deixando espaço aberto sem triunfalismo.",
        "Agendar obrigatoriamente mais vinte sessões de manutenção preventiva para investigar a infância dos pais.",
        "Entregar uma lista escrita de todos os erros estratégicos cometidos pela família antes da terapia."
      ],
      correctIndex: 1,
      explanation: "Fisch, Weakland e Segal (1982) advertem que euforia excessiva na alta aumenta a pressão de desempenho ('não posso recair!'). Encerrar com sobriedade, reconhecendo os passos concretos do cliente e mantendo a postura 'one-down', fortalece a autonomia e protege a manutenção dos ganhos."
    },
    {
      id: "sis-teoria-estrategica-e31",
      difficulty: "dificil",
      question: "Em 'Terapia Familiar Estratégica' (1981), Cloe Madanes destacou que sintomas infantis (como terrores noturnos, encoprese ou crises de raiva) frequentemente possuem uma face oculta de proteção aos pais. Como esse reenquadramento transforma a intervenção?",
      options: [
        "Prova que os pais são negligentes e precisam ser afastados provisoriamente do cuidado cotidiano da criança.",
        "Mostra que a criança manipula conscientemente os adultos por egoísmo, exigindo punições proporcionais.",
        "Redefine o comportamento perturbador como tentativa benevolente, porém inadequada, de ajudar os pais, facilitando a retomada da liderança adulta.",
        "Convence a família de que o sintoma infantil deve ser preservado para evitar a separação conjugal."
      ],
      correctIndex: 2,
      explanation: "Cloe Madanes (1981) mostrou que reenquadrar o sintoma infantil como preocupação amorosa distorcida (ex.: o filho 'distrai' a mãe triste com crises) dissolve a raiva punitiva, libera a criança desse encargo pesado e permite aos pais reassumirem o lugar de cuidadores."
    },
    {
      id: "sis-teoria-estrategica-e32",
      difficulty: "dificil",
      question: "Como a Terapia Estratégica clássica (Haley, 1973/1976; MRI, 1982), herdeira de Milton Erickson, lida tecnicamente com a 'resistência' da família diante de orientações terapêuticas?",
      options: [
        "Confronta diretamente a resistência interpretando-a como defesa inconsciente contra verdades dolorosas.",
        "Encaminha imediatamente a família resistente para outro serviço por falta de aderência ao protocolo.",
        "Ignora qualquer objeção dos pais e repete a mesma diretiva direta com maior firmeza a cada sessão.",
        "Aceita e utiliza a própria resistência e o estilo da família como força motriz para calibrar reenquadramentos e diretivas indiretas."
      ],
      correctIndex: 3,
      explanation: "Seguindo o princípio ericksoniano da utilização (Haley, 1973; Fisch, Weakland & Segal, 1982), o terapeuta estratégico não luta frontalmente contra a resistência (o que seria 'mais do mesmo'), mas a incorpora ao desenho clínico — por exemplo, usando postura 'one-down', restrição da mudança ou prescrições indiretas."
    }
  ]);

  add("sis-teoria-milao-bowen", [
    {
      id: "sis-teoria-milao-bowen-e01",
      difficulty: "facil",
      question: "Por que a equipe original da Escola de Milão (Selvini Palazzoli, Boscolo, Cecchin & Prata, 1978/1980) adotou classicamente o formato de 'terapia longa breve', com cerca de dez sessões espaçadas em intervalos mensais?",
      options: [
        "Para dar tempo ao sistema familiar de absorver e metabolizar a perturbação das perguntas e rituais sem dependência.",
        "Porque o espelho unidirecional só podia ser utilizado legalmente uma vez por mês nos hospitais italianos.",
        "Para induzir esquecimento proposital das hipóteses formuladas pela equipe entre um encontro e outro.",
        "Porque famílias com sintomas graves não toleram sessões presenciais superiores a vinte minutos."
      ],
      correctIndex: 0,
      explanation: "Na Escola de Milão (Selvini Palazzoli et al., 1978/1980), espaçar as consultas (tipicamente uma vez por mês em cerca de dez sessões) respeitava o tempo de autorreorganização do sistema, evitando que a equipe fosse absorvida pela homeostase cotidiana da família."
    },
    {
      id: "sis-teoria-milao-bowen-e02",
      difficulty: "facil",
      question: "Na Teoria dos Sistemas Familiares de Murray Bowen (1978), a 'diferenciação do self' no plano intrapsíquico envolve a capacidade de distinguir e equilibrar quais dois sistemas internos?",
      options: [
        "O sistema digital consciente e o sistema analógico inconsciente de pontuação comunicacional.",
        "O sistema intelectual (pensamento reflexivo e princípios) e o sistema emocional (reatividade automática).",
        "O subsistema conjugal afetivo e o subsistema executivo voltado à disciplina escolar dos filhos.",
        "A paisagem da ação cotidiana e a paisagem da identidade construída na memória narrativa."
      ],
      correctIndex: 1,
      explanation: "Bowen (1978) definiu a diferenciação em duas dimensões: intrapsíquica (distinguir o sistema intelectual do sistema emocional sem ser sequestrado pela reatividade nem reprimir afetos) e interpessoal (manter individualidade preservando conexão afetiva)."
    },
    {
      id: "sis-teoria-milao-bowen-e03",
      difficulty: "facil",
      question: "Na prática clínica da teoria de Murray Bowen (1978), o que caracteriza adotar uma 'posição-eu' (I-position) durante uma conversa tensa com familiares?",
      options: [
        "Afastar-se fisicamente da família de origem sempre que houver discordância para preservar a calma.",
        "Impor regras rígidas aos demais parentes exigindo que mudem de comportamento imediatamente.",
        "Definir com serenidade próprias convicções, valores e limites em primeira pessoa, sem atacar nem exigir acordo.",
        "Silenciar próprias opiniões para manter a harmonia superficial e evitar magoar figuras de autoridade."
      ],
      correctIndex: 2,
      explanation: "Na clínica boweniana (Bowen, 1978; Kerr & Bowen, 1988), assumir uma 'posição-eu' ('eu penso assim e decido agir desse modo') expressa responsabilidade pelo próprio self sem culpar o outro nem ceder à pressão grupal por conformidade."
    },
    {
      id: "sis-teoria-milao-bowen-e04",
      difficulty: "facil",
      question: "Em Murray Bowen (1978), o conceito de 'sistema emocional da família nuclear' descreve quatro padrões clínicos pelos quais a ansiedade crônica não diferenciada se absorve na família. Quais são eles?",
      options: [
        "Emaranhamento, superproteção, rigidez estrutural e ausência de resolução de conflitos conjugais.",
        "Escalada simétrica, complementaridade rígida, desconfirmação comunicacional e duplo vínculo.",
        "Hipotetização, circularidade, neutralidade clínica e prescrição invariável do casal parental.",
        "Conflito conjugal, disfunção em um cônjuge, projeção em um ou mais filhos e distanciamento emocional."
      ],
      correctIndex: 3,
      explanation: "Bowen (1978) identificou quatro mecanismos de absorção da ansiedade na família nuclear: conflito conjugal aberto, disfunção física/emocional em um cônjuge (por adaptação excessiva), comprometimento de um filho (projeção familiar) e distanciamento afetivo."
    },
    {
      id: "sis-teoria-milao-bowen-e05",
      difficulty: "facil",
      question: "Qual é o oitavo conceito formulado por Murray Bowen (1978) — 'processo emocional na sociedade' (ou regressão social) — ao estender sua teoria dos sistemas familiares para grupos amplos?",
      options: [
        "Sob ansiedade crônica sustentada, instituições e sociedades regridem à reatividade, polarização e decisões imediatistas.",
        "O progresso econômico elimina automaticamente a transmissão multigeracional da ansiedade nas famílias.",
        "Sociedades urbanas desenvolvem diferenciação uniforme independentemente de crises coletivas prolongadas.",
        "A ansiedade familiar restringe-se ao espaço doméstico e não possui analogia com processos políticos ou sociais."
      ],
      correctIndex: 0,
      explanation: "Bowen (1978) observou que os mesmos princípios de fusão e ansiedade crônica operam em organizações e na sociedade: diante de ameaças contínuas, coletivos tendem a reagir por 'togetherness' reativa e soluções de curto prazo em detrimento de princípios de longo prazo."
    },
    {
      id: "sis-teoria-milao-bowen-e06",
      difficulty: "facil",
      question: "Entre os rituais familiares célebres da Escola de Milão (Selvini Palazzoli et al., 1978), para qual tipo de impasse foi criado o 'ritual dos dias pares e ímpares'?",
      options: [
        "Para casais que desejavam planejar uma separação conjugal litigiosa sem envolver advogados.",
        "Para pais em desacordo crônico sobre a educação de um filho, alternando dias de decisão exclusiva sem interferência mútua.",
        "Para adultos com corte emocional que precisavam escrever cartas semanais aos avós falecidos.",
        "Para clientes individuais que apresentavam insônia severa por vigiar o relógio durante a madrugada."
      ],
      correctIndex: 1,
      explanation: "No ritual milanês dos dias pares e ímpares (Selvini Palazzoli et al., 1978), a mãe decide integralmente nos dias pares e o pai nos dias ímpares (e no domingo agem espontaneamente), sem criticar o outro — interrompendo a desautorização mútua e expondo as consequências reais de cada estilo."
    },
    {
      id: "sis-teoria-milao-bowen-e07",
      difficulty: "facil",
      question: "Na Terapia Contextual de Ivan Boszormenyi-Nagy (1973; Boszormenyi-Nagy & Krasner, 1986), o que representa o conceito ético de 'direito construtivo' ou 'mérito adquirido' (earned merit)?",
      options: [
        "A permissão inconsciente de ferir terceiros inocentes para compensar injustiças sofridas na infância.",
        "O controle financeiro absoluto exercido pelo provedor sobre as escolhas afetivas da família nuclear.",
        "O crédito ético e a liberdade interna conquistados ao agir com cuidado, justiça e responsabilidade relacional.",
        "A obrigação incondicional de o filho sacrificar sua vida adulta para pagar a dívida de ter nascido."
      ],
      correctIndex: 2,
      explanation: "Para Boszormenyi-Nagy e Krasner (1986), o mérito construtivo nasce do dar ético e confiável aos outros, fortalecendo autoestima, confiança e autonomia — em contraste direto com o 'direito destrutivo', que cobra de inocentes antigas injustiças sofridas."
    },
    {
      id: "sis-teoria-milao-bowen-e08",
      difficulty: "medio",
      question: "Em 'Family Evaluation' (1988), Michael Kerr e Murray Bowen distinguem clinicamente 'ansiedade aguda' de 'ansiedade crônica'. Qual contraste descreve corretamente esses dois conceitos?",
      options: [
        "A ansiedade aguda origina-se na transmissão multigeracional; a crônica surge apenas diante de perigos reais breves.",
        "A ansiedade aguda é mais resistente à psicoterapia; a crônica desaparece assim que o evento estressor termina.",
        "Ambos os termos são equivalentes e referem-se unicamente a transtornos de ansiedade descritos nos manuais médicos.",
        "A ansiedade aguda responde a ameaças reais e transitórias; a crônica é um estado basal autossustentado por reatividade relacional."
      ],
      correctIndex: 3,
      explanation: "Kerr e Bowen (1988) mostraram que seres humanos adaptam-se relativamente bem à ansiedade aguda (limitada no tempo diante de ameaças concretas), mas é a ansiedade crônica — aprendida e transmitida nos relacionamentos — que alimenta fusão, triângulos rígidos e sintomas duradouros."
    },
    {
      id: "sis-teoria-milao-bowen-e09",
      difficulty: "medio",
      question: "Na evolução pós-Milão, Gianfranco Cecchin, Gerry Lane e Wendel Ray (1992) propuseram o conceito de 'irreverência terapêutica' como desdobramento da neutralidade e da curiosidade. O que significa atuar com irreverência sistêmica?",
      options: [
        "Evitar apego dogmático a qualquer teoria, certeza ou hipótese própria, mantendo liberdade criativa diante do sistema.",
        "Desrespeitar os valores religiosos ou culturais da família para provocar desequilíbrio imediato em sessão.",
        "Abandonar a escuta empática e responder às queixas dos pais com ironia para testar sua diferenciação.",
        "Substituir qualquer planejamento ético por improvisações aleatórias desvinculadas da demanda clínica."
      ],
      correctIndex: 0,
      explanation: "Em 'Irreverence: A Strategy for Therapists' Survival' (1992), Cecchin, Lane e Ray defenderam que ser leal demais a uma única teoria (mesmo a sistêmica!) produz rigidez e impotência; a irreverência preserva humildade epistêmica, responsabilidade ética e abertura para múltiplas perspectivas."
    },
    {
      id: "sis-teoria-milao-bowen-e10",
      difficulty: "medio",
      question: "Sistematizando a entrevista interventiva da Escola de Milão, o psiquiatra canadense Karl Tomm (1987/1988) classificou as perguntas clínicas em quatro tipos: lineares, circulares, estratégicas e reflexivas. O que diferencia especificamente as 'perguntas reflexivas'?",
      options: [
        "Buscam localizar de modo investigativo a causa única e o culpado direto pelo surgimento do sintoma.",
        "Têm intenção facilitadora e generativa, abrindo espaço para a família mobilizar próprios recursos e criar novas perspectivas.",
        "Têm intenção corretiva e diretiva oculta, pressionando implicitamente a família a adotar a solução do terapeuta.",
        "Restringem-se a perguntas fechadas de 'sim' ou 'não' para validar critérios diagnósticos padronizados."
      ],
      correctIndex: 1,
      explanation: "Karl Tomm (1988) diferenciou perguntas estratégicas (intenção corretiva/influenciadora, ex.: 'por que você não para de cobrar?') de perguntas reflexivas (intenção facilitadora baseada na 2ª ordem, ex.: 'o que vocês imaginam que mudaria se conversassem sobre esse medo?'), que ativam a autonomia do sistema."
    },
    {
      id: "sis-teoria-milao-bowen-e11",
      difficulty: "medio",
      question: "Durante uma entrevista na tradição de Milão (Selvini Palazzoli et al., 1980), o terapeuta pergunta ao filho: 'Antes da mudança de cidade do seu avô, seus pais brigavam com a mesma frequência que hoje ou menos?'. Que categoria de pergunta circular é utilizada e qual é seu propósito?",
      options: [
        "Pergunta linear diagnóstica, voltada a provar que a mudança geográfica causou mecanicamente a crise.",
        "Pergunta de escala numérica, voltada a quantificar o progresso das sessões entre zero e dez.",
        "Pergunta circular temporal (antes/depois), destacando mudanças relacionais ao longo do tempo e quebrando rótulos fixos.",
        "Pergunta de externalização narrativa, separando o sintoma da identidade pessoal dos avós."
      ],
      correctIndex: 2,
      explanation: "As perguntas circulares temporais de Milão (Selvini Palazzoli et al., 1980) introduzem a dimensão do tempo e da diferença ('antes' vs. 'depois' de um evento nodal), ajudando a família a perceber que comportamentos não são essências imutáveis ('ele sempre foi assim'), mas respostas a contextos relacionais."
    },
    {
      id: "sis-teoria-milao-bowen-e12",
      difficulty: "medio",
      question: "Ao atender um casal tomado por acusações mútuas e alta reatividade emocional, qual postura técnica caracteriza o terapeuta boweniano (Bowen, 1978) para ajudar a díade a recuperar clareza?",
      options: [
        "Incentivar o casal a intensificar a discussão frente a frente na sala até atingir catarse emocional.",
        "Tomar partido alternadamente de cada cônjuge para provocar desequilibração hierárquica imediata.",
        "Retirar-se atrás do espelho unidirecional e enviar apenas uma prescrição paradoxal escrita ao final.",
        "Manter 'presença não ansiosa' e destriangulada, canalizando o diálogo para si com perguntas calmas e reflexivas."
      ],
      correctIndex: 3,
      explanation: "Bowen (1978) conduzia sessões de casal com baixa reatividade ('presença não ansiosa'): ao pedir que os cônjuges falem com o terapeuta em vez de disparar ataques diretos entre si, reduz-se a ansiedade automática, ativa-se o sistema intelectual e o clínico modela não-triangulação."
    },
    {
      id: "sis-teoria-milao-bowen-e13",
      difficulty: "medio",
      question: "Em 'Between Give and Take' (1986), Ivan Boszormenyi-Nagy e Barbara Krasner estruturaram a Terapia Contextual integrando quatro dimensões interdependentes da realidade relacional. Quais são essas quatro dimensões?",
      options: [
        "Fatos (biologia/história), psicologia individual, transações sistêmicas e ética relacional (justiça e confiança).",
        "Hipotetização, circularidade, neutralidade clínica e conotação positiva de todo o jogo familiar.",
        "Subsistema conjugal, subsistema parental, subsistema fraternal e fronteira externa comunitária.",
        "Conteúdo digital, comando analógico, pontuação sequencial e simetria ou complementaridade."
      ],
      correctIndex: 0,
      explanation: "A Terapia Contextual (Boszormenyi-Nagy & Krasner, 1986) é integrativa: articula (1) Fatos (herança genética, perdas, saúde), (2) Psicologia individual (emoções, cognições), (3) Transações sistêmicas (poder, papéis, triângulos) e (4) Ética relacional — sua marca distintiva, focada em justiça, lealdade e confiança."
    },
    {
      id: "sis-teoria-milao-bowen-e14",
      difficulty: "medio",
      question: "Na Terapia Contextual de Ivan Boszormenyi-Nagy, qual é o sentido clínico do processo de 'exoneração' (exoneration) no trabalho de adultos que carregam profundo ressentimento em relação aos próprios pais?",
      options: [
        "Negar as falhas ou abusos parentais e obrigar o filho a manter convivência intensa mesmo sob risco.",
        "Compreender o contexto histórico e as privações herdadas pelos pais sem justificar o dano, liberando-se da raiva paralisante.",
        "Transferir juridicamente as dívidas financeiras dos genitores para os irmãos mais velhos da família.",
        "Cortar permanentemente todos os vínculos familiares para apagar o livro-razão entre as gerações."
      ],
      correctIndex: 1,
      explanation: "Em Boszormenyi-Nagy (1986), exonerar não é absolver abusos nem forçar reconciliação ingênua: significa enxergar os pais como seres humanos situados em suas próprias carências geracionais, reduzindo o peso do ódio ou do 'direito destrutivo' para que o adulto reconstrua confiança em seus vínculos atuais."
    },
    {
      id: "sis-teoria-milao-bowen-e15",
      difficulty: "dificil",
      question: "Na fase pós-cisão da Escola de Milão ('Jogos Psicóticos na Família', 1988), Mara Selvini Palazzoli e colaboradores descreveram o processo de 'imbróglio' e 'instigação' em famílias com jovens gravemente sintomáticos. O que caracteriza o 'imbróglio' nessa formulação?",
      options: [
        "A recusa da família em comparecer às sessões mensais devido a conflitos logísticos ou econômicos.",
        "A confusão gráfica criada quando uma família reconstituída possui muitos recasamentos no genograma.",
        "Um jogo relacional em que um genitor exibe preferência afetiva aparente pelo filho, mas na verdade o instrumentaliza no impasse conjugal.",
        "A técnica transparente pela qual a equipe reflexiva de Tom Andersen compartilha hipóteses diante da família."
      ],
      correctIndex: 2,
      explanation: "Selvini Palazzoli, Cirillo, Selvini e Sorrentino (1988) definiram o 'imbróglio' como uma promessa afetiva enganosa na qual um pai ou mãe aparenta privilégio exclusivo com um filho, quando de fato o usa como arma estratégica contra o cônjuge; ao descobrir-se instrumentalizado, o jovem entra em colapso sintomático."
    },
    {
      id: "sis-teoria-milao-bowen-e16",
      difficulty: "dificil",
      question: "Em 'Family Evaluation' (1988), Kerr e Bowen diferenciam o 'nível básico de diferenciação' do 'nível funcional de diferenciação'. Por que essa distinção é crucial na avaliação clínica boweniana?",
      options: [
        "O nível básico muda semanalmente conforme o humor; o nível funcional é fixo desde o nascimento.",
        "O nível básico aplica-se apenas a crianças; o nível funcional aplica-se apenas a adultos casados.",
        "Ambos os níveis medem apenas o desempenho intelectual escolar sem relação com a reatividade afetiva.",
        "O nível básico é estável e reflete o self sólido; o nível funcional oscila para cima ou para baixo conforme ansiedade e empréstimo de self nas relações."
      ],
      correctIndex: 3,
      explanation: "Kerr e Bowen (1988) explicaram que duas pessoas com o mesmo nível básico de diferenciação podem parecer muito diferentes na clínica: em um casamento de superfuncionamento–subfuncionamento, um cônjuge 'pega emprestado' força do outro (elevando seu nível funcional aparente) enquanto o outro parece mais frágil."
    },
    {
      id: "sis-teoria-milao-bowen-e17",
      difficulty: "dificil",
      question: "No célebre artigo originalmente publicado sob anonimato em 1972 ('Toward the Differentiation of a Self in One's Own Family'), qual estratégia clínica revolucionária Murray Bowen demonstrou ao trabalhar diretamente em sua própria família de origem?",
      options: [
        "Realizar visitas planejadas para observar triângulos ao vivo, sustentar posições-eu calmas e construir vínculos pessoa-a-pessoa sem ser triangulado.",
        "Conduzir uma sessão formal de terapia familiar estrutural com todos os seus tios e primos usando espelho unidirecional.",
        "Efetuar um corte emocional programado de cinco anos para provar que a distância física eleva o self sólido.",
        "Aplicar a prescrição invariável de Milão nos próprios pais para encerrar conflitos antigos entre seus irmãos."
      ],
      correctIndex: 0,
      explanation: "Bowen (1972/1978) relatou sua própria jornada de retorno à família de origem: construindo relações individuais ('pessoa-a-pessoa') com cada familiar e mantendo humor e calma diante de tentativas de triangulação, alcançou saltos de diferenciação que depois transformou no treinamento de terapeutas e no coaching clínico."
    },
    {
      id: "sis-teoria-milao-bowen-e18",
      difficulty: "dificil",
      question: "Comparando o manejo da interação de um casal tenso na sala de atendimento entre Salvador Minuchin (Estrutural) e Murray Bowen (Intergeracional), qual contraste técnico reflete fielmente as duas abordagens?",
      options: [
        "Minuchin proíbe os cônjuges de se olharem em sessão; Bowen exige que briguem frente a frente sem interrupção.",
        "Minuchin promove encenações diretas entre os cônjuges; Bowen faz cada cônjuge falar consigo para conter a reatividade e estimular reflexão.",
        "Ambos utilizam exatamente a mesma técnica de condução de diálogo, divergindo apenas no uso do genograma.",
        "Bowen aplica desequilibração tática constante a favor de um cônjuge; Minuchin adota postura neutra sem intervir."
      ],
      correctIndex: 1,
      explanation: "Enquanto Minuchin (1974/1981) estimula encenações ao vivo face a face para intensificar e reestruturar padrões no aqui-e-agora, Bowen (1978) reduz deliberadamente a temperatura emocional dirigindo a fala dos cônjuges ao terapeuta não ansioso, para que cada um ouça o outro sem entrar em fusão ou ataque automático."
    },
    {
      id: "sis-teoria-milao-bowen-e19",
      difficulty: "dificil",
      question: "Na Terapia Contextual de Ivan Boszormenyi-Nagy (1973/1986), o que ilustra a metáfora da 'porta giratória' (revolving slate) na transmissão intergeracional do sofrimento?",
      options: [
        "A alternância saudável de papéis entre pai e mãe nos cuidados cotidianos com os filhos pequenos.",
        "O movimento cíclico de entradas e saídas de jovens adultos da casa dos pais durante a faculdade.",
        "A cobrança deslocada de uma dívida ética não reparada sofrida na infância sobre o cônjuge ou os filhos inocentes da geração seguinte.",
        "A rotatividade periódica de terapeutas na equipe atrás do espelho unidirecional da Escola de Milão."
      ],
      correctIndex: 2,
      explanation: "Boszormenyi-Nagy e Spark (1973) criaram a imagem da 'porta giratória' (revolving slate): quem teve sua confiança violada pelos pais e não pôde elaborar a injustiça frequentemente apresenta a fatura a terceiros inocentes (parceiro ou filhos), girando a roda do desequilíbrio ético para a geração seguinte."
    },
    {
      id: "sis-teoria-milao-bowen-e20",
      difficulty: "dificil",
      question: "Um erro frequente na leitura da teoria de Murray Bowen (1978; Kerr & Bowen, 1988) é confundir 'alta diferenciação do self' com frieza emocional ou independência isolada. Qual formulação teórica de Bowen refuta diretamente essa confusão?",
      options: [
        "Bowen defende que pessoas diferenciadas eliminam por completo a necessidade de pertencimento e apego afetivo.",
        "Bowen afirma que a diferenciação só é alcançável por quem vive sozinho longe de vínculos conjugais duradouros.",
        "Bowen considera que suprimir emoções por meio de controle racional rígido representa o topo da escala de diferenciação.",
        "Bowen postula o equilíbrio dinâmico entre duas forças vitais — individualidade e união (togetherness) — permitindo intimidade profunda sem fusão."
      ],
      correctIndex: 3,
      explanation: "Kerr e Bowen (1988) ressaltaram que a diferenciação equilibra a força de individualidade e a força de união (togetherness): pessoas bem diferenciadas são justamente capazes de maior intimidade, vulnerabilidade e empatia porque não temem perder a própria identidade na proximidade afetiva."
    }
  ]);

  add("sis-teoria-narrativa-solucoes", [
    {
      id: "sis-teoria-narrativa-solucoes-e01",
      difficulty: "facil",
      question: "Na fundamentação da Terapia Narrativa (White & Epston, 1990), como as pessoas constroem sentido para suas vidas por meio de histórias?",
      options: [
        "Selecionando certos eventos vividos e encadeando-os no tempo em torno de um tema, o que deixa outras experiências fora da trama dominante.",
        "Registrando de forma neutra e integral todos os acontecimentos objetivos de sua biografia sem qualquer recorte interpretativo.",
        "Reproduzindo de modo automático e imutável a mesma narrativa herdada geneticamente da família nuclear.",
        "Eliminando memórias afetivas subjetivas para construir relatos puramente lógicos baseados em código digital."
      ],
      correctIndex: 0,
      explanation: "White e Epston (1990) enfatizaram que nenhuma história consegue abranger toda a riqueza da experiência vivida: construímos narrativas selecionando episódios ligados por um enredo, o que significa que sempre existem vivências negligenciadas capazes de fundar histórias alternativas."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e02",
      difficulty: "facil",
      question: "Inspirado no antropólogo Clifford Geertz, Michael White (2007) contrapõe 'descrições finas' (thin descriptions) a 'descrições densas' (thick descriptions). Qual opção ilustra corretamente essa diferença na clínica narrativa?",
      options: [
        "Descrições finas detalham valores e história; descrições densas resumem o caso em um único código diagnóstico.",
        "Descrições finas reduzem a pessoa a rótulos pobres ('fracassado', 'rebelde'); descrições densas enriquecem a identidade com valores, intenções e contextos.",
        "Descrições finas são usadas em cartas terapêuticas; descrições densas restringem-se à fala espontânea das crianças.",
        "Descrições finas referem-se à família nuclear; descrições densas referem-se exclusivamente ao genograma de três gerações."
      ],
      correctIndex: 1,
      explanation: "Para White (2007), conclusões identitárias finas empobrecem a compreensão de si ao ocultar nuances e contextos ('ele é desinteressado'); a terapia narrativa promove descrições densas (thickening), ligando ações a intenções, valores, histórias e vínculos significativos."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e03",
      difficulty: "facil",
      question: "Ao iniciar uma conversação de externalização segundo Michael White (2007), por que o terapeuta negocia com o cliente uma nomeação do problema 'próxima da experiência' (experience-near) em vez de impor termos técnicos?",
      options: [
        "Porque termos médicos são proibidos por lei em qualquer contexto de psicoterapia familiar ou individual.",
        "Porque a nomeação próxima da experiência serve para minimizar a gravidade do sofrimento vivido pelo cliente.",
        "Porque usar palavras e metáforas do próprio cliente honra seus saberes locais e facilita reconhecer como o problema opera.",
        "Porque apenas crianças pequenas compreendem metáforas externalizadoras, enquanto adultos exigem rótulos diagnósticos."
      ],
      correctIndex: 2,
      explanation: "Em 'Mapas da Prática Narrativa' (White, 2007), definições distantes da experiência (jargões externos) tendem a patologizar e afastar a pessoa de sua agência; negociar nomes próximos da experiência vivida (ex.: 'a Nuvem Pesada', 'a Cobrança Implacável') preserva a autoria do cliente."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e04",
      difficulty: "facil",
      question: "Na Terapia Narrativa de Michael White e David Epston (1990), qual é a função clínica da construção de uma 'história alternativa' (ou história subordinada/preferida)?",
      options: [
        "Inventar ficções otimistas desconectadas da realidade para distrair o cliente de seus conflitos cotidianos.",
        "Apagar da memória todos os episódios dolorosos vividos anteriormente sob influência da história dominante.",
        "Substituir a visão do cliente pela hipótese sistêmica formulada secretamente pela equipe atrás do espelho.",
        "Dar visibilidade e continuidade a acontecimentos extraordinários e valores preferidos, abrindo novas possibilidades de ação e identidade."
      ],
      correctIndex: 3,
      explanation: "A história alternativa (White & Epston, 1990) não é fantasia nem negação da dor: é tecida a partir de eventos reais antes silenciados (acontecimentos extraordinários), oferecendo um território seguro e coerente no qual a pessoa retoma autoria sobre sua vida."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e05",
      difficulty: "facil",
      question: "Em 'Narrative Means to Therapeutic Ends' (1990), Michael White e David Epston propuseram substituir a analogia cibernética de sistemas pela 'analogia do texto'. O que essa virada metafórica enfatiza na terapia?",
      options: [
        "Que vidas e relações podem ser lidas e reescritas continuamente na linguagem, permitindo novas interpretações e re-autoria.",
        "Que a terapia deve ocorrer exclusivamente por meio de troca de cartas escritas sem encontros presenciais.",
        "Que famílias operam como máquinas autorreguladas por termostatos que precisam ser recalibrados externamente.",
        "Que existe uma única interpretação literal verdadeira de cada história pessoal, revelada pelo terapeuta."
      ],
      correctIndex: 0,
      explanation: "White e Epston (1990) adotaram a analogia do texto (inspirados em Bruner, Geertz e Ricoeur) em contraposição à metáfora mecânica da 1ª cibernética: toda performance de um texto admite novas leituras e reescritas, deslocando o clínico de 'engenheiro de sistemas' para co-autor de diálogos."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e06",
      difficulty: "facil",
      question: "Criadas por David Epston na prática narrativa, iniciativas como a 'Liga Antianorexia/Antibulimia' e os arquivos de saberes locais exemplificam qual recurso terapêutico?",
      options: [
        "Prescrições paradoxais invariáveis padronizadas para interromper jogos familiares psicóticos.",
        "Documentos terapêuticos e comunidades de saberes internos (insider knowledges) que circulam resistências entre clientes.",
        "Escalas psicométricas aplicadas em grupo para comparar quantitativamente a evolução clínica entre pacientes.",
        "Protocolos de treinamento assertivo baseados em reforço positivo para modelar hábitos alimentares."
      ],
      correctIndex: 1,
      explanation: "David Epston valorizou os 'saberes internos' (insider knowledges) de quem enfrenta o problema na própria pele: reunir estratégias, cartas e arquivos comunitários (como a Liga Antianorexia) quebra o isolamento, valoriza expertise vivida e transforma quem recebe ajuda também em fonte de apoio."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e07",
      difficulty: "facil",
      question: "Na Terapia Narrativa (White & Epston, 1990), por que o engajamento de uma 'audiência' significativa (familiares, amigos, documentos ou testemunhas externas) é considerado essencial para sustentar histórias preferidas?",
      options: [
        "Porque a audiência tem autoridade para julgar e aprovar formalmente se o cliente mereceu alta clínica.",
        "Porque histórias alternativas só produzem efeito terapêutico quando divulgadas publicamente em grandes palestras.",
        "Porque a identidade é relacional: ser testemunhado e reconhecido por outros dá densidade, legitimidade e permanência à nova narrativa.",
        "Porque a presença de terceiros garante vigilância constante para impedir que o cliente descumpra tarefas de casa."
      ],
      correctIndex: 2,
      explanation: "Para White e Epston (1990), o self é constituído socialmente: quando novas conclusões identitárias permanecem apenas dentro do consultório, tendem a enfraquecer diante dos discursos dominantes; compartilhar conquistas com uma audiência cuidadosa enraíza a mudança na vida cotidiana."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e08",
      difficulty: "medio",
      question: "Em 'Mapas da Prática Narrativa' (2007), Michael White sistematizou o 'Mapa de Declaração de Posição 1' (Statement of Position Map 1) para guiar conversações de externalização. Qual sequência apresenta corretamente suas quatro etapas?",
      options: [
        "Diagnosticar o transtorno, explicar a etiologia, prescrever diretiva direta e avaliar adesão semanal.",
        "Desenhar três gerações, localizar triângulos, treinar posição-eu e revisar cortes emocionais.",
        "Aplicar a pergunta do milagre, listar exceções, pontuar escala de zero a dez e entregar elogios finais.",
        "Negociar nome próximo da experiência, mapear efeitos do problema, avaliar esses efeitos e justificar essa avaliação."
      ],
      correctIndex: 3,
      explanation: "No Mapa de Declaração de Posição 1 (White, 2007), o terapeuta (1) negocia a definição próxima da experiência, (2) mapeia efeitos do problema nos vários domínios da vida, (3) convida a pessoa a avaliar se está satisfeita ou não com esses efeitos e (4) explora o 'porquê' dessa avaliação, revelando valores e intenções."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e09",
      difficulty: "medio",
      question: "No 'Mapa de Declaração de Posição 2' (White, 2007), aplicado quando surge um acontecimento extraordinário (ex.: a cliente conseguiu impor um limite no trabalho apesar do medo), por que o terapeuta pede que ela avalie e justifique essa iniciativa em vez de apenas aplaudi-la?",
      options: [
        "Para que a própria cliente nomeie o gesto, avalie seus efeitos e conecte o ato aos seus valores e propósitos de vida.",
        "Para testar se a cliente está exagerando sua melhora ou ocultando conflitos familiares mais profundos.",
        "Para manter neutralidade fria de primeira ordem evitando qualquer demonstração de interesse pela mudança.",
        "Para comprovar que o acontecimento extraordinário resultou de uma diretiva paradoxal dada anteriormente."
      ],
      correctIndex: 0,
      explanation: "White (2007) evitava elogios rápidos e centrados no terapeuta ('parabéns, ótimo!'), pois mantêm o clínico como juiz. No Mapa 2, perguntar 'o que você achou de ter dado esse passo e por que isso importa para você?' convida a pessoa a articular sua própria avaliação e adensar sua história preferida."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e10",
      difficulty: "medio",
      question: "Como se organiza estruturalmente uma 'cerimônia de definição' com testemunhas externas segundo o mapa de Michael White (2007)?",
      options: [
        "Em etapa única, na qual testemunhas externas interrompem livremente a entrevista oferecendo conselhos práticos.",
        "Em três etapas: entrevista da pessoa no centro, recontagem pelas testemunhas externas e recontagem da recontagem pela pessoa.",
        "Em duas etapas sigilosas atrás do espelho unidirecional, culminando em uma prescrição escrita sem debate.",
        "Em formato de escultura corporal silenciosa no qual as testemunhas rearranjam fisicamente os familiares na sala."
      ],
      correctIndex: 1,
      explanation: "Na cerimônia de definição (White, 2007), há três atos rigorosamente estruturados: (1) o terapeuta entrevista a pessoa enquanto as testemunhas ouvem; (2) trocam-se posições e o terapeuta entrevista as testemunhas (expressão, imagem, ressonância, transporte) enquanto a pessoa ouve; (3) a pessoa retoma o centro para refletir sobre o que ouviu."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e11",
      difficulty: "medio",
      question: "Em 'Narrative Means to Therapeutic Ends' (1990), David Epston e Michael White catalogaram diversos formatos de cartas terapêuticas. Qual descrição corresponde corretamente às 'cartas de convite' e às 'cartas de previsão'?",
      options: [
        "Cartas de convite encerram o tratamento; cartas de previsão apresentam o diagnóstico psiquiátrico final.",
        "Cartas de convite convocam testemunhas desconhecidas; cartas de previsão advertem contra recaídas inevitáveis.",
        "Cartas de convite engajam membros relutantes valorizando seu saber; cartas de previsão projetam passos futuros da história preferida.",
        "Ambas são formulários jurídicos padronizados exigidos para autorizar gravações de vídeo nas sessões."
      ],
      correctIndex: 2,
      explanation: "Epston e White (1990) criaram cartas sob medida: cartas de convite chamam familiares ausentes ou céticos destacando o quanto sua perspectiva faz falta (em vez de culpá-los), enquanto cartas de previsão (frequentemente enviadas meses depois) convidam o cliente a antecipar e revisar os frutos de suas novas escolhas."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e12",
      difficulty: "medio",
      question: "Um adolescente diz em sessão: 'Não adianta tentar nada, eu sou defeituoso e incompetente desde pequeno'. Na leitura da Terapia Narrativa (White, 2007), como esse tipo de fala é conceituado e qual é o primeiro deslocamento buscado?",
      options: [
        "Trata-se de elevada autocrítica realista, exigindo treino comportamental imediato de metas acadêmicas.",
        "Trata-se de um corte emocional interno que deve ser trabalhado reconstruindo o genograma paterno.",
        "Trata-se de uma solução tentada de evitação que exige prescrever o fracasso escolar por duas semanas.",
        "Trata-se de uma conclusão identitária negativa internalizada; busca-se descolá-la do 'ser' via externalização e exame de sua história."
      ],
      correctIndex: 3,
      explanation: "White (2007) mostrou que discursos internalizantes fundem o problema à essência do sujeito ('sou defeituoso'), gerando vergonha e imobilidade. Externalizar ('quando a Voz da Incompetência começou a tentar convencer você disso?') abre distância reflexiva para questionar o poder dessa conclusão."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e13",
      difficulty: "medio",
      question: "Desenvolvida por Ncazelo Ncube e David Denborough (Dulwich Centre) sob os princípios da Terapia Narrativa, qual é a proposta metodológica da 'Árvore da Vida' (Tree of Life) em contextos de trauma e perdas coletivas?",
      options: [
        "Usar metáforas da árvore (raízes, solo, tronco, galhos, folhas e frutos) para ancorar forças e vínculos antes de falar das 'tempestades'.",
        "Substituir o genograma clínico tradicional por um desenho botânico que elimina referências culturais e ancestrais.",
        "Induzir exposição direta prolongada às cenas traumáticas na primeira hora para acelerar a dessensibilização.",
        "Classificar crianças afetadas por perdas segundo escalas padronizadas de vulnerabilidade individual."
      ],
      correctIndex: 0,
      explanation: "A metodologia coletiva Árvore da Vida (Ncube & Denborough, Dulwich Centre) materializa a postura narrativa de segurança identitária: primeiro constrói-se um 'segundo território' rico em heranças, habilidades, sonhos e pessoas queridas (a árvore e a floresta) para, só a partir desse chão firme, abordar as 'tempestades da vida' sem retraumatizar."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e14",
      difficulty: "medio",
      question: "No influente ensaio 'Saying Hullo Again' ('Dizendo Olá Novamente', 1988), como Michael White reformulou o trabalho clínico com o luto a partir das conversações de re-memoração (re-membering)?",
      options: [
        "Recomendou encerrar rapidamente todas as lembranças da pessoa falecida para completar o desapego emocional.",
        "Propôs substituir a exigência normativa de 'dizer adeus' por reconectar-se ao legado e à presença significativa da pessoa perdida no clube da vida.",
        "Sugeriu evitar falar sobre o ente falecido durante o primeiro ano para prevenir ondas de choque emocional.",
        "Defendeu que o luto só é elaborado quando a família realiza um ritual paradoxal de despedida em dias pares."
      ],
      correctIndex: 1,
      explanation: "Em 'Saying Hullo Again' (1988), White questionou modelos normativos de luto que exigem 'desligamento' definitivo: ao perguntar 'o que ela via em você que você pode honrar hoje?', a re-memoração transforma o luto paralisante em continuidade viva de valores e pertencimento."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e15",
      difficulty: "dificil",
      question: "Inspirado em Jacques Derrida e Gregory Bateson, Michael White desenvolveu a prática de escutar 'o ausente, mas implícito' (the absent but implicit). Como esse conceito orienta o terapeuta diante de um relato intenso de dor ou frustração?",
      options: [
        "O clínico interpreta impulsos inconscientes reprimidos que o paciente nega deliberadamente durante a sessão.",
        "O clínico ignora a queixa de dor e redireciona rapidamente o diálogo para metas comportamentais positivas.",
        "O clínico reconhece que a dor só existe em contraste com algo precioso (um valor, desejo ou esperança) implícito que foi ferido, convidando-o à fala.",
        "O clínico investiga apenas familiares ausentes fisicamente da sala para testar hipóteses circulares ocultas."
      ],
      correctIndex: 2,
      explanation: "Baseado na ideia derridiana de que todo significado depende de uma diferença (aquilo que não é), White (2000; Carey, Walther & Russell, 2009) mostrou que sofrer por uma injustiça ou solidão revela implicitamente o quanto a pessoa preza justiça ou conexão — escutar o 'ausente mas implícito' abre portas delicadas para a história preferida."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e16",
      difficulty: "dificil",
      question: "Em 'Mapas da Prática Narrativa' (2007), Michael White apoiou-se na 'zona de desenvolvimento proximal' de Lev Vygotsky para propor as 'conversações de andaime' (scaffolding conversations). O que orienta o avanço pelos níveis de distanciamento dessas perguntas?",
      options: [
        "Saltar imediatamente para abstrações filosóficas complexas na primeira pergunta para desafiar a rigidez cognitiva.",
        "Fornecer respostas prontas e didáticas ao cliente sempre que ele demonstrar hesitação diante de uma pergunta.",
        "Manter toda a conversa no nível concreto de fatos isolados sem jamais conectar ações a valores ou planos.",
        "Escalonar gradualmente do conhecido e familiar (nomear eventos) ao possível de conhecer (relacionar, avaliar, abstrair valores e planejar ações)."
      ],
      correctIndex: 3,
      explanation: "White (2007) detalhou cinco degraus de andaime (tarefas de distanciamento baixo, médio, médio-alto, alto e muito alto): o terapeuta constrói pontes graduais entre o 'conhecido e familiar' e o 'possível de conhecer', evitando saltos bruscos que desempoderam ou deixam o cliente sem palavras."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e17",
      difficulty: "dificil",
      question: "A partir da análise de Michel Foucault sobre o 'poder moderno' (julgamento normalizador e autovigilância), como Michael White (2002/2007) conduz as chamadas 'conversações sobre o fracasso' (failure conversations)?",
      options: [
        "Expondo como normas culturais internalizadas fabricam o senso de fracasso pessoal e rastreando pequenas recusas e valores preservados.",
        "Treinando técnicas de alta performance para que o cliente alcance exatamente os padrões normativos de sucesso exigidos.",
        "Prescrevendo que o cliente fracasse deliberadamente em tarefas diárias para gerar um duplo vínculo terapêutico.",
        "Atribuindo o sentimento de fracasso exclusivamente a déficits biológicos ou falhas na hierarquia parental."
      ],
      correctIndex: 0,
      explanation: "White (2002) mostrou que o poder moderno recruta as pessoas para policiarem a si mesmas segundo normas de gênero, corpo e produtividade; nas 'conversações sobre o fracasso', o clínico desconstrói esses tribunais invisíveis e descobre que 'não se encaixar' frequentemente esconde atos éticos de recusa e fidelidade a valores próprios."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e18",
      difficulty: "dificil",
      question: "Entre as quatro categorias estruturadas de perguntas dirigidas às testemunhas externas na cerimônia de definição (White, 2007) — expressão, imagem, ressonância e transporte —, qual é o foco específico da categoria 'transporte' (transport)?",
      options: [
        "Descrever o trajeto geográfico percorrido pela testemunha até a clínica para contextualizar seu lugar social.",
        "Compartilhar de que modo ouvir a história da pessoa moveu e transformou a própria testemunha, levando-a a novas percepções sobre sua vida.",
        "Oferecer um resumo conselheiro indicando quais passos práticos o cliente deve transportar para a próxima semana.",
        "Aplaudir formalmente a coragem do cliente, atribuindo-lhe uma nota simbólica pelo avanço demonstrado na sessão."
      ],
      correctIndex: 1,
      explanation: "Na categoria de transporte (White, 2007), a testemunha externa reconhece que não saiu igual depois de escutar a pessoa ('ouvir você me fez olhar diferente para a relação com minha filha'): essa reciprocidade genuína valida que a vida do cliente contribui para outras vidas, superando elogios paternalistas."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e19",
      difficulty: "dificil",
      question: "Ao formular perguntas na 'paisagem da identidade' durante conversações de re-autoria, Michael White (2007) prioriza 'compreensões de estado intencional' em vez de 'compreensões de estado interno' (essencialistas). Qual par exemplifica corretamente essa distinção?",
      options: [
        "Estado intencional: 'Você possui traço de alta resiliência'; estado interno: 'O que você pretendia proteger com esse gesto?'.",
        "Estado intencional: 'Que crença irracional disparou essa emoção?'; estado interno: 'Qual valor guiou sua escolha?'.",
        "Estado intencional: 'Que propósito, valor ou sonho guiou esse passo?'; estado interno: 'Que traço ou força interior inata você demonstrou?'.",
        "Ambos os enquadres são idênticos na Terapia Narrativa porque ambos valorizam qualidades positivas do cliente."
      ],
      correctIndex: 2,
      explanation: "White (2007) distinguiu compreensões de estado interno (essencialistas e individualizantes — traços, naturezas, 'forças dentro de você') de compreensões de estado intencional (propósitos, valores, esperanças, compromissos situados histórica e culturalmente), pois estas ampliam agência e abertura para escolha."
    },
    {
      id: "sis-teoria-narrativa-solucoes-e20",
      difficulty: "dificil",
      question: "Por que Michael White (2007), Jill Freedman e Gene Combs (1996) advertem que tratar a 'externalização' como um simples truque gramatical desvinculado da desconstrução cultural pode produzir efeitos clinicamente problemáticos?",
      options: [
        "Porque a gramática da língua portuguesa não permite transformar substantivos emocionais em sujeitos de oração.",
        "Porque a externalização só pode ser usada após dez sessões completas de mapeamento estrutural de fronteiras.",
        "Porque desconstruir contextos socioculturais enfraquece a aliança terapêutica ao introduzir temas externos à família.",
        "Porque externalizar mecanicamente sem examinar relações de poder pode apagar responsabilidades éticas ou transformar opressões estruturais em 'monstros' apolíticos."
      ],
      correctIndex: 3,
      explanation: "Na Terapia Narrativa (White, 2007; Freedman & Combs, 1996), externalizar não é fórmula linguística mecânica, mas prática ético-política: aplicá-la sem desconstrução pode tanto desresponsabilizar perpetradores de violência quanto reduzir racismo, machismo ou pobreza a entidades lúdicas desligadas das estruturas reais de poder."
    }
  ]);
})();
