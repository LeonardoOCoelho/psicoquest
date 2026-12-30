(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. ABORDAGEM CENTRADA NA PESSOA — CARL ROGERS (+20: 7F / 7M / 6D)
  // =========================================================================
  add("hum-teoria-rogers-maslow", [
    {
      id: "hum-teoria-rogers-maslow-e01",
      difficulty: "facil",
      question: "No artigo clássico de 1957 sobre as seis condições necessárias e suficientes da mudança terapêutica, quais elementos Carl Rogers inclui além das três atitudes do terapeuta?",
      options: [
        "Interpretação precoce de sonhos, contrato comportamental escrito e avaliação psicométrica inicial.",
        "Diagnóstico nosológico formal, plano diretivo de metas semanais e prescrição de tarefas vivenciais.",
        "Contato psicológico entre ambos, incongruência do cliente e percepção mínima das atitudes do terapeuta.",
        "Aliança baseada em autoridade técnica, associação livre contínua e análise sistemática de resistências."
      ],
      correctIndex: 2,
      explanation: "Rogers (1957) formulou seis condições integradas: (1) contato psicológico, (2) cliente em estado de incongruência, (3) terapeuta congruente, (4) consideração positiva incondicional, (5) compreensão empática e (6) comunicação dessas atitudes minimamente percebida pelo cliente. Reduzir a ACP apenas às três atitudes do clínico omite o polo relacional do cliente."
    },
    {
      id: "hum-teoria-rogers-maslow-e02",
      difficulty: "facil",
      question: "Em 'Counseling and Psychotherapy' (1942), primeira fase da obra de Carl Rogers denominada Terapia Não-Diretiva, qual ruptura clínica foi proposta?",
      options: [
        "Deslocar a condução do processo do especialista prescritivo para a capacidade de autodireção do cliente.",
        "Eliminar completamente qualquer intervenção verbal do psicoterapeuta durante as sessões de aconselhamento.",
        "Substituir a escuta clínica individual por protocolos padronizados de testagem vocacional e orientação escolar.",
        "Priorizar a interpretação histórica das fases psicossexuais infantis como eixo central da melhora clínica."
      ],
      correctIndex: 0,
      explanation: "Em 1942, Rogers rompeu com o aconselhamento diretivo dominante, sustentando que o cliente possui recursos internos para compreender-se e escolher caminhos quando encontra clima permissivo e não julgador. Não-diretividade jamais significou mudez ou ausência de participação empática do terapeuta."
    },
    {
      id: "hum-teoria-rogers-maslow-e03",
      difficulty: "facil",
      question: "Na Abordagem Centrada na Pessoa (Rogers, 1951, 1959), o que significa escutar o cliente a partir de seu 'quadro de referência interno'?",
      options: [
        "Classificar os sintomas relatados segundo critérios externos objetivos de manuais diagnósticos atuais.",
        "Comparar a narrativa do cliente com normas estatísticas de ajustamento social para corrigir desvios.",
        "Traduzir cada fala espontânea em categorias teóricas prévias para descobrir motivações ocultas.",
        "Compreender o campo perceptual e os significados vividos exatamente sob a perspectiva singular do cliente."
      ],
      correctIndex: 3,
      explanation: "Para Rogers (1951, 1959), o quadro de referência interno é o mundo subjetivo tal como percebido e sentido pela própria pessoa no momento. Escutar a partir desse referencial opõe-se ao quadro de referência externo, no qual o clínico avalia e rotula o sujeito de fora."
    },
    {
      id: "hum-teoria-rogers-maslow-e04",
      difficulty: "facil",
      question: "Na prática clínica da ACP, qual é a função autêntica da resposta chamada 'reflexo de sentimentos', frequentemente caricaturada como mera repetição de palavras?",
      options: [
        "Repetir literalmente a última frase pronunciada pelo cliente para preencher silêncios constrangedores.",
        "Verificar com sensibilidade se o terapeuta apreendeu o significado emocional vivido no mundo do cliente.",
        "Induzir sutilmente o cliente a corrigir crenças ilógicas por meio de perguntas irônicas disfarçadas.",
        "Espelhar apenas os fatos objetivos narrados, evitando nomear emoções que possam gerar desconforto."
      ],
      correctIndex: 1,
      explanation: "Rogers (1986) criticou o uso mecânico do reflexo como 'técnica de papagaio' e preferiu chamá-lo de verificação da compreensão empática. Seu objetivo é devolver ao cliente a ressonância viva de seus sentimentos e significados implícitos para que ele próprio os aprofunde ou corrija."
    },
    {
      id: "hum-teoria-rogers-maslow-e05",
      difficulty: "facil",
      question: "Em 'A Way of Being' (1980), Carl Rogers situou a tendência atualizante humana dentro de um princípio organizador mais amplo da natureza chamado:",
      options: [
        "Princípio de entropia psicológica, voltado à descarga constante de tensões até o repouso absoluto.",
        "Determinismo ambiental recíproco, governado por contingências seletivas de reforçamento social.",
        "Tendência formativa, movimento direcional presente no universo rumo a maior ordem e complexidade.",
        "Instinto de conservação homeostática, restrito à manutenção de equilíbrios fisiológicos elementares."
      ],
      correctIndex: 2,
      explanation: "Em seus escritos maduros (1978, 1980), Rogers propôs a tendência formativa como hipótese ampla segundo a qual sistemas vivos e naturais evoluem em direção a maior diferenciação, complexidade e inter-relação. A tendência atualizante seria a expressão específica dessa força no organismo humano."
    },
    {
      id: "hum-teoria-rogers-maslow-e06",
      difficulty: "facil",
      question: "Ao descrever a 'pessoa em pleno funcionamento' em 'On Becoming a Person' (1961), o que Carl Rogers entende especificamente por 'abertura à experiência'?",
      options: [
        "Disponibilidade não defensiva para perceber emoções agradáveis ou dolorosas sem negá-las nem distorcê-las.",
        "Exposição constante a esportes radicais e viagens frequentes como prova de coragem diante da rotina.",
        "Eliminação definitiva de sentimentos de medo, tristeza ou raiva por meio de disciplina racional rígida.",
        "Aceitação acrítica de opiniões externas para evitar qualquer atrito nas interações comunitárias."
      ],
      correctIndex: 0,
      explanation: "Para Rogers (1961), abertura à experiência é o polo oposto da defensividade: a pessoa consegue simbolizar com fidelidade na consciência tanto a alegria quanto a dor, o medo ou a vulnerabilidade, sem precisar bloquear ou deformar sua vivência organísmica."
    },
    {
      id: "hum-teoria-rogers-maslow-e07",
      difficulty: "facil",
      question: "Em 'Client-Centered Therapy' (1951), por que Carl Rogers formulou sérias reservas quanto ao uso do diagnóstico psiquiátrico tradicional como eixo da psicoterapia?",
      options: [
        "Porque negava a existência de sofrimento psíquico severo em pessoas atendidas em clínicas psicológicas.",
        "Porque considerava impossível pesquisar empiricamente mudanças de personalidade em psicoterapia.",
        "Porque julgava que rótulos diagnósticos só deveriam ser aplicados após dez anos de terapia contínua.",
        "Porque colocar o terapeuta como avaliador especialista reforça a dependência e o lócus externo do cliente."
      ],
      correctIndex: 3,
      explanation: "Rogers (1951) argumentou que o diagnóstico psicológico centrado no especialista desloca a responsabilidade pela compreensão para fora do cliente, alimentando passividade e poder assimétrico. Na ACP, a própria pessoa descobre os sentidos de sua experiência em relação segura, sem prejuízo do cuidado ético com riscos clínicos."
    },
    {
      id: "hum-teoria-rogers-maslow-e08",
      difficulty: "medio",
      question: "Um terapeuta nutre internamente genuíno apreço e empatia por seu cliente desconfiado, mas comunica-se de forma tão contida que o cliente sente frieza e julgamento. À luz de Rogers (1957), o que compromete o processo?",
      options: [
        "A ausência de interpretações diretivas que corrijam rapidamente a desconfiança inicial do cliente.",
        "O não cumprimento da sexta condição: empatia e aceitação precisam ser minimamente percebidas pelo cliente.",
        "A violação da neutralidade técnica, pois o terapeuta não deveria sentir apreço afetivo pelo cliente.",
        "A insuficiência de provas psicométricas que demonstrem ao cliente a competência clínica do terapeuta."
      ],
      correctIndex: 1,
      explanation: "A sexta condição de Rogers (1957) é decisiva: não basta que o terapeuta vivencie empatia e consideração positiva incondicional internamente; elas precisam ser comunicadas de modo que o cliente as perceba, ainda que em grau mínimo, para que o clima terapêutico produza mudança."
    },
    {
      id: "hum-teoria-rogers-maslow-e09",
      difficulty: "medio",
      question: "Na fase experiencial da ACP (final dos anos 1950 e anos 1960), em diálogo com Eugene Gendlin, qual elemento ganhou centralidade na compreensão da mudança terapêutica?",
      options: [
        "O fluxo da experiência corporalmente sentida ('experiencing') e sua simbolização fiel na consciência.",
        "A substituição integral da escuta empática por escalas comportamentais de automonitoramento diário.",
        "O retorno ao modelo diretivo de aconselhamento com metas mensais prescritas pelo psicólogo clínico.",
        "A adoção de interpretações arquetípicas de sonhos como critério principal de evolução nas sessões."
      ],
      correctIndex: 0,
      explanation: "A colaboração entre Rogers e Eugene Gendlin no grupo de Chicago e Wisconsin destacou o 'experiencing' — o referente direto e corporalmente sentido da vivência — como fonte viva a partir da qual o cliente simboliza novos significados e avança nos estágios de processo descritos em Rogers (1961)."
    },
    {
      id: "hum-teoria-rogers-maslow-e10",
      difficulty: "medio",
      question: "No perfil da 'pessoa em pleno funcionamento' (Rogers, 1961), um cliente diz: 'Depois de refletir e sentir o conjunto da situação, confio no que faz sentido para mim hoje'. Esse critério exemplifica:",
      options: [
        "Impulsividade irrefletida desvinculada de consequências éticas ou sociais no convívio humano.",
        "Submissão disfarçada a condições de valor externas internalizadas na socialização familiar.",
        "Egocentrismo narcísico que ignora necessidades alheias para maximizar vantagens individuais.",
        "Confiança organísmica, integrando razão, memória, afeto e contexto como bússola confiável."
      ],
      correctIndex: 3,
      explanation: "A confiança no próprio organismo (Rogers, 1961) não é sinônimo de agir por impulso cego nem de infalibilidade: quando a pessoa está aberta à experiência sem defesas rígidas, seu organismo pondera simultaneamente dados objetivos, memórias, afetos e consequências sociais, podendo corrigir rumos rapidamente."
    },
    {
      id: "hum-teoria-rogers-maslow-e11",
      difficulty: "medio",
      question: "Qual sequência organiza corretamente as grandes fases históricas de evolução da obra clínica e social de Carl Rogers entre 1940 e 1987?",
      options: [
        "Psicoterapia Centrada na Pessoa -> Terapia Não-Diretiva -> Fase Experiencial -> Terapia Reflexiva.",
        "Fase Experiencial -> Grupos de Encontro -> Terapia Não-Diretiva -> Psicoterapia Centrada no Cliente.",
        "Terapia Não-Diretiva -> Centrada no Cliente -> Fase Experiencial -> Abordagem Centrada na Pessoa.",
        "Terapia Diretiva -> Análise Existencial -> Centrada no Cliente -> Psicologia Comportamental Aplicada."
      ],
      correctIndex: 2,
      explanation: "Historiadores da ACP (como Hart, Tomlinson e Moreira) mapeiam quatro momentos na trajetória de Rogers: Não-Diretiva (1940-1950), Centrada no Cliente (1950-1957), Experiencial (1957-1970, foco em processo e congruência) e Centrada na Pessoa (1970-1987, ampliada a grupos, educação e mediação de conflitos)."
    },
    {
      id: "hum-teoria-rogers-maslow-e12",
      difficulty: "medio",
      question: "Durante várias sessões seguidas, um terapeuta da ACP percebe-se persistentemente entediado e distante enquanto o cliente repete relatos superficiais. Segundo a ética da congruência em Rogers (1961, 1980), qual postura é adequada?",
      options: [
        "Expor imediatamente qualquer irritação passageira sem filtro, responsabilizando o cliente pelo tédio.",
        "Reconhecer internamente o incômodo e, se persistir afetando o vínculo, comunicá-lo com cuidado e propriedade.",
        "Fingir entusiasmo constante por trás de uma fachada sorridente para preservar a aceitação incondicional.",
        "Encerrar o atendimento sem explicações, pois sentir tédio prova incapacidade definitiva de empatia."
      ],
      correctIndex: 1,
      explanation: "Em Rogers (1961, 1980), congruência não é desabafo impulsivo nem falsidade técnica: o terapeuta primeiro acolhe em si o que sente e, quando um sentimento persistente obstrui a escuta, comunica-o assumindo a autoria ('percebo que hoje estou com dificuldade de me conectar ao que é vivo para você'), reabrindo o contato autêntico."
    },
    {
      id: "hum-teoria-rogers-maslow-e13",
      difficulty: "medio",
      question: "Na obra 'Carl Rogers on Encounter Groups' (1970), qual postura caracteriza o papel do facilitador em grupos de encontro baseados na ACP?",
      options: [
        "Criar clima de segurança psicológica, escutar empaticamente e confiar na sabedoria emergente do grupo.",
        "Impor exercícios catárticos obrigatórios desde o primeiro encontro para acelerar a quebra de defesas.",
        "Estabelecer uma pauta fechada de temas teóricos e avaliar individualmente a participação de cada membro.",
        "Manter silêncio interpretativo voltado exclusivamente à leitura das transferências grupais inconscientes."
      ],
      correctIndex: 0,
      explanation: "Nos Grupos de Encontro (Rogers, 1970), o facilitador renuncia ao papel de condutor manipulativo ou provocador de catarses artificiais: sua congruência, aceitação e empatia permitem que o grupo atravesse a cautela inicial rumo à expressão genuína, feedback honesto e apoio mútuo."
    },
    {
      id: "hum-teoria-rogers-maslow-e14",
      difficulty: "medio",
      question: "Na descrição rogeriana da 'vivência existencial' (existential living; Rogers, 1961), como a pessoa em pleno funcionamento se relaciona com o tempo presente?",
      options: [
        "Ignora qualquer lição aprendida no passado e recusa assumir compromissos duradouros para o futuro.",
        "Enquadra cada situação nova em estruturas rígidas pré-estabelecidas para eliminar toda imprevisibilidade.",
        "Permite que o Self e a personalidade emerjam fluidamente da experiência presente, em vez de forçá-la.",
        "Mantém controle emocional estrito sobre cada instante para evitar ser surpreendida por afetos novos."
      ],
      correctIndex: 2,
      explanation: "Em 'On Becoming a Person' (1961), vivência existencial significa abertura ao fluxo mutável do momento: o sujeito entra na experiência como participante observador, descobrindo quem se torna a partir dela, em vez de impor moldes rígidos defensivos à realidade."
    },
    {
      id: "hum-teoria-rogers-maslow-e15",
      difficulty: "dificil",
      question: "No modelo das seis condições de Carl Rogers (1957), qual é a função epistemológica da primeira condição — 'duas pessoas estão em contato psicológico'?",
      options: [
        "Garantir que o cliente já possua alto nível de insight intelectual antes de iniciar a psicoterapia.",
        "Exigir que terapeuta e cliente compartilhem valores culturais, religiosos e socioeconômicos idênticos.",
        "Assegurar que o terapeuta realize avaliações diagnósticas prévias antes de estabelecer vínculo afetivo.",
        "Definir a pré-condição mínima de que cada um faça alguma diferença percebida no campo experiencial do outro."
      ],
      correctIndex: 3,
      explanation: "Rogers (1957) formulou o contato psicológico como condição prévia mínima — quase binária — de que duas pessoas estejam em relação de modo que a presença de uma produza diferença no campo experiencial da outra. Sem esse contato básico (desafiador em estados catatônicos graves), as demais condições não podem operar."
    },
    {
      id: "hum-teoria-rogers-maslow-e16",
      difficulty: "dificil",
      question: "Por que a proposição de Carl Rogers (1957) de que as seis condições relacionais são não apenas necessárias, mas também 'suficientes', gerou intenso debate empírico e teórico?",
      options: [
        "Porque defendia que apenas pacientes com queixas leves respondem às condições facilitadoras da ACP.",
        "Porque sustentava que técnicas diagnósticas e protocolos específicos não são essenciais se o clima relacional existir.",
        "Porque afirmava que empatia e congruência dispensam a existência de contato psicológico prévio com o cliente.",
        "Porque rejeitava qualquer pesquisa quantitativa sobre eficácia psicoterapêutica com gravações de sessões."
      ],
      correctIndex: 1,
      explanation: "A hipótese da suficiência (Rogers, 1957) foi revolucionária ao propor que a qualidade da relação terapêutica é o fator integrador central da mudança, independentemente da orientação técnica. Pesquisas posteriores (Bohart, Elliott, Norcross) confirmam o imenso peso dos fatores relacionais, mantendo vivo o debate sobre quando tarefas específicas ampliam os ganhos."
    },
    {
      id: "hum-teoria-rogers-maslow-e17",
      difficulty: "dificil",
      question: "No famoso Projeto Wisconsin conduzido por Rogers, Gendlin, Kiesler e Truax (1967) com pacientes hospitalizados com esquizofrenia, qual achado clínico-empírico se destacou?",
      options: [
        "Pacientes que perceberam maior congruência e empatia apresentaram melhores índices de evolução, apesar de desafios no contato.",
        "A Abordagem Centrada na Pessoa mostrou-se integralmente ineficaz para qualquer paciente com sofrimento psicótico grave.",
        "Os terapeutas constataram que a consideração positiva condicional acelerou a alta hospitalar em todos os casos.",
        "O estudo abandonou gravações em áudio por considerar que pesquisas empíricas violam os princípios da ACP."
      ],
      correctIndex: 0,
      explanation: "O Projeto Wisconsin ('The Therapeutic Relationship and Its Impact', 1967) representou um marco da pesquisa empírica em psicoterapia: embora os resultados globais fossem modestos frente ao ambiente hospitalar crônico, níveis mais altos de congruência, empatia e envolvimento experiencial correlacionaram-se com melhora clínica e evidenciaram a importância do contato ativo (pré-terapia de Prouty)."
    },
    {
      id: "hum-teoria-rogers-maslow-e18",
      difficulty: "dificil",
      question: "Na sistematização teórica de 1959 ('A Theory of Therapy, Personality, and Interpersonal Relationships'), qual papel Carl Rogers atribuiu ao conceito de 'subcepção'?",
      options: [
        "A capacidade consciente de simbolizar com precisão todas as sensações viscerais durante a sessão clínica.",
        "A percepção intuitiva que o terapeuta desenvolve após anos de prática com grupos de encontro intensivos.",
        "A discriminação organísmica de uma experiência ameaçadora ao Self antes de sua simbolização consciente.",
        "A internalização deliberada de valores éticos coletivos após o amadurecimento do lócus interno de avaliação."
      ],
      correctIndex: 2,
      explanation: "Apoiando-se nos estudos de McCleary e Lazarus, Rogers (1959) usou 'subcepção' para resolver o paradoxo de como o organismo evita o que ainda não conhece conscientemente: o organismo discrimina subliminarmente a incongruência entre uma vivência e o autoconceito, disparando ansiedade e defesas de negação ou distorção."
    },
    {
      id: "hum-teoria-rogers-maslow-e19",
      difficulty: "dificil",
      question: "Nos últimos textos de Carl Rogers (1980, 1986), emergiu a noção de 'Presença' como dimensão que pode transcender as três atitudes clássicas. Como ele a descreveu?",
      options: [
        "Como o controle postural rigoroso mantido pelo terapeuta para transmitir autoridade serena na sala.",
        "Como um estado profundo de sintonia intuitiva e integral quando o terapeuta está próximo de seu núcleo interno.",
        "Como a frequência mínima obrigatória de três sessões semanais para consolidar a aliança terapêutica.",
        "Como uma técnica diretiva de indução meditativa aplicada antes da exploração verbal de traumas."
      ],
      correctIndex: 1,
      explanation: "Em entrevista e textos tardios (Rogers, 1980, 1986), Rogers relatou que, quando se encontrava em profunda congruência e contato com seu 'eu interior intuitivo', sua simples presença parecia liberar potencial curativo na relação — tema amplamente desenvolvido por autores contemporâneos da ACP como Geller, Greenberg e Schmid."
    },
    {
      id: "hum-teoria-rogers-maslow-e20",
      difficulty: "dificil",
      question: "Em 'Freedom to Learn' (1969), como Carl Rogers transpõe os fundamentos da Abordagem Centrada na Pessoa para a educação e a 'aprendizagem significativa'?",
      options: [
        "Defendendo a extinção de qualquer rigor intelectual para priorizar exclusivamente relatos emocionais em sala.",
        "Substituindo o docente por softwares instrucionais programados baseados em reforçamento contínuo imediato.",
        "Restringindo o aprendizado autônomo a estudantes universitários que já superaram condições de valor familiares.",
        "Propondo o educador como facilitador autêntico e empático de problemas reais que envolvem intelecto e afeto."
      ],
      correctIndex: 3,
      explanation: "Em 'Freedom to Learn' (1969), Rogers distinguiu a aprendizagem mecânica ('do pescoço para cima') da aprendizagem significativa/experiencial, que envolve a pessoa inteira, nasce da curiosidade frente a problemas reais e floresce quando o educador encarna autenticidade, confiança no aprendiz e escuta empática."
    }
  ]);

  // =========================================================================
  // 2. PSICOLOGIA HUMANISTA — ABRAHAM MASLOW (+32: 11F / 11M / 10D)
  // =========================================================================
  add("hum-teoria-maslow", [
    {
      id: "hum-teoria-maslow-e01",
      difficulty: "facil",
      question: "Na teoria da motivação de Abraham Maslow ('A Theory of Human Motivation', 1943), qual efeito ocorre no campo perceptual humano quando necessidades fisiológicas sofrem privação severa?",
      options: [
        "Elas absorvem quase toda a atenção, reorganizando memórias, fantasias e visão de futuro em torno da sobrevivência.",
        "Elas deixam de influenciar a consciência, permitindo que valores estéticos e filosóficos assumam prioridade imediata.",
        "Elas provocam exclusivamente respostas reflexas medulares sem qualquer alteração na percepção emocional ou social.",
        "Elas aceleram diretamente a emergência da autorrealização por reduzirem distrações ligadas ao prestígio externo."
      ],
      correctIndex: 0,
      explanation: "Maslow (1943, 1954) observou que, diante de fome extrema ou privação física grave, todas as capacidades cognitivas e afetivas do organismo colocam-se a serviço da sobrevivência, tornando utopia um mundo onde haja alimento garantido. Quando satisfeitas de modo crônico, porém, deixam de atuar como determinantes ativos dominantes."
    },
    {
      id: "hum-teoria-maslow-e02",
      difficulty: "facil",
      question: "Ao descrever as necessidades de segurança em 'Motivation and Personality' (1954), por que Abraham Maslow destacou o comportamento de crianças pequenas diante de rotinas imprevisíveis?",
      options: [
        "Para demonstrar que crianças pequenas ainda não desenvolveram necessidades fisiológicas diferenciadas.",
        "Para evidenciar a busca humana elementar por estabilidade, previsibilidade, proteção e mundo confiável.",
        "Para provar que a rigidez obsessiva na vida adulta deriva invariavelmente de horários escolares estruturados.",
        "Para sustentar que a necessidade de segurança desaparece por completo após a entrada na adolescência."
      ],
      correctIndex: 1,
      explanation: "Maslow (1943, 1954) mostrou que a criança pequena revela sem filtros a necessidade de segurança: conflitos familiares abruptos, ruídos inesperados ou ausência de rotina previsível despertam terror e apego defensivo. Em adultos saudáveis, essa necessidade continua presente, emergindo com força em crises econômicas, guerras ou doenças."
    },
    {
      id: "hum-teoria-maslow-e03",
      difficulty: "facil",
      question: "Na hierarquia motivacional de Abraham Maslow (1954), o que abrange integralmente o nível das necessidades de amor e pertencimento?",
      options: [
        "Apenas o impulso sexual biológico voltado à descarga imediata de tensões fisiológicas.",
        "Exclusivamente a conquista de popularidade e admiração pública em redes sociais e cargos de chefia.",
        "Tanto dar quanto receber afeto, além de enraizamento em vínculos íntimos, amizades e comunidade.",
        "A adesão conformista a qualquer grupo social, mesmo ao custo da perda total de autonomia ética."
      ],
      correctIndex: 2,
      explanation: "Maslow (1954) enfatizou explicitamente que amor não se confunde com sexo (que pode figurar como necessidade puramente fisiológica) e envolve reciprocidade — dar e receber afeto — bem como senso de pertencimento e raízes. Ele considerava a frustração dessa necessidade uma das causas mais frequentes de desajustamento clínico na sociedade moderna."
    },
    {
      id: "hum-teoria-maslow-e04",
      difficulty: "facil",
      question: "Além dos cinco degraus clássicos mais conhecidos, quais duas categorias de necessidades Abraham Maslow (1954) também descreveu como presentes na motivação humana saudável?",
      options: [
        "Necessidades de dominação competitiva e necessidades de acúmulo patrimonial ilimitado.",
        "Necessidades de esquiva experiencial e necessidades de neutralidade emocional permanente.",
        "Necessidades de conformismo normativo e necessidades de dependência de figuras de autoridade.",
        "Necessidades cognitivas (desejo de saber e compreender) e necessidades estéticas (busca de beleza e ordem)."
      ],
      correctIndex: 3,
      explanation: "Em 'Motivation and Personality' (1954), Maslow dedicou seções específicas às necessidades cognitivas (curiosidade, busca de sentido, sistematização do saber) e estéticas (sensibilidade à beleza, harmonia e feiura), mostrando que o ser humano não busca apenas sobrevivência, mas também compreensão e encantamento estético."
    },
    {
      id: "hum-teoria-maslow-e05",
      difficulty: "facil",
      question: "O que significa exatamente o conceito de 'prepotência' (prepotency) utilizado por Abraham Maslow (1943) ao organizar as necessidades básicas?",
      options: [
        "A prioridade relativa que necessidades menos satisfeitas tendem a exercer na mobilização da energia psíquica.",
        "A força muscular superior que garante domínio social sobre outros membros da comunidade humana.",
        "A impossibilidade absoluta de qualquer valor ético se manifestar enquanto houver desconforto material.",
        "A tendência biológica de as necessidades mais elevadas suprimirem automaticamente as necessidades corporais."
      ],
      correctIndex: 0,
      explanation: "Para Maslow (1943), prepotência relativa indica ordem de urgência funcional: quando necessidades inferiores sofrem carência aguda, elas tendem a monopolizar a atenção até alcançarem satisfação parcial suficiente para que necessidades superiores ganhem destaque. Não se trata de bloqueio absoluto nem de força física."
    },
    {
      id: "hum-teoria-maslow-e06",
      difficulty: "facil",
      question: "Em 'The Farther Reaches of Human Nature' (1971), o que Abraham Maslow denomina 'metamotivação'?",
      options: [
        "A técnica motivacional de oferecer incentivos financeiros crescentes para aumentar a produtividade fabril.",
        "A motivação orientada pelos Valores do Ser (verdade, justiça, beleza e criação) para além da carência.",
        "O estado de esgotamento afetivo que surge após cumprir metas escolares impostas pelos pais.",
        "A capacidade racional de vigiar continuamente os próprios pensamentos para suprimir preocupações."
      ],
      correctIndex: 1,
      explanation: "Maslow (1967, 1971) cunhou o termo metamotivação para diferenciar a motivação de pessoas autorrealizadas — impulsionadas pela dedicação a valores intrínsecos do Ser (metanecessidades ou B-values) — da motivação por deficiência, que visa apenas aliviar uma falta ou desconforto."
    },
    {
      id: "hum-teoria-maslow-e07",
      difficulty: "facil",
      question: "Entre os traços de pessoas autorrealizadas descritos por Maslow (1954), como se define o 'apreço sempre renovado' (continued freshness of appreciation)?",
      options: [
        "A busca incessante por novidades materiais e viagens exóticas para escapar do tédio cotidiano.",
        "A recusa em estabelecer hábitos estáveis para manter níveis constantes de adrenalina e excitação.",
        "A capacidade de vivenciar encanto, gratidão e frescor diante de bens simples e repetidos da vida.",
        "A idealização ingênua das relações humanas que impede perceber limites ou conflitos concretos."
      ],
      correctIndex: 2,
      explanation: "Maslow (1954) notou que indivíduos autorrealizados conservam a capacidade quase infantil de se maravilhar repetidamente com um pôr do sol, uma flor, uma obra musical ou o sorriso de alguém querido — resistindo à habituação apática que banaliza a experiência cotidiana."
    },
    {
      id: "hum-teoria-maslow-e08",
      difficulty: "facil",
      question: "Ao caracterizar a 'estrutura de caráter democrática' em pessoas autorrealizadas (Maslow, 1954), qual atitude interpessoal o autor destaca?",
      options: [
        "O igualitarismo superficial que nega diferenças reais de talento, mérito ou maturidade entre pessoas.",
        "A participação obrigatória em partidos políticos como critério indispensável para a saúde mental.",
        "A seleção exclusiva de amigos pertencentes ao mesmo nível intelectual para manter diálogos elevados.",
        "O respeito genuíno e a abertura para aprender com qualquer ser humano, sem preconceito de classe ou origem."
      ],
      correctIndex: 3,
      explanation: "Para Maslow (1954), pessoas autorrealizadas são profundamente democráticas no sentido humano: tratam com dignidade e interesse sincero pessoas de qualquer etnia, classe, escolaridade ou crença, aprendendo humildemente com quem tem algo a ensinar, sem confundir respeito com ingenuidade sobre o caráter alheio."
    },
    {
      id: "hum-teoria-maslow-e09",
      difficulty: "facil",
      question: "Qual proposição resume a crítica epistemológica de Abraham Maslow (1954, 1968) ao propor uma 'Psicologia da Saúde' voltada ao potencial humano?",
      options: [
        "Estudar apenas pessoas adoecidas gera uma visão incompleta do humano; é preciso investigar também a saúde plena.",
        "A psicologia deve abandonar o atendimento de pessoas em sofrimento grave e focar exclusivamente em gênios.",
        "Os transtornos mentais são invenções linguísticas desprovidas de dor real ou impacto sobre a existência.",
        "A saúde psicológica corresponde simplesmente à ausência de sintomas diagnosticáveis em inventários clínicos."
      ],
      correctIndex: 0,
      explanation: "Em 'Toward a Psychology of Being' (1968), Maslow argumentou que uma ciência construída só a partir da patologia torna-se 'manca e mutilada': conhecer os limites superiores do desenvolvimento humano ('the growing tip') ilumina tanto o florescimento quanto o que se perde no adoecimento."
    },
    {
      id: "hum-teoria-maslow-e10",
      difficulty: "facil",
      question: "Na descrição das pessoas autorrealizadas por Abraham Maslow (1954), o que caracteriza sua relação com a privacidade e a solitude?",
      options: [
        "Hostilidade defensiva frente ao convívio coletivo, levando ao isolamento social crônico e amargo.",
        "Apreço sereno por momentos de solitude e recolhimento sem sentir abandono, preservando autonomia.",
        "Incapacidade de tolerar estar só por poucas horas devido à busca incessante por validação afetiva.",
        "Indiferença fria diante das dores comunitárias, evitando envolvimento ético com o mundo externo."
      ],
      correctIndex: 1,
      explanation: "Maslow (1954) destacou a 'qualidade de desprendimento e necessidade de privacidade': pessoas autorrealizadas apreciam estar sós para refletir, criar e descansar sem sofrer solidão desesperada, mantendo ao mesmo tempo vínculos seletivos, profundos e calorosos."
    },
    {
      id: "hum-teoria-maslow-e11",
      difficulty: "facil",
      question: "Em 'Motivation and Personality' (1954), Maslow descreveu pessoas autorrealizadas como 'centradas no problema' (problem-centered) em vez de centradas no ego. Isso significa que elas:",
      options: [
        "Focam obsessivamente em defeitos pessoais e falhas do passado para aperfeiçoar sua autoimagem.",
        "Buscam criar conflitos constantes no trabalho para testar sua capacidade de persuasão e liderança.",
        "Dedicam-se a tarefas, missões e causas externas maiores que si mesmas, motivadas por senso ético.",
        "Evitam qualquer autorreflexão emocional para concentrar-se apenas em cálculos técnicos pragmáticos."
      ],
      correctIndex: 2,
      explanation: "Pessoas centradas no problema (Maslow, 1954) orientam sua vida por uma vocação, questão científica, artística ou social que transcende o interesse egoísta estreito. Essa orientação externa reduz a autovigilância neurótica e antecipa o conceito tardio de autotranscendência."
    },
    {
      id: "hum-teoria-maslow-e12",
      difficulty: "medio",
      question: "Ao observar um paciente ou uma paisagem, um psicólogo percebe o outro apenas pela utilidade que ele tem para confirmar sua teoria; em outro momento, acolhe-o em sua totalidade singular sem julgá-lo nem instrumentalizá-lo. Em Maslow (1968), essa passagem opõe:",
      options: [
        "Amor-B defensivo e experiência de platô restrita ao contexto clínico.",
        "Comportamento expressivo espontâneo e instintoide biológico rígido.",
        "Sinergia cultural coletiva e metapatologia ligada à estima externa.",
        "Cognição-D (utilitária e seletiva) e Cognição-B (contemplativa e integradora)."
      ],
      correctIndex: 3,
      explanation: "Em 'Toward a Psychology of Being' (1968), Maslow distinguiu D-cognition (percepção recortada por carências, medos e utilidade prática) de B-cognition (percepção do Ser), na qual a pessoa ou objeto é apreendido em sua inteireza, riqueza e alteridade, sem redução instrumental."
    },
    {
      id: "hum-teoria-maslow-e13",
      difficulty: "medio",
      question: "Como Abraham Maslow (1954) diferencia a 'espontaneidade' genuína de pessoas autorrealizadas da rebeldia boêmia ou anticonvencional superficial?",
      options: [
        "A espontaneidade é liberdade interior e naturalidade, aceitando convenções triviais para focar em valores essenciais.",
        "A espontaneidade exige violar ostensivamente todas as normas de etiqueta e convivência como prova de coragem.",
        "A espontaneidade implica agir por impulsos imediatos sem considerar o impacto sobre a dignidade das outras pessoas.",
        "A espontaneidade caracteriza-se pela imitação fiel das regras culturais vigentes para evitar desgaste emocional."
      ],
      correctIndex: 0,
      explanation: "Maslow (1954) observou que pessoas autorrealizadas são profundamente livres em seu pensamento e ética, mas costumam aceitar sem drama convenções sociais inofensivas (vestimenta, cortesia) para não ferir inutilmente outros nem desperdiçar energia; sua firmeza anticonvencional surge quando princípios fundamentais estão em jogo."
    },
    {
      id: "hum-teoria-maslow-e14",
      difficulty: "medio",
      question: "Retomando de Alfred Adler o conceito alemão de 'Gemeinschaftsgefühl' (sentimento social), o que Abraham Maslow (1954) identificou nas pessoas altamente autorrealizadas?",
      options: [
        "A fusão simbiótica com a família de origem que impede o desenvolvimento de projetos autônomos.",
        "Uma simpatia profunda, compaixão e identificação fraterna com a espécie humana, apesar de suas falhas.",
        "A submissão automática às decisões da maioria como critério máximo de verdade moral.",
        "A renúncia completa a vínculos íntimos seletivos em favor de relações superficiais com multidões."
      ],
      correctIndex: 1,
      explanation: "Maslow (1954) incorporou o 'Gemeinschaftsgefühl' de Adler para expressar o sentimento genuíno de parentesco e solidariedade que autorrealizados nutrem pela humanidade — uma atitude compassiva de 'irmão mais velho' que não fecha os olhos para crueldades, mas mantém desejo sincero de ajudar."
    },
    {
      id: "hum-teoria-maslow-e15",
      difficulty: "medio",
      question: "Um músico talentoso adia continuamente gravar seu álbum autoral, temendo que o sucesso o obrigue a assumir responsabilidades maiores e o afaste de antigos amigos. À luz do 'Complexo de Jonas' de Maslow (1971), qual dinâmica explica sua evitação?",
      options: [
        "Privação aguda de necessidades fisiológicas que impede o engajamento em tarefas criativas.",
        "Ausência objetiva de habilidades musicais compensada por fantasias defensivas de grandeza.",
        "Medo simultâneo do próprio fracasso e da própria grandeza, evadindo-se do chamado do potencial.",
        "Excesso de experiências de pico que esgotam a motivação para realizar projetos concretos."
      ],
      correctIndex: 2,
      explanation: "No Complexo de Jonas ('The Farther Reaches of Human Nature', 1971), Maslow mostrou que tememos não apenas o pior em nós, mas também nossas potencialidades mais elevadas — pelo vertiginoso senso de responsabilidade, temor da inveja alheia e perda de zonas confortáveis de mediocridade."
    },
    {
      id: "hum-teoria-maslow-e16",
      difficulty: "medio",
      question: "No ensaio sobre criatividade em 'Toward a Psychology of Being' (1968), como Abraham Maslow diferencia a 'criatividade de talento especial' da 'criatividade de autorrealização'?",
      options: [
        "A criatividade de autorrealização exige formação artística erudita, enquanto a de talento especial é puramente instintiva.",
        "A criatividade de autorrealização manifesta-se apenas em momentos de crise psicótica ou privação extrema.",
        "A criatividade de talento especial garante automaticamente maturidade emocional e integridade ética elevada.",
        "A criatividade de autorrealização expressa-se na maneira aberta, lúdica e autêntica de viver tarefas cotidianas."
      ],
      correctIndex: 3,
      explanation: "Maslow (1959, 1968) observou que gênios artísticos ou científicos de talento especial podem ser emocionalmente adoecidos, enquanto a criatividade de autorrealização é universal e aparece na forma original, espontânea e presente de ensinar, cozinhar, conversar ou cuidar de crianças."
    },
    {
      id: "hum-teoria-maslow-e17",
      difficulty: "medio",
      question: "Ao descrever a 'resistência à aculturação' (resistance to enculturation) em 'Motivation and Personality' (1954), como Abraham Maslow situa a pessoa autorrealizada diante da própria cultura?",
      options: [
        "Mantém autonomia crítica interna frente a modismos e injustiças culturais, preservando diálogo humano com o meio.",
        "Rompe de modo hostil e definitivo com toda instituição, idioma e tradição comunitária de seu país.",
        "Adapta-se inteiramente aos valores dominantes de consumo e status para garantir estabilidade afetiva.",
        "Adota uma cultura estrangeira exótica como única forma válida de escapar do conformismo local."
      ],
      correctIndex: 0,
      explanation: "Para Maslow (1954), resistir à aculturação não significa isolamento rancoroso nem conformismo submisso: a pessoa autorrealizada governa-se por leis internas de consciência ética e realidade, acolhendo o que é saudável na cultura e mantendo distanciamento crítico frente a preconceitos e manipulações."
    },
    {
      id: "hum-teoria-maslow-e18",
      difficulty: "medio",
      question: "Por que Abraham Maslow (1954, 1968) cunhou o adjetivo 'instintoide' (em vez de 'instinto') para qualificar as necessidades básicas humanas?",
      options: [
        "Para afirmar que o comportamento humano é inteiramente determinado por reflexos rígidos idênticos aos dos insetos.",
        "Para indicar que têm raiz biológica fraca e delicada, facilmente moldada ou sufocada por cultura e aprendizagem.",
        "Para negar qualquer influência biológica ou hereditária sobre as necessidades de afeto, segurança e crescimento.",
        "Para restringir a base biológica das necessidades humanas exclusivamente à fome, sede e regulação térmica."
      ],
      correctIndex: 1,
      explanation: "Maslow escolheu 'instintoide' (semelhante ao instinto, porém fraco e plástico) para escapar tanto do determinismo biológico rígido quanto do ambientalismo radical: nossas tendências ao amor, estima e crescimento têm raiz organísmica, mas exigem cultura e cuidado favoráveis para florescer e podem ser facilmente abafadas."
    },
    {
      id: "hum-teoria-maslow-e19",
      difficulty: "medio",
      question: "Um professor prepara uma aula exclusivamente para evitar demissão (foco instrumental); depois, ao tocar piano em casa, mergulha na música apenas pelo prazer de expressar-se. Em Maslow (1954), essa distinção corresponde a:",
      options: [
        "Prepotência biológica versus metapatologia ocupacional crônica.",
        "Necessidade cognitiva versus necessidade de segurança primária.",
        "Comportamento de enfrentamento (coping) versus comportamento expressivo.",
        "Complexo de Jonas versus alta sinergia organizacional."
      ],
      correctIndex: 2,
      explanation: "Em 'Motivation and Personality' (1954), Maslow diferenciou o comportamento de coping (determinado por metas externas, esforçado e instrumental para resolver faltas) do comportamento expressivo (espontâneo, sem finalidade utilitária externa, espelho direto do estado do organismo), frequentemente negligenciado pela psicologia tradicional."
    },
    {
      id: "hum-teoria-maslow-e20",
      difficulty: "medio",
      question: "Em 'Toward a Psychology of Being' (1968) e 'The Farther Reaches of Human Nature' (1971), como Abraham Maslow concebe os Valores do Ser (B-values), como verdade, bondade, beleza, integridade e justiça?",
      options: [
        "Como convenções arbitrárias impostas por governos para manter a ordem pública nas sociedades industriais.",
        "Como ilusões defensivas fabricadas pelo ego para negar o medo biológico da morte e da escassez.",
        "Como categorias hierárquicas isoladas em que cada indivíduo pode cultivar apenas um único valor por fase da vida.",
        "Como aspectos interligados de uma mesma realidade elevada que funcionam como metanecessidades da saúde plena."
      ],
      correctIndex: 3,
      explanation: "Para Maslow (1968, 1971), os B-values não são invenções arbitrárias nem luxos supérfluos: representam facetas interdependentes da realidade apreendida na Cognição-B e constituem autênticas metanecessidades humanas, cuja negação prolongada gera adoecimento existencial (metapatologias)."
    },
    {
      id: "hum-teoria-maslow-e21",
      difficulty: "medio",
      question: "Na obra 'Eupsychian Management' (1965), resultante de sua imersão em uma fábrica na Califórnia, qual tese central Abraham Maslow defendeu sobre o trabalho e as organizações?",
      options: [
        "Instituições baseadas em confiança, autonomia e propósito alinham crescimento psicológico e eficácia coletiva.",
        "O ambiente corporativo é estruturalmente incompatível com a autorrealização, que só ocorre na vida privada.",
        "A gestão ideal deve concentrar-se apenas em remuneração salarial básica, pois trabalhadores evitam responsabilidade.",
        "A competição interna implacável entre funcionários constitui o principal motor da criatividade saudável."
      ],
      correctIndex: 0,
      explanation: "Em diálogo com a Teoria Y de Douglas McGregor, Maslow propôs em 'Eupsychian Management' (1965) que organizações de alta sinergia — que respeitam dignidade, participação e sentido no trabalho — promovem tanto o florescimento humano quanto resultados superiores, superando a falsa dicotomia entre saúde e produtividade."
    },
    {
      id: "hum-teoria-maslow-e22",
      difficulty: "medio",
      question: "Em 'Religions, Values, and Peak-Experiences' (1964/1970), qual refinamento importante Abraham Maslow introduziu ao distinguir 'peakers' de 'non-peakers' entre indivíduos autorrealizados?",
      options: [
        "Concluiu que apenas 'peakers' com visões místicas frequentes alcançam saúde psicológica verdadeira.",
        "Reconheceu que há autorrealizados pragmáticos ('non-peakers') saudáveis e produtivos sem êxtases frequentes.",
        "Definiu 'non-peakers' como sujeitos com metapatologia severa incapazes de estabelecer vínculos afetivos.",
        "Sustentou que experiências de pico ocorrem exclusivamente em rituais religiosos confessionais estruturados."
      ],
      correctIndex: 1,
      explanation: "Maslow (1964, 1970) corrigiu sua impressão inicial de que todos os autorrealizados teriam experiências de pico intensas: distinguiu 'peakers' (mais líricos e transcendentes) de 'non-peakers' (pessoas muito saudáveis, éticas e realizadoras práticas), além de ressaltar que experiências de pico são humanas e naturais, não exclusivas de religiões."
    },
    {
      id: "hum-teoria-maslow-e23",
      difficulty: "dificil",
      question: "Em 'The Farther Reaches of Human Nature' (1971), o que Abraham Maslow critica sob o termo 'dessacralização' na cultura moderna e o que propõe como 'ressacralização'?",
      options: [
        "Critica a separação entre ciência e igrejas formais, propondo submeter a psicologia clínica a dogmas teológicos.",
        "Critica o excesso de emoções positivas na educação, propondo o retorno ao realismo cínico e utilitário.",
        "Critica o reducionismo cínico que esvazia valores elevados, propondo restaurar o senso de reverência no concreto.",
        "Critica o estudo científico das experiências de pico, defendendo que temas éticos pertencem apenas à arte."
      ],
      correctIndex: 2,
      explanation: "Para Maslow (1971), a dessacralização defensiva reduz amor, beleza e coragem a 'nada mais que hormônios ou ilusões' para se proteger da decepção. Ressacralizar — sem dogmatismo religioso — significa recuperar a capacidade de enxergar o sagrado, o valioso e o admirável na existência cotidiana concreta."
    },
    {
      id: "hum-teoria-maslow-e24",
      difficulty: "dificil",
      question: "Ao examinar pessoas em níveis elevados de amadurecimento psicológico (Maslow, 1954, 1968), o que descreve o fenômeno da 'resolução ou fusão das dicotomias'?",
      options: [
        "A abolição completa de toda diferença individual em nome de uma uniformidade grupal harmoniosa.",
        "A incapacidade cognitiva de distinguir entre fantasia subjetiva e exigências concretas do mundo real.",
        "A substituição definitiva da emoção pela razão analítica fria como guia das escolhas morais.",
        "A integração sinérgica de polos antes opostos — como trabalho e lazer, dever e prazer, egoísmo e altruísmo."
      ],
      correctIndex: 3,
      explanation: "Maslow (1954, 1968) observou que dicotomias rígidas (coração vs. cabeça, trabalho vs. diversão, interesse próprio vs. bem comum) tendem a dissolver-se em pessoas autorrealizadas: seu trabalho torna-se expressão alegre de vocação e cuidar do outro nutre simultaneamente o próprio florescimento."
    },
    {
      id: "hum-teoria-maslow-e25",
      difficulty: "dificil",
      question: "No ensaio 'Theory Z' ('The Farther Reaches of Human Nature', 1971), como Abraham Maslow diferencia os autorrealizadores 'meramente saudáveis' (Teoria Y) dos autorrealizadores 'transcendedores' (Teoria Z)?",
      options: [
        "Os transcendedores vivem mais imersos na Cognição-B, nos B-values e em missões autotranscendentes, com mais picos e platôs.",
        "Os transcendedores rejeitam as necessidades básicas fisiológicas e de segurança, vivendo em isolamento ascético absoluto.",
        "Os meramente saudáveis sofrem de metapatologias graves, enquanto apenas os transcendedores possuem autoestima estável.",
        "Não há distinção qualitativa entre eles, pois Teoria Z refere-se exclusivamente a técnicas de controle estatístico fabril."
      ],
      correctIndex: 0,
      explanation: "Na Teoria Z (Maslow, 1969, 1971), Maslow distinguiu entre autorrealizadores saudáveis e competentes — mais práticos e focados no mundo cotidiano — e autorrealizadores transcendedores, que habitam com maior frequência o horizonte unificado dos Valores do Ser, do sagrado cotidiano e da autotranscendência."
    },
    {
      id: "hum-teoria-maslow-e26",
      difficulty: "dificil",
      question: "Em 'The Psychology of Science: A Reconnaissance' (1966), qual contraposição epistemológica Abraham Maslow estabelece ao criticar o modelo positivista tradicional aplicado ao estudo humano?",
      options: [
        "Propõe substituir qualquer rigor empírico por interpretações intuitivas imunes à verificação crítica.",
        "Contrapõe o 'conhecimento espectador' frio e controlador ao 'conhecimento experiencial/amoroso' participativo.",
        "Sustenta que experimentos laboratoriais com animais são suficientes para derivar leis sobre valores éticos.",
        "Defende que apenas métodos quantitativos laboratoriais podem capturar a riqueza da experiência subjetiva."
      ],
      correctIndex: 1,
      explanation: "Em 'The Psychology of Science' (1966), Maslow criticou a psicologia que imita a física mecânica tratando humanos como objetos inertes ('conhecimento espectador' defensivo) e defendeu ampliar a ciência com 'conhecimento experiencial' e 'conhecimento amoroso' — capazes de conhecer pessoas sem violá-las nem reduzi-las."
    },
    {
      id: "hum-teoria-maslow-e27",
      difficulty: "dificil",
      question: "Como Abraham Maslow (1954, 1968) compreende a origem da destrutividade, da crueldade e do sadismo na natureza humana em comparação com modelos de agressividade inata irreversível?",
      options: [
        "Como expressão inevitável de uma pulsão de morte biológica que independe das condições sociais e afetivas.",
        "Como estratégia adaptativa superior que impulsiona a evolução das necessidades de estima e liderança.",
        "Predominantemente como reação secundária à frustração severa das necessidades básicas e à humilhação.",
        "Como ausência congênita de necessidades fisiológicas que torna impossível o vínculo comunitário."
      ],
      correctIndex: 2,
      explanation: "Diferentemente de visões que postulam o mal ou a pulsão destrutiva como essência primária inalterável, Maslow (1954, 1968) sustentou que o núcleo humano é construtivo ou neutro: a destrutividade emerge sobretudo de modo reativo diante da privação crônica de segurança, amor, respeito e dignidade."
    },
    {
      id: "hum-teoria-maslow-e28",
      difficulty: "dificil",
      question: "Na psicodinâmica do desenvolvimento segundo Abraham Maslow (1954), o que explica a maior 'tolerância à frustração' observada em certos adultos diante de crises materiais agudas?",
      options: [
        "A exposição constante a traumas e privação afetiva severa na infância, que fortalece automaticamente a resiliência.",
        "A eliminação definitiva das necessidades de segurança após a aquisição de habilidades intelectuais maduras.",
        "A substituição de vínculos afetivos profundos por distanciamento emocional defensivo frente às perdas.",
        "A satisfação sólida das necessidades básicas nos primeiros anos, criando autonomia funcional frente a privações futuras."
      ],
      correctIndex: 3,
      explanation: "Maslow (1954) destacou um paradoxo desenvolvimental essencial: quem recebeu amor, segurança e respeito consistentes na infância desenvolve estrutura interna mais resiliente para suportar privações posteriores em nome de valores elevados — ao contrário do mito de que a carência precoce fortalece o caráter."
    },
    {
      id: "hum-teoria-maslow-e29",
      difficulty: "dificil",
      question: "Nos escritos de Maslow sobre ciência e clínica ('Toward a Psychology of Being', 1968; 'The Psychology of Science', 1966), em que consiste a postura de 'receptividade taoísta' (letting-be)?",
      options: [
        "Observar e escutar o outro com abertura silenciosa e não intrusiva, deixando o fenômeno revelar-se sem manipulação.",
        "Adotar passividade completa diante de injustiças graves, renunciando a qualquer ação transformadora no mundo.",
        "Aplicar protocolos orientais padronizados de meditação respiratória como substituto do diálogo clínico.",
        "Enquadrar rapidamente as falas do cliente em categorias motivacionais fechadas para acelerar a intervenção."
      ],
      correctIndex: 0,
      explanation: "Maslow (1966, 1968) inspirou-se na noção taoísta de não interferência respeitosa ('wu wei' / letting-be) para descrever o olhar receptivo do clínico e do pesquisador humanista: suspender a ânsia de controlar, classificar ou moldar o outro, permitindo que sua singularidade se desdobre."
    },
    {
      id: "hum-teoria-maslow-e30",
      difficulty: "dificil",
      question: "Em 'The Farther Reaches of Human Nature' (1971), Abraham Maslow analisou os níveis de queixas humanas ('grumbles'). Por que o surgimento de 'metaqueixas' (metagrumbles) sobre justiça ou beleza sinaliza avanço e não decadência?",
      options: [
        "Porque indica que o sujeito desenvolveu insatisfação neurótica incurável independentemente do ambiente.",
        "Porque revela que necessidades inferiores foram suficientemente atendidas, liberando sensibilidade para os B-values.",
        "Porque comprova que sociedades modernas não conseguem satisfazer sequer as necessidades fisiológicas básicas.",
        "Porque demonstra regressão defensiva ao Complexo de Jonas diante da responsabilidade profissional."
      ],
      correctIndex: 1,
      explanation: "Maslow (1971) observou com ironia fecunda que seres humanos nunca param de reclamar, mas o nível das queixas evolui: sair de queixas baixas (fome, abuso físico) para metaqueixas (indignação com injustiça, feiura, falta de sentido) é indicador de progresso social e saúde psicológica relativa."
    },
    {
      id: "hum-teoria-maslow-e31",
      difficulty: "dificil",
      question: "No prefácio à segunda edição de 'Toward a Psychology of Being' (1968), como Abraham Maslow situou historicamente a Psicologia Humanista ('Terceira Força') frente ao futuro da disciplina?",
      options: [
        "Como o estágio final e imutável da ciência psicológica, dispensando novas sínteses teóricas posteriores.",
        "Como uma subdisciplina transitória destinada a ser absorvida integralmente pelo behaviorismo metodológico.",
        "Como preparação para uma 'Quarta Força' transpessoal, centrada no cosmos e para além do ego individual.",
        "Como retorno exclusivo aos métodos introspectivos da psicologia estrutural do final do século XIX."
      ],
      correctIndex: 2,
      explanation: "No célebre prefácio de 1968, Maslow escreveu que considerava a Psicologia Humanista 'transitória, preparação para uma Quarta Psicologia ainda mais elevada, transpessoal, trans-humana, centrada no cosmos mais do que nas necessidades humanas' — marco inaugural da Psicologia Transpessoal."
    },
    {
      id: "hum-teoria-maslow-e32",
      difficulty: "dificil",
      question: "Na releitura científica contemporânea da teoria de Abraham Maslow (como em Scott Barry Kaufman, 'Transcend', 2020), qual metáfora substitui com maior fidelidade a imagem distorcida da pirâmide rígida?",
      options: [
        "Uma escada mecânica unidirecional em que ninguém jamais retrocede após atingir a estima externa.",
        "Um prédio de andares isolados sem comunicação entre sobrevivência, vínculos e exploração criativa.",
        "Um pêndulo binário no qual a pessoa escolhe definitivamente entre segurança física ou autorrealização.",
        "Um barco a vela, no qual segurança, conexão e autoestima formam o casco e exploração, amor e propósito a vela."
      ],
      correctIndex: 3,
      explanation: "Scott Barry Kaufman (2020), revisitando os manuscritos originais de Maslow à luz da psicologia contemporânea, propôs a metáfora do barco a vela: necessidades de segurança (segurança, conexão, autoestima) formam o casco protetor, enquanto necessidades de crescimento (exploração, amor, propósito) abrem a vela rumo à transcendência."
    }
  ]);

  // =========================================================================
  // 3. GESTALT-TERAPIA — FRITZ & LAURA PERLS (+20: 7F / 7M / 6D)
  // =========================================================================
  add("hum-teoria-gestalt-fenom", [
    {
      id: "hum-teoria-gestalt-fenom-e01",
      difficulty: "facil",
      question: "Qual contribuição distintiva Laura Perls trouxe para a fundação e a prática clínica da Gestalt-Terapia, muitas vezes eclipsada pela imagem confrontativa associada a Fritz Perls?",
      options: [
        "A criação exclusiva de testes projetivos gráficos para mapear bloqueios de contato em crianças.",
        "A ênfase no conceito de suporte — corporal, respiratório, estético e relacional — como base do contato.",
        "A defesa de sessões puramente verbais sem qualquer atenção à postura física ou à respiração do cliente.",
        "A substituição integral da fenomenologia clínica por protocolos padronizados de exposição sistemática."
      ],
      correctIndex: 1,
      explanation: "Laura Perls (1992), formada na Psicologia da Gestalt, na dança e no existencialismo de Buber e Tillich, formulou que 'o contato só é possível na medida em que há suporte disponível'. Sua ênfase no apoio corporal (enraizamento, respiração) e no cuidado relacional contrabalançou caricaturas tecnicistas e moldou a Gestalt contemporânea."
    },
    {
      id: "hum-teoria-gestalt-fenom-e02",
      difficulty: "facil",
      question: "Na condução fenomenológica das sessões de Gestalt-Terapia (Perls, 1969; Yontef, 1993), por que o clínico privilegia perguntas de 'O quê?' e 'Como?' em vez de insistir em 'Por quê?'?",
      options: [
        "Porque a Gestalt-Terapia considera que o sofrimento humano não possui nenhuma relação com a história vivida.",
        "Porque perguntas de 'o quê' e 'como' reduzem o tempo da sessão ao exigir respostas objetivas de sim ou não.",
        "Porque 'o quê' e 'como' ampliam a awareness no presente, enquanto 'por quê' favorece racionalizações abstratas.",
        "Porque apenas a pergunta 'como' permite classificar corretamente os sintomas nos manuais psiquiátricos."
      ],
      correctIndex: 2,
      explanation: "Para Fritz Perls (1969) e Yontef (1993), perguntar repetidamente 'por quê?' costuma levar o cliente a especulações intelectuais defensivas ('falar sobre') desconectadas do corpo e do afeto. Indagar 'o que você sente agora?' e 'como você interrompe esse impulso?' traz a experiência viva para a fronteira de contato."
    },
    {
      id: "hum-teoria-gestalt-fenom-e03",
      difficulty: "facil",
      question: "Herdado de Kurt Goldstein e integrado por Perls, Hefferline e Goodman (1951), o princípio da 'autorregulação organísmica' na Gestalt-Terapia afirma que:",
      options: [
        "O organismo tende a identificar sua necessidade dominante e buscar fechamento fluido quando há awareness.",
        "O organismo humano depende integralmente de ordens morais externas para evitar comportamentos caóticos.",
        "A saúde psicológica exige bloquear emoções intensas para manter o corpo em repouso fisiológico constante.",
        "As necessidades do organismo surgem em ordem fixa idêntica para todas as pessoas, independentemente do campo."
      ],
      correctIndex: 0,
      explanation: "Influenciados pela teoria organísmica de Kurt Goldstein, Perls, Hefferline e Goodman (1951) contrapuseram a autorregulação organísmica (baseada na escuta viva das necessidades no campo) à regulação externa coercitiva por introjeções ('deverias'), mostrando que a sabedoria do organismo orienta o contato quando não está cronicamente bloqueada."
    },
    {
      id: "hum-teoria-gestalt-fenom-e04",
      difficulty: "facil",
      question: "Fritz Perls (1969) organizou o continuum de awareness em três zonas experienciais. Quais são elas?",
      options: [
        "Zona consciente, zona pré-consciente e zona inconsciente estrutural recalcada.",
        "Zona fisiológica primária, zona de segurança afetiva e zona de transcendência simbólica.",
        "Zona de pré-contato, zona de manipulação ambiental e zona de retração pós-contato.",
        "Zona interna (sensações/emoções), zona externa (percepção do mundo) e zona intermediária (fantasias/ideias)."
      ],
      correctIndex: 3,
      explanation: "Na sistematização de Perls (1969), a zona interna envolve sensações viscerais, tensões e afetos; a zona externa diz respeito ao contato sensorial com o ambiente; e a zona intermediária (ou de fantasia) abrange pensamentos, crenças, planos e preocupações — frequentemente hiperativada quando alguém perde contato com o presente."
    },
    {
      id: "hum-teoria-gestalt-fenom-e05",
      difficulty: "facil",
      question: "Como a Gestalt-Terapia (Perls, 1969) aborda clinicamente o relato de um sonho trazido pelo cliente na sessão?",
      options: [
        "Aplicando um dicionário universal de símbolos arquetípicos para revelar ao cliente o sentido oculto da imagem.",
        "Convidando o cliente a reviver o sonho no presente e dar voz a seus elementos como partes alienadas de si.",
        "Descartando o conteúdo onírico por considerar que apenas eventos ocorridos em vigília pertencem ao aqui-e-agora.",
        "Interpretando o sonho como realização disfarçada de desejos infantis para reconstruir traumas da primeira infância."
      ],
      correctIndex: 1,
      explanation: "Perls (1969) definiu o sonho como uma 'mensagem existencial' e não um enigma a ser traduzido pelo terapeuta especialista: o cliente narra o sonho no tempo presente e experimenta falar como cada personagem ou objeto onírico, reapropriando-se de projeções e polaridades excluídas de sua awareness."
    },
    {
      id: "hum-teoria-gestalt-fenom-e06",
      difficulty: "facil",
      question: "Em Perls, Hefferline e Goodman (1951), o que diferencia o 'contato' genuíno da mera proximidade física ou da interação rotineira automática?",
      options: [
        "O contato genuíno exige concordância integral entre duas pessoas, eliminando qualquer senso de alteridade.",
        "O contato genuíno ocorre somente quando há intensa descarga catártica acompanhada de choro ou grito.",
        "O contato genuíno implica encontro consciente com a novidade/alteridade na fronteira, gerando assimilação e crescimento.",
        "O contato genuíno restringe-se à relação intrapsíquica solitária, sem participação do ambiente concreto."
      ],
      correctIndex: 2,
      explanation: "Para Perls, Hefferline e Goodman (1951), o contato é o encontro vivo entre organismo e o 'novo' assimilável no ambiente, preservando simultaneamente união e diferenciação na fronteira. Repetir hábitos automáticos ou fundir-se sem limite (confluência) não produz assimilação nem crescimento."
    },
    {
      id: "hum-teoria-gestalt-fenom-e07",
      difficulty: "facil",
      question: "Na visão de Laura Perls e da Gestalt-Terapia contemporânea (Yontef, 1993), o que caracteriza o amadurecimento do 'apoio ambiental' (heterossuporte) para o 'autossuporte'?",
      options: [
        "Desenvolver autonomia enraizada e recursos próprios, mantendo a capacidade saudável de pedir e receber apoio.",
        "Tornar-se absolutamente autossuficiente e invulnerável, dispensando qualquer vínculo de cuidado humano.",
        "Transferir permanentemente o suporte emocional dos pais para a autoridade orientadora do psicoterapeuta.",
        "Reprimir expressões de tristeza ou medo para demonstrar independência afetiva diante do grupo social."
      ],
      correctIndex: 0,
      explanation: "Embora Fritz Perls tenha popularizado a fórmula do amadurecimento como passagem do apoio ambiental ao autossuporte, Laura Perls e Yontef (1993) esclareceram que autossuporte não é individualismo isolado: como somos seres de campo, inclui tanto recursos internos quanto a habilidade livre de buscar nutrição relacional."
    },
    {
      id: "hum-teoria-gestalt-fenom-e08",
      difficulty: "medio",
      question: "Na teoria do Self formulada em 'Gestalt Therapy' (Perls, Hefferline & Goodman, 1951), quais três funções dinâmicas operam de modo integrado ao longo do ciclo de contato?",
      options: [
        "Função Sensorial, Função Analítica e Função Transcendental voltadas à superação das carências básicas.",
        "Função Consciente, Função Sombra e Função Persona responsáveis pela adaptação ao meio coletivo.",
        "Função Perceptiva, Função Motora e Função Verbal governadas exclusivamente por contingências ambientais.",
        "Função Id (excitações de fundo), Função Ego (escolhas na fronteira) e Função Personalidade (identidade assimilada)."
      ],
      correctIndex: 3,
      explanation: "Perls, Hefferline e Goodman (1951) definiram o Self como processo em três funções: função Id (sensações corporais, necessidades emergentes e fundo situacional), função Ego (identificação/alienação ativa e deliberação no contato) e função Personalidade (narrativa integrada construída a partir das experiências assimiladas)."
    },
    {
      id: "hum-teoria-gestalt-fenom-e09",
      difficulty: "medio",
      question: "No modelo do Ciclo de Experiência (ou Ciclo de Contato) sistematizado por Joseph Zinker ('Creative Process in Gestalt Therapy', 1977), qual sequência descreve o fluxo saudável completo?",
      options: [
        "Sensação -> awareness -> mobilização de energia -> ação -> contato -> retirada/fechamento.",
        "Ação impulsiva -> sensação corporal -> interpretação causal -> awareness -> confluência definitiva.",
        "Awareness intelectual -> supressão da sensação -> controle egótico -> retirada -> contato inicial.",
        "Mobilização de energia -> deflexão protetora -> retroflexão -> contato final -> introjeção estável."
      ],
      correctIndex: 0,
      explanation: "Zinker (1977), da Escola de Cleveland, desdobrou o processo de contato em etapas observáveis (sensação, awareness, mobilização, ação, contato e retirada), oferecendo ao clínico um mapa fenomenológico claro para perceber onde a energia criativa do cliente estagna ou se desvia."
    },
    {
      id: "hum-teoria-gestalt-fenom-e10",
      difficulty: "medio",
      question: "Um executivo trabalha quinze horas diárias sem sentir fome, frio ou cansaço, até desmaiar de exaustão física no escritório. No ciclo de contato de Zinker (1977), esse bloqueio precoce entre sensação e awareness denomina-se:",
      options: [
        "Egotismo, por hipercontrolar racionalmente o desfecho do encontro final na fronteira.",
        "Dessensibilização, por embotar o registro sensorial impedindo a formação de figuras nítidas.",
        "Confluência, por diluir os limites afetivos em uma fusão harmônica com a equipe de trabalho.",
        "Projeção, por atribuir aos colegas a exaustão corporal que o sujeito recusa assumir em si."
      ],
      correctIndex: 1,
      explanation: "A dessensibilização (Zinker, 1977; Polster & Polster) ocorre na entrada do ciclo, entre a sensação e a awareness: o indivíduo anestesia sinais corporais de dor, fadiga ou necessidade, impedindo que uma figura clara se destaque do fundo antes que o organismo entre em colapso."
    },
    {
      id: "hum-teoria-gestalt-fenom-e11",
      difficulty: "medio",
      question: "Marta antecipa todos os desejos dos amigos, oferece colo e presentes constantes, mas sente profundo ressentimento oculto por ninguém cuidar dela da mesma forma, sem jamais pedir ajuda. Na Gestalt-Terapia contemporânea (Crocker, 1981), essa variação da retroflexão chama-se:",
      options: [
        "Deflexão, por desviar o assunto afetivo sempre que um amigo pergunta sobre seu estado emocional.",
        "Introjeção, por engolir passivamente regras familiares sem agir diretamente sobre o ambiente externo.",
        "Proflexão, por fazer ao outro aquilo que secretamente se deseja receber dele em vez de pedir diretamente.",
        "Egotismo, por observar-se friamente de fora durante a entrega de presentes para avaliar sua imagem."
      ],
      correctIndex: 2,
      explanation: "Descrita por Sylvia Fleming Crocker (1981), a proflexão combina aspectos de projeção e retroflexão: em vez de reconhecer sua carência e arriscar pedir cuidado diretamente na fronteira, o sujeito cuida compulsivamente do outro na esperança implícita de ser retribuído na mesma moeda."
    },
    {
      id: "hum-teoria-gestalt-fenom-e12",
      difficulty: "medio",
      question: "Ao incorporar a Teoria de Campo de Kurt Lewin à Gestalt-Terapia (Parlett, 1991; Yontef, 1993), qual mudança de perspectiva clínica é instaurada pelo 'princípio da contemporaneidade'?",
      options: [
        "Proíbe o cliente de narrar acontecimentos da infância por considerá-los sem efeito sobre a vida adulta.",
        "Determina que apenas conflitos ocorridos nas últimas 24 horas devem ser analisados na psicoterapia.",
        "Explica o sofrimento atual exclusivamente como resultado linear e mecânico de traumas infantis isolados.",
        "Compreende que passado e futuro só atuam psicologicamente conforme se configuram no campo presente."
      ],
      correctIndex: 3,
      explanation: "Segundo a Teoria de Campo de Lewin articulada por Malcolm Parlett (1991) e Gary Yontef (1993), o comportamento é função do campo total no momento presente: lembranças do passado e expectativas do futuro são poderosas justamente porque vivem e organizam o campo relacional atual."
    },
    {
      id: "hum-teoria-gestalt-fenom-e13",
      difficulty: "medio",
      question: "Na Gestalt-Terapia dialógica influenciada por Martin Buber (Hycner & Jacobs, 1995; Yontef, 1993), o que caracteriza a atitude clínica de 'inclusão'?",
      options: [
        "Imaginar a realidade vivida pelo cliente com máxima presença sem perder o enraizamento no próprio centro.",
        "Fundir-se emocionalmente à dor do cliente até perder a diferenciação entre o que é dele e do terapeuta.",
        "Incluir familiares e amigos do cliente em todas as sessões para observar diretamente o campo doméstico.",
        "Aplicar um conjunto fixo de técnicas vivenciais padronizadas para incluir igualmente todos os clientes."
      ],
      correctIndex: 0,
      explanation: "Para Martin Buber e os gestalt-terapeutas dialógicos (Hycner & Jacobs, 1995), a inclusão consiste em atravessar a fronteira imaginativamente para experienciar o lado do outro sem abandonar a própria existência — distinguindo-se claramente da confluência (perda de limite, opção 1) e do distanciamento técnico."
    },
    {
      id: "hum-teoria-gestalt-fenom-e14",
      difficulty: "medio",
      question: "Durante um atendimento, um cliente sente-se dividido entre a parte que quer largar tudo para viajar e a parte que exige segurança financeira rigorosa. Qual experimento gestáltico favorece diretamente a integração dessas polaridades?",
      options: [
        "Análise estatística de prós e contras feita pelo terapeuta para indicar a opção mais racional.",
        "Diálogo vivencial nas duas cadeiras, alternando os papéis para ampliar awareness e negociação interna.",
        "Prescrição de intenção paradoxal cômica para extinguir rapidamente a parte que deseja viajar.",
        "Aplicação de silêncio abstinente prolongado para induzir associação livre sobre a infância."
      ],
      correctIndex: 1,
      explanation: "O trabalho com duas cadeiras (Perls, 1969; Greenberg) permite encarnar cada polo da cisão interna em primeira pessoa e fazê-los dialogar no aqui-e-agora. Em vez de eliminar um lado, o cliente reconhece as necessidades legítimas de ambos, abrindo caminho para uma síntese criativa."
    },
    {
      id: "hum-teoria-gestalt-fenom-e15",
      difficulty: "dificil",
      question: "Nos cinco estratos da neurose formulados por Fritz Perls (1969) — clichê, papéis, impasse, implosão e explosão —, o que caracteriza clinicamente o estrato do 'impasse'?",
      options: [
        "A troca educada de saudações sociais automáticas que mantêm a interação na superfície segura.",
        "A liberação espontânea e autêntica de tristeza, alegria, raiva ou desejo após atravessar a paralisia.",
        "O ponto de vazio temido em que o apoio ambiental falha e o cliente duvida de seu próprio autossuporte.",
        "O desempenho teatral de personagens socialmente valorizados como o 'bonzinho' ou a 'vítima'."
      ],
      correctIndex: 2,
      explanation: "Em 'Gestalt Therapy Verbatim' (1969), Perls definiu o impasse (camada fóbica) como o momento crítico em que o sujeito sente que não consegue mais manipular o ambiente para obter apoio, mas ainda teme não sobreviver com seus próprios recursos — atravessá-lo com suporte abre a implosão e a explosão autêntica."
    },
    {
      id: "hum-teoria-gestalt-fenom-e16",
      difficulty: "dificil",
      question: "Em sua primeira grande obra, 'Ego, Hunger and Aggression' (1942/1947), que função saudável Fritz Perls atribuiu à metáfora biológica da 'agressão dental' (morder e mastigar)?",
      options: [
        "Expressão de uma pulsão de morte primária destinada a destruir o vínculo afetivo com o ambiente.",
        "Sinal psicopatológico de fixação oral-sádica que precisa ser substituído por aceitação passiva.",
        "Mecanismo de defesa retrofletido responsável exclusivamente por bruxismo e tensões mandibulares.",
        "Ação criativa de desestruturar e discriminar o que vem do ambiente, assimilando o nutritivo contra a introjeção."
      ],
      correctIndex: 3,
      explanation: "Em 'Ego, Hunger and Aggression' (1942/1947), Fritz Perls — com forte participação de Laura Perls — redefiniu a agressão como força vital de contato ('ad-gredi', ir em direção a): assim como os dentes mastigam o alimento sólido para digerir o útil e cuspir o tóxico, o discernimento crítico protege o Self contra engolir introjeções inteiras."
    },
    {
      id: "hum-teoria-gestalt-fenom-e17",
      difficulty: "dificil",
      question: "Na psicopatologia gestáltica contemporânea (Francesetti, Gecele & Roubal, 2013), como são compreendidos sofrimentos severos (como depressão melancólica ou estados psicóticos) à luz das funções do Self?",
      options: [
        "Como perturbações do fundo experiencial (função Id e segurança de campo), exigindo suporte relacional antes de confronto.",
        "Como simples escolhas conscientes mal orientadas da função Ego, prontamente corrigíveis por experimentos provocativos.",
        "Como falhas exclusivas de deflexão verbal que cedem rapidamente mediante técnicas catárticas intensas na primeira sessão.",
        "Como evidências de que a teoria de campo gestáltica não se aplica a quadros clínicos de alta gravidade."
      ],
      correctIndex: 0,
      explanation: "Francesetti, Gecele e Roubal (2013) mostram que, nos quadros graves, a fratura ocorre no solo pré-reflexivo da função Id e da confiança de fundo na fronteira de contato. Nessas situações, a clínica gestáltica prioriza presença encarnada, enraizamento sensorial e construção paciente de suporte de campo em vez de experimentos confrontativos."
    },
    {
      id: "hum-teoria-gestalt-fenom-e18",
      difficulty: "dificil",
      question: "Por que a Gestalt-Terapia relacional contemporânea (Hycner, Jacobs, Yontef, Robine) revisou criticamente o estilo demonstrativo da 'cadeira quente' (hot seat) popularizado por Fritz Perls em Esalen nos anos 1960?",
      options: [
        "Por rejeitar os conceitos de awareness, figura-fundo e fronteira de contato formulados em 1951.",
        "Por reconhecer que o confronto individualista e teatral pode disparar vergonha tóxica e violar o diálogo Eu-Tu.",
        "Por concluir que experimentos corporais não possuem nenhuma utilidade no acompanhamento clínico de adultos.",
        "Por substituir a abordagem fenomenológica por protocolos manuais diretivos centrados em metas cognitivas."
      ],
      correctIndex: 1,
      explanation: "Autores como Lynne Jacobs, Richard Hycner, Gary Yontef e Jean-Marie Robine alertaram que o formato performático da 'cadeira quente' frequentemente negligenciava a vulnerabilidade à vergonha e a coconstrução relacional do campo. A Gestalt atual integra o vigor experiencial à ética dialógica e à sintonia empática."
    },
    {
      id: "hum-teoria-gestalt-fenom-e19",
      difficulty: "dificil",
      question: "Na clínica gestáltica clássica e contemporânea (Laura Perls; Yontef, 1993), como devem ser articulados os polos de 'apoio' (support) e 'frustração hábil' (skillful frustration)?",
      options: [
        "Maximizando continuamente a frustração sem apoio emocional para forçar o cliente a romper o impasse rapidamente.",
        "Eliminando toda e qualquer frustração na relação para manter confluência permanente e evitar desconforto.",
        "Oferecendo presença genuína e suporte adequado enquanto se evita alimentar jogos manipulativos de impotência.",
        "Aplicando frustração severa nas sessões iniciais e oferecendo suporte afetivo apenas no momento da alta."
      ],
      correctIndex: 2,
      explanation: "Laura Perls e Yontef (1993) definiram a arte clínica como o equilíbrio fino entre suporte e frustração: o terapeuta apoia integralmente o cliente autêntico e sua awareness, mas recusa conluios que infantilizam ou confirmam impotência aprendida ('não consigo pensar sozinho'), permitindo a emergência do autossuporte."
    },
    {
      id: "hum-teoria-gestalt-fenom-e20",
      difficulty: "dificil",
      question: "Segundo a Teoria Paradoxal da Mudança de Arnold Beisser (1970), por que o gestalt-terapeuta que assume o papel de 'agente de mudança' pressionando o cliente a melhorar acaba travando o processo?",
      options: [
        "Porque a Gestalt-Terapia sustenta que seres humanos são biologicamente incapazes de mudar traços na vida adulta.",
        "Porque pressionar o cliente viola o sigilo profissional previsto nos códigos éticos de psicologia clínica.",
        "Porque o cliente só consegue transformar-se quando recebe prescrições diretivas vindas de familiares próximos.",
        "Porque reforça a cisão interna entre 'quem sou' e 'quem deveria ser', impedindo habitar plenamente o presente."
      ],
      correctIndex: 3,
      explanation: "Beisser (1970) observou que, ao aliar-se ao polo exigente ('topdog') para tentar mudar o cliente à força, o terapeuta reproduz o conflito interno que já paralisava a pessoa. Rejeitando o papel de 'transformador coercitivo', o gestalt-terapeuta convida o cliente a investir plenamente em quem é agora, condição paradoxal da mudança genuína."
    }
  ]);

  // =========================================================================
  // 4. FENOMENOLOGIA & DASEINSANALYSE (+32: 11F / 11M / 10D)
  // =========================================================================
  add("hum-teoria-dasein", [
    {
      id: "hum-teoria-dasein-e01",
      difficulty: "facil",
      question: "Na fenomenologia de Edmund Husserl e na introdução de 'Ser e Tempo' (1927) de Martin Heidegger, o que significa etimológica e filosoficamente o conceito de 'fenômeno'?",
      options: [
        "Uma ilusão sensorial enganosa que oculta atrás de si a verdadeira substância química dos objetos.",
        "Um evento extraordinário e raro que escapa completamente às regularidades da experiência humana.",
        "Aquilo que se mostra em si mesmo a partir de si mesmo, tal como se desvela à experiência vivida.",
        "Um dado estatístico mensurável obtido exclusivamente pela neutralização da consciência subjetiva."
      ],
      correctIndex: 2,
      explanation: "Heidegger (§7 de 'Ser e Tempo', 1927) retoma o grego 'phainomenon' ('o que se mostra em si mesmo'), diferenciando-o de mera aparência ilusória ('Schein'). Na clínica fenomenológica, acolher o fenômeno significa deixar que a vivência do paciente apareça em sua própria lógica antes de cobri-la com pressupostos causais."
    },
    {
      id: "hum-teoria-dasein-e02",
      difficulty: "facil",
      question: "Em 'Ideias para uma Fenomenologia Pura' (1913), o que Edmund Husserl denomina 'atitude natural' (natürliche Einstellung), ponto de partida que a epoché busca suspender?",
      options: [
        "A postura cotidiana espontânea em que tomamos o mundo e suas certezas como dados óbvios e inquestionáveis.",
        "A predisposição biológica saudável de viver em contato direto com a natureza fora das cidades industriais.",
        "A postura metódica de investigação rigorosa livre de qualquer pressuposto teórico ou hábito perceptivo.",
        "A capacidade clínica inata de compreender empaticamente o sofrimento alheio sem treinamento fenomenológico."
      ],
      correctIndex: 0,
      explanation: "Para Husserl (1913), na atitude natural pressupomos tacitamente que o mundo está aí como coisa pronta e aplicamos nossos hábitos interpretativos sem questioná-los. A epoché coloca essa atitude natural entre parênteses, permitindo que o modo como os sentidos se constituem na consciência venha à luz."
    },
    {
      id: "hum-teoria-dasein-e03",
      difficulty: "facil",
      question: "Na obra tardia de Edmund Husserl ('A Crise das Ciências Europeias', 1936), qual sentido central possui o conceito de 'mundo da vida' (Lebenswelt)?",
      options: [
        "O conjunto de leis físico-matemáticas puras que substituem a percepção humana imperfeita na ciência.",
        "O reino biológico restrito às funções orgânicas animais anteriores ao surgimento da linguagem humana.",
        "Um plano metafísico isolado no qual a consciência individual medita separada de vínculos históricos.",
        "O solo concreto, pré-teórico e intersubjetivo da experiência cotidiana no qual se funda toda ciência."
      ],
      correctIndex: 3,
      explanation: "Husserl (1936) introduziu o conceito de Lebenswelt (mundo da vida) para denunciar o esquecimento das ciências matematizadas: antes de qualquer modelo abstrato ou diagnóstico formal, habitamos um mundo vivido compartilhado, dotado de sentidos práticos, corporais e históricos."
    },
    {
      id: "hum-teoria-dasein-e04",
      difficulty: "facil",
      question: "Na Análise Existencial desenvolvida por Ludwig Binswanger (1963), quais são os três modos simultâneos de relação com o mundo que estruturam a existência humana?",
      options: [
        "Mundo inconsciente (pulsões), mundo pré-consciente (memórias) e mundo consciente (julgamento lógico).",
        "Umwelt (mundo natural/biológico), Mitwelt (mundo compartilhado com outros) e Eigenwelt (mundo próprio).",
        "Mundo sensório-motor (infância), mundo operatório concreto (escola) e mundo formal (adolescência).",
        "Mundo físico-químico (átomos), mundo institucional (normas) e mundo astral (símbolos arquetípicos)."
      ],
      correctIndex: 1,
      explanation: "Binswanger (1963; divulgado também por Rollo May) articulou Umwelt (mundo circundante biológico e físico), Mitwelt (mundo relacional do encontro com os outros humanos) e Eigenwelt (relação reflexiva consigo mesmo) como dimensões inseparáveis que precisam ser escutadas em conjunto na clínica."
    },
    {
      id: "hum-teoria-dasein-e05",
      difficulty: "facil",
      question: "Em 'Ser e Tempo' (1927), de Martin Heidegger, o que expressa o existencial da 'facticidade' ou 'ser-lançado' (Geworfenheit) do Dasein?",
      options: [
        "O planejamento racional prévio pelo qual o sujeito escolhe antes de nascer sua época e sua família.",
        "A libertação absoluta de todos os condicionamentos corporais e históricos por meio da vontade pura.",
        "O fato de existirmos já lançados em condições concretas não escolhidas (corpo, época, história e limites).",
        "O estado patológico de desamparo que surge exclusivamente após perdas afetivas graves na maturidade."
      ],
      correctIndex: 2,
      explanation: "Para Heidegger (1927), o Dasein não se cria a partir do nada: encontra-se sempre já lançado ('geworfen') em um mundo histórico, linguístico e corporal determinado. Reconhecer a facticidade é indispensável na clínica, pois a liberdade humana é sempre situada, jamais onipotente."
    },
    {
      id: "hum-teoria-dasein-e06",
      difficulty: "facil",
      question: "Na ontologia fundamental de Martin Heidegger ('Ser e Tempo', 1927), como o conceito de 'compreensão' (Verstehen) se articula ao de 'projeto' (Entwurf)?",
      options: [
        "Compreender é o saber-ser existencial pelo qual o Dasein se abre e se projeta em possibilidades futuras.",
        "Compreender é apenas decodificar proposições lógicas abstratas sem relação com o existir cotidiano.",
        "Projeto significa elaborar planos burocráticos rígidos que eliminam a incerteza do futuro humano.",
        "Compreensão e projeto são faculdades exclusivas de filósofos treinados em fenomenologia acadêmica."
      ],
      correctIndex: 0,
      explanation: "Em Heidegger (1927), Verstehen não se limita ao entendimento intelectual: é um existencial originário ('saber haver-se' com o próprio existir) indissociável do projeto (Entwurf), pelo qual o Dasein existe sempre lançado adiante de si mesmo em possibilidades abertas."
    },
    {
      id: "hum-teoria-dasein-e07",
      difficulty: "facil",
      question: "Qual distinção conceitual básica em Martin Heidegger ('Ser e Tempo', 1927) separa a esfera 'ôntica' da esfera 'ontológica'?",
      options: [
        "O ôntico refere-se a fenômenos espirituais abstratos; o ontológico restringe-se a medições biológicas.",
        "O ôntico diz respeito apenas à filosofia antiga; o ontológico refere-se somente à psicologia experimental.",
        "O ôntico designa sintomas graves; o ontológico designa traços saudáveis de personalidade estável.",
        "O ôntico trata dos entes e vivências concretas; o ontológico investiga as estruturas do ser que os possibilitam."
      ],
      correctIndex: 3,
      explanation: "Na diferença ontológica de Heidegger (1927), o plano ôntico abarca os fatos, eventos e experiências singulares de um paciente (ex.: sentir medo de perder o emprego hoje), enquanto o plano ontológico refere-se às estruturas constitutivas do Dasein (ex.: ser-no-mundo, temporalidade, cuidado) que tornam tais vivências possíveis."
    },
    {
      id: "hum-teoria-dasein-e08",
      difficulty: "facil",
      question: "Na Daseinsanalyse de Medard Boss (1963), inspirada na metáfora heideggeriana da 'clareira' (Lichtung), como o existir humano é compreendido?",
      options: [
        "Como uma caixa craniana escura que processa estímulos elétricos desconectados do sentido do mundo.",
        "Como abertura luminosa e acolhedora na qual coisas, pessoas e sentidos podem aparecer e desvelar-se.",
        "Como um momento súbito de euforia intelectual que elimina definitivamente a angústia ontológica.",
        "Como um estado de transparência moral reservado apenas a pessoas livres de conflitos relacionais."
      ],
      correctIndex: 1,
      explanation: "Heidegger e Medard Boss (1963, 2001) substituíram a metáfora naturalista da mente como 'recipiente interno' pela imagem da clareira (Lichtung): existir como Dasein é ser o aberto onde os entes vêm à presença e adquirem significado, de modo que adoecer equivale ao estreitamento dessa abertura."
    },
    {
      id: "hum-teoria-dasein-e09",
      difficulty: "facil",
      question: "Em sua obra fundadora 'Psicopatologia Geral' (1913), qual distinção metodológica de Karl Jaspers marcou decisivamente a tradição fenomenológica em saúde mental?",
      options: [
        "A distinção entre 'explicar' (buscar nexos causais naturais) e 'compreender' (apreender conexões de sentido).",
        "A substituição integral da escuta clínica biográfica por exames anatomopatológicos cerebrais.",
        "A tese de que toda vivência psicótica pode ser explicada integralmente por condicionamentos operantes.",
        "A unificação entre explicação física e compreensão subjetiva sob as mesmas equações matemáticas."
      ],
      correctIndex: 0,
      explanation: "Influenciado por Dilthey e Husserl, Karl Jaspers (1913) estabeleceu na psicopatologia fenomenológica que as ciências naturais explicam causas externas (Erklären), enquanto a clínica humana também precisa compreender (Verstehen) como o sentido de uma vivência emerge internamente na experiência do paciente."
    },
    {
      id: "hum-teoria-dasein-e10",
      difficulty: "facil",
      question: "Como Martin Heidegger ('Ser e Tempo', 1927) e Medard Boss (1963) diferenciam a 'espacialidade existencial' do espaço geométrico euclidiano?",
      options: [
        "A espacialidade existencial mede-se exclusivamente em metros e coordenadas cartográficas objetivas.",
        "A espacialidade existencial aplica-se apenas a pacientes com desorientação neurológica espacial.",
        "A espacialidade existencial define-se pela proximidade de sentido e envolvimento, não pela distância métrica.",
        "A espacialidade existencial comprova que o corpo físico não participa da relação do Dasein com o mundo."
      ],
      correctIndex: 2,
      explanation: "Em Heidegger (1927) e nos Seminários de Zollikon (2001), a proximidade existencial ('des-distanciamento') é dada pelo envolvimento significativo: um amigo ao telefone em outro continente está existencialmente muito mais próximo do que a cadeira em que nos sentamos sem prestar atenção."
    },
    {
      id: "hum-teoria-dasein-e11",
      difficulty: "facil",
      question: "Na fenomenologia (Husserl; Merleau-Ponty; Heidegger nos Seminários de Zollikon), qual oposição conceitual se expressa nos termos alemães 'Körper' e 'Leib'?",
      options: [
        "Körper designa o corpo saudável jovem; Leib designa o corpo envelhecido sujeito à finitude.",
        "Körper designa a mente racional pura; Leib designa o sistema nervoso periférico autônomo.",
        "Körper designa a postura corporal consciente; Leib designa exclusivamente o movimento involuntário.",
        "Körper designa o corpo-objeto mensurável da anatomia; Leib designa o corpo vivido e encarnado no mundo."
      ],
      correctIndex: 3,
      explanation: "A língua alemã permite à fenomenologia distinguir Körper (corpo físico-anatômico visto de fora como objeto entre objetos) de Leib (corpo vivo em primeira pessoa, sede sensível de nossa abertura ao mundo). A clínica fenomenológica escuta o sintoma no Leib, nunca o reduzindo apenas ao Körper."
    },
    {
      id: "hum-teoria-dasein-e12",
      difficulty: "medio",
      question: "Na análise fenomenológica da intencionalidade em Edmund Husserl ('Ideias I', 1913), como se relacionam os polos denominados 'noese' e 'noema'?",
      options: [
        "Noese refere-se a fenômenos físicos externos; noema refere-se apenas a emoções inconscientes reprimidas.",
        "Noese é o ato intencional vivido (perceber, lembrar, temer) e noema é o objeto/sentido tal como aparece nesse ato.",
        "Noese é a suspensão da atitude natural; noema é a classificação diagnóstica resultante da entrevista clínica.",
        "Noese e noema constituem duas substâncias separadas que confirmam o dualismo cartesiano mente-corpo."
      ],
      correctIndex: 1,
      explanation: "Husserl (1913) estruturou a correlação intencional entre noese (o polo do ato subjetivo: amar, duvidar, perceber, recordar) e noema (o polo do correlato visado tal como se dá à consciência: o amado, o duvidado, o percebido). Eles são inseparáveis, demonstrando que consciência e mundo se co-constituem."
    },
    {
      id: "hum-teoria-dasein-e13",
      difficulty: "medio",
      question: "Em 'Ser e Tempo' (1927), Heidegger distingue o modo de ser 'à mão' (Zuhandenheit — lidar prático com instrumentos) do modo 'simplesmente dado' (Vorhandenheit — olhar teórico sobre coisas). Qual alerta clínico decorre dessa distinção?",
      options: [
        "Evitar reduzir o paciente a um ente 'simplesmente dado' (coisa/objeto de inspeção), honrando seu modo próprio de existir.",
        "Tratar o cliente como um utensílio 'à mão' a ser consertado rapidamente para voltar à utilidade produtiva.",
        "Abandonar qualquer reflexão filosófica na clínica, pois toda teoria transforma automaticamente o outro em objeto.",
        "Adotar exclusivamente o olhar de Vorhandenheit para garantir neutralidade científica na entrevista inicial."
      ],
      correctIndex: 0,
      explanation: "Heidegger (1927) mostrou que nem instrumentos (Zuhandenheit) nem coisas neutras (Vorhandenheit) possuem o modo de ser do Dasein. Na Daseinsanalyse (Boss, 1963), objetificar o paciente como 'coisa com defeito' (Vorhandenheit) viola sua ontologia singular de liberdade, cuidado e ser-com."
    },
    {
      id: "hum-teoria-dasein-e14",
      difficulty: "medio",
      question: "Em 'Ser e Tempo' (1927), como Martin Heidegger diferencia a 'fala / discurso' (Rede) autêntica do 'falatório' (Gerede) cotidiano?",
      options: [
        "A fala autêntica exige vocabulário erudito complexo; o falatório refere-se a conversas simples entre amigos.",
        "A fala autêntica é sempre contínua e expansiva; o falatório caracteriza-se por pausas longas e silêncio.",
        "O falatório ocorre apenas em pacientes verborrágicos; a fala autêntica é exclusiva do setting terapêutico.",
        "A fala autêntica articula sentido incluindo escutar e calar; o falatório repete clichês impessoais sem contato real."
      ],
      correctIndex: 3,
      explanation: "Para Heidegger (1927), a fala (Rede) é o existencial que articula a compreensibilidade do ser-no-mundo — e tem no escutar e no silêncio fecundo modos essenciais. Já o falatório (Gerede) circula opiniões repetidas do impessoal ('dizem por aí') que dão ilusão de tudo entender enquanto encobrem o fenômeno vivo."
    },
    {
      id: "hum-teoria-dasein-e15",
      difficulty: "medio",
      question: "Como deve ser interpretado rigorosamente o existencial heideggeriano da 'decadência' ou 'decair' (Verfallen) em 'Ser e Tempo' (1927)?",
      options: [
        "Como condenação moralista do estilo de vida urbano moderno em comparação com a pureza rural antiga.",
        "Como processo de deterioração neurocognitiva progressiva observado nos estágios finais do envelhecimento.",
        "Como movimento estrutural do cotidiano em que o Dasein se absorve nas ocupações e no impessoal, fugindo de si.",
        "Como estado patológico raro restrito a indivíduos que abandonam voluntariamente seus compromissos éticos."
      ],
      correctIndex: 2,
      explanation: "Heidegger advertiu enfaticamente que Verfallen não significa 'queda moral' nem 'pecado' (opção 0): é uma tendência ontológica constitutiva de todo Dasein a dispersar-se na rotina, no falatório e na curiosidade superficial do impessoal ('das Man'), suavizando a angústia diante da própria singularidade."
    },
    {
      id: "hum-teoria-dasein-e16",
      difficulty: "medio",
      question: "Em 'I Dreamt Last Night...' (1977), como Medard Boss conduz a análise daseinsanalítica dos sonhos em contraposição ao modelo freudiano de conteúdo manifesto versus latente?",
      options: [
        "Descartando os sonhos da terapia por considerá-los ruídos fisiológicos noturnos desprovidos de sentido.",
        "Acolhendo o sonho como modo real de existir-no-mundo, sem supor disfarces ocultos atrás de símbolos censurados.",
        "Decodificando cada imagem onírica segundo uma tabela fixa de significados sexuais universais recalcados.",
        "Pedindo ao paciente que evite relatar sonhos de angústia para não reativar a tonalidade afetiva melancólica."
      ],
      correctIndex: 1,
      explanation: "Para Medard Boss (1963, 1977), o sonhar não é um teatro simbólico mascarado por censura intrapsíquica: o sonhador continua sendo Dasein no mundo onírico. Observar como o paciente se relaciona, foge ou se abre aos entes no sonho ilumina diretamente possibilidades e estreitamentos de sua existência em vigília."
    },
    {
      id: "hum-teoria-dasein-e17",
      difficulty: "medio",
      question: "No célebre estudo fenomenológico do caso 'Ellen West' (1944/1958), qual inovação metodológica Ludwig Binswanger introduziu na psiquiatria existencial?",
      options: [
        "Compreendeu o sofrimento e o desfecho a partir do projeto de mundo e do estreitamento existencial vividos por ela.",
        "Reduziu integralmente o quadro alimentar a um déficit hormonal primário independente de sua biografia.",
        "Validou a superioridade exclusiva da classificação nosológica tradicional sobre a escuta do mundo vivido.",
        "Demonstrou que protocolos padronizados de exposição comportamental eliminam rapidamente a angústia existencial."
      ],
      correctIndex: 0,
      explanation: "No estudo de Ellen West, Binswanger (1944/1958) mostrou que rótulos diagnósticos isolados não captavam o drama vivido: ele reconstruiu o projeto de mundo de Ellen — dilacerada entre um 'mundo etéreo' idealizado de leveza e um 'mundo da tumba/pântano' corpóreo vivido como cárcere — fundando um marco da psicopatologia fenomenológica."
    },
    {
      id: "hum-teoria-dasein-e18",
      difficulty: "medio",
      question: "Na psicopatologia fenomenológica de Eugène Minkowski ('Le Temps Vécu', 1933), o que caracteriza a alteração do 'tempo vivido' na melancolia e na depressão grave?",
      options: [
        "A aceleração jubilosa da vivência temporal que faz o sujeito projetar dezenas de planos simultâneos no futuro.",
        "A incapacidade puramente neurológica de ler ponteiros de relógio ou recordar datas históricas escolares.",
        "A vivência equilibrada do presente com fluidez espontânea entre lembranças passadas e projetos abertos.",
        "A retração do élan vital voltado ao futuro, fazendo o passado pesar como culpa fixa e o tempo parecer paralisado."
      ],
      correctIndex: 3,
      explanation: "Eugène Minkowski (1933), influenciado por Bergson e Husserl, diferenciou o tempo mensurável do relógio do 'tempo vivido' (temps vécu): na melancolia severa, o impulso vital (élan) em direção ao porvir estanca, deixando o paciente aprisionado num passado irreparável e num presente sem abertura."
    },
    {
      id: "hum-teoria-dasein-e19",
      difficulty: "medio",
      question: "Em 'Ser e Tempo' (1927), qual é a natureza da 'chamada da consciência' (Ruf des Gewissens) que desperta o Dasein do anonimato do impessoal?",
      options: [
        "É a internalização punitiva das proibições parentais e das normas jurídicas externas da sociedade.",
        "É uma alucinação auditiva verbal que sinaliza perda grave do teste de realidade em quadros agudos.",
        "É o apelo silencioso do próprio Dasein que convoca a si mesmo a assumir sua singularidade e poder-ser.",
        "É a instrução moral explícita formulada pelo psicoterapeuta para orientar as decisões corretas do cliente."
      ],
      correctIndex: 2,
      explanation: "Heidegger (1927) distinguiu a chamada ontológica da consciência tanto da culpa moralista quanto do Superego freudiano: ela chama no modo do silêncio, sem dar regras prontas nem ditar ordens, retirando o Dasein da dispersão no impessoal ('a gente') para reconduzi-lo à responsabilidade pelo próprio existir."
    },
    {
      id: "hum-teoria-dasein-e20",
      difficulty: "medio",
      question: "Em sessão daseinsanalítica, um paciente diz: 'Nunca consigo recusar os pedidos abusivos do meu irmão, sempre acabo cedendo'. Inspirado na célebre postura de Medard Boss (1963), qual intervenção abre o horizonte de liberdade sem moralismo?",
      options: [
        "Explicar imediatamente que sua submissão é causada por um complexo fraterno infantil recalcado.",
        "Perguntar fenomenologicamente 'Por que não?', convidando-o a explorar o que bloqueia sua liberdade diante do irmão.",
        "Ordenar diretamente que ele corte relações com o irmão até a semana seguinte como tarefa obrigatória.",
        "Assegurar-lhe que ceder sempre é a melhor escolha para evitar angústia e preservar o Mitsein familiar."
      ],
      correctIndex: 1,
      explanation: "Medard Boss (1963) sintetizou a atitude libertadora da Daseinsanalyse na pergunta aberta 'Por que não?' ('Warum eigentlich nicht?'): sem impor condutas nem especular causas ocultas, ela devolve ao paciente o contato com a restrição de suas possibilidades e desvela o espaço de liberdade até então invisível."
    },
    {
      id: "hum-teoria-dasein-e21",
      difficulty: "medio",
      question: "Na conferência 'Os Conceitos Fundamentais da Metafísica' (1929/30), qual papel Martin Heidegger atribui ao 'tédio profundo' (tiefe Langeweile) como tonalidade afetiva fundamental?",
      options: [
        "Ele suspende a indiferença cotidiana, esvazia a obviedade dos entes em conjunto e confronta o Dasein com o peso de existir.",
        "Ele se confunde com o aborrecimento passageiro ao esperar um transporte atrasado, resolvendo-se com distrações.",
        "Ele constitui uma falha cognitiva leve causada por falta de estímulos sensoriais no ambiente doméstico.",
        "Ele impede qualquer acesso à autenticidade, devendo ser eliminado rapidamente por hiperatividade ocupacional."
      ],
      correctIndex: 0,
      explanation: "Heidegger (1929/30) distinguiu três formas de tédio, culminando no tédio profundo ('é entediante para alguém'): quando tudo se torna igualmente indiferente e o tempo parece estendido e vazio, o Dasein vê-se subitamente diante do todo de sua existência e do chamado à decisão autêntica."
    },
    {
      id: "hum-teoria-dasein-e22",
      difficulty: "medio",
      question: "Na estrutura do Cuidado (Sorge) em 'Ser e Tempo' (1927), como Heidegger diferencia a 'ocupação' (Besorgen) da 'solicitude / preocupação' (Fürsorge)?",
      options: [
        "Ocupação refere-se ao trabalho remunerado; solicitude refere-se exclusivamente aos momentos de lazer familiar.",
        "Ocupação é uma atitude existencial autêntica; solicitude é sempre uma forma de tutela dominadora.",
        "Ocupação dirige-se aos entes e utensílios manipuláveis; solicitude dirige-se aos outros Dasein no ser-com.",
        "Ocupação ocorre apenas na vida adulta; solicitude manifesta-se somente no vínculo materno primário."
      ],
      correctIndex: 2,
      explanation: "Heidegger (1927) reservou Besorgen (ocupação) para o lidar cotidiano com coisas e utensílios, e Fürsorge (solicitude) para o encontro existencial com outros seres humanos (Mitsein). Na ética clínica, tratar um paciente no modo da ocupação técnica desumaniza o cuidado em manipulação de objeto."
    },
    {
      id: "hum-teoria-dasein-e23",
      difficulty: "dificil",
      question: "Nos Seminários de Zollikon (Heidegger, 2001), qual afirmação radical Martin Heidegger sustentou sobre o limite do 'corpar' (Leiben) em contraste com os limites do corpo anatômico (Körper)?",
      options: [
        "O limite do corpar termina rigorosamente na superfície da pele, isolando o sujeito do espaço circundante.",
        "O limite do corpar estende-se até onde alcança minha abertura intencional ao mundo, para além da epiderme.",
        "O corpar deixa de existir durante estados de concentração intelectual ou escuta terapêutica silenciosa.",
        "O corpar equivale ao campo eletromagnético mensurável ao redor do organismo por aparelhos médicos."
      ],
      correctIndex: 1,
      explanation: "Em Zollikon (Heidegger, 2001), Heidegger mostrou que, enquanto o corpo-objeto (Körper) termina na pele, o corpar (Leiben) — o existir corporalmente — co-constitui nossa abertura espacial: quando olho pela janela ou escuto atentamente alguém na sala, meu existir corporal já está lá, junto ao encontrado."
    },
    {
      id: "hum-teoria-dasein-e24",
      difficulty: "dificil",
      question: "Como Medard Boss (1963, 1979) e a Daseinsanalyse reformulam a compreensão dos chamados 'transtornos psicossomáticos' diante do dualismo tradicional mente-corpo?",
      options: [
        "Afirmando que uma mente imaterial defeituosa envia descargas elétricas causais que lesionam órgãos físicos neutros.",
        "Sustentando que sintomas corporais sem lesão visível são simulações conscientes destinadas a obter cuidado.",
        "Separando rigorosamente doenças 'verdadeiramente somáticas' de conflitos 'puramente psicológicos' sem relação.",
        "Recusando a causalidade mente-sobre-corpo: existir é sempre corporal, e o sintoma é um modo unitário de corpar no mundo."
      ],
      correctIndex: 3,
      explanation: "Na Daseinsanalyse (Boss, 1963, 1979; Heidegger, 2001), o próprio termo 'psicossomático' carrega o risco dualista de juntar duas peças separadas ('psique' + 'soma'). Enrubescer, chorar ou travar o estômago diante de uma situação intolerável não são efeitos de uma mente sobre um corpo, mas o modo corporal-existencial unitário de responder ao mundo."
    },
    {
      id: "hum-teoria-dasein-e25",
      difficulty: "dificil",
      question: "Na psicologia fenomenológica empírica sistematizada por Amedeo Giorgi (1997, 2009) a partir de Edmund Husserl, qual procedimento metodológico caracteriza a análise de relatos vivenciais?",
      options: [
        "Adotar a redução fenomenológica psicológica, ler o todo, delimitar unidades de significado e aplicar variação imaginativa.",
        "Codificar automaticamente palavras-chave por frequência estatística descartando o contexto holístico da narrativa.",
        "Interpretar as entrevistas segundo categorias prévias da teoria pulsional para validar hipóteses dedutivas.",
        "Solicitar que o próprio participante traduza sua experiência em termos filosóficos husserlianos técnicos."
      ],
      correctIndex: 0,
      explanation: "Amedeo Giorgi (1997, 2009) adaptou o método fenomenológico de Husserl à pesquisa psicológica científica: mantendo a redução fenomenológica (epoché) e uma atitude psicológica sensível, o pesquisador lê o relato inteiro, identifica unidades de significado e usa a variação imaginativa (redução eidética) para articular a estrutura invariante do vivido."
    },
    {
      id: "hum-teoria-dasein-e26",
      difficulty: "dificil",
      question: "Nos estudos clássicos de Ludwig Binswanger (1933) sobre a 'fuga de ideias' na mania, como a fenomenologia existencial compreende esse quadro para além de um déficit cognitivo isolado?",
      options: [
        "Como simples hiperatividade motora periférica sem alteração na vivência do espaço, do tempo ou do outro.",
        "Como manifestação de criatividade autorrealizada equivalente às experiências de pico descritas por Maslow.",
        "Como transformação global da espacialidade e temporalidade vividas num mundo volatilizado, saltitante e sem peso.",
        "Como estratégia deliberada de deflexão verbal usada pelo paciente para evitar interpretar sonhos infantis."
      ],
      correctIndex: 2,
      explanation: "Em 'Über Ideenflucht' (1933), Binswanger inaugurou a psicopatologia daseinsanalítica mostrando que, na mania, o Dasein habita um mundo 'volatilizado' e raso: o tempo acelera sem maturação e o salto constante entre estímulos substitui o enraizamento histórico e o encontro profundo com o outro."
    },
    {
      id: "hum-teoria-dasein-e27",
      difficulty: "dificil",
      question: "Na psicopatologia fenomenológica contemporânea, qual é o núcleo da contribuição de Wolfgang Blankenburg ('A Perda da Evidência Natural', 1971) para a compreensão da esquizofrenia?",
      options: [
        "Reduzir a esquizofrenia exclusivamente à hiperfunção dopaminérgica subcortical desvinculada do mundo vivido.",
        "Descrever a perda da obviedade pré-reflexiva do cotidiano compartilhado, tornando tarefas triviais enigmas exaustivos.",
        "Explicar todos os delírios esquizofrênicos como metáforas literais de traumas escolares ocorridos na adolescência.",
        "Sustentar que pacientes esquizofrênicos preservam intacto o senso comum tácito, apresentando apenas retraimento volitivo."
      ],
      correctIndex: 1,
      explanation: "Blankenburg (1971), no clássico caso Anne Rau, mostrou que a vulnerabilidade central de muitas esquizofrenias reside na 'perda da evidência natural' (crise do senso comum basal pré-reflexivo): aquilo que a maioria das pessoas executa sem pensar no mundo da vida (Lebenswelt) exige do paciente um esforço reflexivo contínuo e angustiante."
    },
    {
      id: "hum-teoria-dasein-e28",
      difficulty: "dificil",
      question: "Em 'Ser e Tempo' (1927), o que designa o conceito de 'resolutividade' ou 'decisão antecipadora' (Entschlossenheit) no horizonte da autenticidade do Dasein?",
      options: [
        "A teimosia rígida em manter escolhas antigas ignorando mudanças concretas da situação presente.",
        "A fuga deliberada da angústia por meio da submissão disciplinada a lideranças externas fortes.",
        "A suspensão indefinida de qualquer ação concreta enquanto se contempla abstratamente a finitude.",
        "A abertura silenciosa e disposta à angústia que assume o próprio poder-ser finito na situação concreta."
      ],
      correctIndex: 3,
      explanation: "Em Heidegger (1927), Entschlossenheit (ligado a 'Erschlossenheit', abertura) não é voluntarismo obstinado nem controle rígido: é deixar-se abrir lucidamente na situação presente (Augenblick — o instante), assumindo a própria finitude e facticidade sem ilusões e respondendo com escolha própria."
    },
    {
      id: "hum-teoria-dasein-e29",
      difficulty: "dificil",
      question: "Na Daseinsanalyse de Medard Boss (1963) e nos Seminários de Zollikon, como o fenômeno clínico chamado de 'transferência' na psicanálise é reinterpretado fenomenologicamente?",
      options: [
        "Como a manifestação direta, na relação real com o terapeuta, das mesmas restrições de abertura do ser-com do paciente.",
        "Como prova de que sentimentos vividos na sessão são falsos e pertencem apenas a objetos internos encapsulados.",
        "Como um erro técnico evitável que só aparece quando o clínico abandona a neutralidade abstinente clássica.",
        "Como um deslocamento mecânico de quanta de libido reprimida de uma representação infantil para o médico."
      ],
      correctIndex: 0,
      explanation: "Boss (1963) criticou a ideia de que sentimentos seriam 'objetos' transferidos mecanicamente do passado para uma tela neutra: na Daseinsanalyse, o paciente encontra o terapeuta com o mesmo horizonte estreitado (desconfiança, submissão, temor) que organiza atualmente seu ser-com-os-outros — e a relação autêntica permite alargar esse modo de encontro."
    },
    {
      id: "hum-teoria-dasein-e30",
      difficulty: "dificil",
      question: "Como Medard Boss (1963) e Martin Heidegger (2001) repensam o que a metapsicologia clássica denominou 'inconsciente' e 'recalque' sem recorrer a um compartimento intrapsíquico oculto?",
      options: [
        "Negando que seres humanos possam deixar de perceber aspectos dolorosos ou significativos de sua própria história.",
        "Afirmando que todo conteúdo não percebido corresponde apenas a falhas químicas transitórias da memória recente.",
        "Compreendendo-os como possibilidades de relação mantidas no ocultamento ou vedadas à livre abertura da clareira.",
        "Substituindo o conceito de inconsciente pessoal pelo de inconsciente coletivo composto por arquétipos herdados."
      ],
      correctIndex: 2,
      explanation: "Heidegger (2001) e Boss (1963) jamais negaram que o Dasein se fecha a certas vivências, mas rejeitaram a espacialização naturalista de uma 'caixa subterrânea' contendo representações recalcadas: na ontologia da verdade como desvelamento (aletheia), certas possibilidades permanecem encobertas e indisponíveis até que a relação clínica favoreça seu desvelar."
    },
    {
      id: "hum-teoria-dasein-e31",
      difficulty: "dificil",
      question: "Na fenomenologia do corpo de Maurice Merleau-Ponty ('Fenomenologia da Percepção', 1945), frequentemente articulada à clínica fenomenológica, qual tese supera simultaneamente o empirismo e o intelectualismo?",
      options: [
        "A consciência pura comanda o corpo à distância por meio de representações racionais geométricas prévias.",
        "O 'corpo próprio' é o sujeito encarnado da percepção e o ancoradouro pré-reflexivo de nosso ser-no-mundo.",
        "As sensações corporais constituem átomos isolados que se somam passivamente por associações mecânicas.",
        "A percepção humana só adquire sentido depois que a linguagem formal substitui completamente a experiência corporal."
      ],
      correctIndex: 1,
      explanation: "Merleau-Ponty (1945) superou tanto o empirismo mecanicista (corpo como soma de reflexos) quanto o intelectualismo cartesiano (mente soberana acima do corpo): não 'temos' um corpo como objeto, mas somos corpo próprio — uma intencionalidade motora e sensível que habita e significa o mundo antes mesmo da reflexão abstrata."
    },
    {
      id: "hum-teoria-dasein-e32",
      difficulty: "dificil",
      question: "No pensamento tardio de Martin Heidegger ('Serenidade' / 'Gelassenheit', 1959), qual postura ética e existencial oferece inspiração direta para a escuta clínica contemporânea?",
      options: [
        "O domínio técnico-calculador crescente sobre todas as variáveis subjetivas para garantir controle clínico total.",
        "A indiferença emocional frente à dor humana como forma de preservar a tranquilidade interior do terapeuta.",
        "A recusa absoluta de qualquer avanço científico ou tecnológico em nome do retorno à vida pré-moderna.",
        "A abertura desprendida ('pensamento meditativo') que acolhe o mistério do existir sem reduzir o humano a cálculo."
      ],
      correctIndex: 3,
      explanation: "Em 'Gelassenheit' (1959), Heidegger distinguiu o pensamento calculador (útil à técnica, mas reducionista quando totalizado) do pensamento meditativo — marcado pela serenidade e abertura ao mistério. Na clínica fenomenológico-existencial, essa atitude protege o encontro humano da lógica meramente produtivista e padronizadora."
    }
  ]);

  // =========================================================================
  // 5. LOGOTERAPIA (FRANKL) & PSICOTERAPIA EXISTENCIAL (YALOM) (+20: 7F/7M/6D)
  // =========================================================================
  add("hum-teoria-existencial", [
    {
      id: "hum-teoria-existencial-e01",
      difficulty: "facil",
      question: "Em 'A Vontade de Sentido' (1969), sobre quais três pilares filosófico-antropológicos Viktor Frankl estruturou toda a arquitetura da Logoterapia?",
      options: [
        "Liberdade da vontade, vontade de sentido e sentido incondicional da vida.",
        "Determinismo psíquico, princípio do prazer e pulsão de morte primária.",
        "Tendência atualizante, hierarquia fixa de necessidades e homeostase corporal.",
        "Inconsciente coletivo, arquétipos universais e processo de individuação."
      ],
      correctIndex: 0,
      explanation: "Frankl (1969) fundamentou a Logoterapia em uma tríade antropológica coerente: (1) liberdade da vontade (capacidade de posicionar-se frente aos condicionamentos), (2) vontade de sentido (motivação humana primária) e (3) sentido da vida (potencialmente encontrável em toda circunstância, mesmo adversa)."
    },
    {
      id: "hum-teoria-existencial-e02",
      difficulty: "facil",
      question: "Na escolha do nome 'Logoterapia' por Viktor Frankl (1946, 1969), qual acepção da palavra grega 'logos' define o núcleo dessa escola psicoterapêutica?",
      options: [
        "Lógica formal matemática aplicada à correção de erros dedutivos no pensamento automático.",
        "Sentido e dimensão espiritual (noética) que orientam o cuidado e a cura através do significado.",
        "Discurso persuasivo utilizado pelo clínico para convencer o paciente a mudar seus hábitos.",
        "Palavra cifrada do inconsciente traduzida por associação livre nas sessões analíticas."
      ],
      correctIndex: 1,
      explanation: "Frankl adotou o termo grego 'logos' no duplo significado de 'sentido' e 'espírito' (dimensão noética), definindo a Logoterapia como psicoterapia centrada no sentido: o foco não se limita à lógica fria nem ao discurso persuasivo, mas à descoberta de significados concretos que sustentam a saúde."
    },
    {
      id: "hum-teoria-existencial-e03",
      difficulty: "facil",
      question: "Entre as três vias de descoberta de sentido sistematizadas por Viktor Frankl (1946, 1969), qual exemplo ilustra diretamente a realização dos 'valores de criação'?",
      options: [
        "Contemplar com assombro o silêncio de uma montanha ao entardecer sem produzir nenhum objeto.",
        "Sustentar dignidade e serenidade diante de uma enfermidade degenerativa sem cura médica possível.",
        "Dedicar-se com zelo a ensinar crianças, compor uma obra ou oferecer ao mundo uma ação transformadora.",
        "Acumular bens supérfluos e status social elevado como compensação para o tédio cotidiano."
      ],
      correctIndex: 2,
      explanation: "Para Frankl (1946), os valores de criação (criativos) realizam-se dando algo ao mundo — por meio de um trabalho, uma obra artística, um projeto social ou um gesto concreto de serviço. Contemplar a natureza pertence aos valores vivenciais (opção 0) e encarar doença incurável com dignidade pertence aos valores de atitude (opção 1)."
    },
    {
      id: "hum-teoria-existencial-e04",
      difficulty: "facil",
      question: "Na prática clínica da Logoterapia (Viktor Frankl; Elisabeth Lukas), qual é a finalidade do método conhecido como 'diálogo socrático'?",
      options: [
        "Provar por argumentos lógicos que as emoções dolorosas do paciente carecem de fundamento factual.",
        "Conduzir o paciente a memorizar citações filosóficas clássicas para substituir pensamentos tristes.",
        "Prescrever diretivamente quais valores morais e religiosos o paciente deve adotar em sua rotina.",
        "Formular perguntas maiêuticas abertas que ajudem o cliente a descobrir recursos noéticos e sentidos próprios."
      ],
      correctIndex: 3,
      explanation: "Inspirado na maiêutica de Sócrates, o diálogo socrático na Logoterapia (Frankl; Lukas) não disputa nem doutrina o paciente: por meio de perguntas cuidadosamente abertas, ajuda a pessoa a 'dar à luz' a sabedoria, a responsabilidade e os valores autênticos já presentes em sua consciência intuitiva."
    },
    {
      id: "hum-teoria-existencial-e05",
      difficulty: "facil",
      question: "Em 'Os Desafios da Terapia' ('The Gift of Therapy', 2002) e em sua obra sobre terapia de grupo, qual uso clínico Irvin Yalom propõe para o 'aqui-e-agora' da sessão?",
      options: [
        "Explorar ao vivo o microcosmo da relação terapêutica e refletir juntos sobre o que acontece entre ambos.",
        "Proibir qualquer conversa sobre a história familiar ou infância por considerá-la sem importância clínica.",
        "Aplicar exercícios corporais teatrais intensivos sem discutir como o cliente percebe o vínculo com o clínico.",
        "Manter distanciamento silencioso completo para impedir que afetos interpessoais surjam na sala."
      ],
      correctIndex: 0,
      explanation: "Yalom (2002, 2005) define o trabalho no aqui-e-agora em duas etapas complementares: primeiro, experienciar o que acontece ao vivo na relação terapêutica (microcosmo social do paciente); segundo, iluminar e processar reflexivamente esse encontro, transformando a própria relação em veículo de aprendizagem."
    },
    {
      id: "hum-teoria-existencial-e06",
      difficulty: "facil",
      question: "Em 'Existential Psychotherapy' (1980), ao analisar o dilema do isolamento existencial, por que Irvin Yalom considera a 'fusão' (merging) uma defesa que fracassa a longo prazo?",
      options: [
        "Porque o isolamento existencial só desaparece quando duas pessoas eliminam completamente suas diferenças.",
        "Porque dissolver o próprio eu no outro sacrifica a singularidade e impede o encontro real entre dois seres inteiros.",
        "Porque vínculos afetivos profundos são incompatíveis com a consciência lúcida da solidão ontológica.",
        "Porque a fusão relacional fortalece excessivamente a autonomia individual e gera distanciamento emocional."
      ],
      correctIndex: 1,
      explanation: "Yalom (1980) descreveu a fusão defensiva como tentativa de escapar da angústia do isolamento existencial abolindo as fronteiras do eu em uma simbiose possessiva. Ao contrário do amor maduro — que exige permanecer inteiro diante de um outro também inteiro —, a fusão sufoca a alteridade e mantém a solidão intacta."
    },
    {
      id: "hum-teoria-existencial-e07",
      difficulty: "facil",
      question: "Em oposição às teorias motivacionais baseadas exclusivamente na redução de tensão (homeostase), o que Viktor Frankl (1946, 1969) denomina 'noodinâmica'?",
      options: [
        "O desgaste emocional patológico provocado por excesso de responsabilidades éticas no cotidiano.",
        "A busca biológica por repouso absoluto e ausência completa de desafios ou metas na vida adulta.",
        "A tensão existencial saudável e fecunda entre o que já somos e o sentido que ainda nos convoca a realizar.",
        "O conflito inconsciente entre desejos instintivos reprimidos e exigências punitivas da cultura."
      ],
      correctIndex: 2,
      explanation: "Frankl (1946, 1969) criticou a ideia de que saúde mental equivalha à ausência de tensão (homeostase): o ser humano precisa de 'noodinâmica', isto é, um campo polarizado de tensão criativa entre quem é agora e um sentido digno que o chama para frente — sua perda gera apatia e vazio existencial."
    },
    {
      id: "hum-teoria-existencial-e08",
      difficulty: "medio",
      question: "Um bancário tem pavor de que suas mãos tremam ao assinar cheques diante de clientes; quanto mais tenta firmar os dedos, mais forte é o tremor. O logoterapeuta propõe que ele tente, com humor, 'fazer o tremor mais espetacular da agência'. Qual condição é essencial para essa técnica de Frankl (1969)?",
      options: [
        "Aplicá-la com ironia punitiva severa para envergonhar o paciente até extinguir o sintoma motor.",
        "Empregá-la indiscriminadamente inclusive em casos de depressão melancólica grave com ideação suicida.",
        "Garantir que o paciente suprima todo senso de humor para levar a prescrição de forma literal e rígida.",
        "Mobilizar o autodistanciamento bem-humorado para dissolver a ansiedade antecipatória que alimenta o sintoma."
      ],
      correctIndex: 3,
      explanation: "Na intenção paradoxal (Frankl, 1969), o humor é indispensável porque ativa a capacidade noética de autodistanciamento, esvaziando a ansiedade antecipatória ('medo do medo'). Ela é indicada para fobias e obsessões mantidas por medo antecipatório, sendo contraindicada em depressão severa com risco suicida ou psicose aguda."
    },
    {
      id: "hum-teoria-existencial-e09",
      difficulty: "medio",
      question: "Um pianista entra em bloqueio severo no palco porque monitora compulsivamente cada movimento dos dedos tentando forçar uma execução perfeita (hiperreflexão e hiperintenção). Qual intervenção logoterapêutica (Frankl, 1969) ataca diretamente esse mecanismo?",
      options: [
        "Derreflexão, deslocando o foco atencional de si e da técnica rígida para a beleza da música e o público.",
        "Intenção paradoxal punitiva, exigindo que o músico abandone o palco até recuperar confiança total.",
        "Análise regressiva prolongada das memórias infantis relacionadas aos primeiros professores de música.",
        "Treino de automonitoramento ainda mais minucioso de cada articulação das mãos durante o concerto."
      ],
      correctIndex: 0,
      explanation: "Frankl (1969) demonstrou que hiperintenção (forçar o que só ocorre espontaneamente, como sono, prazer sexual ou fluidez artística) e hiperreflexão (auto-observação excessiva) bloqueiam o desempenho. A derreflexão apoia-se na autotranscendência para retirar a atenção do ego e entregá-la ao sentido da obra ou do encontro."
    },
    {
      id: "hum-teoria-existencial-e10",
      difficulty: "medio",
      question: "Na antropologia tridimensional de Viktor Frankl (1969), o que caracteriza o chamado 'antagonismo psiconoético' (ou poder de desafio do espírito humano)?",
      options: [
        "A negação da existência de doenças biológicas ou sofrimentos psíquicos graves por meio da força de vontade.",
        "A capacidade humana de posicionar-se livremente frente aos condicionamentos somáticos e psíquicos adversos.",
        "A guerra permanente entre razão lógica e emoções afetivas até a supressão total da sensibilidade corporal.",
        "A tese de que transtornos psiquiátricos graves dispensam medicação quando há descoberta de propósito."
      ],
      correctIndex: 1,
      explanation: "O antagonismo psiconoético (Frankl, 1969) não nega a realidade biológica nem o tratamento médico, mas afirma que o espírito (dimensão noética) não se submete mecanicamente ao corpo e à psique: enquanto paralelismo psicofísico descreve condicionamentos, o antagonismo psiconoético permite dizer 'apesar disso, escolho minha atitude'."
    },
    {
      id: "hum-teoria-existencial-e11",
      difficulty: "medio",
      question: "Sistematizada por Elisabeth Lukas a partir da Logoterapia de Viktor Frankl, em que consiste a intervenção clínica denominada 'modulação de atitudes' (attitude modification)?",
      options: [
        "Substituir o diálogo terapêutico por protocolos comportamentais de dessensibilização sistemática em consultório.",
        "Treinar expressões faciais otimistas diante do espelho para neutralizar a tristeza durante crises difíceis.",
        "Ajudar o cliente a rever posturas rígidas e fatalistas diante de limites imutáveis, ampliando sua liberdade interior.",
        "Aplicar hipnose regressiva para modificar lembranças traumáticas que originam crenças pessimistas."
      ],
      correctIndex: 2,
      explanation: "Elisabeth Lukas, discípula direta de Frankl, estruturou a modulação de atitudes como terceiro grande recurso técnico da Logoterapia (ao lado da intenção paradoxal e da derreflexão): quando uma condição externa não pode ser alterada, o diálogo socrático favorece transformar posturas derrotistas em atitudes dignas e construtivas."
    },
    {
      id: "hum-teoria-existencial-e12",
      difficulty: "medio",
      question: "Em sessão com Irvin Yalom ('Existential Psychotherapy', 1980), uma cliente relata repetidamente ser traída e explorada em todos os vínculos, dizendo: 'Sou apenas uma vítima sem sorte'. Como a clínica existencial trabalha a assunção de responsabilidade nesse impasse?",
      options: [
        "Culpando-a moralmente pelos erros dos parceiros para provocá-la a reagir com indignação imediata.",
        "Confirmando integralmente que ela não tem nenhuma participação nas escolhas relacionais repetidas.",
        "Ignorando o padrão atual para concentrar o tratamento exclusivamente em interpretações edípicas infantis.",
        "Ajudando-a, com empatia e sem moralismo, a reconhecer sua própria participação e margem de autoria nas escolhas."
      ],
      correctIndex: 3,
      explanation: "Yalom (1980) enfatiza que assumir responsabilidade ('autoria') é pré-condição para a mudança: enquanto o cliente atribui toda sua dor a forças externas imutáveis, permanece impotente. Sem culpar a vítima por abusos alheios, o terapeuta existencial ilumina como o paciente contribui para manter certos padrões, devolvendo-lhe poder de escolha."
    },
    {
      id: "hum-teoria-existencial-e13",
      difficulty: "medio",
      question: "Na clássica obra 'Psicoterapia de Grupo: Teoria e Prática' (2005), de Irvin Yalom, qual fator terapêutico corresponde ao profundo alívio vivido pelo paciente ao descobrir que seus temores e dores secretos também são compartilhados por outros?",
      options: [
        "Universalidade, que dissolve a sensação solitária de ser singularmente defeituoso ou isolado no sofrimento.",
        "Fusão confluente, que apaga as fronteiras entre os participantes eliminando qualquer desacordo grupal.",
        "Catarse isolada, suficiente por si só para produzir transformação duradoura sem reflexão cognitiva.",
        "Altruísmo passivo, que consiste em silenciar as próprias necessidades para cuidar apenas dos colegas."
      ],
      correctIndex: 0,
      explanation: "Entre os 11 fatores terapêuticos sistematizados por Yalom (2005), a universalidade ('estamos no mesmo barco') oferece imenso alívio ao romper o segredo e a vergonha do isolamento. Yalom ressalta ainda que a catarse isolada (opção 2) raramente basta sem integração reflexiva e aprendizagem interpessoal."
    },
    {
      id: "hum-teoria-existencial-e14",
      difficulty: "medio",
      question: "Ao comparar Viktor Frankl (1969) e Irvin Yalom (1980) acerca do estatuto filosófico do sentido da vida, qual diferença teórica sutil distingue os dois autores?",
      options: [
        "Frankl sustenta que a vida não tem sentido algum; Yalom defende que há um sentido cósmico único pré-definido.",
        "Frankl afirma que o sentido é descoberto em cada situação concreta; Yalom vê o sentido como criação ativa humana.",
        "Frankl rejeita a importância dos vínculos no sentido; Yalom descarta o papel da criatividade e do altruísmo.",
        "Ambos concluem que a busca de sentido é sempre um mecanismo defensivo neurótico contra o medo da morte."
      ],
      correctIndex: 1,
      explanation: "Enquanto Viktor Frankl (1969) insiste que o sentido não é inventado arbitrariamente, mas descoberto como exigência concreta de cada situação irrepetível, Irvin Yalom (1980) parte de uma ontologia secular em que o universo não fornece sentido pronto — cabendo ao ser humano criá-lo engajando-se em vínculos, projetos e autotranscendência."
    },
    {
      id: "hum-teoria-existencial-e15",
      difficulty: "dificil",
      question: "Para combater o reducionismo sem cair no dualismo, Viktor Frankl (1969) formulou a 'Ontologia Dimensional' ilustrada pela metáfora geométrica do cilindro projetado como círculo e retângulo. O que estabelecem suas duas leis?",
      options: [
        "Que corpo e psique são substâncias separadas e que a dimensão noética opera desconectada do cérebro humano.",
        "Que todo fenômeno espiritual pode ser traduzido sem perdas para equações neuroquímicas e comportamentais.",
        "Que projeções em dimensões inferiores geram aparentes contradições e apagam diferenças da totalidade humana.",
        "Que a psicologia clínica deve limitar-se à dimensão somática por ser a única livre de contradições empíricas."
      ],
      correctIndex: 2,
      explanation: "As duas leis da Ontologia Dimensional (Frankl, 1969) mostram que: (1) um mesmo fenômeno tridimensional (o humano) projetado em planos inferiores distintos (biológico e psíquico) parece contraditório, embora seja uno; (2) fenômenos distintos (ex.: um cilindro, um cone e uma esfera) projetados num plano inferior parecem idênticos (todos viram círculos), denunciando o reducionismo."
    },
    {
      id: "hum-teoria-existencial-e16",
      difficulty: "dificil",
      question: "Em 'A Presença Ignorada de Deus' (1948/1975) e 'A Vontade de Sentido' (1969), por que Viktor Frankl define a consciência moral intuitiva (Gewissen) como o 'órgão do sentido'?",
      options: [
        "Porque ela equivale ao Superego freudiano que reproduz mecanicamente proibições tradicionais da sociedade.",
        "Porque garante infalibilidade moral absoluta a qualquer decisão intuitiva tomada sem reflexão ética.",
        "Porque substitui o diálogo terapêutico pela adesão obrigatória a normas religiosas confessionais.",
        "Porque capta intuitivamente a exigência única e irrepetível de cada situação, ainda que permaneça humana e falível."
      ],
      correctIndex: 3,
      explanation: "Frankl (1969, 1975) distinguiu a consciência intuitiva (Gewissen) dos valores universais cristalizados e do Superego: como cada momento da vida é singular, a consciência opera como capacidade pré-reflexiva de farejar o sentido único daquela hora — sempre acompanhada de humildade, pois a consciência humana pode errar (o que exige tolerância e revisão crítica)."
    },
    {
      id: "hum-teoria-existencial-e17",
      difficulty: "dificil",
      question: "Ao examinar os bloqueios da vontade em 'Existential Psychotherapy' (1980), como Irvin Yalom articula os dois momentos fundamentais da ação autêntica: 'desejar' (wishing) e 'decidir' (deciding)?",
      options: [
        "Muitos bloqueios nascem de não saber o que se sente/deseja ou de recusar o luto das renúncias exigidas pela decisão.",
        "Desejar é irrelevante para a clínica existencial, pois decisões maduras devem basear-se apenas em deveres abstratos.",
        "Decidir autenticamente significa manter todas as opções abertas indefinidamente para evitar qualquer perda ou culpa.",
        "Apenas pacientes que já superaram totalmente o medo da morte conseguem identificar desejos autênticos na sessão."
      ],
      correctIndex: 0,
      explanation: "Yalom (1980), em diálogo com Rollo May e Leslie Farber, mostrou que o sujeito frequentemente se paralisa em dois pontos: ou está anestesiado em relação ao próprio desejar ('não sei o que quero'), ou recusa decidir porque 'decidere' significa literalmente 'cortar fora' — escolher um caminho exige tolerar a perda definitiva das alternativas não escolhidas."
    },
    {
      id: "hum-teoria-existencial-e18",
      difficulty: "dificil",
      question: "Em 'Os Desafios da Terapia' (2002), qual distinção ética e técnica Irvin Yalom propõe ao discutir a 'autorrevelação do terapeuta' (therapist self-disclosure)?",
      options: [
        "Recomenda que o terapeuta compartilhe livremente todas as suas crises íntimas pessoais para aliviar o próprio estresse.",
        "Distingue transparência sobre o processo, sentimentos no aqui-e-agora e vida pessoal, usando-a apenas a serviço do paciente.",
        "Proíbe rigorosamente qualquer transparência emocional do clínico, defendendo a metáfora da tela em branco neutra.",
        "Restringe a autorrevelação apenas à última sessão da psicoterapia como rito simbólico de encerramento do vínculo."
      ],
      correctIndex: 1,
      explanation: "Yalom (2002) diferencia três domínios de autorrevelação: (1) transparência sobre o mecanismo da terapia (sempre desejável), (2) sentimentos do terapeuta no aqui-e-agora (frequentemente muito fecunda quando criteriosa) e (3) detalhes da vida pessoal do terapeuta (que exige extrema cautela e só se justifica se beneficiar claramente o paciente)."
    },
    {
      id: "hum-teoria-existencial-e19",
      difficulty: "dificil",
      question: "Na crítica epistemológica de Viktor Frankl ('A Vontade de Sentido', 1969), o que ele denomina 'reducionismo' ou 'nada-mais-que-ismo' (nothing-but-ness) na psicologia?",
      options: [
        "O esforço legítimo da ciência biológica de investigar bases cerebrais envolvidas nos transtornos do humor.",
        "A simplificação didática das técnicas logoterapêuticas para facilitar seu ensino em cursos de graduação.",
        "A postura pseudocientífica que reduz amor, valores e sentido a 'nada mais que' instintos, reflexos ou química.",
        "A prática clínica de reduzir o número de sessões semanais assim que o cliente recupera autonomia existencial."
      ],
      correctIndex: 2,
      explanation: "Frankl (1969) denunciou o 'nothing-but-ness' como a máscara moderna do niilismo: quando teorias psicológicas afirmam que a consciência ética, a arte e o amor não passam de mecanismos cegos de defesa ou condicionamento, degradam a humanidade e reforçam iatrogenicamente o vazio existencial que deveriam ajudar a curar."
    },
    {
      id: "hum-teoria-existencial-e20",
      difficulty: "dificil",
      question: "Retomando Karl Jaspers em 'Existential Psychotherapy' (1980) e 'Staring at the Sun' (2008), qual função clínica Irvin Yalom atribui às chamadas 'situações-limite' (boundary situations)?",
      options: [
        "São regras contratuais de horário e honorários estabelecidas pelo terapeuta para proteger o enquadre clínico.",
        "São crises agudas que inevitavelmente destroem a capacidade de engajamento afetivo e levam ao cinismo.",
        "São estados patológicos raros nos quais o paciente perde permanentemente a consciência de sua mortalidade.",
        "São experiências urgentes — como perda grave ou doença — que rompem o esquecimento cotidiano e despertam consciência ontológica."
      ],
      correctIndex: 3,
      explanation: "Inspirado em Jaspers e Heidegger, Yalom (1980, 2008) destaca que uma situação-limite (como sobreviver a um diagnóstico grave, perder alguém próximo ou atravessar um marco etário) arranca o sujeito do 'modo cotidiano de esquecimento do ser' e o transfere ao 'modo ontológico', abrindo oportunidades profundas de transformação existencial."
    }
  ]);

  // =========================================================================
  // 6. VAZIO EXISTENCIAL & PROPÓSITO (+20: 7F / 7M / 6D)
  // =========================================================================
  add("hum-problema-sentido", [
    {
      id: "hum-problema-sentido-e01",
      difficulty: "facil",
      question: "Na clínica da Logoterapia de Viktor Frankl (1946, 1969), o que distingue especificamente a chamada 'neurose noogênica' das neuroses psicodinâmicas clássicas?",
      options: [
        "Sua origem exclusiva em desequilíbrios neuroquímicos hereditários sem relação com a biografia ou valores.",
        "Sua gênese em conflitos éticos, crises de valores e frustração existencial da vontade de sentido.",
        "Sua ocorrência restrita a pessoas com idade avançada após o encerramento completo da vida laboral.",
        "Sua resposta imediata e exclusiva a técnicas de condicionamento operante sem exploração de propósito."
      ],
      correctIndex: 1,
      explanation: "Frankl (1946, 1969) cunhou o termo 'neurose noogênica' (do grego 'nous', espírito/mente noética) para quadros clínicos nascidos de conflitos de consciência, choques de valores ou vazio existencial — e não de conflitos pulsionais infantis —, exigindo uma abordagem que acolha explicitamente a busca de sentido."
    },
    {
      id: "hum-problema-sentido-e02",
      difficulty: "facil",
      question: "Em 'Em Busca de Sentido' (1946), quais três dimensões inevitáveis da condição humana Viktor Frankl reuniu sob a expressão 'Tríade Trágica'?",
      options: [
        "Pobreza material, desemprego prolongado e ausência de reconhecimento acadêmico formal.",
        "Conformismo coletivo, totalitarismo político e consumo desenfreado nas grandes metrópoles.",
        "Dor (sofrimento inevitável), culpa (falibilidade humana) e morte (transitoriedade/finitude).",
        "Isolamento interpessoal, baixa autoestima contingente e introjeção de normas familiares."
      ],
      correctIndex: 2,
      explanation: "A Tríade Trágica em Frankl (1946) é formada por dor, culpa e morte — aspectos inescapáveis da existência humana. Frente a ela, a Logoterapia propõe o otimismo trágico: transformar sofrimento inevitável em realização humana, culpa em impulso de mudança ética e transitoriedade em responsabilidade ativa."
    },
    {
      id: "hum-problema-sentido-e03",
      difficulty: "facil",
      question: "Em 'The Unheard Cry for Meaning' (1978), quais três fenômenos clínico-sociais Viktor Frankl agrupou como a 'Tríade Neurótica de Massa' associada à expansão do vazio existencial?",
      options: [
        "Insônia crônica, fobia social de falar em público e rituais obsessivos de verificação doméstica.",
        "Luto antecipatório, ansiedade de separação infantil e perfeccionismo estético na adolescência.",
        "Altruísmo comunitário, dedicação vocacional excessiva e contemplação filosófica solitária.",
        "Depressão (com risco suicida), agressividade/violência e adicções (dependências químicas ou comportamentais)."
      ],
      correctIndex: 3,
      explanation: "Frankl (1978) observou que o vazio existencial contemporâneo frequentemente se manifesta em escala coletiva na tríade depressão, agressividade e adicção — confirmada por estudos empíricos que mostram forte associação entre falta de sentido percebido, desesperança e uso abusivo de substâncias como anestesia do tédio."
    },
    {
      id: "hum-problema-sentido-e04",
      difficulty: "facil",
      question: "Após dez anos de esforço intenso para conquistar uma promoção de diretoria e estabilidade patrimonial, Camila atinge a meta e mergulha em estranho desânimo e sensação de futilidade. À luz da Logoterapia, esse 'sucesso vazio' ilustra que:",
      options: [
        "Conquistas de status ou renda são meios, não fins últimos; sem valores autênticos, o vazio permanece.",
        "Metas profissionais de longo prazo são intrinsecamente nocivas à saúde emocional de adultos jovens.",
        "A satisfação das necessidades materiais elimina definitivamente a capacidade humana de sentir propósito.",
        "Camila deveria estipular imediatamente uma meta financeira ainda mais alta para resolver o tédio."
      ],
      correctIndex: 0,
      explanation: "Frankl (1969, 1978) destacou o paradoxo da 'crise do sucesso': quando alguém confunde o meio (dinheiro, prestígio, cargo) com o fim existencial, atingir o alvo revela o vazio de propósito que a corrida frenética antes camuflava — convidando a reconectar-se com valores criativos, vivenciais e autotranscendentes."
    },
    {
      id: "hum-problema-sentido-e05",
      difficulty: "facil",
      question: "Nas pesquisas empíricas de Michael Steger e colaboradores (2006) com o Questionário de Sentido na Vida (MLQ), qual diferença clínica consistente aparece entre 'presença de sentido' e 'busca de sentido'?",
      options: [
        "Ambas associam-se invariavelmente a níveis elevados de angústia e desesperança psicológica.",
        "Presença de sentido correlaciona-se com bem-estar e resiliência; busca intensa sem presença eleva o sofrimento.",
        "Apenas a busca incessante sem presença produz saúde mental, pois evita a estagnação do propósito.",
        "Não existe nenhuma correlação empírica mensurável entre sentido percebido e indicadores de saúde mental."
      ],
      correctIndex: 1,
      explanation: "Steger et al. (2006) confirmaram empiricamente a intuição clínica de Frankl e Yalom: a presença percebida de sentido é robusto fator protetor ligado a maior satisfação vital e menor depressão, ao passo que uma busca ansiosa e frustrada sem presença costuma sinalizar crise de sentido que exige acolhimento e engajamento concreto."
    },
    {
      id: "hum-problema-sentido-e06",
      difficulty: "facil",
      question: "Por que o conceito de 'otimismo trágico' formulado por Viktor Frankl (1946) opõe-se diretamente ao chamado 'positivismo tóxico' difundido na cultura de autoajuda?",
      options: [
        "Porque o otimismo trágico afirma que todo sofrimento humano é ilusório e pode ser apagado por pensamentos alegres.",
        "Porque o otimismo trágico desencoraja qualquer esperança diante de perdas reais para manter realismo sombrio.",
        "Porque o otimismo trágico encara plenamente a gravidade da dor e da morte, buscando dignidade sem negar a tragédia.",
        "Porque o otimismo trágico defende que emoções como tristeza e raiva devem ser suprimidas imediatamente."
      ],
      correctIndex: 2,
      explanation: "Enquanto o positivismo tóxico invalida a dor exigindo sorrisos artificiais ('tudo acontece por um bem'), o otimismo trágico de Frankl (1946) reconhece a realidade brutal da tríade trágica (dor, culpa, morte) e confia na capacidade humana de responder a ela com coragem, responsabilidade e sentido — jamais impondo negação emocional."
    },
    {
      id: "hum-problema-sentido-e07",
      difficulty: "facil",
      question: "No acompanhamento clínico de alguém paralisado por uma crise de sentido que afirma 'não tenho nenhuma grande missão épica para salvar o mundo', qual orientação favorece a reconexão com valores?",
      options: [
        "Confirmar que apenas biografias heroicas e mundialmente famosas possuem propósito autêntico.",
        "Exigir que o paciente defina em uma semana uma missão definitiva imutável para os próximos trinta anos.",
        "Sugerir que abandone qualquer reflexão sobre valores e concentre-se apenas em distrações prazerosas.",
        "Acolher a angústia e explorar o 'sentido do momento' em gestos concretos de cuidado, criação e presença."
      ],
      correctIndex: 3,
      explanation: "Frankl (1946, 1969) diferenciou o sentido último abstrato do 'sentido no momento': o propósito se constrói no encontro concreto com pessoas, tarefas e valores cotidianos. A fantasia grandiosa de que só missões épicas valem costuma funcionar como barreira perfeccionista que aprofunda o vazio existencial."
    },
    {
      id: "hum-problema-sentido-e08",
      difficulty: "medio",
      question: "Um paciente relata apatia, perda de prazer, insônia severa, lentificação psicomotora e afirma 'minha vida perdeu qualquer propósito'. À luz da clínica logoterapêutica (Frankl, 1969; Lukas), qual postura diagnóstica e ética é rigorosa?",
      options: [
        "Avaliar dimensões somática, psíquica e noética, articulando cuidado médico/psiquiátrico quando há depressão clínica e escuta de sentido.",
        "Descartar categoricamente qualquer avaliação psiquiátrica, tratando toda depressão severa apenas como crise filosófica.",
        "Reduzir o quadro exclusivamente a desequilíbrio neuroquímico e proibir conversas sobre valores e propósito em sessão.",
        "Prescrever intenção paradoxal cômica imediatamente sobre o desânimo para romper a anedonia na primeira entrevista."
      ],
      correctIndex: 0,
      explanation: "Frankl — ele próprio médico psiquiatra e neurologista — sempre defendeu a integridade da visão tridimensional: uma depressão endógena/clínica grave requer avaliação médica e farmacológica quando indicada, em paralelo à escuta logoterapêutica que protege a dignidade da pessoa e reabre valores assim que o sofrimento agudo cede."
    },
    {
      id: "hum-problema-sentido-e09",
      difficulty: "medio",
      question: "Lucas mantém podcasts, notificações e tarefas contínuas durante toda a semana; quando fica uma hora sem celular num domingo silencioso, sente súbito aperto no peito e sensação sufocante de tédio. Como a clínica do vazio existencial lê esse padrão?",
      options: [
        "Como alergia neurológica ao silêncio solucionável mantendo estímulos digitais ininterruptos.",
        "Como versão contemporânea da neurose dominical, em que a hiperestimulação mascara o vazio existencial.",
        "Como demonstração de alta autotranscendência prejudicada pela ociosidade improdutiva dos domingos.",
        "Como sinal inequívoco de transtorno fóbico específico a ambientes domésticos silenciosos."
      ],
      correctIndex: 1,
      explanation: "A neurose dominical descrita por Frankl (1946, 1978) ganha novas roupagens na era digital: a rolagem infinita e a hiperatividade ocupacional operam como ruído de fundo que evita o encontro consigo mesmo. Quando o ruído cessa, o vazio de sentido irrompe, convidando à escuta real de valores em vez de nova fuga."
    },
    {
      id: "hum-problema-sentido-e10",
      difficulty: "medio",
      question: "Em 'The Unheard Cry for Meaning' (1978), o que Viktor Frankl denominou 'vazio existencial mascarado' na clínica com adultos contemporâneos?",
      options: [
        "A situação em que o sujeito possui propósito claro, mas finge desânimo para obter acolhimento familiar.",
        "A perda transitória de motivação profissional durante períodos breves de recuperação de doenças físicas.",
        "O encobrimento da frustração existencial sob buscas compulsivas por poder, consumo, prazer ou hipertrabalho.",
        "A recusa consciente de discutir questões espirituais durante entrevistas de avaliação psicológica inicial."
      ],
      correctIndex: 2,
      explanation: "Para Frankl (1978), o vazio existencial nem sempre aparece sob a forma explícita de tédio: frequentemente veste máscaras compensatórias — vontade de poder inflada, consumismo, hipersexualização dessubjetivada ou fanatismo pelo trabalho — que oferecem excitação fugaz sem saciar a vontade de sentido."
    },
    {
      id: "hum-problema-sentido-e11",
      difficulty: "medio",
      question: "Por que Viktor Frankl (1969) insiste na distinção rigorosa entre 'frustração existencial' e 'neurose noogênica' na avaliação clínica?",
      options: [
        "Porque a frustração existencial ocorre apenas em adolescentes e desaparece espontaneamente após os vinte anos.",
        "Porque a neurose noogênica é sempre hereditária, enquanto a frustração existencial resulta de traumas infantis.",
        "Porque não há diferença clínica relevante entre ambas, sendo usadas apenas como sinônimos estilísticos.",
        "Porque questionar o sentido da vida não é doença em si, tornando-se neurose apenas quando gera quadro clínico."
      ],
      correctIndex: 3,
      explanation: "Frankl (1969) alertou contra a patologização da busca humana: duvidar do sentido da vida ou angustiar-se diante de valores em crise (frustração existencial) é sinal de humanidade e lucidez, não patologia. Fala-se em neurose noogênica somente quando essa frustração precipita sofrimento neurótico sintomático específico."
    },
    {
      id: "hum-problema-sentido-e12",
      difficulty: "medio",
      question: "Uma estudante do último ano de Engenharia obtém excelentes notas, mas relata em terapia: 'Sinto um oco enorme; não me reconheço no impacto do que vou fazer'. Qual condução clínica alinha-se à reconexão com valores na Logoterapia?",
      options: [
        "Usar diálogo socrático para investigar quais valores criativos e vivenciais a mobilizam, ampliando possibilidades concretas.",
        "Orientá-la diretamente a abandonar a faculdade imediatamente antes de qualquer exploração de alternativas.",
        "Convencê-la racionalmente a ignorar o vazio porque seu rendimento acadêmico garante bom retorno salarial.",
        "Atribuir seu incômodo exclusivamente à preguiça ou medo de entrar no mercado de trabalho adulto."
      ],
      correctIndex: 0,
      explanation: "Na crise de propósito vocacional, o clínico não decide pelo cliente nem desqualifica sua inquietação noética. Mediante diálogo socrático (Frankl; Lukas), explora-se se os valores genuínos da estudante podem ser realizados redirecionando a própria formação (ex.: engenharia social/ambiental) ou escolhendo novo projeto autêntico."
    },
    {
      id: "hum-problema-sentido-e13",
      difficulty: "medio",
      question: "Dentro do 'otimismo trágico' diante da Tríade Trágica (Frankl, 1946), como a experiência da 'culpa' frente a um erro real cometido contra outra pessoa pode ser transformada em sentido?",
      options: [
        "Negando completamente a própria responsabilidade pelo erro para restaurar imediatamente o conforto emocional.",
        "Reconhecendo a falha com lucidez e convertendo o remorso em mudança pessoal concreta e reparação ética.",
        "Entregando-se à autopunição eterna e paralisante como prova definitiva de sensibilidade moral.",
        "Atribuindo o erro exclusivamente ao determinismo biológico e social para eliminar o peso da escolha."
      ],
      correctIndex: 1,
      explanation: "Frankl (1946) sustentou que retirar do ser humano o direito à culpa genuína — desculpando tudo como determinismo cego — rouba-lhe também a dignidade e a liberdade. No otimismo trágico, a culpa real não serve para paralisar em auto-ódio, mas como apelo ético a tornar-se melhor e reparar danos possíveis."
    },
    {
      id: "hum-problema-sentido-e14",
      difficulty: "medio",
      question: "Em síntese empírica contemporânea em diálogo direto com Frankl e Yalom, Frank Martela e Michael Steger (2016) definiram três facetas nucleares do construto de 'sentido na vida'. Quais são elas?",
      options: [
        "Prazer imediato, ausência de estresse cotidiano e reconhecimento social amplo em redes coletivas.",
        "Autossuficiência radical, controle emocional rígido e neutralidade frente a conflitos morais.",
        "Coerência (compreensibilidade), propósito (direção em metas valorizadas) e significância (valor sentido de existir).",
        "Produtividade econômica, conformidade normativa e supressão voluntária de emoções tristes."
      ],
      correctIndex: 2,
      explanation: "Martela e Steger (2016) consolidaram a pesquisa contemporânea sobre sentido na vida em três pilares: coerência (sentir que a vida faz sentido cognitivamente), propósito (ter objetivos e direções motivadoras futuras) e significância/importância (sentir que a própria vida vale a pena e importa no mundo) — traduzindo empiricamente a clínica existencial."
    },
    {
      id: "hum-problema-sentido-e15",
      difficulty: "dificil",
      question: "Em 'The Unheard Cry for Meaning' (1978), qual crítica clínica Viktor Frankl dirige ao uso exclusivo de intervenções tranquilizadoras ou sedativas diante de crises genuínas de vazio existencial?",
      options: [
        "Afirma que psicofármacos jamais devem ser utilizados em qualquer transtorno psiquiátrico ou neurológico.",
        "Sustenta que a ansiedade existencial desaparece definitivamente apenas com exercícios físicos intensos.",
        "Defende que o clínico deve intensificar artificialmente a dor do paciente para acelerar a descoberta de valores.",
        "Alerta que anestesiar indiscriminadamente a angústia de sentido como mero defeito químico silencia um apelo vital."
      ],
      correctIndex: 3,
      explanation: "Frankl (1978) — médico que jamais rejeitou farmacoterapia quando clinicamente indicada — advertiu contra a medicalização rasa da crise existencial: tentar apenas suprimir a inquietação de quem sofre por falta de propósito trata o sintoma como ruído sem escutar 'o grito inaudito por sentido' que pede reorganização da vida."
    },
    {
      id: "hum-problema-sentido-e16",
      difficulty: "dificil",
      question: "Na análise sócio-histórica de Viktor Frankl (1946, 1978), qual dupla perda caracteriza a vulnerabilidade específica do ser humano contemporâneo ao vazio existencial?",
      options: [
        "A perda dos instintos animais fixos que dizem o que fazer e o enfraquecimento das tradições que diziam o que deve fazer.",
        "A perda da capacidade biológica de sentir prazer sensorial e o aumento excessivo das horas de trabalho agrícola.",
        "O excesso de coesão comunitária tradicional somado à redução completa da escolaridade nas sociedades urbanas.",
        "A extinção da necessidade de vínculos afetivos provocada pela evolução genética recente da espécie humana."
      ],
      correctIndex: 0,
      explanation: "Frankl (1946, 1978) sintetizou a condição moderna numa fórmula célebre: sem instintos fixos que determinem sua conduta e com a erosão das tradições que antes prescreviam papéis prontos, o sujeito muitas vezes sequer sabe o que quer — ficando vulnerável ao conformismo ('fazer o que outros fazem') ou ao totalitarismo ('fazer o que outros mandam')."
    },
    {
      id: "hum-problema-sentido-e17",
      difficulty: "dificil",
      question: "Um cliente em crise de propósito repete em tom irônico: 'Nada tem sentido, todos vamos morrer e ser esquecidos; amar ou criar projetos é pura ilusão'. Na clínica existencial (Yalom, 1980; Frankl, 1969), qual leitura profunda ilumina essa postura cínica?",
      options: [
        "Trata-se apenas de dedução filosófica definitiva que torna impossível qualquer trabalho psicoterapêutico.",
        "Além de dor legítima, o cinismo niilista frequentemente opera como defesa contra o risco de vincular-se e sofrer perdas.",
        "O terapeuta deve vencer o cliente em debate filosófico formal provando objetivamente um sentido único universal.",
        "A postura comprova que o cliente atingiu serenidade existencial madura ao aceitar racionalmente a finitude."
      ],
      correctIndex: 1,
      explanation: "Yalom (1980) observou que o niilismo intelectualizado ('nada importa mesmo') funciona muitas vezes como armadura protetora contra decepções, rejeições e a vulnerabilidade de importar-se. Em vez de travar duelos teóricos abstratos, a escuta existencial acolhe a dor sob a ironia e explora o que ainda pulsa de vivo e significativo na relação atual."
    },
    {
      id: "hum-problema-sentido-e18",
      difficulty: "dificil",
      question: "Qual contribuição metodológica e histórica representou o 'Purpose in Life Test' (PIL), criado por James Crumbaugh e Leonard Maholick (1964) em diálogo direto com Viktor Frankl?",
      options: [
        "Estabeleceu um protocolo farmacológico padronizado para erradicar a neurose dominical em ambulatórios.",
        "Substituiu o diálogo socrático da Logoterapia por testes projetivos de manchas de tinta em consultório.",
        "Operacionalizou empiricamente o grau de sentido percebido e de vazio existencial, abrindo pesquisa quantitativa na área.",
        "Comprovou que o vazio existencial restringe-se exclusivamente a populações europeias do pós-guerra."
      ],
      correctIndex: 2,
      explanation: "Crumbaugh e Maholick (1964) desenvolveram o PIL Test especificamente para testar empiricamente os constructos de Frankl sobre vontade de sentido e vazio existencial. Décadas de pesquisas com o PIL (e posteriormente com o MLQ de Steger) demonstraram correlações sólidas entre senso de propósito, esperança e proteção contra desespero clínico."
    },
    {
      id: "hum-problema-sentido-e19",
      difficulty: "dificil",
      question: "Após um acidente que interrompe irreversivelmente sua carreira de atleta olímpica, Sofia entra em colapso de propósito dizendo 'se não posso correr, minha vida acabou'. Como a reconstrução de valores na Logoterapia (Frankl; Lukas) aborda esse estreitamento?",
      options: [
        "Exigindo que ela esqueça completamente o esporte passado e adote imediatamente uma carreira burocrática neutra.",
        "Validando que o acidente encerrou definitivamente a possibilidade de realizar valores criativos ou vivenciais.",
        "Aplicando positivismo apressado para convencê-la na primeira sessão de que o acidente foi uma bênção disfarçada.",
        "Acolhendo o luto real da perda e ampliando sua hierarquia de valores de um único pilar rígido para novas possibilidades."
      ],
      correctIndex: 3,
      explanation: "Elisabeth Lukas e Frankl descrevem o risco do 'monopolismo de valores': quando todo o sentido de existir repousa em um único papel frágil, sua perda parece aniquilar a vida. Sem romantizar a tragédia nem apressar o luto, a clínica ajuda a resgatar a pluralidade de valores criativos, vivenciais e de atitude que permanecem acessíveis."
    },
    {
      id: "hum-problema-sentido-e20",
      difficulty: "dificil",
      question: "Ao examinar as vias concretas de enfrentamento da crise de sentido, em qual ponto clínico decisivo convergem Viktor Frankl (autotranscendência) e Irvin Yalom (engajamento no mundo)?",
      options: [
        "Ambos sustentam que o sentido é reconquistado pelo mergulho ativo em vínculos, altruísmo e projetos, não pela ruminação egocêntrica.",
        "Ambos recomendam suspender compromissos relacionais até resolver filosoficamente, em isolamento, o enigma cósmico da vida.",
        "Ambos concordam que o terapeuta deve escolher e prescrever uma causa comunitária específica para cada paciente sem propósito.",
        "Ambos definem o propósito vital como subproduto exclusivo do êxito financeiro e do prestígio acadêmico duradouro."
      ],
      correctIndex: 0,
      explanation: "Apesar de divergirem sobre se o sentido é descoberto (Frankl) ou construído (Yalom), ambos convergem clinicamente na mesma direção prática: o sentido é um subproduto do engajamento autotranscendente — amar, criar, servir, dedicar-se a uma causa — e recua quando perseguido obsessivamente de fora por especulação solitária."
    }
  ]);

  // =========================================================================
  // 7. AUTOESTIMA & INCONGRUÊNCIA DO SELF (+26: 9F / 9M / 8D)
  // =========================================================================
  add("hum-problema-autoestima", [
    {
      id: "hum-problema-autoestima-e01",
      difficulty: "facil",
      question: "Na teoria da personalidade de Carl Rogers (1959), o que caracteriza o desenvolvimento da 'autoconsideração positiva' (positive self-regard)?",
      options: [
        "A internalização do apreço recebido, tornando a pessoa capaz de valorizar a si mesma de forma autônoma.",
        "A necessidade contínua de aplausos imediatos de estranhos para evitar colapso emocional cotidiano.",
        "A eliminação definitiva de toda sensibilidade às opiniões e sentimentos das pessoas com quem convivemos.",
        "A construção de um Self ideal perfeccionista que censura rigorosamente qualquer erro ou fraqueza."
      ],
      correctIndex: 0,
      explanation: "Para Rogers (1959), à medida que o autoconceito se diferencia, a necessidade de consideração positiva vinda de outros (cuidadores) desenvolve uma contrapartida interna: a autoconsideração positiva. Quando o ambiente foi incondicionalmente acolhedor, o indivíduo torna-se seu próprio 'outro significativo' amoroso; quando foi condicional, internaliza condições de valor."
    },
    {
      id: "hum-problema-autoestima-e02",
      difficulty: "facil",
      question: "Qual impacto duradouro sobre a autoestima costuma resultar de uma infância marcada predominantemente por 'consideração positiva condicional' segundo Carl Rogers (1959)?",
      options: [
        "Desenvolvimento de segurança afetiva estável e plena confiança nos próprios sentimentos organísmicos.",
        "Aprendizado de que o valor pessoal depende de corresponder a expectativas alheias, gerando insegurança crônica.",
        "Imunidade emocional diante de críticas profissionais e total independência frente à aprovação grupal.",
        "Convergência natural e precoce entre Self real, experiência visceral e metas de autorrealização."
      ],
      correctIndex: 1,
      explanation: "Quando o afeto e o respeito dos cuidadores são retirados diante de erros ou emoções 'inconvenientes' (consideração condicional), a criança aprende a negar partes autênticas de sua experiência para não perder amor (Rogers, 1959). Na vida adulta, isso se manifesta como autoestima oscilante e submissão a padrões externos."
    },
    {
      id: "hum-problema-autoestima-e03",
      difficulty: "facil",
      question: "Em 'Client-Centered Therapy' (1951) e na formulação de 1959, como Carl Rogers define conceitualmente o 'autoconceito' (ou estrutura do Self)?",
      options: [
        "Uma essência biológica estática e imutável determinada exclusivamente pela herança genética individual.",
        "O conjunto inconsciente de impulsos sexuais e agressivos reprimidos fora do alcance da percepção.",
        "Uma gestalt organizada e consciente de percepções sobre o 'eu', seus atributos, vínculos e valores.",
        "O somatório objetivo de notas escolares, títulos profissionais e elogios recebidos ao longo da vida."
      ],
      correctIndex: 2,
      explanation: "Rogers (1951, 1959) definiu o Self (autoconceito) como uma gestalt perceptiva organizada, coerente e acessível à consciência — composta pelas percepções das características do 'eu', de suas relações com os outros e dos valores atribuídos a essas experiências. Por ser fluido, pode transformar-se quando a ameaça diminui."
    },
    {
      id: "hum-problema-autoestima-e04",
      difficulty: "facil",
      question: "Fernanda construiu a autoimagem rígida de ser 'sempre altruísta e livre de inveja'. Quando sua irmã recebe uma grande conquista, ela sente mal-estar físico e se afasta, mas jura sinceramente não sentir nenhuma inveja. Na teoria de Rogers (1959), essa defesa é:",
      options: [
        "Avaliação organísmica plena, pois ela confia com precisão na transparência de suas próprias emoções.",
        "Autotranscendência madura, pois superou sentimentos competitivos típicos da convivência fraterna.",
        "Lócus interno consolidado, pois decide conscientemente ignorar comparações sociais irrelevantes.",
        "Negação defensiva, barrando da consciência uma experiência real que colide com seu autoconceito."
      ],
      correctIndex: 3,
      explanation: "Na negação à consciência (Rogers, 1959), uma vivência organísmica genuína (inveja) é impedida de ser simbolizada porque contradiz frontalmente o autoconceito condicionado ('sou sempre pura e altruísta'). Embora proteja momentaneamente a autoimagem, a negação mantém a incongruência e distancia a pessoa de sua verdade afetiva."
    },
    {
      id: "hum-problema-autoestima-e05",
      difficulty: "facil",
      question: "Um universitário cujo autoconceito depende rigidamente da crença 'sou sempre o mais brilhante da turma' tira nota baixa numa prova difícil e conclui de imediato que o professor o sabotou por perseguição pessoal. Em Carl Rogers (1959), esse mecanismo ilustra:",
      options: [
        "Distorção perceptiva, deformando o significado da experiência para ajustá-la ao autoconceito rígido.",
        "Negação total do fato objetivo, pois o aluno sequer consegue enxergar o número escrito na prova.",
        "Congruência pessoal elevada, pois defende sua autoestima com transparência diante de uma injustiça.",
        "Redução fenomenológica aplicada ao ambiente universitário para suspender juízos avaliativos."
      ],
      correctIndex: 0,
      explanation: "Diferente da negação (que barra o acesso da vivência à consciência), na distorção defensiva (Rogers, 1959) a experiência chega à consciência, mas é reinterpretada de modo deformado para não ameaçar um autoconceito frágil. Racionalizações defensivas preservam a fachada, porém impedem aprendizagem real e crescimento."
    },
    {
      id: "hum-problema-autoestima-e06",
      difficulty: "facil",
      question: "Por que a busca por 'autenticidade' (congruência) ocupa lugar central na superação da baixa autoestima na clínica humanista de Carl Rogers (1961)?",
      options: [
        "Porque ser autêntico garante aprovação imediata de todas as pessoas ao redor sem nenhum conflito.",
        "Porque alinhar experiência real, consciência e expressão dissolve o cansaço crônico de sustentar fachadas.",
        "Porque a autenticidade exige agir impulsivamente sem considerar a empatia ou o respeito ao outro.",
        "Porque apenas pessoas que nunca sentem insegurança conseguem expressar-se de modo autêntico."
      ],
      correctIndex: 1,
      explanation: "Em 'On Becoming a Person' (1961), Rogers observou que grande parte do sofrimento clínico decorre de viver atrás de máscaras construídas para conquistar aprovação. Tornar-se autêntico — acolher o próprio sentir e expressá-lo com honestidade e cuidado — liberta energia antes gasta na defensividade e funda um autorrespeito sólido."
    },
    {
      id: "hum-problema-autoestima-e07",
      difficulty: "facil",
      question: "Uma médica altamente competente e elogiada vive aterrorizada pela sensação de ser uma farsa prestes a ser descoberta ('síndrome do impostor'). Sob a lente rogeriana da incongruência do Self, essa vivência decorre sobretudo de:",
      options: [
        "Excesso de confiança organísmica desconectada das exigências técnicas reais da profissão.",
        "Ausência total de ambição ou de condições de valor internalizadas durante a formação familiar.",
        "Discrepância entre competência vivida e um autoconceito condicionado por um Self ideal perfeccionista.",
        "Deficiência cognitiva objetiva que a impede de compreender os resultados clínicos de seus pacientes."
      ],
      correctIndex: 2,
      explanation: "Na leitura humanista (Rogers, 1959, 1961), o fenômeno do impostor reflete incongruência profunda: quando a pessoa internalizou condições de valor perfeccionistas ('se tenho dúvidas, sou incompetente'), não consegue assimilar seus êxitos reais ao autoconceito, mantendo um abismo angustiante entre quem é e o ideal inatingível."
    },
    {
      id: "hum-problema-autoestima-e08",
      difficulty: "facil",
      question: "Em diálogo direto com a tradição de Rogers e Maslow, Michael Kernis (2003) diferenciou 'autoestima ótima/segura' de 'autoestima frágil'. O que caracteriza a autoestima ótima?",
      options: [
        "Oscila intensamente a cada elogio ou crítica, exigindo vitórias constantes para manter-se elevada.",
        "Defende-se de erros por meio de hostilidade, arrogância e culpabilização imediata de terceiros.",
        "Apoia-se exclusivamente em aparência física, renda financeira e comparação favorável com rivais.",
        "É estável, genuína e não defensiva, ancorada em autenticidade e autoaceitação realista frente a limites."
      ],
      correctIndex: 3,
      explanation: "Kernis (2003) demonstrou empiricamente que o nível médio de autoestima não basta: uma autoestima alta, porém frágil (contingente e defensiva), gera raiva e ansiedade diante de ameaças. Já a autoestima ótima é congruente, estável e não contingente — ressoando diretamente a pessoa em pleno funcionamento de Rogers."
    },
    {
      id: "hum-problema-autoestima-e09",
      difficulty: "facil",
      question: "Um arquiteto apresenta um projeto, escuta com atenção genuína críticas construtivas de colegas, incorpora melhorias pertinentes, mas mantém clareza sobre o valor de sua obra e de sua dignidade pessoal. Em Rogers (1961), essa postura revela:",
      options: [
        "Lócus de avaliação interno maduro, aberto ao feedback externo sem terceirizar o próprio valor.",
        "Lócus de avaliação externo rígido, dependente da validação imediata dos colegas de equipe.",
        "Arrogância narcísica defensiva que bloqueia o aprendizado a partir da experiência alheia.",
        "Submissão confluente voltada a preservar a harmonia do grupo abrindo mão da própria visão."
      ],
      correctIndex: 0,
      explanation: "Rogers (1961) esclareceu que possuir lócus de avaliação interno não significa fechar-se teimosamente às opiniões externas (opção 2): a pessoa congruente acolhe críticas como informações úteis do campo, mas o centro final de julgamento sobre escolhas e valor pessoal permanece dentro de sua própria avaliação organísmica."
    },
    {
      id: "hum-problema-autoestima-e10",
      difficulty: "medio",
      question: "Em sessão, uma cliente com autoestima cronicamente baixa recebe um elogio sincero do chefe pelo relatório entregue e reage pensando: 'Ele só disse isso para me manipular ou porque não leu direito'. Como a teoria de Rogers (1959) explica a rejeição de experiências POSITIVAS?",
      options: [
        "Apenas experiências negativas sofrem distorção defensiva; elogios sempre são assimilados automaticamente.",
        "Qualquer vivência — inclusive positiva — que contrarie um autoconceito negativo gera ameaça e tende a ser distorcida.",
        "A reação prova que o chefe realmente agiu de má-fé, validando a avaliação organísmica da cliente.",
        "Trata-se de humildade saudável característica da fase final do pleno funcionamento rogeriano."
      ],
      correctIndex: 1,
      explanation: "Uma das percepções clínicas mais sutis de Rogers (1959) é que o organismo defende a coerência do autoconceito atual mesmo quando este é doloroso e negativo: se me vejo como 'incapaz', um elogio autêntico contradiz essa estrutura, produz incongruência/ansiedade e acaba negado ou distorcido até que a relação segura flexibilize o Self."
    },
    {
      id: "hum-problema-autoestima-e11",
      difficulty: "medio",
      question: "Alex Wood e colaboradores (2008) operacionalizaram empiricamente a teoria rogeriana da congruência em um modelo tripartite de autenticidade. Quais são suas três dimensões?",
      options: [
        "Domínio social, perfeccionismo adaptativo e supressão voluntária de emoções vulneráveis.",
        "Autoestima contingente elevada, monitoramento de impressão e adesão estrita a normas grupais.",
        "Contato fiel com a experiência (baixa autoalienação), vida autêntica e resistência à pressão externa acrítica.",
        "Conformismo empático, idealização elevada do Self e evitação sistemática de conflitos interpessoais."
      ],
      correctIndex: 2,
      explanation: "Wood et al. (2008) traduziram o modelo de congruência de Rogers (1959, 1961) em três componentes empíricos: (1) autoalienação (desconexão entre experiência real e simbolização consciente), (2) viver autenticamente (expressar sentimentos e valores reais) e (3) aceitar passivamente a influência externa — comprovando fortes vínculos entre autenticidade e bem-estar."
    },
    {
      id: "hum-problema-autoestima-e12",
      difficulty: "medio",
      question: "Educado desde menino sob a mensagem implícita de que 'homem de valor resolve tudo sozinho e nunca chora', Rafael entra em vergonha aguda ao sentir desamparo e vontade de chorar após perder o emprego. Pela teoria rogeriana, seu sofrimento intensifica-se porque:",
      options: [
        "A tristeza após demissão representa uma falha biológica incompatível com a tendência atualizante.",
        "Rafael alcançou congruência plena, mas ainda não aprendeu técnicas racionais de supressão do choro.",
        "A busca por apoio afetivo na vida adulta sinaliza regressão definitiva ao lócus de avaliação externo.",
        "Condições de valor introjetadas tornam uma reação organísmica legítima em ameaça vergonhosa ao Self."
      ],
      correctIndex: 3,
      explanation: "Condições de valor frequentemente incorporam scripts culturais e de gênero rígidos (Rogers, 1959). O desamparo diante de uma perda é uma resposta organísmica natural, mas colide com o autoconceito condicionado ('só tenho valor se for inabalável'), disparando vergonha, incongruência e isolamento."
    },
    {
      id: "hum-problema-autoestima-e13",
      difficulty: "medio",
      question: "Na clínica da incongruência do Self (Rogers, 1959, 1961), qual diferença separa o 'estado de vulnerabilidade defensiva' da 'abertura corajosa à vulnerabilidade'?",
      options: [
        "Na vulnerabilidade defensiva há incongruência sem awareness ameaçando o Self; na abertura, a pessoa acolhe limites sem fachada.",
        "Ambas significam fraqueza estrutural da personalidade e devem ser superadas pela construção de uma armadura racional.",
        "A vulnerabilidade defensiva ocorre apenas em crianças; a abertura vulnerável ocorre apenas em terapeutas experientes.",
        "Na abertura à vulnerabilidade, o sujeito elimina o medo da rejeição tornando-se indiferente às relações humanas."
      ],
      correctIndex: 0,
      explanation: "Rogers (1959) definiu tecnicamente 'vulnerabilidade' como o estado de incongruência ainda não percebida que deixa o autoconceito exposto a colapso diante de eventos contraditórios. Em contrapartida, a vulnerabilidade autêntica (abertura à experiência) permite reconhecer fragilidades e dores com inteireza, sem precisar de defesas rígidas."
    },
    {
      id: "hum-problema-autoestima-e14",
      difficulty: "medio",
      question: "Por que Carl Rogers (1951, 1961) demonstrou que um ambiente relacional 'livre de avaliação externa' — mesmo elogios julgadores constantes — é tão decisivo para dissolver negação e distorção defensiva?",
      options: [
        "Porque o cliente só desenvolve autoestima estável quando recebe críticas severas que desmontem suas ilusões.",
        "Porque toda avaliação externa (negativa ou positiva condicional) ativa defesas, enquanto o acolhimento seguro permite autoexploração.",
        "Porque elogios positivos destroem a capacidade cognitiva do cliente de recordar eventos da própria infância.",
        "Porque a psicoterapia humanista exige manter frieza técnica neutra para não influenciar a fala do cliente."
      ],
      correctIndex: 1,
      explanation: "Rogers (1951, 1961) destacou um ponto contraintuitivo: até avaliações positivas constantes ('que ótimo, você é brilhante!') mantêm subjacente a ameaça de avaliação negativa futura ('e se amanhã eu falhar?'). Um clima genuinamente não julgador reduz a ameaça ao autoconceito, permitindo simbolizar sentimentos antes banidos."
    },
    {
      id: "hum-problema-autoestima-e15",
      difficulty: "medio",
      question: "Comparando a 'autoestima contingente' (Crocker & Park, 2004) com a 'autoaceitação incondicional / autocompaixão' (Rogers, 1961; Neff, 2003) diante de um fracasso importante, qual vantagem clínica emerge da segunda?",
      options: [
        "Permite negar a gravidade do erro cometido para evitar qualquer responsabilidade por reparações futuras.",
        "Garante que a pessoa se sinta superior aos colegas mesmo quando seu desempenho ficou abaixo do esperado.",
        "Preserva o senso de dignidade na falha, reduzindo vergonha paralisante e facilitando aprendizado realista.",
        "Substitui a motivação para aprimorar-se por acomodação passiva diante das próprias limitações."
      ],
      correctIndex: 2,
      explanation: "Estudos de Crocker e Park (2004) e Kristin Neff (2003), convergindo com Rogers (1961), mostram que a autoestima contingente colapsa no fracasso ou exige desculpas defensivas. Já a autoaceitação incondicional/autocompaixão reconhece a falibilidade compartilhada pela humanidade, sustentando coragem para aprender com o erro sem auto-ódio."
    },
    {
      id: "hum-problema-autoestima-e16",
      difficulty: "medio",
      question: "Mariana seleciona meticulosamente fotos e conquistas nas redes sociais para exibir uma vida 'sempre feliz e bem-sucedida', mas sente exaustão e solidão crescentes fora das telas. Sob a ótica da incongruência do Self (Rogers, 1961), esse padrão expressa:",
      options: [
        "Expressão criativa espontânea da tendência atualizante adaptada às novas tecnologias de comunicação.",
        "Equilíbrio saudável entre Self real e Self ideal mediado por vínculos digitais de alta congruência.",
        "Superação das condições de valor familiares por meio da autonomia estética na construção de perfil.",
        "Ampliação do abismo entre fachada idealizada (Self ideal) e experiência real, bloqueando intimidade autêntica."
      ],
      correctIndex: 3,
      explanation: "Quando a energia psíquica se concentra em sustentar uma vitrine idealizada para conquistar aprovação condicional ('likes'), o Self real — com cansaço, tristeza e dúvidas — fica cada vez mais oculto e rejeitado (Rogers, 1961). Mesmo cercada de elogios virtuais, a pessoa sente-se só porque apenas sua máscara é vista."
    },
    {
      id: "hum-problema-autoestima-e17",
      difficulty: "medio",
      question: "Na teoria de Carl Rogers (1959), qual efeito cognitivo-perceptivo imediato ocorre quando uma pessoa com forte incongruência enfrenta uma situação percebida como ameaçadora ao seu autoconceito?",
      options: [
        "Rigidez perceptiva: o campo experiencial estreita-se em julgamentos literais e rígidos, dificultando assimilar nuances.",
        "Abertura imediata à experiência: a ameaça dissolve instantaneamente todas as defesas antigas de negação.",
        "Expansão da empatia: o medo de rejeição aumenta espontaneamente a escuta sensível às necessidades alheias.",
        "Aumento da flexibilidade criativa: o organismo suspende condições de valor para testar soluções originais."
      ],
      correctIndex: 0,
      explanation: "Em suas proposições sobre defesa (Rogers, 1959), Rogers observou que a ameaça ao autoconceito estreita a percepção e produz rigidez ('sou um fracasso absoluto', 'todo mundo me odeia'), bloqueando a abertura ao novo. Inversamente, a segurança psicológica amplia o campo perceptivo e restaura a capacidade de discriminar nuances."
    },
    {
      id: "hum-problema-autoestima-e18",
      difficulty: "medio",
      question: "Embora seus pais críticos tenham falecido há anos, Roberto não consegue descansar aos domingos sem sentir culpa esmagadora e autoinsultos por 'estar sendo improdutivo'. Na teoria de Carl Rogers (1959), essa persistência demonstra:",
      options: [
        "Que o lócus de avaliação interno de Roberto está plenamente alinhado à sua avaliação organísmica.",
        "Que a consideração condicional externa foi internalizada como autoconsideração positiva condicional.",
        "Que a tendência atualizante deixou de operar biologicamente após a morte das figuras parentais.",
        "Que a culpa produtiva é condição necessária para evitar a incongruência na maturidade adulta."
      ],
      correctIndex: 1,
      explanation: "Rogers (1959) explicou que, uma vez internalizadas as condições de valor, o indivíduo não precisa mais da presença física dos pais ou avaliadores originais: ele próprio torna-se seu juiz condicional, concedendo ou retirando autorrespeito conforme cumpre os padrões introjetados — mantendo vivo o ciclo da baixa autoestima."
    },
    {
      id: "hum-problema-autoestima-e19",
      difficulty: "dificil",
      question: "Na formalização teórica de Carl Rogers (1959), o que distingue clinicamente o 'estado de defesa' do 'estado de desorganização psicológica' frente a uma incongruência severa entre Self e experiência?",
      options: [
        "No estado de defesa há perda total do contato com a realidade; na desorganização as fachadas permanecem intactas.",
        "A desorganização ocorre somente quando o cliente atinge congruência plena e abandona todos os vínculos sociais.",
        "No estado de defesa, negação e distorção preservam o autoconceito rígido; na desorganização, a defesa rompe e o Self entra em colapso agudo.",
        "Não há distinção teórica relevante, pois Rogers considerava toda incongruência uma forma leve de timidez cotidiana."
      ],
      correctIndex: 2,
      explanation: "Em 1959, Rogers traçou com precisão esse limiar: enquanto a negação e a distorção conseguem manter a incongruência fora da consciência, o sujeito vive em 'estado de defesa' (rígido, porém estruturado). Se uma experiência intensamente contraditória rompe subitamente as defesas sem suporte seguro, instala-se a desorganização psíquica e o comportamento caótico — razão pela qual a ACP respeita rigorosamente o ritmo de simbolização do cliente."
    },
    {
      id: "hum-problema-autoestima-e20",
      difficulty: "dificil",
      question: "No estudo empírico pioneiro de John Butler e Gerard Haigh (1954), conduzido no Centro de Aconselhamento de Carl Rogers em Chicago com a técnica 'Q-Sort', qual achado comprovou a transformação do Self em terapia centrada no cliente?",
      options: [
        "A correlação entre Self real e Self ideal diminuiu após a terapia, provando que o Self ideal deve tornar-se cada vez mais exigente.",
        "Os clientes do grupo controle sem terapia apresentaram exatamente a mesma aproximação entre Self real e Self ideal que os atendidos.",
        "Apenas o Self ideal mudou enquanto o Self real permaneceu imutável e rejeitado pelos clientes após o processo.",
        "A correlação entre Self real e Self ideal aumentou significativamente após a terapia e manteve-se no follow-up, ao contrário do grupo controle."
      ],
      correctIndex: 3,
      explanation: "Butler e Haigh (1954), na pesquisa coordenada por Rogers em Chicago, aplicaram o Q-Sort (ordenação de cartões descritivos de 'quem sou' e 'quem gostaria de ser'): clientes iniciavam com correlação próxima de zero entre Self real e Self ideal (alta incongruência) e terminavam com convergência expressiva e estável no seguimento, fruto tanto de maior autoaceitação quanto de um Self ideal mais realista."
    },
    {
      id: "hum-problema-autoestima-e21",
      difficulty: "dificil",
      question: "Na psicopatologia rogeriana (1959), qual é a função fenomenológica exata da 'ansiedade' no circuito da incongruência e por que o terapeuta da ACP evita simplesmente tranquilizar ou distrair o cliente dela?",
      options: [
        "A ansiedade é o sinal de tensão provocado pela subcepção de incongruência; acolhê-la com segurança permite simbolizar a experiência negada.",
        "A ansiedade decorre exclusivamente de déficit de habilidades sociais e cede apenas mediante treino diretivo de exposição.",
        "A ansiedade prova que a relação terapêutica falhou em oferecer consideração positiva incondicional desde a primeira sessão.",
        "A ansiedade indica que o autoconceito do cliente já está totalmente integrado, restando apenas eliminar resíduos fisiológicos."
      ],
      correctIndex: 0,
      explanation: "Para Rogers (1959), ansiedade é a resposta afetiva de desconforto quando o organismo 'subcebe' uma discrepância ameaçadora entre uma experiência emergente e a estrutura do autoconceito. Em vez de tapar a ansiedade com reasseguramentos superficiais que preservam a defesa, a escuta empática e incondicional permite simbolizar o vivido e reestruturar o Self."
    },
    {
      id: "hum-problema-autoestima-e22",
      difficulty: "dificil",
      question: "Segundo as proposições formais de Carl Rogers (1959) sobre 'reintegração' (processo de reversão da incongruência e fortalecimento da autoestima), quais duas mudanças intrapsíquicas precisam ocorrer no cliente?",
      options: [
        "Fortalecimento das condições de valor morais e transferência definitiva do lócus de avaliação para o psicoterapeuta.",
        "Diminuição das condições de valor internalizadas e ampliação da autoconsideração positiva incondicional.",
        "Supressão permanente do Self ideal e substituição da avaliação organísmica por regras racionais imutáveis.",
        "Eliminação completa da necessidade humana de consideração positiva nas relações afetivas adultas."
      ],
      correctIndex: 1,
      explanation: "Rogers (1959) formulou com rigor quase axiomático que a reintegração exige reverter as condições que produziram a cisão: quando o cliente recebe consideração positiva incondicional percebida de um outro significativo congruente (o terapeuta), suas condições de valor enfraquecem e sua autoconsideração positiva incondicional cresce, permitindo assimilar experiências antes ameaçadoras."
    },
    {
      id: "hum-problema-autoestima-e23",
      difficulty: "dificil",
      question: "Nos estudos empíricos da Teoria da Autodeterminação sobre 'consideração parental condicional' (Assor, Roth & Deci, 2004), em diálogo direto com Carl Rogers, qual efeito foi documentado em jovens cujos pais ofereciam afeto condicionado ao desempenho?",
      options: [
        "Maior vitalidade autônoma, criatividade elevada e autoestima imune a oscilações diante de reprovações.",
        "Desobediência imediata às normas familiares acompanhada de absoluta indiferença emocional frente aos pais.",
        "Cumprimento aparente dos padrões parentais por compulsão interna, acompanhado de vergonha, ressentimento e autoestima instável.",
        "Ausência de qualquer diferença emocional em comparação a jovens criados com suporte à autonomia e aceitação incondicional."
      ],
      correctIndex: 2,
      explanation: "Assor, Roth e Deci (2004) validaram empiricamente a previsão clássica de Rogers (1959): a consideração condicional dos pais — inclusive na forma de 'elogiar e dar mais carinho só quando o filho vence' — produz 'regulação introjetada' (obediência movida por culpa e medo), corroendo o senso de autenticidade, o bem-estar e a estabilidade da autoestima."
    },
    {
      id: "hum-problema-autoestima-e24",
      difficulty: "dificil",
      question: "Após meses fortalecendo sua congruência em terapia, Ana começa a expressar limites honestos e opiniões próprias; porém, duas amizades acostumadas à sua antiga submissão reagem com frieza e cobrança. Qual manejo clínico respeita a ética humanista diante desse custo real da autenticidade?",
      options: [
        "Orientar Ana a retomar imediatamente a postura submissa para não sofrer o desconforto do afastamento social.",
        "Instruí-la diretivamente a romper definitivamente com todos os amigos antigos naquela mesma semana.",
        "Minimizar o impacto afetivo afirmando que amizades abaladas pela autenticidade jamais tiveram importância real.",
        "Acolher empaticamente o luto e o medo diante da reação alheia, apoiando sua avaliação organísmica na renegociação dos vínculos."
      ],
      correctIndex: 3,
      explanation: "Crescer em autenticidade envolve riscos relacionais reais: vínculos estruturados em torno da fachada antiga podem resistir à mudança (Rogers, 1961). O terapeuta humanista não decide os cortes pelo cliente nem minimiza a dor da perda; oferece presença empática para que a pessoa suporte a tensão e escolha conscientemente que relações deseja cultivar."
    },
    {
      id: "hum-problema-autoestima-e25",
      difficulty: "dificil",
      question: "Sob o olhar integrado de Carl Rogers (1959, 1961), Abraham Maslow (1954) e Michael Kernis (2003), por que a grandiosidade narcísica ('sou superior a todos e jamais erro') NÃO representa excesso de autoestima genuína?",
      options: [
        "Porque constitui uma fachada hiperdefensiva de alta incongruência e dependência de admiração externa para esconder fragilidade.",
        "Porque a autoestima genuína consiste em manter uma visão deliberadamente humilde e depreciativa sobre as próprias capacidades.",
        "Porque indivíduos narcísicos possuem congruência perfeita entre Self real e Self ideal, faltando-lhes apenas empatia cognitiva.",
        "Porque Rogers definiu autoestima elevada como patologia narcísica inevitável em culturas ocidentais contemporâneas."
      ],
      correctIndex: 0,
      explanation: "A grandiosidade narcísica ilustra o extremo da 'autoestima alta frágil/defensiva' (Kernis, 2003) e da incongruência rogeriana: longe de expressar autoaceitação tranquila, exige aplauso contínuo e reage com fúria ou negação a qualquer limite real — justamente porque o Self real vulnerável permanece temido e rejeitado sob o Self ideal inflado."
    },
    {
      id: "hum-problema-autoestima-e26",
      difficulty: "dificil",
      question: "Em sua sistematização teórica de 1959 (inspirado na semântica geral de Korzybski), Carl Rogers contrapôs a percepção por 'intensionalidade' à percepção por 'extensionalidade' na evolução da autoestima. O que caracteriza o avanço rumo à extensionalidade?",
      options: [
        "Substituir experiências concretas por abstrações globais e rótulos definitivos como 'sou sempre um fracasso'.",
        "Abandonar rótulos rígidos de tudo-ou-nada para perceber a si mesmo de modo diferenciado, situado no tempo e aberto a fatos.",
        "Estender os critérios de aprovação externa para um número cada vez maior de grupos sociais e avaliadores.",
        "Eliminar completamente qualquer autoconceito organizado para viver apenas por reflexos sensoriais imediatos."
      ],
      correctIndex: 1,
      explanation: "Rogers (1959) mostrou que pessoas presas à incongruência tendem à 'intensionalidade': confundem abstrações rígidas com realidade ('errei uma tarefa, logo sou inútil'). Na terapia, o Self evolui para a 'extensionalidade': a pessoa discrimina espaço, tempo e contexto ('errei neste relatório hoje, mas tenho recursos para revisá-lo'), sustentando autoestima realista e fluida."
    }
  ]);

  // =========================================================================
  // 8. LUTO, FINITUDE & RESSIGNIFICAÇÃO (+26: 9F / 9M / 8D)
  // =========================================================================
  add("hum-problema-luto", [
    {
      id: "hum-problema-luto-e01",
      difficulty: "facil",
      question: "Na clínica humanista-existencial (Rogers; Yalom; Neimeyer), o que define a 'presença terapêutica' como recurso central no acompanhamento de alguém em luto agudo?",
      options: [
        "Oferecer explicações filosóficas prontas que convençam rapidamente o cliente de que a morte era inevitável.",
        "Preencher todo silêncio com tarefas práticas de distração para impedir o choro durante as sessões.",
        "Sustentar testemunha empática, silêncio respeitoso e 'estar-com' diante da dor sem tentar consertá-la à força.",
        "Manter distanciamento emocional impessoal para demonstrar serenidade técnica diante do desespero."
      ],
      correctIndex: 2,
      explanation: "Diante da irreversibilidade da morte, nenhum conselho técnico apaga a ausência. A presença terapêutica (Rogers, 1980; Yalom, 2008) oferece um vínculo seguro e encarnado que suporta o não-saber e o silêncio ao lado do enlutado, rompendo a solidão existencial para que a dor encontre linguagem e elaboração."
    },
    {
      id: "hum-problema-luto-e02",
      difficulty: "facil",
      question: "Na psicologia do luto articulada por Colin Murray Parkes e Robert Neimeyer (2001), o que significa a ruptura do 'mundo presumido' (assumptive world) após uma perda grave?",
      options: [
        "A perda exclusiva de estabilidade financeira decorrente da ausência de um provedor familiar.",
        "Um delírio transitório no qual o enlutado esquece temporariamente dados básicos de sua biografia.",
        "A substituição imediata das antigas crenças culturais por um niilismo filosófico definitivo.",
        "O abalo das crenças tácitas de segurança, previsibilidade e continuidade que sustentavam a vida cotidiana."
      ],
      correctIndex: 3,
      explanation: "O 'mundo presumido' (Parkes; Janoff-Bulman; Neimeyer, 2001) compreende o mapa implícito pelo qual assumimos que o amanhã será previsível e que quem amamos permanecerá ao nosso lado. Uma perda significativa estilhaça esse solo de obviedade, convocando o enlutado à tarefa ativa de reconstruir sentido e identidade."
    },
    {
      id: "hum-problema-luto-e03",
      difficulty: "facil",
      question: "Cunhado por Pauline Boss (1999) e muito relevante na clínica existencial do luto, o que caracteriza a experiência denominada 'luto ambíguo' (ambiguous loss)?",
      options: [
        "Uma perda sem fechamento claro — como desaparecimento físico ou ausência psíquica na demência — que congela o rito.",
        "A alternância natural entre chorar a saudade e retomar momentos de alegria ao longo do primeiro ano de luto.",
        "A tristeza ambivalente sentida quando o enlutado mantém boas lembranças misturadas a mágoas antigas.",
        "O alívio experimentado por familiares após a conclusão de um funeral comunitário tradicionalmente organizado."
      ],
      correctIndex: 0,
      explanation: "Pauline Boss (1999) distinguiu dois tipos de perda ambígua: ausência física com presença psicológica (pessoas desaparecidas em guerras, catástrofes ou migrações) e presença física com ausência psicológica (demência avançada, coma). A falta de certeza bloqueia rituais de encerramento e exige ajuda clínica para tolerar a ambiguidade."
    },
    {
      id: "hum-problema-luto-e04",
      difficulty: "facil",
      question: "Sob o olhar antropológico e fenomenológico-existencial, qual função psicológica fundamental cumprem os rituais coletivos e pessoais de despedida no processo de luto?",
      options: [
        "Garantir o apagamento imediato da saudade para que a família retorne à rotina produtiva na semana seguinte.",
        "Oferecer contorno simbólico à ruptura, legitimar socialmente a dor e marcar a transição do vínculo físico ao memorial.",
        "Substituir a necessidade de acompanhamento clínico em qualquer caso de perda violenta ou inesperada.",
        "Cumprir uma obrigação formal sem impacto real sobre a elaboração emocional da finitude humana."
      ],
      correctIndex: 1,
      explanation: "Rituais de despedida — tanto funerários coletivos quanto rituais terapêuticos personalizados (cartas, homenagens, objetos de memória; Neimeyer, 2001) — concretizam a realidade da perda, mobilizam a comunidade no ser-com (Mitsein) e oferecem simbolização segura para o vínculo contínuo."
    },
    {
      id: "hum-problema-luto-e05",
      difficulty: "facil",
      question: "Além do falecimento de entes queridos, como a clínica humanista-existencial compreende os chamados 'lutos simbólicos' (como divórcio, migração forçada, infertilidade ou perda de mobilidade física)?",
      options: [
        "Como queixas secundárias menores que não devem ser tratadas sob o referencial clínico do luto.",
        "Como sinais de baixa resiliência individual que cedem apenas com treino rápido de pensamento positivo.",
        "Como rupturas reais de projetos, papéis e sentidos vividos que demandam legitimação e ressignificação existencial.",
        "Como fenômenos exclusivos da adolescência sem equivalência emocional na vida adulta madura."
      ],
      correctIndex: 2,
      explanation: "Para a fenomenologia existencial e Neimeyer (2001), o luto não se limita ao óbito biológico: toda perda irreversível de um projeto de futuro, de uma pátria, de um vínculo estruturante ou da integridade corporal abala o ser-no-mundo e pode configurar um luto frequentemente pouco reconhecido pela sociedade."
    },
    {
      id: "hum-problema-luto-e06",
      difficulty: "facil",
      question: "Ao citar La Rochefoucauld — 'não se pode fitar fixamente nem o sol nem a morte' — como título de 'Staring at the Sun' (2008), o que Irvin Yalom ilustra sobre a manifestação clínica da angústia de morte?",
      options: [
        "Que o ser humano deve reprimir permanentemente qualquer consciência da finitude para preservar sanidade.",
        "Que a angústia diante da morte só se manifesta de forma explícita em pacientes idosos hospitalizados.",
        "Que a psicoterapia existencial dispensa conversar sobre mortalidade porque o tema é intolerável à mente.",
        "Que, por ser ofuscante, o medo da morte frequentemente aparece disfarçado em insônia, pânico ou crises de transição."
      ],
      correctIndex: 3,
      explanation: "Yalom (1980, 2008) mostrou que a angústia de morte raramente se apresenta crua no cotidiano: opera sob a superfície e eclode indiretamente em pesadelos, crises de meia-idade, medo de envelhecer ou ansiedade difusa. Olhá-la indiretamente e com apoio na relação terapêutica reduz seu poder paralisante e desperta vitalidade."
    },
    {
      id: "hum-problema-luto-e07",
      difficulty: "facil",
      question: "No trabalho de reconstrução de significado após uma perda (Neimeyer, 2001), qual papel desempenha o reconhecimento do 'legado' deixado por quem faleceu?",
      options: [
        "Permite integrar valores, ensinamentos e marcas afetivas do ente querido à identidade renovada do sobrevivente.",
        "Obriga o enlutado a reproduzir exatamente a profissão e os hábitos antigos da pessoa falecida sem alterações.",
        "Impede a aceitação da realidade da morte ao manter a fantasia literal de que o ente querido retornará.",
        "Substitui completamente a experiência da tristeza pela sensação imediata de gratidão sem sofrimento."
      ],
      correctIndex: 0,
      explanation: "Em convergência com o efeito ondulação de Yalom (2008) e os vínculos contínuos de Neimeyer (2001), reconhecer o legado — gestos de cuidado, valores, memórias ou modos de amar incorporados — honra a história vivida e tece uma ponte simbólica entre o passado compartilhado e o futuro possível."
    },
    {
      id: "hum-problema-luto-e08",
      difficulty: "facil",
      question: "Na Logoterapia de Viktor Frankl (1946, 1969), por que a finitude temporal da existência — em vez de esvaziar a vida de propósito — é justamente uma condição que lhe confere sentido e urgência?",
      options: [
        "Porque a brevidade da vida incentiva o acúmulo acelerado de prazeres sensoriais antes do envelhecimento.",
        "Porque o tempo limitado torna cada escolha irrepetível e urgente, convocando responsabilidade no presente.",
        "Porque apenas diante da ameaça imediata de morte o ser humano consegue cumprir normas sociais básicas.",
        "Porque a finitude comprova que projetos de longo prazo devem ser abandonados em favor da apatia serena."
      ],
      correctIndex: 1,
      explanation: "Frankl (1946, 1969) formulou o paradoxo da transitoriedade: se fôssemos imortais e tivéssemos tempo infinito, poderíamos adiar todas as ações, decisões e gestos de amor para amanhã indefinidamente. É exatamente o limite da mortalidade que torna cada hora única e nos chama a realizá-la com responsabilidade."
    },
    {
      id: "hum-problema-luto-e09",
      difficulty: "facil",
      question: "Um homem enlutado há dez meses evita rigorosamente pronunciar o nome do irmão falecido, desvia de todas as ruas que frequentavam e trabalha sem pausa para 'nunca lembrar'. Na clínica do luto, qual risco envolve essa evitação rígida contínua?",
      options: [
        "Acelerar excessivamente o fechamento do luto antes do tempo biologicamente previsto de doze meses.",
        "Demonstrar superação definitiva e saudável da perda por meio da orientação exclusiva para a restauração.",
        "Encapsular a dor sem elaboração, mantendo o sofrimento congelado e restringindo cada vez mais o mundo vivido.",
        "Impedir o desenvolvimento de vínculos contínuos patológicos que sempre causam depressão grave."
      ],
      correctIndex: 2,
      explanation: "Embora pausas na dor sejam saudáveis e necessárias (Stroebe & Schut, 1999), a evitação rígida e permanente impede a integração narrativa da perda (Neimeyer, 2001) e empobrece progressivamente a vida do sujeito. A clínica oferece aproximação dosada e segura às memórias, respeitando o ritmo de tolerância."
    },
    {
      id: "hum-problema-luto-e10",
      difficulty: "medio",
      question: "Em suas pesquisas sobre reconstrução de significado no luto, Robert Neimeyer e colaboradores (2001, 2010) identificaram três processos distintos pelos quais enlutados rearticulam sua história. Quais são eles?",
      options: [
        "Negação inicial do óbito, descarga catártica da raiva e desligamento definitivo de todas as memórias.",
        "Racionalização lógica da causa médica, supressão emocional controlada e retorno imediato ao trabalho.",
        "Subcepção defensiva da ausência, idealização absoluta do falecido e fusão confluente com familiares.",
        "Compreensão da perda (sense-making), percepção espontânea de transformações (benefit-finding) e revisão identitária."
      ],
      correctIndex: 3,
      explanation: "Neimeyer e colegas (2001, 2010) mostraram que reconstruir significado envolve tentar compreender a perda dentro da própria narrativa (sense-making), eventualmente reconhecer transformações ou aprendizados — jamais impostos pelo clínico — (benefit-finding) e reconfigurar quem nos tornamos a partir da ausência (identity change)."
    },
    {
      id: "hum-problema-luto-e11",
      difficulty: "medio",
      question: "Após a morte súbita do avô, os pais dizem à filha de seis anos que ele 'foi fazer uma longa viagem e dormiu para sempre' para poupá-la de chorar. Sob o olhar humanista-existencial sobre o luto infantil, por que essa estratégia tende a ser prejudicial?",
      options: [
        "Porque eufemismos geram confusão, medo de dormir ou de viagens e solidão; a verdade sensível e honesta acolhe melhor a criança.",
        "Porque crianças abaixo dos dez anos são incapazes de perceber ausências afetivas ou sentir saudade real.",
        "Porque a criança deve ser exposta imediatamente a detalhes gráficos do falecimento sem qualquer filtragem etária.",
        "Porque falar sobre a morte na infância provoca inevitavelmente transtornos fóbicos permanentes na vida adulta."
      ],
      correctIndex: 0,
      explanation: "A tanatologia e a clínica humanista-existencial convergem em que crianças percebem o clima emocional da família e preenchem silêncios com fantasias aterrorizantes (inclusive culpa mágica). Usar linguagem clara, verdadeira e adequada à idade ('o corpo do vovô parou de funcionar e não sente mais dor') junto com presença acolhedora sustenta segurança e luto saudável."
    },
    {
      id: "hum-problema-luto-e12",
      difficulty: "medio",
      question: "Em Cuidados Paliativos, a 'Terapia da Dignidade' (Dignity Therapy) desenvolvida por Harvey Max Chochinov (2005) — em forte consonância com Frankl e Yalom — atua sobre o sofrimento existencial em fim de vida ao:",
      options: [
        "Substituir o controle médico da dor física por debates filosóficos sobre a inexistência da morte.",
        "Convidar o paciente a narrar memórias, valores e mensagens em um documento de legado para seus entes queridos.",
        "Evitar qualquer menção ao fim da vida para preservar a ilusão otimista de cura completa até o último dia.",
        "Restringir a intervenção exclusivamente aos familiares após o falecimento, sem ouvir o paciente doente."
      ],
      correctIndex: 1,
      explanation: "A Terapia da Dignidade (Chochinov, 2005) é uma intervenção breve, empiricamente validada, que entrevista o paciente sobre momentos significativos, aprendizados e desejos para quem fica, gerando um documento transcrito de legado. Ela promove senso de propósito, continuidade (efeito ondulação) e dignidade diante da finitude."
    },
    {
      id: "hum-problema-luto-e13",
      difficulty: "medio",
      question: "Sobrevivente de um grave acidente rodoviário no qual seu melhor amigo faleceu, Pedro repete em angústia: 'Não tenho direito de ser feliz; por que eu vivi e ele não?'. Como a clínica existencial aborda a chamada 'culpa do sobrevivente'?",
      options: [
        "Confirmando que Pedro tem uma dívida impagável que exige renunciar à alegria pelo resto da vida.",
        "Encerrando a fala de imediato afirmando que a culpa é irracional e que ele deve focar apenas no trabalho.",
        "Acolhendo a dor diante da arbitrariedade da perda e explorando como honrar a vida recebida com sentido responsável.",
        "Interpretando a culpa exclusivamente como desejo inconsciente oculto pela morte do amigo antes do acidente."
      ],
      correctIndex: 2,
      explanation: "A culpa do sobrevivente expressa o choque diante da contingência injustificável da vida e da morte. Sem desqualificar a dor nem reforçar autopunição estéril, a clínica existencial (Frankl; Yalom) acolhe o espanto diante do acaso e abre caminho para transformar a sobrevivência em gratidão ética e compromisso com valores vivos."
    },
    {
      id: "hum-problema-luto-e14",
      difficulty: "medio",
      question: "Dois anos após perder o pai, Helena já retomou o trabalho e novos projetos com serenidade; porém, na semana do aniversário de falecimento, volta a chorar intensamente e teme ter 'regredido à estaca zero'. Qual leitura clínica é precisa?",
      options: [
        "Indica recaída grave em Transtorno do Luto Prolongado exigindo reiniciar todo o processo do começo.",
        "Comprova que os vínculos contínuos impediram a conclusão correta da quinta fase de aceitação definitiva.",
        "Sinaliza falha técnica na reconstrução de significado, pois o luto elaborado elimina lágrimas futuras.",
        "Trata-se de uma reação de aniversário natural no luto saudável, compatível com a integração contínua da perda."
      ],
      correctIndex: 3,
      explanation: "Na clínica do luto (Neimeyer, 2001; Stroebe & Schut, 1999), reações de aniversário — ondas intensas de saudade em datas marcantes, feriados ou conquistas importantes — são esperadas mesmo anos após a perda. Psicoeducar e validar essa oscilação evita que o cliente interprete a saudade amorosa como patologia ou fracasso."
    },
    {
      id: "hum-problema-luto-e15",
      difficulty: "medio",
      question: "Após a morte do filho, um casal entra em conflito crescente: a mãe precisa chorar e falar diariamente sobre o menino (estilo intuitivo), enquanto o pai chora raramente em público e expressa a dor reformando projetos e resolvendo pendências em silêncio (estilo instrumental). Segundo Martin e Doka (2000), como o clínico orienta essa dinâmica?",
      options: [
        "Validando que há estilos distintos e igualmente legítimos de enlutamento, reduzindo acusações mútuas de frieza ou fraqueza.",
        "Indicando que apenas o estilo intuitivo com choro aberto representa elaboração autêntica do luto parental.",
        "Orientando a mãe a conter suas lágrimas para igualar-se ao controle emocional demonstrado pelo marido.",
        "Concluindo que a diferença de expressão emocional prova que o pai não possuía vínculo afetivo real com o filho."
      ],
      correctIndex: 0,
      explanation: "Terry Martin e Kenneth Doka (2000) mostraram que o luto varia ao longo de um continuum entre o estilo intuitivo (focado na vivência e partilha afetiva) e o estilo instrumental (focado em ação, resolução cognitiva e expressão contida). Reconhecer essa diversidade evita rupturas conjugais dolorosas nascidas do julgamento mútuo."
    },
    {
      id: "hum-problema-luto-e16",
      difficulty: "medio",
      question: "Inspirada diretamente na Logoterapia de Viktor Frankl, a 'Psicoterapia Centrada no Sentido' (Meaning-Centered Psychotherapy — MCP), criada por William Breitbart para pacientes com câncer avançado, tem como foco terapêutico central:",
      options: [
        "Convencer o paciente oncológico de que a força do pensamento positivo garantirá a cura biológica do tumor.",
        "Explorar fontes históricas, criativas, vivenciais e atitudinais de sentido para aliviar desesperança diante da finitude.",
        "Aplicar exposição interoceptiva intensa para extinguir sintomas físicos decorrentes da quimioterapia.",
        "Evitar discussões sobre legado ou mortalidade até que os exames confirmem remissão clínica completa."
      ],
      correctIndex: 1,
      explanation: "William Breitbart e colaboradores no Memorial Sloan Kettering Cancer Center traduziram a Logoterapia de Viktor Frankl em um protocolo estruturado e validado em ensaios clínicos randomizados (MCP), demonstrando reduções significativas em desesperança, desejo de apressar a morte e sofrimento espiritual em pacientes com doença avançada."
    },
    {
      id: "hum-problema-luto-e17",
      difficulty: "medio",
      question: "Em 'Existential Psychotherapy' (1980) e 'Staring at the Sun' (2008), qual correlação clínica recorrente Irvin Yalom observou entre o 'medo intenso da morte' e a maneira como o paciente tem vivido sua existência?",
      options: [
        "Quanto mais plenamente alguém ama e realiza seus valores, mais aterrorizante torna-se a ideia de morrer.",
        "O terror da morte independe completamente das escolhas de vida, sendo determinado apenas pela idade biológica.",
        "Quanto maior o sentimento de vida não vivida e potencial adiado, mais aguda tende a ser a angústia diante da morte.",
        "Pessoas que evitam vínculos profundos e grandes projetos sofrem menos angústia frente à finitude."
      ],
      correctIndex: 2,
      explanation: "Yalom (1980, 2008) condensou sua vasta experiência clínica — inclusive com pacientes terminais — numa formulação lapidar inspirada em Nietzsche e Kazantzakis: 'quanto menos se viveu, maior o terror da morte'. O lamento central próximo do fim raramente é pelos erros tentados, mas pela vida adiada e não vivida com autenticidade."
    },
    {
      id: "hum-problema-luto-e18",
      difficulty: "medio",
      question: "No cuidado clínico de familiares enlutados por suicídio (posvenção), qual combinação de fatores torna esse luto particularmente complexo na escuta fenomenológico-existencial?",
      options: [
        "A ausência completa de dor emocional compensada pela clareza imediata sobre todas as causas do ato.",
        "A rapidez com que a comunidade costuma acolher abertamente o tema sem constrangimento ou silêncio.",
        "A contraindicação absoluta de qualquer escuta psicoterapêutica durante os dois primeiros anos após a perda.",
        "A soma de trauma abrupto, busca angustiante de 'por quês', culpa corrosiva e estigma que gera luto não reconhecido."
      ],
      correctIndex: 3,
      explanation: "O luto por suicídio envolve frequentemente isolamento social (luto não reconhecido pelo tabu), choque traumático e autoacusações exaustivas ('se eu tivesse ligado naquela noite...'). A posvenção existencial oferece presença livre de julgamento, valida a dor e ajuda a distinguir amor e responsabilidade dos limites reais de controle sobre o outro."
    },
    {
      id: "hum-problema-luto-e19",
      difficulty: "dificil",
      question: "Na analítica existencial de Martin Heidegger ('Ser e Tempo', 1927), como se distinguem 'perecer' (Verenden), 'falecer/óbito' (Ableben) e 'morrer' (Sterben), e como o impessoal ('das Man') lida com a finitude?",
      options: [
        "Apenas o Dasein 'morre' ao relacionar-se com sua finitude própria; o impessoal tranquiliza dizendo 'um dia morre-se, mas ainda não eu'.",
        "Perecer, falecer e morrer são sinônimos estritamente biológicos utilizados por Heidegger sem diferença ontológica.",
        "O impessoal ('das Man') promove a aceitação corajosa da morte própria, enquanto a propriedade evita pensar na finitude.",
        "O 'morrer' existencial só acontece no instante exato da parada cardiorrespiratória registrada no prontuário médico."
      ],
      correctIndex: 0,
      explanation: "Heidegger (1927) diferenciou o fim biológico dos viventes em geral (Verenden), o evento clínico/social do óbito (Ableben) e o modo propriamente humano de existir diante da possibilidade intransferível do fim (Sterben). No cotidiano impessoal ('das Man'), fala-se da morte como evento anônimo distante ('a gente morre um dia'), anestesiando sua força despertadora."
    },
    {
      id: "hum-problema-luto-e20",
      difficulty: "dificil",
      question: "Em 'Staring at the Sun' (2008), Irvin Yalom recorre ocasionalmente aos argumentos filosóficos de Epicuro para dialogar com pacientes aterrorizados pelo estado pós-morte. Qual proposição corresponde ao célebre 'argumento da simetria' epicurista?",
      options: [
        "A existência após a morte reproduz exatamente os sofrimentos e alegrias vividos durante a infância terrestre.",
        "O estado de não-existência após a morte é simétrico ao estado de não-existência antes do nascimento, que não nos causa terror.",
        "A simetria entre corpo e mente comprova cientificamente a impossibilidade de qualquer angústia diante do envelhecimento.",
        "Todos os seres humanos devem dedicar exatamente metade da vida a pensar na morte e metade a negá-la."
      ],
      correctIndex: 1,
      explanation: "Yalom (2008) emprega — sempre com sensibilidade clínica e sem impor crenças filosóficas a pacientes religiosos — as reflexões de Epicuro e Lucrécio: 'onde eu estou, a morte não está; onde a morte está, eu não estou' e o argumento da simetria (não sentimos pavor dos bilhões de anos anteriores ao nosso nascimento, idênticos ao que vem depois)."
    },
    {
      id: "hum-problema-luto-e21",
      difficulty: "dificil",
      question: "Na revisão ampliada do Modelo do Processo Dual do Luto (Stroebe & Schut, 1999, 2010), como o conceito de 'falha na oscilação' e 'sobrecarga' ajuda a diferenciar apresentações clínicas distintas de sofrimento complicado?",
      options: [
        "O luto saudável elimina a orientação para a perda em poucos dias, mantendo apenas a orientação para a restauração.",
        "A sobrecarga ocorre apenas quando o enlutado possui rede familiar numerosa oferecendo apoio emocional constante.",
        "Fixar-se só na perda associa-se ao luto crônico; fixar-se só na restauração associa-se ao luto inibido/evitado; sobrecarga exaure ambos.",
        "A oscilação entre tristeza e pausas cotidianas indica instabilidade emocional patológica que deve ser estabilizada."
      ],
      correctIndex: 2,
      explanation: "Stroebe e Schut (1999, 2010) refinaram o Modelo do Processo Dual demonstrando que a saúde reside na flexibilidade da oscilação. Travar exclusivamente na perda alimenta luto crônico/prolongado; travar defensivamente na restauração bloqueia o contato com a dor; e o excesso simultâneo de estressores (ex.: múltiplas perdas e crise financeira) produz 'sobrecarga' (overload)."
    },
    {
      id: "hum-problema-luto-e22",
      difficulty: "dificil",
      question: "Em diálogo crítico entre a pesquisa de Richard Tedeschi e Lawrence Calhoun (2004) sobre 'crescimento pós-traumático' e a clínica existencial do luto (Neimeyer; Frankl), qual precaução ética fundamental o psicólogo precisa manter?",
      options: [
        "Estabelecer o crescimento pós-traumático como meta clínica obrigatória para validar o sucesso do tratamento no luto.",
        "Negar que pessoas enlutadas possam eventualmente relatar maior apreço pela vida ou revisão autêntica de prioridades.",
        "Explicar ao enlutado agudo que a tragédia foi pedagogicamente necessária para impulsionar seu amadurecimento pessoal.",
        "Reconhecer que o crescimento pode emergir da luta com a dor, mas jamais exigi-lo nem usá-lo para romantizar a perda."
      ],
      correctIndex: 3,
      explanation: "Tedeschi e Calhoun (2004) e Neimeyer (2001) alertam que crescimento pós-traumático e sofrimento profundo frequentemente coexistem — o crescimento nasce do esforço de reconstruir um mundo estilhaçado, não do trauma em si. Cobrar 'lições positivas' do enlutado constitui violência simbólica que invalida a gravidade da perda."
    },
    {
      id: "hum-problema-luto-e23",
      difficulty: "dificil",
      question: "Na terapia narrativa de reconstrução de significado no luto (Robert Neimeyer, 2001, 2012; em diálogo com Michael White), qual é o propósito clínico da prática chamada 'conversas de rememoração' (re-membering) ou 'apresentar o ente querido'?",
      options: [
        "Resgatar a riqueza biográfica do vínculo para além da cena dolorosa da morte, integrando seu legado na identidade atual.",
        "Induzir o paciente a repetir exaustivamente os detalhes médicos do óbito até neutralizar completamente a emoção.",
        "Estimular o enlutado a romper todo lugar simbólico do falecido em seu 'clube de vida' para acelerar a independência.",
        "Substituir a escuta empática por um questionário padronizado sobre sintomas somáticos do luto prolongado."
      ],
      correctIndex: 0,
      explanation: "Inspirado em Barbara Myerhoff e Michael White, Neimeyer (2001, 2012) utiliza conversas de 're-membering' para que a história da pessoa amada não fique reduzida aos momentos finais de doença ou tragédia: ao reapresentar ao terapeuta quem foi o ente querido e o que representaram um para o outro, o sobrevivente reintegra o vínculo contínuo com ternura e significado."
    },
    {
      id: "hum-problema-luto-e24",
      difficulty: "dificil",
      question: "No campo bioético e clínico dos Cuidados Paliativos, qual distinção conceitual precisa separa 'ortotanásia' de 'distanásia', e qual postura ética cabe ao psicólogo diante da finitude hospitalar?",
      options: [
        "Ortotanásia é prolongar artificialmente a agonia a qualquer custo; distanásia é o cuidado paliativo centrado no conforto.",
        "Ortotanásia respeita a morte digna sem medidas fúteis; distanásia é obstinação terapêutica que prolonga o sofrimento.",
        "Ambas significam abreviação ativa deliberada da vida, sendo igualmente proibidas pela bioética paliativista.",
        "O psicólogo hospitalar deve evitar dialogar sobre autonomia e diretivas antecipadas por serem temas exclusivamente jurídicos."
      ],
      correctIndex: 1,
      explanation: "Na bioética dos Cuidados Paliativos (Pessini; Kovács; Saunders), a ortotanásia ('morte no tempo certo') afirma o alívio integral do sofrimento e a dignidade sem apressar a morte nem impor intervenções invasivas desproporcionais, opondo-se à distanásia (obstinação terapêutica fútil). O psicólogo media comunicação honesta, escuta valores e protege a autonomia do paciente."
    },
    {
      id: "hum-problema-luto-e25",
      difficulty: "dificil",
      question: "Em 'Em Busca de Sentido' (1946) e 'A Vontade de Sentido' (1969), qual limite ético rigoroso Viktor Frankl traça ao aplicar os 'valores de atitude' frente ao sofrimento e ao luto?",
      options: [
        "Todo sofrimento humano deve ser cultivado deliberadamente, pois sem dor física intensa não existe crescimento espiritual.",
        "Valores de atitude substituem cuidados médicos e apoio psicossocial, bastando suportar estoicamente qualquer adversidade.",
        "Valores de atitude aplicam-se apenas ao sofrimento inevitável; suportar dor evitável sem buscar alívio é masoquismo, não heroísmo.",
        "Valores de atitude só são acessíveis após encerrar completamente o choro e alcançar aceitação serena sem saudade."
      ],
      correctIndex: 2,
      explanation: "Frankl (1946, 1969) foi categórico para afastar leituras distorcidas: se uma dor física, psicológica ou injustiça social pode ser removida ou tratada, o dever ético é removê-la — sofrer sem necessidade não tem mérito algum. Os valores de atitude resplandecem exclusivamente quando o destino é de fato irreversível, como a morte de alguém amado ou uma condição incurável."
    },
    {
      id: "hum-problema-luto-e26",
      difficulty: "dificil",
      question: "Na filosofia fenomenológico-existencial (em diálogo entre Heidegger, Levinas e a clínica de Yalom), por que a morte de um 'tu' amado produz um abalo ontológico irredutível à reflexão abstrata sobre a própria mortalidade?",
      options: [
        "Porque comprova intelectualmente a tese de que vínculos afetivos intensos devem ser evitados para reduzir vulnerabilidade.",
        "Porque afeta apenas a organização financeira doméstica, sem alterar a percepção do tempo ou da própria identidade.",
        "Porque confirma a crença defensiva de excepcionalidade pessoal, garantindo ao sobrevivente maior sensação de imunidade.",
        "Porque desfaz a tessitura relacional do mundo compartilhado, confrontando o sobrevivente com fragilidade, finitude e responsabilidade memorial."
      ],
      correctIndex: 3,
      explanation: "Enquanto pensar na morte em tese pode permanecer abstrato, a morte do outro amado (o 'tu') atinge o coração do ser-com-os-outros: rompe o espelho relacional em que nos reconhecíamos, expõe a precariedade de nossa própria existência e convoca o sobrevivente à tarefa ética de carregar a memória e reconstruir um mundo habitável."
    }
  ]);
})();
