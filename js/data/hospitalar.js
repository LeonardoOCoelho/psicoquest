(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  var q = (window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {});

  // =========================================================================
  // 1. FUNDAMENTOS DA PSICOLOGIA HOSPITALAR (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  q["hos-teoria-fundamentos"] = [
    {
      id: "hos-fund-01",
      difficulty: "facil",
      question: "Quem é reconhecida como a pioneira da Psicologia Hospitalar no Brasil por iniciar, na década de 1950, a atuação psicológica no Hospital das Clínicas da Faculdade de Medicina da USP (HC-FMUSP)?",
      options: [
        "Mathilde Neder.",
        "Nise da Silveira.",
        "Silvia Lane.",
        "Maria Helena Souza Patto."
      ],
      correctIndex: 0,
      explanation: "Mathilde Neder inaugurou em 1954 o acompanhamento psicológico na Clínica Ortopédica e Traumatológica do HC-FMUSP junto a pacientes cirúrgicos graves e crianças internadas, marco histórico fundador da Psicologia Hospitalar brasileira. Nise da Silveira é ícone da reforma psiquiátrica."
    },
    {
      id: "hos-fund-02",
      difficulty: "facil",
      question: "Qual é a tríade clássica que define o foco de intervenção do psicólogo no contexto hospitalar?",
      options: [
        "Diagnóstico biomédico, prescrição e alta.",
        "Paciente, família e equipe de saúde.",
        "Diretoria clínica, operadora e auditoria.",
        "Triagem inicial, psicoterapia longa e perícia."
      ],
      correctIndex: 1,
      explanation: "A Psicologia Hospitalar intervém simultaneamente na tríade paciente, família e equipe de saúde, pois o adoecimento e a hospitalização mobilizam afetos, papéis e tensões relacionais entre quem adoece, seus acompanhantes e os profissionais assistentes."
    },
    {
      id: "hos-fund-03",
      difficulty: "facil",
      question: "Em comparação ao consultório ambulatorial tradicional, qual característica é típica do setting na Psicologia Hospitalar?",
      options: [
        "Encontros rigidamente fixos de 50 minutos realizados em sala fechada sem interrupções externas.",
        "Atendimentos iniciados apenas mediante agendamento espontâneo prévio feito pelo próprio paciente.",
        "Flexibilidade espacial e temporal à beira do leito, sujeita às rotinas clínicas da enfermaria.",
        "Vedação ética de comunicação do psicólogo com familiares ou profissionais da equipe assistente."
      ],
      correctIndex: 2,
      explanation: "No hospital, o enquadre é móvel e adaptado à enfermaria, pronto-socorro ou UTI, exigindo construção de um 'setting interno' e manejo ético da privacidade possível diante de exames, medicações, visitas e oscilações clínicas."
    },
    {
      id: "hos-fund-04",
      difficulty: "facil",
      question: "Para Valdemar Augusto Angerami-Camon, um dos principais autores da Psicologia Hospitalar no Brasil, qual é o objetivo primordial da atuação do psicólogo no hospital?",
      options: [
        "Substituir o diagnóstico médico convencional por leituras psicossomáticas exclusivas da enfermidade.",
        "Assegurar a adesão silenciosa do paciente internado às regras administrativas e horários da unidade.",
        "Conduzir psicoterapia analítica de longa duração ao longo de todo o período de permanência no leito.",
        "Minimizar o sofrimento provocado pela doença e pela hospitalização, resgatando a subjetividade."
      ],
      correctIndex: 3,
      explanation: "Angerami-Camon define como propósito central da Psicologia Hospitalar a minimização do sofrimento decorrente do adoecimento e da internação, devolvendo ao paciente o lugar de sujeito singular diante da rotina tecnocientífica do hospital."
    },
    {
      id: "hos-fund-05",
      difficulty: "facil",
      question: "No Brasil, qual órgão regulamentou oficialmente a Psicologia Hospitalar como uma especialidade profissional da Psicologia, inicialmente por meio da Resolução nº 014/2000?",
      options: [
        "Conselho Federal de Psicologia (CFP).",
        "Conselho Federal de Medicina (CFM).",
        "Agência Nacional de Vigilância Sanitária (ANVISA).",
        "Associação Brasileira de Psiquiatria (ABP)."
      ],
      correctIndex: 0,
      explanation: "O Conselho Federal de Psicologia reconheceu a Psicologia Hospitalar como especialidade em 2000 (Resolução CFP nº 014/2000, posteriormente atualizada em normativas de títulos de especialista), refletindo a consolidação singular dessa área no país."
    },
    {
      id: "hos-fund-06",
      difficulty: "facil",
      question: "O que significa, no cotidiano hospitalar, o fenômeno da 'despersonalização' do paciente?",
      options: [
        "Suspensão temporária da autonomia civil do paciente em internações superiores a quinze dias seguidos.",
        "Redução do sujeito à doença ou ao número do leito, distanciando-o de sua identidade e autonomia.",
        "Transferência administrativa compulsória de enfermaria clínica geral para unidade psiquiátrica.",
        "Exame neurológico padronizado aplicado na admissão para rastrear alterações de orientação espacial."
      ],
      correctIndex: 1,
      explanation: "Ao vestir avental padronizado, afastar-se de objetos pessoais e ser referido como 'o leito 12' ou 'o infarto', o paciente sofre despersonalização institucional. A escuta psicológica atua para restituir nome, história, escolhas e dignidade ao sujeito."
    },
    {
      id: "hos-fund-07",
      difficulty: "facil",
      question: "Qual autora brasileira teve papel decisivo na estruturação do serviço de Psicologia do InCor-HCFMUSP e escreveu obras de referência como 'Princípios para a prática da psicologia clínica em hospitais'?",
      options: [
        "Ecléa Bosi.",
        "Ana Mercês Bock.",
        "Bellkiss Wilma Romano.",
        "Bader Burihan Sawaia."
      ],
      correctIndex: 2,
      explanation: "Bellkiss Wilma Romano liderou serviços pioneiros no HC-FMUSP e no Instituto do Coração (InCor), sistematizando referências técnicas, éticas e institucionais centrais para a Psicologia Hospitalar brasileira. Ecléa Bosi, Ana Bock e Bader Sawaia são referências da Psicologia Social."
    },
    {
      id: "hos-fund-08",
      difficulty: "facil",
      question: "Na rotina de um hospital geral, o que caracteriza a 'busca ativa' realizada pelo psicólogo?",
      options: [
        "Contato telefônico administrativo com usuários que faltaram a consultas ambulatoriais agendadas.",
        "Levantamento farmacológico de psicotrópicos disponíveis nas farmácias satélites das enfermarias.",
        "Aplicação rotineira de testes projetivos em todos os familiares acompanhantes durante o horário de visita.",
        "Visita proativa aos leitos e participação em passagens de plantão para detectar demandas precocemente."
      ],
      correctIndex: 3,
      explanation: "Diferentemente do consultório onde o paciente procura espontaneamente terapia, no hospital a busca ativa (visitas aos leitos e participação em rounds/passagens de plantão) permite identificar sofrimento emocional precocemente sem aguardar apenas pedidos formais."
    },
    {
      id: "hos-fund-09",
      difficulty: "medio",
      question: "De acordo com a Resolução CFP nº 01/2009 (alterada pela Res. CFP nº 05/2010), o que o psicólogo deve registrar no prontuário multiprofissional compartilhado do hospital?",
      options: [
        "Somente informações estritamente necessárias ao cuidado em equipe, preservando segredos íntimos.",
        "Transcrição fiel de falas, sonhos e conflitos familiares íntimos relatados na sessão à beira-leito.",
        "Nenhuma anotação clínica, pois o sigilo profissional veda qualquer evolução em prontuário comum.",
        "Exclusivamente o código diagnóstico psiquiátrico sem descrever impressões funcionais ou condutas."
      ],
      correctIndex: 0,
      explanation: "A normativa do CFP (Res. 01/2009) separa o prontuário multiprofissional — onde se registra apenas o estritamente necessário para subsidiar o cuidado integral da equipe — do registro documental restrito ao psicólogo, que resguarda dados sigilosos detalhados."
    },
    {
      id: "hos-fund-10",
      difficulty: "medio",
      question: "Qual distinção conceitual é apontada por autores brasileiros (como Castro e Bornholdt) entre Psicologia da Saúde e Psicologia Hospitalar?",
      options: [
        "A Psicologia da Saúde limita-se a clínicas privadas; a Psicologia Hospitalar existe apenas no SUS.",
        "A Psicologia da Saúde abrange todos os níveis; a Hospitalar foca especificamente o contexto terciário.",
        "A Psicologia Hospitalar veda pesquisas científicas; a Psicologia da Saúde veda atendimentos clínicos.",
        "Os dois termos são adotados como sinônimos exatos nos currículos europeus e norte-americanos."
      ],
      correctIndex: 1,
      explanation: "Castro e Bornholdt (2004) destacam que, internacionalmente, utiliza-se 'Psicologia da Saúde' englobando promoção, prevenção e os três níveis de atenção; no Brasil, consolidou-se historicamente a 'Psicologia Hospitalar' voltada às especificidades da assistência hospitalar."
    },
    {
      id: "hos-fund-11",
      difficulty: "medio",
      question: "Como Alfredo Simonetti sintetiza o objeto de trabalho da Psicologia Hospitalar em 'Manual de Psicologia Hospitalar: o mapa da doença'?",
      options: [
        "A remissão biológica direta de doenças orgânicas crônicas por meio de sugestão hipnótica.",
        "A gestão administrativa de giro de leitos de alta complexidade e protocolos de internação.",
        "Os aspectos psicológicos em torno do adoecimento e a subjetividade mobilizada pela doença.",
        "A substituição integral do serviço social nas rotinas de desospitalização e alta segura."
      ],
      correctIndex: 2,
      explanation: "Alfredo Simonetti define a Psicologia Hospitalar não como tratamento da doença orgânica em si, mas como o cuidado aos aspectos psicológicos e à subjetividade em torno do adoecimento, da hospitalização e do tratamento."
    },
    {
      id: "hos-fund-12",
      difficulty: "medio",
      question: "Qual é a diferença fundamental entre trabalho multidisciplinar e trabalho interdisciplinar no ambiente hospitalar?",
      options: [
        "No multidisciplinar atuam apenas médicos; no interdisciplinar atuam enfermeiros e psicólogos.",
        "No multidisciplinar compartilha-se prontuário eletrônico; no interdisciplinar usam-se pastas separadas.",
        "No interdisciplinar todos os profissionais exercem funções técnicas idênticas sem fronteiras.",
        "No multidisciplinar saberes operam em paralelo; no interdisciplinar há diálogo e projeto conjunto."
      ],
      correctIndex: 3,
      explanation: "Na multidisciplinaridade diversas áreas atendem o mesmo usuário de forma justaposta e isolada; na interdisciplinaridade existe interlocução recíproca, troca de saberes e construção articulada do projeto terapêutico, respeitando cada núcleo profissional."
    },
    {
      id: "hos-fund-13",
      difficulty: "medio",
      question: "Por que a transposição mecânica do modelo clínico tradicional de consultório para o hospital é amplamente criticada na literatura da área?",
      options: [
        "Porque o hospital traz demandas agudas, prazos incertos e terceiros, exigindo clínica focal situada.",
        "Porque abordagens psicodinâmicas, cognitivas ou fenomenológicas são proibidas em ambiente hospitalar.",
        "Porque pessoas hospitalizadas perdem temporariamente a capacidade cognitiva de formar vínculo clínico.",
        "Porque o consultório tradicional depende exclusivamente de acompanhamento psiquiátrico simultâneo."
      ],
      correctIndex: 0,
      explanation: "Autores como Bellkiss Romano, Angerami-Camon e Simonetti mostram que importar rigidamente o contrato de consultório para a enfermaria gera isolamento institucional; a clínica hospitalar exige rigor teórico aliado à flexibilidade de enquadre e foco situacional."
    },
    {
      id: "hos-fund-14",
      difficulty: "medio",
      question: "Em uma enfermaria coletiva com quatro leitos, um paciente começa a chorar e a relatar conflitos conjugais íntimos desencadeados pela internação. Qual manejo técnico-ético do setting é mais adequado?",
      options: [
        "Interromper o paciente de imediato explicando que temas afetivos conjugais não cabem no hospital.",
        "Otimizar a privacidade possível (biombo, tom de voz ou sala reservada) sem invalidar o sofrimento.",
        "Convidar os demais pacientes da enfermaria a comentarem o relato formando um grupo espontâneo.",
        "Solicitar ao técnico de enfermagem que registre a narrativa conjugal no prontuário para a equipe."
      ],
      correctIndex: 1,
      explanation: "Diante da arquitetura coletiva da enfermaria, o psicólogo protege a dignidade e o sigilo manejando o ambiente possível (cortinas/biombos, ajuste do tom de voz, deslocamento para sala privativa se houver condição clínica) mantendo postura acolhedora."
    },
    {
      id: "hos-fund-15",
      difficulty: "medio",
      question: "Sobre o papel do acompanhante/familiar no hospital, qual afirmação reflete a prática da Psicologia Hospitalar?",
      options: [
        "O familiar deve permanecer fora da enfermaria para não interferir emocionalmente na evolução clínica.",
        "O acompanhante cumpre função apenas burocrática de assinar autorizações na admissão hospitalar.",
        "A família também sofre com a internação, sendo simultaneamente alvo de cuidado e parceira clínica.",
        "O psicólogo hospitalar só pode escutar acompanhantes mediante determinação judicial específica."
      ],
      correctIndex: 2,
      explanation: "A doença grave desorganiza papéis, rotinas e finanças da família. Acolher os familiares alivia angústias, reduz atritos com a equipe assistencial e potencializa a família como rede protetiva para o paciente."
    },
    {
      id: "hos-fund-16",
      difficulty: "medio",
      question: "Quando o trabalho pioneiro de Mathilde Neder começou no HC-FMUSP em 1954, qual era o contexto clínico específico de sua atuação inicial?",
      options: [
        "Ambulatório exclusivo de cirurgias estéticas reparadoras para pacientes adultos particulares.",
        "Departamento de medicina esportiva voltado à preparação psicológica de atletas olímpicos.",
        "Banco de sangue hospitalar com triagem emocional sistemática de doadores voluntários.",
        "Clínica Ortopédica e Traumatológica acompanhando cirurgias de coluna e crianças em reabilitação."
      ],
      correctIndex: 3,
      explanation: "Em 1954, Mathilde Neder iniciou seu trabalho na Clínica Ortopédica e Traumatológica do HC-FMUSP acompanhando pacientes com lesões medulares e crianças em pré e pós-operatório (como sequelas de poliomielite), inaugurando a inserção psicológica hospitalar no Brasil."
    },
    {
      id: "hos-fund-17",
      difficulty: "dificil",
      question: "Um paciente internado confidencia em atendimento psicológico um segredo familiar grave sem impacto na conduta clínica nem risco iminente a si ou terceiros. A médica pede que o psicólogo lance o relato completo no prontuário eletrônico. Qual conduta respeita a ética profissional?",
      options: [
        "Preservar o segredo, evoluir no prontuário só dados funcionais pertinentes e guardar detalhes à parte.",
        "Registrar todo o segredo no prontuário comum, pois a chefia médica prevalece sobre o sigilo local.",
        "Omitir qualquer registro de atendimento psicológico para não deixar rastros no prontuário digital.",
        "Contar o segredo apenas verbalmente na passagem de plantão para evitar deixá-lo documentado por escrito."
      ],
      correctIndex: 0,
      explanation: "Pelo Código de Ética do Psicólogo (art. 6º) e pela Resolução CFP nº 01/2009, tanto nas evoluções escritas quanto nas discussões verbais em equipe devem constar apenas informações estritamente necessárias ao cuidado conjunto, preservando a intimidade em registro privativo."
    },
    {
      id: "hos-fund-18",
      difficulty: "dificil",
      question: "No debate sobre a identidade institucional da Psicologia Hospitalar, o que caracteriza o risco de o psicólogo assumir o lugar de 'bombeiro institucional' ou 'apaziguador'?",
      options: [
        "Integrar brigadas preventivas de segurança física e planos de evacuação de enfermarias.",
        "Atender acriticamente pedidos para silenciar pacientes questionadores sem escutar falhas do serviço.",
        "Realizar atendimentos de crise aguda exclusivamente em prontos-socorros públicos de alta demanda.",
        "Participar de comitês permanentes de bioética, humanização e segurança do paciente no hospital."
      ],
      correctIndex: 1,
      explanation: "Quando o psicólogo aceita o papel de 'apagar incêndios' para domesticar queixas legítimas ou enquadrar pacientes às conveniências da rotina, perde a escuta crítica do sofrimento e reforça práticas institucionais adoecedoras."
    },
    {
      id: "hos-fund-19",
      difficulty: "dificil",
      question: "De acordo com a Política Nacional de Humanização (PNH/HumanizaSUS), como a Clínica Ampliada dialoga com o trabalho do psicólogo no hospital?",
      options: [
        "Propõe expandir apenas a oferta de leitos cirúrgicos e estender o tempo médio de permanência.",
        "Determina que o psicólogo substitua o médico na definição de prescrições e altas hospitalares.",
        "Desloca o foco exclusivo da doença para o sujeito concreto em seu contexto via PTS interdisciplinar.",
        "Restringe o atendimento psicológico às unidades básicas, retirando o psicólogo do hospital geral."
      ],
      correctIndex: 2,
      explanation: "A Clínica Ampliada (PNH/SUS) supera o reducionismo biomédico ao colocar no centro o sujeito em sua singularidade histórica e social, articulando múltiplos saberes na construção do Projeto Terapêutico Singular (PTS) e na corresponsabilização do cuidado."
    },
    {
      id: "hos-fund-20",
      difficulty: "dificil",
      question: "Em termos de gestão do tempo e objetivos clínicos, por que o atendimento psicológico hospitalar é frequentemente descrito como uma clínica da 'urgência subjetiva' e do 'tempo lógico'?",
      options: [
        "Porque diretrizes do Ministério da Saúde limitam cada intervenção psicológica hospitalar a dez minutos.",
        "Porque a atuação do psicólogo hospitalar limita-se a situações de parada cardiorrespiratória aguda.",
        "Porque a internação impede eticamente qualquer escuta que mencione a história biográfica do sujeito.",
        "Porque a alta, transferência ou óbito podem encerrar o contato, tornando cada encontro potencialmente único."
      ],
      correctIndex: 3,
      explanation: "No hospital não há garantia de meses de terapia: o quadro pode mudar ou a alta ocorrer no dia seguinte. Por isso cada atendimento busca ter início, desenvolvimento e fechamento possíveis, acompanhando o tempo subjetivo de elaboração da ruptura."
    },
    {
      id: "hos-fund-21",
      difficulty: "dificil",
      question: "Ao diferenciar 'iatrogenia institucional' de 'iatrogenia clínica direta', qual situação ilustra tipicamente a dimensão institucional do sofrimento no hospital?",
      options: [
        "Rotinas rígidas, privação de sono por ruídos, falta de explicação e afastamento de acompanhantes.",
        "Reação alérgica cutânea imprevisível após administração correta de um antibiótico venoso.",
        "Evolução biológica esperada de uma doença neurodegenerativa rara de curso progressivo.",
        "Solicitação esclarecida de alta hospitalar após estabilização clínica comprovada em exames."
      ],
      correctIndex: 0,
      explanation: "A iatrogenia institucional deriva da própria organização impessoal e rígida do hospital (barulho noturno, desinformação, perda de privacidade, restrição arbitrária de vínculos), que agrava sofrimento psíquico, delirium e recusa ao tratamento."
    },
    {
      id: "hos-fund-22",
      difficulty: "dificil",
      question: "Segundo a Resolução CFP nº 01/2009, como deve ocorrer a guarda e o acesso ao registro documental específico (não integrado ao prontuário multiprofissional) mantido pelo psicólogo hospitalar?",
      options: [
        "Permanecer disponível no balcão do posto de enfermagem para consulta rápida de qualquer plantonista.",
        "Ficar sob guarda sigilosa do psicólogo/serviço por no mínimo cinco anos, assegurando acesso ético ao usuário.",
        "Ser descartado e destruído imediatamente no momento da alta para evitar vazamentos digitais.",
        "Ser remetido integralmente por cópia à operadora do plano de saúde para auditoria de contas."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 01/2009 exige que o registro documental privativo fique em local seguro que garanta sigilo, com arquivamento mínimo de 5 anos, preservando o direito de acesso do usuário conforme os parâmetros éticos vigentes."
    },
    {
      id: "hos-fund-23",
      difficulty: "dificil",
      question: "Por que a inserção histórica da Psicologia Hospitalar no Brasil precedeu a própria regulamentação da profissão de psicólogo em 1962?",
      options: [
        "Porque o SUS foi instituído em 1945 com obrigatoriedade de concursos hospitalares de Psicologia.",
        "Porque as faculdades de medicina substituíram integralmente a psiquiatria hospitalar nos anos 1950.",
        "Porque especialistas em Psicologia Clínica, como Mathilde Neder (1954), já atuavam em hospitais-escola.",
        "Porque convênios norte-americanos exigiram psicólogos em hospitais brasileiros na década de 1930."
      ],
      correctIndex: 2,
      explanation: "Antes mesmo da Lei nº 4.119/1962 que regulamentou a Psicologia no Brasil, pioneiras como Mathilde Neder (1954, HC-FMUSP) e Aydil Macedo de Queiroz já atuavam em equipes cirúrgicas e pediátricas de hospitais-escola."
    },
    {
      id: "hos-fund-24",
      difficulty: "dificil",
      question: "Em discussões sobre transdisciplinaridade no hospital de alta complexidade, o que diferencia a postura transdisciplinar da mera troca de pareceres entre especialidades?",
      options: [
        "Extinção dos limites dos conselhos de classe para que todos prescrevam medicações livremente.",
        "Subordinação formal das condutas psicológicas às metas administrativas da hotelaria local.",
        "Emprego de jargões herméticos no prontuário para preservar o monopólio de cada especialidade.",
        "Construção de referencial ético-clínico compartilhado na integralidade, mantendo núcleos específicos."
      ],
      correctIndex: 3,
      explanation: "Na transdisciplinaridade, as fronteiras rígidas são atravessadas por um projeto ético-clínico comum voltado à complexidade do sujeito, promovendo diálogo profundo sem diluir as atribuições técnicas e legais específicas de cada profissão."
    }
  ];

  // =========================================================================
  // 2. MODELOS DE AVALIAÇÃO, COPING E SAÚDE (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  q["hos-teoria-modelos"] = [
    {
      id: "hos-mod-01",
      difficulty: "facil",
      question: "Quem propôs, em 1977, o Modelo Biopsicossocial como alternativa crítica ao reducionismo do modelo biomédico tradicional?",
      options: [
        "George Engel.",
        "Burrhus Skinner.",
        "Carl Gustav Jung.",
        "Jean Piaget."
      ],
      correctIndex: 0,
      explanation: "Em artigo clássico na revista Science (1977), George Engel formulou o Modelo Biopsicossocial, propondo integrar determinantes biológicos, psicológicos e socioculturais na compreensão do adoecimento e do cuidado em saúde."
    },
    {
      id: "hos-mod-02",
      difficulty: "facil",
      question: "Na Teoria Transacional do Estresse e Enfrentamento de Richard Lazarus e Susan Folkman (1984), o que é 'coping' (enfrentamento)?",
      options: [
        "Traço constitucional fixo de personalidade avaliado exclusivamente durante a primeira infância.",
        "Esforços cognitivos e comportamentais dinâmicos para lidar com demandas que excedem recursos.",
        "Negação defensiva permanente e rígida de qualquer sintoma físico grave em doenças crônicas.",
        "Resposta reflexa neuromuscular automática disparada diante de estímulos dolorosos intensos."
      ],
      correctIndex: 1,
      explanation: "Para Lazarus e Folkman (1984), o coping não é traço estático, mas um processo dinâmico e contextual que reúne esforços cognitivos e comportamentais constantemente ajustados frente a demandas avaliadas como estressoras."
    },
    {
      id: "hos-mod-03",
      difficulty: "facil",
      question: "Quais são as duas grandes categorias clássicas de estratégias de enfrentamento (coping) propostas por Lazarus e Folkman?",
      options: [
        "Coping consciente e coping subliminar.",
        "Coping farmacológico e coping cirúrgico.",
        "Coping focado no problema e focado na emoção.",
        "Coping hereditário e coping institucional."
      ],
      correctIndex: 2,
      explanation: "Lazarus e Folkman distinguiram o coping focado no problema (esforços diretos para modificar ou manejar o estressor) do coping focado na emoção (regulação do sofrimento afetivo gerado pela situação). Ambos são complementares."
    },
    {
      id: "hos-mod-04",
      difficulty: "facil",
      question: "O que estuda a Psiconeuroimunologia no contexto da saúde e da Psicologia Hospitalar?",
      options: [
        "Exclusivamente a anatomia microscópica dos nervos periféricos em estudos pós-morte.",
        "A aplicação isolada de escalas de inteligência geral em pacientes com alergias sazonais.",
        "A logística administrativa de estoque e distribuição de vacinas na rede hospitalar pública.",
        "As interações bidirecionais entre processos psicológicos e sistemas nervoso, endócrino e imune."
      ],
      correctIndex: 3,
      explanation: "A psiconeuroimunologia (Ader, Cohen, Kiecolt-Glaser) investiga vias bidirecionais pelas quais estresse, emoções e suporte social modulam respostas neuroendócrinas e imunes — e como citocinas inflamatórias influenciam humor e comportamento."
    },
    {
      id: "hos-mod-05",
      difficulty: "facil",
      question: "Em Psicologia Hospitalar, o que caracteriza o 'coping focado no problema' em um paciente recém-diagnosticado com diabetes?",
      options: [
        "Buscar informação confiável, aprender a medir a glicemia e organizar horários de medicação.",
        "Evitar pensar no diagnóstico médico e descartar as receitas entregues durante a alta.",
        "Atribuir o adoecimento apenas ao azar ou destino sem alterar rotinas alimentares prévias.",
        "Isolar-se emocionalmente em silêncio sem dialogar com familiares nem com a equipe clínica."
      ],
      correctIndex: 0,
      explanation: "O coping focado no problema envolve busca ativa de informações, resolução de obstáculos práticos e aquisição de habilidades concretas de autocuidado voltadas a manejar diretamente a fonte do estresse."
    },
    {
      id: "hos-mod-06",
      difficulty: "facil",
      question: "Na literatura da OMS sobre doenças crônicas, por que o conceito de 'adesão ao tratamento' (adherence) é preferido ao termo 'obediência' (compliance)?",
      options: [
        "Porque 'adesão' autoriza suspender medicações de modo unilateral sempre que o paciente desejar.",
        "Porque 'adesão' pressupõe participação ativa, entendimento e acordo colaborativo — não submissão.",
        "Porque o termo 'obediência' aplica-se somente ao acompanhamento de crianças em pediatria.",
        "Porque o conceito de 'adesão' restringe-se exclusivamente a procedimentos cirúrgicos urgentes."
      ],
      correctIndex: 1,
      explanation: "A OMS (2003) recomenda 'adherence' (adesão) por enfatizar corresponsabilização, compreensão e pactuação ativa entre paciente e equipe de saúde, superando a relação vertical implícita em 'compliance' (obediência passiva)."
    },
    {
      id: "hos-mod-07",
      difficulty: "facil",
      question: "No Modelo de Crenças em Saúde (Health Belief Model), qual fator contribui para que uma pessoa adote um comportamento preventivo ou terapêutico?",
      options: [
        "Acreditar que possui imunidade pessoal garantida contra complicações clínicas futuras.",
        "Desconhecer completamente a gravidade da condição e os benefícios esperados do tratamento.",
        "Perceber suscetibilidade, gravidade e que os benefícios da ação superam barreiras percebidas.",
        "Possuir histórico repetido de internações involuntárias em serviços de pronto atendimento."
      ],
      correctIndex: 2,
      explanation: "No Modelo de Crenças em Saúde (Rosenstock; Becker), a decisão de agir em saúde depende da suscetibilidade percebida, gravidade percebida, balanço entre benefícios e barreiras, autoeficácia e pistas para a ação."
    },
    {
      id: "hos-mod-08",
      difficulty: "facil",
      question: "No ambiente hospitalar, qual é a principal finalidade da avaliação psicológica situacional inicial realizada junto ao paciente internado?",
      options: [
        "Redigir um laudo definitivo de personalidade estruturado por extensa bateria de testes longos.",
        "Substituir o diagnóstico clínico-laboratorial conduzido pela equipe médica assistente da ala.",
        "Avaliar critérios financeiros para definir cobertura contratual junto à operadora de saúde.",
        "Compreender vivência do adoecimento, recursos de coping, rede de apoio e demandas imediatas."
      ],
      correctIndex: 3,
      explanation: "A avaliação psicológica hospitalar é dinâmica, breve e situada: investiga como o sujeito interpreta a doença, seu estado afetivo, estratégias de enfrentamento, suporte social e prioridades de cuidado imediato."
    },
    {
      id: "hos-mod-09",
      difficulty: "medio",
      question: "Alfredo Simonetti propõe quatro eixos para o diagnóstico psicológico no hospital ('mapa da doença'). Quais são eles?",
      options: [
        "Diagnóstico reacional, diagnóstico médico, diagnóstico situacional e diagnóstico transferencial.",
        "Diagnóstico genético, diagnóstico financeiro, diagnóstico laboral e diagnóstico educacional.",
        "Diagnóstico neurológico, diagnóstico fisioterápico, diagnóstico nutricional e farmacológico.",
        "Diagnóstico inconsciente, diagnóstico arquetípico, diagnóstico comportamental e estatístico."
      ],
      correctIndex: 0,
      explanation: "Em 'Manual de Psicologia Hospitalar', Simonetti organiza a avaliação em quatro eixos integrados: reacional (posição frente à doença), médico (quadro orgânico), situacional (vida e rede) e transferencial (relação com equipe e psicólogo)."
    },
    {
      id: "hos-mod-10",
      difficulty: "medio",
      question: "No modelo de Lazarus e Folkman, qual é a diferença entre avaliação cognitiva primária e avaliação cognitiva secundária diante de um diagnóstico hospitalar?",
      options: [
        "A primária é feita pelo médico na triagem; a secundária é conduzida pelo psicólogo na ala.",
        "Na primária avalia-se ameaça, perda ou desafio; na secundária avaliam-se recursos disponíveis.",
        "A primária ocorre somente em doenças agudas; a secundária aparece só em quadros crônicos.",
        "Na primária medem-se sintomas corporais; na secundária calculam-se custos da internação."
      ],
      correctIndex: 1,
      explanation: "Na teoria transacional (Lazarus & Folkman), a avaliação primária julga o impacto do evento para o bem-estar (dano/perda, ameaça ou desafio), e a avaliação secundária examina quais recursos internos e externos existem para enfrentá-lo."
    },
    {
      id: "hos-mod-11",
      difficulty: "medio",
      question: "De acordo com a teoria de Lazarus e Folkman, quando o coping focado na emoção tende a ser especialmente adaptativo no contexto hospitalar?",
      options: [
        "Nunca, pois estudos indicam que apenas estratégias focadas no problema trazem alívio real.",
        "Exclusivamente quando o paciente possui alto controle direto sobre a causa biológica do quadro.",
        "Em situações de baixa controlabilidade imediata (aguardar biópsia ou perda), regulando afetos.",
        "Apenas quando o paciente decide suspender definitivamente todos os procedimentos prescritos."
      ],
      correctIndex: 2,
      explanation: "Pela hipótese de ajuste (goodness of fit), nenhuma estratégia é intrinsecamente superior em qualquer cena: quando há baixo controle imediato (esperar resultado de exame, lidar com sequela irreversível), o coping focado na emoção é altamente protetor."
    },
    {
      id: "hos-mod-12",
      difficulty: "medio",
      question: "Por que a Escala Hospitalar de Ansiedade e Depressão (HADS), desenvolvida por Zigmond e Snaith (1983), é amplamente utilizada em hospitais gerais?",
      options: [
        "Porque substitui integralmente a entrevista clínica em avaliações de risco agudo de suicídio.",
        "Porque foi projetada para rastrear exclusivamente sintomas neurológicos de demência vascular.",
        "Porque possui padronização restrita a crianças menores de cinco anos em enfermaria pediátrica.",
        "Porque exclui sintomas somáticos (fadiga, insônia, apetite) que se confundem com a doença física."
      ],
      correctIndex: 3,
      explanation: "Zigmond e Snaith criaram a HADS (14 itens) retirando sintomas vegetativos/somáticos comuns em doenças médicas e internações, concentrando-se em indicadores afetivo-cognitivos (anedonia, tensão, apreensão) para reduzir falsos positivos."
    },
    {
      id: "hos-mod-13",
      difficulty: "medio",
      question: "No eixo 'diagnóstico reacional' proposto por Alfredo Simonetti, quais são as quatro posições típicas com que o paciente reage ao adoecimento?",
      options: [
        "Negação, revolta, depressão e enfrentamento.",
        "Euforia, mania, paranoia e catatonia.",
        "Submissão, agressividade, fuga e silenciamento.",
        "Choque, barganha, ilusão e esquecimento."
      ],
      correctIndex: 0,
      explanation: "Simonetti propõe quatro posições reacionais dinâmicas (não rígidas nem sequenciais) — negação, revolta, depressão e enfrentamento — que ajudam o psicólogo a ajustar sua escuta e manejo ao momento vivido pelo paciente."
    },
    {
      id: "hos-mod-14",
      difficulty: "medio",
      question: "No Modelo de Autorregulação do Senso Comum de Howard Leventhal, quais dimensões estruturam a representação cognitiva que o paciente constrói sobre sua doença?",
      options: [
        "Apenas a nomenclatura científica da enfermidade e o custo financeiro da medicação.",
        "Identidade (rótulo/sintomas), causa, linha do tempo, consequências e controlabilidade/cura.",
        "Exclusivamente o parecer prognóstico emitido pelo chefe clínico da enfermaria.",
        "Somente lembranças afetivas precoces formadas durante os dois primeiros anos de vida."
      ],
      correctIndex: 1,
      explanation: "Para Howard Leventhal, pacientes constroem modelos mentais ('senso comum') sobre identidade, causa, duração (aguda/crônica/cíclica), consequências e controle da doença — crenças que orientam diretamente adesão e autocuidado."
    },
    {
      id: "hos-mod-15",
      difficulty: "medio",
      question: "De acordo com a Organização Mundial da Saúde (OMS), a não adesão ao tratamento em doenças crônicas é um fenômeno multidimensional determinado por cinco conjuntos de fatores. Qual alternativa descreve corretamente essa visão?",
      options: [
        "Decorre exclusivamente de falta de força de vontade ou baixo nível educacional do paciente.",
        "Resulta apenas do valor comercial dos medicamentos prescritos fora da farmácia hospitalar.",
        "Articula fatores socioeconômicos, equipe/sistema, doença, complexidade da terapia e paciente.",
        "Manifesta-se somente em pacientes portadores de transtornos psicóticos crônicos sem suporte."
      ],
      correctIndex: 2,
      explanation: "O relatório da OMS sobre adesão supera a culpabilização do paciente, demonstrando cinco dimensões interdependentes: fatores socioeconômicos, sistema e equipe de saúde, condição clínica, complexidade do regime terapêutico e fatores ligados ao paciente."
    },
    {
      id: "hos-mod-16",
      difficulty: "medio",
      question: "Como o estresse psicológico crônico afeta o organismo segundo achados consolidados da psiconeuroimunologia?",
      options: [
        "Interrompe de modo definitivo a secreção fisiológica de cortisol pelo córtex suprarrenal.",
        "Acelera beneficamente a velocidade de cicatrização de feridas cirúrgicas pós-operatórias.",
        "Bloqueia toda comunicação bioquímica entre sistema nervoso central e células imunológicas.",
        "Mantém ativação do eixo HPA e simpático, desregulando resposta imune e atrasando cicatrização."
      ],
      correctIndex: 3,
      explanation: "Pesquisas clássicas de Janice Kiecolt-Glaser e colaboradores demonstraram que o estresse crônico altera a dinâmica de cortisol e catecolaminas, eleva citocinas pró-inflamatórias, reduz resposta vacinal e retarda a cicatrização de feridas."
    },
    {
      id: "hos-mod-17",
      difficulty: "dificil",
      question: "No modelo de George Engel (1977), qual base epistemológica sustenta o Modelo Biopsicossocial ao explicar a interdependência entre níveis celulares, orgânicos, psicológicos e socioculturais?",
      options: [
        "Teoria Geral dos Sistemas, em que mudanças num nível hierárquico repercutem nos demais.",
        "Dualismo cartesiano rigoroso, separando a mente subjetiva imaterial da mecânica corporal.",
        "Positivismo lógico estrito, reduzindo vivências subjetivas a reações bioquímicas lineares.",
        "Determinismo sociológico absoluto, negando o peso de variáveis genéticas e fisiológicas."
      ],
      correctIndex: 0,
      explanation: "Engel ancorou o Modelo Biopsicossocial na Teoria Geral dos Sistemas (Ludwig von Bertalanffy), concebendo uma hierarquia integrada de sistemas — de moléculas e órgãos até pessoa, família e cultura — em causalidade circular."
    },
    {
      id: "hos-mod-18",
      difficulty: "dificil",
      question: "Um paciente hipertenso internado por crise grave relata: 'Não tenho nada sério porque não sinto dor; tomo o remédio só quando a nuca pesa.' À luz do Modelo de Autorregulação de Leventhal, qual intervenção é mais pertinente?",
      options: [
        "Desconsiderar a fala do paciente e entregar um folheto técnico com mecanismos farmacológicos.",
        "Explorar sua representação sintomática/episódica e pactuar psicoeducação sobre o curso crônico.",
        "Diagnosticar delírio somático estruturado e solicitar interconsulta psiquiátrica emergencial.",
        "Alertar dramaticamente sobre risco imediato de morte súbita para gerar obediência pelo medo."
      ],
      correctIndex: 1,
      explanation: "Pacientes usam frequentemente a heurística sintoma-doença (representações equivocadas de identidade e linha do tempo no modelo de Leventhal). Trabalhar dialogicamente essa crença sem julgamento melhora a adesão muito mais do que ameaças."
    },
    {
      id: "hos-mod-19",
      difficulty: "dificil",
      question: "Sobre o construto de 'Lócus de Controle da Saúde' (Wallston et al.), qual perfil tende a apresentar maiores dificuldades de adesão ativa ao autocuidado após a alta hospitalar?",
      options: [
        "Lócus interno elevado articulado a relação colaborativa aberta com a equipe multiprofissional.",
        "Lócus moderado em 'outros poderosos' facilitando seguimento de orientações claras em fases agudas.",
        "Predomínio acentuado de lócus externo no acaso/destino ('será como tiver que ser'), com fatalismo.",
        "Autoeficácia elevada aliada à percepção clara de benefícios práticos da dieta e da medicação."
      ],
      correctIndex: 2,
      explanation: "Na escala multidimensional de Wallston (MHLC), o forte predomínio de lócus externo atribuído ao acaso/destino reduz a percepção de que ações pessoais modificam o curso da saúde, desestimulando prevenção e autocuidado contínuo."
    },
    {
      id: "hos-mod-20",
      difficulty: "dificil",
      question: "Na avaliação do Coping Religioso-Espiritual (CRE) em pacientes hospitalizados (Pargament), qual exemplo caracteriza 'coping religioso negativo', frequentemente associado a maior sofrimento psíquico?",
      options: [
        "Buscar conforto emocional e sentido na oração mantendo parceria ativa com o tratamento clínico.",
        "Receber suporte afetivo e prático da comunidade religiosa durante a recuperação pós-cirúrgica.",
        "Ressignificar a passagem pela doença como oportunidade para revisar prioridades existenciais.",
        "Interpretar a doença como castigo divino merecido ou sentir-se abandonado por Deus com culpa."
      ],
      correctIndex: 3,
      explanation: "Kenneth Pargament distingue CRE positivo (parceria espiritual, busca de sentido e apoio comunitário) de CRE negativo (punição divina, desamparo ou conflito espiritual), este último associado a maior depressão, ansiedade e pior qualidade de vida."
    },
    {
      id: "hos-mod-21",
      difficulty: "dificil",
      question: "Um cardiopata tabagista internado após infarto afirma: 'Sei que fumar faz mal, mas não tenho certeza se consigo parar; o cigarro é meu único alívio do estresse.' Segundo Prochaska & DiClemente e a Entrevista Motivacional, em que estágio ele está e qual postura adotar?",
      options: [
        "Contemplação (ambivalência); empatia sem confronto, explorar prós/contras e reforçar autoeficácia.",
        "Ação consolidada; exigir assinatura imediata de um termo punitivo de abstinência permanente.",
        "Manutenção estável; encerrar o acompanhamento psicológico dando o hábito tabágico por superado.",
        "Pré-contemplação rígida; aplicar advertências morais enfáticas para despertar culpa imediata."
      ],
      correctIndex: 0,
      explanation: "No Modelo Transteórico (Prochaska & DiClemente), reconhecer o problema mantendo dúvida sobre mudar caracteriza a Contemplação. A Entrevista Motivacional (Miller & Rollnick) trabalha a ambivalência com empatia, evitando o 'reflexo de consertar' confrontativo."
    },
    {
      id: "hos-mod-22",
      difficulty: "dificil",
      question: "Em Psiconeuroimunologia, qual experimento clássico de Robert Ader e Nicholas Cohen (1975) forneceu a primeira demonstração experimental robusta de que o sistema imunológico pode ser modulado por aprendizagem comportamental?",
      options: [
        "Avaliação de percepção de profundidade visual em bebês expostos ao aparato do abismo visual.",
        "Condicionamento em ratos pareando sacarina a imunossupressor, até a sacarina sozinha suprimir.",
        "Estudo experimental sobre obediência à autoridade mediante administração simulada de choques.",
        "Registro polissonográfico de voluntários submetidos à privação seletiva prolongada de sono REM."
      ],
      correctIndex: 1,
      explanation: "Ader e Cohen (1975) demonstraram que, após parear água com sacarina à ciclofosfamida (imunossupressor), a apresentação isolada da sacarina produzia imunossupressão condicionada — inaugurando experimentalmente a psiconeuroimunologia moderna."
    },
    {
      id: "hos-mod-23",
      difficulty: "dificil",
      question: "No eixo 'diagnóstico transferencial' de Simonetti, qual fenômeno o psicólogo analisa durante a internação hospitalar?",
      options: [
        "O intervalo de tempo de transferência em ambulância entre unidades de urgência e hospitais.",
        "A velocidade farmacocinética de absorção de analgésicos venosos administrados em enfermaria.",
        "Como o paciente atualiza padrões afetivos no vínculo com equipe, hospital e psicólogo.",
        "O repasse contábil de informações clínicas entre o serviço hospitalar e o sistema público."
      ],
      correctIndex: 2,
      explanation: "No diagnóstico transferencial (Simonetti), analisa-se como o paciente transfere expectativas, desconfianças, hostilidades ou demandas regressivas para a equipe e o psicólogo — ajudando o time a compreender reações difíceis sem responder contratransferencialmente com rejeição."
    },
    {
      id: "hos-mod-24",
      difficulty: "dificil",
      question: "Por que a literatura em Psicologia Hospitalar alerta contra o uso acrítico da palavra 'negação' para desqualificar qualquer recusa ou dúvida do paciente diante do diagnóstico?",
      options: [
        "Porque o conceito de mecanismo de defesa da negação foi descartado pela psicologia clínica.",
        "Porque a presença de negação exige legalmente internação psiquiátrica involuntária imediata.",
        "Porque pacientes hospitalizados deixam de empregar defesas psíquicas diante de exames físicos.",
        "Porque a negação parcial pode proteger inicialmente e também encobrir falhas na explicação médica."
      ],
      correctIndex: 3,
      explanation: "Antes de rotular um paciente como 'em negação', o psicólogo verifica se a informação foi realmente transmitida em linguagem compreensível e reconhece que a negação parcial e transitória pode amortecer o choque inicial enquanto recursos de coping se organizam."
    }
  ];

  // =========================================================================
  // 3. COMUNICAÇÃO EM SAÚDE, SPIKES E INTERCONSULTA (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  q["hos-teoria-comunicacao"] = [
    {
      id: "hos-com-01",
      difficulty: "facil",
      question: "Segundo Robert Buckman, como se define uma 'má notícia' no contexto da saúde?",
      options: [
        "Exclusivamente a comunicação formal de óbito ocorrido em pronto-socorro ou terapia intensiva.",
        "Qualquer informação que altere drástica e negativamente a perspectiva de futuro do paciente.",
        "Apenas diagnósticos oncológicos confirmados em estágio metastático sem cura cirúrgica.",
        "Todo exame laboratorial alterado que motive internação hospitalar superior a dois dias."
      ],
      correctIndex: 1,
      explanation: "Para Robert Buckman (1984), a definição de má notícia está nos olhos de quem a recebe: é qualquer informação que abala negativamente as expectativas de futuro da pessoa — podendo ir de um diagnóstico crônico ou infertilidade até um prognóstico reservado."
    },
    {
      id: "hos-com-02",
      difficulty: "facil",
      question: "O protocolo SPIKES, amplamente utilizado na comunicação de más notícias em saúde, é composto por seis etapas. O que representa a primeira letra, 'S' (Setting up)?",
      options: [
        "Selecionar sedativos de ação rápida antes de iniciar a conversa difícil com os familiares.",
        "Substituir acompanhantes afetivos por um procurador jurídico formal da instituição hospitalar.",
        "Preparar ambiente e entrevista: privacidade, tempo, revisão do caso e pessoas escolhidas.",
        "Solicitar silêncio absoluto ao paciente até a conclusão integral do parecer técnico médico."
      ],
      correctIndex: 2,
      explanation: "No protocolo SPIKES (Baile et al., 2000), Setting up (S) corresponde ao preparo cuidadoso do encontro: revisar dados clínicos, assegurar local reservado, sentar-se à mesma altura, evitar interrupções e confirmar quem o paciente deseja por perto."
    },
    {
      id: "hos-com-03",
      difficulty: "facil",
      question: "Na etapa 'P' (Perception) do protocolo SPIKES, qual é o objetivo principal do profissional antes de transmitir a nova informação clínica?",
      options: [
        "Prescrever ansiolíticos preventivos antes do encontro para evitar qualquer manifestação de choro.",
        "Apresentar logo de abertura todas as estatísticas populacionais de sobrevida disponíveis no estudo.",
        "Solicitar a assinatura prévia dos termos administrativos de alta ou de transferência de setor.",
        "Investigar o que o paciente já compreende ou suspeita sobre sua condição clínica até o momento."
      ],
      correctIndex: 3,
      explanation: "A etapa Perception (P) aplica o princípio 'pergunte antes de dizer': verificar o que o paciente já sabe permite identificar mal-entendidos, calibrar a linguagem e avaliar sua prontidão emocional."
    },
    {
      id: "hos-com-04",
      difficulty: "facil",
      question: "O que significa a etapa 'I' (Invitation) no protocolo SPIKES?",
      options: [
        "Sondar o quanto e de que forma o paciente deseja receber detalhes clínicos naquele momento.",
        "Convidar toda a equipe de enfermagem do turno para acompanhar a conversa no interior do quarto.",
        "Informar primeiro os acompanhantes dos leitos vizinhos antes de conversar com o próprio paciente.",
        "Insistir firmemente para que o paciente concorde de imediato com todas as cirurgias propostas."
      ],
      correctIndex: 0,
      explanation: "A etapa Invitation (I) concretiza a autonomia comunicacional: perguntar se o paciente prefere receber todos os detalhes técnicos agora ou um panorama geral — respeitando tanto o direito de saber quanto o de dosar informações."
    },
    {
      id: "hos-com-05",
      difficulty: "facil",
      question: "Na etapa 'K' (Knowledge) do protocolo SPIKES, qual prática é recomendada para transmitir a informação clínica com menor impacto iatrogênico?",
      options: [
        "Empregar o máximo de jargões técnicos em latim para reforçar a autoridade científica da equipe.",
        "Usar alerta prévio ('warning shot'), linguagem acessível em doses pequenas e checar compreensão.",
        "Transmitir o resultado rapidamente por mensagem ou no corredor para abreviar a tensão do momento.",
        "Prometer cura total garantida mesmo diante de evidências clínicas contrárias para manter ânimo."
      ],
      correctIndex: 1,
      explanation: "Na etapa Knowledge (K), um alerta introdutório ('infelizmente não trago boas notícias sobre a biópsia') amortiza o impacto súbito; falar sem jargões, em blocos curtos e pausados, facilita o processamento emocional e cognitivo."
    },
    {
      id: "hos-com-06",
      difficulty: "facil",
      question: "O que caracteriza a etapa 'E' (Emotions) do protocolo SPIKES durante uma comunicação difícil?",
      options: [
        "Desviar o olhar e mudar de tópico caso o paciente comece a chorar ou demonstre revolta súbita.",
        "Encerrar a conversa de imediato diante de qualquer reação afetiva intensa para retomar dias depois.",
        "Observar, acolher e validar emoções com respostas empáticas antes de passar a planos técnicos.",
        "Explicar racionalmente que o choro prolongado prejudica a resposta imunológica pós-operatória."
      ],
      correctIndex: 2,
      explanation: "Na etapa Emotions (E), reconhecer, nomear e validar o afeto ('vejo o quanto essa notícia é difícil para o senhor') reduz o isolamento emocional e cria base para que o paciente consiga absorver orientações posteriores."
    },
    {
      id: "hos-com-07",
      difficulty: "facil",
      question: "No hospital geral, o que é uma interconsulta psicológica (ou pedido de parecer)?",
      options: [
        "Atendimento ambulatorial privado agendado pelo usuário após receber alta hospitalar definitiva.",
        "Reunião administrativa periódica voltada à compra e manutenção de equipamentos hospitalares.",
        "Entrevista seletiva conduzida pelo setor de recursos humanos para admitir médicos residentes.",
        "Solicitação feita por outro profissional ou equipe para avaliação e manejo de demanda psicológica."
      ],
      correctIndex: 3,
      explanation: "A interconsulta (pedido de parecer) é um dispositivo central no hospital geral: nasce de uma solicitação da equipe médica ou assistencial e permite ao psicólogo escutar tanto o paciente/família quanto a dinâmica relacional em torno do cuidado."
    },
    {
      id: "hos-com-08",
      difficulty: "facil",
      question: "Na etapa final 'S' (Strategy and Summary) do protocolo SPIKES, qual atitude protege o paciente contra o sentimento de abandono?",
      options: [
        "Resumir o conversado, esclarecer dúvidas e pactuar próximos passos e continuidade do cuidado.",
        "Retirar-se em silêncio logo após informar o diagnóstico para deixar o paciente refletir sozinho.",
        "Afirmar que 'não há mais nada a fazer' encerrando o vínculo assistencial com a equipe clínica.",
        "Entregar um formulário administrativo padronizado sem explicar o plano terapêutico pactuado."
      ],
      correctIndex: 0,
      explanation: "A etapa Strategy and Summary (S) organiza o caos emocional da má notícia por meio de uma síntese clara e de um plano concreto de acompanhamento, reafirmando o compromisso ético de não abandono."
    },
    {
      id: "hos-com-09",
      difficulty: "medio",
      question: "Em uma interconsulta psicológica, qual é a diferença entre o 'pedido manifesto' e o 'pedido latente' da equipe solicitante?",
      options: [
        "O manifesto é escrito em papel impresso e o latente é enviado somente pelo sistema eletrônico.",
        "O manifesto é o motivo registrado ('paciente choroso'); o latente envolve angústia ou impasses da equipe.",
        "O manifesto refere-se às queixas da família e o latente limita-se aos resultados laboratoriais.",
        "O manifesto é sempre equivocado e o latente indica necessariamente um transtorno psiquiátrico."
      ],
      correctIndex: 1,
      explanation: "O psicólogo interconsultor lê além da queixa literal do pedido (manifesto): solicitações como 'paciente difícil' ou 'choroso' frequentemente ocultam falhas de comunicação, angústia ou sensação de impotência da própria equipe (latente)."
    },
    {
      id: "hos-com-10",
      difficulty: "medio",
      question: "O que é a 'conspiração do silêncio' (ou pacto do silêncio) no ambiente hospitalar?",
      options: [
        "Norma administrativa hospitalar que estabelece redução de ruídos nos corredores após as 22 horas.",
        "Pausa silenciosa empática sustentada deliberadamente pelo psicólogo durante uma entrevista breve.",
        "Acordo entre familiares ou equipe para ocultar diagnóstico/gravidade do paciente visando 'poupá-lo'.",
        "Recusa formal do usuário internado em assinar termos burocráticos no setor de internação."
      ],
      correctIndex: 2,
      explanation: "Embora motivada por desejo de proteção, a conspiração do silêncio costuma isolar o paciente (que quase sempre percebe a gravidade pelos sinais corporais e climas afetivos), minar a confiança na equipe e impedir despedidas ou escolhas autônomas."
    },
    {
      id: "hos-com-11",
      difficulty: "medio",
      question: "Sobre a divisão de responsabilidades na comunicação de diagnósticos médicos graves ou de óbito no hospital, qual postura define adequadamente o papel do psicólogo?",
      options: [
        "Assumir sozinho o anúncio de diagnósticos médicos e óbitos sempre que o plantão estiver cheio.",
        "Recusar participação em reuniões familiares que envolvam comunicação de prognósticos difíceis.",
        "Antecipar a notícia reservadamente à família sem o médico saber para avaliar o impacto emocional.",
        "Não substituir o médico no ato técnico, mas preparar a equipe, mediar em conjunto e acolher afetos."
      ],
      correctIndex: 3,
      explanation: "Comunicar diagnóstico médico, prognóstico ou óbito é atribuição técnica do médico; o psicólogo qualifica o processo preparando o encontro, atuando em comunicação conjunta quando indicado e oferecendo escuta e suporte emocional à família e à equipe."
    },
    {
      id: "hos-com-12",
      difficulty: "medio",
      question: "Qual situação exemplifica 'iatrogenia comunicacional' na rotina de uma enfermaria?",
      options: [
        "Anunciar apressadamente no corredor que 'o tumor voltou e não há mais nada a fazer', gerando abandono.",
        "Explicar o preparo cirúrgico com linguagem simples e pausas para confirmar a compreensão do paciente.",
        "Validar a queixa dolorosa do paciente internado e acionar a equipe assistente para revisar a analgesia.",
        "Sustentar escuta silenciosa e presença empática após o choro intenso de um familiar acompanhante."
      ],
      correctIndex: 0,
      explanation: "A iatrogenia comunicacional consiste no dano psicológico direto provocado por comunicação brusca, fria, jargão incompreensível ou promessas irreais — comprometendo vínculo, confiança, elaboração emocional e adesão."
    },
    {
      id: "hos-com-13",
      difficulty: "medio",
      question: "Na construção do vínculo breve no hospital, qual cuidado técnico é fundamental logo nos primeiros contatos com o paciente?",
      options: [
        "Omitir a identidade profissional de psicólogo para evitar resistências defensivas no primeiro contato.",
        "Apresentar claramente o papel, respeitar o consentimento para falar e acolher sem julgamentos.",
        "Solicitar relato cronológico detalhado da infância antes de escutar as angústias da internação.",
        "Assegurar ao paciente que o acompanhamento psicológico agilizará a liberação da alta médica."
      ],
      correctIndex: 1,
      explanation: "No hospital, clareza quanto ao papel profissional, respeito absoluto ao direito de recusar ou dosar o atendimento e disponibilidade empática criam segurança psicológica rápida mesmo em contatos breves."
    },
    {
      id: "hos-com-14",
      difficulty: "medio",
      question: "No manejo de respostas empáticas em conversas difíceis, o acrônimo NURSE (Back et al.) orienta cinco habilidades comunicacionais. O que significam suas letras?",
      options: [
        "Negar, Urgenciar, Repetir, Silenciar e Encerrar.",
        "Normalizar, Uniformizar, Restringir, Sedar e Encaminhar.",
        "Nomear, Compreender, Respeitar, Apoiar e Explorar.",
        "Notificar, Unificar, Registrar, Supervisionar e Excluir."
      ],
      correctIndex: 2,
      explanation: "O mnemônico NURSE (Naming, Understanding, Respecting, Supporting, Exploring — Back et al.) fornece ferramentas concretas para responder empaticamente a emoções intensas em notícias difíceis sem cair em racionalizações defensivas."
    },
    {
      id: "hos-com-15",
      difficulty: "medio",
      question: "Por que a técnica comunicacional 'Ask–Tell–Ask' (Perguntar–Dizer–Perguntar) é amplamente recomendada em contextos hospitalares?",
      options: [
        "Porque bloqueia perguntas espontâneas do paciente que poderiam atrasar a visita na enfermaria.",
        "Porque transfere juridicamente ao paciente a responsabilidade por eventuais falhas diagnósticas.",
        "Porque dispensa o registro formal das orientações assistenciais no prontuário multiprofissional.",
        "Porque parte do saber prévio, informa em blocos curtos e confirma o que foi realmente entendido."
      ],
      correctIndex: 3,
      explanation: "O ciclo Ask–Tell–Ask evita monólogos técnicos inacessíveis: começa sondando o que o usuário já sabe, transmite informação clara em pequenas doses e verifica a compreensão efetiva (como no teach-back), corrigindo ruídos na hora."
    },
    {
      id: "hos-com-16",
      difficulty: "medio",
      question: "Durante uma conversa com um paciente angustiado após descobrir que precisará de cirurgia de urgência, qual resposta do profissional representa uma barreira de comunicação (falsa tranquilização)?",
      options: [
        "'Não precisa ficar assim, vai dar tudo certo, tenha pensamento positivo e segure esse choro.'",
        "'Percebo que essa notícia lhe trouxe muito medo; o que mais está preocupando o senhor agora?'",
        "'É muito compreensível sentir-se assustado diante da necessidade de uma cirurgia inesperada.'",
        "'Vamos revisar juntos com o cirurgião cada etapa do procedimento para esclarecer suas dúvidas.'"
      ],
      correctIndex: 0,
      explanation: "Promessas infundadas ('vai dar tudo certo') e interdições afetivas ('não chore') configuram falsa tranquilização: aliviam mais a ansiedade do profissional do que a dor do paciente, fechando espaço para a elaboração legítima do medo."
    },
    {
      id: "hos-com-17",
      difficulty: "dificil",
      question: "Os filhos adultos de um paciente lúcido com neoplasia avançada pedem enfaticamente ao psicólogo que o pai não saiba da gravidade 'porque vai desistir de viver'. Qual manejo clínico-ético é mais adequado frente a essa conspiração do silêncio?",
      options: [
        "Confrontar os filhos com rigor e anunciar de imediato todo o prognóstico ao pai na frente deles.",
        "Acolher o medo protetor da família, explorar custos do segredo e mediar comunicação gradual ao pai.",
        "Acatar definitivamente o pedido dos filhos e combinar com a equipe para mentir até o óbito.",
        "Suspender o acompanhamento psicológico registrando conflito familiar insolúvel no prontuário."
      ],
      correctIndex: 1,
      explanation: "Manejar uma conspiração do silêncio exige habilidade relacional: acolhe-se primeiro a intenção amorosa e o medo da família sem julgamento, problematizam-se os prejuízos do isolamento, sonda-se o desejo de saber do próprio paciente e constrói-se com a equipe uma comunicação gradual."
    },
    {
      id: "hos-com-18",
      difficulty: "dificil",
      question: "Uma enfermaria cirúrgica solicita parecer: 'Paciente recusa fisioterapia e está agressivo; favor acalmá-lo.' O psicólogo descobre que ele sente dor intensa mal controlada e não entendeu por que precisa andar no pós-operatório. Qual conduta expressa interconsulta qualificada?",
      options: [
        "Conduzir relaxamento respiratório para que o paciente aceite a fisioterapia sem reclamar à equipe.",
        "Devolver parecer breve anotando apenas 'sem transtorno psiquiátrico' e encerrar o seguimento.",
        "Validar dor e medo do paciente, sinalizar à equipe dor subtratada e falta de explicação e mediar.",
        "Registrar formalmente no prontuário eletrônico acusação de negligência analgésica da enfermagem."
      ],
      correctIndex: 2,
      explanation: "A interconsulta qualificada decodifica o comportamento sintomático ('agressividade') à luz do contexto clínico-relacional e devolve à equipe pistas construtivas — dor subtratada e comunicação incompleta — sem culpabilizar paciente nem profissionais."
    },
    {
      id: "hos-com-19",
      difficulty: "dificil",
      question: "Na avaliação de falhas na comunicação em saúde, o que a literatura chama de 'truth dumping' (despejo abrupto da verdade)?",
      options: [
        "Ocultamento deliberado e sistemático de todos os exames diagnósticos no prontuário hospitalar.",
        "Debate multiprofissional em comitê de bioética sobre decisões complexas de fim de vida.",
        "Respeito ético ao pedido explícito do paciente de não receber estatísticas numéricas de sobrevida.",
        "Despejar informações graves de uma só vez sem preparo nem empatia sob pretexto de honestidade."
      ],
      correctIndex: 3,
      explanation: "O 'truth dumping' (despejo cru da verdade sem preparo, dosagem ou acolhimento emocional) é tão iatrogênico quanto omitir a realidade: verdade clínica ética exige compaixão, ritmo adaptado ao sujeito e garantia de suporte."
    },
    {
      id: "hos-com-20",
      difficulty: "dificil",
      question: "Na etapa 'E' do protocolo SPIKES, por que se recomenda evitar explicações cognitivas ou técnicas imediatamente enquanto o paciente está tomado por choro intenso ou choque agudo?",
      options: [
        "Porque a sobrecarga emocional aguda reduz atenção, memória de trabalho e processamento verbal.",
        "Porque pessoas tomadas por choro intenso perdem de modo definitivo a capacidade civil decisória.",
        "Porque conversar durante episódios de choro eleva de imediato o risco de infecção hospitalar.",
        "Porque o protocolo SPIKES veda discutir qualquer plano terapêutico no mesmo dia da má notícia."
      ],
      correctIndex: 0,
      explanation: "Sob intensa ativação emocional (choque, medo agudo), os circuitos executivos ficam temporariamente sobrecarregados e o paciente quase nada retém de dados técnicos. Acolher a emoção primeiro viabiliza regulação afetiva e posterior compreensão."
    },
    {
      id: "hos-com-21",
      difficulty: "dificil",
      question: "Um paciente lúcido, perguntado na etapa 'Invitation' do SPIKES quanto deseja saber, responde: 'Doutor, prefiro não saber detalhes difíceis agora; fale tudo com minha esposa, ela decide junto comigo.' Como a equipe deve manejar?",
      options: [
        "Desconsiderar o pedido e ler integralmente todos os detalhes do tumor por obrigação normativa.",
        "Respeitar o direito de não saber agora, validar a esposa como interlocutora e manter porta aberta.",
        "Declarar incapacidade civil automática do paciente solicitando interdição judicial imediata.",
        "Interromper os procedimentos terapêuticos até que ele aceite escutar o prognóstico detalhado."
      ],
      correctIndex: 1,
      explanation: "A autonomia bioética inclui tanto o direito à informação quanto o direito de dosar ou delegar temporariamente detalhes técnicos a alguém de confiança, deixando sempre em aberto a possibilidade de conversar diretamente quando o paciente desejar."
    },
    {
      id: "hos-com-22",
      difficulty: "dificil",
      question: "Em uma devolutiva de interconsulta para a equipe médica e de enfermagem, qual característica torna a comunicação do psicólogo mais efetiva e interdisciplinar?",
      options: [
        "Redigir evoluções extensas cheias de jargão metapsicológico restrito à própria escola teórica.",
        "Anotar apenas 'paciente atendido, segue em acompanhamento' sem elementos úteis ao cuidado.",
        "Traduzir a leitura psicológica em linguagem clara, sigilosa e com sugestões práticas de manejo.",
        "Detalhar segredos íntimos da vida afetiva e sexual do paciente para comover a equipe assistente."
      ],
      correctIndex: 2,
      explanation: "Uma devolutiva interdisciplinar eficaz evita tanto o jargão impenetrável quanto a exposição antiética da intimidade: comunica com clareza aspectos funcionais do enfrentamento e pistas práticas que ajudem a equipe a cuidar melhor."
    },
    {
      id: "hos-com-23",
      difficulty: "dificil",
      question: "Na comunicação hospitalar com pessoas idosas, com baixa escolaridade ou déficit sensorial leve, qual medida melhora substancialmente a literacia em saúde e reduz erros pós-alta?",
      options: [
        "Dirigir todas as explicações apenas ao acompanhante, ignorando a presença do paciente na sala.",
        "Entregar folha impressa extensa em termos técnicos médicos sem leitura compartilhada em voz alta.",
        "Acelerar o ritmo da conversa para reduzir o cansaço do paciente durante a orientação de alta.",
        "Falar diretamente em linguagem simples, usar apoios visuais e checar com o método 'teach-back'."
      ],
      correctIndex: 3,
      explanation: "O método 'teach-back' não é uma prova para o paciente, mas uma verificação da clareza do profissional ('Quero ter certeza de que expliquei bem: pode me contar como vai tomar os remédios em casa?'), reduzindo drasticamente erros pós-alta."
    },
    {
      id: "hos-com-24",
      difficulty: "dificil",
      question: "Durante uma reunião familiar de alinhamento de objetivos de cuidado, a comunicação não verbal exerce impacto decisivo. Qual postura favorece maior percepção de empatia segundo estudos sobre comunicação clínica?",
      options: [
        "Sentar-se à mesma altura, manter contato visual acolhedor, sustentar silêncios e evitar celular.",
        "Ficar em pé perto da porta com prontuário fechado no braço para sinalizar agilidade da equipe.",
        "Preencher imediatamente qualquer segundo de silêncio com estatísticas para evitar desconforto.",
        "Sustentar expressão facial rigidamente neutra e distante para projetar imparcialidade técnica."
      ],
      correctIndex: 0,
      explanation: "Estudos em comunicação clínica demonstram que sentar-se à altura dos interlocutores aumenta a percepção subjetiva de tempo dedicado e de cuidado empático; pausas silenciosas dão espaço para assimilação emocional e formulação de dúvidas."
    }
  ];

  // =========================================================================
  // 4. CUIDADOS PALIATIVOS, BIOÉTICA E LUTO (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  q["hos-teoria-paliativos"] = [
    {
      id: "hos-pal-01",
      difficulty: "facil",
      question: "Quem fundou o St. Christopher's Hospice em Londres (1967), marco do movimento moderno de Cuidados Paliativos, e cunhou o conceito de 'Dor Total'?",
      options: [
        "Florence Nightingale.",
        "Cicely Saunders.",
        "Melanie Klein.",
        "Anna Freud."
      ],
      correctIndex: 1,
      explanation: "Cicely Saunders (enfermeira, assistente social e médica) inaugurou o St. Christopher's Hospice (1967) e formulou o conceito de Dor Total, integrando rigor no controle de sintomas e atenção integral ao sofrimento humano."
    },
    {
      id: "hos-pal-02",
      difficulty: "facil",
      question: "Quais são as quatro dimensões que compõem o conceito de 'Dor Total' proposto por Cicely Saunders?",
      options: [
        "Dor muscular, dor óssea, dor visceral e dor neuropática.",
        "Dor aguda, dor subaguda, dor recorrente e dor cirúrgica.",
        "Dor física, dor psicológica, dor social e dor espiritual.",
        "Dor financeira, dor laboral, dor estética e dor jurídica."
      ],
      correctIndex: 2,
      explanation: "Para Cicely Saunders, a dor na doença grave nunca é puramente física: envolve interação dinâmica entre dor física, dor psicológica/emocional, dor social (perdas de papéis, conflitos, isolamento) e dor espiritual/existencial."
    },
    {
      id: "hos-pal-03",
      difficulty: "facil",
      question: "Quais são os quatro princípios clássicos da Bioética Principialista formulados por Beauchamp e Childress?",
      options: [
        "Eficiência técnica, produtividade, hierarquia e sigilo.",
        "Obediência clínica, caridade, disciplina e neutralidade.",
        "Curabilidade, longevidade, tecnologia e gratuidade.",
        "Autonomia, beneficência, não maleficência e justiça."
      ],
      correctIndex: 3,
      explanation: "Em 'Princípios de Ética Biomédica' (1979), Tom Beauchamp e James Childress sistematizaram quatro princípios prima facie — autonomia, beneficência, não maleficência e justiça — que orientam deliberações éticas no hospital."
    },
    {
      id: "hos-pal-04",
      difficulty: "facil",
      question: "De acordo com a Organização Mundial da Saúde (OMS), em que momento os Cuidados Paliativos devem ser iniciados?",
      options: [
        "O mais cedo possível no curso de doença ameaçadora da vida, junto a terapias modificadoras.",
        "Somente nas últimas 24 horas de vida quando o paciente já perdeu completamente a consciência.",
        "Exclusivamente em pessoas idosas acima de 80 anos portadoras de neoplasias em fase terminal.",
        "Apenas depois da suspensão integral de analgésicos e demais intervenções de controle clínico."
      ],
      correctIndex: 0,
      explanation: "Os Cuidados Paliativos não equivalem a 'fim de linha': segundo a OMS e estudos clínicos (como Temel et al., NEJM), a integração precoce junto aos tratamentos curativos/modificadores melhora qualidade de vida, humor e até sobrevida."
    },
    {
      id: "hos-pal-05",
      difficulty: "facil",
      question: "O que significa 'ortotanásia' no campo da Bioética e dos Cuidados Paliativos?",
      options: [
        "Abreviação ativa e intencional da vida mediante administração deliberada de fármaco letal.",
        "Morte no tempo natural, sem abreviação ativa nem prolongamento fútil, priorizando conforto.",
        "Morte precoce e evitável provocada por abandono social e falta de acesso ao sistema de saúde.",
        "Reanimação cardiopulmonar compulsória em todos os pacientes com doenças terminais avançadas."
      ],
      correctIndex: 1,
      explanation: "Ortotanásia ('morte no tempo certo') é eticamente respaldada no Brasil (Res. CFM nº 1.805/2006) e busca permitir o curso natural do morrer sem obstinação fútil nem abreviação ativa, garantindo máximo alívio do sofrimento e dignidade."
    },
    {
      id: "hos-pal-06",
      difficulty: "facil",
      question: "O que caracteriza a 'distanásia' (também chamada de obstinação terapêutica)?",
      options: [
        "Acompanhamento interdisciplinar contínuo das dimensões emocional e espiritual no fim de vida.",
        "Desospitalização planejada com equipe multiprofissional para cuidados paliativos no domicílio.",
        "Prolongamento artificial e fútil do processo de morrer por medidas invasivas desproporcionais.",
        "Cumprimento rigoroso das Diretivas Antecipadas de Vontade previamente declaradas pelo paciente."
      ],
      correctIndex: 2,
      explanation: "Na distanásia (obstinação terapêutica), a manutenção biológica a qualquer custo sobrepõe-se à pessoa, submetendo o paciente em fase final de vida a procedimentos invasivos dolorosos e sem perspectiva realista de benefício."
    },
    {
      id: "hos-pal-07",
      difficulty: "facil",
      question: "Quais são os cinco estágios descritos originalmente por Elisabeth Kübler-Ross (1969) em seu estudo com pacientes gravemente enfermos?",
      options: [
        "Choque, euforia, mania, apatia e esquecimento.",
        "Ansiedade, fobia, compulsão, isolamento e cura.",
        "Culpa, vergonha, silêncio, submissão e alívio.",
        "Negação, raiva, barganha, depressão e aceitação."
      ],
      correctIndex: 3,
      explanation: "Em 'Sobre a Morte e o Morrer' (1969), Elisabeth Kübler-Ross descreveu negação, raiva, barganha, depressão e aceitação como reações possíveis — que a clínica atual compreende como não lineares, não universais e jamais obrigatórias."
    },
    {
      id: "hos-pal-08",
      difficulty: "facil",
      question: "O que são as Diretivas Antecipadas de Vontade (DAV), regulamentadas no Brasil pela Resolução CFM nº 1.995/2012?",
      options: [
        "Conjunto de desejos manifestados previamente pelo paciente sobre cuidados caso perca autonomia.",
        "Instrumento financeiro cartorial que destina bens materiais ao hospital após o falecimento.",
        "Ordem administrativa hospitalar para transferir automaticamente pacientes graves para a UTI.",
        "Questionário retrospectivo preenchido apenas pela família depois do óbito do ente querido."
      ],
      correctIndex: 0,
      explanation: "As DAV (Res. CFM nº 1.995/2012) efetivam o princípio da autonomia, permitindo à pessoa registrar antecipadamente seus valores, limites terapêuticos desejados e eventual representante de saúde para o caso de incapacidade futura."
    },
    {
      id: "hos-pal-09",
      difficulty: "medio",
      question: "Qual é a principal crítica contemporânea ao uso prescritivo ou rígido dos cinco estágios de Elisabeth Kübler-Ross na prática hospitalar?",
      options: [
        "A constatação clínica de que pacientes graves raramente experimentam raiva ou tristeza.",
        "Não são lineares nem obrigatórios; cobrar 'aceitação' invalida a singularidade do sofrer.",
        "O fato de Kübler-Ross ter estudado exclusivamente crianças em cirurgias ortopédicas breves.",
        "A restrição empírica dos estágios apenas a pacientes com transtornos psiquiátricos prévios."
      ],
      correctIndex: 1,
      explanation: "A clínica contemporânea do luto e da terminalidade enfatiza que reações afetivas oscilam, coexistem ou podem não ocorrer na ordem descrita; transformar os estágios de Kübler-Ross em 'metas obrigatórias' gera violência simbólica."
    },
    {
      id: "hos-pal-10",
      difficulty: "medio",
      question: "O que define o conceito bioético de 'mistanásia' (frequentemente chamado de 'eutanásia social')?",
      options: [
        "Combinação integrativa entre técnicas de acupuntura e analgesia opioide em hospices públicos.",
        "Morte assistida regulamentada legalmente em países europeus com critérios clínicos estritos.",
        "Morte precoce, miserável e evitável causada por desassistência, pobreza ou falta de acesso.",
        "Retirada acordada do suporte ventilatório artificial após confirmação de morte encefálica."
      ],
      correctIndex: 2,
      explanation: "Cunhado na bioética latino-americana (como em Márcio Fabri dos Anjos e Leo Pessini), o termo mistanásia denuncia a violação do princípio da justiça: morrer precocemente com sofrimento evitável por exclusão social ou desassistência."
    },
    {
      id: "hos-pal-11",
      difficulty: "medio",
      question: "Como se caracteriza o 'luto antecipatório' vivenciado tanto pelo paciente em cuidados paliativos quanto por seus familiares?",
      options: [
        "Quadro confusional delirante que impede o paciente grave de reconhecer familiares próximos.",
        "Processo defensivo que elimina completamente a dor do luto depois que a morte se concretiza.",
        "Desgaste ocupacional exclusivo de profissionais que trabalham em serviços funerários.",
        "Elaboração emocional de perdas progressivas e da morte anunciada antes que o óbito ocorra."
      ],
      correctIndex: 3,
      explanation: "O luto antecipatório envolve elaborar perdas graduais de autonomia, planos e saúde diante de uma morte prevista — oferecendo oportunidade de despedidas e resolução de pendências, sem anular nem substituir o luto pós-óbito."
    },
    {
      id: "hos-pal-12",
      difficulty: "medio",
      question: "Qual é a distinção ética e clínica fundamental entre 'sedação paliativa' e 'eutanásia'?",
      options: [
        "Na sedação paliativa alivia-se sintoma refratário com dose proporcional; na eutanásia busca-se matar.",
        "São procedimentos clinicamente idênticos que variam apenas segundo o setor onde são realizados.",
        "A sedação paliativa é vedada pelas normas brasileiras, enquanto a eutanásia é autorizada pelo CFM.",
        "A sedação paliativa dispensa controle analgésico e apoia-se apenas em intervenções verbais breves."
      ],
      correctIndex: 0,
      explanation: "A sedação paliativa é prática ética e legal destinada exclusivamente ao alívio de sintomas refratários (como dispneia ou delirium terminal intratável), pautada pela proporcionalidade de doses para reduzir consciência sem intenção de abreviar a vida."
    },
    {
      id: "hos-pal-13",
      difficulty: "medio",
      question: "No cuidado paliativo integral, qual é a diferença entre 'espiritualidade' e 'religiosidade'?",
      options: [
        "São sinônimos exatos, razão pela qual pacientes ateus não vivenciam questões espirituais.",
        "Espiritualidade é busca pessoal de sentido e valores; religiosidade envolve ritos e instituições.",
        "A religiosidade deve ser estimulada ativamente pelo psicólogo para reduzir o medo da morte.",
        "A espiritualidade restringe-se à visita institucional de capelães e lideranças confessionais."
      ],
      correctIndex: 1,
      explanation: "A espiritualidade engloba significado, propósito, transcendência e valores existenciais (presentes em pessoas religiosas ou ateias); a religiosidade vincula-se a doutrinas e instituições organizadas. O psicólogo acolhe essa dimensão com postura laica e sem proselitismo."
    },
    {
      id: "hos-pal-14",
      difficulty: "medio",
      question: "Qual é o objetivo central da Terapia da Dignidade, intervenção psicoterapêutica breve desenvolvida por Harvey Chochinov para pacientes em fim de vida?",
      options: [
        "Reabilitar habilidades cognitivas profissionais para retorno rápido ao mercado de trabalho.",
        "Persuadir o paciente em fase avançada a recusar a utilização de analgésicos opioides fortes.",
        "Fortalecer sentido, propósito e continuidade identitária gerando um documento de legado afetivo.",
        "Mapear o histórico hereditário familiar completo para fins de rastreamento genético hospitalar."
      ],
      correctIndex: 2,
      explanation: "A Terapia da Dignidade (Harvey Chochinov) utiliza entrevista breve estruturada sobre memórias, valores, realizações e mensagens a entes queridos, culminando num documento de legado que atenua sofrimento existencial e senso de ser um 'fardo'."
    },
    {
      id: "hos-pal-15",
      difficulty: "medio",
      question: "No Modelo do Processo Dual de enfrentamento do luto, proposto por Margaret Stroebe e Henk Schut (1999), o que caracteriza um processo de luto adaptativo?",
      options: [
        "Permanecer integralmente focado na dor da perda sem retomar nenhuma tarefa cotidiana prática.",
        "Suprimir completamente o choro e evitar qualquer lembrança do ente querido desde a perda.",
        "Percorrer cinco etapas mensais obrigatórias até alcançar neutralidade emocional definitiva.",
        "Oscilação dinâmica entre orientação para a perda (dor/saudade) e restauração (novos papéis)."
      ],
      correctIndex: 3,
      explanation: "Stroebe e Schut demonstraram que o luto adaptativo envolve oscilação flexível entre confrontar a dor da perda (orientação para a perda) e investir nas adaptações práticas e respiros cotidianos (orientação para a restauração)."
    },
    {
      id: "hos-pal-16",
      difficulty: "medio",
      question: "Quando um paciente com doença avançada recusa uma quimioterapia paliativa após receber informações claras e demonstrar capacidade preservada de decisão, qual princípio bioético fundamenta o respeito à sua escolha?",
      options: [
        "Autonomia, assegurando compreensão das consequências e continuidade plena do cuidado de conforto.",
        "Distanásia, uma vez que recusar procedimentos sempre prolonga artificialmente a hospitalização.",
        "Paternalismo forte, justificando impor o tratamento prescrito contra a vontade do paciente.",
        "Justiça distributiva punitiva, autorizando suspender imediatamente o vínculo com o hospital."
      ],
      correctIndex: 0,
      explanation: "Respeitar a autonomia de um sujeito esclarecido e capaz jamais implica abandono: ao recusar uma terapia modificadora específica, mantém-se integralmente o cuidado paliativo, controle de sintomas e suporte emocional."
    },
    {
      id: "hos-pal-17",
      difficulty: "dificil",
      question: "Um paciente em cuidados paliativos oncológicos relata dor intensa (9/10) refratária ao aumento de opioides; na entrevista chora temendo deixar a filha adolescente desamparada e dizendo que 'Deus está me castigando'. À luz da Dor Total, como conduzir?",
      options: [
        "Definir a queixa como dor 'psicológica inventada' e sugerir à equipe reduzir a analgesia atual.",
        "Reconhecer que dor social e espiritual amplificam a dor física e atuar em rede interdisciplinar.",
        "Comunicar que a analgesia não funcionará enquanto o paciente não revisar suas crenças religiosas.",
        "Indicar contenção ou sedação punitiva por interpretar a queixa repetida como conduta manipuladora."
      ],
      correctIndex: 1,
      explanation: "No conceito de Dor Total (Saunders), sofrimento físico, emocional, social e espiritual são reais e interligados: jamais se invalida a dor física, mas articula-se equipe médica, psicologia, serviço social (proteção à filha) e suporte espiritual escolhido pelo paciente."
    },
    {
      id: "hos-pal-18",
      difficulty: "dificil",
      question: "Um paciente idoso com demência avançada sem capacidade decisória não deixou DAV escritas; os filhos divergem radicalmente entre intubá-lo na UTI ou priorizar medidas de conforto. Como o psicólogo contribui eticamente na conferência familiar?",
      options: [
        "Acompanhando o voto da maioria dos filhos para encerrar o impasse decisório com rapidez.",
        "Recomendando unilateralmente a conduta menos custosa para preservar leitos do hospital.",
        "Deslocar o foco para 'o que ele valorizaria em vida' (julgamento substituto), acolhendo culpas.",
        "Exigir que os irmãos resolvam o conflito judicialmente fora do hospital antes da reunião médica."
      ],
      correctIndex: 2,
      explanation: "Sem DAV, o julgamento substituto resgata a biografia e os valores prévios do paciente, aliviando a culpa familiar de 'decidir pela morte' — enquanto a equipe médica assume sua responsabilidade técnica de explicar proporcionalidade terapêutica e evitar futilidade."
    },
    {
      id: "hos-pal-19",
      difficulty: "dificil",
      question: "Por que a literatura em Cuidados Paliativos alerta que o luto antecipatório vivido de forma excessivamente prolongada pode, paradoxalmente, gerar 'desligamento emocional prematuro' da família?",
      options: [
        "Porque o luto antecipatório prolongado é classificado como transtorno psicótico pelo DSM-5-TR.",
        "Porque familiares que sofrem antes do óbito perdem a autorização legal de visitar a enfermaria.",
        "Porque o paciente em terminalidade tende a recuperar-se sempre que a família se distancia dele.",
        "Porque, exaustos, familiares podem afastar-se defensivamente antes do óbito, isolando o paciente."
      ],
      correctIndex: 3,
      explanation: "Sem acolhimento e escuta contínua, o luto antecipatório prolongado pode levar familiares exaustos a desinvestir afetivamente do paciente ainda vivo como autoproteção — gerando solidão para quem morre e culpa severa nos familiares depois."
    },
    {
      id: "hos-pal-20",
      difficulty: "dificil",
      question: "Na avaliação clínica de um paciente em fim de vida que manifesta 'desejo de apressar a morte' ('preferia morrer logo'), qual conduta investigativa e clínica do psicólogo é prioritária?",
      options: [
        "Explorar sentidos subjacentes (dor mal controlada, depressão, medo de ser fardo) sem julgar.",
        "Ignorar o desabafo por considerá-lo expressão banal esperada em qualquer paciente paliativo.",
        "Comunicar imediatamente a segurança institucional por suspeita de ilícito contra a própria vida.",
        "Validar que sua existência perdeu sentido encerrando as visitas psicológicas à beira do leito."
      ],
      correctIndex: 0,
      explanation: "Pesquisas em cuidados paliativos (Chochinov; Breitbart) mostram que o desejo de apressar a morte frequentemente sinaliza sofrimento físico não controlado, depressão tratável, medo de perda de dignidade ou sentimento de ser um fardo — aliviáveis com cuidado integral."
    },
    {
      id: "hos-pal-21",
      difficulty: "dificil",
      question: "Em relação ao Transtorno de Luto Prolongado (incluído na CID-11 e no DSM-5-TR), qual critério é essencial para diferenciá-lo do processo de luto normal após uma perda hospitalar?",
      options: [
        "Qualquer episódio de choro intenso ou saudade aguda persistente após duas semanas do funeral.",
        "Saudade intensa e prejuízo funcional persistentes além das normas culturais e do tempo (6m/12m).",
        "Recusa do familiar enlutado em desfazer-se das roupas do falecido ainda no primeiro mês.",
        "Tristeza recorrente desencadeada em datas significativas como aniversários e feriados familiares."
      ],
      correctIndex: 1,
      explanation: "Para evitar patologizar o luto normal, o diagnóstico de Transtorno de Luto Prolongado exige saudade/preocupação intensas e incapacitantes que excedem claramente as normas culturais e o limiar temporal mínimo (>6 meses na CID-11; >12 meses em adultos no DSM-5-TR)."
    },
    {
      id: "hos-pal-22",
      difficulty: "dificil",
      question: "No conflito bioético entre Beneficência e Autonomia no contexto de fim de vida, quando ocorre o chamado 'paternalismo médico injustificado'?",
      options: [
        "Quando a equipe escuta os valores biográficos do paciente e pactua metas compartilhadas.",
        "Quando o pronto-socorro intervém em paciente inconsciente sem familiares presentes nem DAV.",
        "Quando a equipe impõe intervenções invasivas contra vontade esclarecida de paciente capaz.",
        "Quando o hospital integra cuidados paliativos precoces desde o ambulatório de oncologia."
      ],
      correctIndex: 2,
      explanation: "O paternalismo injustificado viola a autonomia ao sobrepor a definição puramente biológica de benefício da equipe às escolhas esclarecidas de um paciente capaz, desrespeitando seu projeto de vida e dignidade."
    },
    {
      id: "hos-pal-23",
      difficulty: "dificil",
      question: "De acordo com a Resolução CFM nº 1.995/2012 sobre Diretivas Antecipadas de Vontade (DAV), qual é o peso ético da vontade previamente manifestada pelo paciente em relação ao desejo posterior de seus familiares?",
      options: [
        "A opinião dos familiares presentes prevalece automaticamente sobre qualquer DAV anterior.",
        "As DAV só adquirem validade após aprovação formal em assembleia dos médicos do hospital.",
        "As DAV têm validade exclusivamente quando solicitam o emprego máximo de suporte invasivo.",
        "As DAV prevalecem sobre pareceres não médicos e desejos familiares, dentro dos limites éticos."
      ],
      correctIndex: 3,
      explanation: "A Res. CFM nº 1.995/2012 determina que a vontade expressa do paciente (registrada em prontuário ou documento) prevalece sobre opiniões familiares e pareceres não médicos, desde que alinhada aos preceitos éticos; cabe ao psicólogo apoiar a família nessa compreensão."
    },
    {
      id: "hos-pal-24",
      difficulty: "dificil",
      question: "Qual distinção teórica sobre o cuidado ao paciente gravemente enfermo está expressa na máxima clássica de Cicely Saunders: 'Você importa porque você é você, e você importa até o último momento da sua vida'?",
      options: [
        "Afirmação do valor biográfico incondicional da pessoa, sustentando dignidade e não abandono.",
        "Defesa de manter ventilação mecânica indefinida para demonstrar apreço pela vida biológica.",
        "Proposta de atribuir exclusivamente ao psicólogo o cuidado integral nos últimos dias de vida.",
        "Entendimento de que sintomas físicos dispensam analgesia quando existe bom vínculo afetivo."
      ],
      correctIndex: 0,
      explanation: "A filosofia paliativa de Cicely Saunders reafirma que o valor humano não depende da possibilidade de cura biológica: mesmo diante da incurabilidade, permanece pleno o dever ativo de aliviar sintomas, cuidar dos vínculos e ajudar a viver com dignidade até morrer."
    }
  ];

  // =========================================================================
  // 5. UTI, EMERGÊNCIA E PRONTO-SOCORRO (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  q["hos-problema-uti"] = [
    {
      id: "hos-uti-01",
      difficulty: "facil",
      question: "Qual é a principal característica clínica que diferencia o delirium hospitalar (estado confusional agudo) da demência e da depressão na UTI?",
      options: [
        "Evolução lenta ao longo de anos sucessivos sem oscilações expressivas durante o mesmo dia.",
        "Presença exclusiva de tristeza subjetiva persistente mantendo intacta a atenção sustentada.",
        "Início agudo ou subagudo, curso flutuante no dia e perturbação central da atenção e vigília.",
        "Ausência de vínculo com alterações metabólicas, infecciosas ou efeitos farmacológicos agudos."
      ],
      correctIndex: 2,
      explanation: "O delirium é uma disfunção cerebral aguda de origem orgânica multifatorial definida por início abrupto, curso flutuante ao longo do dia e déficit central de atenção e consciência — sendo emergência clínica frequentemente reversível."
    },
    {
      id: "hos-uti-02",
      difficulty: "facil",
      question: "O que engloba a chamada Síndrome Pós-UTI (PICS — Post-Intensive Care Syndrome) em pacientes sobreviventes de internação prolongada em terapia intensiva?",
      options: [
        "Comprometimentos físicos, cognitivos e de saúde mental (ansiedade, depressão, TEPT) pós-alta.",
        "Apenas reações cutâneas superficiais e transitórias provocadas por fixações de curativos.",
        "Estado leve de sonolência residual que desaparece por completo em duas horas na enfermaria.",
        "Perda passageira de memória recente restrita a procedimentos anestésicos odontológicos breves."
      ],
      correctIndex: 0,
      explanation: "A Síndrome Pós-UTI (Needham et al.) reconhece sequelas novas ou agravadas após a terapia intensiva nas esferas física (fraqueza adquirida), cognitiva (memória/funções executivas) e psíquica (depressão, ansiedade, TEPT por memórias delirantes)."
    },
    {
      id: "hos-uti-03",
      difficulty: "facil",
      question: "Ao acompanhar um paciente acordado e intubado ou traqueostomizado na UTI que não consegue falar, qual recurso de Comunicação Alternativa e Aumentativa (CAA) o psicólogo pode utilizar?",
      options: [
        "Adiar qualquer interação psicológica até que o tubo orotraqueal seja removido definitivamente.",
        "Solicitar que o paciente force a emissão vocal para estimular o tônus das pregas vocais.",
        "Ignorar movimentos faciais e gestos manuais para evitar elevação da frequência cardíaca.",
        "Usar pranchas de letras, pictogramas, lousa de escrita ou sinais pactuados de sim e não."
      ],
      correctIndex: 3,
      explanation: "Estar acordado na UTI sem conseguir falar gera pânico e sentimento extremo de impotência. Recursos acessíveis de CAA (pranchas, pictogramas, lousa, piscar/apertar a mão) restituem autonomia, comunicam dor/medos e aliviam angústia."
    },
    {
      id: "hos-uti-04",
      difficulty: "facil",
      question: "Qual é o objetivo central do preparo psicológico dos familiares na sala de espera antes de sua primeira visita a um paciente internado na UTI?",
      options: [
        "Restringir questionamentos dos familiares à equipe médica durante o horário de visitação.",
        "Antecipar o ambiente e aparato (monitores, tubos, alarmes, sedação) para amortecer o choque.",
        "Solicitar termo formal comprometendo os visitantes a conter qualquer choro perto do leito.",
        "Conduzir avaliação psiquiátrica exaustiva dos acompanhantes antes de autorizar a entrada."
      ],
      correctIndex: 1,
      explanation: "O aparato tecnológico e o aspecto inchado ou sedado do paciente na UTI assustam familiares despreparados. Explicar previamente o que verão e orientar formas seguras de toque e fala reduz impacto traumático e qualifica a visita."
    },
    {
      id: "hos-uti-05",
      difficulty: "facil",
      question: "Na abordagem de um paciente admitido no pronto-socorro após tentativa de suicídio, qual postura profissional é indispensável desde o primeiro acolhimento?",
      options: [
        "Escuta empática sem julgamento moral, segurança física e avaliação de risco e rede de apoio.",
        "Advertência firme sobre o peso moral do ato buscando desestimular futuras repetições.",
        "Enquadrar logo o episódio como 'busca de atenção' sempre que a lesão física parecer leve.",
        "Liberar alta rápida após sutura sem acionar familiares nem articular a rede de saúde mental."
      ],
      correctIndex: 0,
      explanation: "Rotular tentativas como 'manipulação' aumenta o estigma e o risco de nova tentativa letal. Acolhimento ético sem julgamento, garantia de proteção física, avaliação criteriosa de risco e encaminhamento articulado à RAPS salvam vidas."
    },
    {
      id: "hos-uti-06",
      difficulty: "facil",
      question: "Em pronto-socorro, como se diferencia a 'urgência médica' da 'urgência subjetiva'?",
      options: [
        "A urgência subjetiva manifesta-se apenas em consultórios particulares fora de hospitais.",
        "São conceitos sinônimos definidos exclusivamente pelos parâmetros vitais do monitor cardíaco.",
        "Urgência médica é risco biológico imediato; subjetiva é ruptura aguda dos recursos simbólicos.",
        "A urgência subjetiva indica simulação consciente de sintomas orgânicos sem sofrimento real."
      ],
      correctIndex: 2,
      explanation: "Na emergência, um quadro clinicamente estável pode coexistir com colapso subjetivo intenso — e vice-versa. Acolher a urgência subjetiva ajuda o sujeito a recompor contornos psíquicos frente à angústia avassaladora."
    },
    {
      id: "hos-uti-07",
      difficulty: "facil",
      question: "No acolhimento de familiares que acabam de receber a notícia de uma morte súbita no pronto-socorro, qual medida é recomendada pela literatura em luto agudo?",
      options: [
        "Administrar sedativos injetáveis de rotina para bloquear choro e reações agudas de dor.",
        "Acolher em espaço reservado, validar a dor e respeitar o desejo de ver e despedir-se do corpo.",
        "Vedar categoricamente o contato visual com o corpo preparado para poupar a família de trauma.",
        "Solicitar saída imediata dos familiares da unidade assim que entregue a declaração de óbito."
      ],
      correctIndex: 1,
      explanation: "A despedida respeitosa do corpo preparado (quando desejada pela família) favorece a concretização cognitiva da perda súbita e o início do luto; medicalizar rotineiramente reações normais de choque pode dificultar a elaboração."
    },
    {
      id: "hos-uti-08",
      difficulty: "facil",
      question: "Qual subtipo clínico de delirium é mais frequentemente subdiagnosticado na UTI por ser confundido com depressão, apatia ou 'paciente colaborativo e quietinho'?",
      options: [
        "Delirium hiperativo agitado.",
        "Delirium convulsivo motor.",
        "Delirium catatônico crônico.",
        "Delirium hipoativo."
      ],
      correctIndex: 3,
      explanation: "O delirium hipoativo cursa com sonolência, lentificação psicomotora e retraimento silencioso, sendo frequentemente confundido com depressão ou calma — por isso exige rastreamento ativo sistemático (como CAM-ICU) e associa-se a maior mortalidade."
    },
    {
      id: "hos-uti-09",
      difficulty: "medio",
      question: "Quais medidas não farmacológicas, incentivadas pela equipe interdisciplinar e pelo psicólogo, têm forte evidência científica na prevenção e manejo do delirium na UTI?",
      options: [
        "Manter iluminação forte 24 horas por dia e restringir visitas familiares para evitar estímulos.",
        "Reorientação frequente, proteger sono, devolver óculos/aparelhos auditivos e presença familiar.",
        "Adotar contenção mecânica preventiva em todos os pacientes com mais de 65 anos na admissão.",
        "Substituir explicações verbais por alarmes sonoros contínuos para manter o paciente alerta."
      ],
      correctIndex: 1,
      explanation: "Privação sensorial, ausência de óculos ou próteses auditivas, fragmentação do sono e isolamento precipitam delirium. Pacotes multicomponentes (como ABCDEF) com medidas não farmacológicas reduzem drasticamente sua incidência e duração."
    },
    {
      id: "hos-uti-10",
      difficulty: "medio",
      question: "O que é um 'Diário de UTI' (ICU Diary) e qual seu principal benefício documentado na literatura sobre Síndrome Pós-UTI?",
      options: [
        "Livro administrativo utilizado pela coordenação para registrar ausências e escalas do setor.",
        "Caderno confidencial entregue apenas cinco anos após a alta para fins de arquivo histórico.",
        "Registro contábil diário dos insumos descartáveis consumidos em cada leito intensivo.",
        "Relato narrativo de equipe e família que ajuda a preencher lacunas, contextualizar delírios e reduzir TEPT."
      ],
      correctIndex: 3,
      explanation: "Sobreviventes de UTI frequentemente guardam memórias delirantes aterrorizantes (como sensação de cativeiro ou agressão). O Diário de UTI ancora os fatos reais vividos durante a sedação, reduzindo ansiedade, depressão e TEPT pós-alta."
    },
    {
      id: "hos-uti-11",
      difficulty: "medio",
      question: "No Brasil, diante de um atendimento hospitalar por tentativa de suicídio (violência autoprovocada), como o psicólogo e a equipe devem lidar com a notificação compulsória no SINAN?",
      options: [
        "Notificar em até 24h por dever sanitário legal voltado à vigilância e rede, sem caráter punitivo.",
        "Recusar a notificação alegando que o sigilo psicológico impede qualquer comunicação sanitária.",
        "Divulgar o caso nas redes institucionais do hospital para conscientização pública da cidade.",
        "Encaminhar boletim compulsório à delegacia policial para abertura de inquérito criminal."
      ],
      correctIndex: 0,
      explanation: "A violência autoprovocada é agravo de notificação compulsória imediata (em até 24 horas no SINAN, normas do Ministério da Saúde), com finalidade estritamente epidemiológica e de ativação sigilosa da RAPS — jamais policial ou punitiva."
    },
    {
      id: "hos-uti-12",
      difficulty: "medio",
      question: "O que designa a sigla PICS-F na literatura sobre Terapia Intensiva?",
      options: [
        "Protocolo de Intubação Controlada em Sala de Emergência e Urgência.",
        "Programa Institucional de Controle de Sedação Farmacológica na UTI.",
        "Síndrome Pós-UTI na Família: ansiedade, depressão, TEPT e luto complicado em familiares.",
        "Plano Interno de Custos e Faturamento Assistencial da Terapia Intensiva."
      ],
      correctIndex: 2,
      explanation: "A PICS-F (Post-Intensive Care Syndrome – Family) reconhece que familiares de pacientes críticos também sofrem altos índices de ansiedade, depressão, TEPT e luto prolongado — preveníveis com comunicação clara, visitas flexíveis e acolhimento."
    },
    {
      id: "hos-uti-13",
      difficulty: "medio",
      question: "Um paciente de 72 anos na UTI por pneumonia apresenta agitação súbita à noite, tenta retirar o acesso e diz 'há pessoas no teto'. A filha entra em pânico temendo 'loucura definitiva'. Qual psicoeducação e manejo são indicados?",
      options: [
        "Confirmar à filha a hipótese de esquizofrenia tardia irreversível exigindo vigilância contínua.",
        "Suspender a visitação da filha para evitar que testemunhe episódios confusionais noturnos.",
        "Confrontar o idoso com firmeza insistindo que ele está inventando as figuras visualizadas.",
        "Explicar o delirium como confusão aguda reversível, orientar fala calma e validar o medo sem reforçar."
      ],
      correctIndex: 3,
      explanation: "Psicoeducar familiares sobre o delirium desfaz o terror de 'enlouquecimento permanente' e capacita a filha a atuar como aliada na reorientação gentil, voz calma e acolhimento do medo sem discutir nem confirmar as alucinações."
    },
    {
      id: "hos-uti-14",
      difficulty: "medio",
      question: "Na UTI, o que demonstram os estudos recentes sobre a política de 'visita estendida' ou 'UTI aberta' (flexibilização de horários de familiares)?",
      options: [
        "Elevação dramática e inevitável das taxas de mortalidade por infecção hospitalar cruzada.",
        "Menos delirium, menor ansiedade e maior satisfação familiar, sem elevar taxas de infecção.",
        "Substituição progressiva dos cuidados técnicos de enfermagem pela atuação dos familiares.",
        "Piora consistente na qualidade da comunicação interdisciplinar entre médicos e psicólogos."
      ],
      correctIndex: 1,
      explanation: "Ensaios clínicos (incluindo o grande estudo brasileiro ICU Visits, Rosa et al., JAMA) demonstram benefícios claros da flexibilização de visitas na redução da ansiedade familiar e humanização da UTI, sem aumento de infecções com higiene adequada."
    },
    {
      id: "hos-uti-15",
      difficulty: "medio",
      question: "Em pronto-socorro, ao planejar a alta de um paciente atendido por tentativa de suicídio após estabilização clínica e avaliação de risco moderado/baixo, qual instrumento clínico-psicológico é boa prática baseada em evidências?",
      options: [
        "Contrato escrito em que o usuário jura nunca mais sentir tristeza ('contrato de não suicídio').",
        "Prescrição isolada de analgésico comum sem articulação com serviços territoriais de saúde.",
        "Plano de Segurança colaborativo (sinais, coping, contatos, meios letais) e vínculo à RAPS/CAPS.",
        "Orientação para manter o episódio em segredo absoluto perante sua rede afetiva e familiar."
      ],
      correctIndex: 2,
      explanation: "Enquanto 'contratos de não suicídio' carecem de eficácia comprovada, o Plano de Segurança colaborativo (Stanley & Brown) — combinando sinais de alerta, estratégias internas, rede de apoio, restrição de meios letais e transição ativa à RAPS — reduz novas tentativas."
    },
    {
      id: "hos-uti-16",
      difficulty: "medio",
      question: "Por que a privação de sono e a desorientação temporal são tão prevalentes e psicologicamente desgastantes em Unidades de Terapia Intensiva?",
      options: [
        "Luz contínua, alarmes, procedimentos noturnos, falta de relógios e sedativos fragmentam o sono.",
        "Pacientes críticos perdem biologicamente a necessidade fisiológica de completar ciclos de sono.",
        "Conversas prolongadas de acompanhantes durante visitas diurnas impedem o repouso noturno.",
        "Normativas hospitalares proíbem instalar janelas ou relógios visíveis em setores intensivos."
      ],
      correctIndex: 0,
      explanation: "A ecologia hipertecnológica da UTI rompe o ciclo circadiano e fragmenta o sono REM, precipitando irritabilidade, dor aumentada e delirium. Reduzir ruído/luz à noite, agrupar cuidados quando seguro e oferecer marcadores temporais protege a saúde mental."
    },
    {
      id: "hos-uti-17",
      difficulty: "dificil",
      question: "Um jovem vítima de acidente grave está acordado e intubado na UTI, taquicárdico e agitado; a equipe cogita aumentar a sedação. Usando prancha de comunicação, o psicólogo descobre que ele está em pânico sem saber se a esposa sobreviveu. O que o caso ilustra?",
      options: [
        "Que qualquer agitação em paciente intubado exige aumento imediato da sedação profunda.",
        "Que notícias sobre familiares acidentados devem ficar suspensas até a alta da terapia intensiva.",
        "Que quadros de agitação em trauma na UTI sinalizam abstinência alcoólica aguda não tratada.",
        "Que 'agitação' pode ser angústia comunicável e a CAA evita sedação excessiva e trauma agudo."
      ],
      correctIndex: 3,
      explanation: "Antes de intensificar sedativos (que aumentam delirium e tempo de ventilação), investigar dor, sede, desconforto ventilatório e angústia psíquica via Comunicação Alternativa e Aumentativa previne iatrogenia farmacológica e trauma emocional."
    },
    {
      id: "hos-uti-18",
      difficulty: "dificil",
      question: "Após 18 dias em ventilação mecânica, um paciente de 55 anos confessa com vergonha na enfermaria: 'Tenho certeza de que os enfermeiros me amarraram num porão e tentaram me envenenar; ainda tenho pesadelos acordado.' Como o psicólogo deve manejar?",
      options: [
        "Encaminhar denúncia formal imediata de maus-tratos à ouvidoria sem verificar histórico clínico.",
        "Desqualificar a narrativa dizendo 'isso é coisa da sua cabeça, esqueça e agradeça estar vivo'.",
        "Validar o medo real das memórias delirantes, psicoeducar sobre delirium/sedação e reconstruir fatos.",
        "Diagnosticar transtorno delirante crônico primário solicitando internação psiquiátrica urgente."
      ],
      correctIndex: 2,
      explanation: "Memórias delirantes pós-UTI têm realismo sensorial intenso, causam vergonha e alimentam TEPT. Acolher sem ridicularizar, explicar sua base neurobiológica (delirium/sedativos) e reconstruir a linha real dos acontecimentos com a família e o Diário de UTI traz alívio decisivo."
    },
    {
      id: "hos-uti-19",
      difficulty: "dificil",
      question: "No pronto-socorro, uma adolescente de 16 anos trazida após ingestão intencional de medicamentos pede ao psicólogo que não conte aos pais, temendo represálias severas. À luz do Código de Ética e do ECA, qual conduta é correta?",
      options: [
        "Manter sigilo absoluto e liberar a adolescente desacompanhada sem avisar responsáveis nem rede.",
        "Avaliar risco e violência doméstica, esclarecer limites éticos do sigilo e pactuar envolvimento seguro.",
        "Relatar todos os detalhes íntimos do atendimento na recepção do pronto-socorro diante dos pais.",
        "Recusar atendimento psicológico hospitalar a menores de 18 anos sem autorização judicial prévia."
      ],
      correctIndex: 1,
      explanation: "Diante de risco concreto à vida (Código de Ética, art. 10) e do dever protetivo do ECA, o sigilo é relativizado no menor prejuízo — sempre com transparência junto à adolescente, investigando possível violência doméstica e construindo o envolvimento mais seguro de responsáveis e/ou rede."
    },
    {
      id: "hos-uti-20",
      difficulty: "dificil",
      question: "Por que a transferência do paciente da UTI para a enfermaria geral ('alta da UTI'), embora comemorada clinicamente pela equipe, frequentemente desencadeia aumento agudo de ansiedade no paciente e na família ('ansiedade de transferência')?",
      options: [
        "Sair da vigilância intensiva contínua para menor monitorização gera sensação de desproteção.",
        "Pacientes desenvolvem dependência neuroquímica dos sinais sonoros regulares dos monitores.",
        "A enfermaria geral suspende protocolos de analgesia previstos para o período de terapia intensiva.",
        "A mudança de setor implica cobrança administrativa de novas taxas de permanência hospitalar."
      ],
      correctIndex: 0,
      explanation: "A 'ansiedade de transferência' (relocation stress) ocorre porque monitores e enfermagem 1:1 funcionavam como garantia de sobrevivência. Preparar paciente e família antecipadamente — apresentando a saída como conquista clínica e explicando a rotina segura da enfermaria — previne angústia."
    },
    {
      id: "hos-uti-21",
      difficulty: "dificil",
      question: "Na diferenciação diagnóstica à beira do leito entre delirium hipoativo e episódio depressivo maior em um paciente clínico internado, qual elemento clínico pesa mais fortemente a favor de delirium?",
      options: [
        "Choro reativo contextualizado ao conversar sobre saudades da família durante o atendimento.",
        "Déficit agudo de atenção, desorientação flutuante e rebaixamento da vigília ligados a causa clínica.",
        "História prévia de anedonia progressiva durante seis meses anteriores à internação hospitalar.",
        "Sentimentos persistentes de culpa com orientação preservada e capacidade atencional intacta."
      ],
      correctIndex: 1,
      explanation: "Embora delirium hipoativo e depressão compartilhem lentificação e retraimento, o início agudo, o curso flutuante, o comprometimento primário da atenção/vigília e a presença de fator orgânico precipitante apontam para delirium — exigindo investigação médica imediata."
    },
    {
      id: "hos-uti-22",
      difficulty: "dificil",
      question: "Após um acidente fatal com múltiplas vítimas da mesma família, qual intervenção psicológica inicial segue as diretrizes internacionais de Primeiros Cuidados Psicológicos (PCP / OMS) em detrimento do antigo 'debriefing psicológico obrigatório'?",
      options: [
        "Garantir segurança, escutar sem forçar relato traumático, apoiar necessidades práticas e rede.",
        "Conduzir relato obrigatório minucioso das cenas do acidente nas duas horas iniciais como catarse.",
        "Aplicar testes projetivos padronizados para prever quem desenvolverá estresse pós-traumático.",
        "Manter cada sobrevivente isolado em sala reservada por 24 horas sem contato com familiares."
      ],
      correctIndex: 0,
      explanation: "Ensaios clínicos evidenciaram que o debriefing compulsório precoce pode piorar sintomas de TEPT. Os Primeiros Cuidados Psicológicos (OMS: observar, escutar, conectar) priorizam segurança, conforto, suporte prático, respeito ao ritmo de fala e mobilização da rede."
    },
    {
      id: "hos-uti-23",
      difficulty: "dificil",
      question: "Durante um plantão de pronto-socorro, familiares de um paciente em parada cardiorrespiratória solicitam acompanhar a reanimação ou permanecem à porta em extremo desespero. O que aponta a literatura contemporânea sobre a 'presença familiar durante manobras de ressuscitação' (FPDR)?",
      options: [
        "Deve ser imposta obrigatoriamente mesmo quando os familiares preferem aguardar fora da sala.",
        "É vedada por diretrizes internacionais por elevar comprovadamente erros técnicos da equipe.",
        "Dispensa qualquer acompanhamento psicológico posterior caso o paciente evolua para o óbito.",
        "Quando desejada e mediada por facilitador exclusivo, pode reduzir dúvidas, culpa e TEPT no luto."
      ],
      correctIndex: 3,
      explanation: "Estudos controlados (como Jabre et al., NEJM) e diretrizes da AHA mostram que a presença familiar assistida — sempre opcional e acompanhada por profissional dedicado que explica e acolhe — reduz ansiedade, culpa e sintomas de TEPT sem prejudicar a equipe."
    },
    {
      id: "hos-uti-24",
      difficulty: "dificil",
      question: "Um paciente estável na UTI após tentativa de suicídio grave afirma sentir-se 'envergonhado por ocupar um leito de UTI enquanto pessoas doentes de verdade precisam dele'. Como o psicólogo deve acolher essa fala?",
      options: [
        "Concordar parcialmente para motivá-lo a cuidar melhor da própria saúde após a alta hospitalar.",
        "Mudar rapidamente de tema para evitar reativar pensamentos relacionados à tentativa recente.",
        "Validar o sofrimento psíquico como condição real de saúde digna de cuidado, desconstruindo culpa.",
        "Solicitar transferência imediata de setor para diminuir o constrangimento da equipe de plantão."
      ],
      correctIndex: 2,
      explanation: "A vergonha internalizada frequentemente reflete estigma social ou falas sutis ouvidas na emergência. Legitimar a dor psíquica como questão real de saúde e direito pleno à assistência fortalece o vínculo terapêutico e a adesão ao seguimento pós-alta."
    }
  ];

  // =========================================================================
  // 6. PSICO-ONCOLOGIA, DOR CRÔNICA E DOENÇAS GRAVES (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  q["hos-problema-oncologia"] = [
    {
      id: "hos-onc-01",
      difficulty: "facil",
      question: "Quem é mundialmente reconhecida como a fundadora da Psico-oncologia moderna, tendo criado o primeiro serviço de psiquiatria/psicologia oncológica no Memorial Sloan Kettering Cancer Center?",
      options: [
        "Karen Horney.",
        "Jimmie Holland.",
        "Melanie Klein.",
        "Mary Ainsworth."
      ],
      correctIndex: 1,
      explanation: "Jimmie Holland fundou e consolidou a Psico-oncologia como campo científico e clínico dedicado às dimensões emocionais, comportamentais e sociais do câncer em pacientes, familiares e equipes (criando também o conceito de distresse como 6º sinal vital)."
    },
    {
      id: "hos-onc-02",
      difficulty: "facil",
      question: "Na Psico-oncologia contemporânea, por que o termo 'distresse' (distress), recomendado pela NCCN, é amplamente adotado para rastreamento emocional rotineiro de pacientes com câncer?",
      options: [
        "Porque diagnostica de forma automática transtornos psicóticos agudos em pacientes oncológicos.",
        "Porque substitui protocolos quimioterápicos adjuvantes em tumores sólidos iniciais.",
        "Porque mensura exclusivamente alterações da pressão arterial durante a infusão venosa.",
        "Porque evita estigma psiquiátrico e cobre contínuo da vulnerabilidade normal ao sofrimento grave."
      ],
      correctIndex: 3,
      explanation: "Recomendado pela NCCN e avaliado por instrumentos como o Termômetro de Distresse, o termo 'distresse' (6º sinal vital na oncologia) reduz estigmas e permite rastrear precocemente sofrimentos emocionais, práticos, familiares e espirituais."
    },
    {
      id: "hos-onc-03",
      difficulty: "facil",
      question: "De acordo com a definição revisada da Associação Internacional para o Estudo da Dor (IASP, 2020), como a dor deve ser compreendida?",
      options: [
        "Experiência sensitiva e emocional desagradável ligada a dano real ou potencial, pessoal e plural.",
        "Fenômeno puramente físico existente apenas quando há lesão visível confirmada em imagem.",
        "Indicador direto de fragilidade psicológica sempre que persiste por mais de três meses.",
        "Reflexo neuromuscular periférico independente de fatores emocionais, cognitivos ou sociais."
      ],
      correctIndex: 0,
      explanation: "A revisão da IASP (2020) reafirma que dor e nocicepção não são sinônimos: a dor é sempre experiência pessoal modulada por fatores biológicos, psicológicos e sociais, e o relato de dor da pessoa deve sempre ser respeitado."
    },
    {
      id: "hos-onc-04",
      difficulty: "facil",
      question: "Quem formulou a clássica Teoria da Comporta da Dor (Gate Control Theory, 1965), demonstrando que processos cognitivos e emocionais modulam a transmissão dos sinais dolorosos na medula espinhal?",
      options: [
        "Sigmund Freud e Josef Breuer.",
        "Ivan Pavlov e Edward Thorndike.",
        "Ronald Melzack e Patrick Wall.",
        "Aaron Beck e Albert Ellis."
      ],
      correctIndex: 2,
      explanation: "Ronald Melzack e Patrick Wall (1965) superaram a visão linear puramente sensorial ao propor um mecanismo de 'comporta' no corno dorsal da medula espinhal modulado por vias cerebrais descendentes ligadas a atenção, emoção e crenças."
    },
    {
      id: "hos-onc-05",
      difficulty: "facil",
      question: "Em pacientes oncológicos submetidos a cirurgias como mastectomia, amputação ou confecção de ostomia (bolsa de colostomia), qual tema psicossocial costuma exigir escuta sensível e especializada?",
      options: [
        "Apenas o cálculo nutricional diário de proteínas durante o pós-operatório tardio.",
        "Exclusivamente a organização jurídica de pedidos previdenciários de aposentadoria.",
        "Alterações na imagem corporal, autoestima, identidade e vivência afetivo-sexual.",
        "Orientação definitiva de restrição ao convívio social após a cicatrização cirúrgica."
      ],
      correctIndex: 2,
      explanation: "Cirurgias que transformam visivelmente o esquema corporal mobilizam luto pelo corpo prévio, vergonha, medo de rejeição íntima e necessidade de reconstrução da identidade e da sexualidade."
    },
    {
      id: "hos-onc-06",
      difficulty: "facil",
      question: "Na rotina de pacientes com Doença Renal Crônica (DRC) em programa de hemodiálise, qual desafio psicológico é particularmente marcante?",
      options: [
        "Dependência crônica da máquina, restrições hídricas/alimentares, fístula e perda de autonomia.",
        "Expectativa realista de cura espontânea após as primeiras sessões ambulatoriais de diálise.",
        "Ausência de impacto emocional significativo pelo fato de o tratamento não exigir internação.",
        "Impossibilidade técnica de inserção do psicólogo nas equipes multiprofissionais de nefrologia."
      ],
      correctIndex: 0,
      explanation: "A hemodiálise impõe vínculo ambivalente de dependência a uma máquina que preserva a vida várias vezes por semana, com restrições rígidas de líquidos/dieta, marcas corporais e grande impacto laboral e afetivo."
    },
    {
      id: "hos-onc-07",
      difficulty: "facil",
      question: "O que significa o fenômeno conhecido na Psico-oncologia como 'medo de recidiva' (Fear of Cancer Recurrence)?",
      options: [
        "Receio específico de desenvolver alergia alimentar grave durante o pós-operatório imediato.",
        "Recusa persistente em realizar exames preventivos antes mesmo de qualquer suspeita clínica.",
        "Delírio persecutório raro desvinculado do histórico oncológico e dos sintomas corporais.",
        "Angústia persistente de que o câncer retorne ou progrida, agravada ante exames ou sintomas."
      ],
      correctIndex: 3,
      explanation: "O medo de recidiva (FCR) é uma das demandas psicológicas mais prevalentes entre sobreviventes de câncer, oscilando de vigilância esperada até sofrimento incapacitante que se intensifica diante de sintomas banais e exames de controle."
    },
    {
      id: "hos-onc-08",
      difficulty: "facil",
      question: "Na Psicocardiologia hospitalar, qual relação clínica robusta foi demonstrada entre depressão e pacientes que sofreram Infarto Agudo do Miocárdio (IAM)?",
      options: [
        "A depressão pós-infarto protege o miocárdio ao diminuir naturalmente o esforço físico diário.",
        "A depressão pós-IAM é prevalente e prediz pior adesão, novos eventos cardíacos e mortalidade.",
        "Pacientes cardiopatas apresentam índices muito baixos de ansiedade ou depressão após o infarto.",
        "A psicoterapia é contraindicada na cardiologia hospitalar por elevar a frequência cardíaca."
      ],
      correctIndex: 1,
      explanation: "A depressão pós-IAM constitui fator de risco independente para morbimortalidade cardíaca (via mecanismos comportamentais como baixa adesão e vias inflamatórias/autonômicas), sendo seu rastreamento recomendado por diretrizes cardiológicas."
    },
    {
      id: "hos-onc-09",
      difficulty: "medio",
      question: "Por que a Psico-oncologia baseada em evidências rejeita o mito da 'personalidade tipo C' causadora de câncer e a chamada 'tirania do pensamento positivo'?",
      options: [
        "Falta evidência de que traços causem câncer ou otimismo cure; tais mitos culpam o paciente.",
        "Emoções e rede de apoio social não produzem qualquer efeito sobre a qualidade de vida clínica.",
        "Pacientes em tratamento oncológico devem ser desencorajados a nutrir esperança durante a cura.",
        "Somente procedimentos cirúrgicos e fármacos possuem relevância no cuidado integral oncológico."
      ],
      correctIndex: 0,
      explanation: "Como enfatizou Jimmie Holland, a 'tirania do pensamento positivo' e o mito da 'personalidade que causa câncer' carecem de suporte empírico, silenciam emoções legítimas (medo, raiva, tristeza) e geram culpa cruel diante de recidivas."
    },
    {
      id: "hos-onc-10",
      difficulty: "medio",
      question: "Um paciente em quimioterapia passa a sentir náuseas e vômitos ao entrar no estacionamento do hospital ou sentir cheiro de álcool antes da medicação. Qual mecanismo explica o fenômeno e quais intervenções têm eficácia comprovada?",
      options: [
        "Simulação consciente para postergar sessões; requer confrontação diretiva e firme pela equipe.",
        "Disfunção neurológica degenerativa irreversível; requer apenas isolamento em quarto escuro.",
        "Náusea antecipatória por condicionamento clássico; relaxamento, imaginação e dessensibilização.",
        "Alergia genética aos materiais hospitalares sem resposta a estratégias comportamentais breves."
      ],
      correctIndex: 2,
      explanation: "Estímulos neutros (cheiros, salas, trajeto) emparelham-se ao efeito emético da quimioterapia por condicionamento pavloviano. Intervenções comportamentais como relaxamento muscular progressivo, imaginação guiada e dessensibilização sistemática têm forte evidência de eficácia."
    },
    {
      id: "hos-onc-11",
      difficulty: "medio",
      question: "No estudo psicológico da dor crônica, o que compõe o construto de 'catastrofização da dor' (Michael Sullivan)?",
      options: [
        "Habilidade adaptativa de respeitar limites corporais planejando pausas regulares de descanso.",
        "Diminuição patológica da sensibilidade dolorosa típica de neuropatias periféricas avançadas.",
        "Emprego contínuo de anti-inflamatórios de venda livre sem acompanhamento médico periódico.",
        "Padrão cognitivo-afetivo negativo marcado por ruminação, magnificação da ameaça e desamparo."
      ],
      correctIndex: 3,
      explanation: "Michael Sullivan (Pain Catastrophizing Scale) definiu três dimensões da catastrofização: ruminação (não conseguir parar de pensar na dor), magnificação (superestimar dano/ameaça) e desamparo — forte preditor de intensidade dolorosa e incapacidade."
    },
    {
      id: "hos-onc-12",
      difficulty: "medio",
      question: "Segundo o Modelo de Medo-Evitação da Dor Crônica (Vlaeyen & Linton), como a cinesiofobia (medo do movimento) perpetua a incapacidade do paciente?",
      options: [
        "O paciente exagera nos exercícios físicos ignorando completamente sinais de fadiga muscular.",
        "Catastrofização gera medo e evitação motora, levando a desuso, depressão e amplificação da dor.",
        "A imobilidade prolongada elimina definitivamente os impulsos nociceptivos enviados ao cérebro.",
        "A cinesiofobia restringe-se exclusivamente a quadros agudos de fraturas ósseas expostas."
      ],
      correctIndex: 1,
      explanation: "No modelo de Vlaeyen e Linton, diferentemente da dor aguda onde poupar protege o tecido, na dor crônica a evitação generalizada por medo de lesão gera descondicionamento físico, perda de reforçadores e hipervigilância, retroalimentando dor e incapacidade."
    },
    {
      id: "hos-onc-13",
      difficulty: "medio",
      question: "Na Terapia Cognitivo-Comportamental (TCC) aplicada à dor crônica, o que é a estratégia de 'pacing' (ritmo ou regulação de atividades)?",
      options: [
        "Intensificar drasticamente as tarefas em dias sem dor até atingir exaustão física completa.",
        "Alternar atividade e pausa por cotas planejadas — e não só pela dor — rompendo o ciclo exagero-colapso.",
        "Suspender por tempo indeterminado todas as atividades laborais, domésticas e de lazer social.",
        "Substituir exercícios fisioterapêuticos graduais por repouso absoluto contínuo no leito."
      ],
      correctIndex: 1,
      explanation: "O pacing (regulação por cotas de tempo/esforço, em vez de operar pelo ciclo 'boom-and-bust' de exagerar nos dias bons e colapsar depois) amplia previsibilidade funcional e permite retomar gradualmente atividades significativas."
    },
    {
      id: "hos-onc-14",
      difficulty: "medio",
      question: "Por que o encerramento do tratamento oncológico ativo (fim da quimioterapia ou radioterapia) costuma ser um momento paradoxalmente angustiante para muitos pacientes?",
      options: [
        "Porque o paciente deseja manter os efeitos colaterais físicos como sinal de cuidado constante.",
        "Porque a alta oncológica impede a manutenção de vínculos afetivos com a própria família.",
        "Porque a remissão clínica bloqueia neurobiologicamente a vivência de emoções positivas.",
        "Pela pressão para 'voltar ao normal', perda do contato semanal com a equipe e medo de recidiva."
      ],
      correctIndex: 3,
      explanation: "Na transição para a sobrevivência, muitos pacientes se sentem desprotegidos ao perder o monitoramento frequente da equipe enquanto ainda convivem com fadiga residual, mudanças corporais e medo de recidiva — exigindo suporte psicológico planejado."
    },
    {
      id: "hos-onc-15",
      difficulty: "medio",
      question: "O que significa 'scanxiety' (ansiedade de exames) na vivência de pacientes em acompanhamento oncológico?",
      options: [
        "Elevação aguda de ansiedade, insônia e hipervigilância nos dias de exames de controle e espera.",
        "Fobia específica restrita a agulhas observada apenas em crianças menores de três anos.",
        "Reação adversa neuroquímica direta provocada pelo contraste iodado no córtex pré-frontal.",
        "Indiferença afetiva adaptativa demonstrada diante de exames periódicos de estadiamento."
      ],
      correctIndex: 0,
      explanation: "A 'scanxiety' é uma resposta extremamente comum nos dias anteriores a tomografias, ressonâncias ou marcadores de seguimento, pois reativa a ameaça existencial de recidiva. Validar essa angústia e planejar estratégias de enfrentamento alivia muito o sofrimento."
    },
    {
      id: "hos-onc-16",
      difficulty: "medio",
      question: "Em pacientes cardiopatas pós-Infarto Agudo do Miocárdio, qual manifestação de ansiedade específica frequentemente prejudica a retomada da rotina, do trabalho e da vida sexual?",
      options: [
        "Indiferença completa aos sinais cardíacos levando ao abandono imediato das consultas médicas.",
        "Euforia maníaca contínua acompanhada de recusa de todas as recomendações cardiológicas.",
        "Ansiedade cardíaca/hipervigilância que lê qualquer aceleração do esforço como novo infarto.",
        "Comprometimento permanente da capacidade cognitiva de entender orientações pós-alta."
      ],
      correctIndex: 2,
      explanation: "Na ansiedade cardíaca (hipervigilância interoceptiva), taquicardias fisiológicas normais do exercício ou excitação sexual são interpretadas catastroficamente como ameaça de morte súbita, levando à evitação — manejável com psicoeducação e reabilitação gradual."
    },
    {
      id: "hos-onc-17",
      difficulty: "dificil",
      question: "Na Terapia de Aceitação e Compromisso (ACT) aplicada à dor crônica persistente, qual é o papel do conceito de 'aceitação da dor'?",
      options: [
        "Resignação passiva, desistência de projetos pessoais e recusa de tratamentos analgésicos.",
        "Convencer-se de que a dor é puramente imaginária e eliminável apenas por controle mental.",
        "Disposição ativa para conviver com sensações dolorosas sem luta rígida, agindo por valores.",
        "Substituição integral dos serviços médicos da dor e da fisioterapia pela psicoterapia verbal."
      ],
      correctIndex: 2,
      explanation: "Na ACT (McCracken; Hayes), aceitação não significa conformismo nem abrir mão de analgesia: é abandonar a luta rígida e improdutiva pelo controle absoluto da dor que paralisa a vida, investindo energia em ações guiadas por valores."
    },
    {
      id: "hos-onc-18",
      difficulty: "dificil",
      question: "Uma paciente de 42 anos em tratamento para câncer de mama relata tristeza, fadiga e dificuldade de concentração, mas sente culpa ao chorar porque parentes insistem que 'pensamento negativo faz o câncer voltar'. Qual intervenção é mais consistente?",
      options: [
        "Endossar o alerta dos familiares para que ela controle a tristeza e preserve a imunidade.",
        "Desconstruir o mito, validar tristeza, diferenciar fadiga de depressão e trabalhar limites.",
        "Recomendar o rompimento definitivo de contato com todos os familiares durante o tratamento.",
        "Prescrever visualização positiva prometendo remissão biológica garantida pelo otimismo."
      ],
      correctIndex: 1,
      explanation: "A Psico-oncologia científica protege a paciente da 'polícia emocional' do otimismo forçado, valida o direito à ambivalência e à tristeza, diferencia fadiga oncológica de depressão clínica e apoia o estabelecimento de limites saudáveis com a família."
    },
    {
      id: "hos-onc-19",
      difficulty: "dificil",
      question: "Na avaliação psicológica da depressão em pacientes oncológicos ou com doença renal crônica avançada, qual critério diferencial (critérios de Endicott) evita falsos diagnósticos causados por sintomas somáticos da doença ou do tratamento?",
      options: [
        "Priorizar sinais cognitivo-afetivos (anedonia, desesperança, culpa, ideação) sobre fadiga/apetite.",
        "Diagnosticar depressão maior em todo paciente que apresente perda ponderal acima de 5%.",
        "Desconsiderar o humor relatado baseando o diagnóstico exclusivamente em exames de hemograma.",
        "Assumir que sofrimento depressivo é sempre 'normal' na doença grave e dispensa intervenção."
      ],
      correctIndex: 0,
      explanation: "Os critérios substitutivos de Endicott (1984) substituem sintomas somáticos facilmente confundidos com câncer/quimioterapia (fadiga, insônia, perda de peso) por indicadores afetivo-cognitivos (anedonia, desesperança, retraimento, culpa, ideação suicida), evitando sobrediagnóstico e subdiagnóstico."
    },
    {
      id: "hos-onc-20",
      difficulty: "dificil",
      question: "Em um serviço de hemodiálise, um paciente de 58 anos falta repetidamente às sessões e chega com sobrecarga hídrica grave; a equipe o rotula de 'rebelde e autodestrutivo'. Como o psicólogo hospitalar deve investigar esse quadro?",
      options: [
        "Apoiar advertência escrita formal ameaçando o desligamento administrativo do programa.",
        "Classificar o comportamento como tentativa deliberada de suicídio sem escutar o paciente.",
        "Solicitar contenção física preventiva para impedi-lo de deixar a sala antes do término.",
        "Investigar barreiras práticas, depressão, crenças, perda de autonomia e vínculo sem julgamento."
      ],
      correctIndex: 3,
      explanation: "Em nefrologia, 'não adesão' raramente é mera rebeldia: frequentemente expressa depressão não diagnosticada, exaustão crônica, luto pela perda de controle corporal, barreiras de transporte/trabalho ou ruídos no vínculo com a equipe."
    },
    {
      id: "hos-onc-21",
      difficulty: "dificil",
      question: "Segundo a Teoria da Comporta de Melzack e Wall e a neurociência contemporânea da dor (neuromatriz), por que intervenções psicológicas como hipnose clínica, mindfulness e reestruturação cognitiva reduzem objetivamente a intensidade percebida da dor?",
      options: [
        "Porque induzem o paciente a subnotificar a nota real na escala visual analógica de dor.",
        "Porque bloqueiam quimicamente os nociceptores periféricos localizados na derme cutânea.",
        "Porque desativam permanentemente a condução elétrica das fibras nervosas A-delta e C.",
        "Porque ativam vias moduladoras descendentes (pré-frontal, cíngulo, PAG) inibindo amplificação."
      ],
      correctIndex: 3,
      explanation: "Estudos de neuroimagem demonstram que intervenções psicológicas modulam circuitos neurobiológicos concretos — córtex pré-frontal, cíngulo anterior, substância cinzenta periaquedutal e opioides endógenos — inibindo a amplificação nociceptiva na medula."
    },
    {
      id: "hos-onc-22",
      difficulty: "dificil",
      question: "Um paciente submetido à laringectomia total por câncer de cabeça e pescoço relata isolamento severo, vergonha do traqueostoma e perda da voz laríngea. Qual abordagem interdisciplinar é mais coerente com a Psico-oncologia?",
      options: [
        "Aconselhar aceitação passiva do isolamento definitivo como consequência inevitável da cirurgia.",
        "Evitar mencionar alterações faciais ou vocais nos atendimentos para não causar constrangimento.",
        "Elaborar luto pela voz e imagem corporal, articular fonoaudiologia e incluir a família na retomada.",
        "Focar somente em lembranças infantis mantendo fora do atendimento a vivência do traqueostoma."
      ],
      correctIndex: 2,
      explanation: "Tumores de cabeça e pescoço impactam rosto, voz e alimentação — pilares da identidade e convivência — associando-se a alto risco de depressão e suicídio. A reabilitação articula psicologia, fonoaudiologia (voz esofágica/prótese/laringe eletrônica) e suporte familiar."
    },
    {
      id: "hos-onc-23",
      difficulty: "dificil",
      question: "Na Psico-oncologia, a literatura aponta que a 'sexualidade' após tratamentos oncológicos (radioterapia pélvica, hormonioterapia, prostatectomia) é frequentemente negligenciada pelas equipes. Como o psicólogo hospitalar pode contribuir?",
      options: [
        "Esperar que o paciente inicie o assunto sozinho, pois perguntar seria invasão de privacidade.",
        "Abrir espaço acolhedor (ex.: modelo PLISSIT), ampliar a visão além da penetração e acolher o casal.",
        "Recomendar abstinência sexual obrigatória por cinco anos após qualquer terapia oncológica.",
        "Sinalizar que questões afetivo-sexuais são secundárias diante da conquista da sobrevivência."
      ],
      correctIndex: 1,
      explanation: "No modelo PLISSIT (Permission, Limited Information, Specific Suggestions, Intensive Therapy), simplesmente oferecer permissão acolhedora para falar sobre intimidade e sexualidade já alivia grande sofrimento silenciado em pacientes e parceiros."
    },
    {
      id: "hos-onc-24",
      difficulty: "dificil",
      question: "Na abordagem de pacientes com 'dor nociplástica' (como na fibromialgia) ou dor crônica musculoesquelética sem lesão inflamatória proporcional nos exames, qual mensagem clínica é mais terapêutica e cientificamente acurada?",
      options: [
        "A dor é real por sensibilização do SNC — não 'frescura' — e abordagens integradas recalibram.",
        "Como a ressonância não mostra lesão proporcional, não existe dor verdadeira no organismo.",
        "A dor só cessará após identificar uma lesão oculta por meio de cirurgias exploratórias.",
        "Repouso absoluto prolongado é a medida mais segura para evitar irritar o sistema nervoso."
      ],
      correctIndex: 0,
      explanation: "A neuroeducação em dor explica a sensibilização central de forma acessível, validando a realidade neurobiológica do sofrimento (combatendo o estigma de 'coisa da cabeça') e engajando o paciente em movimento gradual, sono, psicoterapia e cuidado integrado."
    }
  ];

  // =========================================================================
  // 7. PEDIATRIA, UTI NEONATAL E OBSTETRÍCIA (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  q["hos-problema-pediatria"] = [
    {
      id: "hos-ped-01",
      difficulty: "facil",
      question: "Qual legislação brasileira garante à criança e ao adolescente hospitalizados o direito à permanência em tempo integral de um dos pais ou responsável no hospital (alojamento conjunto)?",
      options: [
        "Código de Trânsito Brasileiro (CTB).",
        "Consolidação das Leis do Trabalho (CLT).",
        "Lei de Diretrizes e Bases da Educação (LDB).",
        "Estatuto da Criança e do Adolescente (ECA, art. 12)."
      ],
      correctIndex: 3,
      explanation: "O art. 12 do ECA (Lei nº 8.069/1990) assegura que estabelecimentos de saúde devem proporcionar condições para a permanência em tempo integral de um dos pais ou responsável nos casos de internação de criança ou adolescente."
    },
    {
      id: "hos-ped-02",
      difficulty: "facil",
      question: "No preparo psicológico pré-cirúrgico infantil, qual é o papel principal do 'Brinquedo Terapêutico Instrucional'?",
      options: [
        "Explicar ludicamente procedimentos (acesso, anestesia, cirurgia) reduzindo medos e fantasias.",
        "Distrair a criança para conduzi-la ao centro cirúrgico sem que perceba o que acontecerá.",
        "Mensurar o quociente intelectual da criança antes da indução anestésica na sala cirúrgica.",
        "Dispensar legalmente a assinatura do termo de consentimento esclarecido pelos responsáveis."
      ],
      correctIndex: 0,
      explanation: "O Brinquedo Terapêutico Instrucional utiliza bonecos e materiais hospitalares adaptados para antecipar e simbolizar o procedimento na linguagem da infância, ampliando previsibilidade, cooperação e senso de controle."
    },
    {
      id: "hos-ped-03",
      difficulty: "facil",
      question: "O que estabelece a Lei Federal nº 11.104/2005 em relação aos hospitais brasileiros que oferecem atendimento pediátrico em regime de internação?",
      options: [
        "Proibição preventiva de brinquedos em enfermarias públicas por risco de infecção hospitalar.",
        "Obrigatoriedade de instalação e funcionamento de brinquedotecas em hospitais com pediatria.",
        "Restrição da visita familiar em unidades pediátricas a intervalos breves de quinze minutos.",
        "Isolamento individual compulsório de crianças menores de dez anos durante toda a internação."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 11.104/2005 torna obrigatória a instalação de brinquedotecas em unidades de saúde com internação pediátrica, reconhecendo o brincar como direito e recurso fundamental de desenvolvimento e elaboração emocional."
    },
    {
      id: "hos-ped-04",
      difficulty: "facil",
      question: "Na atenção humanizada ao recém-nascido prematuro ou de baixo peso na UTI Neonatal, o que caracteriza o Método Canguru?",
      options: [
        "Manutenção contínua do recém-nascido em incubadora fechada sem toque parental até seis meses.",
        "Protocolo exclusivamente farmacológico direcionado à maturação pulmonar fetal na maternidade.",
        "Cuidado humanizado com contato pele a pele precoce, manejo ambiental protetor e protagonismo.",
        "Alta hospitalar imediata para o domicílio logo após o nascimento prematuro de muito baixo peso."
      ],
      correctIndex: 2,
      explanation: "Adotado como Política Nacional pelo Ministério da Saúde, o Método Canguru integra contato pele a pele progressivo, redução de ruído/luz, aleitamento e participação ativa da família — favorecendo estabilidade clínica e formação do vínculo pais-bebê."
    },
    {
      id: "hos-ped-05",
      difficulty: "facil",
      question: "Na UTI Neonatal, o que significa o conceito de 'luto pelo bebê imaginário' vivenciado pelos pais de um recém-nascido prematuro extremo ou com malformação?",
      options: [
        "Elaboração da perda do bebê idealizado na gestação para investir no bebê real hospitalizado.",
        "Recusa legal permanente dos genitores em efetuar o registro civil da criança no cartório.",
        "Diagnóstico psiquiátrico agudo de alucinação visual puerperal na mãe recém-internada.",
        "Incapacidade afetiva irreversível dos pais de formarem apego seguro com recém-nascidos."
      ],
      correctIndex: 0,
      explanation: "Inspirado na psicanálise perinatal (Lebovici; Maldonado), o conceito reconhece que pais idealizam um bebê saudável durante a gravidez; acolher o luto por esse 'bebê imaginário' abre caminho para o encontro afetivo genuíno com o bebê real da UTIN."
    },
    {
      id: "hos-ped-06",
      difficulty: "facil",
      question: "Como se diferencia o 'Baby Blues' (disforia puerperal) da Depressão Pós-Parto (DPP) no acompanhamento obstétrico e puerperal?",
      options: [
        "Baby Blues demanda internação psiquiátrica urgente; DPP costuma regredir em apenas 24 horas.",
        "DPP restringe-se a mães adotivas; Baby Blues ocorre apenas após partos cirúrgicos cesáreos.",
        "São denominações regionais equivalentes para o mesmo quadro depressivo grave do puerpério.",
        "Baby Blues é frequente, leve e regride em ~2 semanas; DPP é intensa, persistente e incapacita."
      ],
      correctIndex: 3,
      explanation: "O Baby Blues atinge cerca de 50% a 80% das puérperas nos primeiros dias com choro fácil e labilidade, cedendo espontaneamente em até ~2 semanas com acolhimento; já a DPP é mais grave, persistente e requer avaliação e tratamento especializado."
    },
    {
      id: "hos-ped-07",
      difficulty: "facil",
      question: "Por que se orienta pais e equipe pediátrica a NÃO mentirem para a criança dizendo 'não vai doer nada' antes de uma punção venosa ou 'vamos passear no parque' antes de ir ao hospital?",
      options: [
        "Porque crianças pequenas carecem de memória episódica suficiente para notar a contradição.",
        "Porque a promessa irreal reduz a dor física imediata por mecanismo placebo duradouro.",
        "Porque a mentira quebra a confiança básica, agrava o desamparo e aumenta resistência futura.",
        "Porque o ECA proíbe que familiares conversem com a criança antes de procedimentos clínicos."
      ],
      correctIndex: 2,
      explanation: "Comunicação honesta e acolhedora ('vai dar uma picadinha rápida, você pode chorar e eu vou segurar sua mão') preserva a confiança nos adultos e mobiliza recursos reais de enfrentamento, ao contrário da mentira que produz traição e pânico futuro."
    },
    {
      id: "hos-ped-08",
      difficulty: "facil",
      question: "Qual é o objetivo do 'Brinquedo Terapêutico Dramático' (ou catártico) no atendimento psicológico à criança hospitalizada?",
      options: [
        "Manter exclusivamente a sequência de conteúdos escolares de matemática na enfermaria.",
        "Permitir expressar medos e inverter papéis (aplicar injeção no boneco) para elaborar vivências.",
        "Mensurar exclusivamente a destreza motora fina para orientar sessões de fisioterapia.",
        "Distrair a criança evitando que ela mencione sua doença durante toda a hospitalização."
      ],
      correctIndex: 1,
      explanation: "No Brinquedo Terapêutico Dramático, a criança sai da passividade frente aos procedimentos invasivos e assume o papel ativo no brincar simbólico (como ser o médico que examina o boneco), elaborando angústias, raiva e medos."
    },
    {
      id: "hos-ped-09",
      difficulty: "medio",
      question: "Nos estudos clássicos de John Bowlby e James Robertson sobre crianças pequenas hospitalizadas e separadas de suas figuras de apego sem acompanhante, quais três fases comportamentais sequenciais foram descritas?",
      options: [
        "Euforia inicial, curiosidade exploratória e adaptação tranquila à rotina da enfermaria.",
        "Negação imediata, barganha afetiva e aceitação racional da permanência hospitalar.",
        "Protesto (busca ativa), desespero (retraimento profundo) e desligamento defensivo aparente.",
        "Insônia aguda, hiperatividade contínua e amnésia autobiográfica definitiva pós-alta."
      ],
      correctIndex: 2,
      explanation: "Bowlby e Robertson mostraram que a aparente 'calma' na fase de desligamento (detachment) não era boa adaptação, mas defesa grave frente à ruptura do apego — evidência histórica fundamental para a conquista do alojamento conjunto pediátrico."
    },
    {
      id: "hos-ped-10",
      difficulty: "medio",
      question: "Uma criança de 5 anos que já tinha controle esfincteriano volta a urinar na cama, pede mamadeira e fala infantilizado na segunda semana de internação. Como o psicólogo deve interpretar e orientar a família?",
      options: [
        "Diagnosticar deficiência intelectual adquirida e solicitar investigação neurológica urgente.",
        "Entender como regressão transitória defensiva frente ao estresse, acolhendo sem humilhação.",
        "Instruir os pais a repreenderem com rigor a criança para que retome condutas de sua idade.",
        "Restringir a permanência materna na enfermaria por entender que o cuidado excessivo a mima."
      ],
      correctIndex: 1,
      explanation: "A regressão comportamental transitória é defesa frequente na hospitalização infantil diante da perda de controle e dor. Acolher sem punição nem vergonha, preservando rotinas possíveis, favorece a retomada natural das conquistas após a melhora."
    },
    {
      id: "hos-ped-11",
      difficulty: "medio",
      question: "Por que crianças em idade pré-escolar (cerca de 2 a 6 anos, pensamento pré-operacional) frequentemente interpretam a doença ou procedimentos dolorosos como 'castigo' por terem desobedecido aos pais?",
      options: [
        "Porque já dominam plenamente explicações científicas causais sobre vírus, bactérias e genes.",
        "Exclusivamente porque profissionais de saúde usam a doença como ameaça disciplinar habitual.",
        "Porque nessa idade ainda não conseguem diferenciar sensações de dor física e tristeza afetiva.",
        "Pelo egocentrismo cognitivo e pensamento mágico típicos da fase, ligando doença à própria culpa."
      ],
      correctIndex: 3,
      explanation: "No estágio pré-operacional (Piaget), egocentrismo e pensamento mágico levam a criança a acreditar que adoeceu por desobediência ou pensamentos ruins. Verbalizar claramente que a doença NÃO é castigo nem culpa dela alivia enorme sofrimento silencioso."
    },
    {
      id: "hos-ped-12",
      difficulty: "medio",
      question: "Na maternidade, qual é a conduta de acolhimento psicológico e institucional recomendada para uma mulher e sua família que acabam de sofrer uma perda gestacional tardia (natimorto) ou óbito neonatal?",
      options: [
        "Validar o luto, evitar enfermaria com bebês vivos se possível e respeitar desejos de despedida.",
        "Consolar dizendo 'você é jovem, logo engravida de novo' e retirar todo vestígio do bebê.",
        "Alocá-la em enfermaria com recém-nascidos vivos para estimular motivação para futura gestação.",
        "Impedir a permanência do parceiro ou acompanhante na sala para reduzir a carga emocional."
      ],
      correctIndex: 0,
      explanation: "O luto perinatal frequentemente é deslegitimado. Evitar exposição desnecessária a enfermarias com recém-nascidos vivos quando viável e oferecer (sem impor) contato, nomeação e lembranças (pulseira, carimbo do pezinho) dignificam a perda e protegem a elaboração."
    },
    {
      id: "hos-ped-13",
      difficulty: "medio",
      question: "Qual instrumento breve de rastreamento, validado no Brasil, é amplamente recomendado na atenção obstétrica e puerperal para triagem de sintomas de Depressão Pós-Parto?",
      options: [
        "Mini-Exame do Estado Mental (MEEM).",
        "Escala de Depressão Pós-Parto de Edimburgo (EPDS).",
        "Escala de Coma de Glasgow (ECG).",
        "Matrizes Progressivas Coloridas de Raven."
      ],
      correctIndex: 1,
      explanation: "A EPDS (Cox, Holden & Sagovsky, 10 itens) evita confundir alterações somáticas normais do puerpério (sono, apetite) com depressão e inclui item específico de rastreio para ideação de autoagressão, sendo padrão-ouro em triagem perinatal."
    },
    {
      id: "hos-ped-14",
      difficulty: "medio",
      question: "No cuidado em saúde mental puerperal na maternidade, quais sinais caracterizam a Psicose Puerperal e por que ela constitui uma emergência psiquiátrica?",
      options: [
        "Choro fácil e sensibilidade transitória nos três primeiros dias com crítica preservada.",
        "Cansaço físico acumulado nas madrugadas em razão da livre demanda de amamentação.",
        "Início agudo pós-parto com confusão, delírios, alucinações e alto risco de suicídio/infanticídio.",
        "Apreensão comum de mães de primeira viagem ao realizar os primeiros banhos do bebê."
      ],
      correctIndex: 2,
      explanation: "Embora rara (1–2 por 1.000 partos), a psicose puerperal tem instalação rápida nas primeiras semanas após o parto (delírios frequentemente envolvendo o bebê, desorientação, alucinações, labilidade extrema) e exige manejo psiquiátrico urgente protegendo mãe e recém-nascido."
    },
    {
      id: "hos-ped-15",
      difficulty: "medio",
      question: "Em uma enfermaria pediátrica, quais especificidades psicossociais o psicólogo precisa priorizar ao atender um adolescente internado por doença crônica ou trauma?",
      options: [
        "Escuta privativa articulada aos pais, respeito ao pudor/autonomia, imagem corporal e pares.",
        "Condução idêntica à de uma criança de 4 anos, dialogando apenas com os pais sobre o cuidado.",
        "Restrição integral ao contato digital com amigos e escola para manter foco exclusivo no quadro.",
        "Desconsiderar conflitos de adesão ao tratamento atribuindo-os apenas à rebeldia da idade."
      ],
      correctIndex: 0,
      explanation: "Na adolescência, a internação colide com autonomia, privacidade corporal e pertencimento a pares. Garantir espaço de escuta confidencial dentro dos limites éticos, envolver o jovem nas decisões e manter vínculos escolares/afetivos eleva significativamente a adesão."
    },
    {
      id: "hos-ped-16",
      difficulty: "medio",
      question: "Na UTI Neonatal, é muito comum que mães de bebês prematuros expressem intensa autoculpabilização ('eu deveria ter repousado mais', 'meu corpo falhou'). Qual intervenção psicológica é mais adequada?",
      options: [
        "Investigar detalhadamente cada comportamento materno na gestação para confirmar a causa.",
        "Encerrar o assunto rapidamente dizendo 'pare de bobeira, o que importa é que está na UTI'.",
        "Afastar a mãe da unidade neonatal até que consiga visitar a incubadora sem demonstrar choro.",
        "Acolher a dor da ruptura, psicoeducar sobre causas multifatoriais e fortalecer cuidados ativos."
      ],
      correctIndex: 3,
      explanation: "A culpa materna tenta atribuir sentido à imprevisibilidade da prematuridade. Acolher sem banalizar, oferecer psicoeducação sobre a multifatorialidade clínica e incluir a mãe em cuidados concretos (toque, voz, ordenha, canguru) fortalece vínculo e autoestima."
    },
    {
      id: "hos-ped-17",
      difficulty: "dificil",
      question: "Uma menina de 8 anos com leucemia recém-diagnosticada pergunta ao psicólogo: 'Eu vou morrer? Por que minha mãe chora escondida no banheiro?' Os pais haviam pedido para não falar em 'câncer'. Qual condução equilibra cuidado à criança e à família?",
      options: [
        "Explorar o que ela percebe e teme sem mentir, acolher e trabalhar comunicação dosada com os pais.",
        "Mentir categoricamente afirmando ser apenas uma gripe comum e evitar retomar a pergunta.",
        "Ignorar o pedido parental e expor imediatamente à criança as estatísticas reais de mortalidade.",
        "Impedir a entrada da mãe no quarto até que consiga suprimir por completo o choro diante da filha."
      ],
      correctIndex: 0,
      explanation: "Crianças captam rapidamente o clima afetivo e o choro escondido dos adultos; o silêncio deixa espaço para fantasias ainda mais aterrorizantes. O psicólogo escuta o que a menina já entende sem mentir e ajuda os pais a construir uma verdade acolhedora e dosada."
    },
    {
      id: "hos-ped-18",
      difficulty: "dificil",
      question: "Em um serviço de Obstetrícia, qual fenômeno explica o conceito de 'luto não reconhecido' (disenfranchised grief, Kenneth Doka) frequentemente observado após abortamentos espontâneos no primeiro trimestre ou perdas neonatais?",
      options: [
        "Ausência natural de qualquer investimento afetivo materno antes do nascimento a termo.",
        "Alteração neurológica puerperal transitória que bloqueia a memória episódica do parto.",
        "Recusa defensiva da mulher em admitir simbolicamente que esteve grávida no trimestre.",
        "Perda significativa sem validação ou rito social, fazendo pais viverem dor em silêncio."
      ],
      correctIndex: 3,
      explanation: "Kenneth Doka definiu o luto não reconhecido como perdas que não recebem legitimação social ou rituais de despedida — muito frequente em abortamentos e perdas neonatais, onde frases minimizadoras silenciam os pais e agravam o sofrimento."
    },
    {
      id: "hos-ped-19",
      difficulty: "dificil",
      question: "Durante a preparação de uma criança de 6 anos para um procedimento doloroso inevitável (punção lombar ou acesso venoso difícil), qual conjunto de estratégias baseadas em evidências reduz mais dor percebida e sofrimento?",
      options: [
        "Conter a criança de surpresa sem explicação exigindo silêncio absoluto durante a punção.",
        "Negociar promessas de presentes caros em troca de a criança não chorar durante o exame.",
        "Preparo breve adaptado, cuidador calmo, pequenas escolhas concretas e distração/respiração.",
        "Exibir gravações cirúrgicas reais de adultos na noite anterior para dessensibilização."
      ],
      correctIndex: 2,
      explanation: "Evidências em dor pediátrica (Blount; Chambers) demonstram que explicação honesta, margem real de escolha (qual dedo/adesivo), distração ativa (bolhas de sabão regulam a expiração) e coaching parental reduzem dor e choro — enquanto hiper-tranquilização ansiosa os piora."
    },
    {
      id: "hos-ped-20",
      difficulty: "dificil",
      question: "Na UTI Neonatal, um casal cujo prematuro está gravemente instável há 20 dias reduz muito as visitas; a equipe comenta que 'os pais não gostam do bebê e estão abandonando'. Qual leitura psicodinâmica/sistêmica o psicólogo oferece?",
      options: [
        "Confirmar negligência afetiva e solicitar encaminhamento imediato para perda do poder familiar.",
        "Investigar medo de apego e perda, exaustão/DPP e barreiras sociais (transporte, trabalho, filhos).",
        "Exigir pernoite obrigatório da mãe na cadeira sob pena de suspender boletins médicos diários.",
        "Assumir integralmente a função afetiva parental pela equipe de enfermagem na incubadora."
      ],
      correctIndex: 1,
      explanation: "O afastamento na UTIN frequentemente traduz medo defensivo de investir afetivamente num bebê ameaçado de morte, depressão pós-parto ou barreiras concretas (passagem, outros filhos, trabalho). Escutar antes de julgar permite acolher e reaproximar a família."
    },
    {
      id: "hos-ped-21",
      difficulty: "dificil",
      question: "No acompanhamento de crianças com doenças crônicas graves ou hospitalizações recorrentes, o que a literatura destaca sobre os 'irmãos saudáveis' que permanecem em casa?",
      options: [
        "Ficam protegidos de qualquer repercussão emocional por não passarem por procedimentos físicos.",
        "Devem permanecer completamente alheios ao diagnóstico do irmão até alcançarem a maioridade.",
        "Desenvolvem sistematicamente maior estabilidade emocional devido à rotina independente em casa.",
        "Podem viver sensação de abandono, ciúme com culpa e parentificação, pedindo escuta e inclusão."
      ],
      correctIndex: 3,
      explanation: "Irmãos saudáveis são frequentemente invisibilizados nas internações prolongadas: vivenciam medo de adoecer, ciúme seguido de culpa e sobrecarga precoce de papéis domésticos. Informações adequadas à idade, inclusão e espaço próprio de cuidado são altamente protetores."
    },
    {
      id: "hos-ped-22",
      difficulty: "dificil",
      question: "Na assistência obstétrica brasileira, como a psicologia hospitalar compreende a prevenção e o manejo psicológico da chamada 'violência obstétrica'?",
      options: [
        "Considera o termo restrito a intercorrências biológicas imprevisíveis durante o trabalho de parto.",
        "Reconhece desrespeito, falta de consentimento ou veto a acompanhante como potenciais traumas.",
        "Orienta a puérpera a esquecer maus-tratos vividos no parto para preservar o aleitamento materno.",
        "Entende a presença do acompanhante como concessão discricionária decidida pelo plantonista."
      ],
      correctIndex: 1,
      explanation: "A Lei do Acompanhante (Lei nº 11.108/2005 e Lei nº 14.737/2023) protege a mulher; vivências de humilhação, desamparo ou procedimentos sem consentimento esclarecido constituem forte risco de TEPT pós-parto e depressão, exigindo escuta acolhedora e educação da equipe."
    },
    {
      id: "hos-ped-23",
      difficulty: "dificil",
      question: "Ao avaliar uma mãe internada na maternidade em razão de gravidez de alto risco (internação prolongada pré-parto por pré-eclâmpsia grave ou risco de prematuridade), qual foco preventivo do psicólogo hospitalar é mais relevante?",
      options: [
        "Trabalhar afastamento de casa, medo de morte fetal/materna, perda de controle e eventual UTIN.",
        "Evitar mencionar qualquer hipótese de UTI Neonatal para preservar otimismo incondicional.",
        "Concentrar o acompanhamento apenas em aulas teóricas de introdução alimentar pós-desmame.",
        "Restringir visitas do parceiro e familiares para evitar variações na pressão arterial materna."
      ],
      correctIndex: 0,
      explanation: "A internação prolongada na gestação de alto risco antecipa rupturas familiares e medos intensos pela vida da mãe e do bebê; o suporte psicológico pré-natal fortalece o enfrentamento e prepara gradualmente para cenários como eventual passagem pela UTIN."
    },
    {
      id: "hos-ped-24",
      difficulty: "dificil",
      question: "Em Cuidados Paliativos Pediátricos (criança com doença neurológica degenerativa ou câncer avançado refratário), qual especificidade distingue o acompanhamento psicológico pediátrico do paliativo adulto?",
      options: [
        "Crianças em cuidados paliativos devem ser dispensadas de atividades lúdicas e contato escolar.",
        "Cuidados paliativos pediátricos iniciam-se apenas após a suspensão definitiva da alimentação.",
        "Articula desenvolvimento contínuo, compreensão infantil da morte e dor parental pela inversão vital.",
        "Na pediatria, decisões devem priorizar tentativas experimentais infinitas acima do conforto."
      ],
      correctIndex: 2,
      explanation: "Nos cuidados paliativos pediátricos, o psicólogo apoia a criança a viver o presente com sentido (incluindo o brincar e a compreensão da morte segundo a faixa etária) enquanto sustenta pais e irmãos frente à 'inversão da ordem natural da vida'."
    }
  ];

  // =========================================================================
  // 8. SAÚDE DA EQUIPE, BARIÁTRICA, TRANSPLANTES E DOAÇÃO (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  q["hos-problema-equipe"] = [
    {
      id: "hos-eqp-01",
      difficulty: "facil",
      question: "Segundo o modelo clássico de Christina Maslach e Susan Jackson, quais são as três dimensões que caracterizam a Síndrome de Burnout em profissionais de saúde?",
      options: [
        "Exaustão emocional, despersonalização (cinismo) e baixa realização profissional.",
        "Euforia ocupacional, perfeccionismo estético e hiperatividade motora nos plantões.",
        "Amnésia retrógrada seletiva, insônia primária e fobia social generalizada.",
        "Ansiedade de separação aguda, luto antecipatório e delirium hipoativo."
      ],
      correctIndex: 0,
      explanation: "Maslach e Jackson definiram o Burnout — reconhecido na CID-11 (QD85) como fenômeno ocupacional — por exaustão emocional, despersonalização (distanciamento cínico frente a pacientes/trabalho) e senso reduzido de realização/eficácia profissional."
    },
    {
      id: "hos-eqp-02",
      difficulty: "facil",
      question: "O que é um 'Grupo Balint', dispositivo clássico voltado ao cuidado e à formação reflexiva de equipes de saúde no hospital?",
      options: [
        "Treinamento prático intensivo restrito a protocolos cirúrgicos de emergência traumática.",
        "Psicoterapia analítica grupal obrigatória centrada na infância dos médicos e enfermeiros.",
        "Espaço reflexivo para discutir casos focando emoções e contratransferência na relação clínica.",
        "Reunião administrativa de auditoria financeira hospitalar e controle disciplinar de ponto."
      ],
      correctIndex: 2,
      explanation: "Criado pelo psicanalista Michael Balint nos anos 1950, o Grupo Balint oferece um espaço estruturado para profissionais examinarem a relação clínica e seus afetos diante de casos difíceis, reduzindo desgaste sem transformar o grupo em terapia pessoal."
    },
    {
      id: "hos-eqp-03",
      difficulty: "facil",
      question: "O que define a 'Fadiga por Compaixão' (Charles Figley) em profissionais que atuam continuamente em UTIs, oncologia e emergências hospitalares?",
      options: [
        "Déficit constitucional de empatia identificado desde os semestres iniciais da graduação.",
        "Decisão sindical coletiva de recusar escalas extraordinárias durante feriados prolongados.",
        "Reação alérgica dermatológica decorrente do uso contínuo de equipamentos estéreis no turno.",
        "Desgaste emocional profundo por exposição empática prolongada ao trauma e dor dos pacientes."
      ],
      correctIndex: 3,
      explanation: "Charles Figley descreveu a fadiga por compaixão como o 'custo de cuidar': um esgotamento empático-traumático decorrente do contato contínuo com o sofrimento intenso dos usuários, exigindo supervisão, suporte institucional e autocuidado."
    },
    {
      id: "hos-eqp-04",
      difficulty: "facil",
      question: "Na avaliação psicológica pré-operatória de candidatos à cirurgia bariátrica, qual deve ser a postura ética e clínica do psicólogo?",
      options: [
        "Atuar como juiz punitivo que aprova ou reprova definitivamente o candidato em consulta única.",
        "Avaliação compreensiva e educativa (hábitos, expectativas, saúde mental, rede) visando cuidado.",
        "Assegurar ao candidato que o emagrecimento resolverá automaticamente conflitos conjugais antigos.",
        "Basear integralmente o parecer cirúrgico no resultado de um único teste psicométrico de QI."
      ],
      correctIndex: 1,
      explanation: "A avaliação psicológica bariátrica não tem papel policialesco nem burocrático: busca compreender hábitos alimentares, expectativas realistas, saúde mental e suporte social, preparando o sujeito para as transformações permanentes do pós-operatório."
    },
    {
      id: "hos-eqp-05",
      difficulty: "facil",
      question: "No Brasil, quem detém legalmente a decisão final de autorizar ou não a doação de órgãos de um paciente falecido após confirmação de morte encefálica (Lei nº 10.211/2001)?",
      options: [
        "A equipe médica plantonista da terapia intensiva, independentemente da posição dos parentes.",
        "A diretoria clínica administrativa da instituição hospitalar onde foi constatado o óbito.",
        "A família do falecido (cônjuge ou parente maior até o segundo grau), exigindo diálogo prévio.",
        "O registro antigo na carteira de identidade (RG), prevalecendo mesmo contra a família atual."
      ],
      correctIndex: 2,
      explanation: "Desde a Lei nº 10.211/2001, a autorização para doação de órgãos no Brasil pertence exclusivamente à família (cônjuge ou parente maior de idade até o 2º grau). Por isso, expressar o desejo em vida aos familiares e acolhê-los com ética é decisivo."
    },
    {
      id: "hos-eqp-06",
      difficulty: "facil",
      question: "O que significa clinicamente e legalmente o diagnóstico de 'Morte Encefálica' (ME), regulamentado no Brasil pela Resolução CFM nº 2.173/2017?",
      options: [
        "Coma profundo transitório mantendo possibilidade real de despertar espontâneo em semanas.",
        "Perda definitiva e irreversível de todas as funções do encéfalo, configurando morte real.",
        "Sedação farmacológica intensa aplicada para facilitar cirurgias cardíacas de longa duração.",
        "Diagnóstico aplicável exclusivamente quando há autorização familiar prévia para captação."
      ],
      correctIndex: 1,
      explanation: "Morte encefálica (Res. CFM nº 2.173/2017) é morte real, definitiva e irreversível (incluindo o tronco encefálico), não se confundindo com coma nem estado vegetativo — mesmo com o coração batendo artificialmente sob ventilador e drogas."
    },
    {
      id: "hos-eqp-07",
      difficulty: "facil",
      question: "Na avaliação psicológica pré-transplante de órgãos sólidos (rim, fígado ou coração), por que a avaliação do histórico de adesão ao tratamento e da rede de suporte social é considerada central?",
      options: [
        "Porque a sobrevida do enxerto exige imunossupressores contínuos, consultas e rede de apoio.",
        "Porque candidatos em vulnerabilidade de renda são automaticamente retirados da fila do SUS.",
        "Porque o transplante bem-sucedido dispensa definitivamente o uso futuro de medicamentos.",
        "Porque apenas candidatos formalmente casados têm respaldo jurídico para receber um órgão."
      ],
      correctIndex: 0,
      explanation: "A não adesão aos imunossupressores é uma das maiores causas de rejeição e perda do enxerto. Avaliar barreiras emocionais e sociais antes do transplante serve para planejar suporte preventivo — jamais para discriminar por renda ou estado civil."
    },
    {
      id: "hos-eqp-08",
      difficulty: "facil",
      question: "O que caracteriza a 'Traumatização Vicária' (McCann & Pearlman) em profissionais de saúde mental e hospitalares?",
      options: [
        "Sensação elevada de realização pessoal ao acompanhar a recuperação clínica de pacientes graves.",
        "Cansaço físico breve após um plantão intenso que desaparece após uma boa noite de descanso.",
        "Desinteresse continuado do profissional em atualizar protocolos clínicos e leituras científicas.",
        "Alterações cumulativas nas crenças de segurança, confiança e mundo pelo contato com traumas."
      ],
      correctIndex: 3,
      explanation: "McCann e Pearlman descreveram a traumatização vicária como mudanças profundas nos esquemas cognitivos do profissional (segurança, confiança, controle, intimidade) provocadas pelo engajamento empático repetido com narrativas traumáticas."
    },
    {
      id: "hos-eqp-09",
      difficulty: "medio",
      question: "Na abordagem familiar para possível doação de órgãos após confirmação de morte encefálica, o que recomenda a técnica baseada em evidências conhecida como 'desacoplamento' (decoupling)?",
      options: [
        "Solicitar autorização para doação de órgãos antes mesmo de concluir os exames confirmatórios.",
        "Anunciar a morte encefálica e pedir a doação na mesma frase rápida para abreviar a conversa.",
        "Afastar os parentes do setor enquanto a equipe hospitalar decide sozinha sobre a captação.",
        "Separar temporalmente a comunicação clara da morte da abordagem posterior de doação sem pressão."
      ],
      correctIndex: 3,
      explanation: "O desacoplamento separa em dois momentos a comunicação inequívoca da morte encefálica (permitindo assimilação e acolhimento do choque) e a entrevista posterior sobre doação conduzida por equipe capacitada (CIHDOTT/OPO), evitando desconfiança."
    },
    {
      id: "hos-eqp-10",
      difficulty: "medio",
      question: "Um médico residente da UTI procura o psicólogo da própria unidade pedindo para iniciar psicoterapia individual semanal por sofrimento conjugal e sintomas de burnout. Qual conduta é eticamente mais adequada?",
      options: [
        "Acolher pontualmente, explicar o conflito de duplo vínculo na equipe e encaminhar à rede externa.",
        "Iniciar psicoterapia semanal formal no posto de enfermagem para poupar o tempo do residente.",
        "Recusar qualquer escuta imediata e comunicar formalmente à chefia a fragilidade do residente.",
        "Relatar o conflito conjugal na reunião multiprofissional para sensibilizar os colegas de plantão."
      ],
      correctIndex: 0,
      explanation: "Atuar como colega de equipe e simultaneamente psicoterapeuta individual gera conflito de papéis (duplo vínculo) e compromete sigilo e neutralidade. A conduta ética combina acolhimento pontual respeitoso e encaminhamento efetivo à saúde do trabalhador ou rede externa."
    },
    {
      id: "hos-eqp-11",
      difficulty: "medio",
      question: "O que significa o fenômeno do 'Sofrimento Moral' (Moral Distress), conceituado por Andrew Jameton e altamente prevalente em equipes hospitalares de terapia intensiva e emergência?",
      options: [
        "Divergência acadêmica estritamente teórica sobre a nomenclatura científica de medicamentos.",
        "Angústia ao saber a conduta eticamente correta, mas ser impedido por barreiras institucionais.",
        "Indiferença afetiva completa diante de falhas graves ou desigualdades observadas na assistência.",
        "Apreensão rotineira quanto a pequenos deslizes gramaticais na redação do prontuário digital."
      ],
      correctIndex: 1,
      explanation: "Andrew Jameton definiu sofrimento moral como a dor ética vivida quando o profissional reconhece o que deveria fazer pelo paciente (ex.: evitar distanásia ou oferecer insumo adequado), mas esbarra em barreiras hierárquicas, legais ou de recursos."
    },
    {
      id: "hos-eqp-12",
      difficulty: "medio",
      question: "Qual risco psicológico e comportamental pós-operatório amplamente documentado em estudos longitudinais precisa ser cuidadosamente avaliado e prevenido em pacientes submetidos à cirurgia bariátrica (especialmente bypass gástrico)?",
      options: [
        "Desenvolvimento inevitável de fobia específica intensa dirigida a ambientes hospitalares.",
        "Comprometimento permanente da capacidade cognitiva de aprender novas línguas estrangeiras.",
        "Maior risco de transtorno por uso de álcool, retorno de compulsão e vulnerabilidade a autolesão.",
        "Remissão espontânea garantida de qualquer transtorno de humor presente antes da cirurgia."
      ],
      correctIndex: 2,
      explanation: "Após o bypass gástrico, a absorção alcoólica acelera e a comida deixa de atuar como regulador emocional imediato; estudos longitudinais (como LABS-2) mostram aumento do risco de transtorno por uso de álcool e autolesão/suicídio, exigindo seguimento contínuo."
    },
    {
      id: "hos-eqp-13",
      difficulty: "medio",
      question: "Na avaliação psicológica de um candidato a DOADOR VIVO de rim (por exemplo, um irmão ou filho do paciente renal crônico), qual questão ética é absolutamente prioritária para o psicólogo?",
      options: [
        "Garantir decisão autônoma livre de coerção familiar e oferecer desistência protegida sem expô-lo.",
        "Persuadir o familiar hesitante a assinar a autorização rapidamente para encurtar a fila do SUS.",
        "Entrevistar doador e receptor sempre juntos na mesma sala para checar coincidência dos relatos.",
        "Dispensar a entrevista psicológica do doador vivo quando os exames imunológicos forem compatíveis."
      ],
      correctIndex: 0,
      explanation: "Entrevistar o doador vivo separadamente assegura espaço sigiloso para avaliar coerção moral, chantagem afetiva ou interesse financeiro; caso queira desistir, a equipe deve protegê-lo (ex.: alegando contraindicação clínica inespecífica) sem expô-lo à família."
    },
    {
      id: "hos-eqp-14",
      difficulty: "medio",
      question: "Entre receptores de órgãos provenientes de doador falecido, qual vivência emocional específica costuma emergir tanto durante a espera na fila única quanto após o transplante bem-sucedido?",
      options: [
        "Certeza racional permanente de que o novo órgão jamais sofrerá episódios de rejeição aguda.",
        "Indiferença afetiva completa em relação à história ou à procedência do órgão recebido.",
        "Aumento imediato da rejeição à psicoterapia em todos os pacientes após a alta cirúrgica.",
        "Ambivalência, 'culpa do sobrevivente' pela morte do doador, fantasias e medo de rejeição."
      ],
      correctIndex: 3,
      explanation: "Receptores de doador falecido frequentemente vivem gratidão entrelaçada à 'culpa do sobrevivente' (saber que sua vida dependeu de uma morte trágica), fantasias sobre características do doador e ansiedade frente ao risco de rejeição."
    },
    {
      id: "hos-eqp-15",
      difficulty: "medio",
      question: "Na classificação da CID-11 (Organização Mundial da Saúde), qual implicação prática e política decorre de o Burnout ser definido como um 'fenômeno ocupacional' e não como um transtorno mental individual isolado?",
      options: [
        "Indica que profissionais esgotados não necessitam de acolhimento psicológico especializado.",
        "Desloca a culpa individual para condições e organização do trabalho, mantendo cuidado clínico.",
        "Impede juridicamente que trabalhadores da saúde solicitem afastamento médico por exaustão.",
        "Comprova que o esgotamento hospitalar origina-se exclusivamente de conflitos domésticos."
      ],
      correctIndex: 1,
      explanation: "Enquadrar o Burnout como fenômeno ocupacional (QD85) supera a psicologização individual ('falta de resiliência') e aponta a responsabilidade das condições de trabalho (escalas, sobrecarga, falta de suporte), sem negar cuidado clínico às comorbidades."
    },
    {
      id: "hos-eqp-16",
      difficulty: "medio",
      question: "Durante a entrevista familiar sobre doação de órgãos após morte encefálica, uma família expressa recusa por motivos religiosos ou angústia diante da integridade do corpo. Qual deve ser a postura da equipe e do psicólogo?",
      options: [
        "Insistir exibindo histórias de crianças na fila única para convencer os parentes pela culpa.",
        "Encerrar bruscamente o acolhimento solicitando que a família desocupe a sala com rapidez.",
        "Acolher e respeitar plenamente a recusa sem coerção, mantendo suporte ao luto e dignidade.",
        "Registrar no prontuário que os familiares adotaram conduta egoísta e contrária à solidariedade."
      ],
      correctIndex: 2,
      explanation: "A entrevista familiar de doação é um ato ético de cuidado ao luto, jamais uma venda coercitiva: respeitar a recusa sem julgamento preserva a credibilidade do sistema nacional de transplantes e protege a família de culpa traumática."
    },
    {
      id: "hos-eqp-17",
      difficulty: "dificil",
      question: "Na avaliação psicológica pré-bariátrica de uma paciente de 34 anos, o psicólogo identifica Transtorno de Compulsão Alimentar (TCA) ativo e episódio depressivo moderado sem tratamento atual. Qual conduta representa recomendação técnica responsável?",
      options: [
        "Contraindicar definitivamente a cirurgia bariátrica pelo restante da vida da paciente.",
        "Sugerir adiamento protetivo temporário com plano terapêutico prévio e critérios claros de retorno.",
        "Liberar a cirurgia imediatamente apostando que a restrição gástrica curará sozinha a compulsão.",
        "Omitir os achados clínicos no parecer psicológico para evitar frustrar a expectativa da usuária."
      ],
      correctIndex: 1,
      explanation: "Contraindicações psicológicas à cirurgia bariátrica costumam ser temporárias e protetivas ('vamos tratar primeiro para que sua cirurgia seja mais segura'), evitando tanto a aprovação imprudente quanto o veto definitivo punitivo."
    },
    {
      id: "hos-eqp-18",
      difficulty: "dificil",
      question: "Segundo estudos sobre causas de recusa familiar à doação de órgãos no Brasil, qual fator modificável ligado à assistência hospitalar pesa de forma decisiva na negativa das famílias?",
      options: [
        "Exclusivamente a redução de campanhas institucionais veiculadas em televisão aberta.",
        "O grau elevado de escolaridade universitária predominante entre familiares entrevistados.",
        "O excesso de tempo reservado pela equipe assistencial para acolher parentes na enfermaria.",
        "Falhas de comunicação e acolhimento na UTI, desconfiança e incompreensão da morte encefálica."
      ],
      correctIndex: 3,
      explanation: "A decisão sobre doação constrói-se ao longo de toda a internação: comunicação transparente, cuidado digno percebido pela família e clareza empática sobre a irreversibilidade da morte encefálica (mesmo com o coração batendo) reduzem recusas por desconfiança."
    },
    {
      id: "hos-eqp-19",
      difficulty: "dificil",
      question: "Um candidato a transplante hepático por cirrose alcoólica está em abstinência há 8 meses, frequenta o CAPS-AD e tem forte apoio da esposa. Um membro da equipe questiona se 'quem bebeu merece um fígado'. Como o psicólogo intervém?",
      options: [
        "Sustentar análise bioética e científica (justiça), avaliando adesão, rede e prevenção sem moralismo.",
        "Concordar com a exclusão moral para priorizar doentes hepáticos sem histórico de dependência.",
        "Abster-se de opinar na reunião por entender que a inclusão em fila é atribuição só cirúrgica.",
        "Emitir declaração garantindo formalmente que o paciente nunca mais terá recaída no futuro."
      ],
      correctIndex: 0,
      explanation: "A avaliação em transplantes combate estigmas morais com base na bioética da justiça e em evidências clínicas: o transtorno por uso de álcool é condição de saúde tratável, avaliada objetivamente por engajamento terapêutico, suporte social e plano de prevenção de recaída."
    },
    {
      id: "hos-eqp-20",
      difficulty: "dificil",
      question: "Em uma UTI com alta mortalidade recente, a direção pede ao psicólogo hospitalar 'uma palestra motivacional de 30 minutos para eliminar o burnout da enfermagem'. Qual resposta institucional é mais consistente?",
      options: [
        "Aceitar o pedido e ministrar frases motivacionais cobrando resiliência individual da equipe.",
        "Recusar qualquer ação com trabalhadores afirmando que psicólogos hospitalares só atendem doentes.",
        "Apontar limites de palestras pontuais e propor grupos reflexivos contínuos e revisão de sobrecarga.",
        "Aplicar testes de personalidade na equipe e entregar à diretoria o ranking dos mais frágeis."
      ],
      correctIndex: 2,
      explanation: "Palestras motivacionais isoladas frente à exaustão estrutural podem elevar o cinismo da equipe. A atuação institucional consistente combina dispositivos contínuos de escuta (Grupos Balint, rodas pós-óbito) e diálogo com a gestão sobre escalas, sobrecarga e suporte."
    },
    {
      id: "hos-eqp-21",
      difficulty: "dificil",
      question: "No acompanhamento psicológico de um protocolo de morte encefálica na UTI, como deve ocorrer a comunicação e a participação da família ao longo das etapas previstas na Resolução CFM nº 2.173/2017?",
      options: [
        "A norma proíbe comunicar qualquer suspeita à família antes da conclusão dos dois exames finais.",
        "Os familiares devem ser comunicados apenas depois da transferência do corpo para o necrotério.",
        "A presença da família substitui o exame complementar obrigatório previsto na regulamentação.",
        "Informar desde a abertura do protocolo e permitir médico de confiança reduz choque e desconfiança."
      ],
      correctIndex: 3,
      explanation: "A Resolução CFM nº 2.173/2017 determina esclarecer os familiares desde a abertura do protocolo de suspeita de ME, assegurando inclusive o direito de indicar médico de confiança para acompanhar os exames — transparência que amortiza o choque e fortalece a confiança."
    },
    {
      id: "hos-eqp-22",
      difficulty: "dificil",
      question: "O que diferencia conceitualmente 'Fadiga por Compaixão' (ou Estresse Traumático Secundário) de 'Burnout' clássico no trabalho hospitalar?",
      options: [
        "Burnout nasce de estressores organizacionais graduais; fadiga por compaixão vem da exposição empática.",
        "Burnout restringe-se à categoria médica; fadiga por compaixão acomete apenas psicólogos clínicos.",
        "Fadiga por compaixão melhora progressivamente quando o profissional acumula mais plantões extras.",
        "Os dois constructos são opostos e jamais coexistem no mesmo profissional de terapia intensiva."
      ],
      correctIndex: 0,
      explanation: "Avaliados em conjunto na escala ProQOL (Stamm), o Burnout desenvolve-se gradualmente por sobrecarga e disfunções organizacionais, enquanto a Fadiga por Compaixão/Estresse Traumático Secundário pode instalar-se mais rápido pela exposição empática ao trauma agudo (inclusive com intrusões e hipervigilância)."
    },
    {
      id: "hos-eqp-23",
      difficulty: "dificil",
      question: "Em um protocolo de avaliação psicológica pré-cirurgia bariátrica, por que a Resolução CFP nº 06/2019 (sobre elaboração de documentos psicológicos) orienta rigor quanto à validade temporal, linguagem técnica clara e contextualização no documento emitido?",
      options: [
        "Para garantir que o documento tenha validade permanente por dez anos sem novas entrevistas.",
        "Para permitir incluir transcrições íntimas detalhadas do paciente na via entregue ao convênio.",
        "Porque o estado psíquico é dinâmico: o texto deve ser objetivo, sigiloso, situado e com recomendações.",
        "Porque o laudo psicológico substitui legalmente o termo de consentimento assinado pelo cirurgião."
      ],
      correctIndex: 2,
      explanation: "A Resolução CFP nº 06/2019 estabelece que documentos psicológicos não são rótulos eternos: devem responder objetivamente à demanda, explicitar procedimentos, preservar sigilo estrito, delimitar o caráter temporal da avaliação e propor recomendações de cuidado contínuo."
    },
    {
      id: "hos-eqp-24",
      difficulty: "dificil",
      question: "Qual conceito complementar à fadiga por compaixão, medido pela escala ProQOL (Beth Hudnall Stamm), atua como fator protetor central para a saúde mental de profissionais de equipes hospitalares?",
      options: [
        "Dissociação afetiva defensiva total diante de qualquer perda ocorrida no plantão.",
        "Satisfação por Compaixão: prazer, propósito e eficácia derivados de cuidar bem em equipe.",
        "Acúmulo voluntário de plantões noturnos consecutivos sem pausas regenerativas semanais.",
        "Distanciamento cínico rígido cultivado como estratégia única de autoproteção emocional."
      ],
      correctIndex: 1,
      explanation: "Na escala ProQOL (Beth Hudnall Stamm), a Satisfação por Compaixão expressa o sentido, o propósito e a realização derivados de conseguir ajudar pessoas em sofrimento — atuando como poderoso amortecedor contra burnout e trauma secundário quando respaldada por apoio institucional."
    }
  ];
})();
