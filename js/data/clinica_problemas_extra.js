(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};

  // =========================================================================
  // 1. Histeria & Conversao Somatica na Psicanalise (24 perguntas: 8F/8M/8D)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["psi-problema-histeria"] = [
    {
      id: "psi-problema-histeria-01",
      difficulty: "facil",
      question: "Qual foi o papel histórico da clínica da histeria no nascimento da psicanálise no final do século XIX?",
      options: [
        "Consolidou o estudo das psicoses graves antes de Freud investigar sonhos e lapsos cotidianos.",
        "Confirmou a teoria da degenerescência neurológica hereditária como causa única das neuroses.",
        "Levou Freud a descobrir o inconsciente dinâmico e a escuta pela fala diante do corpo sintomático.",
        "Originou a técnica da análise de grupo para tratar quadros melancólicos nos hospitais gerais de Viena."
      ],
      correctIndex: 2,
      explanation: "A escuta de pacientes histéricas com Charcot em Paris e Breuer em Viena desafiou a anatomia médica e fundou a psicanálise. Diferente da hipótese da degenerescência neurológica, Freud mostrou que os sintomas expressavam conflitos inconscientes."
    },
    {
      id: "psi-problema-histeria-02",
      difficulty: "facil",
      question: "Qual expressão cunhada por Bertha Pappenheim (Anna O.), paciente de Josef Breuer, simboliza o nascimento da escuta analítica?",
      options: [
        "Cura pela fala ('talking cure') e 'limpeza de chaminé', descrevendo o alívio via verbalização.",
        "Associação dirigida ('circunambulação'), visando amplificar símbolos mitológicos nos sonhos.",
        "Dessensibilização catártica, técnica voltada a parear memórias aversivas com relaxamento físico.",
        "Retificação subjetiva, conceito que designa a passagem da queixa passiva à responsabilidade ética."
      ],
      correctIndex: 0,
      explanation: "Nos 'Estudos sobre a Histeria' (1895), Anna O. batizou o método catártico com Breuer de 'talking cure' e 'chimney-sweeping'. Já 'retificação subjetiva' é formulação lacaniana posterior, e 'circunambulação' pertence à clínica junguiana."
    },
    {
      id: "psi-problema-histeria-03",
      difficulty: "facil",
      question: "Nos 'Estudos sobre a Histeria' (1895), qual célebre formulação de Breuer e Freud sintetiza a origem psíquica dos sintomas histéricos?",
      options: [
        "A histérica sofre principalmente da identificação narcísica com o objeto perdido na melancolia grave.",
        "A histérica sofre principalmente da desfusão pulsional típica da regressão à fase anal-sádica.",
        "A histérica sofre principalmente da foraclusão simbólica que impede o laço com o Grande Outro.",
        "A histérica sofre principalmente de reminiscências carregadas de afeto recalcado não elaborado."
      ],
      correctIndex: 3,
      explanation: "Em 1895, Breuer e Freud mostraram que lembranças traumáticas ou conflitivas recalcadas conservam carga afetiva ativa que irrompe no corpo. Já a identificação narcísica caracteriza a melancolia (1917), e a regressão anal-sádica marca a obsessão."
    },
    {
      id: "psi-problema-histeria-04",
      difficulty: "facil",
      question: "O que define o mecanismo freudiano de 'conversão somática' característico da histeria clássica?",
      options: [
        "A produção de lesão tecidual orgânica mensurável causada por estresse prolongado sem simbolização.",
        "A transposição de um conflito psíquico recalcado em sintoma corporal simbólico sem lesão orgânica.",
        "O desligamento do afeto da ideia recalcada para mantê-la no pensamento como dúvida intelectualizada.",
        "O deslocamento da angústia edípica difusa para um objeto externo específico que pode ser evitado."
      ],
      correctIndex: 1,
      explanation: "Na conversão histérica, o afeto separado da representação incompatível converte-se em sintoma motor ou sensorial sem lesão neurológica. Difere da doença psicossomática (com lesão tecidual real), do isolamento obsessivo e do deslocamento fóbico."
    },
    {
      id: "psi-problema-histeria-05",
      difficulty: "facil",
      question: "Qual contribuição decisiva de Jean-Martin Charcot, no Hospital Salpêtrière, marcou profundamente o jovem Sigmund Freud?",
      options: [
        "Demonstrou regularidade clínica na histeria, afastou o estigma de fraude e descreveu casos em homens.",
        "Substituiu a hipnose pela associação livre em vigília, analisando as resistências na transferência.",
        "Provou que sintomas conversivos seguem rigorosamente a distribuição anatômica dos nervos periféricos.",
        "Classificou a histeria como estrutura neurótica voltada a sustentar o desejo como sempre insatisfeito."
      ],
      correctIndex: 0,
      explanation: "Charcot conferiu dignidade científica à histeria ao demonstrar sua regularidade sob hipnose e a existência de histeria traumática masculina. A associação livre foi criação posterior de Freud, e o desejo insatisfeito é formulação de Lacan."
    },
    {
      id: "psi-problema-histeria-06",
      difficulty: "facil",
      question: "Qual diferença clínica separa o sintoma conversivo histérico da simulação consciente ou do transtorno factício?",
      options: [
        "Na histeria o sintoma surge apenas sob hipnose, enquanto na simulação ocorre em estado de vigília.",
        "Na simulação o conflito é recalcado sem ganho externo, enquanto na histeria há planejamento consciente prévio.",
        "Na histeria o sintoma é involuntário e inconsciente, enquanto na simulação é produzido intencionalmente.",
        "Na histeria exames sempre exibem lesão periférica leve, enquanto na simulação os exames são normais."
      ],
      correctIndex: 2,
      explanation: "Desde Charcot e Freud, a clínica distingue rigorosamente conversão de fingimento: o sujeito histérico sofre involuntariamente uma formação inconsciente real. A simulação envolve fabricação intencional consciente por ganho externo."
    },
    {
      id: "psi-problema-histeria-07",
      difficulty: "facil",
      question: "Qual caso clínico publicado por Freud em 1905 tornou-se referência inaugural sobre a transferência na clínica da histeria?",
      options: [
        "O caso do Homem dos Ratos (Ernst Lanzer), centrado na ambivalência e nos rituais obsessivos.",
        "O caso Dora (Ida Bauer), cuja interrupção precoce revelou o peso da transferência não interpretada.",
        "O caso do Pequeno Hans (Herbert Graf), focado no deslocamento fóbico da angústia de castração.",
        "O caso de Elisabeth von R., centrado no método catártico e na técnica da pressão na testa."
      ],
      correctIndex: 1,
      explanation: "Em 'Fragmento da Análise de um Caso de Histeria' (1905), Dora abandonou o tratamento após onze semanas; Freud reconheceu tardiamente que não interpretara a transferência dirigida a ele. Elisabeth von R. pertence aos 'Estudos' de 1895."
    },
    {
      id: "psi-problema-histeria-08",
      difficulty: "facil",
      question: "No relato de Freud sobre Elisabeth von R. ('Estudos sobre a Histeria'), como o sintoma corporal nas pernas articulava-se à sua história?",
      options: [
        "Expressava um quadro psicossomático autoimune sem ligação associativa com seus conflitos familiares.",
        "Resultava de anulação retroativa diante de pensamentos hostis mágicos contra a saúde da irmã.",
        "Decorria de identificação narcísica melancólica que transformara a perda da irmã em autoacusação.",
        "Simbolizava o conflito afetivo de 'não conseguir dar um passo adiante' nem 'ficar de pé sozinha'."
      ],
      correctIndex: 3,
      explanation: "Elisabeth von R. sofria dores e dificuldade para andar ligadas ao conflito entre cuidar do pai doente e o desejo culpado pelo cunhado após a morte da irmã. O corpo encenava metaforicamente a expressão verbal, distinto da anulação obsessiva."
    },
    {
      id: "psi-problema-histeria-09",
      difficulty: "medio",
      question: "O que Freud designou como 'complacência somática' ao investigar a formação dos sintomas conversivos no caso Dora?",
      options: [
        "A adesão passiva do paciente às prescrições hipnóticas sem manifestação de resistência analítica.",
        "A predisposição de um órgão ou região corporal a emprestar expressão simbólica a um conflito psíquico.",
        "A indiferença afetiva aparente ('bela indiferença') frente à gravidade de uma paralisia instalada no corpo.",
        "A substituição de um sintoma corporal antigo por uma dúvida obsessiva quando o recalque fracassa."
      ],
      correctIndex: 1,
      explanation: "No caso Dora (1905), Freud definiu 'complacência somática' como a participação orgânica ou vivência corporal prévia que oferece um canal físico ao conflito inconsciente. Não se confunde com a 'belle indifférence', que é a reação afetiva ao sintoma."
    },
    {
      id: "psi-problema-histeria-10",
      difficulty: "medio",
      question: "Em seu estudo comparativo de 1893, por que Freud demonstrou que as paralisias histéricas diferem fundamentalmente das paralisias orgânicas?",
      options: [
        "Porque afetam apenas músculos lisos involuntários, poupando completamente membros superiores e inferiores.",
        "Porque produzem atrofia muscular imediata e alteração dos reflexos tendinosos profundos no exame.",
        "Porque decorrem de lesões corticais focais transitórias que não atingem os nervos periféricos distais.",
        "Porque recortam o corpo segundo a anatomia imaginária e cotidiana, ignorando a inervação neurológica."
      ],
      correctIndex: 3,
      explanation: "No artigo de 1893 nos 'Archives de Neurologie', Freud mostrou que a histeria comporta-se como se a neuroanatomia não existisse: a paralisia em 'luva' recobre a representação simbólica da mão, sem seguir trajetos nervosos nem gerar atrofia típica."
    },
    {
      id: "psi-problema-histeria-11",
      difficulty: "medio",
      question: "Na metapsicologia freudiana dos sintomas histéricos, o que diferencia o 'ganho primário' do 'ganho secundário' da doença?",
      options: [
        "O primário reduz intrapsiquicamente a angústia do conflito; o secundário aproveita vantagens externas depois.",
        "O primário decorre de atenção familiar recebida; o secundário corresponde à descarga catártica inicial.",
        "O primário surge apenas na conversão crônica; o secundário define exclusivamente quadros de simulação.",
        "O primário é produzido conscientemente pelo Eu; o secundário resulta da ação punitiva do Superego."
      ],
      correctIndex: 0,
      explanation: "Em Freud, o ganho primário (paraneurótico/intrapsíquico) é o motivo central da formação do sintoma ao evitar o desprazer do conflito recalcado; o ganho secundário consiste nos benefícios relacionais colaterais (cuidados, isenções) obtidos depois."
    },
    {
      id: "psi-problema-histeria-12",
      difficulty: "medio",
      question: "Qual limitação clínica do método catártico sob hipnose levou Freud a desenvolver a regra fundamental da associação livre?",
      options: [
        "A hipnose provocava sistematicamente regressões psicóticas graves nos pacientes vienenses atendidos.",
        "O método catártico impedia a lembrança de cenas infantis, evocando apenas eventos ocorridos na véspera.",
        "Nem todos eram hipnotizáveis, os sintomas retornavam e a hipnose contornava em vez de elaborar resistências.",
        "A técnica hipnótica bloqueava a instalação da transferência positiva, tornando inviável o vínculo psicoterápico."
      ],
      correctIndex: 2,
      explanation: "Freud percebeu nos 'Estudos sobre a Histeria' que a ab-reação sob hipnose suspendia temporariamente as resistências sem trabalhá-las, permitindo o retorno ou deslocamento do sintoma. A associação livre passou a incluir resistência e transferência."
    },
    {
      id: "psi-problema-histeria-13",
      difficulty: "medio",
      question: "Uma paciente relata que sua mão direita 'trava' sempre que precisa assinar contratos da empresa familiar onde se sente explorada, com exames neurológicos normais. Qual é a leitura psicanalítica?",
      options: [
        "Trata-se de isolamento do afeto típico da neurose obsessiva, desconectando a raiva da assinatura contratual.",
        "Trata-se de simulação inconsciente voltada apenas a obter ganho secundário de afastamento trabalhista.",
        "Trata-se de lesão psicossomática incipiente que exige primeiro psicoeducação racional sobre anatomia.",
        "Trata-se de formação de compromisso conversiva que cifra no corpo o conflito entre submissão e recusa."
      ],
      correctIndex: 3,
      explanation: "Na histeria, o sintoma conversivo condensa forças opostas — obedecer à família e recusar a exploração — usando o ato motor de assinar como metáfora somática. Difere do isolamento obsessivo (que opera no pensamento) e da lesão psicossomática."
    },
    {
      id: "psi-problema-histeria-14",
      difficulty: "medio",
      question: "Na releitura estrutural de Jacques Lacan, como se caracteriza a posição típica do sujeito histérico frente ao desejo?",
      options: [
        "Sustenta o desejo como impossível, recorrendo ao controle e ao adiamento para evitar a falta do Outro.",
        "Sustenta o desejo como insatisfeito, mantendo viva a falta para evitar reduzir-se a objeto do Outro.",
        "Recusa a inscrição simbólica da falta mediante foraclusão, respondendo pela certeza delirante no Real.",
        "Busca a satisfação imediata e integral da pulsão para anular definitivamente a divisão subjetiva ($)."
      ],
      correctIndex: 1,
      explanation: "Para Lacan, enquanto o obsessivo defende-se tornando o desejo impossível, a histérica mantém o desejo insatisfeito: preservar uma ponta de insatisfação impede que o desejo se extinga e protege o sujeito de ser reduzido a objeto de gozo do Outro."
    },
    {
      id: "psi-problema-histeria-15",
      difficulty: "medio",
      question: "No caso Dora (1905), o que Freud ilustrou ao analisar os acessos recorrentes de tosse nervosa e afonia da jovem ligados às cenas com o pai e a Sra. K.?",
      options: [
        "A existência de uma única causa traumática linear cuja recordação isolada elimina o sintoma no ato.",
        "A prova clínica de que a conversão somática substitui completamente a atuação das fantasias infantis.",
        "A sobredeterminação do sintoma, na qual múltiplas cadeias associativas e identificações convergem.",
        "A manifestação da compulsão à repetição descrita em 1920 como descarga pura da pulsão de morte."
      ],
      correctIndex: 2,
      explanation: "A sobredeterminação em Freud indica que um sintoma conversivo (como a tosse de Dora) jamais remete a um único fator isolado: ele condensa identificações com o pai, fantasias orais e impasses amorosos em uma mesma manifestação corporal."
    },
    {
      id: "psi-problema-histeria-16",
      difficulty: "medio",
      question: "Por que um sintoma conversivo pode persistir tenazmente na clínica da histeria mesmo quando o analisando afirma querer livrar-se dele?",
      options: [
        "Porque o sintoma funciona como formação de compromisso que satisfaz de modo disfarçado desejo e defesa.",
        "Porque o sintoma resulta de condicionamento respondente imune à fala, exigindo apenas extinção motora.",
        "Porque a histeria envolve déficit de simbolização que impede o sujeito de associar palavras ao corpo.",
        "Porque o ganho secundário consciente supera sempre qualquer sofrimento emocional provocado pela queixa."
      ],
      correctIndex: 0,
      explanation: "Freud demonstrou que o sintoma neurótico não é um defeito sem função: como formação de compromisso, atende parcialmente à moção recalcada e à exigência defensiva, sustentando a resistência inconsciente. O déficit de simbolização é típico de quadros psicossomáticos."
    },
    {
      id: "psi-problema-histeria-17",
      difficulty: "dificil",
      question: "Na releitura lacaniana do sonho da 'Bela Açougueira' (de 'A Interpretação dos Sonhos'), o que exemplifica a identificação histérica?",
      options: [
        "A identificação ao desejo insatisfeito de outra mulher para sustentar o enigma do desejo do Outro.",
        "A identificação narcísica primária ao objeto perdido que converte acusações externas em auto-ódio.",
        "A imitação especular transitória do semelhante no Estádio do Espelho sem implicação simbólica.",
        "A identificação rígida ao Ideal do Eu paterno para suprimir a angústia diante da diferença sexual."
      ],
      correctIndex: 0,
      explanation: "A Bela Açougueira deseja que o marido não lhe dê caviar e identifica-se à amiga magra, preservando seu desejo insatisfeito e interrogando 'o que faz uma mulher ser desejada?'. Difere da identificação narcísica melancólica descrita por Freud em 1917."
    },
    {
      id: "psi-problema-histeria-18",
      difficulty: "dificil",
      question: "Na formalização dos quatro discursos de Jacques Lacan, qual operação define o 'Discurso da Histérica' ($ -> S1)?",
      options: [
        "O saber acumulado (S2) comanda o objeto a para suprimir a divisão do sujeito por normas técnicas.",
        "O significante-mestre (S1) dirige-se ao saber (S2) ocultando a divisão subjetiva sob autoridade plena.",
        "O sujeito dividido ($) interpela o mestre (S1), expõe a falha do poder e o faz produzir saber (S2).",
        "O objeto a ocupa o lugar de agente para causar o desejo do sujeito sem produzir nenhum significante."
      ],
      correctIndex: 2,
      explanation: "No Discurso da Histérica ($ -> S1), o sujeito dividido questiona o mestre exigindo saber sobre seu enigma, mas revela que todo saber (S2) falha em capturar sua verdade (a) — motor que levou Freud a criar a psicanálise. S1->S2 é o Discurso do Mestre."
    },
    {
      id: "psi-problema-histeria-19",
      difficulty: "dificil",
      question: "Na revisão crítica do caso Dora feita posteriormente por Freud e por Lacan ('Intervenção sobre a transferência'), qual ponto cego clínico se evidenciou?",
      options: [
        "Freud subestimou a necessidade de utilizar hipnose regressiva para resgatar a cena original do lago.",
        "Freud forçou o desejo heterossexual pelo Sr. K., subestimando a questão de Dora diante da Sra. K.",
        "Freud interpretou precocemente a transferência negativa, impedindo que a aliança inicial se formasse.",
        "Freud ignorou a presença de lesão laríngea orgânica que explicava integralmente os episódios de afonia."
      ],
      correctIndex: 1,
      explanation: "Em notas tardias de Freud e na releitura de Lacan (1951), destaca-se que Freud insistiu no amor de Dora pelo Sr. K., perdendo de vista o fascínio identificatório pela Sra. K. ('o que faz dela objeto do desejo do pai?') e a transferência não manejada."
    },
    {
      id: "psi-problema-histeria-20",
      difficulty: "dificil",
      question: "Na clínica estrutural lacaniana, qual questão inconsciente fundamental organiza a neurose histérica em contraste com a neurose obsessiva?",
      options: [
        "A questão sobre a existência ('estou vivo ou estou morto?'), centrada no tempo e na dívida simbólica.",
        "A questão sobre a realidade objetiva ('o mundo externo é real ou projetado?'), típica da paranoia.",
        "A questão sobre a lei moral ('como anular a culpa diante do mestre morto?'), típica dos rituais.",
        "A questão sobre o sexo e a feminilidade ('sou homem ou mulher?', 'o que quer o Outro de mim?')."
      ],
      correctIndex: 3,
      explanation: "Lacan formula que a neurose histérica interroga a diferença sexual e o enigma da feminilidade ('o que é ser mulher?'), enquanto a questão da existência ('estou vivo ou morto?') e da dívida diante do mestre morto estruturam a neurose obsessiva."
    },
    {
      id: "psi-problema-histeria-21",
      difficulty: "dificil",
      question: "Em 'Fantasias Histéricas e sua Relação com a Bissexualidade' (1908), como Freud articulou a bissexualidade psíquica aos ataques histéricos?",
      options: [
        "Mostrou que ataques histéricos reproduzem literalmente uma memória fotográfica única sem distorções.",
        "Indicou que a fantasia inconsciente só participa de sintomas mentais, nunca de manifestações motoras.",
        "Mostrou que um mesmo ataque pode dramatizar simultaneamente dois papéis conflitantes na fantasia.",
        "Limitou a bissexualidade psíquica a conflitos conscientes de escolha profissional na vida adulta."
      ],
      correctIndex: 2,
      explanation: "No texto de 1908, Freud descreveu casos em que o corpo encena simultaneamente duas posições identificatórias opostas da fantasia inconsciente (por exemplo, agarrar-se com uma mão e repelir com a outra), evidenciando a condensação bissexual."
    },
    {
      id: "psi-problema-histeria-22",
      difficulty: "dificil",
      question: "Na condução clínica com um analisando histérico que ora idealiza o analista como dono do saber ora expõe suas falhas, qual manejo é coerente?",
      options: [
        "Sustentar a escuta sem encarnar o saber absoluto nem disputar poder, implicando o sujeito na queixa.",
        "Assumir a posição de mestre seguro com diagnósticos fechados para conter a angústia transferencial.",
        "Interpretar a crítica como manipulação consciente, exigindo reconhecimento prévio dos avanços feitos.",
        "Validar integralmente a posição de vítima passiva diante do Outro para preservar a transferência boa."
      ],
      correctIndex: 0,
      explanation: "Se o analista responde do lugar de mestre todo-poderoso (S1), convoca a histérica a derrubá-lo; se valida a passividade absoluta, congela a queixa. A ética analítica sustenta a escuta e convida o sujeito a interrogar seu próprio desejo."
    },
    {
      id: "psi-problema-histeria-23",
      difficulty: "dificil",
      question: "O que significa a 'retificação subjetiva' destacada por Lacan a partir de uma intervenção decisiva de Freud no caso Dora?",
      options: [
        "Corrigir objetivamente distorções cognitivas da queixa por meio de evidências lógicas estruturadas.",
        "Convencer o analisando a perdoar os envolvidos na trama familiar para restaurar a harmonia externa.",
        "Restaurar primeiro a função motora afetada via sugestão para somente depois iniciar a escuta verbal.",
        "Deslocar o sujeito da queixa passiva contra o Outro à pergunta sobre sua própria parte na desordem."
      ],
      correctIndex: 3,
      explanation: "Quando Dora denunciou a hipocrisia entre seu pai e o casal K., Freud perguntou-lhe qual era a sua própria participação naquela trama. Essa retificação subjetiva — central nas entrevistas preliminares lacanianas — convoca a responsabilidade pelo desejo."
    },
    {
      id: "psi-problema-histeria-24",
      difficulty: "dificil",
      question: "Como se articulam a abolição do termo 'histeria' nos manuais psiquiátricos recentes (DSM-5-TR) e sua permanência na clínica psicanalítica?",
      options: [
        "A psiquiatria comprovou origem viral nos sintomas funcionais, enquanto a psicanálise mantém o termo.",
        "O DSM fragmentou os sintomas em quadros distintos, enquanto a psicanálise preserva a lógica estrutural.",
        "Os quadros conversivos desapareceram totalmente no século XXI, restando apenas interesse histórico.",
        "A psicanálise dispensa avaliação médica prévia para dores crônicas ao priorizar o diagnóstico estrutural."
      ],
      correctIndex: 1,
      explanation: "O DSM-5-TR redistribuiu os fenômenos em categorias descritivas (Transtorno de Sintomas Neurológicos Funcionais, Dissociativos, Histriônico), removendo o estigma histórico do nome; a psicanálise mantém a histeria como posição subjetiva — sempre respeitando exames médicos prévios."
    }
  ];

  // =========================================================================
  // 2. Neurose Obsessiva na Psicanalise (24 perguntas: 8F/8M/8D)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["psi-problema-obsessiva"] = [
    {
      id: "psi-problema-obsessiva-01",
      difficulty: "facil",
      question: "Qual estudo clínico clássico de Sigmund Freud (1909) tornou-se referência fundadora sobre a dinâmica da neurose obsessiva?",
      options: [
        "O caso Dora (Ida Bauer), que inaugurou a análise dos sintomas conversivos e da transferência.",
        "O caso do Homem dos Ratos (Ernst Lanzer), centrado na ambivalência e nos rituais de dívida.",
        "O caso do Pequeno Hans (Herbert Graf), voltado ao deslocamento fóbico da angústia edípica.",
        "O caso do Presidente Schreber, focado na estrutura paranoica e no retorno delirante no Real."
      ],
      correctIndex: 1,
      explanation: "Em 'Observações sobre um Caso de Neurose Obsessiva' (1909), Freud analisa Ernst Lanzer, o Homem dos Ratos, elucidando ambivalência, onipotência do pensamento e dívida simbólica. Dora (1905) refere-se à histeria e Hans (1909) à fobia."
    },
    {
      id: "psi-problema-obsessiva-02",
      difficulty: "facil",
      question: "Na clínica psicanalítica da neurose obsessiva, qual conflito afetivo estrutura centralmente o vínculo com figuras significativas?",
      options: [
        "Indiferença emocional persistente resultante do desinvestimento completo dos objetos externos.",
        "Idealização unilateral e constante sem registro de hostilidade inconsciente contra o objeto.",
        "Oscilação maníaca entre euforia grandiosa e autodepreciação delirante de base melancólica.",
        "Ambivalência intensa de amor e ódio incidindo simultaneamente sobre o mesmo objeto amado."
      ],
      correctIndex: 3,
      explanation: "Na neurose obsessiva, amor e ódio intensos coexistem voltados ao mesmo objeto (como o pai ou a pessoa amada). Os rituais e escrúpulos buscam proteger o objeto dos impulsos hostis recalcados, distinto da oscilação maníaco-melancólica."
    },
    {
      id: "psi-problema-obsessiva-03",
      difficulty: "facil",
      question: "O que designa o conceito de 'onipotência do pensamento', formulado por Freud a partir do caso do Homem dos Ratos?",
      options: [
        "A crença mágica inconsciente de que pensar ou desejar algo ruim possa produzi-lo na realidade.",
        "A capacidade intelectual elevada de organizar discursos lógicos para neutralizar a angústia.",
        "A convicção delirante psicótica de que forças externas controlam diretamente a mente do sujeito.",
        "O domínio consciente das emoções por meio de técnicas cognitivas de reestruturação de crenças."
      ],
      correctIndex: 0,
      explanation: "No Homem dos Ratos (1909), Freud mostrou que o obsessivo sobrecarga o pensamento com poder mágico: ter uma fantasia agressiva fugaz gera o mesmo terror culposo de ter cometido um crime real. Não se confunde com delírio psicótico de controle."
    },
    {
      id: "psi-problema-obsessiva-04",
      difficulty: "facil",
      question: "Qual mecanismo de defesa típico da neurose obsessiva consiste em executar um gesto ou fórmula mental para tornar 'não ocorrido' um pensamento anterior?",
      options: [
        "Conversão somática, que transpõe a carga afetiva recalcada para sintomas motores ou sensoriais.",
        "Isolamento do afeto, que separa a representação consciente de sua carga emocional correspondente.",
        "Anulação retroativa, que emprega um ato mágico oposto para apagar o efeito do pensamento temido.",
        "Identificação projetiva, que expulsa partes intoleráveis do self para controlar o objeto externo."
      ],
      correctIndex: 2,
      explanation: "Descrita por Freud em 'Inibição, Sintoma e Angústia' (1926), a anulação retroativa ('Ungeschehenmachen') funciona como magia negativa: um ritual contrário tenta desfazer um pensamento hostil. Já o isolamento desconecta ideia e emoção."
    },
    {
      id: "psi-problema-obsessiva-05",
      difficulty: "facil",
      question: "Como opera o mecanismo de defesa denominado 'isolamento do afeto' na economia psíquica da neurose obsessiva?",
      options: [
        "Produz amnésia total da cena conflituosa, apagando a lembrança da memória consciente do sujeito.",
        "Converte a angústia em sintoma físico localizado segundo a anatomia imaginária do corpo erógeno.",
        "Substitui o impulso hostil por uma gentileza exagerada e meticulosidade moral voltada ao objeto.",
        "Desliga a ideia consciente de sua carga afetiva e associativa, permitindo relatá-la com frieza."
      ],
      correctIndex: 3,
      explanation: "Diferente da amnésia comum na histeria, o obsessivo recorda o conteúdo perturbador, mas o isola de seu afeto e de suas conexões, narrando-o de modo seco e intelectualizado (Freud, 1926). A troca pelo oposto exagerado é a formação reativa."
    },
    {
      id: "psi-problema-obsessiva-06",
      difficulty: "facil",
      question: "Que traço do Superego caracteriza de modo marcante o sofrimento clínico na neurose obsessiva segundo a segunda tópica freudiana?",
      options: [
        "Um Superego enfraquecido que permite atuações impulsivas frequentes com reduzido remorso moral.",
        "Um Superego hipersevero e legalista que pune desejos inconscientes com sentimento crônico de culpa.",
        "Um Superego ausente, substituído por vozes alucinatórias externas características da estrutura psicótica.",
        "Um Superego fundido ao Ideal do Eu em euforia constante, típico dos episódios de triunfo maníaco."
      ],
      correctIndex: 1,
      explanation: "Em 'O Ego e o Id' (1923), Freud mostrou que na neurose obsessiva o Superego atua com crueldade implacável contra o Eu, tratando fantasias hostis inconscientes como crimes reais e mantendo intensa culpa e escrúpulos morais."
    },
    {
      id: "psi-problema-obsessiva-07",
      difficulty: "facil",
      question: "Quando um sujeito excessivamente gentil, solícito e escrupuloso mantém sob controle impulsos hostis e sádicos inconscientes, qual defesa está ativa?",
      options: [
        "Sublimação, que canaliza a energia pulsional para criações artísticas e científicas valorizadas.",
        "Anulação retroativa, que executa um segundo ato ritual para apagar magicamente um ato anterior.",
        "Formação reativa, que hipertrofia na consciência a atitude moralmente oposta ao impulso temido.",
        "Deslocamento fóbico, que transfere o perigo edípico interno para um objeto externo evitável."
      ],
      correctIndex: 2,
      explanation: "Na formação reativa, um impulso anal-sádico ou agressivo inaceitável é contido pela acentuação rígida do traço oposto (polidez extrema, limpeza rígida, escrúpulo). Difere da sublimação, que é uma defesa madura e flexível sem rigidez."
    },
    {
      id: "psi-problema-obsessiva-08",
      difficulty: "facil",
      question: "De que modo a dúvida obsessiva interfere na relação do sujeito com escolhas e atos cotidianos na leitura psicanalítica?",
      options: [
        "Paralisa o ato e alimenta a procrastinação, pois decidir implica perda, castração e encontro com o desejo.",
        "Estimula decisões impulsivas rápidas para aliviar imediatamente a incerteza sem ponderar riscos.",
        "Manifesta-se como certeza delirante inabalável de culpa que dispensa qualquer verificação racional.",
        "Resulta de déficit neurológico primário da memória de trabalho que impede recordar escolhas feitas."
      ],
      correctIndex: 0,
      explanation: "Na clínica freudiana e lacaniana, a dúvida obsessiva suspende o ato porque escolher exige renunciar a alternativas e assumir a própria divisão. Diferentemente da certeza psicótica, o obsessivo oscila interminavelmente entre 'sim' e 'não'."
    },
    {
      id: "psi-problema-obsessiva-09",
      difficulty: "medio",
      question: "No caso do Homem dos Ratos, ele retirou uma pedra da estrada para proteger a carruagem da amada e logo voltou para recolocá-la. O que revela esse ato em dois tempos?",
      options: [
        "A expressão clínica da ambivalência afetiva e da anulação retroativa num sintoma de estrutura bifásica.",
        "Um exemplo de amnésia dissociativa histérica em que o sujeito esquece o primeiro movimento que realizou.",
        "Uma manifestação de deslocamento fóbico em que a pedra substitui simbolicamente a figura da amada.",
        "Um ritual de formação reativa pura que elimina completamente a presença de hostilidade inconsciente."
      ],
      correctIndex: 0,
      explanation: "Freud (1909) analisou o ato bifásico da pedra como retrato preciso da neurose obsessiva: o primeiro tempo expressa o cuidado amoroso e o segundo o desfaz, deixando irromper a hostilidade ambivalente sob a forma de escrúpulo absurdo."
    },
    {
      id: "psi-problema-obsessiva-10",
      difficulty: "medio",
      question: "Como atua o mecanismo de 'deslocamento para detalhes mínimos' na manutenção dos sintomas obsessivos segundo Freud?",
      options: [
        "Transfere o conflito psíquico recalcado diretamente para um órgão corporal por complacência somática.",
        "Projeta traços hostis do próprio Eu sobre figuras de autoridade externas sem gerar autorrecriminação.",
        "Desvia a intensa carga afetiva de um conflito central para minúcias triviais que absorvem a atenção.",
        "Canaliza a angústia de castração para atividades intelectuais criativas livres de sofrimento clínico."
      ],
      correctIndex: 2,
      explanation: "Desde 'As Neuropsicoses de Defesa' (1894), Freud mostrou que na obsessão o afeto liga-se falsamente a representações secundárias: um conflito grave (como hostilidade ao pai) encobre-se sob tortura obsessiva por uma vírgula ou simetria."
    },
    {
      id: "psi-problema-obsessiva-11",
      difficulty: "medio",
      question: "Na direção clínica da neurose obsessiva, por que o analista evita entrar em debates lógicos ou oferecer garantias racionais para aplacar a dúvida do analisando?",
      options: [
        "Porque o paciente obsessivo possui dificuldade cognitiva para acompanhar argumentos lógicos extensos.",
        "Porque a técnica analítica proíbe qualquer pontuação verbal antes do terceiro ano de tratamento.",
        "Porque oferecer certezas racionais produz remissão rápida demais e impede o surgimento da transferência.",
        "Porque argumentar no terreno da certeza alimenta a ruminação defensiva e reforça o circuito da dúvida."
      ],
      correctIndex: 3,
      explanation: "A dúvida obsessiva não se dissolve pela lógica: cada reasseguramento do analista gera um novo 'e se...?' e mantém o sujeito defendido de seu afeto e desejo. A escuta visa intervir sobre o isolamento e a posição subjetiva por trás do controle."
    },
    {
      id: "psi-problema-obsessiva-12",
      difficulty: "medio",
      question: "Em contraste com a histeria (cujo palco privilegiado é a conversão no corpo), onde Freud situa preferencialmente o cenário do sintoma obsessivo?",
      options: [
        "Na cisão psicótica do mundo externo, produzindo fenômenos elementares e certeza delirante persecutória fixa.",
        "No plano do pensamento e dos atos compulsivos, via ideias intrusivas, dúvidas, escrúpulos e cerimoniais.",
        "Na incorporação narcísica do objeto perdido no Eu, resultando em recusa alimentar e autodepreciação.",
        "Na criação de um objeto externo evitável que circunscreve espacialmente a angústia difusa do sujeito."
      ],
      correctIndex: 1,
      explanation: "Enquanto a histeria faz o 'salto para o somático', a neurose obsessiva mantém a batalha no território psíquico do pensamento e dos rituais (Freud, 1894–1926). A incorporação do objeto marca a melancolia, e o objeto evitável define a fobia."
    },
    {
      id: "psi-problema-obsessiva-13",
      difficulty: "medio",
      question: "Qual organização libidinal infantil Freud associou em 1913 ('A Disposição à Neurose Obsessiva') à regressão típica desse quadro e aos traços de controle e retenção?",
      options: [
        "A fase oral primária, centrada na incorporação fusional e na dependência imediata do seio.",
        "A fase fálica-edípica intacta, sem recuo libidinal diante da ameaça simbólica da castração.",
        "A fase anal-sádica, marcada pelas polaridades controle/descontrole, retenção, ordem e crueldade.",
        "O período de latência escolar, caracterizado pela sublimação plena das pulsões sexuais infantis iniciais."
      ],
      correctIndex: 2,
      explanation: "Em 1913, Freud vinculou a neurose obsessiva à regressão defensiva da fase fálica para a organização anal-sádica, reativando temas de domínio, teimosia, parcimônia, limpeza/sujeira e sadismo — ao passo que a melancolia envolve regressão oral."
    },
    {
      id: "psi-problema-obsessiva-14",
      difficulty: "medio",
      question: "Na clínica estrutural lacaniana, qual estratégia define a relação típica do neurótico obsessivo com o próprio desejo?",
      options: [
        "Sustenta o desejo como impossível, adiando escolhas e impondo condições para não encarar a falta.",
        "Sustenta o desejo como insatisfeito, mantendo a queixa aberta para provocar o saber do mestre (S1).",
        "Realiza impulsivamente toda moção pulsional sem mediação simbólica para eliminar a divisão do sujeito.",
        "Desloca o desejo exclusivamente para um significante fóbico externo que funciona como placa giratória."
      ],
      correctIndex: 0,
      explanation: "Para Lacan, enquanto a histeria mantém o desejo insatisfeito, o obsessivo defende-se do desejo (próprio e do Outro) tornando-o impossível: adia o encontro, burocratiza a vida e transforma desejo em obediência meticulosa à demanda."
    },
    {
      id: "psi-problema-obsessiva-15",
      difficulty: "medio",
      question: "Um analisando preenche toda a sessão com um relatório cronológico exaustivo e sem pausas de sua semana, impedindo qualquer brecha de fala. Como a psicanálise lê esse estilo?",
      options: [
        "Como indicador de elaboração concluída, demonstrando alto domínio racional sobre o inconsciente.",
        "Como defesa obsessiva de controle e intelectualização para neutralizar o imprevisto e anular o Outro.",
        "Como expressão de transferência erótica histérica voltada a seduzir e desestabilizar o analista.",
        "Como sintoma de pensamento acelerado maníaco incompatível com a escuta clínica psicanalítica."
      ],
      correctIndex: 1,
      explanation: "O discurso linear, hiperdetalhado e sem frestas funciona frequentemente na neurose obsessiva como blindagem contra os tropeços da associação livre, o afeto e a intervenção do analista — atualizando na transferência o controle do Outro."
    },
    {
      id: "psi-problema-obsessiva-16",
      difficulty: "medio",
      question: "Na leitura psicanalítica, por que a procrastinação crônica do obsessivo ultrapassa uma simples dificuldade de organização do tempo?",
      options: [
        "Porque decorre exclusivamente de reforçamento negativo imediato diante de tarefas escolares aversivas.",
        "Porque indica incapacidade cognitiva de estimar prazos reais ou construir agendas estruturadas.",
        "Porque resulta de identificação narcísica melancólica que elimina o investimento libidinal no mundo.",
        "Porque adiar o ato preserva a ilusão de controle, suspende o desejo e evita a perda implícita na escolha."
      ],
      correctIndex: 3,
      explanation: "Na psicanálise, procrastinar na neurose obsessiva é um modo de congelar o tempo e esperar indefinidamente (a 'morte do mestre' em Lacan) para não pagar o preço simbólico da castração envolvida em escolher e agir. O reforçamento negativo é leitura comportamental."
    },
    {
      id: "psi-problema-obsessiva-17",
      difficulty: "dificil",
      question: "No caso do Homem dos Ratos, a dívida labiríntica pelo pagamento do pincenê tornou-se insolúvel. O que Lacan destacou em 'O Mito Individual do Neurótico' sobre essa trama?",
      options: [
        "Ela demonstrava apenas uma fobia específica de autoridades militares desencadeada por trauma bem recente.",
        "Ela provava a atuação exclusiva do complexo de inferioridade adleriano frente aos colegas de tropa.",
        "Ela refletia uma falha de memória operacional induzida pelo uso excessivo de defesas de repressão.",
        "Ela reeditava no sintoma a dívida simbólica insolúvel herdada da história de jogo e casamento do pai."
      ],
      correctIndex: 3,
      explanation: "Lacan mostrou que o circuito impossível montado por Ernst Lanzer para pagar o pincenê repetia estruturalmente a dívida de jogo impaga do pai e seu casamento por interesse — condensada na cadeia significante Ratten (ratos), Raten (prestações) e heiraten (casar)."
    },
    {
      id: "psi-problema-obsessiva-18",
      difficulty: "dificil",
      question: "Em 'O Ego e o Id' (1923), como Freud explica metapsicologicamente a severidade extraordinária do Superego na neurose obsessiva?",
      options: [
        "Pela fusão harmônica entre Eros e pulsão de morte, que fortalece a sublimação moral do sujeito.",
        "Pela regressão anal-sádica com desfusão pulsional, liberando agressividade assumida pelo Superego.",
        "Pela identificação narcísica com o objeto perdido que volta integralmente o sadismo contra o corpo.",
        "Pela ausência de recalque primário, deixando o Eu exposto diretamente às exigências do mundo externo."
      ],
      correctIndex: 1,
      explanation: "Em 1923, Freud explicou que a regressão defensiva à fase anal-sádica promove desfusão pulsional: o componente sádico-destrutivo liberado é apropriado pelo Superego, que atormenta o Eu com culpa implacável. A identificação ao objeto perdido é a via da melancolia."
    },
    {
      id: "psi-problema-obsessiva-19",
      difficulty: "dificil",
      question: "O que significa afirmar, na clínica lacaniana, que o neurótico obsessivo tende a 'anular a falta do Outro' ou se relacionar com um 'Outro morto'?",
      options: [
        "Para conter a angústia diante do desejo enigmático do Outro, ele o reduz a regras e demandas previsíveis.",
        "Ele nega a realidade biológica da morte, desenvolvendo delírios de imortalidade física na idade adulta.",
        "Ele rompe definitivamente todos os vínculos sociais por meio de cortes emocionais irreversíveis.",
        "Ele projeta vozes persecutórias de ancestrais falecidos que lhe ordenam rituais de purificação."
      ],
      correctIndex: 0,
      explanation: "O desejo do Outro é imprevisível e revela sua falta. Para não se angustiar diante desse enigma, o obsessivo transforma o desejo do Outro em demanda calculável (dever, regra, serviço impecável), 'mortificando' o Outro para mantê-lo sob controle."
    },
    {
      id: "psi-problema-obsessiva-20",
      difficulty: "dificil",
      question: "Em 'Inibição, Sintoma e Angústia' (1926), qual refinamento metapsicológico Freud introduziu sobre as defesas na neurose obsessiva em relação à histeria?",
      options: [
        "Concluiu que na neurose obsessiva não ocorre recalque algum, operando apenas a formação reativa.",
        "Afirmou que o recalque obsessivo gera sempre amnésia muito mais profunda do que o recalque na histeria.",
        "Mostrou que 'defesa' é o gênero amplo e que a obsessão apoia-se em regressão, isolamento e anulação.",
        "Substituiu o conceito de defesa pelo de condicionamento aversivo como explicação dos cerimoniais."
      ],
      correctIndex: 2,
      explanation: "Em 1926, Freud restaurou 'defesa' como conceito abrangente do qual o recalque é uma modalidade específica: enquanto a histeria privilegia o recalque com conversão, a neurose obsessiva destaca-se pela regressão anal-sádica, isolamento e anulação retroativa."
    },
    {
      id: "psi-problema-obsessiva-21",
      difficulty: "dificil",
      question: "Como Freud descreveu o fenômeno da 'erotização do pensamento' na dinâmica clínica da neurose obsessiva?",
      options: [
        "Como o surgimento exclusivo de sonhos eróticos manifestos sem relação com conflitos da vigília.",
        "Como o investimento pulsional do próprio pensar e duvidar, que substitui o ato e gera gozo oculto.",
        "Como a substituição da associação livre por impulsos sexuais públicos desprovidos de censura moral.",
        "Como a incapacidade defensiva de realizar leituras abstratas ou tarefas intelectuais complexas."
      ],
      correctIndex: 1,
      explanation: "Na neurose obsessiva, o pensamento substitui a ação e recebe sobrecarga libidinal: ruminar, calcular e duvidar infinitamente carregam um prazer sofrido (gozo encoberto) que explica a dificuldade de abandonar o circuito obsessivo."
    },
    {
      id: "psi-problema-obsessiva-22",
      difficulty: "dificil",
      question: "Na clínica lacaniana da neurose obsessiva, qual função técnica pode cumprir o manejo do tempo (escansão ou corte da sessão) diante de um discurso interminável?",
      options: [
        "Padronizar todas as sessões em cinco minutos fixos para acelerar a extinção dos rituais mentais.",
        "Punir o analisando quando ele resiste a falar diretamente sobre traumas infantis da fase anal.",
        "Evitar a instalação da transferência, impedindo que o paciente atribua saber ao lugar do analista.",
        "Quebrar a cronometragem defensiva de controle e fazer ressoar um significante enigmático na fala."
      ],
      correctIndex: 3,
      explanation: "Quando empregada com rigor ético e clínico (jamais por pressa ou capricho), a escansão interrompe a tentativa obsessiva de anestesiar a sessão em relatos cronometrados, destacando um ponto de vacilação onde emerge o sujeito do inconsciente."
    },
    {
      id: "psi-problema-obsessiva-23",
      difficulty: "dificil",
      question: "Qual distinção estrutural diferencia a culpa e a dúvida na neurose obsessiva da culpa delirante na melancolia psicótica ou na paranoia?",
      options: [
        "Na neurose obsessiva não existe sofrimento subjetivo, enquanto na psicose a dúvida é incessante.",
        "Na neurose obsessiva o quadro evolui obrigatoriamente para paranoia crônica após a meia-idade.",
        "Na obsessão predominam egodistonia, divisão subjetiva e dúvida, preservando o laço simbólico.",
        "Na psicose melancólica a culpa é sempre reconhecida como absurda pelo paciente, diferente do obsessivo."
      ],
      correctIndex: 2,
      explanation: "Na neurose obsessiva, as ideias intrusivas são vividas como estranhas ao Eu (egodistônicas) e envoltas em dúvida atormentadora, mantendo o laço simbólico com a realidade — em contraste com a certeza delirante inabalável das estruturas psicóticas."
    },
    {
      id: "psi-problema-obsessiva-24",
      difficulty: "dificil",
      question: "Por que Freud comparou os cerimoniais da neurose obsessiva a uma 'religião privada' em seu ensaio de 1907 ('Atos Obsessivos e Práticas Religiosas')?",
      options: [
        "Porque os rituais solitários funcionam como atos expiatórios mágicos para aplacar culpa e punições.",
        "Porque a neurose obsessiva surge apenas em sujeitos educados sob dogmas religiosos muito rígidos.",
        "Porque os sintomas obsessivos reproduzem coletivamente liturgias públicas compartilhadas em comunidade.",
        "Porque o tratamento analítico exige distinguir primeiro a neurose obsessiva estrutural do TOC clínico."
      ],
      correctIndex: 0,
      explanation: "Em 1907, Freud aproximou os cerimoniais obsessivos de ritos expiatórios privados marcados por escrúpulos, sentimento de culpa e medidas mágicas de proteção contra calamidades temidas — diferindo da religião por seu caráter solitário e idiossincrático."
    }
  ];

  // =========================================================================
  // 3. Procrastinacao & Mudanca de Habitos na Analise do Comportamento (24: 8F/8M/8D)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["beh-problema-habitos"] = [
    {
      id: "beh-problema-habitos-01",
      difficulty: "facil",
      question: "Na Análise do Comportamento, qual contingência explica de modo mais direto a manutenção imediata da procrastinação frente a uma tarefa difícil?",
      options: [
        "Punição positiva imediata, pois o alívio sentido ao checar o celular suprime a frequência de adiar.",
        "Extinção operante, pois a tarefa aversiva perde automaticamente seu valor assim que a pessoa se distrai dela.",
        "Condicionamento respondente puro, sem participação de consequências operantes selecionando o adiamento.",
        "Reforçamento negativo, pois adiar a tarefa remove ou reduz imediatamente o desconforto aversivo ligado a ela."
      ],
      correctIndex: 3,
      explanation: "Pela análise funcional (Skinner, 1953; Steel, 2007), iniciar tarefas difíceis gera desconforto aversivo; fugir ou esquivar-se delas produz alívio imediato, fortalecendo o adiamento por reforçamento negativo. Punição reduziria a frequência, e não a manteria."
    },
    {
      id: "beh-problema-habitos-02",
      difficulty: "facil",
      question: "Em 'Science and Human Behavior' (1953), como B. F. Skinner reformula o conceito de 'autocontrole' na Análise do Comportamento?",
      options: [
        "Como um traço intrapsíquico de força de vontade que vence estímulos ambientais sem alterá-los.",
        "Como a emissão de uma resposta controladora ambiental que altera a probabilidade da resposta controlada.",
        "Como o uso sistemático de punição positiva autoinfligida sempre que uma meta diária não é cumprida.",
        "Como o bloqueio cognitivo automático de impulsos mediado apenas por regras verbais sobre o futuro."
      ],
      correctIndex: 1,
      explanation: "Skinner (1953) rejeitou a 'força de vontade' mentalista e definiu autocontrole como resposta controladora (ex.: deixar o celular em outro cômodo) que altera variáveis ambientais para mudar a resposta controlada (estudar). Autopunição eleva a esquiva."
    },
    {
      id: "beh-problema-habitos-03",
      difficulty: "facil",
      question: "Deixar o tênis de corrida ao lado da cama na noite anterior e guardar o videogame num armário fechado exemplifica qual estratégia comportamental?",
      options: [
        "Extinção respondente clássica pela apresentação repetida do estímulo sem o reforçador primário.",
        "Punição negativa por custo de resposta social, retirando um reforçador após comportamento indesejado.",
        "Controle de estímulos, rearranjando sinais antecedentes e esforço físico para guiar as escolhas.",
        "Desensibilização sistemática por inibição recíproca, pareando exercício com relaxamento profundo."
      ],
      correctIndex: 2,
      explanation: "No controle de estímulos (Skinner, 1953; Martin & Pear, 2019), organizam-se os antecedentes para reduzir o atrito do hábito desejado e elevar o custo de resposta da distração. Diferente de punição negativa, atua antes da resposta ocorrer."
    },
    {
      id: "beh-problema-habitos-04",
      difficulty: "facil",
      question: "Por que a modelagem por microetapas (aproximações sucessivas) favorece o início de um hábito difícil, como redigir um trabalho extenso?",
      options: [
        "Porque reforça passos pequenos e viáveis, reduzindo a aversividade inicial e construindo o repertório.",
        "Porque exige retenção do reforço até a entrega final, fortalecendo a tolerância a atrasos muito longos.",
        "Porque utiliza esquema de intervalo fixo, acelerando o ritmo de escrita apenas na véspera do prazo.",
        "Porque substitui o contato com contingências reais por visualização imaginária sem custo comportamental."
      ],
      correctIndex: 0,
      explanation: "A modelagem (shaping) fortalece aproximações sucessivas (abrir o arquivo, escrever cinco linhas), diminuindo a aversividade que dispara a esquiva (Steel, 2007). Reter reforço até o final agrava o desconto pelo atraso e favorece o adiamento."
    },
    {
      id: "beh-problema-habitos-05",
      difficulty: "facil",
      question: "O que caracteriza o procedimento de 'automonitoramento' em programas analítico-comportamentais de mudança de hábitos?",
      options: [
        "Aplicar autocrítica severa após cada deslize para enfraquecer a probabilidade de novas recaídas.",
        "Observar e registrar sistematicamente o comportamento-alvo, seus antecedentes e suas consequências.",
        "Comparar a frequência dos próprios hábitos com metas coletivas para gerar pressão social externa.",
        "Interromper qualquer registro escrito após a primeira semana para evitar dependência de dicas visuais."
      ],
      correctIndex: 1,
      explanation: "Em Martin & Pear (2019), o automonitoramento coleta linha de base objetiva de antecedentes, respostas e consequências (ABC), embasando ajustes funcionais. Diferente da autocrítica punitiva, observa o comportamento como dado neutro para calibrar contingências."
    },
    {
      id: "beh-problema-habitos-06",
      difficulty: "facil",
      question: "Na instalação e manutenção de hábitos saudáveis, qual distinção separa o reforçamento arbitrário do reforçamento natural?",
      options: [
        "O arbitrário reduz a frequência do hábito problemático, enquanto o natural sempre aplica punição leve.",
        "O arbitrário ocorre apenas em esquemas de razão variável, enquanto o natural exige reforçamento contínuo fixo.",
        "O arbitrário decorre da própria execução da atividade, enquanto o natural depende de prêmios externos.",
        "O arbitrário é adicionado artificialmente ao hábito; o natural decorre intrinsecamente da própria prática."
      ],
      correctIndex: 3,
      explanation: "Reforçadores arbitrários (como um prêmio combinado ou pontos num aplicativo) auxiliam a partida inicial, mas hábitos duradouros dependem de transição para reforçadores naturais intrínsecos à prática (vigor físico, domínio, alívio real)."
    },
    {
      id: "beh-problema-habitos-07",
      difficulty: "facil",
      question: "Por que a autocrítica punitiva severa ('sou um fracasso por procrastinar de novo') frequentemente agrava o ciclo da procrastinação?",
      options: [
        "Porque eleva a aversividade ligada à tarefa, fortalecendo ainda mais a fuga e a esquiva imediata.",
        "Porque gera saciação do reforçador natural, eliminando o valor da conclusão futura da atividade.",
        "Porque transforma o comportamento de estudar em esquema de razão variável altamente resistente.",
        "Porque produz extinção operante imediata das distrações concorrentes sem ensinar alternativa útil."
      ],
      correctIndex: 0,
      explanation: "Pela análise do controle aversivo (Skinner, 1953), punir-se com vergonha e culpa torna o contexto da tarefa ainda mais aversivo, intensificando o reforço negativo obtido ao fugir dela. Em vez de disciplinar, a autopunição realimenta a esquiva."
    },
    {
      id: "beh-problema-habitos-08",
      difficulty: "facil",
      question: "Em modificação do comportamento (Martin & Pear, 2019), qual é a função técnica de um 'contrato comportamental'?",
      options: [
        "Estabelecer metas genéricas de mudança de caráter para fortalecer a motivação intrínseca abstrata.",
        "Substituir o controle de estímulos antecedentes por promessas verbais livres de monitoramento ambiental.",
        "Especificar comportamentos-alvo observáveis, critérios claros de cumprimento e contingências pactuadas.",
        "Registrar apenas sanções punitivas crescentes caso o participante falhe em cumprir o hábito planejado."
      ],
      correctIndex: 2,
      explanation: "Contratos comportamentais traduzem intenções vagas em respostas operacionais verificáveis, definindo prazos, registro e consequências combinadas (preferencialmente reforçadoras). Diferem de promessas vagas ou punições unilaterais."
    },
    {
      id: "beh-problema-habitos-09",
      difficulty: "medio",
      question: "Na análise funcional ABC de um estudante que sempre abre redes sociais ao tentar ler artigos densos, qual formulação descreve corretamente A, B e C?",
      options: [
        "A = Falta de vocação acadêmica; B = Traço de preguiça crônica; C = Reprovação no fim do semestre.",
        "A = Celular no outro cômodo; B = Leitura contínua; C = Ausência de estímulo discriminativo na mesa.",
        "A = Artigo denso e fadiga; B = Abrir redes sociais; C = Alívio imediato do tédio e estímulo rápido.",
        "A = Medo de reprovar em meses; B = Ruminar planos futuros; C = Punição positiva imediata pelo docente."
      ],
      correctIndex: 2,
      explanation: "A análise funcional identifica variáveis imediatas observáveis: Antecedente (artigo aversivo e fadiga), Comportamento (abrir redes sociais) e Consequências imediatas (reforço negativo pelo alívio + reforço positivo imediato do feed), não rótulos internos."
    },
    {
      id: "beh-problema-habitos-10",
      difficulty: "medio",
      question: "Segundo George Ainslie (1975) e Howard Rachlin (2000), como o 'desconto hiperbólico' explica escolher mais um episódio hoje em vez de estudar para a prova em um mês?",
      options: [
        "O valor subjetivo de um reforçador cai abruptamente com o atraso, favorecendo o reforço imediato.",
        "Consequências atrasadas mantêm valor constante, mas o cansaço apaga a memória da prova futura.",
        "O desconto do valor é estritamente exponencial, mantendo estável a preferência inicial ao longo do dia.",
        "Reforçadores maiores atrasados sempre exercem maior controle imediato do que reforçadores pequenos."
      ],
      correctIndex: 0,
      explanation: "No desconto hiperbólico (Ainslie, 1975; Rachlin, 2000), a desvalorização não linear pelo atraso faz com que reforçadores pequenos e imediatos superem reforçadores maiores distantes no momento da escolha — diferente do modelo exponencial, que não prevê reversão."
    },
    {
      id: "beh-problema-habitos-11",
      difficulty: "medio",
      question: "Um cliente relata estudar na própria cama e acabar rolando o celular ou cochilando. Sob o princípio de controle de estímulos, qual intervenção é mais coerente?",
      options: [
        "Manter o estudo na cama, mas aumentar a carga de horas noturnas para vencer o sono por habituação.",
        "Reservar a cama para dormir e dedicar uma mesa específica como estímulo discriminativo de estudo.",
        "Assistir a séries e responder mensagens na escrivaninha durante a tarde para torná-la mais agradável.",
        "Usar punição autoverbal toda vez que sentir sono na cama, preservando o mesmo ambiente de leitura."
      ],
      correctIndex: 1,
      explanation: "A cama possui história consolidada como estímulo discriminativo (SD) para descanso e distração. Separar funcionalmente os ambientes fortalece a escrivaninha como SD exclusivo de estudo e protege também o controle de estímulos do sono."
    },
    {
      id: "beh-problema-habitos-12",
      difficulty: "medio",
      question: "Na estruturação de rotinas, como opera o 'encadeamento comportamental' (chaining), frequentemente adaptado na prática como empilhamento de hábitos?",
      options: [
        "Elimina simultaneamente todos os hábitos concorrentes num único dia por extinção operante total.",
        "Impede que dois comportamentos reforçados positivamente ocorram no mesmo período da manhã.",
        "Aplica reforçamento diferencial de baixa taxa para espaçar ao máximo rotinas matinais consecutivas.",
        "Conecta o novo comportamento logo após um elo já estável, que atua como estímulo discriminativo."
      ],
      correctIndex: 3,
      explanation: "No encadeamento (chaining), a conclusão de um comportamento já consolidado (ex.: passar café) atua como reforçador condicionado do elo anterior e estímulo discriminativo (SD) que sinaliza o início do hábito novo (ex.: abrir o caderno de prioridades)."
    },
    {
      id: "beh-problema-habitos-13",
      difficulty: "medio",
      question: "Por que a 'procrastinação produtiva' (organizar pastas ou limpar a mesa em vez de redigir o TCC) mostra-se tão resistente à mudança?",
      options: [
        "Combina reforçamento negativo (fuga do TCC aversivo) com reforçamento positivo imediato de tarefa pronta.",
        "Opera exclusivamente por punição negativa, retirando o prazer de qualquer outra atividade doméstica.",
        "Depende de condicionamento respondente puro, sem entregar consequência reforçadora para o organismo.",
        "Resulta de extinção operante das habilidades de escrita, deixando apenas tarefas manuais disponíveis."
      ],
      correctIndex: 0,
      explanation: "A procrastinação produtiva envolve contingência dupla: alivia imediatamente a ansiedade diante do TCC (R-) e ainda produz sensação visível de competência e dever cumprido (R+). Essa soma torna o comportamento concorrente altamente persistente."
    },
    {
      id: "beh-problema-habitos-14",
      difficulty: "medio",
      question: "Uma cliente manteve caminhadas diárias por duas semanas, mas faltou dois dias por chuva e sobrecarga laboral. Qual manejo analítico-comportamental é mais adequado?",
      options: [
        "Dobrar a duração da caminhada para duas horas no dia seguinte como custo de resposta corretivo.",
        "Suspender o plano até o início do próximo mês para reiniciar a linha de base sem falhas no registro.",
        "Analisar as barreiras antecedentes, adaptar um plano alternativo para chuva e retomar sem punição.",
        "Ignorar as variáveis climáticas e focar apenas em reforçar regras motivacionais antes de dormir."
      ],
      correctIndex: 2,
      explanation: "Na Análise do Comportamento (Martin & Pear, 2019), deslizes são dados experimentais sobre o ambiente, não falhas morais. Mapear antecedentes (chuva, sobrecarga) e programar planos contingentes previne o abandono tipo 'tudo ou nada'."
    },
    {
      id: "beh-problema-habitos-15",
      difficulty: "medio",
      question: "Qual é o efeito funcional de transformar uma meta vaga ('estudar psicologia') em um comportamento operacional ('ler 6 páginas às 19h na escrivaninha')?",
      options: [
        "Elimina a necessidade de qualquer reforçador proximal ou natural após a conclusão da leitura.",
        "Aumenta a rigidez do comportamento governado por regras, bloqueando a sensibilidade às contingências.",
        "Substitui o controle de estímulos físicos pela ativação de operações motivadoras de privação.",
        "Reduz a ambiguidade aversiva da tarefa e fornece estímulos discriminativos claros de início e fim."
      ],
      correctIndex: 3,
      explanation: "Tarefas vagas elevam a aversividade inicial ('por onde começo?') e impedem saber quando houve conclusão reforçável. Operacionalizar local, hora e critério concreto fornece SDs precisos e facilita a entrega de reforço contingente ao esforço."
    },
    {
      id: "beh-problema-habitos-16",
      difficulty: "medio",
      question: "Ativar um aplicativo bloqueador de redes sociais antes de um bloco de 45 minutos de redação ilustra qual operação skinneriana de autocontrole?",
      options: [
        "Extinção respondente pelo contato repetido com notificações silenciosas durante o trabalho focado diário.",
        "Resposta controladora que eleva o custo de resposta físico/digital para o comportamento concorrente.",
        "Esquema de reforçamento de razão variável aplicado ao hábito de checar mensagens no computador.",
        "Punição positiva imediata aplicada toda vez que o estudante perde a atenção durante o parágrafo."
      ],
      correctIndex: 1,
      explanation: "Em Skinner (1953), acionar o bloqueador previamente é uma resposta controladora clássica: modifica o ambiente futuro aumentando o custo de resposta da distração, protegendo o comportamento de escrita sem depender de resistência heroica na hora."
    },
    {
      id: "beh-problema-habitos-17",
      difficulty: "dificil",
      question: "No modelo do desconto hiperbólico (Ainslie, 1975), por que ocorre a 'reversão de preferências' entre planejar treinar às 6h e desligar o alarme na manhã seguinte?",
      options: [
        "Porque o desconto exponencial mantém curvas paralelas que só se invertem durante a privação aguda de sono.",
        "Porque as curvas hiperbólicas se cruzam: na iminência da escolha, o valor do reforçador imediato dispara.",
        "Porque a memória verbal da regra formulada na noite anterior sofre extinção respondente durante o sono.",
        "Porque dormir mais vinte minutos atua como punição negativa que suprime o valor reforçador da saúde."
      ],
      correctIndex: 1,
      explanation: "Diferente do desconto exponencial (cujas curvas não se cruzam), as curvas hiperbólicas de Ainslie (1975) explicam a reversão: à distância domina o reforçador maior/atrasado, mas na proximidade imediata o valor do alívio instantâneo sobe abruptamente."
    },
    {
      id: "beh-problema-habitos-18",
      difficulty: "dificil",
      question: "Por que confiar apenas no comportamento governado por regras ('preciso me exercitar para ter saúde aos 60 anos') costuma falhar sem contato com contingências diretas?",
      options: [
        "Porque adultos escolarizados respondem apenas a consequências imediatas, ignorando instruções verbais.",
        "Porque regras verbais impedem neurologicamente o estabelecimento de estímulos discriminativos físicos.",
        "Porque regras de longo prazo são equivalentes a reflexos incondicionados imunes à modelagem ambiental.",
        "Porque regras sem reforçadores proximais enfraquecem ao competir com esforço e desconforto imediatos."
      ],
      correctIndex: 3,
      explanation: "Regras ajudam a iniciar ações quando consequências naturais são remotas, mas, sem transição para reforçamento proximal ou natural (prazer, socialização, vigor), a regra perde controle frente às contingências aversivas imediatas do esforço."
    },
    {
      id: "beh-problema-habitos-19",
      difficulty: "dificil",
      question: "À luz da Lei da Igualação (Matching Law, Herrnstein), como o contexto de escolhas concorrentes governa a taxa de estudo versus procrastinação?",
      options: [
        "A taxa de estudo depende apenas da privação prévia, independentemente das distrações disponíveis na mesa.",
        "Aumentar o reforçamento das distrações concorrentes eleva proporcionalmente a taxa de estudo por contraste.",
        "A alocação entre estudar e distrair-se é proporcional à taxa, magnitude e imediatismo dos reforços.",
        "Alternativas concorrentes só interferem no comportamento quando o estudante não conhece o prazo final."
      ],
      correctIndex: 2,
      explanation: "A Lei da Igualação de Herrnstein demonstra que nenhum comportamento ocorre isoladamente: a proporção de tempo dedicada ao estudo frente à distração varia em função do valor relativo do reforçamento disponível em cada alternativa concorrente."
    },
    {
      id: "beh-problema-habitos-20",
      difficulty: "dificil",
      question: "Segundo Jack Michael (1982), qual distinção funcional entre Operações Motivadoras (OM) e Estímulos Discriminativos (SD) orienta um plano de hábitos?",
      options: [
        "OMs alteram o valor do reforçador (ex.: cansaço agrava aversividade); SDs sinalizam disponibilidade.",
        "OMs sinalizam quando o reforço está disponível no ambiente; SDs alteram o valor interno do cansaço.",
        "OMs são prêmios arbitrários entregues após a tarefa; SDs correspondem às regras escritas no contrato.",
        "OMs e SDs exercem a mesma função antecedente, diferindo apenas quanto ao esquema intermitente usado."
      ],
      correctIndex: 0,
      explanation: "Michael (1982) diferenciou OM de SD: privação de sono, fome ou estresse atuam como OMs estabelecedoras que elevam a aversividade da tarefa (e o valor do alívio da fuga), enquanto o SD (mesa organizada) sinaliza disponibilidade de reforço."
    },
    {
      id: "beh-problema-habitos-21",
      difficulty: "dificil",
      question: "Na teoria comportamental do autocontrole (Ainslie, 1975; Rachlin, 2000), o que define uma resposta de 'pré-comprometimento' (commitment response)?",
      options: [
        "Aguardar o pico da tentação imediata para testar se a regra verbal resiste sem alterar o ambiente.",
        "Prometer a si mesmo aplicar uma punição dobrada no dia seguinte caso ocorra um episódio de esquiva.",
        "Eliminar qualquer padrão molar de rotina para decidir cada escolha cotidiana de modo totalmente isolado.",
        "Agir antecipadamente, quando o reforço maior domina, restringindo ou encarecendo a escolha impulsiva."
      ],
      correctIndex: 3,
      explanation: "No pré-comprometimento (como Ulisses amarrando-se ao mastro), o sujeito atua antes da reversão de preferências — ex.: agendar estudo em dupla ou pagar aula antecipadamente — restringindo a opção impulsiva. Rachlin ainda destaca padrões molares estáveis."
    },
    {
      id: "beh-problema-habitos-22",
      difficulty: "dificil",
      question: "Por que o perfeccionismo associado à esquiva experiencial mantém procrastinação crônica mesmo em profissionais altamente competentes?",
      options: [
        "Porque o perfeccionismo reduz a sensibilidade a estímulos aversivos durante tarefas de escrita longa.",
        "Porque regras perfeccionistas tornam qualquer rascunho imperfeito aversivo, reforçando fugir do início.",
        "Porque profissionais competentes sofrem saciação rápida de reforçadores naturais após os elogios iniciais.",
        "Porque o perfeccionismo substitui o reforçamento negativo por esquemas fixos de alta taxa produtiva."
      ],
      correctIndex: 1,
      explanation: "Quando autorregras rígidas equiparam um rascunho imperfeito a fracasso ou humilhação, iniciar a tarefa torna-se altamente aversivo (Steel, 2007). Adiar traz alívio imediato (R-) contra o contato com a imperfeição, perpetuando o ciclo."
    },
    {
      id: "beh-problema-habitos-23",
      difficulty: "dificil",
      question: "Na mudança de hábitos (Ferster & Skinner, 1957), por que o reforçamento contínuo (CRF) é útil na aquisição, enquanto esquemas intermitentes e naturais sustentam a manutenção?",
      options: [
        "Porque o CRF acelera a aquisição inicial, mas o reforço intermitente e natural eleva resistência à extinção.",
        "Porque o CRF gera máxima resistência à extinção, enquanto esquemas intermitentes aceleram a aquisição.",
        "Porque esquemas intermitentes impedem a aprendizagem de hábitos novos em adultos com rotina estável.",
        "Porque o reforçamento natural só mantém comportamentos quando combinado a punição positiva semanal."
      ],
      correctIndex: 0,
      explanation: "Conforme Ferster e Skinner (1957), reforçar cada pequena conquista no início (CRF) instala rapidamente o hábito; depois, migrar para reforçamento intermitente e reforçadores naturais confere alta resistência à extinção diante de falhas ocasionais."
    },
    {
      id: "beh-problema-habitos-24",
      difficulty: "dificil",
      question: "O que descreve o 'efeito reativo do automonitoramento' e qual precaução técnica o clínico deve adotar ao empregá-lo na mudança de hábitos?",
      options: [
        "Registrar o hábito piora sempre a taxa do problema por aumentar a atenção aos estímulos distrativos.",
        "O automonitoramento produz mudança permanente isoladamente, dispensando controle de estímulos físicos.",
        "O próprio ato de registrar já tende a alterar o hábito, mas o ganho decai sem ajuste das contingências.",
        "A reatividade ocorre apenas quando outra pessoa monitora o comportamento sob esquema punitivo rígido."
      ],
      correctIndex: 2,
      explanation: "Em modificação do comportamento (Martin & Pear, 2019), observar e anotar o comportamento já gera melhora inicial (reatividade), porém esse efeito costuma esmaecer se não for acoplado a mudanças duradouras em antecedentes e consequências."
    }
  ];

  // =========================================================================
  // 4. Intervencao no TEA com ABA (24 perguntas: 8F/8M/8D)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["beh-problema-tea-aba"] = [
    {
      id: "beh-problema-tea-aba-01",
      difficulty: "facil",
      question: "Qual é o objetivo ético e científico central da Análise do Comportamento Aplicada (ABA) contemporânea no acompanhamento do TEA?",
      options: [
        "Promover autonomia, comunicação funcional, validade social e qualidade de vida respeitando o sujeito.",
        "Alcançar indistinguibilidade comportamental frente a pares neurotípicos suprimindo traços autistas.",
        "Eliminar todas as estereotipias motoras inofensivas antes de iniciar o treino de linguagem funcional diária.",
        "Substituir integralmente a inclusão escolar por ensino exclusivo em mesa com tentativas discretas."
      ],
      correctIndex: 0,
      explanation: "A ABA contemporânea (Cooper, Heron & Heward, 2020) prioriza validade social, comunicação funcional, autonomia e respeito à neurodiversidade. Diferente de práticas históricas superadas, não busca 'normalização' nem suprime stims inofensivos."
    },
    {
      id: "beh-problema-tea-aba-02",
      difficulty: "facil",
      question: "A partir do modelo de Avaliação Funcional de Iwata e colaboradores (1994), quais são as quatro funções clássicas de comportamentos-problema?",
      options: [
        "Punição positiva, punição negativa, extinção respondente e generalização de estímulos antecedentes diretos.",
        "Mando vocal, tato visual, comportamento ecoico e encadeamento intraverbal na comunicação infantil.",
        "Atenção social, fuga ou esquiva de demanda, acesso a tangíveis e reforçamento automático sensorial.",
        "Reforçamento contínuo, razão fixa, intervalo variável e esquema de baixa taxa de respostas motoras."
      ],
      correctIndex: 2,
      explanation: "A avaliação funcional (Iwata et al., 1994; Cooper et al., 2020) agrupa funções mantenedoras em atenção, fuga/esquiva de demanda, acesso a itens/atividades e reforçamento automático. Mando e tato são operantes verbais, não funções-problema."
    },
    {
      id: "beh-problema-tea-aba-03",
      difficulty: "facil",
      question: "Em que consiste o Treino de Comunicação Funcional (FCT — Functional Communication Training) na intervenção em ABA no TEA?",
      options: [
        "Treinar repetição vocal imediata (ecoico) sem considerar a função que mantinha a crise anterior.",
        "Ensinar uma resposta comunicativa acessível que produza o mesmo reforçador do comportamento-problema.",
        "Restringir gestos e pranchas de figuras para aumentar a operação motivadora voltada à fala oral.",
        "Aplicar extinção isolada de atenção até que a criança desenvolva espontaneamente frases verbais completas."
      ],
      correctIndex: 1,
      explanation: "No FCT (Cooper et al., 2020), identifica-se a função do comportamento desafiador e ensina-se uma resposta comunicativa de menor esforço — fala, gestos ou CAA — que acesse o mesmo reforçador, substituindo a crise com segurança."
    },
    {
      id: "beh-problema-tea-aba-04",
      difficulty: "facil",
      question: "O que define o procedimento de DRA (Reforçamento Diferencial de Comportamentos Alternativos) num plano individualizado em ABA?",
      options: [
        "Reforçar apenas a ausência completa do comportamento-problema durante intervalos fixos de tempo seguidos.",
        "Suspender todo reforçamento positivo da sessão sempre que ocorrer uma resposta disruptiva leve.",
        "Entregar reforçadores em intervalos fixos não contingentes independentemente da ação da criança.",
        "Reforçar consistentemente uma resposta alternativa funcional enquanto reduz o reforço do problema."
      ],
      correctIndex: 3,
      explanation: "No DRA, constrói-se repertório reforçando uma alternativa funcional (como pedir ajuda ou pausa) no lugar do comportamento desafiador. Reforçar apenas a ausência por intervalo caracteriza o DRO, e reforço sem contingência é o NCR."
    },
    {
      id: "beh-problema-tea-aba-05",
      difficulty: "facil",
      question: "No ensino de habilidades em ABA, qual é a finalidade técnica do 'esvanecimento de dicas' (prompt fading)?",
      options: [
        "Aumentar gradualmente a ajuda física durante a tarefa para impedir qualquer erro ao longo do ano.",
        "Eliminar todas as ajudas já na primeira tentativa de ensino para testar a autonomia espontânea.",
        "Retirar de forma planejada e gradual as dicas até que a resposta ocorra sob controle natural.",
        "Trocar reforçadores naturais por fichas arbitrárias sempre que a criança completa a atividade."
      ],
      correctIndex: 2,
      explanation: "Prompts garantem sucesso inicial e aprendizagem sem erro, mas o esvanecimento sistemático (Cooper et al., 2020) é planejado desde o primeiro dia para transferir o controle ao estímulo natural e evitar dependência de dica (prompt dependency)."
    },
    {
      id: "beh-problema-tea-aba-06",
      difficulty: "facil",
      question: "Por que a orientação e capacitação parental é considerada um componente central em programas contemporâneos de ABA e NDBIs no TEA?",
      options: [
        "Porque os cuidadores atuam na rotina natural diária, ampliando consistência, vínculo e generalização.",
        "Porque substitui o acompanhamento interdisciplinar por protocolos padronizados aplicados em casa.",
        "Porque crianças autistas aprendem discriminações verbais apenas em interações com familiares diretos.",
        "Porque dispensa o registro sistemático de dados na clínica quando a família pratica no ambiente natural."
      ],
      correctIndex: 0,
      explanation: "Em NDBIs (Schreibman et al., 2015) e ABA (Cooper et al., 2020), treinar cuidadores multiplica oportunidades de comunicação em situações reais de vida, garantindo generalização e validade social — sempre em parceria com a equipe."
    },
    {
      id: "beh-problema-tea-aba-07",
      difficulty: "facil",
      question: "Qual característica define o Ensino em Ambiente Natural (NET) e as Intervenções Comportamentais Desenvolvimentais Naturalísticas (NDBIs)?",
      options: [
        "Aplicação exclusiva de blocos padronizados em mesa com estímulos arbitrários definidos pelo terapeuta.",
        "Eliminação de metas comportamentais mensuráveis para preservar apenas o brincar livre não mediado.",
        "Uso estrito de reforçadores comestíveis arbitrários após cada acerto em ambientes externos abertos.",
        "Aproveitamento da motivação espontânea, brincadeiras e reforçadores naturais para ensinar na rotina."
      ],
      correctIndex: 3,
      explanation: "Sistematizadas por Schreibman et al. (2015), as NDBIs (como ESDM e PRT) e o NET integram rigor da ABA ao desenvolvimento infantil, partindo dos interesses da criança e de reforçadores naturais intrínsecos à brincadeira, mantendo metas claras."
    },
    {
      id: "beh-problema-tea-aba-08",
      difficulty: "facil",
      question: "Uma criança autista balança as mãos (flapping) com entusiasmo ao brincar com trens, sem risco físico nem prejuízo à participação. Qual é a conduta ética em ABA?",
      options: [
        "Implementar DRI imediatamente mantendo as mãos ocupadas para reduzir a visibilidade do movimento.",
        "Respeitar e não intervir para suprimir, pois trata-se de expressão e regulação sensorial inofensiva.",
        "Aplicar bloqueio físico leve seguido de extinção sensorial até a remissão completa da estereotipia motora.",
        "Retirar o brinquedo preferido contingente ao movimento até a criança manter contato visual estável."
      ],
      correctIndex: 1,
      explanation: "A ABA ética contemporânea e informada pela neurodiversidade distingue comportamentos de risco ou barreiras reais de estereotipias (stims) autorregulatórias inofensivas, que não devem ser alvo de supressão nem bloqueio."
    },
    {
      id: "beh-problema-tea-aba-09",
      difficulty: "medio",
      question: "Sempre que recebe exercícios difíceis na escola, um aluno arremessa o lápis e grita; a professora o retira da sala por 15 minutos e ele se acalma. Qual é a hipótese funcional?",
      options: [
        "Acesso a atenção social positiva mediada pelo contato afetivo prolongado com a professora no corredor.",
        "Reforçamento automático sensorial eliciado exclusivamente pelo ruído do lápis batendo no piso.",
        "Acesso a itens tangíveis disponíveis fora da sala independentemente da dificuldade da atividade.",
        "Fuga ou esquiva de demanda acadêmica aversiva mantida por reforçamento negativo imediato."
      ],
      correctIndex: 3,
      explanation: "Na tríplice contingência, o antecedente é a demanda difícil e a consequência imediata é a retirada da tarefa (sair da sala). Remover o estímulo aversivo reforça negativamente gritar e jogar o lápis (função de fuga de demanda)."
    },
    {
      id: "beh-problema-tea-aba-10",
      difficulty: "medio",
      question: "No caso do aluno que grita para escapar de tarefas difíceis, qual intervenção combina corretamente ajustes antecedentes e Treino de Comunicação Funcional (FCT)?",
      options: [
        "Retirar o aluno da sala por mais tempo após cada grito para esgotar a motivação de fuga escolar.",
        "Ajustar o nível da tarefa e ensinar a entregar um cartão de 'ajuda' ou 'pausa', atendendo prontamente.",
        "Impedir qualquer pausa durante o turno inteiro usando contenção verbal até que ele finalize toda a folha.",
        "Entregar um item preferido toda vez que o lápis cair no chão para distrair a atenção da dificuldade."
      ],
      correctIndex: 1,
      explanation: "O FCT substitui a resposta disruptiva por um mando acessível (pedir ajuda ou pausa curta) que cumpre a mesma função (alívio da sobrecarga), somado a modificações antecedentes na demanda. Entregar item após jogar o lápis reforçaria o erro."
    },
    {
      id: "beh-problema-tea-aba-11",
      difficulty: "medio",
      question: "Qual distinção técnica separa o DRI (Reforçamento Diferencial de Comportamento Incompatível) do DRA (Comportamento Alternativo)?",
      options: [
        "O DRI emprega apenas reforçamento negativo, enquanto o DRA utiliza exclusivamente reforçadores sociais diretos.",
        "O DRI reforça a ausência do comportamento por intervalos fixos; o DRA reforça respostas de baixa taxa.",
        "No DRI a resposta reforçada é fisicamente incompatível com o problema; no DRA é funcionalmente alternativa.",
        "No DRA exige-se punição negativa simultânea; no DRI dispensa-se qualquer avaliação funcional prévia."
      ],
      correctIndex: 2,
      explanation: "Tanto DRA quanto DRI reforçam repertórios construtivos, mas no DRI o comportamento reforçado não pode ocorrer fisicamente junto ao problema (ex.: manter mãos ocupadas manipulando objeto vs. bater na cabeça); reforçar ausência por intervalo é DRO."
    },
    {
      id: "beh-problema-tea-aba-12",
      difficulty: "medio",
      question: "Como Ensino por Tentativas Discretas (DTT) e Ensino em Ambiente Natural (NET) se complementam em planos individualizados de ABA?",
      options: [
        "O DTT oferece repetições estruturadas para aquisições específicas; o NET favorece motivação e generalização.",
        "O DTT garante generalização espontânea imediata em casa; o NET serve apenas para avaliação inicial.",
        "O NET dispensa coleta de dados objetivos; o DTT é o único formato compatível com o registro analítico rigoroso.",
        "O DTT ensina apenas habilidades motoras grossas; o NET restringe-se ao treino de linguagem receptiva."
      ],
      correctIndex: 0,
      explanation: "Planos modernos de ABA combinam estratégias sob medida (Cooper et al., 2020; Schreibman et al., 2015): o DTT ajuda em discriminações iniciais com controle claro de estímulos, enquanto NET/NDBIs ampliam espontaneidade e generalização com registro rigoroso."
    },
    {
      id: "beh-problema-tea-aba-13",
      difficulty: "medio",
      question: "Uma criança só inicia a escovação dos dentes após o adulto tocar seu cotovelo ou dizer 'vai!', embora já domine os movimentos. Como se denomina e previne esse padrão?",
      options: [
        "Generalização excessiva de estímulos; previne-se restringindo a prática apenas à pia da clínica.",
        "Dependência de dica (prompt dependency); previne-se com fading sistemático e atraso de tempo (time delay).",
        "Explosão de extinção operante; previne-se aumentando a intensidade da dica física em cada tentativa.",
        "Saciação do reforçador natural; previne-se substituindo o elogio social por ficha arbitrária imediata diária."
      ],
      correctIndex: 1,
      explanation: "A dependência de dica surge quando a resposta fica sob controle do prompt do adulto em vez do estímulo natural (escova/pia). Planejar esvanecimento (fading), time delay e reforçamento diferencial para respostas independentes evita esse impasse."
    },
    {
      id: "beh-problema-tea-aba-14",
      difficulty: "medio",
      question: "Qual é a finalidade clínica da 'avaliação de preferências' (preference assessment) conduzida regularmente em intervenções ABA?",
      options: [
        "Estabelecer o nível de suporte diagnóstico do TEA segundo os critérios psiquiátricos do DSM-5-TR.",
        "Classificar os operantes verbais já adquiridos pela criança em mandos, tatos e respostas intraverbais.",
        "Definir quais atividades recreativas devem ser restringidas para aumentar a disciplina na mesa.",
        "Identificar itens e interações preferidos naquele momento para selecionar potenciais reforçadores eficazes."
      ],
      correctIndex: 3,
      explanation: "Preferências variam por operações motivadoras (saciação/privação) e interesse momentâneo. Avaliações sistemáticas (como estímulos múltiplos sem reposição — MSWO) identificam potenciais reforçadores genuínos; o mapeamento verbal cabe a protocolos como o VB-MAPP."
    },
    {
      id: "beh-problema-tea-aba-15",
      difficulty: "medio",
      question: "No planejamento em ABA, o que caracteriza efetivamente a 'generalização' de uma habilidade comunicativa aprendida em sessão?",
      options: [
        "Emitir a habilidade com diferentes interlocutores, em novos ambientes e materiais, mantendo-a no tempo.",
        "Alcançar 100% de acerto consecutivo em três sessões seguidas na mesma sala com o mesmo aplicador.",
        "Aplicar um currículo idêntico de metas padronizadas para todas as crianças da mesma faixa etária.",
        "Substituir integralmente o uso de gestos ou figuras por vocalizações espontâneas em todas as rotinas diárias."
      ],
      correctIndex: 0,
      explanation: "Em Baer, Wolf & Risley (1968) e Stokes & Baer (1977), generalização envolve transferência entre ambientes, pessoas e estímulos (generalização de estímulos/respostas) além da manutenção temporal — e não apenas acerto isolado na clínica."
    },
    {
      id: "beh-problema-tea-aba-16",
      difficulty: "medio",
      question: "Qual crença equivocada sobre Comunicação Alternativa e Aumentativa (CAA, como PECS ou pranchas digitais) é refutada pelas evidências científicas no TEA?",
      options: [
        "A constatação de que a CAA reduz comportamentos-problema decorrentes de frustração comunicativa.",
        "A diretriz de que a CAA precisa envolver familiares e escola para favorecer a generalização no cotidiano.",
        "A hipótese de que introduzir sistemas de CAA atrasa, substitui ou inibe o surgimento da fala vocal.",
        "O princípio de que o sistema de CAA deve adaptar-se às habilidades motoras e visuais do usuário."
      ],
      correctIndex: 2,
      explanation: "Revisões empíricas em ABA e Fonoaudiologia demonstram consistentemente que a CAA NÃO atrasa nem impede a fala; ao contrário, reduz frustração, consolida mandos funcionais e frequentemente acompanha ou facilita o aumento de vocalizações."
    },
    {
      id: "beh-problema-tea-aba-17",
      difficulty: "dificil",
      question: "No artigo clássico de Stokes e Baer (1977) sobre tecnologia da generalização, por que a postura 'treinar e torcer' (train and hope) é criticada na intervenção em ABA?",
      options: [
        "Porque proíbe o uso de tentativas discretas na fase inicial de aquisição de novas discriminações.",
        "Porque demonstra que habilidades adquiridas em clínica se generalizam sempre sem envolver a família.",
        "Porque esperar transferência automática costuma falhar; é preciso programar exemplares e contingências naturais.",
        "Porque indica que múltiplos exemplares confundem o controle de estímulos durante o ensino infantil."
      ],
      correctIndex: 2,
      explanation: "Stokes e Baer (1977) mostraram que generalização não é subproduto passivo: precisa ser programada ativamente por meio de múltiplos exemplares, estímulos comuns ao cotidiano, treino com mediadores (pais/professores) e contingências naturais."
    },
    {
      id: "beh-problema-tea-aba-18",
      difficulty: "dificil",
      question: "Por que aplicar 'extinção' isolada para comportamentos severos (como autolesão), sem ajustes antecedentes e sem FCT/DRA, envolve sérios riscos clínicos e éticos?",
      options: [
        "Pode provocar explosão de extinção (aumento agudo de intensidade/risco) e sofrimento sem oferecer alternativa.",
        "Impede permanentemente a aprendizagem de habilidades acadêmicas por produzir generalização aversiva.",
        "É ineficaz porque comportamentos mantidos por reforçamento social nunca respondem à suspensão do reforço.",
        "Aumenta imediatamente a dependência de dicas verbais ao retirar o feedback corretivo da tarefa escolar."
      ],
      correctIndex: 0,
      explanation: "Na extinção operante ocorre frequentemente o 'extinction burst' (explosão de extinção), com escalada perigosa de intensidade e variabilidade emocional. Boas práticas éticas priorizam antecedentes, FCT, DRA e segurança em vez de extinção isolada."
    },
    {
      id: "beh-problema-tea-aba-19",
      difficulty: "dificil",
      question: "Na abordagem do Comportamento Verbal (Skinner, 1957; Sundberg & Partington, 1998) aplicada ao TEA, qual diferença separa um 'mando' de um 'tato'?",
      options: [
        "Mando é repetir vocalmente o que o adulto disse; tato é responder a perguntas verbais sem apoio visual.",
        "Mando restringe-se a pedidos em sistemas de CAA; tato restringe-se à nomeação vocal falada espontânea.",
        "Mando é controlado por estímulo visual sob elogio social; tato é controlado por privação com item específico.",
        "Mando é controlado por operação motivadora com reforço específico; tato é controlado por estímulo não verbal."
      ],
      correctIndex: 3,
      explanation: "Em Skinner (1957) e no VB-MAPP (Sundberg), dizer 'água' com sede para recebê-la é mando (controlado por OM, reforçador específico); dizer 'água' ao ver um lago recebendo atenção social é tato (estímulo não verbal, reforço generalizado). Repetir é ecoico."
    },
    {
      id: "beh-problema-tea-aba-20",
      difficulty: "dificil",
      question: "O que define o princípio ético de 'assentimento' (assent) nas práticas contemporâneas de ABA informadas pelo trauma e pela neurodiversidade?",
      options: [
        "A assinatura formal do termo de consentimento pelos responsáveis legais antes da avaliação inicial.",
        "A concordância voluntária e observável da pessoa atendida, ajustando o ensino diante de sinais de recusa.",
        "A dispensa do consentimento parental quando a criança demonstra alto engajamento nos reforçadores.",
        "A obediência rápida a instruções verbais sem sinais de protesto após o esvanecimento total de dicas físicas."
      ],
      correctIndex: 1,
      explanation: "Além do consentimento jurídico dos responsáveis, o assentimento monitora continuamente a participação voluntária e o bem-estar da própria criança/jovem, tratando sinais de retirada de assentimento como comunicação válida para revisar o procedimento."
    },
    {
      id: "beh-problema-tea-aba-21",
      difficulty: "dificil",
      question: "Por que comportamentos de risco mantidos por 'reforçamento automático' (estimulação sensorial) exigem estratégias distintas das usadas para função de atenção social?",
      options: [
        "A própria resposta produz o reforço sem mediação alheia, pedindo enriquecimento ambiental e estímulos seguros.",
        "Ignorar o comportamento em extinção de atenção elimina rapidamente a estimulação sensorial subjacente.",
        "Reforçamento automático indica ausência de variáveis orgânicas ou sensoriais, exigindo apenas treino verbal puro.",
        "Basta entregar reforçadores tangíveis no fim da semana para extinguir respostas mantidas por autorregulação."
      ],
      correctIndex: 0,
      explanation: "Quando o reforço é automático/intrínseco à própria ação, ignorar (extinção de atenção) não interrompe a contingência. Em condutas de risco (ex.: autolesão sensorial), indica-se avaliação médica/sensorial, enriquecimento ambiental e estímulos alternativos seguros."
    },
    {
      id: "beh-problema-tea-aba-22",
      difficulty: "dificil",
      question: "Ao escolher entre hierarquia de dicas 'da maior para a menor' (most-to-least) e 'da menor para a maior' (least-to-most), quando a primeira é geralmente preferida?",
      options: [
        "Quando o aprendiz já domina a resposta com independência e precisa apenas de manutenção espaçada.",
        "Quando o objetivo clínico é preservar permanentemente ajuda física total durante todo o ano letivo.",
        "Na aquisição inicial de habilidades novas ou quando erros repetidos geram frustração e consolidam erros.",
        "Exclusivamente em tarefas acadêmicas abstratas de leitura, sendo contraindicada em habilidades motoras."
      ],
      correctIndex: 2,
      explanation: "A hierarquia most-to-least (dica mais intrusiva inicialmente com fading rápido) fundamenta a aprendizagem sem erro, prevenindo cadeias de erros repetidos e frustração elevada na fase inicial — já least-to-most é mais útil quando a habilidade está emergindo."
    },
    {
      id: "beh-problema-tea-aba-23",
      difficulty: "dificil",
      question: "Entre as sete dimensões clássicas da ABA formuladas por Baer, Wolf e Risley (1968), o que define rigorosamente a dimensão 'Analítica'?",
      options: [
        "Descrever os procedimentos com clareza operacional suficiente para replicação por outro profissional.",
        "Demonstrar empiricamente, por coleta sistemática de dados, relação funcional entre intervenção e mudança.",
        "Selecionar metas comportamentais que melhorem concretamente a qualidade de vida social do indivíduo.",
        "Garantir que todas as intervenções derivem conceitualmente dos princípios básicos da análise experimental."
      ],
      correctIndex: 1,
      explanation: "Em Baer, Wolf & Risley (1968), 'Analítica' exige demonstrar controle experimental/funcional da mudança via dados contínuos. Replicabilidade clara é 'Tecnológica', relevância de vida é 'Aplicada' e vínculo aos princípios é 'Conceitualmente Sistemática'."
    },
    {
      id: "beh-problema-tea-aba-24",
      difficulty: "dificil",
      question: "No FCT, após a resposta comunicativa ser consolidada em reforçamento contínuo (pedir 'pausa' e obtê-la logo), qual etapa viabiliza o plano na rotina real escolar?",
      options: [
        "Retirar o cartão de comunicação definitivamente para verificar se a criança consegue trabalhar sem pausas.",
        "Passar abruptamente para negação total das pausas no segundo dia para testar resistência à extinção.",
        "Manter indefinidamente o reforçamento contínuo de pausas imediatas a cada segundo de atividade acadêmica.",
        "Conduzir o esvanecimento gradual do esquema (schedule thinning), treinando tolerância a breves atrasos."
      ],
      correctIndex: 3,
      explanation: "Embora o reforçamento contínuo imediato seja essencial para instalar o mando comunicativo no FCT, o 'schedule thinning' gradual (com sinais de disponibilidade e atrasos curtos progressivos) torna o plano sustentável na escola e família sem recaída."
    }
  ];

  // =========================================================================
  // 5. Autoestima & Incongruencia do Self no Humanismo (24 perguntas: 8F/8M/8D)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["hum-problema-autoestima"] = [
    {
      id: "hum-problema-autoestima-01",
      difficulty: "facil",
      question: "Na Abordagem Centrada na Pessoa de Carl Rogers (1951, 1961), como a relação entre 'Self real' e 'Self ideal' se conecta à autoestima?",
      options: [
        "A autoestima madura exige manter um Self ideal inatingível para estimular a disciplina cotidiana constante.",
        "O Self real refere-se apenas ao desempenho externo e o Self ideal aos traços biológicos inatos.",
        "Quanto maior o abismo rígido entre Self real e Self ideal, maior a incongruência e o mal-estar.",
        "Rogers substituiu o conceito de Self por padrões de reforçamento social vindos do ambiente."
      ],
      correctIndex: 2,
      explanation: "Rogers (1951, 1961) demonstrou clínica e empiricamente (inclusive com a técnica Q-Sort) que uma discrepância aguda entre o Self percebido e um Self ideal perfeccionista alimenta autocrítica, vergonha e sofrimento; a terapia aproxima ambos com realismo."
    },
    {
      id: "hum-problema-autoestima-02",
      difficulty: "facil",
      question: "O que designa o conceito de 'condições de valor' (conditions of worth) na teoria da personalidade de Carl Rogers (1959)?",
      options: [
        "Critérios internos organísmicos pelos quais o recém-nascido avalia o que nutre seu crescimento.",
        "Exigências externas introjetadas de que só merecemos amor e respeito ao cumprir certos padrões.",
        "Metas vocacionais autotranscendentes escolhidas livremente na fase adulta de autorrealização.",
        "Diretrizes éticas usadas pelo terapeuta para avaliar se o cliente progrediu nas sessões clínicas."
      ],
      correctIndex: 1,
      explanation: "Segundo Rogers (1959), quando cuidadores oferecem afeto apenas de modo condicional ('só gosto de você se tirar nota dez'), a criança introjeta condições de valor e passa a rejeitar sentimentos autênticos. O critério inato é a avaliação organísmica."
    },
    {
      id: "hum-problema-autoestima-03",
      difficulty: "facil",
      question: "Na psicologia humanista rogeriana, qual estado psicológico é definido rigorosamente pelo termo 'incongruência'?",
      options: [
        "A discrepância entre a experiência organísmica vivida e a imagem de si (autoconceito) sustentada.",
        "A divergência eventual de opiniões entre terapeuta e cliente durante a exploração de um tema.",
        "A presença simultânea de necessidades fisiológicas básicas e necessidades de autorrealização em Maslow.",
        "O conflito entre forças pulsionais do Id e exigências punitivas do Superego na segunda tópica."
      ],
      correctIndex: 0,
      explanation: "Em Rogers (1951, 1959), incongruência é o descompasso entre o que o organismo realmente sente e o que o autoconceito condicionado permite admitir na consciência, gerando angústia, rigidez defensiva e alienação de si."
    },
    {
      id: "hum-problema-autoestima-04",
      difficulty: "facil",
      question: "Segundo Carl Rogers (1957), qual conjunto de atitudes facilitadoras do terapeuta favorece a redução de defesas e a construção de autoaceitação genuína?",
      options: [
        "Neutralidade analítica rigorosa, interpretação do conflito edípico e manejo da transferência.",
        "Disputa empírica ativa, debate lógico vigoroso e exercícios comportamentais de ataque à vergonha.",
        "Reforçamento diferencial de relatos positivos, controle de estímulos e contratos de autoestima.",
        "Consideração positiva incondicional, compreensão empática precisa e congruência (autenticidade)."
      ],
      correctIndex: 3,
      explanation: "Em 'The Necessary and Sufficient Conditions' (1957), Rogers definiu as três atitudes nucleares do terapeuta: consideração positiva incondicional, empatia e congruência. Disputa ativa pertence à TREC de Ellis, e contratos à Análise do Comportamento."
    },
    {
      id: "hum-problema-autoestima-05",
      difficulty: "facil",
      question: "O que caracteriza o funcionamento de uma pessoa orientada predominantemente por um 'lócus de avaliação externo' na teoria rogeriana?",
      options: [
        "Confia na própria bússola organísmica e escuta feedbacks externos preservando sempre o discernimento final.",
        "Isola-se completamente do convívio social por desconfiar de qualquer forma de vínculo afetivo.",
        "Mantém autoestima elevada e estável diante de erros por reconhecer seu valor humano incondicional.",
        "Depende criticamente de aprovação, elogios e critérios alheios para definir seu valor e suas escolhas."
      ],
      correctIndex: 3,
      explanation: "No lócus de avaliação externo (Rogers, 1961), o critério de valor pessoal fica depositado fora do sujeito, tornando a autoestima frágil e oscilante diante de críticas. A clínica busca favorecer a migração para um lócus de avaliação interno."
    },
    {
      id: "hum-problema-autoestima-06",
      difficulty: "facil",
      question: "Na Gestalt-terapia de Fritz Perls, como se denomina o conflito interno clássico da autocrítica entre uma parte exigente/tirânica e outra que resiste passivamente?",
      options: [
        "Polaridade entre 'opressor' (topdog) e 'oprimido' (underdog), que perpetua culpa e paralisia.",
        "Tensão arquetípica entre Persona social e Sombra Dourada na passagem para a segunda metade da vida.",
        "Conflito estrutural entre a Posição Esquizoparanoide e a Posição Depressiva nas relações objetais.",
        "Competição funcional entre reforçamento negativo imediato e reforçamento positivo atrasado."
      ],
      correctIndex: 0,
      explanation: "Na Gestalt-terapia, Fritz Perls descreveu o jogo entre topdog (exigente, moralista, perfeccionista: 'você deveria!') e underdog (submisso na aparência, mas passivamente sabotador: 'sou fraco, amanhã eu tento'), mantendo a autocrítica e o impasse."
    },
    {
      id: "hum-problema-autoestima-07",
      difficulty: "facil",
      question: "Na teoria da fronteira de contato da Gestalt-terapia (Perls, Hefferline & Goodman, 1951), o que caracteriza a 'introjeção' associada à baixa autoestima?",
      options: [
        "Desviar o impacto emocional de uma crítica por meio de piadas, verborragia ou abstração intelectual.",
        "Engolir acriticamente críticas, rótulos e exigências externas sem mastigá-los nem assimilá-los.",
        "Atribuir a pessoas do ambiente os próprios defeitos e impulsos que o sujeito rejeita reconhecer.",
        "Voltar contra o próprio corpo a raiva e os limites que o sujeito gostaria de dirigir a terceiros."
      ],
      correctIndex: 1,
      explanation: "Na introjeção, normas e juízos externos são absorvidos inteiros e sem discriminação crítica, operando como vozes autocríticas alheias. Desviar o impacto é deflexão, atribuir ao outro é projeção e voltar a energia contra si é retroflexão."
    },
    {
      id: "hum-problema-autoestima-08",
      difficulty: "facil",
      question: "Para Carl Rogers, qual princípio motivacional organísmico fundamenta a confiança na capacidade de crescimento e autoaceitação do cliente em condições favoráveis?",
      options: [
        "A vontade de poder compensatória diante do sentimento universal de inferioridade infantil.",
        "A busca homeostática de redução total de tensões biológicas por meio do princípio de prazer.",
        "A tendência atualizante, impulso inato voltado à diferenciação, autonomia e florescimento.",
        "A hierarquia rígida de necessidades que só permite estima após saciar 100% da segurança física."
      ],
      correctIndex: 2,
      explanation: "A tendência atualizante é a hipótese central da antropologia rogeriana (1951, 1980): todo organismo tende construtivamente ao desenvolvimento quando dispõe de clima relacional facilitador. Mesmo em Maslow, a hierarquia não é rígida nem exige 100%."
    },
    {
      id: "hum-problema-autoestima-09",
      difficulty: "medio",
      question: "Quando uma vivência real ameaça o autoconceito (ex.: alguém que se vê 'sempre dócil' sente raiva intensa), quais duas defesas perceptuais Rogers descreve?",
      options: [
        "Negação (barrar o acesso da vivência à consciência) e distorção (deformá-la para caber no Self).",
        "Isolamento do afeto (separar emoção da ideia) e anulação retroativa (apagar magicamente o gesto).",
        "Deflexão (evitar o contato pela fala evasiva) e confluência (apagar diferenças na fronteira).",
        "Sublimação criativa (canalizar a raiva para a arte) e supressão consciente madura do impulso."
      ],
      correctIndex: 0,
      explanation: "Na teoria de Rogers (1959), para proteger o autoconceito condicionado diante de experiências incongruentes, o sujeito recorre à negação ('não estou com raiva') ou à distorção perceptiva ('estou só cansado'). Isolamento e anulação são defesas freudianas obsessivas."
    },
    {
      id: "hum-problema-autoestima-10",
      difficulty: "medio",
      question: "Uma cliente insegura pede insistentemente ao terapeuta: 'Seja sincero, eu sou uma boa mãe ou estou falhando em tudo?'. Qual resposta alinha-se à Abordagem Centrada na Pessoa?",
      options: [
        "Oferecer imediatamente elogios enfáticos garantindo que ela é ótima mãe para acalmar sua angústia.",
        "Listar critérios objetivos de parentalidade funcional para avaliar juntos o desempenho dela em casa.",
        "Manter silêncio abstinente prolongado para interpretar a demanda como transferência idealizada com o pai.",
        "Acolher empaticamente a angústia e a pressão sentidas, sem atuar como juiz, apoiando sua própria escuta."
      ],
      correctIndex: 3,
      explanation: "Elogiar artificialmente ou julgar por critérios externos reforçaria o lócus de avaliação externo que alimenta a fragilidade da cliente. Em Rogers (1957, 1961), acolher empaticamente sua dor permite fortalecer a confiança em seu próprio sentir."
    },
    {
      id: "hum-problema-autoestima-11",
      difficulty: "medio",
      question: "Em 'Tornar-se Pessoa' (1961), o que expressa o famoso paradoxo de Rogers: 'quando me aceito exatamente como sou, então posso mudar'?",
      options: [
        "Que aceitar a si mesmo exige renunciar a qualquer projeto de transformação pessoal ao longo da vida.",
        "Que apenas sujeitos que já alcançaram congruência plena conseguem iniciar mudanças comportamentais.",
        "Que suspender a autocrítica hostil reduz a ameaça defensiva ao Self e libera a abertura à experiência.",
        "Que a mudança ocorre apenas quando o cliente aceita passivamente todas as condições de valor familiares."
      ],
      correctIndex: 2,
      explanation: "Enquanto o sujeito guerreia contra quem é para sustentar uma fachada idealizada, mobiliza defesas rígidas de negação e distorção. A autoaceitação reduz a ameaça ao autoconceito, permitindo simbolizar a experiência real e transformar-se autenticamente."
    },
    {
      id: "hum-problema-autoestima-12",
      difficulty: "medio",
      question: "Na Gestalt-terapia, o que significa elaborar introjeções autocríticas usando a metáfora de Fritz Perls de 'mastigar e digerir' (ou 'cuspir fora')?",
      options: [
        "Rejeitar radicalmente qualquer conselho, norma social ou conhecimento vindo de figuras externas.",
        "Examinar criticamente exigências internalizadas, assimilando o que nutre o Self e descartando o alheio.",
        "Integrar sem questionamento as expectativas familiares para preservar a confluência e a harmonia do campo.",
        "Substituir o diálogo verbal em sessão por exercícios exclusivamente corporais de relaxamento facial."
      ],
      correctIndex: 1,
      explanation: "Perls usou a metáfora da agressividade dental (mastigação) para opor-se à introjeção passiva: assim como digerimos o alimento para aproveitar nutrientes, precisamos discriminar criticamente mensagens externas, ficando só com o que faz sentido real."
    },
    {
      id: "hum-problema-autoestima-13",
      difficulty: "medio",
      question: "No conflito interno entre topdog e underdog descrito na Gestalt-terapia, por que o 'underdog' (oprimido) costuma sair vencedor de modo velado?",
      options: [
        "Porque o underdog expressa a tendência atualizante saudável e elimina o topdog logo no início.",
        "Porque, sob aparência de submissão e desculpas, sabota passivamente as ordens tirânicas do topdog.",
        "Porque o underdog impõe exigências moralistas ainda mais severas e autoritárias do que o próprio topdog.",
        "Porque o topdog raramente formula metas perfeccionistas, deixando o campo livre para a inação."
      ],
      correctIndex: 1,
      explanation: "Perls observou que o underdog vence por resistência passiva: concorda superficialmente com o tirano ('você tem razão, sou incompetente mesmo'), mas adia, esquece e paralisa. O caminho gestáltico não é fortalecer o topdog, mas integrar ambas as polaridades."
    },
    {
      id: "hum-problema-autoestima-14",
      difficulty: "medio",
      question: "Por que a 'consideração positiva incondicional' em Rogers (1957) NÃO equivale a aprovar condutas danosas nem fingir concordância com tudo?",
      options: [
        "Porque o terapeuta só oferece consideração positiva depois que o cliente corrige seus hábitos nocivos.",
        "Porque Rogers substituiu esse conceito na fase madura por confronto empático diretivo e limites rígidos.",
        "Porque acolhe a dignidade e a experiência humana sem juízo moralista, distinguindo pessoa de atos.",
        "Porque envolve aplicar feedbacks corretivos frequentes para alinhar o cliente ao Self ideal saudável."
      ],
      correctIndex: 2,
      explanation: "Consideração positiva incondicional (Rogers, 1957) é respeito profundo pelo valor intrínseco e pela subjetividade do cliente sem condições de valor — o que nunca implica bajulação, falsidade ou aprovação de comportamentos destrutivos."
    },
    {
      id: "hum-problema-autoestima-15",
      difficulty: "medio",
      question: "Na pesquisa empírica de Jennifer Crocker e Lora Park (2004), alinhada à leitura de Rogers e Maslow, qual é o principal custo da 'autoestima contingente'?",
      options: [
        "Impede a pessoa de alcançar qualquer sucesso acadêmico ou reconhecimento profissional ao longo da vida adulta.",
        "Elimina a motivação por pertencimento social, levando sempre ao isolamento voluntário e à apatia.",
        "Transforma automaticamente todas as necessidades de deficiência (D) em autotranscendência coletiva.",
        "Atrela o valor pessoal a domínios instáveis, gerando ansiedade de fracasso, defensividade e desgaste."
      ],
      correctIndex: 3,
      explanation: "Em 'The Costly Pursuit of Self-Esteem' (2004), Crocker e Park mostraram que perseguir autoestima condicional a aprovação, desempenho ou aparência transforma erros comuns em ameaças globais ao eu, minando aprendizagem, autonomia e vínculos."
    },
    {
      id: "hum-problema-autoestima-16",
      difficulty: "medio",
      question: "Na teoria do desenvolvimento do Self de Carl Rogers (1959), o que caracteriza o 'processo de avaliação organísmica' presente no bebê?",
      options: [
        "Uma bússola fluida pela qual o organismo avalia diretamente o que favorece ou prejudica seu bem-estar.",
        "A assimilação precoce de regras culturais externas que garantem aprovação das figuras cuidadoras.",
        "A comparação sistemática entre o desempenho próprio e o de pares para calcular o valor pessoal.",
        "A distorção defensiva de experiências dolorosas para proteger uma imagem idealizada desde o nascimento."
      ],
      correctIndex: 0,
      explanation: "Para Rogers (1959), o bebê opera inicialmente com avaliação organísmica direta e integrada (critério interno contínuo). É a introjeção de condições de valor externas que o leva a desconfiar dessa bússola, criando a incongruência que a terapia busca reparar."
    },
    {
      id: "hum-problema-autoestima-17",
      difficulty: "dificil",
      question: "No continuum dos sete estágios do processo terapêutico descrito por Rogers em 'Tornar-se Pessoa' (1961), como evolui a relação do cliente com seu Self?",
      options: [
        "Migra da espontaneidade emocional desordenada para o controle racional fixo das próprias reações.",
        "Migra da autossuficiência defensiva inicial para a adesão confiante às interpretações do terapeuta.",
        "Mantém os constructos de Self constantes, alterando apenas a frequência de comportamentos assertivos.",
        "Migra de constructos rígidos e distância do sentir para fluidez, aceitação e Self sentido como processo."
      ],
      correctIndex: 3,
      explanation: "Nos estágios iniciais de Rogers (1961), os sentimentos são vistos como distantes ou ameaçadores e os constructos sobre si são rígidos ('sou inadequado'). Em estágios avançados, a experiência é vivida no presente com abertura, e o Self é sentido como devir fluido."
    },
    {
      id: "hum-problema-autoestima-18",
      difficulty: "dificil",
      question: "Como a 'Teoria Paradoxal da Mudança' de Arnold Beisser (1970) orienta o trabalho com clientes presos à autocrítica severa que exigem mudar à força?",
      options: [
        "Sustenta que a mudança autêntica ocorre ao tornar-se plenamente o que se é, não ao forçar ser outro.",
        "Defende que a mudança só se consolida quando o terapeuta confronta vigorosamente o underdog passivo.",
        "Propõe substituir a awareness do presente por metas comportamentais futuras que controlem o impulso.",
        "Afirma que a autoestima só melhora quando o sujeito elimina definitivamente todas as suas polaridades."
      ],
      correctIndex: 0,
      explanation: "Para Beisser (1970), rejeitar quem somos em nome de um ideal coercitivo fragmenta a energia e produz estagnação. Quando o cliente amplia a awareness e entra em contato pleno com sua experiência atual no presente, a mudança emerge organicamente."
    },
    {
      id: "hum-problema-autoestima-19",
      difficulty: "dificil",
      question: "Na teoria de Carl Rogers (1959), o que pode ocorrer quando uma experiência intensamente incongruente rompe subitamente as defesas de um autoconceito muito rígido?",
      options: [
        "A consolidação imediata da pessoa em funcionamento pleno com dissolução definitiva das defesas.",
        "A substituição automática do lócus de avaliação externo pelo processo de avaliação organísmica.",
        "Desorganização psicológica e ansiedade aguda diante da ameaça ao Self, exigindo suporte empático.",
        "A ativação da subcepção positiva que neutraliza sem sofrimento as condições de valor anteriores."
      ],
      correctIndex: 2,
      explanation: "Rogers (1959) explicou que a 'subcepção' (percepção subliminar de ameaça ao autoconceito) gera ansiedade, e o colapso abrupto das defesas (negação/distorção) pode causar desorganização psíquica — por isso o respeito ao ritmo do cliente é eticamente crucial."
    },
    {
      id: "hum-problema-autoestima-20",
      difficulty: "dificil",
      question: "Na Gestalt-terapia (Polster & Polster, 1973), além da introjeção, qual bloqueio de contato explica diretamente a autodepreciação feroz e a autoagressão?",
      options: [
        "A confluência, em que a fronteira se dilui totalmente e o sujeito evita qualquer diferença frente ao outro.",
        "A retroflexão, em que o sujeito dirige contra si a raiva ou ação que gostaria de endereçar ao ambiente.",
        "A deflexão, em que o sujeito amortece o encontro afetivo desviando o olhar ou falando de modo vago.",
        "A projeção, em que o sujeito despeja no ambiente os elogios e talentos que não ousa reconhecer em si."
      ],
      correctIndex: 1,
      explanation: "Na retroflexão ('fazer a si mesmo o que gostaria de fazer ao outro'), a energia agressiva ou reivindicatória bloqueada na fronteira de contato retorna contra o próprio sujeito em forma de autocrítica corrosiva, culpa ou tensão psicossomática."
    },
    {
      id: "hum-problema-autoestima-21",
      difficulty: "dificil",
      question: "Como Carl Rogers (1961) caracteriza a 'pessoa em pleno funcionamento', frequentemente confundida erroneamente com alguém sempre feliz ou sem conflitos?",
      options: [
        "Alguém que atingiu um estágio estático definitivo de harmonia onde não surgem mais dores ou dúvidas.",
        "Alguém em processo contínuo de abertura à experiência (inclusive à dor), presença e confiança organísmica.",
        "Alguém plenamente adaptado às normas coletivas que atingiu o topo fixo da autoestima contingente.",
        "Alguém autossuficiente que prescinde de consideração positiva ou de laços afetivos para florescer."
      ],
      correctIndex: 1,
      explanation: "Para Rogers (1961), o pleno funcionamento não é um ponto final estático de euforia sem dor, mas uma direção viva: abertura não defensiva a toda a gama emocional, vida existencial no presente, confiança no organismo e liberdade criativa."
    },
    {
      id: "hum-problema-autoestima-22",
      difficulty: "dificil",
      question: "Por que tanto a psicologia humanista (Rogers, Maslow) quanto estudos empíricos (Crocker & Park, 2004) criticam a prática simplista de 'inflar a autoestima' com elogios genéricos?",
      options: [
        "Porque elogios positivos destroem a tendência atualizante e impedem a formação de vínculos seguros.",
        "Porque o humanismo defende manter a autoestima baixa para estimular humildade e cooperação social.",
        "Porque a técnica Q-Sort provou que o Self ideal deve ser eliminado completamente na vida adulta.",
        "Porque uma autoimagem inflada e desconectada da realidade cria nova fachada frágil e contingente."
      ],
      correctIndex: 3,
      explanation: "Inflar o autoconceito com afirmações artificiais apenas substitui uma máscara por outra (incongruência), alimentando defensividade narcísica e intolerância à frustração. Rogers, Maslow (1954) e Crocker & Park (2004) privilegiam autoaceitação realista."
    },
    {
      id: "hum-problema-autoestima-23",
      difficulty: "dificil",
      question: "Na prática clínica da Gestalt-terapia, qual é o propósito de propor um diálogo vivencial (como o trabalho com cadeiras) entre o polo 'topdog' e o polo 'underdog'?",
      options: [
        "Ampliar a awareness do conflito, escutar as necessidades de cada polo e favorecer integração criativa.",
        "Fortalecer a autoridade disciplinar do topdog até eliminar a resistência passiva do lado underdog.",
        "Provar racionalmente ao cliente que ambas as vozes internas são distorções cognitivas sem função.",
        "Provocar descarga catártica intensa na primeira sessão para dissolver rapidamente todas as introjeções."
      ],
      correctIndex: 0,
      explanation: "Na Gestalt-terapia contemporânea, não se trata de vencer uma guerra interna destruindo um polo, mas de ampliar a awareness e dar voz às necessidades legítimas ocultas em cada lado (ex.: busca de proteção vs. busca de descanso), promovendo síntese."
    },
    {
      id: "hum-problema-autoestima-24",
      difficulty: "dificil",
      question: "Como a congruência (autenticidade) do terapeuta atua clinicamente com pacientes marcados por invalidação crônica e baixa autoestima em Rogers (1957, 1961)?",
      options: [
        "Exige que o terapeuta exponha detalhadamente suas próprias crises pessoais para criar simetria afetiva.",
        "Requer ocultar qualquer reação emocional humana atrás de uma postura técnica neutra e padronizada.",
        "Oferece uma presença humana transparente e sem fachadas que convida o cliente a arriscar autenticidade.",
        "Substitui a compreensão empática quando o terapeuta discorda moralmente das escolhas do cliente."
      ],
      correctIndex: 2,
      explanation: "Congruência em Rogers não é autorrevelação indiscriminada nem rigidez fria, mas coerência transparente entre o que o terapeuta sente e comunica com ética. Essa presença real desarma a desconfiança e modela relações livres de máscaras."
    }
  ];

  // =========================================================================
  // 6. Luto, Finitude & Ressignificacao Existencial (24 perguntas: 8F/8M/8D)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["hum-problema-luto"] = [
    {
      id: "hum-problema-luto-01",
      difficulty: "facil",
      question: "Na obra 'Psicoterapia Existencial' (1980) de Irvin Yalom, a morte compõe os quatro dilemas existenciais supremos. Quais são os outros três?",
      options: [
        "Congruência pessoal, consideração positiva incondicional e compreensão empática na clínica.",
        "Liberdade (e responsabilidade), isolamento existencial e falta de sentido diante da existência.",
        "Condições de valor introjetadas, discrepância do autoconceito e lócus de avaliação externo.",
        "Introjeção defensiva, retroflexão corporal e assuntos inacabados abertos na fronteira de contato."
      ],
      correctIndex: 1,
      explanation: "Irvin Yalom (1980) sistematizou as quatro preocupações supremas (ultimate concerns) da psicoterapia existencial: morte, liberdade, isolamento existencial e falta de sentido. Congruência e empatia são atitudes de Rogers; introjeção e retroflexão, da Gestalt."
    },
    {
      id: "hum-problema-luto-02",
      difficulty: "facil",
      question: "Como a perspectiva fenomenológico-existencial compreende fundamentalmente a experiência do luto após uma perda significativa?",
      options: [
        "Como experiência humana singular de ruptura do mundo compartilhado que convoca reconstruir sentidos.",
        "Como sequência universal obrigatória de cinco fases lineares que devem encerrar-se em trinta dias.",
        "Como quadro psiquiátrico padronizado cujo tratamento exige desligamento integral das memórias afetivas.",
        "Como falha adaptativa de autocontrole que se resolve rapidamente com substituição de rotinas."
      ],
      correctIndex: 0,
      explanation: "Na clínica fenomenológico-existencial (Yalom, 2008; Neimeyer, 2001), o luto não é patologia nem roteiro rígido de etapas fixas: abala o 'mundo presumido' construído com o outro e demanda acolhimento singular e reconstrução narrativa de sentido."
    },
    {
      id: "hum-problema-luto-03",
      difficulty: "facil",
      question: "Na Logoterapia de Viktor Frankl (1946/2006), qual categoria de valores possibilita encontrar dignidade e sentido frente a uma perda irreversível?",
      options: [
        "Valores de criação, que dependem exclusivamente de produzir obras materiais inéditas no trabalho.",
        "Valores de vivência, que só podem ser acessados mediante experiências estéticas livres de dor.",
        "Valores de deficiência, voltados a suprir carências imediatas de segurança e aprovação externa.",
        "Valores de atitude, expressos na liberdade interior de escolher a postura frente ao sofrimento."
      ],
      correctIndex: 3,
      explanation: "Para Frankl (1946/2006), quando um destino ou perda não pode ser mudado, restam os valores de atitude — a liberdade humana de escolher qual postura adotar frente à tragédia. Valores de criação e vivência são as outras duas vias de sentido da Logoterapia."
    },
    {
      id: "hum-problema-luto-04",
      difficulty: "facil",
      question: "Na escuta clínica do enlutado, por que clichês apressados como 'foi melhor assim' ou 'você precisa ser forte' tendem a ser iatrogênicos?",
      options: [
        "Porque estimulam uma oscilação excessivamente rápida para a orientação voltada à restauração prática.",
        "Porque violam diretamente a obrigação técnica de manter silêncio absoluto nas sessões de luto.",
        "Porque oferecem consolo artificial que silencia a dor, invalida sua singularidade e isola o sujeito.",
        "Porque intensificam o luto antecipatório ao impedir o fechamento imediato dos cinco estágios fixos."
      ],
      correctIndex: 2,
      explanation: "Na prática humanista-existencial, frases prontas servem mais para aliviar o desconforto do ouvinte do que para acolher quem sofre. Elas transmitem que a tristeza é inadequada e reforçam o isolamento existencial do enlutado."
    },
    {
      id: "hum-problema-luto-05",
      difficulty: "facil",
      question: "O que descreve o conceito de 'luto antecipatório' no acompanhamento de doenças ameaçadoras da vida e em Cuidados Paliativos?",
      options: [
        "O luto socialmente silenciado que ocorre quando a sociedade não reconhece o direito de sofrer.",
        "A estagnação incapacitante da dor que persiste por mais de um ano após o falecimento de alguém amado.",
        "A elaboração emocional e reorganização vividas pelo paciente e familiares antes da morte concreta.",
        "O pacto implícito entre equipe e parentes para ocultar do doente a gravidade real do prognóstico."
      ],
      correctIndex: 2,
      explanation: "O luto antecipatório envolve perdas progressivas (saúde, autonomia, planos futuros) vividas antes do óbito em doenças graves. Já o silenciamento social é luto não reconhecido (Doka), e ocultar o diagnóstico caracteriza a conspiração do silêncio."
    },
    {
      id: "hum-problema-luto-06",
      difficulty: "facil",
      question: "Na Gestalt-terapia (Perls; Greenberg & Malcolm, 2002), o que são 'assuntos inacabados' (unfinished business) recorrentes no luto?",
      options: [
        "Defesas cognitivas contra a morte baseadas na crença inconsciente de excepcionalidade pessoal.",
        "Pendências burocráticas e patrimoniais que impedem os familiares de concluir o inventário após o óbito.",
        "Pausas adaptativas de restauração em que o enlutado retoma tarefas cotidianas sem pensar na perda.",
        "Afetos retidos e despedidas interrompidas que mantêm gestalten abertas drenando energia no presente."
      ],
      correctIndex: 3,
      explanation: "Na Gestalt-terapia, mortes súbitas ou vínculos marcados por conflitos deixam ressentimentos, culpas ou declarações não ditas como gestalten abertas (assuntos inacabados) que interferem no presente e podem ser elaborados com suporte seguro."
    },
    {
      id: "hum-problema-luto-07",
      difficulty: "facil",
      question: "Qual é o objetivo central da psicologia inserida nas equipes interdisciplinares de Cuidados Paliativos?",
      options: [
        "Aliviar o sofrimento multidimensional, proteger a dignidade e acolher paciente, família e equipe.",
        "Prolongar ao máximo a manutenção biológica da vida mesmo diante de sofrimento refratário intenso.",
        "Substituir o manejo farmacológico da dor física por intervenções estritamente filosóficas e verbais.",
        "Proteger o paciente de qualquer angústia evitando conversas honestas sobre prognóstico e finitude."
      ],
      correctIndex: 0,
      explanation: "Os Cuidados Paliativos afirmam a vida e reconhecem a morte como processo natural, sem apressá-la nem prolongar artificialmente a agonia (distanásia). O psicólogo cuida das dimensões psíquica, relacional e existencial junto à equipe interdisciplinar."
    },
    {
      id: "hum-problema-luto-08",
      difficulty: "facil",
      question: "Em 'De Olho no Sol' ('Staring at the Sun', 2008), qual potencial transformador Irvin Yalom atribui ao confronto consciente com a própria finitude?",
      options: [
        "Conduz à apatia existencial definitiva, esvaziando o valor de projetos e compromissos cotidianos.",
        "Atua como experiência despertadora que convida a abandonar trivialidades e viver com autenticidade.",
        "Elimina a necessidade de vínculos afetivos para proteger o sujeito contra novas dores de separação futura.",
        "Fortalece as defesas de excepcionalidade pessoal que mantêm o terror da morte fora da consciência."
      ],
      correctIndex: 1,
      explanation: "Em 'Staring at the Sun' (2008), Yalom sintetiza que 'embora a fisicalidade da morte nos destrua, a ideia da morte nos salva': encarar a mortalidade sem fugir para o piloto automático ajuda a priorizar vínculos genuínos e escolhas autênticas."
    },
    {
      id: "hum-problema-luto-09",
      difficulty: "medio",
      question: "Ao propor um experimento gestáltico como a 'cadeira vazia' para trabalhar assuntos inacabados no luto, qual cuidado ético-técnico é indispensável?",
      options: [
        "Aplicá-lo sistematicamente na primeira sessão após o funeral para acelerar a descarga catártica.",
        "Manter o experimento até o pico de desorganização emocional para romper a defesa de confluência.",
        "Encerrar o atendimento no clímax do choro para que a gestalt permaneça mobilizada durante a semana.",
        "Avaliar prontidão emocional, propor como convite consensual e garantir tempo seguro de integração."
      ],
      correctIndex: 3,
      explanation: "Na Gestalt-terapia contemporânea (Greenberg & Malcolm, 2002), a cadeira vazia não é truque dramático obrigatório: exige aliança sólida, consentimento genuíno, respeito ao ritmo do enlutado e fechamento integrador, evitando uso prematuro em crise aguda."
    },
    {
      id: "hum-problema-luto-10",
      difficulty: "medio",
      question: "Por que a tanatologia contemporânea e a clínica existencial criticam o uso prescritivo dos 'cinco estágios do luto' (negação, raiva, barganha, depressão, aceitação)?",
      options: [
        "Porque Elisabeth Kübler-Ross jamais investigou experiências de pacientes em terminalidade clínica.",
        "Porque pessoas enlutadas não vivenciam raiva ou tristeza quando dispõem de apoio familiar bem estruturado.",
        "Porque o luto não segue ordem linear universal, e cobrar fases fixas faz o sujeito sentir-se errado.",
        "Porque a aceitação plena ocorre biologicamente em trinta dias quando não há transtorno prévio."
      ],
      correctIndex: 2,
      explanation: "Os estágios descritos originalmente por Kübler-Ross em pacientes terminais foram aplicados erroneamente como cronograma normativo do luto. Modelos atuais (Stroebe & Schut, 1999; Neimeyer, 2001) confirmam que o luto é oscilatório e singular."
    },
    {
      id: "hum-problema-luto-11",
      difficulty: "medio",
      question: "No contexto de doenças graves e Cuidados Paliativos, o que caracteriza o fenômeno clínico denominado 'conspiração do silêncio'?",
      options: [
        "O sigilo ético assegurado pelo psicólogo ao manter em arquivo privativo os registros do paciente.",
        "O pacto entre familiares e/ou equipe para esconder do paciente o diagnóstico, gerando solidão aguda.",
        "A recusa legítima do paciente lúcido em saber detalhes técnicos do prontuário após ser informado.",
        "O silêncio respeitoso sustentado pelo terapeuta para acolher a tristeza profunda sem preencher com clichês."
      ],
      correctIndex: 1,
      explanation: "Frequentemente motivada pelo desejo bem-intencionado de proteger o doente, a conspiração do silêncio isola o paciente (que percebe no próprio corpo o agravamento), bloqueia conversas verdadeiras e impede despedidas e escolhas autônomas."
    },
    {
      id: "hum-problema-luto-12",
      difficulty: "medio",
      question: "Na Logoterapia de Viktor Frankl, o que define o conceito de 'otimismo trágico' diante da tríade trágica (dor, culpa e morte)?",
      options: [
        "Dizer 'sim' à vida apesar da dor e da finitude, convertendo sofrimento inevitável em testemunho ético.",
        "Manter pensamento positivo constante para neutralizar a tristeza e acelerar o esquecimento rápido da perda.",
        "Aceitar que a morte esvazia todo sentido prévio, priorizando apenas prazeres imediatos no presente.",
        "Exigir do enlutado agudo que reconheça rapidamente algum benefício oculto trazido pela tragédia."
      ],
      correctIndex: 0,
      explanation: "O otimismo trágico de Frankl (1946/2006) opõe-se tanto ao niilismo quanto ao positivismo tóxico: reconhece a gravidade plena da dor e da morte, mas afirma a possibilidade humana de extrair dignidade e responsabilidade — jamais imposta de fora."
    },
    {
      id: "hum-problema-luto-13",
      difficulty: "medio",
      question: "Um cliente cuja esposa faleceu há quatro meses relata: 'Meus amigos dizem que eu já devia sair para festas, mas ainda choro nos fins de semana'. Qual conduta é coerente?",
      options: [
        "Validar o ritmo singular da dor e explorar como tem sido habitar esse mundo mudado pela ausência.",
        "Pactuar metas graduais de saídas festivas obrigatórias já no próximo sábado para evitar depressão.",
        "Diagnosticar imediatamente Transtorno do Luto Prolongado devido à persistência do choro aos 4 meses.",
        "Orientar que evite fotografias e memórias da esposa para acelerar o desligamento afetivo necessário."
      ],
      correctIndex: 0,
      explanation: "Quatro meses é um período muito recente após perder a companheira; tanto o CID-11 quanto o DSM-5-TR (6 a 12 meses) impedem patologizar um luto agudo normal. A escuta humanista-existencial acolhe o tempo singular sem impor esquecimento."
    },
    {
      id: "hum-problema-luto-14",
      difficulty: "medio",
      question: "Como a fenomenologia existencial interpreta a sensação, muito relatada por enlutados, de 'ter perdido uma parte de si mesmo' com a morte do ente querido?",
      options: [
        "Como sinal de dependência emocional patológica que indica falha prévia na autonomia individual.",
        "Como expressão do caráter relacional da existência: com o outro, ruem o papel e o mundo compartilhado.",
        "Como manifestação imediata de identificação narcísica melancólica com risco delirante iminente.",
        "Como distorção cognitiva catastrófica resultante de baixa tolerância à frustração diante de mudanças."
      ],
      correctIndex: 1,
      explanation: "Na analítica existencial (Heidegger) e na clínica de Neimeyer (2001), somos ser-no-mundo-com-os-outros: perder alguém amado transforma o mundo presumido, a rotina e a própria identidade construída sob o olhar daquela relação."
    },
    {
      id: "hum-problema-luto-15",
      difficulty: "medio",
      question: "O que propõe o paradigma dos 'vínculos contínuos' (continuing bonds), articulado por Robert Neimeyer (2001, 2010) à reconstrução de significado no luto?",
      options: [
        "Que elaborar o luto exige desligar totalmente a libido das memórias antigas para investir em novos vínculos.",
        "Que o enlutado deve preservar inalterados todos os objetos e rotinas antigas para honrar o falecido.",
        "Que o luto saudável transforma o vínculo físico perdido em memória viva, presença simbólica e legado.",
        "Que o vínculo contínuo ocorre apenas em casos de luto complicado onde há recusa em aceitar o óbito."
      ],
      correctIndex: 2,
      explanation: "Superando leituras rígidas de 'desligamento total', Neimeyer (2001, 2010) demonstra que manter vínculos contínuos simbólicos — cartas, rituais de memória, valores herdados — integra a ausência à identidade renovada sem paralisar o futuro."
    },
    {
      id: "hum-problema-luto-16",
      difficulty: "medio",
      question: "Quando familiares sofrem perdas socialmente minimizadas ou estigmatizadas (aborto espontâneo, suicídio, ex-parceiro ou animal querido), qual conceito descreve esse agravo?",
      options: [
        "Luto antecipatório crônico, marcado pela espera prolongada de uma separação ainda não efetivada.",
        "Conspiração do silêncio hospitalar, caracterizada pela omissão deliberada de dados clínicos pelo médico.",
        "Neurose noogênica secundária, originada exclusivamente por conflitos éticos no ambiente de trabalho.",
        "Luto não reconhecido (disenfranchised grief), quando a sociedade invalida o direito de sofrer a perda."
      ],
      correctIndex: 3,
      explanation: "Cunhado por Kenneth Doka e destacado na biblioteca clínica do luto, o luto não reconhecido ocorre na ausência de rituais coletivos e validação social, intensificando vergonha e isolamento. A clínica existencial devolve legitimidade à dor."
    },
    {
      id: "hum-problema-luto-17",
      difficulty: "dificil",
      question: "Na filosofia existencial de Martin Heidegger — fundamento da clínica fenomenológico-existencial —, o que significa conceber o Dasein como 'ser-para-a-morte'?",
      options: [
        "Sustentar que a transitoriedade biológica anula qualquer valor ético das escolhas feitas no presente.",
        "Recomendar a contemplação contínua da doença como único modo de evitar a angústia da liberdade.",
        "Reconhecer a finitude como possibilidade mais própria e intransferível, convocando escolhas autênticas.",
        "Restringir a consciência da mortalidade à fase da velhice, quando cessa a projeção para o futuro."
      ],
      correctIndex: 2,
      explanation: "Em Heidegger, a morte é a possibilidade intransferível da impossibilidade de todas as possibilidades: assumir autenticamente a finitude retira o Dasein do conformismo impessoal ('a gente') e o desperta para apropriar-se de suas próprias escolhas."
    },
    {
      id: "hum-problema-luto-18",
      difficulty: "dificil",
      question: "Em 'Psicoterapia Existencial' (1980), quais duas defesas psicológicas primárias Irvin Yalom descreve como tentativas humanas de negar o terror da própria morte?",
      options: [
        "O isolamento do afeto (separar emoção da ideia) e a anulação retroativa (rituais mágicos contrários).",
        "A negação perceptiva rogeriana e a distorção do autoconceito frente às condições de valor externas.",
        "A orientação exclusiva para a perda e a recusa defensiva em engajar-se em tarefas de restauração.",
        "A crença na excepcionalidade pessoal (ser especial/imune) e a busca por um salvador supremo externo."
      ],
      correctIndex: 3,
      explanation: "Yalom (1980) identificou duas grandes defesas contra a ansiedade de morte: sentir-se único e invulnerável às leis da finitude ('excepcionalidade pessoal') e confiar num protetor onipotente ('salvador supremo'), defesas que costumam ruir diante de perdas graves."
    },
    {
      id: "hum-problema-luto-19",
      difficulty: "dificil",
      question: "Como Viktor Frankl (1946/2006) responde à angústia existencial de que a transitoriedade da vida tornaria tudo efêmero e destituído de sentido?",
      options: [
        "Recomenda substituir a memória das perdas por distração constante voltada apenas a projetos futuros.",
        "Afirma que 'ter sido' é a forma mais segura de ser: o que foi amado e vivido guarda-se no passado.",
        "Sustenta que apenas obras artísticas ou científicas reconhecidas coletivamente vencem a finitude.",
        "Concorda que a morte apaga o valor do passado, restando apenas suportar o absurdo sem ilusões."
      ],
      correctIndex: 1,
      explanation: "Frankl inverte o olhar sobre o efêmero com a metáfora dos 'celeiros do passado': aquilo que foi amado, cuidado e vivido com sentido fica guardado com segurança na realidade do vivido, jamais podendo ser desfeito pela morte."
    },
    {
      id: "hum-problema-luto-20",
      difficulty: "dificil",
      question: "No Modelo do Processo Dual do Luto de Margaret Stroebe e Henk Schut (1999), qual dinâmica caracteriza o enfrentamento adaptativo após uma perda grave?",
      options: [
        "A oscilação flexível entre momentos voltados para a perda (dor, saudade) e momentos de restauração.",
        "A permanência contínua na orientação para a perda até esgotar integralmente todo o trabalho de tristeza.",
        "O foco exclusivo em tarefas práticas de restauração para bloquear o contato com a dor da saudade.",
        "A progressão linear irreversível da negação à aceitação sem retornar a episódios de choro intenso."
      ],
      correctIndex: 0,
      explanation: "Stroebe e Schut (1999) mostraram na 'Death Studies' que o enfrentamento saudável oscila entre viver a dor da perda e pausar em tarefas de restauração (novos papéis, rotina, descanso da dor). O adoecimento cresce quando a oscilação trava num só polo."
    },
    {
      id: "hum-problema-luto-21",
      difficulty: "dificil",
      question: "Em Cuidados Paliativos, o conceito de 'Dor Total' (Total Pain), formulado por Cicely Saunders, traz qual implicação direta para a psicologia clínica?",
      options: [
        "O sofrimento integra dimensões física, emocional, social e existencial, exigindo cuidado interdisciplinar.",
        "A dor oncológica refratária possui origem primariamente emocional, dispensando analgesia opioide.",
        "Apenas pacientes vinculados a confissões religiosas formais apresentam dor na esfera espiritual.",
        "O psicólogo deve atuar separadamente da equipe médica para preservar a autonomia do setting verbal."
      ],
      correctIndex: 0,
      explanation: "Cicely Saunders demonstrou com o conceito de Dor Total que medo do abandono, conflitos familiares, culpa e crise de sentido amplificam a dor física — tornando o trabalho psicológico e existencial inseparável do controle clínico interdisciplinar."
    },
    {
      id: "hum-problema-luto-22",
      difficulty: "dificil",
      question: "Na clínica fenomenológico-existencial, como deve atuar o terapeuta diante da culpa e dos arrependimentos de um cliente enlutado ('eu devia ter percebido antes')?",
      options: [
        "Encerrar o tema garantindo de imediato que ele não teve nenhuma culpa para aliviar logo o peso.",
        "Validar a autoacusação como sinal de falha moral objetiva que demanda penitência reparatória real.",
        "Escutar a culpa sem moralismo nem invalidação apressada, distinguindo limites reais de onipotência.",
        "Interpretar sistematicamente todo remorso no luto como expressão direta de hostilidade inconsciente."
      ],
      correctIndex: 2,
      explanation: "Apressar-se em dizer 'você não teve culpa nenhuma' invalida e deixa o enlutado só com sua dor; já reforçar autoacusações onipotentes paralisa. A escuta existencial explora limites humanos concretos e abre espaço para autocompaixão e reparação simbólica."
    },
    {
      id: "hum-problema-luto-23",
      difficulty: "dificil",
      question: "Qual critério ajuda a diferenciar o luto intenso e legítimo de um quadro de Transtorno do Luto Prolongado (CID-11 / DSM-5-TR) sem patologizar a saudade natural?",
      options: [
        "Chorar ou sentir saudade aguda em datas significativas como aniversários e festas após um ano.",
        "Preservar fotografias, conversar sobre a pessoa falecida ou manter vínculos simbólicos por anos.",
        "Evitar iniciar um novo relacionamento amoroso durante o primeiro semestre após a morte do cônjuge.",
        "Estagnação incapacitante prolongada com ruptura persistente de sentido e prejuízo além da cultura."
      ],
      correctIndex: 3,
      explanation: "Saudade em datas marcantes e vínculos contínuos (Neimeyer, 2001) são saudáveis e podem durar toda a vida. O Transtorno do Luto Prolongado envolve anseio/dor incapacitantes e persistentes por meses extensos (6–12m+), para além das normas culturais."
    },
    {
      id: "hum-problema-luto-24",
      difficulty: "dificil",
      question: "Por que Irvin Yalom (1980, 2008) insiste que o próprio psicoterapeuta precisa examinar sua relação pessoal com a mortalidade ao acompanhar pacientes em luto?",
      options: [
        "Para desenvolver distanciamento emocional completo e não se comover com o sofrimento do cliente.",
        "Porque a angústia de morte não elaborada induz fugas, clichês prontos ou falsas garantias na escuta.",
        "Para compartilhar abertamente suas convicções religiosas pessoais sobre o pós-morte durante as sessões.",
        "Porque a ética existencial exige que o clínico já tenha superado qualquer temor diante da finitude."
      ],
      correctIndex: 1,
      explanation: "Acompanhar o luto exige tolerar o não saber e a impotência diante da morte. Quando o terapeuta evita encarar sua própria finitude, tende a preencher o silêncio com frases prontas, tecnicismos ou mudanças de assunto, abandonando o enlutado."
    }
  ];

  // =========================================================================
  // 7. Crise da Meia-Idade & Identidade em Jung (24 perguntas: 8F/8M/8D)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["jung-problema-meiaidade"] = [
    {
      id: "jung-problema-meiaidade-01",
      difficulty: "facil",
      question: "No ensaio 'As Etapas da Vida Humana' (1931, OC Vol. 8/1), qual metáfora Carl Gustav Jung emprega para ilustrar a passagem à segunda metade da vida?",
      options: [
        "Uma escada linear contínua em que os mesmos objetivos juvenis crescem sem mudança até a velhice.",
        "Um espelho estático que reflete apenas os complexos infantis formados nos cinco primeiros anos.",
        "Uma ampulheta mecânica cuja areia se esgota ao meio-dia, marcando o fim do desenvolvimento psíquico.",
        "O arco solar: a manhã voltada à expansão externa e a tarde voltada à interiorização e ao sentido."
      ],
      correctIndex: 3,
      explanation: "Em 'As Etapas da Vida Humana' (1931), Jung comparou o ciclo vital ao curso do sol: do amanhecer ao meio-dia (primeira metade), a energia expande-se ao mundo externo; após o zênite (meia-idade), o sol muda de eixo rumo à interioridade e à individuação."
    },
    {
      id: "jung-problema-meiaidade-02",
      difficulty: "facil",
      question: "Na psicologia do desenvolvimento adulto de Jung, qual constitui a tarefa psicológica prioritária da primeira metade da vida?",
      options: [
        "Desmontar completamente a Persona para viver retirado das exigências sociais e econômicas.",
        "Completar a integração plena do Self e da função inferior antes de atingir a vida adulta jovem.",
        "Fortalecer o Ego, adaptar-se ao mundo externo e construir carreira, vínculos e papéis sociais.",
        "Concentrar toda a energia psíquica no luto antecipatório diante da finitude e do envelhecimento."
      ],
      correctIndex: 2,
      explanation: "Para Jung (1931), na primeira metade da vida é saudável e necessário diferenciar-se da família de origem, consolidar o Ego, especializar uma função superior e construir uma Persona viável. A crise ocorre ao tentar manter apenas essas metas na tarde da vida."
    },
    {
      id: "jung-problema-meiaidade-03",
      difficulty: "facil",
      question: "Por que adultos social e financeiramente bem-sucedidos frequentemente relatam vazio e perda de sentido entre os 35 e 50 anos segundo Jung?",
      options: [
        "Porque o sucesso material revela sempre uma escolha profissional errada na juventude inicial.",
        "Porque as metas externas e a Persona da primeira metade já não nutrem a psique, que pede sentido.",
        "Porque o cérebro perde biologicamente a capacidade de experimentar prazer a partir da fase da meia-idade.",
        "Porque a crise de meia-idade atinge exclusivamente adultos que não constituíram família nuclear."
      ],
      correctIndex: 1,
      explanation: "Jung observou que grande parte de seus pacientes acima dos 35–40 anos não sofria por fracasso externo, mas por esgotamento dos valores da primeira metade: uma vez cumprido o roteiro da Persona, o Self convoca uma virada para autenticidade e propósito."
    },
    {
      id: "jung-problema-meiaidade-04",
      difficulty: "facil",
      question: "O que define o princípio de 'enantiodromia' — tomado por Jung de Heráclito —, muito frequente em crises da meia-idade?",
      options: [
        "A tendência reguladora pela qual uma postura levada ao extremo unilateral reverte-se em seu oposto.",
        "A capacidade criativa da psique de unir dois polos opostos produzindo um terceiro símbolo integrador novo.",
        "A identificação grandiosa do Ego com um arquétipo coletivo, gerando dogmatismo e messianismo.",
        "A manutenção estável da mesma função dominante desde a juventude até a fase tardia da velhice."
      ],
      correctIndex: 0,
      explanation: "Pela enantiodromia ('tudo corre para o seu contrário'), a unilateralidade rígida acumula pressão no inconsciente até virar bruscamente no polo oposto. Unir opostos via terceiro símbolo é a função transcendente; identificar-se ao arquétipo é inflação."
    },
    {
      id: "jung-problema-meiaidade-05",
      difficulty: "facil",
      question: "Como se chama, na Psicologia Analítica, o processo contínuo pelo qual o sujeito diferencia-se da massa coletiva e integra conteúdos inconscientes em diálogo com o Self?",
      options: [
        "Individuação, jornada de totalidade que integra Persona, Sombra, função inferior e o Si-Mesmo.",
        "Individualismo, defesa egocêntrica que prioriza peculiaridades pessoais em oposição à comunidade.",
        "Inflação psíquica, fusão indiferenciada do Ego com as forças numinosas do inconsciente coletivo.",
        "Deintegração primária, movimento espontâneo do recém-nascido em direção ao ambiente cuidador."
      ],
      correctIndex: 0,
      explanation: "Em 'O Eu e o Inconsciente' (1928, OC Vol. 7/2), Jung define a individuação como tornar-se um ser único e inteiro em diálogo com o Self — distinta do individualismo egoísta, da inflação grandiosa e da deintegração infantil de Fordham."
    },
    {
      id: "jung-problema-meiaidade-06",
      difficulty: "facil",
      question: "O que caracteriza o 'esgotamento da Persona' frequentemente observado na transição para a segunda metade da vida?",
      options: [
        "A incapacidade neurológica súbita de reconhecer normas sociais básicas ou manter empregos estáveis.",
        "O desgaste psicológico de identificar-se totalmente à máscara social, sufocando a singularidade.",
        "O surgimento de múltiplas personalidades dissociativas sem ligação com a biografia do indivíduo.",
        "A substituição consciente da máscara social por um isolamento monástico definitivo da comunidade."
      ],
      correctIndex: 1,
      explanation: "A Persona é uma interface social saudável e necessária, mas quando o Ego se cola integralmente a cargos, títulos ou papéis perfeitos, os aspectos deixados de fora acumulam-se na Sombra e irrompem na meia-idade como vazio, exaustão ou crise."
    },
    {
      id: "jung-problema-meiaidade-07",
      difficulty: "facil",
      question: "Como Jung (1931) e Elliott Jaques (1965) compreendem o confronto com o envelhecimento e a mortalidade que se intensifica na meia-idade?",
      options: [
        "Como evento puramente biológico que esvazia de sentido psicológico a segunda metade da vida.",
        "Como tema que deve ser neutralizado por intervenções estéticas e prolongamento dos ideais jovens.",
        "Como realidade inevitável cujo reconhecimento confere profundidade, urgência ética e propósito.",
        "Como fenômeno exclusivo de pacientes com histórico prévio de depressão melancólica na infância."
      ],
      correctIndex: 2,
      explanation: "Jung criticou a cultura moderna por tentar prolongar artificialmente os ideais da juventude, e Jaques (1965) associou a crise da meia-idade à percepção concreta da própria finitude — confronto que, elaborado, abre caminho para sabedoria e legado."
    },
    {
      id: "jung-problema-meiaidade-08",
      difficulty: "facil",
      question: "Qual é o estatuto dos 'potenciais não vividos da juventude' (a chamada Sombra Dourada) durante as reavaliações da meia-idade?",
      options: [
        "Devem ser descartados como ilusões imaturas que atrapalham a consolidação final da Persona adulta.",
        "Devem ser delegados aos filhos para que a geração seguinte realize tudo aquilo que os pais sacrificaram.",
        "São lembranças passivas sem carga energética capaz de influenciar sintomas ou sonhos na maturidade.",
        "Retornam pedindo reconhecimento criativo, resgatando talentos, afetos e valores antes sacrificados."
      ],
      correctIndex: 3,
      explanation: "Para sobreviver e adaptar-se na primeira metade da vida, quase todos relegam dons, sensibilidade ou interesses à Sombra Dourada. Na meia-idade, essas 'vidas não vividas' pressionam por espaço criativo — e assumi-las evita projetá-las sobre os filhos."
    },
    {
      id: "jung-problema-meiaidade-09",
      difficulty: "medio",
      question: "Qual síntese célebre de Jung em 'As Etapas da Vida Humana' (1931) resume o impasse de aplicar os valores juvenis à segunda metade da vida?",
      options: [
        "A tarde da vida deve replicar o programa da manhã para preservar a estabilidade rígida do Ego.",
        "Não podemos viver a tarde da vida segundo o programa da manhã: o que era grande torna-se pequeno.",
        "Apenas quem mantém intactos os ideais competitivos dos vinte anos realiza a função transcendente.",
        "A segunda metade existe apenas para conservar conquistas materiais obtidas antes dos quarenta anos."
      ],
      correctIndex: 1,
      explanation: "Nessa passagem clássica de 1931, Jung demonstra que ideais úteis na manhã da vida (expansão, status, conquista externa) tornam-se estreitos ou estéreis na tarde, quando a psique passa a exigir cultura interior, sentido e integração dos opostos."
    },
    {
      id: "jung-problema-meiaidade-10",
      difficulty: "medio",
      question: "Na tipologia junguiana ('Tipos Psicológicos', 1921; von Franz, 1971), como o encontro com a 'função inferior' costuma operar na meia-idade?",
      options: [
        "A função menos diferenciada irrompe de modo inicialmente bruto, mas abre caminho para totalidade.",
        "A função inferior desaparece espontaneamente aos 40 anos, deixando apenas a função principal ativa.",
        "A função inferior indica declínio cognitivo irreversível que precisa ser compensado pela função dominante.",
        "A função auxiliar substitui definitivamente a função principal sem envolver conteúdos da Sombra."
      ],
      correctIndex: 0,
      explanation: "Na primeira metade da vida, especializamos a função superior (ex.: Pensamento) para vencer no mundo. Na meia-idade, a função oposta relegada ao inconsciente (ex.: Sentimento) emerge de modo desajeitado, mas funciona como porta vital para renovação."
    },
    {
      id: "jung-problema-meiaidade-11",
      difficulty: "medio",
      question: "Um executivo de 46 anos, hiper-racional por duas décadas, abandona impulsivamente a família e busca reviver festas juvenis sem reflexão. Como a clínica junguiana lê esse gesto?",
      options: [
        "Como o ápice da individuação madura, pois romper subitamente com a Persona sempre liberta o Self.",
        "Como expressão saudável da função transcendente, que resolve o conflito escolhendo o polo oposto.",
        "Como sinal de que precisa reforçar ainda mais sua Persona corporativa para conter a função inferior.",
        "Como atuação regressiva e enantiodromia sem elaboração simbólica, fugindo do amadurecimento real."
      ],
      correctIndex: 3,
      explanation: "Jung e Murray Stein (1983) diferenciam transformação autêntica de atuação impulsiva: quando a enantiodromia não é simbolizada na liminaridade, o adulto tenta 'fabricar' a manhã na tarde da vida, trocando apenas de cenário sem elaborar a transição."
    },
    {
      id: "jung-problema-meiaidade-12",
      difficulty: "medio",
      question: "Na Psicologia Analítica, por que sintomas como desânimo, insônia ou apatia profissional na meia-idade são escutados também sob a lente 'finalista' (teleológica)?",
      options: [
        "Porque Jung negou a relevância causal da história infantil na formação de complexos pessoais.",
        "Porque a perspectiva teleológica substitui o diagnóstico clínico por previsões exatas sobre eventos futuros.",
        "Porque o sintoma pode portar um sentido prospectivo ('para quê surge agora?'), pedindo reposição de eixo.",
        "Porque sintomas depressivos na meia-idade nunca guardam relação com estressores concretos da rotina."
      ],
      correctIndex: 2,
      explanation: "Sem descartar a causalidade passada nem a avaliação médica de depressão, Jung acrescentou o olhar teleológico ('para onde isso aponta?'): o desânimo na meia-idade pode estar retirando libido de uma Persona esgotada para redirecioná-la a uma renovação."
    },
    {
      id: "jung-problema-meiaidade-13",
      difficulty: "medio",
      question: "Qual papel o confronto ético com a 'Sombra' desempenha nas grandes redefinições identitárias da meia-idade?",
      options: [
        "Permite projetar com mais nitidez traços indesejados sobre gerações mais jovens no trabalho.",
        "Busca eliminar definitivamente raiva, ambivalência e limites humanos para alcançar pureza moral absoluta.",
        "Confirma ao Ego que seus defeitos são estruturais e imutáveis, encerrando qualquer projeto novo.",
        "Integra vulnerabilidades, limites e potenciais criativos antes excluídos pela Persona, devolvendo vigor."
      ],
      correctIndex: 3,
      explanation: "Em 'Aion' (1951), o confronto com a Sombra é o primeiro grande teste moral da individuação: reconhecer traços rejeitados e resgatar o 'ouro na sombra' retira projeções destrutivas e libera a energia psíquica presa na manutenção da fachada."
    },
    {
      id: "jung-problema-meiaidade-14",
      difficulty: "medio",
      question: "Como Jung descreveu o movimento da polaridade contrassexual (Anima e Animus) frequentemente observada na passagem à segunda metade da vida?",
      options: [
        "Os estereótipos rígidos de gênero da juventude tornam-se cada vez mais inflexíveis com o avanço da idade.",
        "Anima e Animus dissolvem-se completamente após os quarenta anos, dando lugar apenas à Persona.",
        "Qualidades antes pouco expressas (receptividade afetiva ou firmeza assertiva) emergem buscando síntese.",
        "Esse movimento restringe-se a pessoas que jamais estabeleceram vínculos conjugais na juventude."
      ],
      correctIndex: 2,
      explanation: "Jung notou que, na meia-idade, a psique compensa papéis de gênero unilaterais assumidos na juventude, convidando à integração de qualidades de Eros/vinculação (Anima) e Logos/agência (Animus) — hoje relidas pela clínica pós-junguiana de modo não binarista."
    },
    {
      id: "jung-problema-meiaidade-15",
      difficulty: "medio",
      question: "Segundo Murray Stein ('In Midlife', 1983), qual é o papel do estado de 'liminaridade' durante a travessia da meia-idade?",
      options: [
        "É o espaço transicional de 'não saber' entre a identidade antiga e a nova, que exige sustentação paciente.",
        "É um erro técnico da análise que deve ser abreviado imediatamente com mudanças bruscas de carreira.",
        "É a fase final de integração plena em que toda incerteza existencial foi definitivamente superada.",
        "É uma defesa regressiva na qual o Ego recusa qualquer contato com sonhos ou imagens vindas do inconsciente."
      ],
      correctIndex: 0,
      explanation: "Inspirado nos ritos de passagem (van Gennep), Stein (1983) destacou a liminaridade como o intervalo fértil entre separação da Persona antiga e reintegração: tentar encurtar essa incerteza com fugas precipitadas apenas repete o padrão antigo."
    },
    {
      id: "jung-problema-meiaidade-16",
      difficulty: "medio",
      question: "O que significa a advertência clínica de Jung sobre o peso psicológico da 'vida não vivida dos pais' em crises identitárias?",
      options: [
        "Que pais jamais devem narrar sua história profissional ou seus sonhos juvenis aos próprios filhos.",
        "Que adultos que abdicam de seus próprios potenciais tendem a projetar inconscientemente essas metas nos filhos.",
        "Que os filhos possuem o dever ético de realizar na idade adulta os projetos interrompidos pelos genitores.",
        "Que a herança material recebida da família de origem bloqueia necessariamente a individuação adulta."
      ],
      correctIndex: 1,
      explanation: "Jung advertiu que nada pesa mais sobre os filhos do que a vida não vivida dos pais: quando o adulto foge de seus próprios talentos e desejos, tende a cobrar dos filhos que os realizem. Assumir a própria meia-idade liberta também a geração seguinte."
    },
    {
      id: "jung-problema-meiaidade-17",
      difficulty: "dificil",
      question: "Na psicologia pós-junguiana de James Hollis ('A Passagem do Meio', 1993), o que define a 'personalidade provisória' que entra em crise na meia-idade?",
      options: [
        "A identidade adaptativa montada na juventude sob expectativas parentais e defesas infantis que fica estreita.",
        "Um transtorno dissociativo transitório desencadeado pela perda súbita de papéis profissionais na empresa.",
        "O núcleo arquetípico imutável do Self que se manifesta plenamente logo no final da adolescência.",
        "A postura madura e flexível alcançada após atravessar a liminaridade e integrar a função inferior."
      ],
      correctIndex: 0,
      explanation: "James Hollis (1993) nomeou 'personalidade provisória' o contrato implícito construído na primeira metade da vida para sobreviver e pertencer à família/cultura. Seu colapso doloroso na Passagem do Meio abre a chance de assumir a própria autoria psíquica."
    },
    {
      id: "jung-problema-meiaidade-18",
      difficulty: "dificil",
      question: "Em 'O Eu e o Inconsciente' (1928), qual diferença estrutural Jung traça entre 'individualismo' e 'individuação', crucial diante de crises de meia-idade?",
      options: [
        "Individualismo é próprio da segunda metade da vida, enquanto individuação ocorre apenas na infância.",
        "Individualismo infla caprichos egoicos contra o coletivo; individuação aprofunda o vínculo ético social.",
        "Não há distinção conceitual: ambos defendem romper todos os laços comunitários em prol do Ego.",
        "Individuação exige submeter-se integralmente às normas da massa social para evitar qualquer conflito pessoal."
      ],
      correctIndex: 1,
      explanation: "Jung (1928, OC Vol. 7/2) rejeitou frontalmente confundir individuação com egoísmo narcísico: ao diferenciar-se da massa e retirar projeções da Sombra, o indivíduo em individuação torna-se mais responsável, compassivo e útil à coletividade."
    },
    {
      id: "jung-problema-meiaidade-19",
      difficulty: "dificil",
      question: "Por que a travessia pessoal de Jung entre 1913 e 1918 (registrada no 'Livro Vermelho') tornou-se paradigmática para sua clínica da meia-idade?",
      options: [
        "Porque ele abandonou família e consultório para viver em retiro isolado até encerrar sua crise.",
        "Porque concluiu que imagens oníricas intensas na meia-idade devem ser suprimidas pela lógica racional pura.",
        "Porque confirmou que o confronto com o inconsciente só é seguro sem vínculos concretos cotidianos.",
        "Porque sustentou o diálogo com imagens profundas ancorado em sua família e clínica, gerando sua obra."
      ],
      correctIndex: 3,
      explanation: "Perto dos 38 anos, após romper com Freud, Jung atravessou sua própria 'confrontação com o inconsciente' mantendo firme ancoragem na realidade cotidiana (família, profissão, endereço) — experiência da qual nasceram os conceitos de individuação e imaginação ativa."
    },
    {
      id: "jung-problema-meiaidade-20",
      difficulty: "dificil",
      question: "Na metáfora alquímica de Jung ('Psicologia e Alquimia', 1944), qual estágio simboliza a fase de luto, escurecimento e dissolução da Persona antiga na crise?",
      options: [
        "Rubedo, fase final da encarnação luminosa e integração plena dos opostos na vida cotidiana.",
        "Albedo, etapa de purificação reflexiva e clareza consciente posterior à dissolução das ilusões.",
        "Nigredo, etapa de escurecimento e putrefação em que estruturas rígidas se dissolvem gerando fertilidade.",
        "Coniunctio imediata, união harmônica instantânea entre Ego e Self que dispensa a travessia da dor."
      ],
      correctIndex: 2,
      explanation: "Na leitura alquímica de Jung (1944), a nigredo marca o encontro com a Sombra, o vazio e a perda das certezas da Persona — fase angustiante, mas solo indispensável para que emerjam depois a clareza da albedo e a integração viva da rubedo."
    },
    {
      id: "jung-problema-meiaidade-21",
      difficulty: "dificil",
      question: "Qual risco psicológico Jung denomina 'inflação psíquica' quando um adulto na meia-idade entra em contato abrupto com arquétipos profundos (ex.: Velho Sábio)?",
      options: [
        "O Ego retrai-se em autodepreciação extrema, esquecendo suas habilidades construídas na juventude.",
        "O Ego integra de imediato a Sombra e a função inferior sem necessitar de elaboração simbólica.",
        "O Ego identifica-se literalmente ao arquétipo, caindo em grandiosidade, dogmatismo e perda de humildade.",
        "O Ego desenvolve ceticismo materialista rígido que impede a percepção de qualquer símbolo onírico."
      ],
      correctIndex: 2,
      explanation: "Na inflação psíquica (Jung, 1928), o Ego confunde sua própria pessoa com o poder numinoso do arquétipo, gerando arrogo messiânico ou certeza absoluta. A individuação madura exige humildade: o Ego dialoga com o Self, mas nunca é o Self total."
    },
    {
      id: "jung-problema-meiaidade-22",
      difficulty: "dificil",
      question: "No modelo do 'eixo Ego-Self' sistematizado por Edward Edinger ('Ego and Archetype', 1972), qual reposicionamento caracteriza a segunda metade da vida?",
      options: [
        "Após diferenciar-se na juventude para ganhar autonomia, o Ego retorna em diálogo humilde com o Self.",
        "O Ego deve assumir comando tirânico absoluto sobre o inconsciente para eliminar qualquer ambivalência.",
        "O Ego precisa dissolver-se integralmente retornando à fusão indiferenciada própria do recém-nascido.",
        "O eixo Ego-Self desliga-se na meia-idade para que a Persona opere sem interferência do inconsciente."
      ],
      correctIndex: 0,
      explanation: "Edinger (1972) mostrou que o desenvolvimento move-se em dois tempos: na primeira metade o Ego separa-se do Self para conquistar firmeza e adaptação; na segunda, um Ego coeso pode relativizar-se e servir conscientemente à totalidade do Self."
    },
    {
      id: "jung-problema-meiaidade-23",
      difficulty: "dificil",
      question: "Como a clínica junguiana trabalha a polaridade arquetípica entre 'Puer Aeternus' (eterno jovem) e 'Senex' (ordem/ancião) nas crises da meia-idade?",
      options: [
        "Eliminando a espontaneidade do Puer para consolidar definitivamente a rigidez disciplinar fria do Senex.",
        "Integrando os dois polos: unir a vitalidade e abertura do Puer à consistência e sabedoria do Senex.",
        "Incentivando o afastamento de compromissos adultos para preservar a liberdade criativa do Puer.",
        "Substituindo ambos os arquétipos por metas financeiras objetivas voltadas à segurança na velhice."
      ],
      correctIndex: 1,
      explanation: "O Puer sem Senex foge do tempo, dos limites e dos compromissos; o Senex sem Puer petrifica-se em cinismo, rotina estéril e rigidez. A maturidade integra renovação imaginativa (Puer) com responsabilidade encarnada no tempo (Senex)."
    },
    {
      id: "jung-problema-meiaidade-24",
      difficulty: "dificil",
      question: "O que indicam a 'função transcendente' (Jung, 1916/1957) e os achados empíricos do ciclo vital (Lachman et al., 2015) sobre atravessar a meia-idade?",
      options: [
        "A crise dramática da meia-idade é biologicamente inevitável em quase 100% dos adultos acima dos 40 anos.",
        "A função transcendente resolve conflitos suprimindo o polo inconsciente em favor da lógica prática.",
        "Pesquisas empíricas negam qualquer reavaliação de prioridades na meia-idade, reduzindo tudo a renda.",
        "A crise dramática atinge uma minoria; sustentar a tensão dos opostos permite uma terceira via criativa."
      ],
      correctIndex: 3,
      explanation: "Lachman, Teshale & Agrigoroaei (2015) mostraram que crises estereotipadas atingem cerca de 10–20% dos adultos, sendo a meia-idade um ponto pivô real de reavaliação; na clínica junguiana, a função transcendente sustenta os opostos até surgir uma síntese inédita."
    }
  ];

  // =========================================================================
  // 8. Sonhos & Pesadelos na Clinica Junguiana (24 perguntas: 8F/8M/8D)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["jung-problema-sonhos"] = [
    {
      id: "jung-problema-sonhos-01",
      difficulty: "facil",
      question: "Qual diferença fundamental separa a teoria dos sonhos de Sigmund Freud da concepção clínica de Carl Gustav Jung?",
      options: [
        "Para Freud o sonho disfarça desejos recalcados; para Jung expressa diretamente a psique para compensar.",
        "Para Freud sonhos expressam arquétipos coletivos; para Jung restringem-se a traumas reais vividos na infância.",
        "Para ambos os autores todo sonho funciona como um dicionário fixo de signos com tradução unívoca.",
        "Para Jung o sonho serve apenas como descarga motora do sono REM sem qualquer função autorreguladora."
      ],
      correctIndex: 0,
      explanation: "Em 'Dreams' (1974) e OC Vol. 16/1, Jung divergiu da tese freudiana da fachada censurada: o sonho não tenta esconder nada de propósito, mas fala em linguagem simbólica própria para compensar a unilateralidade da consciência."
    },
    {
      id: "jung-problema-sonhos-02",
      difficulty: "facil",
      question: "O que descreve a 'função compensatória' dos sonhos na Psicologia Analítica de Carl Gustav Jung?",
      options: [
        "O sonho repete literalmente as convicções que o Ego já defende durante a vigília para reforçá-las.",
        "O sonho realiza de forma disfarçada apenas desejos infantis sexuais reprimidos pelo Superego moral.",
        "O sonho prevê literalmente acontecimentos futuros externos independentemente das escolhas conscientes do sujeito.",
        "O inconsciente traz perspectivas opostas ou faltantes à postura unilateral do Ego, buscando equilíbrio."
      ],
      correctIndex: 3,
      explanation: "Para Jung (1954, 1974), a psique é autorreguladora: quando a atitude consciente torna-se rígida, inflada ou desconectada de afetos vitais, o sonho apresenta imagens compensatórias trazendo o que o Ego ignora para restabelecer equilíbrio."
    },
    {
      id: "jung-problema-sonhos-03",
      difficulty: "facil",
      question: "Por que os 'dicionários prontos de sonhos' (com traduções fixas para serpentes, casas ou quedas) são rejeitados na clínica junguiana?",
      options: [
        "Porque motivos simbólicos semelhantes jamais se repetem em culturas diferentes ao longo da história.",
        "Porque Jung restringiu o trabalho analítico apenas a sonhos que contenham textos escritos explícitos.",
        "Porque o símbolo é vivo e polissêmico, dependendo das associações pessoais e do momento do sonhador.",
        "Porque a clínica junguiana utiliza exclusivamente paralelos mitológicos, descartando relatos pessoais."
      ],
      correctIndex: 2,
      explanation: "Em Jung (OC Vol. 16/1), um símbolo onírico não é um signo com tradução fixa: a mesma imagem (como uma casa ou cobra) assume sentidos distintos conforme a biografia, o afeto e a situação consciente imediata de quem sonha."
    },
    {
      id: "jung-problema-sonhos-04",
      difficulty: "facil",
      question: "Na metodologia clínica de Jung para interpretar sonhos, qual diferença separa o 'nível objetivo' do 'nível subjetivo'?",
      options: [
        "O nível objetivo interpreta apenas pesadelos traumáticos; o subjetivo interpreta apenas sonhos felizes.",
        "O objetivo remete figuras a pessoas reais externas; o subjetivo lê cada figura como parte da psique.",
        "O objetivo aplica amplificação mitológica coletiva; o subjetivo limita-se à neurociência do sono REM.",
        "O objetivo exige que o analista proponha a leitura só; o subjetivo proíbe qualquer associação pessoal."
      ],
      correctIndex: 1,
      explanation: "Alternar entre nível objetivo e subjetivo é habilidade central em Jung (1974): um chefe hostil no sonho pode apontar uma tensão concreta no trabalho (nível objetivo) ou personificar um complexo crítico interno do próprio sonhador (nível subjetivo)."
    },
    {
      id: "jung-problema-sonhos-05",
      difficulty: "facil",
      question: "Como a clínica junguiana compreende os sonhos recorrentes e os pesadelos persistentes (não puramente pós-traumáticos)?",
      options: [
        "Como ruídos aleatórios do sono sem relação funcional com a atitude consciente do Ego na vigília.",
        "Como alertas insistentes do inconsciente trazendo complexos, conteúdos da Sombra ou temas ignorados.",
        "Como evidência de bloqueio criativo que impede o inconsciente de produzir novos enredos simbólicos ricos.",
        "Como premonições literais inevitáveis de ameaças físicas externas prestes a atingir o sonhador."
      ],
      correctIndex: 1,
      explanation: "Quando a consciência ignora repetidamente um conflito, limite ou aspecto da Sombra, a psique autorreguladora tende a 'aumentar o volume': sonhos recorrentes e pesadelos assustam para romper a indiferença egoica e convocar elaboração."
    },
    {
      id: "jung-problema-sonhos-06",
      difficulty: "facil",
      question: "O que define a técnica da 'imaginação ativa' desenvolvida por Carl Gustav Jung no trabalho clínico com figuras oníricas?",
      options: [
        "Induzir relaxamento hipnótico profundo para reescrever o roteiro do sonho segundo o desejo do Ego.",
        "Substituir o relato do sonho por mitos gregos clássicos que tenham enredo semelhante ao pesadelo.",
        "Um diálogo desperto, consciente e participativo com imagens do inconsciente sem manipulá-las.",
        "Um devaneio passivo de fuga imaginativa em que o Ego abandona a consciência crítica cotidiana."
      ],
      correctIndex: 2,
      explanation: "Diferente do devaneio evasivo e da visualização guiada controlada pelo Ego, a imaginação ativa (Jung, 1954) mantém o Ego desperto e eticamente engajado dialogando com a imagem autônoma do sonho — via escrita, desenho ou diálogo — sem forçar o desfecho."
    },
    {
      id: "jung-problema-sonhos-07",
      difficulty: "facil",
      question: "O que distingue os chamados 'grandes sonhos' dos 'pequenos sonhos' na Psicologia Analítica de Jung?",
      options: [
        "Grandes sonhos duram fisicamente mais tempo durante a madrugada; pequenos sonhos duram segundos.",
        "Grandes sonhos ocorrem apenas em analistas experientes; pequenos sonhos ocorrem em qualquer adulto.",
        "Grandes sonhos tratam apenas de fatos práticos do dia; pequenos sonhos trazem símbolos arquetípicos puros.",
        "Grandes sonhos trazem imagens arquetípicas numinosas em momentos decisivos de crise ou individuação."
      ],
      correctIndex: 3,
      explanation: "Inspirado também em tradições indígenas, Jung diferenciou pequenos sonhos (cotidianos, ligados ao inconsciente pessoal) de grandes sonhos: intensos, numinosos e ricos em simbolismo do inconsciente coletivo, marcando grandes viradas vitais."
    },
    {
      id: "jung-problema-sonhos-08",
      difficulty: "facil",
      question: "O que são 'sonhos prospectivos' na teoria onírica de Carl Gustav Jung (1974)?",
      options: [
        "Sonhos que esboçam simbolicamente potenciais de desenvolvimento futuro e soluções ainda inconscientes.",
        "Profecias literais infalíveis que eliminam a liberdade de escolha consciente do indivíduo durante a vigília.",
        "Sonhos que apenas reproduzem fielmente memórias infantis traumáticas dos cinco primeiros anos.",
        "Sonhos induzidos exclusivamente por medicamentos indutores do sono sem vínculo com a biografia."
      ],
      correctIndex: 0,
      explanation: "Sem caráter místico ou fatalista, os sonhos prospectivos refletem a capacidade do inconsciente de combinar percepções subliminares e potenciais em gestação, antecipando caminhos simbólicos possíveis para o amadurecimento do sujeito."
    },
    {
      id: "jung-problema-sonhos-09",
      difficulty: "medio",
      question: "Qual distinção metodológica separa a 'associação livre' freudiana da 'circunambulação' (associação dirigida) adotada por Jung nos sonhos?",
      options: [
        "Na circunambulação o paciente não fornece associações pessoais, ouvindo apenas o relato mitológico.",
        "A associação livre permanece fixa numa única imagem, enquanto a circunambulação busca cadeias longas.",
        "A associação livre desliza para longe do sonho; a circunambulação gira em torno da própria imagem.",
        "Ambas são metodologicamente idênticas, diferindo apenas pelo uso do divã ou das poltronas face a face."
      ],
      correctIndex: 2,
      explanation: "Jung notou que a associação livre em cadeia linear leva a complexos de qualquer modo, mas afasta o paciente da especificidade do sonho. A circunambulação retorna repetidamente à própria imagem onírica ('o que é essa ponte para você?')."
    },
    {
      id: "jung-problema-sonhos-10",
      difficulty: "medio",
      question: "Em que momento e com qual critério o analista junguiano recorre ao método da 'amplificação' no trabalho clínico com um sonho?",
      options: [
        "Antes de ouvir o sonhador, apresentando paralelos mitológicos eruditos para orientar sua percepção.",
        "Após explorar as associações pessoais, enriquecendo motivos arquetípicos com paralelos culturais.",
        "Em substituição às associações pessoais sempre que o paciente demonstra resistência ao relato.",
        "Exclusivamente em sonhos cotidianos banais para transformar restos diurnos em grandes narrativas."
      ],
      correctIndex: 1,
      explanation: "A regra clínica em Jung começa sempre pelo contexto de vida e associações pessoais do sonhador; apenas quando surgem motivos arquetípicos coletivos para os quais faltam associações pessoais (como labirinto ou mandala), a amplificação cultural ilumina o símbolo."
    },
    {
      id: "jung-problema-sonhos-11",
      difficulty: "medio",
      question: "Um executivo extremamente autoconfiante que nega qualquer limite sonha repetidamente dirigindo um carro luxuoso sem freios numa ladeira escura. Qual leitura junguiana é coerente?",
      options: [
        "O sonho compensa a inflação egoica, alertando simbolicamente para a perda de controle e o risco.",
        "O sonho confirma a força da Persona profissional e incentiva acelerar ainda mais o ritmo laboral.",
        "O sonho deve ser lido apenas como aviso literal de falha mecânica real no automóvel da garagem.",
        "O sonho representa realização disfarçada de um desejo infantil recalcado de ser piloto de corrida."
      ],
      correctIndex: 0,
      explanation: "Pela função compensatória (Jung, 1974), quando o Ego na vigília se sente onipotente e no controle absoluto ('está tudo sob controle'), o inconsciente contrabalança com imagens vívidas de carro sem freios ou queda, convidando à prudência."
    },
    {
      id: "jung-problema-sonhos-12",
      difficulty: "medio",
      question: "Uma paciente relata sonhar frequentemente com um invasor furioso tentando arrombar sua porta enquanto ela se esconde. No nível subjetivo, o que o invasor pode representar?",
      options: [
        "Uma previsão literal inevitável de invasão domiciliar que exige reforço imediato nas fechaduras.",
        "Um resíduo visual neutro da televisão noturna sem conexão afetiva alguma com a dinâmica da personalidade.",
        "Um sintoma exclusivo de transtorno delirante persecutório que contraindica psicoterapia analítica.",
        "Um conteúdo da Sombra (raiva, assertividade ou vitalidade excluída da Persona) pedindo reconhecimento."
      ],
      correctIndex: 3,
      explanation: "Na leitura subjetiva junguiana, figuras ameaçadoras do mesmo perfil do sonhador frequentemente personificam aspectos rejeitados da Sombra: quanto mais o Ego foge e tranca a porta, mais assustadora parece a figura; ao dialogar com ela, integra-se sua energia."
    },
    {
      id: "jung-problema-sonhos-13",
      difficulty: "medio",
      question: "Qual postura epistemológica fundamental Carl Gustav Jung recomendava ao analista diante de cada novo sonho trazido pelo analisando?",
      options: [
        "Apresentar uma leitura simbólica imediata nos primeiros minutos para mostrar segurança técnica.",
        "Aplicar rigorosamente o catálogo de arquétipos clássicos antes de escutar o contexto da semana.",
        "Aproximar-se com humildade ('não sei o que este sonho significa'), construindo sentido com o paciente.",
        "Pedir que o paciente pare de anotar sonhos em diário para evitar racionalização durante a vigília."
      ],
      correctIndex: 2,
      explanation: "Jung (1954/2011) dizia a si mesmo diante de cada sonho: 'Não tenho a menor ideia do que este sonho significa — preciso esquecer minhas teorias'. Essa humildade fenomenológica protege a singularidade viva da mensagem onírica."
    },
    {
      id: "jung-problema-sonhos-14",
      difficulty: "medio",
      question: "Por que acompanhar uma 'série de sonhos' longitudinalmente (corroborada empiricamente por Christian Roesler, 2018) é mais confiável que analisar um sonho isolado?",
      options: [
        "Porque sonhos isolados nunca possuem estrutura dramática nem função compensatória identificável.",
        "Porque séries oníricas eliminam a necessidade de investigar as associações pessoais do sonhador.",
        "Porque permite transformar os sonhos em escores psicométricos padronizados para laudos forenses.",
        "Porque a série revela padrões recorrentes, evolução do Ego onírico e correções do inconsciente."
      ],
      correctIndex: 3,
      explanation: "Jung (1974) e pesquisas empíricas de Roesler (2018) mostraram que séries oníricas fornecem seu próprio contexto autoexplicativo: sonhos subsequentes confirmam ou corrigem interpretações anteriores e refletem objetivamente a melhora clínica."
    },
    {
      id: "jung-problema-sonhos-15",
      difficulty: "medio",
      question: "Qual critério distingue rigorosamente a 'imaginação ativa' junguiana tanto do devaneio passivo quanto da visualização guiada dirigida pelo Ego?",
      options: [
        "Na imaginação ativa o Ego controla todo o enredo para garantir que o pesadelo termine em paz.",
        "Na imaginação ativa o Ego dialoga desperto e eticamente com a imagem autônoma, sem manipular o desfecho.",
        "No devaneio passivo o Ego confronta a Sombra com responsabilidade ética, diferente da imaginação ativa.",
        "A imaginação ativa exige regressão hipnótica sem memória posterior do diálogo ocorrido na sessão."
      ],
      correctIndex: 1,
      explanation: "Para Jung, a imaginação ativa exige equilíbrio delicado: o Ego não se deixa arrastar passivamente (devaneio escapista) nem força um final feliz artificial (visualização controlada), mas escuta a imagem autônoma e assume o confronto ético no cotidiano."
    },
    {
      id: "jung-problema-sonhos-16",
      difficulty: "medio",
      question: "Como terapeuta e paciente avaliam, na clínica junguiana, se uma hipótese interpretativa construída para um sonho é realmente válida?",
      options: [
        "Pela ressonância viva no sonhador ('clique' afetivo), mobilização psíquica e confirmação nos sonhos.",
        "Pela sofisticação erudita dos mitos citados pelo analista, mesmo sem eco emocional no paciente.",
        "Pela concordância imediata e passiva do paciente com a primeira leitura formulada pelo terapeuta.",
        "Pela correspondência exata do símbolo onírico com definições padronizadas de manuais simbólicos."
      ],
      correctIndex: 0,
      explanation: "Em Jung (1954), uma interpretação brilhante que não produz ressonância viva no paciente é clinicamente estéril ou equivocada. A validação autêntica aparece no 'clique' emocional/simbólico, na abertura de consciência e no retorno dos sonhos seguintes."
    },
    {
      id: "jung-problema-sonhos-17",
      difficulty: "dificil",
      question: "Jung observou que muitos sonhos completos organizam-se como o drama grego em quatro etapas. Qual sequência corresponde corretamente a essas fases?",
      options: [
        "Condensação imagética, deslocamento afetivo, figurabilidade simbólica e elaboração secundária consciente.",
        "Exposição (cenário e figuras), desenvolvimento, peripécia (ponto de virada) e lise (desfecho).",
        "Negação inicial, raiva persecutória, barganha simbólica e aceitação compensatória final.",
        "Nigredo onírica, albedo reflexiva, citrinitas criativa e rubedo integradora imediata."
      ],
      correctIndex: 1,
      explanation: "Em 'A Prática da Psicoterapia' (OC Vol. 16/1), Jung estruturou o drama onírico em Exposição, Desenvolvimento, Peripécia (clímax/virada) e Lise (resultado — frequentemente ausente em pesadelos interrompidos). Condensação e deslocamento são mecanismos freudianos."
    },
    {
      id: "jung-problema-sonhos-18",
      difficulty: "dificil",
      question: "Em que consiste a distinção rigorosa de Carl Gustav Jung entre 'signo' (ou alegoria) e 'símbolo vivo' na leitura dos sonhos?",
      options: [
        "O símbolo traduz de modo fixo algo já conhecido; o signo remete ao mistério do inconsciente coletivo.",
        "Signos surgem apenas em grandes sonhos arquetípicos; símbolos aparecem apenas em restos diurnos.",
        "O signo aponta para algo já conhecido e traduzível; o símbolo expressa o que ainda excede a razão.",
        "Não há distinção técnica em Jung, pois ambos designam metáforas convencionais de fácil tradução."
      ],
      correctIndex: 2,
      explanation: "Para Jung (OC Vol. 6 e 8/1), reduzir um símbolo vivo a mero signo (leitura semiótica fixa) mata sua potência transformadora. O símbolo genuíno permanece vivo e polissêmico justamente por fazer ponte com dimensões psíquicas ainda em gestação."
    },
    {
      id: "jung-problema-sonhos-19",
      difficulty: "dificil",
      question: "Diante de pesadelos pós-traumáticos repetitivos que reencenam quase literalmente um evento violento (como no TEPT), qual nuance clínica o próprio Jung e a clínica atual destacam?",
      options: [
        "Têm caráter reativo/repetitivo tentando assimilar um choque excessivo, exigindo estabilização prévia.",
        "Confirmam sempre a função compensatória clássica, pedindo amplificação mitológica já na primeira sessão.",
        "Indicam realização disfarçada de desejo sexual infantil que deve ser interpretada imediatamente.",
        "Exigem aplicação intensa de imaginação ativa logo após o trauma para acelerar a descarga emocional."
      ],
      correctIndex: 0,
      explanation: "Jung distinguiu sonhos compensatórios de sonhos traumáticos reativos, nos quais a psique repete o impacto excessivo ainda não metabolizado. Na clínica contemporânea, prioriza-se segurança, estabilização somática e manejo do sono antes de amplificações."
    },
    {
      id: "jung-problema-sonhos-20",
      difficulty: "dificil",
      question: "Qual é a principal contraindicação clínica (ou precaução ética severa) para o emprego da técnica da 'imaginação ativa' em psicoterapia analítica?",
      options: [
        "Pacientes adultos com facilidade para escrita criativa ou expressão plástica que recordam sonhos.",
        "Pacientes na passagem da meia-idade com sólido teste de realidade e questionamentos existenciais maduros.",
        "Pacientes que trazem sonhos recorrentes envolvendo a figura do analista no início do tratamento.",
        "Pacientes com estrutura egoica frágil, psicose ativa ou dissociação grave sob risco de inundação."
      ],
      correctIndex: 3,
      explanation: "Conforme destacado na biblioteca clínica (Jung, OC Vol. 16/1), a imaginação ativa exige Ego coeso e sólido teste de realidade para sustentar o encontro com conteúdos inconscientes intensos sem desorganização psicótica ou perda de fronteira realidade-fantasia."
    },
    {
      id: "jung-problema-sonhos-21",
      difficulty: "dificil",
      question: "Na clínica junguiana fina, qual diferença separa as funções 'compensatória', 'complementar' e 'redutiva' de um sonho?",
      options: [
        "Apenas sonhos redutivos pertencem à clínica junguiana; compensatórios e complementares são freudianos.",
        "Compensatórios ocorrem só na juventude; complementares só na meia-idade; redutivos só na velhice.",
        "As três expressões são sinônimos perfeitos do mecanismo de censura onírica diante de desejos recalcados.",
        "Compensatória traz o oposto; complementar acrescenta nuances faltantes; redutiva desinfla grandiosidade."
      ],
      correctIndex: 3,
      explanation: "Embora 'compensação' seja o termo amplo mais célebre em Jung, a clínica apurada observa se o sonho contrabalança diretamente a postura egoica, complementa suavemente lacunas ou atua de modo redutivo desinflando pretensões grandiosas do Ego."
    },
    {
      id: "jung-problema-sonhos-22",
      difficulty: "dificil",
      question: "Qual valor diagnóstico e simbólico Jung atribuía aos 'sonhos iniciais' trazidos nas primeiras semanas de análise (frequentemente incluindo o consultório ou o analista)?",
      options: [
        "Costumam ser descartados como resistência superficial até completar o primeiro ano de vínculo.",
        "Frequentemente condensam um panorama simbólico do conflito central, das defesas e da transferência.",
        "Servem apenas para decidir a interrupção imediata da terapia quando trazem figuras hostis ao analista.",
        "Representam resíduos aleatórios do novo ambiente sem implicação para o processo de individuação."
      ],
      correctIndex: 1,
      explanation: "Jung (1954) dava atenção especial aos sonhos iniciais da análise: muitas vezes o inconsciente apresenta logo no começo uma imagem panorâmica da situação psíquica, da dinâmica transferencial e até de recursos prospectivos mobilizados pelo encontro."
    },
    {
      id: "jung-problema-sonhos-23",
      difficulty: "dificil",
      question: "Na Psicologia Arquetípica de James Hillman ('Re-Visioning Psychology', 1975), qual diretriz metodológica sobre sonhos sintetiza a máxima 'ficar com a imagem' (stick to the image)?",
      options: [
        "Traduzir o mais rápido possível cada animal ou figura do sonho em um conceito psicopatológico formal.",
        "Substituir imagens oníricas sombrias por cenários harmônicos para reduzir o desconforto emocional.",
        "Honrar a precisão concreta e poética da imagem sem reduzi-la apressadamente a fórmulas conceituais.",
        "Interpretar todas as imagens exclusivamente no nível objetivo literal para ancorar o paciente no dia."
      ],
      correctIndex: 2,
      explanation: "Hillman (1975) radicalizou o respeito fenomenológico de Jung à imagem: um 'cão preto ferido sob a chuva' não deve ser empobrecido como simples 'instinto reprimido'; permanecer com a textura exata da imagem preserva a vitalidade imaginal da alma."
    },
    {
      id: "jung-problema-sonhos-24",
      difficulty: "dificil",
      question: "Durante uma crise de desorientação profunda, uma paciente sonha descobrir um jardim circular com quatro caminhos convergindo para uma fonte luminosa. O que indica essa imagem em Jung e no diálogo atual (Zhu, 2013)?",
      options: [
        "Uma mandala (quaternidade centrada), símbolo arquetípico do Self que busca ordenação e regulação.",
        "Um sinal exclusivo de neurose obsessiva por simetria sem relação com o processo de individuação.",
        "Uma evidência literal de previsão mística do futuro confirmada pela neurociência cognitiva do sono.",
        "Um resto diurno neutro sem qualquer convergência funcional com a regulação emocional do sono REM."
      ],
      correctIndex: 0,
      explanation: "Jung documentou o surgimento espontâneo de mandalas (círculos quaternários centrados) em momentos de caos psíquico como símbolo autorregulador de totalidade do Self — função reguladora que dialoga parcialmente com a neurociência do sono (Zhu, 2013), sem misticismo."
    }
  ];

  // =========================================================================
  // 9. Documentos & Laudos Psicologicos - Res. CFP 06/2019 (24: 8F/8M/8D)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["ava-problema-laudos"] = [
    {
      id: "ava-problema-laudos-01",
      difficulty: "facil",
      question: "Qual normativa vigente do Conselho Federal de Psicologia institui as regras para a elaboração de documentos escritos pela(o) psicóloga(o), revogando a antiga Res. CFP nº 07/2003?",
      options: [
        "Resolução CFP nº 01/2009, que dispõe sobre a obrigatoriedade do registro documental em psicologia.",
        "Resolução CFP nº 31/2022, que estabelece diretrizes de Avaliação Psicológica e regulamenta o SATEPSI.",
        "Resolução CFP nº 06/2019, que institui as modalidades, estruturas e regras dos documentos escritos.",
        "Resolução CFP nº 08/2010, que normatiza a atuação de perito e assistente técnico no Judiciário."
      ],
      correctIndex: 2,
      explanation: "A Resolução CFP nº 06/2019 revogou a Res. nº 07/2003 e atualizou modalidades e estruturas dos documentos psicológicos. A Res. nº 01/2009 trata de registro documental/prontuário, a nº 31/2022 do SATEPSI e a nº 08/2010 da atuação pericial."
    },
    {
      id: "ava-problema-laudos-02",
      difficulty: "facil",
      question: "Quais são as seis modalidades de documentos psicológicos formalmente previstas no Art. 8º da Resolução CFP nº 06/2019?",
      options: [
        "Prontuário, Declaração, Atestado Psicológico, Relatório Clínico, Laudo Pericial e Parecer Técnico.",
        "Anamnese, Declaração, Atestado Psicológico, Relatório Escolar, Laudo Psicológico e Parecer Forense atual.",
        "Declaração, Atestado Médico, Relatório Psicológico, Evolução Diária, Laudo e Parecer Psicológico.",
        "Declaração, Atestado Psicológico, Relatório Psicológico, Relatório Multiprofissional, Laudo e Parecer."
      ],
      correctIndex: 3,
      explanation: "O Art. 8º da Resolução CFP nº 06/2019 estabelece exatamente essas seis modalidades (incluindo a inovação do Relatório Multiprofissional). O prontuário é registro documental regido pela Res. CFP nº 01/2009, não modalidade da Res. 06/2019."
    },
    {
      id: "ava-problema-laudos-03",
      difficulty: "facil",
      question: "De acordo com o Art. 9º, § 2º da Resolução CFP nº 06/2019, qual conteúdo é EXPRESSAMENTE VEDADO constar em uma Declaração?",
      options: [
        "O registro de sintomas, situações psicológicas, estados emocionais ou hipóteses diagnósticas.",
        "A informação objetiva de dias e horários em que o paciente compareceu ao serviço psicológico.",
        "O nome completo e o número de inscrição no Conselho Regional de Psicologia da(o) profissional.",
        "A indicação pontual de que o interessado encontra-se em acompanhamento psicológico regular."
      ],
      correctIndex: 0,
      explanation: "Na Resolução CFP nº 06/2019 (Art. 9º), a Declaração informa apenas fatos objetivos sobre prestação do serviço (comparecimento, horários, acompanhamento), sendo expressamente proibido incluir sintomas, estados psicológicos ou códigos diagnósticos."
    },
    {
      id: "ava-problema-laudos-04",
      difficulty: "facil",
      question: "Quais são exatamente os seis itens estruturais obrigatórios do Laudo Psicológico definidos no Art. 13º da Resolução CFP nº 06/2019?",
      options: [
        "Identificação, Descrição da demanda, Procedimento, Análise, Conclusão e Encaminhamento opcional.",
        "Identificação, Descrição da demanda, Procedimento, Análise, Conclusão e Referências bibliográficas.",
        "Identificação, Histórico familiar, Protocolos brutos dos testes, Análise, Diagnóstico e Referências.",
        "Identificação, Descrição da demanda, Análise, Conclusão, Prazo de validade e Referências opcionais."
      ],
      correctIndex: 1,
      explanation: "O Art. 13º da Res. CFP nº 06/2019 fixa seis itens obrigatórios para o Laudo Psicológico: Identificação, Descrição da demanda, Procedimento, Análise, Conclusão e Referências. Protocolos brutos jamais são anexados; o Relatório tem 5 itens."
    },
    {
      id: "ava-problema-laudos-05",
      difficulty: "facil",
      question: "Qual é o prazo mínimo obrigatório de guarda dos documentos psicológicos e do material técnico que os fundamentou segundo as Resoluções CFP nº 06/2019 e nº 01/2009?",
      options: [
        "Cinco anos no mínimo, podendo ser ampliado por lei, determinação judicial ou necessidade do serviço.",
        "Dois anos para Declarações e Atestados e três anos para Relatórios, Laudos e Pareceres Psicológicos finais.",
        "Dez anos obrigatórios para qualquer documento emitido em consultório privado, sem exceção normativa.",
        "Um ano após a entrevista devolutiva, desde que o solicitante assine protocolo formal de recebimento."
      ],
      correctIndex: 0,
      explanation: "Tanto a Res. CFP nº 06/2019 (Art. 16º) quanto a Res. CFP nº 01/2009 determinam a guarda sigilosa dos documentos e registros documentais por no mínimo 5 anos, prazo ampliável em casos previstos em lei, determinação judicial ou interesse do serviço."
    },
    {
      id: "ava-problema-laudos-06",
      difficulty: "facil",
      question: "Qual é a diferença conceitual central entre Relatório Psicológico e Laudo Psicológico estabelecida pela Resolução CFP nº 06/2019?",
      options: [
        "O Relatório exige obrigatoriamente a seção de Referências; o Laudo dispensa fundamentação teórica.",
        "O Relatório comunica a atuação profissional geral; o Laudo resulta especificamente de Avaliação Psicológica.",
        "O Relatório restringe-se à área clínica privada; o Laudo restringe-se exclusivamente às perícias judiciais.",
        "Ambos resultam obrigatoriamente de testagem SATEPSI, diferindo apenas pela extensão em número de páginas."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 06/2019 esclareceu essa fronteira: o Relatório Psicológico (Art. 11º) descreve atuação e evolução em contextos diversos (como psicoterapia ou acompanhamento), enquanto o Laudo (Art. 13º) decorre formalmente de Avaliação Psicológica."
    },
    {
      id: "ava-problema-laudos-07",
      difficulty: "facil",
      question: "Um paciente em psicoterapia solicita um comprovante simples apenas para justificar ao empregador que esteve em consulta das 14h às 15h. Qual documento é cabível?",
      options: [
        "Atestado Psicológico contendo o código da CID referente à queixa tratada nas sessões clínicas.",
        "Relatório Psicológico detalhando o foco terapêutico para comprovar necessidade de ausência na jornada laboral.",
        "Parecer Psicológico respondendo tecnicamente sobre a compatibilidade entre terapia e jornada útil.",
        "Declaração informando pontualmente a data, o horário de comparecimento e a identificação profissional."
      ],
      correctIndex: 3,
      explanation: "Pelo princípio da parcimônia e sigilo (Res. CFP nº 06/2019, Art. 9º), para comprovar apenas comparecimento e horário utiliza-se Declaração — sem expor sintomas, diagnósticos ou detalhes clínicos que feririam a privacidade do paciente."
    },
    {
      id: "ava-problema-laudos-08",
      difficulty: "facil",
      question: "Na entrega de um Relatório Psicológico ou de um Laudo Psicológico ao interessado, qual procedimento ético-técnico é previsto no Art. 17º da Res. CFP nº 06/2019?",
      options: [
        "Encaminhar o arquivo diretamente ao solicitante terceiro sem dar acesso ou explicação ao avaliando.",
        "Arquivar o documento na clínica permitindo apenas leitura silenciosa no local, sem entrega de cópia.",
        "Realizar entrevista devolutiva para comunicar resultados e encaminhamentos, com protocolo de entrega.",
        "Entregar o documento apenas mediante presença de advogado quando houver encaminhamento institucional formal."
      ],
      correctIndex: 2,
      explanation: "O Art. 17º da Res. CFP nº 06/2019 determina que Relatórios e Laudos devem ser entregues com entrevista devolutiva ao(s) interessado(s) — ou justificativa registrada se inviável — garantindo compreensão acolhedora e registro formal de recebimento."
    },
    {
      id: "ava-problema-laudos-09",
      difficulty: "medio",
      question: "Em qual situação técnica a(o) psicóloga(o) deve emitir um 'Atestado Psicológico' conforme o Art. 10º da Resolução CFP nº 06/2019?",
      options: [
        "Para comprovar pontualmente horário de comparecimento em psicoterapia sem realizar avaliação prévia.",
        "Para certificar estado ou condição psicológica decorrente de avaliação visando afastamento ou aptidão.",
        "Para analisar metodologicamente um laudo psicológico contestado em processo judicial por terceiros.",
        "Para comunicar a evolução contínua de intervenções conjuntas de uma equipe hospitalar interdisciplinar."
      ],
      correctIndex: 1,
      explanation: "Conforme o Art. 10º da Res. CFP nº 06/2019, o Atestado Psicológico origina-se de avaliação psicológica prévia e certifica condição ou estado psicológico para fins específicos (justificar faltas, sugerir afastamento, atestar aptidão/inaptidão)."
    },
    {
      id: "ava-problema-laudos-10",
      difficulty: "medio",
      question: "Qual é a finalidade específica do 'Parecer Psicológico' (Art. 14º da Res. CFP nº 06/2019) e qual seção obrigatória do Laudo NÃO integra a estrutura do Parecer?",
      options: [
        "Resulta de avaliação psicológica breve do sujeito; dispensa a seção de Referências bibliográficas.",
        "Comunica evolução de acompanhamento psicoterápico; dispensa as seções de Demanda e Conclusão.",
        "Responde tecnicamente a questão-problema ou documento contestado; não possui o item 'Procedimento'.",
        "Certifica aptidão para atividades regulamentadas; dispensa integralmente a seção de Análise técnica."
      ],
      correctIndex: 2,
      explanation: "O Parecer Psicológico (Art. 14º) NÃO decorre de avaliação psicológica direta do sujeito, mas responde a questão-problema focal ou analisa documentos questionados. Possui 5 itens obrigatórios: Identificação, Demanda, Análise, Conclusão e Referências (sem Procedimento)."
    },
    {
      id: "ava-problema-laudos-11",
      difficulty: "medio",
      question: "Na elaboração do 'Relatório Multiprofissional' (Art. 12º da Res. CFP nº 06/2019), qual regra estrutura a seção de 'Análise' para proteger sigilo e autonomia profissional?",
      options: [
        "Um coordenador de qualquer área redige uma análise única fundida, ocultando a autoria de cada saber.",
        "A psicóloga anexa integralmente seu registro privativo de sessões para que a equipe redija a análise final.",
        "O Relatório Multiprofissional dispensa a seção de Análise, limitando-se à identificação e conclusão.",
        "Cada profissional elabora sua análise em separado com nome e categoria, podendo concluir em conjunto."
      ],
      correctIndex: 3,
      explanation: "No Art. 12º da Res. CFP nº 06/2019, Identificação, Demanda, Procedimentos e Conclusão podem ser redigidos conjuntamente, mas a Análise deve ser elaborada separadamente por cada profissional/categoria, garantindo autonomia técnica e sigilo."
    },
    {
      id: "ava-problema-laudos-12",
      difficulty: "medio",
      question: "Ao redigir um Laudo Psicológico para demanda escolar, o psicólogo descobre conflitos conjugais íntimos dos pais sem pertinência pedagógica. Qual diretriz da Res. CFP nº 06/2019 aplica-se?",
      options: [
        "Princípio da parcimônia e sigilo: registrar apenas informações estritamente pertinentes à finalidade.",
        "Princípio da transparência total: incluir todos os relatos coletados na entrevista para evitar omissão.",
        "Princípio da ampliação de demanda: redirecionar a conclusão do laudo escolar para terapia de casal.",
        "Princípio da literalidade documental: transcrever trechos literais da fala dos pais sem filtragem."
      ],
      correctIndex: 0,
      explanation: "Como documentos circulam por instituições fora do controle do autor, a Res. CFP nº 06/2019 e o Código de Ética exigem parcimônia e pertinência: incluir somente o estritamente necessário à demanda e ao destinatário, protegendo a intimidade dos envolvidos."
    },
    {
      id: "ava-problema-laudos-13",
      difficulty: "medio",
      question: "O que estabelece a Resolução CFP nº 06/2019 sobre os padrões de linguagem na redação de documentos psicológicos?",
      options: [
        "Priorizar jargões teóricos herméticos para resguardar a exclusividade do saber frente ao destinatário leigo.",
        "Adotar estilo coloquial informal e metáforas afetivas para aproximar o texto da comunicação diária.",
        "Reproduzir juízos morais emitidos por terceiros como fatos confirmados na descrição da demanda.",
        "Empregar linguagem técnica, clara, acessível ao destinatário, fundamentada e sem termos estigmatizantes."
      ],
      correctIndex: 3,
      explanation: "A Res. CFP nº 06/2019 exige precisão técnica aliada à clareza comunicativa e respeito aos direitos humanos: evita tanto hermetismo inacessível quanto senso comum, distingue relatos de terceiros de dados observados e rejeita rótulos estigmatizantes."
    },
    {
      id: "ava-problema-laudos-14",
      difficulty: "medio",
      question: "Como deve constar a indicação do 'prazo de validade do conteúdo' em documentos psicológicos segundo o Art. 18º da Resolução CFP nº 06/2019?",
      options: [
        "Indicar a validade considerando a natureza dinâmica dos fenômenos psicológicos e normativas vigentes.",
        "Declarar validade permanente do perfil psicológico avaliado quando empregados testes do SATEPSI.",
        "Omitir qualquer referência temporal, pois todos os documentos psicológicos expiram em noventa dias.",
        "Condicionar a validade técnica exclusivamente à renovação anual de honorários pelo solicitante."
      ],
      correctIndex: 0,
      explanation: "O Art. 18º determina indicar o prazo de validade observando normativas específicas (ex.: trânsito, porte de arma) e ressaltando o caráter dinâmico, contextual e não cristalizado dos fenômenos psicológicos, impedindo rótulos perpétuos."
    },
    {
      id: "ava-problema-laudos-15",
      difficulty: "medio",
      question: "O que deve figurar obrigatoriamente na seção 'Procedimento' de um Laudo Psicológico de acordo com o Art. 13º da Resolução CFP nº 06/2019?",
      options: [
        "As folhas de resposta preenchidas e os itens literais aplicados para comprovar a correção técnica.",
        "Apenas a menção genérica 'foram aplicados instrumentos psicológicos', preservando sigilo metodológico.",
        "Recursos técnico-científicos, referencial teórico, pessoas ouvidas, número de encontros e duração.",
        "O resumo das anotações sigilosas de psicoterapia realizadas anteriormente com os familiares do avaliado."
      ],
      correctIndex: 2,
      explanation: "O item Procedimento assegura transparência e rastreabilidade metodológica (entrevistas, observações, instrumentos favoráveis no SATEPSI, referencial teórico, pessoas ouvidas, encontros e duração), sem jamais expor itens ou protocolos brutos dos testes."
    },
    {
      id: "ava-problema-laudos-16",
      difficulty: "medio",
      question: "Na seção de 'Identificação' de Relatórios, Laudos e Pareceres Psicológicos (Res. CFP nº 06/2019), quais elementos essenciais devem constar discriminados?",
      options: [
        "Apenas o primeiro nome da pessoa atendida, a cidade de emissão e a assinatura simples do profissional autor.",
        "Título, pessoa ou instituição atendida, solicitante, finalidade e identificação do autor com nº do CRP.",
        "Título, nome completo do avaliando, código da CID obrigatório e valor dos honorários acordados.",
        "Nome do solicitante, lista de testemunhas entrevistadas, objetivo e número do registro do prontuário."
      ],
      correctIndex: 1,
      explanation: "A seção Identificação da Res. CFP nº 06/2019 situa com clareza o título da modalidade, quem foi atendido/avaliado, quem solicitou o documento, qual é a finalidade específica e quem é a(o) psicóloga(o) responsável (nome completo e inscrição no CRP)."
    },
    {
      id: "ava-problema-laudos-17",
      difficulty: "dificil",
      question: "Na redação da seção 'Análise' de um Laudo Psicológico (Art. 13º da Res. CFP nº 06/2019; Hutz et al., 2016), qual conduta configura erro técnico-ético grave?",
      options: [
        "Fazer afirmações categóricas sem lastro nos dados, colar descrições cruas ou declarar fatos não vistos.",
        "Articular integradamente dados de entrevistas, observações e instrumentos ao referencial teórico adotado.",
        "Contextualizar o funcionamento psicológico considerando determinantes históricos, sociais e culturais.",
        "Explicitar os limites das conclusões quando alguma fonte ou informante relevante não pôde ser ouvido."
      ],
      correctIndex: 0,
      explanation: "A Análise exige narrativa descritiva e analítica fundamentada nos dados colhidos e na literatura — jamais extrapolações deterministas, colagem mecânica de parágrafos por teste ou afirmações categóricas sobre eventos não presenciados diretamente."
    },
    {
      id: "ava-problema-laudos-18",
      difficulty: "dificil",
      question: "Qual diferença estrutural exata distingue os itens obrigatórios do Relatório Psicológico (Art. 11º), do Laudo (Art. 13º) e do Parecer (Art. 14º) na Res. CFP nº 06/2019?",
      options: [
        "Relatório possui 4 itens (sem Análise); Laudo possui 6 itens; Parecer possui 6 itens idênticos ao Laudo.",
        "Relatório possui 6 itens (com Referências); Laudo possui 5 itens; Parecer dispensa Identificação formal.",
        "Todos os três documentos possuem exatamente 5 itens obrigatórios, variando apenas a extensão do texto.",
        "Relatório tem 5 itens (sem Referências formais); Laudo tem 6 itens; Parecer tem 5 (sem Procedimento)."
      ],
      correctIndex: 3,
      explanation: "Na Res. CFP nº 06/2019: Relatório Psicológico = 5 itens (Identificação, Demanda, Procedimento, Análise, Conclusão); Laudo = 6 itens (acrescenta Referências); Parecer = 5 itens (inclui Referências, mas não possui Procedimento por não avaliar o sujeito)."
    },
    {
      id: "ava-problema-laudos-19",
      difficulty: "dificil",
      question: "Sobre o registro de classificações diagnósticas (como CID) em documentos psicológicos, qual orientação decorre da Resolução CFP nº 06/2019?",
      options: [
        "É vedado a psicólogas(os) empregar códigos da CID em qualquer modalidade documental da Psicologia.",
        "É facultado em Atestados e Laudos quando fundamentado em avaliação e pertinente, vedado em Declaração.",
        "É obrigatório inserir código da CID em toda Declaração de comparecimento e em todo Relatório escolar.",
        "Basta incluir o código numérico da CID no Atestado sem realizar avaliação psicológica estruturada."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 06/2019 faculta o uso da CID ou sistemas reconhecidos quando tecnicamente fundamentado em avaliação psicológica e pertinente à demanda (como em Atestados e Laudos), sendo expressamente proibido em Declarações e evitando rotulação gratuita."
    },
    {
      id: "ava-problema-laudos-20",
      difficulty: "dificil",
      question: "Quais requisitos formais de autenticação e encerramento a Resolução CFP nº 06/2019 estabelece para documentos psicológicos com múltiplas páginas?",
      options: [
        "Assinar apenas a última página com nome social e apelido profissional, dispensando rubrica nas demais.",
        "Exigir reconhecimento de firma em cartório nas páginas impressas mesmo em declarações de comparecimento.",
        "Local, data, nome, CRP e assinatura na última página, com rubrica nas demais (ou assinatura ICP-Brasil).",
        "Dispensar rubricas e assinatura digital quando o arquivo PDF contiver papel timbrado colorido da clínica."
      ],
      correctIndex: 2,
      explanation: "Para garantir integridade, autenticidade e rastreabilidade jurídica, a Res. CFP nº 06/2019 exige local, data, nome completo, número do CRP e assinatura ao final, além de rubrica da primeira à penúltima página (ou certificado digital ICP-Brasil no meio eletrônico)."
    },
    {
      id: "ava-problema-laudos-21",
      difficulty: "dificil",
      question: "Um advogado contrata um psicólogo como assistente técnico para analisar um Laudo juntado em ação de guarda, sem avaliar pessoalmente a criança nem os genitores. Qual conduta é cabível?",
      options: [
        "Emitir novo Laudo Psicológico completo diagnosticando os genitores apenas com base nos autos lidos.",
        "Emitir Atestado Psicológico declarando inaptidão parental de uma das partes após estudar o processo.",
        "Emitir Parecer Psicológico sobre aspectos metodológicos do laudo, sem diagnosticar quem não avaliou.",
        "Emitir Declaração judicial apresentando hipóteses diagnósticas sobre a criança ouvida no outro laudo."
      ],
      correctIndex: 2,
      explanation: "Conforme a Res. CFP nº 06/2019 (Art. 14º) e a Res. CFP nº 08/2010 (Shine, 2005), o Parecer Psicológico presta-se à análise técnico-metodológica de documentos contestados, sendo infração ética emitir diagnósticos sobre pessoas não avaliadas diretamente."
    },
    {
      id: "ava-problema-laudos-22",
      difficulty: "dificil",
      question: "Por que a Res. CFP nº 06/2019 e a Res. CFP nº 31/2022 proíbem anexar protocolos brutos ou reproduzir itens de testes psicológicos no corpo do Laudo?",
      options: [
        "Porque os nomes dos testes aplicados tampouco podem ser mencionados na seção de Procedimento do laudo.",
        "Para proteger o sigilo e a validade dos testes privativos e evitar erros leigos com dados sem síntese.",
        "Porque o avaliando não tem direito de receber explicação qualitativa sobre os resultados na devolutiva.",
        "Porque apenas médicos peritos podem guardar folhas de resposta originais após o fim da avaliação."
      ],
      correctIndex: 1,
      explanation: "Expor itens ou protocolos brutos compromete o sigilo e invalida instrumentos privativos (Res. CFP nº 31/2022) e induz interpretações leigas distorcidas. Os protocolos ficam arquivados sob guarda sigilosa do psicólogo por no mínimo 5 anos (Res. nº 01/2009)."
    },
    {
      id: "ava-problema-laudos-23",
      difficulty: "dificil",
      question: "Na seção 'Conclusão' de um Laudo Psicológico (Art. 13º da Res. CFP nº 06/2019), o que deve constar para fechar adequadamente o documento sem extrapolar a Psicologia?",
      options: [
        "Síntese coerente com a Análise respondendo à demanda, encaminhamentos indicados e validade do conteúdo.",
        "Dados inéditos de testes suplementares reservados para o encerramento a fim de reforçar a tese final.",
        "Determinações judiciais diretas sobre regime de guarda ou prescrição farmacológica com posologia.",
        "Reprodução literal das anotações privadas de psicoterapia mantidas em arquivo separado do prontuário."
      ],
      correctIndex: 0,
      explanation: "A Conclusão decorre estritamente da Análise (sem introduzir dados novos sem respaldo), responde objetivamente à demanda dentro dos limites da Psicologia, indica encaminhamentos pertinentes e registra o caráter dinâmico e temporal dos resultados."
    },
    {
      id: "ava-problema-laudos-24",
      difficulty: "dificil",
      question: "Em instituições multiprofissionais (como hospitais ou CAPS), como a Res. CFP nº 01/2009 e a Res. CFP nº 06/2019 articulam prontuário compartilhado, registro privativo e SATEPSI?",
      options: [
        "Exigem registrar todas as confidências íntimas no prontuário coletivo e permitem testes sem parecer SATEPSI.",
        "Dispensam qualquer registro documental em serviços públicos quando há reuniões semanais de equipe.",
        "Proíbem a participação de psicólogos em Relatórios Multiprofissionais para preservar o sigilo absoluto.",
        "Registram no prontuário apenas o necessário à equipe, guardam protocolos em arquivo privativo e exigem SATEPSI."
      ],
      correctIndex: 3,
      explanation: "Pela Res. CFP nº 01/2009, no prontuário multiprofissional registra-se só o necessário ao cuidado conjunto, mantendo anotações íntimas e protocolos de testes em arquivo privativo por 5 anos; usar testes desfavoráveis no SATEPSI (Res. nº 31/2022) é falta ética."
    }
  ];
})();
