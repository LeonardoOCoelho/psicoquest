(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. FUNDAMENTOS & SETTING HOSPITALAR (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("hos-teoria-fundamentos", [
    {
      id: "hos-teoria-fundamentos-e01",
      difficulty: "facil",
      question: "Na literatura brasileira de Psicologia Hospitalar (como Bellkiss Romano e Maria Lívia Tourinho Moretto), o que se entende por 'setting interno' do psicólogo?",
      options: [
        "A postura ética, o rigor teórico e a escuta clínica mantidos mesmo sem sala física fixa.",
        "A reserva obrigatória de uma sala acusticamente isolada dentro de cada ala cirúrgica.",
        "O conjunto de normas administrativas da diretoria que regula horários de visita hospitalar.",
        "O protocolo padronizado de testes projetivos aplicados exclusivamente em pacientes acamados."
      ],
      correctIndex: 0,
      explanation: "Como o ambiente hospitalar é atravessado por ruídos, interrupções e deslocamentos entre leitos, autores como Bellkiss Romano e Maria Lívia Tourinho Moretto ressaltam que o verdadeiro enquadre é interno: reside na consistência teórica, na postura ética e na sustentação de um espaço de escuta singular onde quer que o sujeito esteja."
    },
    {
      id: "hos-teoria-fundamentos-e02",
      difficulty: "facil",
      question: "Na Política Nacional de Humanização (PNH/HumanizaSUS), como é conceituada a diretriz do 'Acolhimento' no ambiente hospitalar?",
      options: [
        "Como triagem administrativa inicial restrita à recepção para conferência de documentos pessoais.",
        "Como postura ética de escuta qualificada, reconhecimento das necessidades e responsabilização pelo cuidado.",
        "Como política de hotelaria hospitalar voltada à padronização estética de recepções e corredores.",
        "Como encaminhamento imediato de toda queixa emocional para atendimento ambulatorial pós-alta."
      ],
      correctIndex: 1,
      explanation: "Para a PNH do Ministério da Saúde, acolher não se reduz a um setor ou guichê de recepção; trata-se de uma diretriz ética, estética e política transversal a toda a equipe, envolvendo escuta qualificada, análise de vulnerabilidades e construção responsável de respostas ao sofrimento do usuário."
    },
    {
      id: "hos-teoria-fundamentos-e03",
      difficulty: "facil",
      question: "Qual entidade científica nacional, fundada em 1997, teve papel decisivo na articulação de congressos, publicações e fortalecimento da Psicologia Hospitalar como campo específico no Brasil?",
      options: [
        "Associação Brasileira de Psiquiatria Comunitária (ABPC).",
        "Federação Nacional de Medicina Psicossomática (FNMP).",
        "Sociedade Brasileira de Psicologia Hospitalar (SBPH).",
        "Conselho Nacional de Reabilitação Clínica (CNRC)."
      ],
      correctIndex: 2,
      explanation: "Fundada em 1997, com protagonismo de pioneiras como Bellkiss Wilma Romano, a Sociedade Brasileira de Psicologia Hospitalar (SBPH) consolidou periódicos, congressos nacionais e diretrizes formativas que embasaram inclusive o reconhecimento oficial da especialidade pelo CFP em 2000."
    },
    {
      id: "hos-teoria-fundamentos-e04",
      difficulty: "facil",
      question: "Durante uma internação aguda, é frequente que um adulto previamente autônomo passe a pedir ajuda excessiva, chore facilmente e busque apoio constante dos acompanhantes. Como a Psicologia Hospitalar compreende inicialmente essa regressão?",
      options: [
        "Como indicador definitivo de transtorno de personalidade dependente estruturado antes da doença.",
        "Como manipulação consciente voltada a prolongar indevidamente o tempo de permanência no leito.",
        "Como sinal neurológico específico de comprometimento cortical irreversível associado à febre.",
        "Como mecanismo defensivo transitório e frequentemente adaptativo diante da vulnerabilidade física."
      ],
      correctIndex: 3,
      explanation: "No adoecimento grave e na hospitalização, a perda temporária do controle sobre o próprio corpo favorece uma regressão emocional transitória. A literatura hospitalar (Simonetti; Angerami-Camon) orienta acolhê-la sem julgamento moral, ajudando o paciente a recuperar gradualmente sua autonomia possível."
    },
    {
      id: "hos-teoria-fundamentos-e05",
      difficulty: "facil",
      question: "Em relação à origem da demanda de atendimento, qual diferença fundamental distingue a clínica de consultório particular da prática no hospital geral?",
      options: [
        "No hospital o atendimento costuma surgir por busca ativa ou pedido da equipe, não só por demanda espontânea.",
        "No consultório o paciente raramente escolhe o momento de iniciar terapia, enquanto no hospital sempre solicita.",
        "No hospital o psicólogo só pode abordar pacientes que tenham encaminhamento escrito da atenção primária.",
        "No consultório a família define o contrato terapêutico adulto, enquanto no hospital ela nunca participa."
      ],
      correctIndex: 0,
      explanation: "Enquanto na clínica privada o sujeito geralmente busca terapia por iniciativa própria, no hospital a demanda inicial costuma vir da equipe, da família ou da busca ativa do psicólogo. Cabe ao profissional transformar essa indicação institucional em oferta respeitosa que possa gerar demanda subjetiva."
    },
    {
      id: "hos-teoria-fundamentos-e06",
      difficulty: "facil",
      question: "Qual é uma contribuição central da participação sistemática do psicólogo nos 'rounds' (visitas multiprofissionais ou passagens de plantão) da enfermaria?",
      options: [
        "Substituir a chefia médica na definição de exames laboratoriais e critérios de alta clínica.",
        "Integrar dados psicossociais e emocionais ao plano terapêutico compartilhado pela equipe.",
        "Relatar detalhadamente todos os segredos biográficos obtidos nos atendimentos individuais.",
        "Aplicar sanções administrativas a profissionais que descumpram metas de humanização."
      ],
      correctIndex: 1,
      explanation: "A presença do psicólogo nos rounds interdisciplinares permite traduzir aspectos subjetivos, familiares e de adesão pertinentes ao cuidado integral, prevenindo ruídos assistenciais e fortalecendo a corresponsabilização clínica sem violar o sigilo ético."
    },
    {
      id: "hos-teoria-fundamentos-e07",
      difficulty: "facil",
      question: "Na Política Nacional de Humanização (PNH), qual é o fundamento clínico-social da diretriz 'Visita Aberta e Direito a Acompanhante'?",
      options: [
        "Transferir integralmente aos familiares a responsabilidade técnica pelos cuidados de enfermagem.",
        "Reduzir custos operacionais da hotelaria hospitalar por meio da rotatividade livre nos corredores.",
        "Preservar os vínculos afetivos e a rede social do usuário como fatores protetores na recuperação.",
        "Garantir fiscalização policial informal sobre a conduta diária dos profissionais plantonistas."
      ],
      correctIndex: 2,
      explanation: "A PNH estabelece a visita aberta e o direito ao acompanhante para evitar o isolamento afetivo e a despersonalização do paciente internado. A manutenção da rede socioafetiva reduz ansiedade, melhora a adesão terapêutica e humaniza a experiência da hospitalização."
    },
    {
      id: "hos-teoria-fundamentos-e08",
      difficulty: "facil",
      question: "De acordo com a Carta dos Direitos dos Usuários da Saúde no Brasil, qual prerrogativa fundamental deve ser assegurada ao paciente internado em relação à sua assistência?",
      options: [
        "Dispensa automática de qualquer consentimento para procedimentos considerados rotineiros pela equipe.",
        "Proibição de consultar seu próprio prontuário antes do encerramento administrativo da internação.",
        "Obrigação de aceitar a presença de estudantes em exames íntimos independentemente de concordância.",
        "Acesso a informações claras sobre seu quadro, identificação dos profissionais e respeito à autonomia."
      ],
      correctIndex: 3,
      explanation: "A Carta dos Direitos dos Usuários da Saúde (Portaria MS nº 1.820/2009) assegura atendimento humanizado, identificação visível dos profissionais, acesso ao prontuário e informações claras e compreensíveis sobre diagnóstico, riscos e opções terapêuticas, pilares defendidos pela Psicologia Hospitalar."
    },
    {
      id: "hos-teoria-fundamentos-e09",
      difficulty: "facil",
      question: "No modelo de gestão do cuidado proposto pela PNH para hospitais gerais, como atua a 'Equipe de Referência' junto ao paciente internado?",
      options: [
        "Um conjunto interdisciplinar de profissionais que acompanha longitudinalmente o usuário e coordena seu PTS.",
        "Um grupo externo de auditores administrativos que avalia apenas o tempo médio de permanência no leito.",
        "Uma comissão exclusivamente médica que delega tarefas pontuais sem discussão com demais profissões.",
        "Um plantão rotativo diário em que nenhum profissional mantém vínculo contínuo com o caso clínico."
      ],
      correctIndex: 0,
      explanation: "A Equipe de Referência, formulada por Gastão Wagner de Sousa Campos e incorporada pela PNH, organiza o cuidado em torno de uma equipe interdisciplinar responsável pelo acompanhamento contínuo de determinado conjunto de leitos, favorecendo vínculo, corresponsabilidade e construção do Projeto Terapêutico Singular (PTS)."
    },
    {
      id: "hos-teoria-fundamentos-e10",
      difficulty: "medio",
      question: "Em 'O que pode um analista no hospital?', Maria Lívia Tourinho Moretto propõe uma distinção importante sobre a inserção institucional do psicólogo. O que diferencia estar 'na equipe médica' de estar 'na equipe de saúde'?",
      options: [
        "Na equipe de saúde o psicólogo abandona sua teoria; na equipe médica mantém independência clínica.",
        "Na equipe médica há submissão ao discurso biomédico; na equipe de saúde há interlocução entre saberes.",
        "Na equipe médica atua-se apenas em hospitais privados; na equipe de saúde atua-se apenas no SUS.",
        "Na equipe de saúde o psicólogo coordena prescrições; na equipe médica limita-se a aplicar testes."
      ],
      correctIndex: 1,
      explanation: "Moretto (2001) argumenta que trabalhar submetido à lógica exclusiva da 'equipe médica' tende a diluir a escuta subjetiva em pedidos de adaptação; já integrar uma 'equipe de saúde' pressupõe reconhecimento da diferença discursiva, permitindo que a Psicologia sustente a dimensão do sujeito em diálogo interdisciplinar."
    },
    {
      id: "hos-teoria-fundamentos-e11",
      difficulty: "medio",
      question: "Ao redigir uma evolução psicológica no prontuário multiprofissional conforme a Resolução CFP nº 01/2009, qual conjunto de informações é tecnicamente adequado e eticamente seguro?",
      options: [
        "Relato literal de conflitos extraconjugais, fantasias íntimas e nomes de terceiros citados pelo paciente.",
        "Apenas a assinatura e o carimbo do psicólogo, omitindo qualquer avaliação para resguardar o sigilo.",
        "Estado emocional observado, compreensão da doença, suporte sociofamiliar, condutas e encaminhamentos.",
        "Hipóteses inconscientes não verificadas acompanhadas de recomendações de troca de antibióticos."
      ],
      correctIndex: 2,
      explanation: "A Resolução CFP nº 01/2009 determina que o prontuário multiprofissional receba registros objetivos e estritamente pertinentes ao cuidado em equipe — como reações emocionais à internação, nível de compreensão do quadro, recursos de enfrentamento, rede de apoio e plano de seguimento — mantendo segredos íntimos em registro documental privativo."
    },
    {
      id: "hos-teoria-fundamentos-e12",
      difficulty: "medio",
      question: "Como se caracteriza a contribuição pioneira de Bellkiss Wilma Romano na consolidação da Psicologia Hospitalar no Instituto do Coração (InCor-HCFMUSP) a partir da década de 1970?",
      options: [
        "Restringiu o serviço a atendimentos voluntários eventuais desvinculados de ensino e pesquisa.",
        "Propôs substituir integralmente a psicologia hospitalar pela medicina comportamental ambulatorial.",
        "Limitou a atuação psicológica exclusivamente à seleção ocupacional de funcionários do hospital.",
        "Estruturou um serviço autônomo articulando assistência clínica, formação de especialistas e pesquisa."
      ],
      correctIndex: 3,
      explanation: "Bellkiss Wilma Romano implantou e liderou o Serviço de Psicologia do InCor-HCFMUSP em 1974, estruturando-o como núcleo próprio integrado à assistência cardiológica, à produção científica e à formação especializada, modelo que influenciou decisivamente os serviços hospitalares brasileiros."
    },
    {
      id: "hos-teoria-fundamentos-e13",
      difficulty: "medio",
      question: "Um paciente internado há 45 dias em enfermaria clínica passa a apresentar apatia crescente, perda de iniciativa para atividades básicas e sentimento de desconexão com sua vida fora do hospital. Esse quadro ilustra principalmente:",
      options: [
        "Efeitos de institucionalização prolongada com erosão de papéis sociais e autonomia cotidiana.",
        "Evolução obrigatória de transtorno bipolar desencadeado por exposição à luz fluorescente.",
        "Adaptação considerada ideal pela equipe por reduzir questionamentos sobre a rotina hospitalar.",
        "Sinal patognomônico de lesão neurológica frontal independente do contexto psicossocial."
      ],
      correctIndex: 0,
      explanation: "Internações prolongadas podem gerar efeitos de institucionalização (frequentemente debatidos junto à despersonalização), com passividade, perda de referências temporais e distanciamento dos papéis familiares e laborais. A intervenção psicológica busca resgatar vínculos, escolhas cotidianas e projetos pós-alta."
    },
    {
      id: "hos-teoria-fundamentos-e14",
      difficulty: "medio",
      question: "Durante a primeira visita de busca ativa à beira do leito, um paciente lúcido diz educadamente: 'Obrigado, doutora, mas hoje não quero conversar com psicóloga.' Qual postura ética e técnica é mais adequada?",
      options: [
        "Insistir na entrevista argumentando que a avaliação psicológica é obrigatória para todos os internados.",
        "Respeitar a recusa, explicar brevemente o papel do serviço e deixar aberta a possibilidade de contato futuro.",
        "Registrar no prontuário que o paciente apresenta resistência patológica grave e negação da doença.",
        "Entrevistar os familiares no corredor sem conhecimento do paciente para suprir a avaliação recusada."
      ],
      correctIndex: 1,
      explanation: "O atendimento psicológico hospitalar não é compulsório para pacientes lúcidos e autônomos. Respeitar a recusa preserva a subjetividade e a autonomia do usuário (Angerami-Camon; Simonetti), além de manter a porta aberta para eventual pedido posterior sem rotular o sujeito como 'resistente'."
    },
    {
      id: "hos-teoria-fundamentos-e15",
      difficulty: "medio",
      question: "No planejamento de alta hospitalar de um paciente com intenso sofrimento psíquico reativo à amputação recente, qual ação expressa a articulação com a Rede de Atenção à Saúde (RAS)?",
      options: [
        "Encerrar definitivamente o cuidado na alta, assumindo que a melhora cirúrgica resolve o luto.",
        "Convidar o paciente a continuar em psicoterapia informal gratuita na própria enfermaria cirúrgica.",
        "Realizar contrarreferência pactuada para UBS, CAPS ou ambulatório especializado com relatório pertinente.",
        "Entregar apenas uma lista genérica de telefones sem verificar acesso territorial ou concordância."
      ],
      correctIndex: 2,
      explanation: "A Psicologia Hospitalar integra a linha de cuidado do SUS e da rede suplementar: a alta segura inclui a contrarreferência qualificada e pactuada com o paciente e familiares, articulando continuidade terapêutica na Atenção Primária, CAPS ou ambulatórios especializados conforme a complexidade do caso."
    },
    {
      id: "hos-teoria-fundamentos-e16",
      difficulty: "medio",
      question: "Ao estabelecer o 'contrato psicológico' inicial no setting de enfermaria, quais elementos precisam ser esclarecidos ao paciente de forma simples e acolhedora?",
      options: [
        "Apenas o número de sessões exatas até a alta e a obrigatoriedade de comparecimento diário.",
        "A promessa de sigilo absoluto mesmo diante de risco iminente de morte ou violência grave.",
        "A subordinação das conversas à aprovação prévia do médico assistente sobre os temas permitidos.",
        "O papel do psicólogo na equipe, o caráter voluntário do encontro, a flexibilidade e os limites do sigilo."
      ],
      correctIndex: 3,
      explanation: "No hospital, muitos pacientes desconhecem por que o psicólogo está ali ou temem que tudo o que disserem seja exposto. Clarificar desde o primeiro encontro quem somos, que a escuta é voluntária, adaptada à rotina clínica e regida pelo sigilo profissional (e seu compartilhamento ético estrito em equipe) constrói confiança."
    },
    {
      id: "hos-teoria-fundamentos-e17",
      difficulty: "medio",
      question: "Qual distinção crítica autores como Alfredo Simonetti e Bellkiss Romano apontam entre fazer 'Psicologia NO hospital' e construir uma 'Psicologia HOSPITALAR'?",
      options: [
        "A segunda não apenas transporta o consultório ao prédio, mas cria método situado para o adoecimento e a equipe.",
        "A primeira é exercida apenas por estagiários, enquanto a segunda exige formação médica complementar.",
        "A segunda proíbe referenciais psicanalíticos ou cognitivos em favor de protocolos exclusivamente diretivos.",
        "A primeira ocorre em unidades públicas e a segunda restringe-se a instituições privadas de alta tecnologia."
      ],
      correctIndex: 0,
      explanation: "Fazer 'Psicologia no hospital' apenas reproduz técnicas ambulatoriais dentro de outro endereço físico; já a Psicologia Hospitalar constrói uma práxis própria voltada às especificidades do adoecimento orgânico, da hospitalização, da família e da interlocução institucional com a equipe de saúde."
    },
    {
      id: "hos-teoria-fundamentos-e18",
      difficulty: "medio",
      question: "Sobre o compartilhamento de informações em equipe multiprofissional, o Art. 6º do Código de Ética Profissional do Psicólogo estabelece que o profissional deve:",
      options: [
        "Evitar reuniões clínicas interdisciplinares para impedir qualquer vazamento acidental de informações.",
        "Compartilhar apenas informações relevantes para qualificar o serviço prestado, resguardando o sigilo.",
        "Disponibilizar todas as anotações clínicas sempre que houver solicitação formal de outro conselho.",
        "Restringir o diálogo técnico exclusivamente a médicos psiquiatras vinculados à mesma instituição."
      ],
      correctIndex: 1,
      explanation: "O Art. 6º do Código de Ética do Psicólogo (Res. CFP nº 10/2005) orienta o relacionamento com profissionais não psicólogos: deve-se compartilhar somente informações relevantes para qualificar a assistência prestada ao usuário, preservando sempre o caráter confidencial das comunicações clínicas."
    },
    {
      id: "hos-teoria-fundamentos-e19",
      difficulty: "dificil",
      question: "Um paciente internado por fratura ortopédica confidencia ao psicólogo, sob pedido de segredo, que escondeu lâminas na gaveta e pretende cortar os pulsos naquela madrugada. À luz do Art. 10º do Código de Ética Profissional do Psicólogo, qual conduta é eticamente fundamentada?",
      options: [
        "Manter sigilo absoluto em respeito à confiança depositada e agendar retorno para a tarde seguinte.",
        "Expor o relato integral a todos os visitantes e colegas de enfermaria para aumentar a vigilância.",
        "Quebrar o sigilo buscando o menor prejuízo, acionando imediatamente a equipe para proteção da vida.",
        "Solicitar transferência policial imediata do paciente sem comunicar a equipe médica responsável."
      ],
      correctIndex: 2,
      explanation: "O Art. 10º do Código de Ética permite a quebra de sigilo em situações previstas em lei ou de risco iminente à integridade do usuário ou de terceiros, sempre pautada na busca do menor prejuízo. Diante de plano suicida ativo, o psicólogo deve acionar a equipe assistencial de forma restrita e protetiva, comunicando o manejo ao paciente sempre que possível."
    },
    {
      id: "hos-teoria-fundamentos-e20",
      difficulty: "dificil",
      question: "Na Política Nacional de Humanização (PNH), a diretriz da 'Ambiência' no espaço hospitalar articula três eixos indissociáveis. Quais são eles?",
      options: [
        "Redução de leitos, automação eletrônica de prontuários e padronização de uniformes institucionais.",
        "Isolamento acústico total, proibição de visitas infantis e vigilância permanente por câmeras.",
        "Priorização exclusiva de arquitetura de luxo, hotelaria privada e ampliação de salas cirúrgicas.",
        "Conforto focado na privacidade, produção de subjetividades nos encontros e facilitação do processo de trabalho."
      ],
      correctIndex: 3,
      explanation: "Para a PNH/HumanizaSUS, a Ambiência vai muito além de decoração: envolve (1) espaço que visa à confortabilidade (privacidade, luz, som, acolhimento), (2) espaço de encontros que favorece produção de subjetividades e protagonismo e (3) ferramenta facilitadora do processo de trabalho das equipes de saúde."
    },
    {
      id: "hos-teoria-fundamentos-e21",
      difficulty: "dificil",
      question: "A operadora de plano de saúde de um paciente internado envia auditoria exigindo cópia das anotações privativas do registro documental do psicólogo para autorizar novas diárias. Qual conduta cumpre a Resolução CFP nº 01/2009 e o Código de Ética?",
      options: [
        "Recusar a entrega do registro privativo sigiloso, podendo emitir documento técnico pertinente quando cabível.",
        "Entregar imediatamente todas as anotações confidenciais para evitar prejuízo financeiro ao hospital.",
        "Apagar o registro documental privativo e manter apenas uma linha genérica no prontuário eletrônico.",
        "Encaminhar as anotações diretamente ao auditor médico sob justificativa de que médicos possuem sigilo próprio."
      ],
      correctIndex: 0,
      explanation: "Pela Resolução CFP nº 01/2009, o registro documental privativo é de acesso restrito ao psicólogo e não se confunde com prontuário auditável por operadoras. O profissional deve proteger o sigilo e, se houver necessidade assistencial ou administrativa legítima, fornecer apenas relatório ou declaração técnica estritamente necessária (Res. CFP nº 06/2019)."
    },
    {
      id: "hos-teoria-fundamentos-e22",
      difficulty: "dificil",
      question: "Marisa Decat de Moura, referência brasileira em Psicanálise e Hospital, discute a coexistência entre o discurso médico e a escuta psicológica no hospital geral. Qual afirmação traduz essa articulação?",
      options: [
        "A escuta psicológica deve invalidar diagnósticos orgânicos para demonstrar a origem psíquica da doença.",
        "Enquanto a medicina busca objetivar a doença para tratá-la, o psicólogo sustenta a singularidade do sujeito.",
        "O psicólogo hospitalar só intervém quando a medicina declara esgotados todos os recursos farmacológicos.",
        "Ambos operam com o mesmo objeto epistemológico, diferenciando-se apenas pela prescrição de fármacos."
      ],
      correctIndex: 1,
      explanation: "Marisa Decat de Moura destaca que a ciência médica precisa objetivar sinais e lesões para salvar vidas, mas esse recorte inevitavelmente deixa de fora a singularidade subjetiva. O psicólogo não compete com o saber médico: ocupa justamente a lacuna onde o sujeito precisa simbolizar o que lhe acontece no corpo."
    },
    {
      id: "hos-teoria-fundamentos-e23",
      difficulty: "dificil",
      question: "Em uma enfermaria clínica, a coordenação encaminha sistematicamente ao psicólogo todos os pacientes que reclamam de demora em exames ou falta de informações, descrevendo-os como 'poliqueixosos e difíceis'. Qual leitura institucional-clínica é mais rigorosa?",
      options: [
        "Aceitar o rótulo e aplicar técnicas de relaxamento para extinguir as reclamações durante a internação.",
        "Recusar atender os pacientes encaminhados por entender que demandas administrativas não envolvem sofrimento.",
        "Escutar o sofrimento singular dos pacientes e problematizar com a equipe falhas comunicacionais e organizacionais.",
        "Encaminhar todos os casos à psiquiatria para avaliação de transtorno de personalidade antissocial."
      ],
      correctIndex: 2,
      explanation: "Uma análise institucional crítica mostra que demandas rotuladas como 'paciente difícil' frequentemente encobrem falhas de comunicação, longas esperas e impotência da equipe. O psicólogo hospitalar acolhe a angústia do sujeito sem individualizar patologicamente um problema que também é organizacional, devolvendo reflexões construtivas à equipe."
    },
    {
      id: "hos-teoria-fundamentos-e24",
      difficulty: "dificil",
      question: "Na Política Nacional de Humanização (PNH), o princípio da 'Cogestão' e o método da 'Tríplice Inclusão' propõem reorganizar a cultura hospitalar. Quem deve ser incluído nesses espaços coletivos de decisão?",
      options: [
        "Exclusivamente diretores técnicos, auditores financeiros e representantes de planos de saúde.",
        "Apenas médicos chefes de clínica, supervisores de enfermagem e advogados da instituição.",
        "Somente psicólogos, assistentes sociais e comitês externos de bioética acadêmica.",
        "Trabalhadores, gestores e usuários (incluindo movimentos sociais), acolhendo conflitos e diferenças."
      ],
      correctIndex: 3,
      explanation: "A tríplice inclusão da PNH pressupõe incluir os diferentes sujeitos (gestores, trabalhadores e usuários), os analisadores sociais (conflitos que revelam crises institucionais) e o coletivo em rodas de cogestão. Essa perspectiva amplia a atuação do psicólogo para além do leito, fortalecendo práticas democráticas e corresponsáveis no hospital."
    },
    {
      id: "hos-teoria-fundamentos-e25",
      difficulty: "dificil",
      question: "Historicamente, qual transformação jurídico-política ocorrida no Brasil no final da década de 1980 e início dos anos 1990 impulsionou de maneira decisiva a expansão da Psicologia em hospitais gerais públicos?",
      options: [
        "A Constituição de 1988 e a Lei nº 8.080/1990 (SUS), afirmando a integralidade e o conceito ampliado de saúde.",
        "A extinção completa das residências médicas hospitalares em favor de equipes exclusivamente psicossociais.",
        "A obrigatoriedade legal de consultórios de psicanálise clássica em todas as enfermarias privadas do país.",
        "A privatização integral da rede hospitalar universitária com redução do foco em equipes multiprofissionais."
      ],
      correctIndex: 0,
      explanation: "A consolidação do Sistema Único de Saúde (CF/1988 e Lei nº 8.080/1990), ao adotar o princípio da integralidade e o conceito ampliado de saúde como direito social, abriu concursos públicos, programas de residência multiprofissional e serviços de Psicologia em hospitais gerais de todo o Brasil."
    },
    {
      id: "hos-teoria-fundamentos-e26",
      difficulty: "dificil",
      question: "Diante de um paciente de 64 anos internado por insuficiência cardíaca que recusa banho no leito e responde com rispidez à equipe, o psicólogo percebe que o paciente sente profunda humilhação pela perda de autonomia e pudor. Qual intervenção traduz a ética da hospitalidade no cuidado?",
      options: [
        "Solicitar contenção química profilática para facilitar a execução rápida da higiene pela enfermagem.",
        "Validar seu constrangimento e pactuar com a equipe adaptações possíveis de privacidade e participação ativa.",
        "Adverti-lo de que a recusa a normas de higiene implica risco imediato de alta disciplinar compulsória.",
        "Evitar abordar o tema da higiene para não intensificar o desconforto emocional durante o atendimento."
      ],
      correctIndex: 1,
      explanation: "A literatura sobre humanização e clínica hospitalar (Angerami-Camon; Romano; PNH) mostra que comportamentos ríspidos frequentemente defendem o sujeito contra a vergonha e a perda de controle corporal. Negociar privacidade, escolhas de horário e graus possíveis de autocuidado restitui dignidade e dissolve impasses entre paciente e equipe."
    }
  ]);

  // =========================================================================
  // 2. COPING, PSICO-ONCOLOGIA & DIAGNÓSTICO SITUACIONAL (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("hos-teoria-modelos", [
    {
      id: "hos-teoria-modelos-e01",
      difficulty: "facil",
      question: "No modelo de diagnóstico psicológico hospitalar proposto por Alfredo Simonetti ('Manual de Psicologia Hospitalar'), o que investiga especificamente o eixo do 'diagnóstico situacional'?",
      options: [
        "Exclusivamente a localização anatômica da lesão orgânica e o estadiamento clínico da doença.",
        "Apenas o histórico psiquiátrico familiar de três gerações anteriores ao episódio atual.",
        "O panorama geral da vida do paciente, incluindo trabalho, vínculos, perdas e recursos de apoio.",
        "Somente a classificação nosológica do paciente segundo critérios padronizados do DSM-5-TR."
      ],
      correctIndex: 2,
      explanation: "Para Alfredo Simonetti, o diagnóstico situacional mapeia o contexto existencial e psicossocial amplo em que o adoecimento irrompe — família, finanças, religiosidade, projetos de vida e eventos estressores paralelos — permitindo compreender por que aquela doença tem impacto singular naquele sujeito."
    },
    {
      id: "hos-teoria-modelos-e02",
      difficulty: "facil",
      question: "No modelo transacional de estresse e coping de Lazarus e Folkman (1984), quais são as três formas possíveis de avaliação cognitiva primária diante de um evento estressor relevante?",
      options: [
        "Dano ou perda já ocorrido, ameaça de dano futuro e desafio com potencial de ganho ou superação.",
        "Negação defensiva inconsciente, repressão motora periférica e projeção afetiva sobre terceiros.",
        "Ativação simpática reflexa, exaustão adrenocortical crônica e recuperação vagal automática.",
        "Contemplação ambivalente inicial, preparação comportamental ativa e manutenção prolongada."
      ],
      correctIndex: 0,
      explanation: "Na avaliação primária de Lazarus e Folkman (1984), quando o sujeito julga um evento como estressante, ele o interpreta como dano/perda (prejuízo já sofrido, como uma amputação), ameaça (risco antecipado de perda ou dor) ou desafio (oportunidade de domínio ou crescimento), o que direciona as emoções e o coping subsequentes."
    },
    {
      id: "hos-teoria-modelos-e03",
      difficulty: "facil",
      question: "Na atuação à beira-leito, qual objetivo caracteriza a 'psicoterapia breve focal' no ambiente hospitalar (segundo autores como Héctor Fiorini e Alfredo Simonetti)?",
      options: [
        "Promover reestruturação completa da personalidade infantil ao longo de dois anos de internação.",
        "Trabalhar um foco delimitado ligado à crise do adoecimento com tempo limitado e postura ativa.",
        "Aplicar exclusivamente protocolos comportamentais padronizados sem escutar a história do sujeito.",
        "Evitar qualquer objetivo terapêutico explícito, adotando associação livre aberta e indefinida."
      ],
      correctIndex: 1,
      explanation: "A psicoterapia breve focal no hospital concentra-se em um foco situacional específico — geralmente a elaboração da doença, do tratamento ou de perdas desencadeadas pela internação — exigindo postura clínica ativa, flexível e adaptada ao tempo incerto de permanência hospitalar."
    },
    {
      id: "hos-teoria-modelos-e04",
      difficulty: "facil",
      question: "Na teoria social cognitiva de Albert Bandura aplicada à Psicologia da Saúde, como a 'autoeficácia percebida' influencia a adesão ao tratamento após a alta hospitalar?",
      options: [
        "Aumenta a dependência exclusiva do paciente em relação às decisões unilaterais da equipe médica.",
        "Substitui a necessidade de orientações farmacológicas claras por parte de enfermeiros e médicos.",
        "Refere-se a um traço genético imutável que não pode ser fortalecido por intervenções clínicas.",
        "Quanto maior a crença na própria capacidade de executar o autocuidado, maior tende a ser a adesão."
      ],
      correctIndex: 3,
      explanation: "Para Bandura (1997), a autoeficácia é a crença na própria capacidade de organizar e executar ações necessárias para produzir resultados desejados. Em contextos hospitalares e de doenças crônicas, fortalecer a autoeficácia (por meio de metas graduais, modelagem e feedback) melhora significativamente a adesão terapêutica."
    },
    {
      id: "hos-teoria-modelos-e05",
      difficulty: "facil",
      question: "Em uma avaliação psicológica breve inicial à beira-leito, por que o psicólogo observa elementos do Exame do Estado Mental (como nível de consciência, orientação, afeto e discurso)?",
      options: [
        "Para compreender o funcionamento psíquico atual, diferenciar alterações orgânicas e planejar condutas.",
        "Para substituir o exame neurológico médico e prescrever ajustes imediatos de sedativos na enfermaria.",
        "Para emitir laudo pericial definitivo de interdição civil logo nas primeiras horas da internação.",
        "Para selecionar apenas pacientes inteiramente assintomáticos aptos a receber atendimento psicológico."
      ],
      correctIndex: 0,
      explanation: "Observar consciência, atenção, orientação temporal/espacial, humor, pensamento e crítica à beira-leito permite avaliar se o paciente tem condições cognitivas para a entrevista, identificar sinais sugestivos de delirium ou psicose orgânica e adequar a intervenção psicológica de forma segura."
    },
    {
      id: "hos-teoria-modelos-e06",
      difficulty: "facil",
      question: "Qual exemplo ilustra adequadamente uma estratégia de 'coping focado na emoção' (Lazarus & Folkman) em um paciente aguardando o resultado de uma biópsia no hospital?",
      options: [
        "Pesquisar protocolos cirúrgicos detalhados e montar uma planilha com horários de medicações futuras.",
        "Negociar diretamente com o laboratório a antecipação técnica do processamento anatomopatológico.",
        "Buscar apoio afetivo em um familiar, praticar respiração calma e reavaliar pensamentos catastróficos.",
        "Alterar por conta própria a dosagem dos analgésicos prescritos para testar a resposta corporal."
      ],
      correctIndex: 2,
      explanation: "Quando o evento (aguardar o laudo da biópsia) não pode ser modificado imediatamente pelo paciente, estratégias focadas na emoção — como busca de suporte emocional, regulação fisiológica da ansiedade e reavaliação cognitiva — são essenciais para modular o sofrimento psíquico."
    },
    {
      id: "hos-teoria-modelos-e07",
      difficulty: "facil",
      question: "Segundo Kenneth Pargament, qual atitude exemplifica o 'Coping Religioso-Espiritual Positivo' durante uma hospitalização grave?",
      options: [
        "Interpretar a enfermidade como punição divina irreversível por falhas morais cometidas na juventude.",
        "Buscar conforto, esperança e sentido na fé em parceria com o tratamento médico oferecido pela equipe.",
        "Abandonar quimioterapia e antibióticos esperando cura milagrosa sem qualquer intervenção clínica.",
        "Isolar-se de familiares e profissionais por acreditar que o sofrimento foi causado por abandono espiritual."
      ],
      correctIndex: 1,
      explanation: "O coping religioso-espiritual positivo (Pargament) envolve busca de apoio espiritual, perdão, reavaliação benevolente e colaboração com Deus/sagrado sem rejeitar o cuidado clínico. Estudos hospitalares associam esse padrão a menor ansiedade, maior esperança e melhor qualidade de vida."
    },
    {
      id: "hos-teoria-modelos-e08",
      difficulty: "facil",
      question: "Por que Alfredo Simonetti inclui o 'diagnóstico médico' como um dos quatro eixos do mapa psicológico no hospital?",
      options: [
        "Porque o psicólogo hospitalar deve conferir e corrigir eventuais erros nos exames laboratoriais.",
        "Porque o diagnóstico orgânico determina mecanicamente qual transtorno mental o paciente desenvolverá.",
        "Porque a Psicologia Hospitalar adota integralmente o modelo biomédico como único critério válido.",
        "Porque conhecer doença, prognóstico e tratamento permite contextualizar medos e fantasias do paciente."
      ],
      correctIndex: 3,
      explanation: "Simonetti ressalta que o psicólogo não faz diagnóstico médico, mas precisa compreendê-lo no prontuário e com a equipe: saber se a doença é curável, crônica ou avançada, bem como os efeitos colaterais das medicações, ajuda a distinguir fantasias catastróficas de riscos reais e a calibrar a escuta."
    },
    {
      id: "hos-teoria-modelos-e09",
      difficulty: "facil",
      question: "Na assistência hospitalar a pacientes em crise somática aguda, qual é o objetivo principal da chamada 'psicoterapia de apoio'?",
      options: [
        "Fortalecer recursos adaptativos, validar afetos e oferecer continência à angústia sem desorganizar defesas.",
        "Confrontar sistematicamente todos os mecanismos defensivos do paciente para provocar catarse imediata.",
        "Manter neutralidade silenciosa absoluta até que o paciente elabore sozinho conflitos infantis profundos.",
        "Convencer o paciente a não expressar tristeza ou medo durante o período de recuperação pós-operatória."
      ],
      correctIndex: 0,
      explanation: "Diante da vulnerabilidade aguda provocada pela doença grave, a psicoterapia de apoio (Fiorini; Romano; Simonetti) visa restaurar o equilíbrio emocional possível, validar sentimentos, reforçar defesas saudáveis e ampliar a percepção de recursos internos e externos de enfrentamento."
    },
    {
      id: "hos-teoria-modelos-e10",
      difficulty: "medio",
      question: "No modelo transacional de Lazarus e Folkman (1984), qual papel desempenha a 'reavaliação cognitiva' (reappraisal) ao longo de uma internação prolongada?",
      options: [
        "Representa uma falha de memória que impede o paciente de lembrar o diagnóstico inicial recebido.",
        "Reflete a natureza dinâmica do estresse, em que novas informações clínicas modificam a avaliação inicial.",
        "Indica que o coping escolhido no primeiro dia permanecerá estático independentemente da evolução.",
        "Ocorre apenas quando o paciente nega totalmente a gravidade de exames laboratoriais alterados."
      ],
      correctIndex: 1,
      explanation: "Lazarus e Folkman enfatizam que o enfrentamento é um processo contínuo, não um traço fixo. À medida que exames melhoram, sintomas cedem ou surgem novas intercorrências, o sujeito reavalia a ameaça e os próprios recursos, ajustando constantemente suas estratégias de coping."
    },
    {
      id: "hos-teoria-modelos-e11",
      difficulty: "medio",
      question: "Na literatura sobre enfrentamento de doenças físicas (Roth & Cohen; Moos & Schaefer), qual análise é mais precisa ao comparar o coping aproximativo (approach) e o evitativo (avoidance)?",
      options: [
        "O coping evitativo é sempre psicopatológico e deve ser eliminado imediatamente desde o primeiro contato.",
        "O coping aproximativo é superior em 100% das situações, inclusive durante procedimentos agudos inevitáveis.",
        "A evitação breve pode reduzir sobrecarga aguda, mas sua rigidez crônica prejudica adesão e autocuidado.",
        "Ambos os estilos produzem exatamente os mesmos desfechos clínicos independentemente da fase da doença."
      ],
      correctIndex: 2,
      explanation: "Estudos sobre coping mostram que estratégias evitativas pontuais (como distração durante um procedimento doloroso ou dosar informações no choque inicial) podem proteger contra desorganização emocional; contudo, quando mantidas cronicamente em doenças que exigem autocuidado ativo, comprometem a adesão e agravam o prognóstico."
    },
    {
      id: "hos-teoria-modelos-e12",
      difficulty: "medio",
      question: "Um paciente de 48 anos recém-diagnosticado com insuficiência cardíaca afirma irritado: 'Isso é um absurdo, eu sempre trabalhei certo, por que eu? Esses médicos não resolvem nada!' À luz do diagnóstico reacional de Alfredo Simonetti, qual posição predomina e como manejá-la?",
      options: [
        "Posição de enfrentamento; deve-se encerrar o acompanhamento psicológico por plena adaptação clínica.",
        "Posição de negação; deve-se confrontá-lo com laudos ecocardiográficos até que admita a gravidade.",
        "Posição de depressão melancólica; deve-se iniciar protocolo imediato de isolamento preventivo na enfermaria.",
        "Posição de revolta; acolher a raiva legítima sem revidar, ajudando a transformá-la em ação protetiva."
      ],
      correctIndex: 3,
      explanation: "No diagnóstico reacional de Simonetti, a posição de revolta expressa indignação contra a injustiça percebida do adoecimento, frequentemente deslocada para a equipe ou familiares. Em vez de entrar em embate ou moralizar a queixa, o psicólogo escuta a dor subjacente à raiva e auxilia o paciente a canalizar essa energia para o enfrentamento."
    },
    {
      id: "hos-teoria-modelos-e13",
      difficulty: "medio",
      question: "Por que a literatura em Psicologia Hospitalar desaconselha a aplicação rotineira de baterias extensas de testes psicológicos (como inventários longos ou testes projetivos complexos) durante internações agudas?",
      options: [
        "Fadiga, dor, sedativos e instabilidade clínica distorcem resultados e ferem a prioridade do alívio subjetivo.",
        "O Conselho Federal de Psicologia proíbe legalmente o uso de qualquer instrumento padronizado em hospitais.",
        "Testes psicológicos validados no Brasil possuem normas aplicáveis apenas a contextos escolares e jurídicos.",
        "Pacientes hospitalizados são incapazes de responder a entrevistas clínicas ou escalas breves de rastreio."
      ],
      correctIndex: 0,
      explanation: "No leito hospitalar, dor, efeito de fármacos, privação de sono e interrupções comprometem a padronização e aumentam a fadiga do paciente. Por isso, priorizam-se entrevistas clínicas situacionais e, quando indicados, instrumentos breves validados para o contexto hospitalar (como a HADS), reservando testagens extensas para avaliações ambulatoriais específicas."
    },
    {
      id: "hos-teoria-modelos-e14",
      difficulty: "medio",
      question: "No campo da Psicologia da Saúde e da Psiconeuroimunologia, o que significa o conceito de 'carga alostática' proposto por Bruce McEwen?",
      options: [
        "A capacidade imediata de um órgão saudável compensar uma hemorragia aguda sem perda funcional.",
        "O desgaste fisiológico cumulativo causado pela ativação crônica dos sistemas de resposta ao estresse.",
        "O peso emocional atribuído exclusivamente ao número de familiares acompanhantes na enfermaria.",
        "A redução transitória da frequência cardíaca induzida por técnicas de relaxamento muscular progressivo."
      ],
      correctIndex: 1,
      explanation: "Bruce McEwen formulou o conceito de carga alostática para descrever o custo biológico acumulado da exposição prolongada ou repetida ao estresse crônico (desregulação do eixo HPA, inflamação sistêmica, alterações cardiovasculares e metabólicas), explicando como adversidades psicossociais contribuem para adoecimento e reinternações."
    },
    {
      id: "hos-teoria-modelos-e15",
      difficulty: "medio",
      question: "Na aplicação da Entrevista Motivacional (William Miller e Stephen Rollnick) à adesão terapêutica no hospital, o que significa evitar o 'reflexo de consertar' (righting reflex)?",
      options: [
        "Abster-se de oferecer qualquer informação técnica correta sobre riscos do tratamento ao paciente.",
        "Concordar integralmente com crenças prejudiciais à saúde para manter uma relação amigável sem atritos.",
        "Resistir ao impulso de persuadir ou dar sermões, evocando as próprias razões de mudança do paciente.",
        "Encaminhar o paciente ambivalente imediatamente para avaliação psiquiátrica por baixa motivação."
      ],
      correctIndex: 2,
      explanation: "Miller e Rollnick mostram que, diante da ambivalência, o 'reflexo de consertar' (argumentar insistentemente a favor da mudança) leva o paciente a defender o lado oposto (conversa de manutenção). Na Entrevista Motivacional, escuta reflexiva, perguntas abertas e evocação da conversa de mudança promovem adesão genuína e autônoma."
    },
    {
      id: "hos-teoria-modelos-e16",
      difficulty: "medio",
      question: "Ao investigar a baixa adesão medicamentosa de um idoso com insuficiência cardíaca reinternado duas vezes no mesmo semestre, qual distinção conceitual orienta um plano de intervenção eficaz?",
      options: [
        "Diferenciar apenas se o paciente é alfabetizado ou analfabeto, ignorando crenças sobre os remédios.",
        "Atribuir toda falha de tomada de medicação a desejo inconsciente de morte ou resistência à equipe.",
        "Separar falhas da farmácia hospitalar de falhas do paciente para aplicar sanções no ambulatório.",
        "Distinguir não adesão intencional (crenças, efeitos adversos) de não intencional (memória, acesso, rotina)."
      ],
      correctIndex: 3,
      explanation: "A literatura sobre adesão (Horne; OMS) diferencia não adesão não intencional (esquecimento, esquema posológico complexo, dificuldade financeira ou cognitiva) da não adesão intencional (medo de efeitos colaterais, crença de que o remédio vicia ou é desnecessário). Cada dimensão demanda intervenções específicas e colaborativas."
    },
    {
      id: "hos-teoria-modelos-e17",
      difficulty: "medio",
      question: "Segundo a Teoria do Comportamento Planejado de Icek Ajzen aplicada à reabilitação hospitalar, quais três determinantes diretos moldam a intenção comportamental do paciente de adotar novos hábitos de saúde?",
      options: [
        "Atitude frente ao comportamento, normas subjetivas percebidas e controle comportamental percebido.",
        "Gravidade biológica da lesão, idade cronológica do paciente e tempo de permanência na enfermaria.",
        "Personalidade extrovertida, nível de escolaridade dos médicos e custo mensal do seguro de saúde.",
        "Condicionamento clássico aversivo, reforço financeiro imediato e vigilância hospitalar contínua."
      ],
      correctIndex: 0,
      explanation: "Na Teoria do Comportamento Planejado (Ajzen, 1991), a intenção de mudar hábitos (como dieta, cessação tabágica ou exercício) depende da avaliação pessoal sobre o comportamento (atitude), da percepção de expectativas de pessoas significativas (normas subjetivas) e da crença de controle sobre barreiras práticas (controle comportamental percebido)."
    },
    {
      id: "hos-teoria-modelos-e18",
      difficulty: "medio",
      question: "Pesquisas clássicas em Psiconeuroimunologia conduzidas por Janice Kiecolt-Glaser e colaboradores sobre pacientes cirúrgicos e cuidadores crônicos demonstraram qual associação clinicamente relevante?",
      options: [
        "O estresse psicológico agudo acelera sistematicamente a cicatrização tecidual pós-operatória.",
        "Estresse crônico, hostilidade relacional e solidão atrasam a cicatrização de feridas e modulam citocinas.",
        "Apoio social e intervenções psicológicas não exercem nenhum efeito mensurável sobre marcadores imunes.",
        "A resposta imune pós-cirúrgica depende apenas do antibiótico profilático, sem influência do eixo HPA."
      ],
      correctIndex: 1,
      explanation: "Os estudos empíricos de Janice Kiecolt-Glaser e Ronald Glaser evidenciaram que estresse crônico, depressão e conflitos interpessoais aumentam citocinas pró-inflamatórias (como IL-6) e retardam objetivamente a cicatrização de feridas cutâneas e cirúrgicas, reforçando o impacto clínico do cuidado psicossocial hospitalar."
    },
    {
      id: "hos-teoria-modelos-e19",
      difficulty: "dificil",
      question: "Um paciente de 60 anos com diagnóstico recente de cirrose hepática grave chora durante o atendimento, expressa tristeza pela perda do vigor físico e medo do futuro, mas mantém interesse pela visita da neta e busca entender o plano terapêutico. À luz do diagnóstico reacional de Simonetti, como diferenciar esse quadro de um Episódio Depressivo Maior?",
      options: [
        "Todo choro diante de doença grave configura episódio depressivo maior e exige antidepressivo imediato.",
        "O paciente encontra-se em negação disfarçada, pois o interesse pela neta contradiz a gravidade clínica.",
        "Trata-se de reação elaborativa de tristeza ('posição de depressão' situacional), sem anedonia global nem desvalia.",
        "A presença de medo do futuro confirma transtorno de ansiedade generalizada crônico prévio à internação."
      ],
      correctIndex: 2,
      explanation: "Simonetti distingue a 'posição de depressão' no diagnóstico reacional — tristeza elaborativa proporcional às perdas reais do adoecimento, com preservação da capacidade de vínculo e sentido — de um Transtorno Depressivo Maior, que envolve anedonia generalizada, desesperança pervasiva, culpa patológica ou ideação suicida. Essa diferenciação evita patologizar o sofrimento legítimo."
    },
    {
      id: "hos-teoria-modelos-e20",
      difficulty: "dificil",
      question: "Em revisões posteriores do modelo transacional (1997, 2008), Susan Folkman incorporou uma terceira categoria ao coping focado no problema e na emoção, observada em cuidadores e pacientes com doenças graves crônicas: o 'coping focado no significado' (meaning-focused coping). Como ele opera?",
      options: [
        "Reprime inteiramente emoções negativas substituindo-as por otimismo forçado frente a qualquer perda.",
        "Elimina a necessidade de tratamentos médicos ao reinterpretar sintomas físicos como meras metáforas.",
        "Foca apenas na resolução técnica imediata de problemas práticos por meio de protocolos padronizados.",
        "Ativa valores, crenças e metas revisadas para sustentar emoções positivas e sentido mesmo sob estresse crônico."
      ],
      correctIndex: 3,
      explanation: "A partir de estudos longitudinais com cuidadores de pacientes com HIV/AIDS, Susan Folkman descreveu o meaning-focused coping: diante de estressores graves e não resolvíveis, o sujeito revisa prioridades, encontra benefícios ou valores existenciais e gera emoções positivas que coexistem com o sofrimento e reabastecem recursos para continuar enfrentando."
    },
    {
      id: "hos-teoria-modelos-e21",
      difficulty: "dificil",
      question: "No manejo da psicoterapia breve de orientação psicodinâmica em enfermaria hospitalar (Fiorini; Simonetti), por que interpretações regressivas profundas de conflitos infantis costumam ser contraindicadas na fase somática aguda?",
      options: [
        "Porque o ego já está sobrecarregado pelo trauma orgânico, podendo desorganizar defesas adaptativas necessárias.",
        "Porque conceitos psicodinâmicos são cientificamente incompatíveis com o entendimento de doenças orgânicas.",
        "Porque pacientes hospitalizados sempre apresentam déficit cognitivo permanente que impede qualquer insight.",
        "Porque a legislação sanitária brasileira restringe o hospital exclusivamente a técnicas comportamentais breves."
      ],
      correctIndex: 0,
      explanation: "No adoecimento agudo, grande parte da energia psíquica está mobilizada para lidar com a ameaça corporal e a internação. Como apontam Fiorini e Simonetti, a psicoterapia hospitalar deve respeitar o foco situacional e a economia psíquica do momento, priorizando continência, simbolização do adoecimento e fortalecimento egoico em vez de interpretações desestruturantes."
    },
    {
      id: "hos-teoria-modelos-e22",
      difficulty: "dificil",
      question: "Um técnico de logística de 36 anos, diabético tipo 1, é reinternado pela terceira vez no ano por cetoacidose. Na entrevista, demonstra pleno domínio teórico sobre doses de insulina, mas revela que evita aplicá-la no trabalho por temor de ser demitido se colegas descobrirem a doença. Qual análise biopsicossocial e conduta são mais consistentes?",
      options: [
        "Repetir exaustivamente a aula educativa sobre contagem de carboidratos, pois falta informação técnica.",
        "Reconhecer barreiras psicossociais (estigma laboral e medo de perda) e pactuar estratégias práticas e sigilosas.",
        "Concluir que há má-fé e recomendar alta administrativa por descumprimento deliberado das orientações.",
        "Sugerir que abandone o emprego imediatamente para dedicar-se em tempo integral ao controle glicêmico."
      ],
      correctIndex: 1,
      explanation: "O caso evidencia que informação técnica isolada não garante adesão quando há fatores socioeconômicos e estigma laboral em jogo (modelo multidimensional da OMS). A intervenção psicológica acolhe o medo de exclusão, trabalha crenças sobre estigma e constrói soluções viáveis de aplicação segura na rotina de trabalho, articulando serviço social se necessário."
    },
    {
      id: "hos-teoria-modelos-e23",
      difficulty: "dificil",
      question: "Em um hospital geral que implanta escalas breves como HADS, PHQ-9 ou Termômetro de Distresse na admissão, qual compreensão metodológica é essencial para o uso ético e clínico desses instrumentos?",
      options: [
        "Um escore acima do ponto de corte estabelece automaticamente diagnóstico psiquiátrico definitivo no prontuário.",
        "Um escore abaixo do ponto de corte dispensa escuta clínica mesmo quando o paciente expressa sofrimento intenso.",
        "São ferramentas de rastreamento (screening) que sinalizam risco e orientam avaliação clínica aprofundada.",
        "Substituem integralmente a entrevista situacional do psicólogo, permitindo triagem puramente automatizada."
      ],
      correctIndex: 2,
      explanation: "Instrumentos de rastreamento como HADS e PHQ-9 possuem alta sensibilidade para identificar casos prováveis de ansiedade, depressão ou distresse, mas não substituem o raciocínio diagnóstico clínico. Escores elevados requerem entrevista psicológica para investigar fatores orgânicos, luto situacional, contexto social e gravidade real."
    },
    {
      id: "hos-teoria-modelos-e24",
      difficulty: "dificil",
      question: "O conceito de 'alexitimia' (descrito por Peter Sifneos e John Nemiah nos anos 1970) envolve dificuldade de identificar e descrever sentimentos associada a pensamento operatório concreto. Qual cuidado clínico é necessário ao utilizá-lo na avaliação hospitalar?",
      options: [
        "Considerar toda doença autoimune ou inflamatória como prova direta de alexitimia primária do paciente.",
        "Exigir que o paciente com dificuldade de verbalização emocional descreva traumas infantis já na triagem.",
        "Concluir que pessoas com pensamento concreto não se beneficiam de nenhuma intervenção psicológica hospitalar.",
        "Compreendê-la como dimensão contínua de regulação emocional, evitando rótulos reducionistas ou culpabilizantes."
      ],
      correctIndex: 3,
      explanation: "A pesquisa contemporânea trata a alexitimia não como causa linear de doenças orgânicas, mas como um traço ou estado dimensional de dificuldade na simbolização afetiva, frequentemente agravado por estresse agudo ou baixa alfabetização emocional. No hospital, requer intervenções concretas, psicoeducativas e graduais, jamais culpabilização psicossomática."
    },
    {
      id: "hos-teoria-modelos-e25",
      difficulty: "dificil",
      question: "O sociólogo médico Aaron Antonovsky propôs a perspectiva da 'salutogênese' e o construto de 'Senso de Coerência' (SOC) como recurso central de enfrentamento diante de doenças graves. Quais três componentes integram o Senso de Coerência?",
      options: [
        "Compreensibilidade (entender o que ocorre), manejabilidade (ter recursos) e significância (sentido para agir).",
        "Otimismo irrestrito, ausência de emoções negativas e obediência integral às prescrições médicas.",
        "Negação de sintomas dolorosos, isolamento protetor e delegação total das escolhas aos familiares.",
        "Capacidade cognitiva superior, renda elevada e ausência completa de estressores na história prévia."
      ],
      correctIndex: 0,
      explanation: "Para Antonovsky (1979, 1987), a salutogênese investiga o que sustenta saúde mesmo sob adversidade severa. O Senso de Coerência integra compreensibilidade (perceber o adoecimento como inteligível), manejabilidade (sentir que há recursos internos e externos disponíveis) e significância (enxergar sentido existencial no engajamento com o cuidado)."
    },
    {
      id: "hos-teoria-modelos-e26",
      difficulty: "dificil",
      question: "Estudos contemporâneos sobre enfrentamento em saúde (como a teoria da 'flexibilidade de coping' de Cecilia Cheng) refinam o modelo clássico de Lazarus e Folkman ao demonstrar que o melhor preditor de adaptação psicológica em doenças graves é:",
      options: [
        "Utilizar rigidamente o coping focado no problema em todas as etapas, inclusive diante de desfechos irreversíveis.",
        "Alternar estratégias de acordo com o grau real de controlabilidade de cada demanda e o feedback situacional.",
        "Manter exclusivamente estratégias de distração cognitiva para evitar contato com o prognóstico clínico.",
        "Adotar um único estilo defensivo estável desde o diagnóstico até a alta, evitando reavaliações emocionais."
      ],
      correctIndex: 1,
      explanation: "A hipótese de adequação (goodness-of-fit) e o conceito de flexibilidade de coping (Cheng et al.) mostram que nenhuma estratégia é universalmente boa ou má: o ajustamento depende de usar coping focado no problema para aspectos modificáveis (adesão, dúvidas clínicas) e coping focado na emoção/significado para aspectos incontroláveis, revisando a estratégia quando não funciona."
    }
  ]);

  // =========================================================================
  // 3. COMUNICAÇÃO DE MÁS NOTÍCIAS & INTERCONSULTA (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("hos-teoria-comunicacao", [
    {
      id: "hos-teoria-comunicacao-e01",
      difficulty: "facil",
      question: "Na organização dos serviços de Psicologia e Psiquiatria em hospitais gerais, qual é a diferença fundamental entre 'interconsulta tradicional' e 'consulta de ligação' (liaison)?",
      options: [
        "A interconsulta é feita apenas por telefone, enquanto a ligação exige atendimento em consultório externo.",
        "A interconsulta responde a pedidos pontuais; na ligação o profissional integra continuamente a unidade.",
        "A consulta de ligação restringe-se à triagem administrativa de altas, sem contato com a equipe clínica.",
        "Ambas designam exatamente a mesma prática de responder pareceres escritos sem reuniões presenciais."
      ],
      correctIndex: 1,
      explanation: "Segundo Lipowski, Botega e Nogueira-Martins, na interconsulta tradicional o profissional é chamado pontualmente para avaliar casos específicos via pedido de parecer; na consulta de ligação (liaison), integra a rotina da enfermaria (rounds, reuniões educativas e busca ativa), atuando preventivamente junto à equipe."
    },
    {
      id: "hos-teoria-comunicacao-e02",
      difficulty: "facil",
      question: "O protocolo SPIKES, desenvolvido por Walter Baile, Robert Buckman e colaboradores (2000) originalmente no campo da oncologia, deve ser utilizado na prática hospitalar como:",
      options: [
        "Um questionário fechado de leitura obrigatória em voz alta para padronizar a duração de cada consulta.",
        "Uma técnica exclusiva do psicólogo para substituir o médico na revelação de exames anatomopatológicos.",
        "Um roteiro flexível e estruturado que orienta empatia, clareza informativa e planejamento conjunto.",
        "Um protocolo jurídico de defesa hospitalar destinado a obter assinaturas rápidas de consentimento."
      ],
      correctIndex: 2,
      explanation: "Baile et al. (2000) conceberam o SPIKES como um guia didático e adaptável em seis passos para qualificar conversas difíceis, jamais como um script mecânico. Ele auxilia profissionais de saúde a preparar o ambiente, sondar percepções, dosar informações, acolher emoções e pactuar próximos passos."
    },
    {
      id: "hos-teoria-comunicacao-e03",
      difficulty: "facil",
      question: "Na etapa 'K' (Knowledge — Conhecimento) do protocolo SPIKES, o que significa utilizar um 'disparo de alerta' (warning shot) antes de enunciar uma má notícia?",
      options: [
        "Avisar brevemente que a notícia não é boa, dando segundos para o paciente preparar-se emocionalmente.",
        "Informar primeiro os familiares no corredor para que eles assumam o anúncio sem a presença da equipe.",
        "Entregar o laudo impresso em silêncio e aguardar que o paciente descubra o diagnóstico por conta própria.",
        "Usar metáforas otimistas extensas para adiar o esclarecimento do diagnóstico para a consulta seguinte."
      ],
      correctIndex: 0,
      explanation: "O 'disparo de alerta' (por exemplo: 'Infelizmente, os resultados da biópsia não vieram como gostaríamos...') reduz o choque abrupto da revelação sem suavizar falsamente a realidade. Ele permite que o paciente mobilize recursos psíquicos imediatos antes de receber a informação clínica em linguagem acessível."
    },
    {
      id: "hos-teoria-comunicacao-e04",
      difficulty: "facil",
      question: "Na comunicação hospitalar centrada na pessoa, qual prática exemplifica a técnica conhecida como 'Teach-Back' (ensinar de volta)?",
      options: [
        "Aplicar uma prova escrita de múltipla escolha ao paciente antes de autorizar sua alta hospitalar.",
        "Repetir a explicação médica em voz mais alta sempre que o familiar permanecer em silêncio.",
        "Entregar folhetos técnicos detalhados dispensando perguntas orais para otimizar o tempo da visita.",
        "Pedir gentilmente que o paciente explique com suas palavras o que compreendeu para checar nossa clareza."
      ],
      correctIndex: 3,
      explanation: "A técnica Teach-Back verifica a compreensão real sem constranger o usuário, assumindo a responsabilidade pela clareza ('Para eu ter certeza de que expliquei bem, como você contaria à sua família os cuidados com esse remédio?'). Ela reduz significativamente erros de medicação e reinternações evitáveis."
    },
    {
      id: "hos-teoria-comunicacao-e05",
      difficulty: "facil",
      question: "No acrônimo NURSE para respostas empáticas (Anthony Back et al.), qual cuidado técnico é fundamental ao empregar a habilidade 'N' (Naming — Nomear a emoção)?",
      options: [
        "Formular a percepção de maneira aberta e tentativa, permitindo que o paciente confirme ou corrija o afeto.",
        "Afirmar categoricamente o que o paciente está sentindo mesmo quando ele nega estar emocionado.",
        "Utilizar apenas termos técnicos psiquiátricos para nomear a reação emocional logo no início da conversa.",
        "Evitar mencionar emoções intensas como raiva ou medo para não reforçar o sofrimento durante a entrevista."
      ],
      correctIndex: 0,
      explanation: "Ao nomear uma emoção no protocolo NURSE (ex.: 'Percebo que essa notícia trouxe bastante frustração...' ou 'Parece que o senhor ficou assustado com essa possibilidade...'), o profissional oferece uma hipótese respeitosa que legitima o afeto e convida o paciente a elaborar sua experiência."
    },
    {
      id: "hos-teoria-comunicacao-e06",
      difficulty: "facil",
      question: "Após a comunicação de um diagnóstico grave ou de um óbito no hospital, qual função clínica exerce o 'silêncio respeitoso' sustentado pelo profissional?",
      options: [
        "Indica despreparo técnico do profissional que perdeu a condução lógica da entrevista clínica.",
        "Permite que o paciente ou familiar processe o impacto emocional e formule dúvidas no próprio tempo.",
        "Serve como estratégia de pressão para encerrar rapidamente o atendimento diante da alta demanda.",
        "Deve ser evitado a todo custo por meio de explicações detalhadas sobre exames e condutas futuras."
      ],
      correctIndex: 1,
      explanation: "Preencher imediatamente o silêncio após uma má notícia geralmente alivia a ansiedade do profissional, mas atropela o tempo subjetivo do paciente. Sustentar uma pausa acolhedora, com presença corporal atenta, favorece o processamento do choque e abre espaço para a expressão autêntica da dor."
    },
    {
      id: "hos-teoria-comunicacao-e07",
      difficulty: "facil",
      question: "Ao comunicar um óbito hospitalar aos familiares, por que os manuais de comunicação em saúde recomendam evitar eufemismos vagos como 'ele foi descansar' ou 'fez a passagem'?",
      options: [
        "Porque expressões diretas são exigidas exclusivamente em casos de morte violenta submetidos à perícia.",
        "Porque eufemismos são proibidos apenas quando a família não possui vínculo religioso declarado.",
        "Porque termos ambíguos podem gerar confusão cognitiva no choque agudo, sendo preferível dizer 'morreu' com afeto.",
        "Porque a equipe deve limitar-se a entregar a declaração de óbito impressa sem pronunciar palavras."
      ],
      correctIndex: 2,
      explanation: "No impacto agudo da notícia, a ambiguidade de eufemismos pode alimentar confusão ou falsa esperança momentânea. A comunicação compassiva combina linguagem clara e inequívoca ('Sinto muito, apesar de todos os esforços, ele faleceu/morreu') com tom acolhedor, pausa e presença empática."
    },
    {
      id: "hos-teoria-comunicacao-e08",
      difficulty: "facil",
      question: "No protocolo NURSE (Back et al.), o que expressa a letra 'R' (Respecting — Respeitar) durante uma conversa difícil com familiares exaustos na enfermaria?",
      options: [
        "Manter distanciamento formal rígido sem reconhecer o desgaste emocional enfrentado pelos cuidadores.",
        "Concordar com pedidos clinicamente prejudiciais apenas para evitar desacordos com a família.",
        "Solicitar que os familiares se retirem da sala sempre que demonstrarem discordância ou choro intenso.",
        "Reconhecer e valorizar explicitamente o empenho, o cuidado e os recursos que a família tem mobilizado."
      ],
      correctIndex: 3,
      explanation: "A habilidade 'Respecting' no NURSE consiste em reconhecer de forma genuína a dedicação, a coragem ou o esforço do paciente e de seus cuidadores (ex.: 'Vejo o quanto vocês têm se dedicado incansavelmente para garantir o melhor cuidado à sua mãe'), fortalecendo a aliança terapêutica."
    },
    {
      id: "hos-teoria-comunicacao-e09",
      difficulty: "facil",
      question: "No contexto hospitalar, o que caracteriza a 'escuta qualificada' na construção do vínculo breve com um paciente recém-admitido?",
      options: [
        "Atenção plena ao conteúdo verbal e não verbal, validação do sofrimento e suspensão de julgamentos morais.",
        "Coleta rápida de dados cadastrais padronizados seguindo um roteiro fechado sem permitir desvios.",
        "Orientação diretiva imediata indicando ao paciente exatamente como ele deveria sentir-se frente à doença.",
        "Interrupção frequente da fala do paciente para corrigir imprecisões técnicas sobre termos anatômicos."
      ],
      correctIndex: 0,
      explanation: "A escuta qualificada — pilar da PNH e da Psicologia Hospitalar — implica presença atenta, postura não julgadora e abertura para o que faz sentido na narrativa do paciente, permitindo estabelecer confiança e vínculo terapêutico mesmo em encontros breves à beira-leito."
    },
    {
      id: "hos-teoria-comunicacao-e10",
      difficulty: "medio",
      question: "Na teoria clássica da interconsulta hospitalar (Lipowski; Neury Botega; Luiz Antonio Nogueira-Martins), qual é o foco da 'interconsulta centrada na equipe' (ou no consultante)?",
      options: [
        "Realizar psicoterapia individual sigilosa com cada membro da enfermagem durante o horário de plantão.",
        "Compreender dificuldades relacionais, ansiedades ou impasses da equipe na condução do caso clínico.",
        "Avaliar exclusivamente o desempenho técnico dos médicos para encaminhar relatórios à diretoria.",
        "Substituir a avaliação direta do paciente por questionários preenchidos pelos técnicos de enfermagem."
      ],
      correctIndex: 1,
      explanation: "Botega e Nogueira-Martins destacam que muitas vezes o núcleo do pedido de parecer não está apenas na psicopatologia do paciente, mas no impasse relacional da equipe (impotência, raiva, divergências sobre conduta). A interconsulta centrada no consultante ajuda a equipe a elaborar esses afetos e qualificar o manejo."
    },
    {
      id: "hos-teoria-comunicacao-e11",
      difficulty: "medio",
      question: "Na primeira etapa do protocolo SPIKES ('Setting up' — Preparação), por que se recomenda revisar previamente o prontuário, sentar-se à altura dos olhos do paciente e indagar se ele deseja algum acompanhante?",
      options: [
        "Apenas para cumprir exigências formais de acreditação hospitalar sem impacto na retenção da mensagem.",
        "Para demonstrar superioridade técnica e encerrar a conversa no menor número possível de minutos.",
        "Porque ambiente reservado, postura não apressada e rede de apoio reduzem defensividade e ampliam segurança.",
        "Porque o acompanhamento de familiares substitui a necessidade de escutar diretamente o paciente lúcido."
      ],
      correctIndex: 2,
      explanation: "A preparação cuidadosa (Setting up) evita erros factuais constrangedores, reduz barreiras físicas e simbólicas de poder (sentar-se na altura do paciente transmite disponibilidade) e respeita a autonomia do sujeito ao escolher quem deseja ao seu lado num momento de alta vulnerabilidade."
    },
    {
      id: "hos-teoria-comunicacao-e12",
      difficulty: "medio",
      question: "Em oncologia e clínica médica, observa-se com frequência a chamada 'conspiração do silêncio mútua' (ou bidirecional): a família oculta a gravidade para proteger o paciente, e o paciente finge não perceber o agravamento para não entristecer a família. Qual consequência psicossocial esse pacto gera?",
      options: [
        "Elimina o sofrimento existencial de ambos e acelera objetivamente a resposta biológica ao tratamento.",
        "Aumenta a transparência decisória e facilita a organização conjunta de despedidas e pendências afetivas.",
        "Impede qualquer forma de conflito com a equipe médica, mantendo comunicação inteiramente funcional.",
        "Produz profundo isolamento emocional recíproco, impedindo apoio mútuo autêntico e elaboração compartilhada."
      ],
      correctIndex: 3,
      explanation: "No pacto do silêncio bidirecional, paciente e familiares sofrem sozinhos para 'proteger' uns aos outros, criando um clima artificial de tensão e desconfiança. O trabalho do psicólogo consiste em acolher o medo de ambos e abrir gradualmente canais de comunicação honesta no ritmo tolerável para a família."
    },
    {
      id: "hos-teoria-comunicacao-e13",
      difficulty: "medio",
      question: "Na literatura sobre habilidades de comunicação em saúde, qual é a diferença conceitual entre 'empatia clínica' e 'simpatia' (ou fusão emocional) diante de um paciente em sofrimento agudo?",
      options: [
        "A empatia compreende e valida o afeto mantendo diferenciação técnica; a simpatia funde-se ou gera pena.",
        "A simpatia é sempre mais terapêutica porque envolve chorar intensamente junto para provar afeto.",
        "A empatia exige frieza emocional completa e recusa de qualquer expressão facial acolhedora no leito.",
        "Ambas representam exatamente a mesma postura comunicacional diferenciada apenas pela formação médica."
      ],
      correctIndex: 0,
      explanation: "A empatia clínica (Halpern; Back et al.) combina ressonância afetiva, compreensão cognitiva da perspectiva do outro e comunicação cuidadosa, preservando a diferenciação necessária para ajudar. Já a simpatia centrada na pena ou fusão desorganiza o profissional e desloca o foco das necessidades do paciente."
    },
    {
      id: "hos-teoria-comunicacao-e14",
      difficulty: "medio",
      question: "Durante um atendimento, após receber uma notícia difícil, um paciente responde secamente: 'Tanto faz, agora já era mesmo.' Utilizando a letra 'E' (Exploring — Explorar) do protocolo NURSE, qual fala do profissional é mais adequada?",
      options: [
        "'Não diga isso, você precisa ter força e pensamento positivo para superar essa fase rapidamente!'",
        "'Quando você diz que agora já era, o que está passando pela sua cabeça ou pesando mais neste momento?'",
        "'Você não deveria falar assim porque sua família está se esforçando muito para te acompanhar aqui.'",
        "'Entendo; então vou encerrar agora e pedir ao médico para explicar novamente todos os seus exames.'"
      ],
      correctIndex: 1,
      explanation: "A habilidade 'Exploring' do protocolo NURSE utiliza perguntas abertas e curiosas — livres de julgamento ou sermão — para convidar o paciente a desdobrar o significado singular de uma frase fechada, revelando medos específicos, desesperança ou perdas temidas."
    },
    {
      id: "hos-teoria-comunicacao-e15",
      difficulty: "medio",
      question: "Na enfermaria, um médico informa no boletim que o paciente grave está 'estável' (querendo dizer que não piorou nas últimas horas, embora o risco de morte continue alto). A família comemora entendendo que ele 'já está fora de perigo'. Como o psicólogo atua nessa divergência de significados?",
      options: [
        "Mantém a interpretação otimista da família para evitar frustração durante o restante do plantão.",
        "Corrige sozinho o prognóstico técnico na sala de espera sem articular alinhamento com o médico.",
        "Sinaliza o ruído à equipe e facilita um novo diálogo claro com a família, traduzindo termos ambíguos.",
        "Registra no prontuário que os familiares apresentam déficit cognitivo severo de compreensão verbal."
      ],
      correctIndex: 2,
      explanation: "Termos técnicos como 'estável', 'reservado' ou 'sem alterações' possuem sentidos distintos para profissionais e leigos. Como mediador da comunicação na tríade paciente-família-equipe, o psicólogo identifica o mal-entendido e articula junto ao médico uma conversa clara que alinhe expectativas sem abruptez."
    },
    {
      id: "hos-teoria-comunicacao-e16",
      difficulty: "medio",
      question: "No Brasil, o protocolo P-A-C-I-E-N-T-E (proposto por Carlos Roberto Pereira, 2005) adaptou o SPIKES à realidade cultural brasileira acrescentando um passo final de grande valor ético: a letra 'N' ('Não abandonar o paciente'). O que ela enfatiza?",
      options: [
        "A obrigação legal de manter o paciente internado no hospital até a cura biológica completa da doença.",
        "A proibição de realizar encaminhamentos para equipes de cuidados paliativos ou atenção domiciliar.",
        "A promessa absoluta de que o mesmo médico estará presente em todos os plantões até o desfecho final.",
        "O compromisso explícito de continuidade do cuidado, alívio de sintomas e suporte mesmo sem possibilidade de cura."
      ],
      correctIndex: 3,
      explanation: "No protocolo PACIENTE (Preparar, Avaliar, Convite, Informar, Emoções, Não abandonar, Traçar estratégia), o 'Não abandonar' reafirma que, mesmo diante de prognósticos sombrios ou incuráveis, a equipe permanecerá comprometida com conforto, escuta e continuidade assistencial, combatendo o pavor do desamparo."
    },
    {
      id: "hos-teoria-comunicacao-e17",
      difficulty: "medio",
      question: "Um hospital implanta o modelo de consulta de ligação (liaison) em sua enfermaria de clínica médica, com presença semanal do psicólogo nas discussões de casos. Qual impacto organizacional é tipicamente observado em comparação ao modelo puramente reativo de pareceres?",
      options: [
        "Detecção mais precoce de demandas emocionais, menor taxa de pedidos na véspera da alta e melhor clima em equipe.",
        "Aumento expressivo de pedidos emergenciais de última hora por afastamento do psicólogo das rotinas locais.",
        "Eliminação completa de qualquer conflito entre pacientes, familiares e médicos durante a hospitalização.",
        "Substituição das reuniões clínicas da equipe por atendimentos individuais restritos ao ambulatório."
      ],
      correctIndex: 0,
      explanation: "A literatura sobre consulta de ligação (Nogueira-Martins; Botega) demonstra que a presença integrada do psicólogo na unidade educa continuamente a equipe para reconhecer precocemente sinais de sofrimento, reduz encaminhamentos tardios ou inadequados e fortalece a colaboração interdisciplinar."
    },
    {
      id: "hos-teoria-comunicacao-e18",
      difficulty: "medio",
      question: "O filho de um paciente internado passa a gravar escondido com o celular todas as visitas médicas e questiona a enfermagem em tom ríspido, gerando defensividade extrema na equipe. Qual manejo de mediação de conflitos é mais consistente?",
      options: [
        "Acionar a segurança patrimonial imediatamente para impedir novas visitas do familiar durante a internação.",
        "Acolher o familiar investigando medos e rupturas de confiança, e articular conversa transparente com a equipe.",
        "Orientar a equipe a reduzir drasticamente o tempo das visitas para minimizar o risco de novas gravações.",
        "Validar com a equipe que o familiar possui transtorno paranoide e evitar qualquer diálogo sobre condutas."
      ],
      correctIndex: 1,
      explanation: "Comportamentos hipervigilantes ou hostis de familiares frequentemente expressam medo de erro, experiências prévias traumáticas ou informações desencontradas entre plantões. A mediação psicológica acolhe a ansiedade subjacente, combina limites respeitosos de comunicação e restabelece transparência com a equipe."
    },
    {
      id: "hos-teoria-comunicacao-e19",
      difficulty: "dificil",
      question: "Uma equipe cirúrgica envia pedido de interconsulta: 'Paciente de 52 anos com fístula pós-operatória refratária; poliqueixoso, manipulador e desconfiado. Avaliar transtorno de personalidade.' Ao dialogar com a equipe antes do leito, o psicólogo percebe frustração intensa dos cirurgiões com a complicação cirúrgica. Que fenômeno da interconsulta se evidencia?",
      options: [
        "Diagnóstico preciso feito pela equipe cirúrgica, bastando confirmar o transtorno no prontuário.",
        "Indicação imediata de encerrar a interconsulta por não haver demanda legítima do paciente internado.",
        "Deslocamento da impotência e contratransferência negativa da equipe para um rótulo patologizante do paciente.",
        "Evidência inequívoca de simulação deliberada por parte do paciente para permanecer hospitalizado."
      ],
      correctIndex: 2,
      explanation: "Autores clássicos da interconsulta (Botega; Nogueira-Martins; Simonetti) apontam que, diante de complicações cirúrgicas ou falhas terapêuticas, a ferida narcísica e a impotência da equipe podem ser projetadas no paciente como 'manipulador' ou 'difícil'. Intervir exige escutar tanto o paciente quanto os afetos da equipe."
    },
    {
      id: "hos-teoria-comunicacao-e20",
      difficulty: "dificil",
      question: "Em situações excepcionais em que uma má notícia grave precisa ser comunicada à distância (telefone ou videochamada, como em internações restritas ou familiares em outro estado), qual adaptação ética do protocolo SPIKES é recomendada pela literatura?",
      options: [
        "Transmitir a notícia de imediato nos primeiros segundos para evitar custos ou queda da ligação.",
        "Enviar apenas uma mensagem de texto padronizada por aplicativo para deixar registro escrito formal.",
        "Omitir a gravidade real na ligação e pedir que a família viaje tranquilamente sem qualquer aviso prévio.",
        "Checar se o familiar está em local seguro/acompanhado, usar alerta prévio, pausas empáticas e garantir retorno."
      ],
      correctIndex: 3,
      explanation: "Diretrizes de comunicação remota (como adaptações do SPIKES/VitalTalk) orientam confirmar identidade, verificar se a pessoa não está dirigindo e se há alguém por perto, usar warning shot, falar com clareza e pausas, validar emoções verbalmente (compensando a ausência visual) e deixar canal claro de contato subsequente."
    },
    {
      id: "hos-teoria-comunicacao-e21",
      difficulty: "dificil",
      question: "Um paciente de 59 anos, plenamente lúcido e autônomo, recebe diagnóstico de recidiva tumoral avançada e pede expressamente à equipe: 'Por favor, não contem nada para minha esposa ainda; ela tem depressão e preciso de uns dias para achar como falar.' Como a equipe e o psicólogo devem conduzir esse impasse?",
      options: [
        "Respeitar o sigilo e a autonomia do paciente, apoiando-o emocionalmente na preparação de como compartilhar.",
        "Revelar o diagnóstico imediatamente à esposa pelas costas dele, pois a família tem direito absoluto aos dados.",
        "Exigir que ele conte tudo no mesmo dia sob pena de a equipe suspender o atendimento psicológico.",
        "Informar à esposa apenas por meio de recado indireto da enfermagem para não quebrar formalmente o sigilo."
      ],
      correctIndex: 0,
      explanation: "Diferentemente da conspiração imposta pela família contra o paciente, aqui é o próprio sujeito autônomo quem exerce seu direito ao sigilo. A equipe deve respeitar sua confidencialidade (sem mentir ativamente caso abordada, redirecionando para o paciente) enquanto o psicólogo o ajuda a elaborar o medo e construir uma forma segura de incluir a esposa."
    },
    {
      id: "hos-teoria-comunicacao-e22",
      difficulty: "dificil",
      question: "Diante de uma doença incurável em progressão, uma paciente responde à conversa prognóstica dizendo: 'Eu entendo os exames, doutor, mas tenho fé de que Deus vai fazer um milagre e me curar totalmente.' Segundo a abordagem comunicacional de Back, Arnold e Tulsky ('esperar o melhor, preparar-se para o pior'), qual resposta é mais hábil?",
      options: [
        "Confrontar diretamente sua crença religiosa explicando que milagres não possuem evidência científica.",
        "Acolher seu desejo de melhora ('também torço pelo melhor') e propor planejar juntos caso as coisas piorem.",
        "Confirmar que a cura total é provável para manter o otimismo e evitar qualquer discussão sobre conforto.",
        "Interromper o diálogo e solicitar avaliação psiquiátrica por suspeita de delírio místico-religioso."
      ],
      correctIndex: 1,
      explanation: "A estratégia 'Hoping for the best, preparing for the worst' (Back, Arnold & Tulsky) evita embates estéreis contra a esperança ou a fé do paciente. Ao se alinhar ao desejo ('Eu também espero o melhor para a senhora, e ao mesmo tempo gostaria de planejar juntos o que é mais importante caso a doença avance'), preserva-se o vínculo sem coludir com falsas promessas."
    },
    {
      id: "hos-teoria-comunicacao-e23",
      difficulty: "dificil",
      question: "A socióloga médica Anne-Mei The descreveu em estudo etnográfico clássico em oncologia o fenômeno do 'conluio otimista' (collusion) na comunicação médico-paciente. O que caracteriza esse processo?",
      options: [
        "Aliança terapêutica transparente em que médico e paciente revisam regularmente metas realistas de cuidado.",
        "Acordo formal assinado entre hospital e família para transferir o paciente para cuidados paliativos precoces.",
        "Tendência mútua de focar apenas em exames imediatos ou próximos ciclos, evitando tacitamente falar da finitude.",
        "Uso deliberado de protocolos de comunicação como SPIKES e NURSE durante reuniões familiares difíceis."
      ],
      correctIndex: 2,
      explanation: "Anne-Mei The (2000) mostrou que médicos (por dificuldade de dar más notícias) e pacientes (por angústia diante da morte) frequentemente entram num conluio tácito centrado no 'próximo exame' ou 'próximo ciclo', criando falsa sensação de recuperação até que a fase final chega abruptamente sem preparação."
    },
    {
      id: "hos-teoria-comunicacao-e24",
      difficulty: "dificil",
      question: "Antes de conduzir uma conferência familiar complexa envolvendo diferentes especialidades médicas, enfermagem e familiares em conflito, qual é a finalidade clínica da 'pré-reunião de equipe' (pre-meeting huddle)?",
      options: [
        "Decidir unilateralmente quem será culpabilizado caso os familiares fiquem emocionados durante o encontro.",
        "Ensaiar respostas evasivas para impedir que os familiares façam perguntas difíceis sobre prognóstico.",
        "Reduzir o número de participantes excluindo o psicólogo e a enfermagem da conversa final com a família.",
        "Alinhar consenso clínico, definir porta-voz e objetivos claros, prevenindo mensagens contraditórias à família."
      ],
      correctIndex: 3,
      explanation: "O alinhamento prévio da equipe (huddle) é boa prática central em comunicação hospitalar e paliativa: garante que todos compartilhem a mesma compreensão do quadro clínico, evita contradições iatrogênicas diante dos familiares, define papéis na condução e prepara o manejo empático das reações esperadas."
    },
    {
      id: "hos-teoria-comunicacao-e25",
      difficulty: "dificil",
      question: "Em um atendimento conjunto de comunicação de má notícia, o médico residente usa termos altamente técnicos ('neoplasia metastática irressecável em progressão') e prepara-se para sair rapidamente enquanto a paciente permanece muda e arregalada. Qual intervenção do psicólogo protege a paciente e preserva o trabalho interdisciplinar?",
      options: [
        "Permanecer com a paciente, pedir com delicadeza ao médico que esclareça em linguagem simples e acolher o choque.",
        "Repreender energicamente o residente na frente da paciente para que aprenda a aplicar o protocolo SPIKES.",
        "Sair junto com o residente para não constrangê-lo, deixando para conversar com a paciente na semana seguinte.",
        "Traduzir o diagnóstico clínico sozinho sem checar com o médico e orientar a paciente a trocar de especialista."
      ],
      correctIndex: 0,
      explanation: "Uma intervenção interdisciplinar madura protege a paciente na cena — convidando gentilmente o médico a traduzir o termo ('Doutor, antes de sair, podemos explicar o que isso significa no dia a dia dela?') e permanecendo para acolher o impacto — e reserva o feedback formativo ao residente para um espaço privativo de equipe."
    },
    {
      id: "hos-teoria-comunicacao-e26",
      difficulty: "dificil",
      question: "Na rotina de interconsulta hospitalar, pedidos marcados como 'URGENTÍSSIMO — avaliar agora' para pacientes sem risco iminente de autoagressão ou agitação grave frequentemente revelam, segundo autores como Nogueira-Martins e Simonetti:",
      options: [
        "Erro técnico inevitável do sistema eletrônico de prontuário que deve ser ignorado pelo psicólogo.",
        "Angústia intensa da própria equipe frente à dor emocional do paciente, exigindo resposta rápida e leitura institucional.",
        "Prova de que a equipe domina com perfeição os critérios clínicos de emergência psiquiátrica hospitalar.",
        "Necessidade de aguardar pelo menos 72 horas para ensinar à enfermaria a lidar com a frustração do tempo."
      ],
      correctIndex: 1,
      explanation: "Na interconsulta, a 'urgência' muitas vezes expressa a intolerância da equipe ao choro, à recusa ou à angústia de morte do paciente — o que precisa ser 'resolvido agora' é o mal-estar mobilizado no ambiente. O psicólogo atende prontamente, avalia riscos reais, acolhe o paciente e dialoga com a equipe sobre a origem da urgência."
    }
  ]);

  // =========================================================================
  // 4. CUIDADOS PALIATIVOS, BIOÉTICA & DOR TOTAL (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("hos-teoria-paliativos", [
    {
      id: "hos-teoria-paliativos-e01",
      difficulty: "facil",
      question: "De acordo com a definição consolidada pela Organização Mundial da Saúde (OMS), qual é o objetivo central da abordagem de Cuidados Paliativos?",
      options: [
        "Acelerar o desfecho final de pacientes terminais para abreviar o custo de internações prolongadas.",
        "Substituir todos os tratamentos modificadores de doença assim que o paciente recebe um diagnóstico grave.",
        "Promover qualidade de vida a pacientes e famílias frente a doenças ameaçadoras, aliviando o sofrimento.",
        "Restringir a assistência exclusivamente a pacientes oncológicos nos últimos sete dias de vida."
      ],
      correctIndex: 2,
      explanation: "A OMS (2002; atualizada em consonância com a IAHPC) define Cuidados Paliativos como abordagem interdisciplinar voltada à melhoria da qualidade de vida de pacientes (adultos e crianças) e familiares diante de doenças ameaçadoras da continuidade da vida, por meio da prevenção e alívio do sofrimento físico, psicossocial e espiritual."
    },
    {
      id: "hos-teoria-paliativos-e02",
      difficulty: "facil",
      question: "No ordenamento ético e jurídico brasileiro, como se diferenciam 'ortotanásia' e 'eutanásia'?",
      options: [
        "A ortotanásia evita medidas fúteis respeitando o curso natural da morte; a eutanásia abrevia ativamente a vida.",
        "Ambas consistem em administrar doses letais de fármacos e são igualmente proibidas pelos conselhos de saúde.",
        "A eutanásia refere-se apenas à suspensão de exames laboratoriais, enquanto a ortotanásia proíbe analgesia.",
        "A ortotanásia exige autorização judicial prévia, enquanto a eutanásia é regulada pela Res. CFM nº 1.805/2006."
      ],
      correctIndex: 0,
      explanation: "No Brasil, a eutanásia (intervenção intencional para abreviar a vida) é ilícita, enquanto a ortotanásia ('morte no tempo certo', sem obstinação terapêutica fútil e com pleno controle de sintomas) é considerada prática ética respaldada pela Resolução CFM nº 1.805/2006 e pelo Código de Ética Médica."
    },
    {
      id: "hos-teoria-paliativos-e03",
      difficulty: "facil",
      question: "As Diretivas Antecipadas de Vontade (DAV), previstas na Resolução CFM nº 1.995/2012, abrangem comumente dois instrumentos complementares. Quais são eles?",
      options: [
        "Laudo pericial de interdição judicial definitiva e termo de transferência compulsória para UTI.",
        "Testamento vital (registro de desejos sobre cuidados) e mandato duradouro (indicação de procurador de saúde).",
        "Autorização prévia de eutanásia ativa e procuração bancária exclusiva para despesas hospitalares.",
        "Contrato de internação privada e termo de renúncia obrigatória a medicamentos analgésicos opioides."
      ],
      correctIndex: 1,
      explanation: "As DAV podem expressar-se pelo Testamento Vital (documento ou registro em prontuário especificando os tratamentos que a pessoa deseja ou recusa em caso de terminalidade/incapacidade) e pelo Mandato Duradouro (designação de um representante de confiança para decidir em consonância com seus valores)."
    },
    {
      id: "hos-teoria-paliativos-e04",
      difficulty: "facil",
      question: "No conceito de 'Dor Total' formulado por Cicely Saunders, qual exemplo ilustra especificamente a dimensão SOCIAL do sofrimento de um paciente hospitalizado em cuidados paliativos?",
      options: [
        "Dor neuropática lancinante provocada pela compressão tumoral de raízes nervosas na coluna lombar.",
        "Angústia existencial ligada à sensação de perda de propósito diante da aproximação da finitude.",
        "Crise aguda de pânico desencadeada por lembranças traumáticas de uma internação na adolescência.",
        "Aflição pela perda do papel de provedor, isolamento de amigos e medo de deixar a família desamparada."
      ],
      correctIndex: 3,
      explanation: "Para Cicely Saunders, a dor social engloba a ruptura de papéis familiares e laborais, a vulnerabilidade financeira, a perda de status social, o isolamento e a preocupação intensa com o destino dos dependentes — fatores que amplificam diretamente a percepção global da dor física."
    },
    {
      id: "hos-teoria-paliativos-e05",
      difficulty: "facil",
      question: "O que estabelece a Resolução CFM nº 1.805/2006 no Brasil quanto aos cuidados médicos na fase terminal de enfermidades graves e incuráveis?",
      options: [
        "Permite limitar ou suspender procedimentos que prolonguem a vida sem benefício, assegurando cuidados de conforto.",
        "Obriga a manutenção de suporte invasivo máximo em UTI até a falência orgânica múltipla irreversível.",
        "Autoriza a suspensão simultânea de analgesia, higiene e alimentação sem anuência do paciente ou família.",
        "Veda o registro em prontuário de discussões sobre limitação terapêutica em hospitais públicos do SUS."
      ],
      correctIndex: 0,
      explanation: "A Resolução CFM nº 1.805/2006 (cuja validade foi confirmada pela Justiça Federal em 2010) reconhece como ética a ortotanásia: é permitido limitar ou suspender tratamentos fúteis na terminalidade, respeitada a vontade do paciente ou representante legal, garantindo-lhe todos os cuidados necessários para aliviar o sofrimento."
    },
    {
      id: "hos-teoria-paliativos-e06",
      difficulty: "facil",
      question: "Em Cuidados Paliativos, como é conceituado o 'Planejamento Avançado de Cuidados' (Advance Care Planning — ACP)?",
      options: [
        "Um formulário burocrático assinado de modo padronizado apenas na sala de emergência durante parada cardíaca.",
        "Um processo comunicacional contínuo para explorar valores, metas e preferências do paciente sobre cuidados futuros.",
        "Uma decisão administrativa exclusiva da diretoria hospitalar sobre o teto de gastos por paciente grave.",
        "Uma entrevista sigilosa feita apenas com parentes distantes sem consultar o paciente ainda lúcido."
      ],
      correctIndex: 1,
      explanation: "O Planejamento Avançado de Cuidados (ACP) é um processo longitudinal de diálogo entre paciente, família e equipe para compreender o que dá sentido à vida daquela pessoa, alinhando decisões terapêuticas futuras — incluindo eventuais DAV — aos seus valores singulares."
    },
    {
      id: "hos-teoria-paliativos-e07",
      difficulty: "facil",
      question: "O que caracteriza o conceito bioético de 'futilidade terapêutica' (ou obstinação terapêutica) em pacientes com doença avançada em fim de vida?",
      options: [
        "A administração proporcional de morfina para aliviar dispneia intensa em paciente com câncer pulmonar.",
        "A oferta de psicoterapia de apoio e assistência espiritual durante a fase final de uma doença incurável.",
        "A imposição de intervenções invasivas incapazes de gerar benefício clínico ou qualidade de vida proporcionais.",
        "A realização de conferência familiar interdisciplinar para alinhar expectativas sobre o prognóstico."
      ],
      correctIndex: 2,
      explanation: "A obstinação ou futilidade terapêutica (base da distanásia) ocorre quando se mantêm ou escalonam medidas invasivas que não revertem o processo de morte nem oferecem benefício qualitativo real, prolongando apenas a agonia biológica e o sofrimento do paciente e da família."
    },
    {
      id: "hos-teoria-paliativos-e08",
      difficulty: "facil",
      question: "A Política Nacional de Cuidados Paliativos no âmbito do SUS (instituída pela Portaria GM/MS nº 3.681/2024) consolida qual diretriz estrutural para o cuidado no Brasil?",
      options: [
        "Restringir cuidados paliativos a hospices privados concentrados nas capitais de maior renda do país.",
        "Condicionar a entrada em cuidados paliativos à assinatura prévia de renúncia a qualquer atendimento no SUS.",
        "Limitar as equipes paliativas exclusivamente a médicos intensivistas, dispensando psicólogos e enfermeiros.",
        "Integrar os cuidados paliativos em toda a Rede de Atenção à Saúde, da atenção primária à hospitalar."
      ],
      correctIndex: 3,
      explanation: "A Política Nacional de Cuidados Paliativos (2024) formalizou no SUS a organização de equipes matriciais e assistenciais em toda a RAS — articulando atenção básica, domiciliar e hospitalar — com foco na integralidade, acesso a opioides, educação permanente e apoio biopsicossocial a pacientes e famílias."
    },
    {
      id: "hos-teoria-paliativos-e09",
      difficulty: "facil",
      question: "De acordo com os pilares dos Cuidados Paliativos, quando se encerra a responsabilidade de cuidado da equipe interdisciplinar em relação à família do paciente?",
      options: [
        "Estende-se ao período de luto pós-óbito, com acolhimento imediato, contato de seguimento e suporte ao enlutamento.",
        "Termina exatamente no minuto em que o monitor cardíaco indica parada definitiva, sem contato posterior.",
        "Cessa no momento em que o paciente perde a consciência, transferindo a família ao serviço administrativo.",
        "Inicia-se apenas seis meses após o falecimento caso algum familiar apresente transtorno psiquiátrico grave."
      ],
      correctIndex: 0,
      explanation: "Um princípio central da OMS e do movimento hospice (Cicely Saunders) é que a unidade de cuidado é composta pelo paciente e sua família. Portanto, o acompanhamento inclui suporte durante o processo de morte e atenção ao luto pós-óbito (bereavement care), prevenindo luto complicado."
    },
    {
      id: "hos-teoria-paliativos-e10",
      difficulty: "medio",
      question: "Na bioética principialista (Beauchamp & Childress), qual distinção orienta a reflexão sobre suspender ou não iniciar intervenções invasivas desproporcionais em fim de vida?",
      options: [
        "A Beneficência exige manter qualquer aparelho ligado, enquanto a Não Maleficência exige abreviar a vida.",
        "A Beneficência busca promover o bem-estar real; a Não Maleficência veda causar dano ou sofrimento inútil.",
        "Ambos os princípios subordinam-se integralmente às metas financeiras da operadora de saúde local.",
        "A Não Maleficência aplica-se apenas a procedimentos cirúrgicos e nunca a decisões de suporte clínico."
      ],
      correctIndex: 1,
      explanation: "Beauchamp e Childress distinguem Beneficência (dever positivo de agir em benefício do paciente) de Não Maleficência (dever de não infligir dano evitável — primum non nocere). Em fim de vida, evitar procedimentos invasivos fúteis que apenas ampliam a dor concretiza a Não Maleficência e redefine a Beneficência em torno do conforto."
    },
    {
      id: "hos-teoria-paliativos-e11",
      difficulty: "medio",
      question: "Para avaliar de forma respeitosa e estruturada a dimensão espiritual de pacientes gravemente enfermos sem impor crenças, Christina Puchalski desenvolveu o instrumento breve FICA. Quais aspectos ele investiga?",
      options: [
        "Frequência de exames, intensidade da dor física, custos da internação e adesão medicamentosa prévia.",
        "Fatores genéticos hereditários, índice de massa corporal, capacidade cognitiva e antecedentes cirúrgicos.",
        "Fé ou crenças pessoais, importância dessas crenças, comunidade de apoio e como abordá-las no cuidado.",
        "Força muscular periférica, indicação de opioides, consentimento escrito e alta hospitalar precoce."
      ],
      correctIndex: 2,
      explanation: "O roteiro FICA (Faith/Belief, Importance/Influence, Community, Address in Care), criado por Christina Puchalski, permite que profissionais de saúde acessem a espiritualidade do paciente de modo aberto e laico, identificando fontes de sentido, rituais importantes e eventuais conflitos espirituais integráveis ao plano de cuidado."
    },
    {
      id: "hos-teoria-paliativos-e12",
      difficulty: "medio",
      question: "Em uma conferência familiar para decidir condutas de um paciente incapaz que não deixou Diretivas Antecipadas escritas, qual padrão bioético corresponde ao critério do 'juízo substituto' (substituted judgment)?",
      options: [
        "Escolher o tratamento que provoque menos desconforto emocional nos filhos, ignorando a história do paciente.",
        "Delegar a decisão ao sorteio administrativo do comitê hospitalar sem consultar o histórico biográfico.",
        "Aplicar automaticamente o máximo de tecnologia disponível por ser a conduta padrão em medicina aguda.",
        "Reconstruir, com base na biografia e valores expressos em vida, qual decisão o próprio paciente tomaria."
      ],
      correctIndex: 3,
      explanation: "O padrão do juízo substituto (Beauchamp & Childress) orienta a família e a equipe a perguntarem não 'o que nós queremos?', mas 'o que ele(a), se pudesse acordar hoje e ver sua situação, escolheria com base no que sempre valorizou?'. Isso reduz a culpa decisória dos familiares e honra a autonomia biográfica do paciente."
    },
    {
      id: "hos-teoria-paliativos-e13",
      difficulty: "medio",
      question: "J. William Worden formulou o modelo das quatro 'Tarefas do Luto', amplamente utilizado no suporte psicológico a familiares em cuidados paliativos. Quais são essas tarefas?",
      options: [
        "Aceitar a realidade da perda, processar a dor, ajustar-se ao mundo sem o falecido e reposicioná-lo emocionalmente.",
        "Negar a morte inicialmente, evitar lembranças do falecido, eliminar a tristeza rapidamente e substituir o vínculo.",
        "Cumprir rigidamente cinco fases lineares em seis meses, sob pena de diagnóstico automático de depressão grave.",
        "Suprimir rituais fúnebres coletivos, isolar-se da rede familiar, manter objetos intactos e retomar rotina imediata."
      ],
      correctIndex: 0,
      explanation: "Diferentemente de modelos passivos de fases, Worden concebe o enlutado como sujeito ativo em quatro tarefas dinâmicas: (1) aceitar a realidade da perda, (2) elaborar a dor do luto, (3) adaptar-se a um mundo externo, interno e espiritual sem a pessoa amada e (4) encontrar conexão duradoura com o falecido enquanto reinveste na vida."
    },
    {
      id: "hos-teoria-paliativos-e14",
      difficulty: "medio",
      question: "Na Psico-oncologia e nos Cuidados Paliativos, David Kissane e David Clarke descreveram a 'Síndrome da Desmoralização'. O que diferencia clinicamente a desmoralização de um Episódio Depressivo Maior?",
      options: [
        "Na desmoralização existe anedonia biológica total e lentificação psicomotora grave desde o início.",
        "Na desmoralização predomina perda de sentido e impotência existencial, mantendo prazer momentâneo preservado.",
        "A depressão maior jamais ocorre em cuidados paliativos, enquanto a desmoralização ocorre apenas em jovens.",
        "A desmoralização responde exclusivamente a altas doses de antipsicóticos, sendo refratária à psicoterapia."
      ],
      correctIndex: 1,
      explanation: "Kissane e Clarke mostraram que pacientes desmoralizados sofrem de perda de sentido, esperança e senso de competência existencial ('não sirvo para nada', 'estou preso'), mas ainda podem sorrir e desfrutar de momentos presentes com netos ou visitas (prazer consumatório preservado), diferenciando-se da anedonia pervasiva da depressão maior e respondendo bem a intervenções centradas no sentido."
    },
    {
      id: "hos-teoria-paliativos-e15",
      difficulty: "medio",
      question: "Inspirada na logoterapia de Viktor Frankl, a Psicoterapia Centrada no Sentido (Meaning-Centered Psychotherapy — MCP), desenvolvida por William Breitbart no Memorial Sloan Kettering, visa auxiliar pacientes com doença avançada a:",
      options: [
        "Eliminar todas as emoções dolorosas substituindo o medo da morte por convicções estritamente otimistas.",
        "Rever traumas infantis profundos por meio de análise regressiva prolongada sem foco no presente.",
        "Reconectar-se com fontes de sentido históricas, atitudinais, criativas e experienciais diante da finitude.",
        "Treinar técnicas exclusivamente comportamentais de adesão para prolongar ciclos de quimioterapia."
      ],
      correctIndex: 2,
      explanation: "A MCP (Breitbart et al.) é uma intervenção breve baseada em evidências para pacientes com câncer avançado e doenças ameaçadoras da vida. Ela ajuda o sujeito a reconhecer seu legado histórico, sua liberdade de atitude frente às limitações e fontes atuais de beleza, amor e conexão, reduzindo desmoralização e desejo de apressar a morte."
    },
    {
      id: "hos-teoria-paliativos-e16",
      difficulty: "medio",
      question: "Como o princípio bioético da 'Justiça' se articula diretamente com o debate contemporâneo sobre Cuidados Paliativos e o conceito de 'mistanásia' no Brasil?",
      options: [
        "Defende que apenas hospitais terciários privados disponham de morfina e equipes paliativas especializadas.",
        "Restringe a atuação do psicólogo hospitalar a pareceres forenses em processos judiciais de herança.",
        "Determina que pacientes idosos com comorbidades não tenham direito a alívio de sintomas na rede pública.",
        "Exige acesso equitativo a analgesia, cuidado digno e suporte paliativo, combatendo mortes miseráveis evitáveis."
      ],
      correctIndex: 3,
      explanation: "O princípio da Justiça (Beauchamp & Childress) demanda distribuição equitativa dos bens e cuidados em saúde. No Brasil, milhões sofrem sem acesso adequado a analgesia opioide e cuidados paliativos no SUS — o que Márcio Fabri dos Anjos denunciou como mistanásia ('morte miserável' por abandono estrutural e desigualdade)."
    },
    {
      id: "hos-teoria-paliativos-e17",
      difficulty: "medio",
      question: "Na discussão bioética sobre proporcionalidade terapêutica e Ordem de Não Reanimar (ONR) em paciente em fase avançada de doença incurável, qual afirmação é clínica e eticamente correta?",
      options: [
        "Estabelecer ONR significa não realizar manobras fúteis de ressuscitação, mantendo integralmente medidas de conforto.",
        "A definição de ONR implica suspender automaticamente analgesia, hidratação oral, enfermagem e visitas.",
        "A ONR só pode ser discutida após o paciente já ter sofrido ao menos duas paradas cardiorrespiratórias prévias.",
        "A decisão de não reanimar equivale juridicamente à prática de eutanásia passiva proibida em hospitais."
      ],
      correctIndex: 0,
      explanation: "Um erro frequente de equipes e famílias é confundir 'não reanimar' com 'não cuidar' ou 'abandonar'. A ONR, pactuada eticamente dentro da proporcionalidade terapêutica (ortotanásia), evita manobras invasivas ineficazes na terminalidade, enquanto intensifica o cuidado ao conforto, controle de dor/dispneia e presença acolhedora."
    },
    {
      id: "hos-teoria-paliativos-e18",
      difficulty: "medio",
      question: "Na condução de uma conferência familiar em Cuidados Paliativos, qual sequência de ações melhor reflete as recomendações da literatura interdisciplinar?",
      options: [
        "Apresentar imediatamente o plano fechado de limitação terapêutica e exigir assinatura rápida dos presentes.",
        "Garantir espaço reservado, explorar o entendimento familiar, alinhar quadro clínico, acolher emoções e pactuar metas.",
        "Permitir que cada membro da equipe apresente prognósticos independentes sem alinhamento prévio para transparência.",
        "Evitar mencionar o prognóstico real para proteger os familiares de reações emocionais intensas durante a reunião."
      ],
      correctIndex: 1,
      explanation: "Conferências familiares bem conduzidas seguem uma estrutura empática (próxima ao SPIKES/VALUE): preparação prévia da equipe, acolhimento em sala privativa, escuta do que cada familiar compreende e teme, informações clínicas claras sem jargões, validação das emoções e definição conjunta de metas centradas no paciente."
    },
    {
      id: "hos-teoria-paliativos-e19",
      difficulty: "dificil",
      question: "Uma equipe de terapia intensiva e cuidados paliativos, após consenso clínico e pactuação transparente com a família, planeja uma 'extubação paliativa' em paciente com dano neurológico grave irreversível em fase terminal. Qual contribuição específica cabe ao psicólogo hospitalar nesse processo?",
      options: [
        "Assumir a responsabilidade técnica pela retirada do tubo endotraqueal e ajuste das bombas de opioides.",
        "Afastar os familiares do leito durante todo o procedimento para evitar qualquer lembrança traumática posterior.",
        "Preparar emocionalmente a família para o que observará, facilitar rituais de despedida e sustentar presença acolhedora.",
        "Garantir à família um horário exato de ocorrência do óbito imediatamente após a desconexão do ventilador."
      ],
      correctIndex: 2,
      explanation: "Na extubação paliativa — medida ética de ortotanásia acompanhada de rigoroso controle de dispneia e conforto — o psicólogo prepara a família (explicando de forma realista o ambiente, sons possíveis e incerteza do tempo até o óbito), facilita desejos espirituais e despedidas no leito, acolhe o luto imediato e oferece suporte também à equipe."
    },
    {
      id: "hos-teoria-paliativos-e20",
      difficulty: "dificil",
      question: "Na Bioética dos Cuidados Paliativos, o 'Princípio do Duplo Efeito' (tradicionalmente associado a Tomás de Aquino e debatido por autores como Leo Pessini) é frequentemente evocado para distinguir eticamente o alívio de sintomas refratários da eutanásia. Qual condição central sustenta esse princípio?",
      options: [
        "A intenção direta é abreviar a vida como meio indispensável para eliminar a dor refratária do paciente.",
        "Qualquer efeito adverso grave é aceitável desde que o paciente esteja inconsciente e sem familiares presentes.",
        "O alívio da dor deve ser suspenso sempre que houver risco mínimo de sonolência ou redução da pressão arterial.",
        "A ação visa intencionalmente ao alívio do sofrimento, sendo eventual efeito secundário apenas previsto, não desejado."
      ],
      correctIndex: 3,
      explanation: "Pelo Princípio do Duplo Efeito, uma intervenção clinicamente indicada (como titulação de morfina ou sedação paliativa para dispneia ou dor intratáveis) é eticamente lícita quando o ato em si é bom, a intenção exclusiva é o alívio do sofrimento, o bem não decorre do efeito adverso e há proporcionalidade — distinguindo-se radicalmente da intenção letal da eutanásia."
    },
    {
      id: "hos-teoria-paliativos-e21",
      difficulty: "dificil",
      question: "Um paciente de 67 anos com Esclerose Lateral Amiotrófica (ELA) avançada, plenamente lúcido e capaz, expressa o desejo claro de recusar traqueostomia invasiva e retornar para casa sob cuidados paliativos domiciliares com a esposa. Dois filhos pressionam a equipe para interná-lo em UTI e realizar o procedimento 'para não perderem o pai'. Qual condução bioética e psicológica é correta?",
      options: [
        "Sustentar a autonomia do paciente capaz, acolher o luto e o medo dos filhos e mediar conferência familiar.",
        "Acatar o pedido dos filhos majoritários para evitar futuros processos judiciais contra a equipe assistencial.",
        "Considerar a recusa de traqueostomia prova automática de ideação suicida e acionar internação involuntária.",
        "Alta imediata sem diálogo com os filhos, comunicando-lhes apenas por telefone após a saída da ambulância."
      ],
      correctIndex: 0,
      explanation: "Quando o paciente mantém capacidade decisória preservada, sua autonomia informada prevalece eticamente sobre o desejo dos familiares (Res. CFM 1.995/2012; Beauchamp & Childress). O papel do psicólogo é validar a angústia dos filhos sem invalidar a escolha do pai, facilitando o diálogo familiar e articulando suporte domiciliar seguro."
    },
    {
      id: "hos-teoria-paliativos-e22",
      difficulty: "dificil",
      question: "O ensaio clínico randomizado clássico de Jennifer Temel e colaboradores (New England Journal of Medicine, 2010) com pacientes com câncer de pulmão metastático transformou o paradigma mundial dos Cuidados Paliativos ao demonstrar que a integração precoce junto ao tratamento oncológico padrão:",
      options: [
        "Reduziu drasticamente a sobrevida média dos pacientes por antecipar a suspensão de quimioterapia ativa.",
        "Melhorou qualidade de vida, reduziu depressão, diminuiu obstinação no fim da vida e associou-se a maior sobrevida.",
        "Não apresentou nenhuma diferença estatística em sintomas emocionais, beneficiando apenas custos hospitalares.",
        "Mostrou eficácia apenas quando iniciada nas últimas 48 horas de internação em unidades de terapia intensiva."
      ],
      correctIndex: 1,
      explanation: "O estudo marco de Temel et al. (NEJM, 2010) derrubou o mito de que cuidados paliativos significam 'desistir' ou 'morrer mais cedo': pacientes que receberam cuidados paliativos precoces integrados tiveram melhor qualidade de vida, menos sintomas depressivos, menos intervenções agressivas fúteis no fim da vida e sobrevida mediana significativamente maior."
    },
    {
      id: "hos-teoria-paliativos-e23",
      difficulty: "dificil",
      question: "Durante o processo ativo de morte (últimas horas ou dias de vida), familiares frequentemente se desesperam ao notar que o paciente para de aceitar alimentos e líquidos e apresenta respiração ruidosa ('sororoca'). Qual orientação psicoeducativa empática do psicólogo em conjunto com a equipe reduz esse sofrimento?",
      options: [
        "Insistir em sondas enterais e hidratação venosa vigorosa para que a família sinta que o paciente não passa fome.",
        "Evitar explicar os sinais corporais para não assustar os acompanhantes, limitando a permanência no quarto.",
        "Explicar que o corpo desacelera naturalmente sem sentir fome como antes e que o som não indica sufocamento.",
        "Garantir aos familiares que a respiração ruidosa é sinal transitório de melhora clínica iminente."
      ],
      correctIndex: 2,
      explanation: "Na fase ativa de morte, a redução da ingesta é um processo fisiológico natural e a hidratação/nutrição artificial forçada pode agravar edema e secreções sem trazer conforto. Psicoeducar amorosamente os familiares sobre esses sinais (incluindo que a 'sororoca' resulta de secreções relaxadas na orofaringe sem angústia consciente) alivia enormemente a culpa e o pavor."
    },
    {
      id: "hos-teoria-paliativos-e24",
      difficulty: "dificil",
      question: "Após dois anos cuidando integralmente do marido com câncer avançado em sofrimento crescente, uma esposa confessa chorando ao psicólogo: 'Sou um monstro — ontem à noite rezei para que ele descansasse logo, não aguento mais vê-lo assim.' Como compreender e manejar essa confissão?",
      options: [
        "Encarar a fala como indício de risco iminente de negligência ou maus-tratos e afastá-la do quarto.",
        "Repreender suavemente o pensamento lembrando-a de que cuidadores dedicados devem sempre desejar mais tempo.",
        "Encaminhá-la de imediato à emergência psiquiátrica por suspeita de episódio psicótico com culpa delirante.",
        "Normalizar a ambivalência exaustiva do luto antecipatório, diferenciando desejar o fim do sofrimento de falta de amor."
      ],
      correctIndex: 3,
      explanation: "O desejo ambivalente de que o sofrimento prolongado chegue ao fim é extremamente comum em cuidadores exaustos vivendo luto antecipatório, mas costuma gerar culpa paralisante. Acolher sem julgamento e ajudar a esposa a reconhecer que esse pensamento expressa exaustão e compaixão diante da dor do marido — não ausência de amor — é profundamente reparador."
    },
    {
      id: "hos-teoria-paliativos-e25",
      difficulty: "dificil",
      question: "Autores latino-americanos como Fermin Roland Schramm (Bioética de Proteção) e Volnei Garrafa (Bioética de Intervenção) propõem um olhar crítico ao aplicar a bioética principialista clássica aos Cuidados Paliativos no Brasil. Qual é o eixo central dessa crítica?",
      options: [
        "O foco individualista na autonomia pode ocultar vulnerabilidades sociais extremas que exigem proteção estatal ativa.",
        "Os princípios de beneficência e não maleficência são incompatíveis com o cuidado de pacientes do SUS.",
        "A autonomia do paciente deve ser abolida em hospitais públicos em favor de decisões estritamente coletivas.",
        "A bioética latino-americana rejeita a prática de cuidados paliativos por considerá-la modelo europeu importado."
      ],
      correctIndex: 0,
      explanation: "Schramm e Garrafa destacam que, em contextos de profunda desigualdade socioeconômica como o Brasil, invocar abstratamente a 'autonomia' sem garantir condições materiais básicas, acesso a analgesia, moradia digna e rede pública de suporte é insuficiente. A Bioética de Proteção e de Intervenção exige compromisso político-ético com os 'vulnerados'."
    },
    {
      id: "hos-teoria-paliativos-e26",
      difficulty: "dificil",
      question: "Na Terapia da Dignidade (Dignity Therapy), criada pelo psiquiatra canadense Harvey Chochinov, qual é o papel terapêutico do 'documento gerativo' (generativity document) produzido a partir das entrevistas com o paciente em fim de vida?",
      options: [
        "Serve como documento cartorial oficial que substitui o testamento patrimonial e as Diretivas Antecipadas.",
        "Consolida memórias, valores e mensagens de legado do paciente, fortalecendo seu sentido e amparando o luto familiar.",
        "É um relatório psicométrico confidencial destinado exclusivamente à equipe médica para ajustar sedativos.",
        "Funciona como registro de queixas institucionais encaminhado à ouvidoria hospitalar após o falecimento."
      ],
      correctIndex: 1,
      explanation: "Na Terapia da Dignidade (Chochinov et al., 2005), as entrevistas guiadas sobre história de vida, realizações, papéis significativos e palavras para entes queridos são transcritas, editadas e entregues ao paciente como um documento de legado (generativity document). Ensaios clínicos demonstram maior senso de dignidade no paciente e conforto duradouro para os familiares enlutados."
    }
  ]);

  // =========================================================================
  // 5. UTI, EMERGÊNCIA & URGÊNCIA HOSPITALAR (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("hos-problema-uti", [
    {
      id: "hos-problema-uti-e01",
      difficulty: "facil",
      question: "Qual conjunto de fatores caracteriza os principais estressores ambientais e físicos vivenciados pelo paciente internado em uma Unidade de Terapia Intensiva (UTI)?",
      options: [
        "Excesso de silêncio absoluto, liberdade total de circulação e ausência de procedimentos noturnos.",
        "Alarmes contínuos, luz constante, imobilidade, perda de privacidade, frio e exposição a dor/tubos.",
        "Exclusivamente a distância geográfica entre o hospital e o local de trabalho anterior do paciente.",
        "Falta de equipamentos de monitorização eletrônica e ausência completa de equipe de enfermagem."
      ],
      correctIndex: 1,
      explanation: "A UTI combina sobrecarga sensorial (alarmes, luzes 24h, movimentação intensa) com privação sensorial/afetiva (ausência de janelas/relógios, isolamento de vínculos, perda de privacidade e imobilização), fatores que elevam ansiedade, desorientação, privação de sono e risco de delirium."
    },
    {
      id: "hos-problema-uti-e02",
      difficulty: "facil",
      question: "Entre os três subtipos motores do delirium observados na UTI (hiperativo, hipoativo e misto), o que caracteriza especificamente o 'delirium misto'?",
      options: [
        "Presença exclusiva de sonolência profunda contínua sem qualquer episódio de inquietação motora.",
        "Ocorrência simultânea de depressão crônica prévia e transtorno de pânico sem alteração de atenção.",
        "Flutuação alternada entre períodos de agitação/hipervigilância e fases de letargia/rebaixamento.",
        "Alteração cognitiva irreversível que progride de forma linear lenta ao longo de vários anos."
      ],
      correctIndex: 2,
      explanation: "O delirium misto alterna momentos de agitação psicomotora, hipervigilância ou tentativa de retirar dispositivos com períodos de apatia, lentificação e sonolência, muitas vezes dentro de um mesmo dia. Sua natureza flutuante reforça a importância de avaliações seriadas à beira-leito."
    },
    {
      id: "hos-problema-uti-e03",
      difficulty: "facil",
      question: "Qual instrumento padronizado breve, desenvolvido por Wesley Ely e colaboradores e validado no Brasil, é amplamente utilizado em UTIs para rastreamento de delirium inclusive em pacientes sob ventilação mecânica?",
      options: [
        "CAM-ICU (Confusion Assessment Method for the Intensive Care Unit).",
        "WAIS-IV (Escala Wechsler de Inteligência para Adultos).",
        "Teste de Rorschach aplicado pelo sistema compreensivo de Exner.",
        "Inventário de Personalidade NEO-PI-R em formato completo."
      ],
      correctIndex: 0,
      explanation: "O CAM-ICU avalia quatro critérios rápidos à beira-leito (início agudo/curso flutuante, desatenção, nível de consciência alterado e pensamento desorganizado), podendo ser aplicado por meio de comandos simples (como apertar a mão) mesmo em pacientes intubados que não conseguem falar."
    },
    {
      id: "hos-problema-uti-e04",
      difficulty: "facil",
      question: "Segundo o consenso da Society of Critical Care Medicine (Needham et al., 2012), quais são os três grandes domínios clínicos comprometidos na Síndrome Pós-UTI (PICS) em sobreviventes?",
      options: [
        "Exclusivamente função renal, capacidade auditiva periférica e adaptação estética pós-cirúrgica.",
        "Apenas alterações dermatológicas, perda de olfato transitória e dificuldades financeiras laborais.",
        "Somente transtornos alimentares restritivos, fobia específica de hospitais e insônia primária leve.",
        "Domínio físico (fraqueza adquirida), cognitivo (memória/atenção/função executiva) e saúde mental (ansiedade/depressão/TEPT)."
      ],
      correctIndex: 3,
      explanation: "A Síndrome Pós-UTI (PICS) designa prejuízos novos ou agravados após doença crítica que persistem depois da alta hospitalar nos domínios físico (fraqueza neuromuscular e fadiga), cognitivo (déficits executivos e mnemônicos) e psíquico (ansiedade, depressão e estresse pós-traumático), demandando prevenção ainda na UTI e reabilitação pós-alta."
    },
    {
      id: "hos-problema-uti-e05",
      difficulty: "facil",
      question: "Qual é o papel mais adequado do psicólogo hospitalar em relação ao 'boletim médico' diário fornecido aos familiares na UTI?",
      options: [
        "Acompanhar situações complexas, facilitar a escuta de dúvidas e acolher o impacto emocional pós-boletim.",
        "Substituir integralmente o médico intensivista na explicação de exames gasométricos e drogas vasoativas.",
        "Impedir que familiares façam perguntas técnicas ao médico para manter o boletim abaixo de três minutos.",
        "Limitar-se a entregar um resumo impresso do prontuário sem conversar diretamente com os acompanhantes."
      ],
      correctIndex: 0,
      explanation: "Na UTI, o boletim médico é um momento de extrema carga emocional. Embora a informação clínica técnica caiba ao médico, o psicólogo atua antes (mapeando expectativas e ansiedades), durante (em casos graves ou difíceis) e depois (ajudando a família a processar o que ouviu e formular dúvidas para o próximo encontro)."
    },
    {
      id: "hos-problema-uti-e06",
      difficulty: "facil",
      question: "No pronto-socorro, quando um familiar recebe a notícia de uma morte súbita por infarto ou acidente, é comum apresentar choque, descrença, tremor intenso ou choro incontrolável nas primeiras horas. Como o psicólogo compreende essa reação inicial?",
      options: [
        "Como critério diagnóstico suficiente para Transtorno de Luto Prolongado grave já na sala de emergência.",
        "Como resposta aguda esperada e normal diante de perda abrupta, demandando continência e presença calma.",
        "Como sinal de descompensação psicótica aguda que exige prescrição imediata de sedação pesada rotineira.",
        "Como comportamento manipulador que atrapalha o fluxo da emergência e deve ser reprimido com firmeza."
      ],
      correctIndex: 1,
      explanation: "Reações intensas de choque, entorpecimento, descrença, choro ou agitação nas primeiras horas após morte súbita compõem o luto agudo esperado. Evita-se tanto patologizá-las quanto sedar rotineiramente a dor (o que pode prejudicar o processamento do luto), priorizando acolhimento, privacidade, água, contato com rede de apoio e orientação prática."
    },
    {
      id: "hos-problema-uti-e07",
      difficulty: "facil",
      question: "Após um óbito inesperado no pronto-socorro ou na UTI, qual conduta psicológica é recomendada em relação ao momento de visualização do corpo pelos familiares?",
      options: [
        "Proibir sistematicamente que a família veja o corpo para evitar qualquer contato concreto com a morte.",
        "Obrigar todos os familiares presentes, inclusive quem recusa, a entrar na sala para encerrar o ciclo.",
        "Oferecer a escolha sem impor, preparar sobre o aspecto do corpo/dispositivos e acompanhar conforme desejado.",
        "Permitir a entrada imediata sem aviso prévio enquanto tubos e materiais ensanguentados permanecem expostos."
      ],
      correctIndex: 2,
      explanation: "Ver o corpo favorece o reconhecimento concreto da realidade da perda (primeira tarefa do luto de Worden), mas deve ser sempre uma escolha livre e assistida. Cabe à equipe higienizar o corpo quando possível, avisar previamente sobre lesões ou dispositivos mantidos (ex.: casos de IML) e oferecer presença acolhedora."
    },
    {
      id: "hos-problema-uti-e08",
      difficulty: "facil",
      question: "Qual vivência psicológica é particularmente angustiante para o paciente acordado e lúcido em uma UTI de leitos coletivos ou boxes próximos?",
      options: [
        "Ausência total de profissionais próximos ao leito durante o período noturno de observação.",
        "Excesso de controle autônomo sobre a escolha de horários de banho, dieta e visitas familiares.",
        "Redução imediata da percepção de vulnerabilidade devido à alta tecnologia dos equipamentos.",
        "Testemunhar intercorrências graves, reanimações ou óbitos de pacientes vizinhos, ativando medo de morte."
      ],
      correctIndex: 3,
      explanation: "Pacientes lúcidos na UTI frequentemente ouvem alarmes críticos, gritos de dor ou movimentações de parada cardiorrespiratória em leitos vizinhos, o que intensifica o pavor da própria morte e o sentimento de vulnerabilidade. Acolher essas vivências e proteger a privacidade visual/acústica possível reduz o impacto traumático."
    },
    {
      id: "hos-problema-uti-e09",
      difficulty: "facil",
      question: "No pronto-socorro geral, qual é o papel do psicólogo no acolhimento de usuários classificados com menor risco biológico imediato (ex.: verde ou azul no Protocolo de Manchester), mas em intensa crise emocional?",
      options: [
        "Realizar escuta qualificada da urgência subjetiva, estabilização breve e articulação com a rede psicossocial.",
        "Dispensá-los imediatamente da recepção explicando que prontos-socorros atendem somente traumas físicos.",
        "Solicitar internação compulsória em UTI clínica para todos os pacientes que apresentarem choro intenso.",
        "Iniciar psicoterapia psicanalítica semanal de longa duração dentro da sala de triagem da emergência."
      ],
      correctIndex: 0,
      explanation: "O pronto-socorro recebe grande volume de urgências subjetivas (crises de pânico, luto agudo, desespero psicossocial). O psicólogo acolhe o sofrimento sem invalidá-lo, promove estabilização emocional breve, avalia riscos (como suicídio ou violência) e articula continuidade segura na RAPS (UBS/CAPS)."
    },
    {
      id: "hos-problema-uti-e10",
      difficulty: "medio",
      question: "O pacote de cuidados baseados em evidências 'Bundle ABCDEF' em Terapia Intensiva orienta a prevenção de delirium e Síndrome Pós-UTI. O que representa a letra 'F' desse protocolo e como o psicólogo se articula a ela?",
      options: [
        "Farmacologia sedativa contínua profunda para manter todos os pacientes intubados inconscientes.",
        "Engajamento e empoderamento familiar (Family engagement), integrando familiares ao cuidado e decisões.",
        "Fechamento rigoroso das portas da UTI a visitantes externos durante os primeiros sete dias de internação.",
        "Foco exclusivo em exames funcionais respiratórios, sem participação de profissionais de saúde mental."
      ],
      correctIndex: 1,
      explanation: "No Bundle ABCDEF (A: avaliação/manejo da dor; B: testes de despertar/respiração espontânea; C: escolha de analgesia/sedação; D: delirium; E: mobilização precoce; F: Family engagement and empowerment), a letra F reconhece a família como parceira essencial na reorientação do paciente, prevenção de delirium e alinhamento de metas."
    },
    {
      id: "hos-problema-uti-e11",
      difficulty: "medio",
      question: "Pesquisas clássicas de Christina Jones e colaboradores sobre sobreviventes de UTI identificaram qual achado central acerca da relação entre tipos de memória da internação e risco posterior de TEPT?",
      options: [
        "Apenas pacientes que mantêm memórias factuais claras e contínuas desenvolvem TEPT após a alta da UTI.",
        "Amnésia total da internação protege integralmente contra sintomas de ansiedade e estresse pós-traumático.",
        "A presença de memórias delirantes ou persecutórias sem memórias factuais organizadas eleva muito o risco de TEPT.",
        "Memórias alucinatórias vividas sob sedação desaparecem espontaneamente na primeira semana sem impacto clínico."
      ],
      correctIndex: 2,
      explanation: "Christina Jones et al. (2001) demonstraram que memórias ilusórias/delirantes (sensação de tortura, sequestro ou tentativa de assassinato sob sedação/delirium), especialmente quando não ancoradas em memórias factuais reais, são o preditor mais forte de TEPT pós-UTI — fundamentando intervenções como o Diário de UTI e a reorientação precoce."
    },
    {
      id: "hos-problema-uti-e12",
      difficulty: "medio",
      question: "Na avaliação clínica de um paciente admitido no pronto-socorro por ideação ou tentativa de suicídio, qual princípio técnico-ético destacado por Neury Botega ('Crise Suicida') orienta a entrevista psicológica?",
      options: [
        "Evitar perguntar diretamente sobre planos suicidas para não 'plantar a ideia' na mente do paciente.",
        "Confrontar moralmente o paciente lembrando-o do sofrimento que causou à sua família ao tentar morrer.",
        "Assumir que uma tentativa de baixa letalidade médica indica ausência de risco real e dispensar seguimento.",
        "Investigar direta e empaticamente ideação, plano, intencionalidade, acesso a meios letais e rede de proteção."
      ],
      correctIndex: 3,
      explanation: "Neury Botega e diretrizes da OMS reforçam que perguntar de forma direta, calma e empática sobre ideação e plano suicida não induz o ato — ao contrário, alivia a solidão do sofrimento e permite estratificar adequadamente o risco (fatores precipitantes, letalidade percebida, desesperança, suporte) para definir medidas de proteção."
    },
    {
      id: "hos-problema-uti-e13",
      difficulty: "medio",
      question: "No pronto-socorro, uma paciente de 31 anos chega com taquicardia, falta de ar, parestesia e sensação iminente de morte. Após eletrocardiograma e troponinas normais descartarem infarto, o médico diz: 'Você não tem nada, é só psicológico.' Qual intervenção psicológica é mais adequada diante desse desfecho?",
      options: [
        "Validar que os sintomas físicos foram reais e assustadores, psicoeducando sobre a fisiologia do pânico.",
        "Reforçar que não houve problema real algum e orientá-la a não procurar emergências quando sentir taquicardia.",
        "Prescrever imediatamente um protocolo de exposição intensa dentro do corredor movimentado do pronto-socorro.",
        "Concordar que os exames cardíacos provavelmente erraram e solicitar nova internação preventiva em UTI."
      ],
      correctIndex: 0,
      explanation: "Ouvir que 'não tem nada' invalida o terror genuíno de uma crise de pânico e alimenta busca repetida por emergências por medo de erro diagnóstico. O psicólogo acolhe o susto, valida a realidade fisiológica da descarga adrenérgica (ansiedade aguda), orienta regulação respiratória breve e encaminha para acompanhamento ambulatorial."
    },
    {
      id: "hos-problema-uti-e14",
      difficulty: "medio",
      question: "A filha de 9 anos de um paciente internado em estado grave na UTI pede repetidamente para ver o pai. Alguns parentes afirmam que 'criança jamais deve entrar em UTI'. Qual critério técnico-psicológico orienta a decisão sobre a visita infantil à UTI?",
      options: [
        "Proibição absoluta baseada na idade cronológica, independentemente do vínculo ou do desejo da criança.",
        "Avaliar desejo da criança, prepará-la com linguagem honesta sobre equipamentos, garantir apoio e escuta pós-visita.",
        "Permitir a entrada de surpresa sem explicar previamente tubos e monitores para não gerar ansiedade antecipatória.",
        "Deixar a criança entrar desacompanhada de familiares adultos para que converse livremente sem interferências."
      ],
      correctIndex: 1,
      explanation: "A literatura contemporânea em terapia intensiva humanizada mostra que excluir automaticamente crianças pode alimentar fantasias ainda mais assustadoras e dificultar eventual elaboração de luto. Se a criança deseja visitar (sem coerção), deve receber preparo lúdico/claro sobre o que verá e ouvirá, entrar acompanhada de adulto seguro e ser acolhida depois."
    },
    {
      id: "hos-problema-uti-e15",
      difficulty: "medio",
      question: "Em relação ao uso de contenção mecânica no leito em pacientes agitados na UTI, o que demonstram os estudos clínicos e éticos sobre saúde mental em terapia intensiva?",
      options: [
        "A contenção física rotineira previne eficazmente o delirium e elimina memórias traumáticas da internação.",
        "Contenções mecânicas não exercem impacto emocional significativo quando o paciente está recebendo oxigênio.",
        "O uso indiscriminado associa-se a maior delirium, agitação paradoxal e TEPT, devendo ser último recurso monitorado.",
        "A contenção deve substituir totalmente a investigação de dor, retenção urinária, hipóxia ou medo agudo."
      ],
      correctIndex: 2,
      explanation: "Estudos em terapia intensiva mostram que a contenção mecânica frequentemente aumenta pânico, sensação de aprisionamento, delirium e TEPT subsequente. Antes de cogitá-la como último recurso temporário de segurança, a equipe deve investigar causas tratáveis da agitação (dor, hipóxia, bexigoma, abstinência, angústia) e usar reorientação e presença familiar."
    },
    {
      id: "hos-problema-uti-e16",
      difficulty: "medio",
      question: "Na abordagem psicanalítica e institucional da 'urgência subjetiva' em prontos-socorros (como trabalhado por Marisa Decat de Moura e Roberto Calazans), qual é a função clínica central da escuta oferecida na sala de emergência?",
      options: [
        "Acelerar a alta administrativa evitando que o sujeito fale sobre o evento que desencadeou sua crise.",
        "Substituir a avaliação clínica de risco biológico por interpretações imediatas do histórico familiar.",
        "Neutralizar rapidamente qualquer choro por meio de conselhos práticos padronizados pela equipe.",
        "Introduzir uma pausa subjetiva onde a angústia em ato ou pânico possa começar a ser simbolizada em palavra."
      ],
      correctIndex: 3,
      explanation: "A urgência subjetiva caracteriza-se pela ruptura abrupta das referências simbólicas do sujeito diante de um trauma, perda ou crise aguda. Ao oferecer escuta singular no tempo apressado do pronto-socorro, o psicólogo abre um intervalo que permite ao sujeito localizar sua dor na palavra e construir encaminhamento possível."
    },
    {
      id: "hos-problema-uti-e17",
      difficulty: "medio",
      question: "No pronto-socorro, uma mulher de 27 anos é admitida com múltiplas lesões compatíveis com violência doméstica grave e demonstra medo intenso de retaliação. Qual postura integra a atuação ética e protetiva do psicólogo hospitalar?",
      options: [
        "Escuta acolhedora sem culpabilização ou interrogatório policial, avaliação de segurança e articulação com serviço social/rede.",
        "Pressioná-la a registrar boletim de ocorrência imediatamente como condição obrigatória para receber sutura médica.",
        "Entrevistar a paciente obrigatoriamente na presença do acompanhante suspeito para conferir ambas as versões.",
        "Confrontá-la sobre por que permaneceu no relacionamento para estimulá-la a mudar de comportamento na hora."
      ],
      correctIndex: 0,
      explanation: "No atendimento emergencial a vítimas de violência, o psicólogo garante espaço privativo (sem o suposto agressor), oferece escuta não revitimizadora, fortalece a autonomia decisória, articula notificação compulsória sanitária/rede de proteção (CRAS, CREAS, Delegacia da Mulher, abrigo) junto ao serviço social e observa sigilo ético."
    },
    {
      id: "hos-problema-uti-e18",
      difficulty: "medio",
      question: "Quais fatores ligados à experiência na UTI aumentam mais fortemente o risco de um familiar desenvolver a Síndrome Pós-UTI Familiar (PICS-F), incluindo ansiedade, depressão e TEPT meses após a internação?",
      options: [
        "Receber boletins diários consistentes, participar de conferências familiares claras e ter acesso flexível ao leito.",
        "Comunicação fragmentada ou contraditória, tomada de decisões críticas sem suporte e sensação de desamparo.",
        "Ser convidado pela equipe a participar da construção de um Diário de UTI durante a ventilação mecânica.",
        "Contar com rede de apoio familiar estruturada e preparo psicológico prévio antes da primeira visita."
      ],
      correctIndex: 1,
      explanation: "Estudos sobre PICS-F (Davidson et al.) demonstram que, além da gravidade clínica inesperada do paciente, fatores modificáveis — especialmente comunicação incompleta, divergências entre plantonistas, sobrecarga decisória sem acolhimento e restrição rígida de contato — elevam drasticamente o risco de sofrimento psíquico persistente nos familiares."
    },
    {
      id: "hos-problema-uti-e19",
      difficulty: "dificil",
      question: "Um paciente de 66 anos, traqueostomizado após pneumonia grave, encontra-se clinicamente apto para o desmame ventilatório, mas toda vez que a fisioterapia inicia o Teste de Respiração Espontânea (TRE), ele entra em pânico, hiperventila e falha no desmame por dessaturação ansiosa. Qual intervenção interdisciplinar do psicólogo é mais efetiva?",
      options: [
        "Orientar a suspensão definitiva do desmame por entender que o paciente é emocionalmente incapaz de respirar sozinho.",
        "Realizar o teste sem avisar o paciente previamente para impedir que ele antecipe a retirada do aparelho.",
        "Coordenar plano gradual com fisioterapia/enfermagem: psicoeducação, sinal combinado de controle, respiração e presença.",
        "Solicitar aumento contínuo de sedação profunda durante o TRE para eliminar qualquer percepção consciente."
      ],
      correctIndex: 2,
      explanation: "A dependência psicológica do ventilador e o medo de sufocamento ('fome de ar') são causas reconhecidas de falha de desmame difícil. O psicólogo colabora com fisioterapia e enfermagem construindo previsibilidade (explicar duração curta inicial), senso de controle (sinal manual para pausa/ajuda), técnicas de regulação respiratória/ancoragem e reforço positivo gradual."
    },
    {
      id: "hos-problema-uti-e20",
      difficulty: "dificil",
      question: "Um homem de 38 anos chega politraumatizado, mas lúcido e estável, à sala vermelha do pronto-socorro após acidente de carro no qual seu filho de 7 anos faleceu no local. Durante o atendimento inicial, o pai pergunta repetidamente: 'Meu filho está bem? Me digam se ele sobreviveu!' Qual conduta ética e clínica a equipe e o psicólogo devem adotar?",
      options: [
        "Mentir dizendo que o filho está ótimo em outra sala até que o pai receba alta hospitalar semanas depois.",
        "Ignorar as perguntas repetidas fingindo não ouvir para concentrar-se exclusivamente nos acessos venosos.",
        "Anunciar a morte bruscamente durante uma sutura dolorosa na sala aberta sem preparar suporte emocional.",
        "Não mentir; estabilizar urgências imediatas e comunicar com verdade compassiva em momento seguro, com suporte contínuo."
      ],
      correctIndex: 3,
      explanation: "Diretrizes de comunicação em trauma agudo (Buckman; PCP) orientam jamais mentir ativamente (o que destrói a confiança e agrava o trauma posterior). Enquanto estabiliza riscos vitais imediatos, a equipe pode responder com honestidade transitória ('Estamos checando todas as informações e cuidando de você agora; assim que terminarmos este procedimento vamos sentar com você para conversar') e logo comunicar a perda com privacidade possível, empatia e suporte familiar/psicológico."
    },
    {
      id: "hos-problema-uti-e21",
      difficulty: "dificil",
      question: "O estudo multicêntrico brasileiro 'ICU Visits Study' (Regis Goulart Rosa et al., publicado no JAMA em 2019), envolvendo dezenas de UTIs no Brasil, comparou política de visita familiar flexível (até 12h/dia) versus restrita. Qual resultado clinicamente relevante emergiu para pacientes e familiares?",
      options: [
        "A visita flexível reduziu significativamente ansiedade e depressão nos familiares sem aumentar infecções na UTI.",
        "A visita flexível triplicou a taxa de infecções hospitalares graves e elevou drasticamente a mortalidade.",
        "A visita restrita apresentou índices muito maiores de satisfação familiar e menor burnout da equipe.",
        "A visita flexível eliminou completamente a ocorrência de delirium em todos os pacientes ventilados."
      ],
      correctIndex: 0,
      explanation: "O ensaio clínico randomizado brasileiro ICU Visits Study (Rosa et al., JAMA 2019) mostrou que visitas familiares flexíveis (até 12 horas/dia com educação prévia) reduziram significativamente sintomas de ansiedade e depressão nos familiares e elevaram sua satisfação, sem aumentar infecções adquiridas na UTI nem burnout da equipe (embora sem diferença estatística no desfecho primário de delirium)."
    },
    {
      id: "hos-problema-uti-e22",
      difficulty: "dificil",
      question: "Em um pronto-socorro que recebe múltiplas vítimas e familiares desesperados após um desabamento urbano, o psicólogo aplica os Primeiros Cuidados Psicológicos (PCP — OMS/IASC). Quais são os três princípios de ação essenciais desse modelo?",
      options: [
        "Interrogar detalhadamente o trauma, interpretar sonhos recentes e aplicar escalas diagnósticas de TEPT.",
        "Observar (segurança e necessidades urgentes), Escutar (sem pressionar relatos) e Conectar (serviços e rede de apoio).",
        "Conduzir sessão obrigatória em grupo para todos reviverem cronologicamente os minutos do acidente.",
        "Prometer recuperação emocional completa em uma semana e afastar familiares que estejam chorando muito."
      ],
      correctIndex: 1,
      explanation: "Os Primeiros Cuidados Psicológicos (OMS, 2011) baseiam-se em 'Observar, Escutar e Conectar' (Look, Listen, Link): avaliar segurança e vulnerabilidades imediatas, escutar com calma quem deseja falar (sem forçar exposição traumática precoce, como fazia o antigo debriefing) e conectar pessoas a informações confiáveis, necessidades básicas e familiares."
    },
    {
      id: "hos-problema-uti-e23",
      difficulty: "dificil",
      question: "Um idoso de 81 anos é admitido na UTI por sepse urinária sem acompanhantes presentes no primeiro dia e apresenta desorientação temporal e discurso desconexo. Por que é indispensável colher com a família, tão logo possível, a 'linha de base cognitiva pré-internação'?",
      options: [
        "Para dispensar a aplicação do CAM-ICU e encerrar qualquer investigação clínica de causas metabólicas.",
        "Porque todo idoso acima de 80 anos internado em UTI já possui demência avançada irreversível.",
        "Para diferenciar delirium agudo reversível, demência prévia ou delirium sobreposto à demência.",
        "Apenas para preencher dados socioeconômicos exigidos pelo faturamento administrativo da internação."
      ],
      correctIndex: 2,
      explanation: "Na ausência de informação sobre o funcionamento cognitivo prévio (como o paciente estava semanas antes da internação), confunde-se facilmente delirium agudo com demência ou deixa-se de detectar delirium sobreposto à demência. A entrevista familiar sobre a linha de base (ex.: independência, memória recente prévia) é decisiva para diagnóstico e prognóstico."
    },
    {
      id: "hos-problema-uti-e24",
      difficulty: "dificil",
      question: "Três meses após a morte do marido em uma internação prolongada na UTI, uma viúva apresenta flashbacks intensos do momento em que precisou assinar autorizações invasivas e sente culpa ruminativa ('eu assinei a sentença dele'). Qual prática preventiva na UTI reduz esse risco específico de PICS-F?",
      options: [
        "Transferir integralmente o peso moral da decisão clínica à família para preservar neutralidade da equipe.",
        "Evitar incluir a esposa nas discussões clínicas, comunicando as condutas apenas depois de executadas.",
        "Solicitar que a família assine termos de responsabilidade diários por cada ajuste de droga vasoativa.",
        "Adotar tomada de decisão compartilhada: equipe assume recomendações técnicas baseadas nos valores do paciente."
      ],
      correctIndex: 3,
      explanation: "Na tomada de decisão compartilhada (shared decision-making — Kon et al., SCCM), a família não é sobrecarregada como 'juíza solitária da vida ou morte'; ela compartilha os valores do paciente, enquanto a equipe assume responsabilidade técnica pelas recomendações proporcionais. Essa divisão ética protege os familiares contra culpa traumática e PICS-F."
    },
    {
      id: "hos-problema-uti-e25",
      difficulty: "dificil",
      question: "Um homem de 49 anos dá entrada no pronto-socorro com sudorese profusa, tremores intensos, taquicardia e alucinações visuais de insetos após cessação abrupta de etilismo pesado há 48 horas (quadro compatível com Delirium Tremens). Qual delimitação técnica define o papel do psicólogo nessa emergência?",
      options: [
        "Priorizar suporte clínico/farmacológico médico imediato para risco vital, reservando abordagem motivacional pós-estabilização.",
        "Iniciar imediatamente Entrevista Motivacional longa e questionário de recaídas durante o pico das alucinações.",
        "Dispensar avaliação médica por tratar-se primariamente de transtorno por uso de substâncias de natureza psicológica.",
        "Confrontar as alucinações visuais com provas lógicas insistentes até o paciente admitir que não existem insetos."
      ],
      correctIndex: 0,
      explanation: "O Delirium Tremens é uma emergência médica potencialmente fatal que requer manejo clínico imediato (benzodiazepínicos, tiamina, hidratação, monitorização). Na fase aguda, o psicólogo oferece ambiente calmo e acolhe familiares sem confrontar alucinações; somente após resolução do delirium e clareza cognitiva cabem intervenções motivacionais e articulação com CAPS-AD."
    },
    {
      id: "hos-problema-uti-e26",
      difficulty: "dificil",
      question: "Estudos polissonográficos e clínicos em UTIs revelam fragmentação extrema do sono (perda severa de sono REM e ondas lentas). Qual relação fisiopatológica e clínica conecta essa privação de sono ao sofrimento psicológico na terapia intensiva?",
      options: [
        "A privação de sono na UTI gera apenas cansaço leve sem interferir na dor, imunidade ou cognição.",
        "Agrava risco de delirium, reduz limiar de dor (hiperalgesia) e piora desregulação emocional, exigindo higiene ambiental.",
        "Aumenta a consolidação de memórias factuais protetoras e reduz a incidência de TEPT após a alta.",
        "Só pode ser corrigida com aumento contínuo de sedação intravenosa profunda durante todo o período diurno."
      ],
      correctIndex: 1,
      explanation: "A sedação farmacológica não produz sono fisiológico restaurador; ademais, ruídos, luzes e procedimentos noturnos fragmentam gravemente o ciclo circadiano na UTI, precipitando delirium, hiperalgesia, alterações imunes e labilidade emocional. Protocolos interdisciplinares de proteção do sono (luz natural diurna, redução noturna de alarmes/luzes, agrupamento de cuidados, protetores auriculares) reduzem esses danos."
    }
  ]);

  // =========================================================================
  // 6. PSICO-ONCOLOGIA, DOR CRÔNICA & DOENÇAS GRAVES (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("hos-problema-oncologia", [
    {
      id: "hos-problema-oncologia-e01",
      difficulty: "facil",
      question: "Na prática clínica da Psico-oncologia recomendada pela NCCN (National Comprehensive Cancer Network) a partir do trabalho de Jimmie Holland, como funciona o 'Termômetro de Distresse' (Distress Thermometer)?",
      options: [
        "É uma escala visual de 0 a 10 associada a uma lista de problemas práticos, familiares, emocionais, espirituais e físicos.",
        "É um exame laboratorial sanguíneo que mede níveis de cortisol para diagnosticar depressão oncológica.",
        "É uma entrevista psicanalítica de duas horas aplicada exclusivamente após o encerramento da radioterapia.",
        "É um questionário restrito à mensuração de dor óssea aguda durante sessões de quimioterapia venosa."
      ],
      correctIndex: 0,
      explanation: "O Termômetro de Distresse (NCCN/Holland), validado no Brasil (Decat et al.), avalia rapidamente o nível de sofrimento na última semana (0 a 10; ponto de corte usual >= 4) combinado a um checklist de problemas, permitindo rastrear precocemente pacientes que necessitam de encaminhamento especializado em saúde mental ou serviço social."
    },
    {
      id: "hos-problema-oncologia-e02",
      difficulty: "facil",
      question: "Para muitos pacientes submetidos à quimioterapia antineoplásica, a alopecia (queda de cabelo) desencadeia sofrimento emocional intenso. Como a Psico-oncologia compreende o significado psicológico dessa mudança?",
      options: [
        "Como queixa meramente estética e superficial que deve ser minimizada com frases como 'cabelo cresce de novo'.",
        "Como ruptura da imagem corporal e perda da privacidade, pois torna o diagnóstico imediatamente visível a todos.",
        "Como sinal clínico de baixa adesão emocional que indica necessidade de suspender o ciclo quimioterápico.",
        "Como reação observada exclusivamente em mulheres jovens, sem impacto relevante em homens ou idosos."
      ],
      correctIndex: 1,
      explanation: "Na Psico-oncologia, a alopecia vai muito além de estética: ela altera o reconhecimento de si no espelho, expõe publicamente a condição de doente (retirando do paciente a escolha sobre a quem contar) e ativa medos de estigma e finitude. Validar esse luto e apoiar estratégias escolhidas pelo sujeito (lenços, peruca, raspar antes) é terapêutico."
    },
    {
      id: "hos-problema-oncologia-e03",
      difficulty: "facil",
      question: "De acordo com a classificação da Associação Internacional para o Estudo da Dor (IASP), qual critério fundamental diferencia clinicamente a 'dor crônica' da 'dor aguda'?",
      options: [
        "A dor crônica sempre possui causa exclusivamente imaginária, enquanto a dor aguda é sempre orgânica.",
        "A dor aguda dura mais de seis meses sem alívio, enquanto a dor crônica cessa em até setenta e duas horas.",
        "A dor aguda atua como alerta biológico transitório; a crônica persiste além de 3 meses e perde função protetora.",
        "A dor crônica responde integralmente a analgésicos simples, dispensando abordagem biopsicossocial."
      ],
      correctIndex: 2,
      explanation: "Enquanto a dor aguda sinaliza dano tecidual recente e tende a regredir com a cicatrização, a dor crônica persiste ou recorre por mais de 3 meses (além do tempo normal de cura tecidual), envolvendo sensibilização do sistema nervoso central e forte modulação afetiva, cognitiva e social."
    },
    {
      id: "hos-problema-oncologia-e04",
      difficulty: "facil",
      question: "No Brasil, qual entidade científica fundada em 1994 — com importante liderança de pioneiras como Maria Margarida Carvalho — consolidou a Psico-oncologia como área interdisciplinar de assistência, ensino e pesquisa?",
      options: [
        "Conselho Nacional de Oncologia Comportamental (CNOC).",
        "Associação Brasileira de Medicina Paliativa Exclusiva (ABMPE).",
        "Instituto Federal de Psicossomática Tumoral (IFPT).",
        "Sociedade Brasileira de Psico-Oncologia (SBPO)."
      ],
      correctIndex: 3,
      explanation: "A Sociedade Brasileira de Psico-Oncologia (SBPO), fundada em 1994 com participação decisiva de Maria Margarida Carvalho e outros pioneiros, estruturou congressos, publicações e diretrizes de formação interdisciplinar para o cuidado integral de pacientes com câncer e seus familiares no Brasil."
    },
    {
      id: "hos-problema-oncologia-e05",
      difficulty: "facil",
      question: "Qual sintoma altamente prevalente em pacientes oncológicos é definido pela NCCN como sensação angustiante, persistente e subjetiva de cansaço físico, emocional e/ou cognitivo desproporcional à atividade recente e que NÃO melhora plenamente com repouso ou sono?",
      options: [
        "Fadiga Relacionada ao Câncer (Cancer-Related Fatigue — CRF).",
        "Síndrome de Burnout Ocupacional Clássica.",
        "Transtorno de Hipersonolência Primária Idiopática.",
        "Desânimo voluntário por falta de disciplina física."
      ],
      correctIndex: 0,
      explanation: "A Fadiga Relacionada ao Câncer (CRF) é um dos sintomas mais incapacitantes durante e após tratamentos oncológicos. Frequentemente confundida com 'preguiça' ou depressão isolada, requer avaliação multidimensional, psicoeducação sobre manejo de energia, sono, suporte emocional e programas de exercícios adaptados."
    },
    {
      id: "hos-problema-oncologia-e06",
      difficulty: "facil",
      question: "Na Escala de Catastrofização da Dor (Pain Catastrophizing Scale — PCS) desenvolvida por Michael Sullivan, quais são as três dimensões cognitivo-afetivas que compõem esse construto?",
      options: [
        "Negação, dissociação somática e euforia defensiva.",
        "Ruminação (foco obsessivo na dor), magnificação (exagero da ameaça) e desamparo (impotência).",
        "Hiperatividade física, analgesia espontânea e minimização constante dos sintomas.",
        "Agressividade verbal, isolamento familiar e recusa sistemática de medicamentos analgésicos."
      ],
      correctIndex: 1,
      explanation: "Sullivan (1995) operacionalizou a catastrofização da dor em três subescalas: ruminação ('não consigo parar de pensar na dor'), magnificação ('tenho medo de que algo terrível esteja acontecendo') e desamparo ('não há nada que eu possa fazer para diminuir a dor'), fortes preditores de maior intensidade dolorosa e incapacidade funcional."
    },
    {
      id: "hos-problema-oncologia-e07",
      difficulty: "facil",
      question: "Em pacientes que convivem com doenças autoimunes crônicas graves (como Lúpus Eritematoso Sistêmico, Artrite Reumatoide ou Doença de Crohn), qual característica da enfermidade impõe desafios psicológicos peculiares?",
      options: [
        "A certeza absoluta de cura definitiva após um único procedimento cirúrgico de pequeno porte.",
        "A ausência completa de flutuações sintomáticas ao longo de toda a vida adulta do paciente.",
        "A imprevisibilidade de surtos e remissões somada a sintomas 'invisíveis' (dor e fadiga) pouco compreendidos.",
        "A impossibilidade total de utilizar psicoterapia breve devido ao uso regular de imunossupressores."
      ],
      correctIndex: 2,
      explanation: "Doenças autoimunes alternam períodos de remissão e crises inflamatórias imprevisíveis, dificultando o planejamento de vida. Como dor articular e fadiga severa frequentemente não são visíveis externamente, pacientes enfrentam invalidação social ('mas você tem cara tão boa!'), exigindo escuta legitimadora e manejo de incertezas."
    },
    {
      id: "hos-problema-oncologia-e08",
      difficulty: "facil",
      question: "Qual é uma contribuição amplamente documentada dos grupos terapêuticos de apoio em oncologia (como a Terapia de Grupo Expressivo-Suportiva de David Spiegel)?",
      options: [
        "Substituir a quimioterapia e a cirurgia garantindo remissão tumoral espontânea por força coletiva.",
        "Impedir que pacientes conversem sobre medo da morte para manter o ambiente sempre festivo e leve.",
        "Selecionar apenas pacientes curados, excluindo pessoas em estágio metastático do convívio grupal.",
        "Reduzir isolamento social, legitimar medos existenciais e promover aprendizagem de estratégias de enfrentamento."
      ],
      correctIndex: 3,
      explanation: "A Terapia Expressivo-Suportiva (Spiegel & Classen) demonstrou em ensaios clínicos que grupos mediados por psicólogos em oncologia reduzem sofrimento emocional, alívio de dor percebida e senso de isolamento, oferecendo espaço seguro para expressar medos (inclusive de morte e recidiva) entre pares que compartilham vivências semelhantes."
    },
    {
      id: "hos-problema-oncologia-e09",
      difficulty: "facil",
      question: "Ao comparar as diferentes fases da trajetória oncológica (diagnóstico, tratamento, remissão e recidiva), por que a confirmação de uma RECIDIVA tumoral costuma gerar impacto emocional ainda mais intenso do que o diagnóstico inicial?",
      options: [
        "Porque rompe a expectativa de cura, reativa traumas de tratamentos anteriores e amplifica o medo de morte.",
        "Porque pacientes em recidiva nunca tiveram acesso prévio a informações médicas sobre a própria doença.",
        "Porque a recidiva ocorre sempre de forma indolor e sem qualquer necessidade de novas intervenções clínicas.",
        "Porque as equipes oncológicas deixam automaticamente de oferecer acompanhamento psicológico nessa etapa."
      ],
      correctIndex: 0,
      explanation: "Na recidiva, desfaz-se a sensação de segurança conquistada após o esforço físico e emocional do primeiro tratamento; o paciente já conhece concretamente os efeitos adversos (náuseas, fadiga, alopecia) e sente maior ameaça prognóstica. Essa fase demanda acolhimento intensificado do luto da remissão e reconstrução de sentido e suporte."
    },
    {
      id: "hos-problema-oncologia-e10",
      difficulty: "medio",
      question: "Muitos pacientes durante ou após quimioterapia relatam dificuldade de memória recente, lapsos para encontrar palavras, lentidão mental e queda de concentração — fenômeno denominado 'chemobrain' ou Comprometimento Cognitivo Relacionado ao Câncer (CRCI). Qual postura do psicólogo é mais adequada diante dessa queixa?",
      options: [
        "Explicar que se trata apenas de distração imaginária sem relação com o tratamento oncológico.",
        "Validar a realidade multifatorial da queixa (neurotoxicidade, fadiga, sono, humor) e orientar estratégias compensatórias.",
        "Diagnosticar imediatamente Doença de Alzheimer precoce e orientar afastamento definitivo da família.",
        "Desencorajar qualquer atividade intelectual ou leitura até completar cinco anos de remissão completa."
      ],
      correctIndex: 1,
      explanation: "O CRCI ('chemobrain') é um fenômeno clinicamente reconhecido envolvendo efeitos neuroinflamatórios/neurotóxicos de terapias sistêmicas somados a fadiga, privação de sono, dor e ansiedade. Validar a queixa alivia o pânico de 'estar enlouquecendo', orientando organização externa (agendas, lembretes), higiene do sono e reabilitação cognitiva quando indicada."
    },
    {
      id: "hos-problema-oncologia-e11",
      difficulty: "medio",
      question: "Em 1999, Ronald Melzack expandiu a Teoria da Comporta propondo a 'Teoria da Neuromatriz da Dor'. Qual é o avanço conceitual central desse modelo para a Psicologia da Dor?",
      options: [
        "Afirma que a dor depende exclusivamente do tamanho da lesão periférica medida em radiografias.",
        "Propõe que a dor crônica resulta apenas de falhas mecânicas nas fibras nervosas musculares.",
        "Mostra que a dor emerge de uma rede cerebral distribuída integrando inputs sensoriais, emocionais e cognitivos.",
        "Substitui todas as abordagens psicológicas pela prescrição exclusiva de bloqueios anestésicos medulares."
      ],
      correctIndex: 2,
      explanation: "Na Teoria da Neuromatriz (Melzack, 1999), a experiência dolorosa é uma saída (output) de uma vasta rede neural (neuromatriz) influenciada por fatores sensoriais-discriminativos, afetivo-motivacionais (sistema límbico/estresse) e cognitivo-avaliativos (memórias, significado da ameaça), explicando inclusive a dor do membro fantasma e a eficácia de intervenções psicológicas."
    },
    {
      id: "hos-problema-oncologia-e12",
      difficulty: "medio",
      question: "Na assistência psicológica a pacientes com Doença Renal Crônica (DRC) em hemodiálise, observa-se frequentemente uma relação ambivalente marcante em relação à máquina de diálise. Como essa ambivalência se manifesta clinicamente?",
      options: [
        "Os pacientes desenvolvem apego absoluto à máquina e rejeitam universalmente a ideia de transplante renal.",
        "A hemodiálise elimina completamente restrições alimentares e hídricas, gerando euforia contínua.",
        "A ambivalência surge apenas nos primeiros três dias e nunca influencia a adesão após o primeiro mês.",
        "A máquina é vivida simultaneamente como fonte vital de sobrevivência e como símbolo de aprisionamento e perda de autonomia."
      ],
      correctIndex: 3,
      explanation: "Na Nefropsicologia, a máquina de hemodiálise condensa uma ambivalência profunda: mantém o paciente vivo, mas impõe rotina rígida (geralmente 3 vezes por semana por 4 horas), marcas corporais (fístula/cateter), restrições hídricas severas e limitações laborais/viagens. Escutar essa ambivalência sem julgamento melhora a qualidade de vida e a adesão."
    },
    {
      id: "hos-problema-oncologia-e13",
      difficulty: "medio",
      question: "Na Psicocardiologia contemporânea, Johan Denollet identificou a chamada 'Personalidade Tipo D' (Distressed Personality) como fator psicossocial associado a pior prognóstico e menor adesão em cardiopatas. Quais dois traços combinados definem o Tipo D?",
      options: [
        "Afetividade negativa (tendência a experimentar angústia/tristeza) associada à inibição social (reprimir emoções).",
        "Excesso de extroversão impulsiva associado à busca constante de esportes radicais competitivos.",
        "Otimismo irrealista persistente associado à expressão verbal aberta de todas as emoções à rede familiar.",
        "Rigidez obsessiva com dietas saudáveis associada a comparecimento assíduo a grupos de reabilitação."
      ],
      correctIndex: 0,
      explanation: "Diferente do antigo conceito de 'Tipo A', pesquisas de Denollet apontam o padrão Tipo D — combinação de alta afetividade negativa com alta inibição social (dificuldade de expressar emoções por medo de rejeição) — como preditor de maior morbimortalidade cardiovascular, estresse fisiológico e menor busca de ajuda médica."
    },
    {
      id: "hos-problema-oncologia-e14",
      difficulty: "medio",
      question: "Um sobrevivente de linfoma em remissão completa há dois anos relata que examina os gânglios do pescoço dez vezes ao dia, acorda em pânico com qualquer resfriado achando que o tumor voltou e desistiu de aceitar uma promoção no trabalho 'porque não vale a pena fazer planos'. Esse quadro caracteriza:",
      options: [
        "Preocupação adaptativa leve e esperada que não exige qualquer atenção ou intervenção psicológica.",
        "Medo de Recidiva do Câncer (FCR) clinicamente significativo, com hipervigilância e prejuízo funcional.",
        "Negação patológica grave da doença por recusa em comparecer às consultas oncológicas de rotina.",
        "Indicação imediata de solicitar tomografias semanais de corpo inteiro para tranquilizar o paciente."
      ],
      correctIndex: 1,
      explanation: "Enquanto algum grau de apreensão antes de exames é esperado, o FCR clinicamente elevado (Lebel et al.) caracteriza-se por pensamentos intrusivos persistentes, checagens corporais compulsivas (que aumentam a ansiedade por reforço negativo), intolerância à incerteza e paralisação de planos de vida — respondendo bem a intervenções psicológicas estruturadas (como TCC metacognitiva/ACT)."
    },
    {
      id: "hos-problema-oncologia-e15",
      difficulty: "medio",
      question: "Em pacientes adultos jovens (18 a 39 anos) diagnosticados com câncer, qual conjunto de demandas psicossociais específicas costuma exigir atenção diferenciada do psicólogo hospitalar?",
      options: [
        "Apenas preocupações com aposentadoria e adaptação a casas de repouso de longa permanência.",
        "Menor sofrimento emocional em comparação a idosos por possuírem maior facilidade biológica de aceitação.",
        "Ruptura da autonomia recém-conquistada, risco de infertilidade (oncofertilidade) e impacto em carreira e sexualidade.",
        "Desinteresse completo por preservação de fertilidade ou manutenção de vínculos sociais com pares saudáveis."
      ],
      correctIndex: 2,
      explanation: "Adultos jovens com câncer enfrentam uma 'assincronia biográfica': no auge da construção de autonomia, carreira, relacionamentos e planos reprodutivos, precisam lidar com dependência temporária dos pais, isolamento frente a amigos saudáveis e luto ou decisões urgentes sobre preservação da fertilidade (oncofertilidade)."
    },
    {
      id: "hos-problema-oncologia-e16",
      difficulty: "medio",
      question: "Richard Tedeschi e Lawrence Calhoun conceituaram o 'Crescimento Pós-Traumático' (Posttraumatic Growth — PTG), frequentemente observado em parte dos sobreviventes de doenças graves. Qual cuidado ético o psicólogo deve ter ao trabalhar com esse fenômeno?",
      options: [
        "Exigir que todo paciente encontre um propósito maravilhoso na doença como critério de alta psicológica.",
        "Afirmar que pacientes que não relatam crescimento pessoal estão em resistência defensiva crônica.",
        "Sustentar que o crescimento pós-traumático elimina completamente o sofrimento, as sequelas e o luto.",
        "Reconhecê-lo como mudança possível e espontânea que coexiste com a dor, nunca como cobrança normativa."
      ],
      correctIndex: 3,
      explanation: "Tedeschi e Calhoun enfatizam que o PTG (maior apreço pela vida, aprofundamento de vínculos, revisão de prioridades) não resulta do trauma em si, mas da luta cognitivo-emocional posterior, e coexiste com a dor da perda. Transformá-lo em obrigação ('você tem que ser grato pelo câncer') reproduz a tirania do pensamento positivo e invalida o sofrimento legítimo."
    },
    {
      id: "hos-problema-oncologia-e17",
      difficulty: "medio",
      question: "Nas intervenções baseadas em Mindfulness (como MBSR de Jon Kabat-Zinn) aplicadas à dor crônica hospitalar e ambulatorial, qual mecanismo psicológico central explica a melhora funcional do paciente?",
      options: [
        "Desacoplar a sensação física primária da dor da reatividade cognitivo-emocional secundária (luta e catastrofização).",
        "Induzir anestesia periférica permanente nos nervos espinais eliminando qualquer sinal sensorial doloroso.",
        "Treinar o paciente a suprimir rigidamente todos os pensamentos desagradáveis sempre que a dor surgir.",
        "Substituir integralmente a avaliação médica reumatológica ou oncológica em pacientes com dor refratária."
      ],
      correctIndex: 0,
      explanation: "Kabat-Zinn e estudos neuropsicológicos sobre mindfulness na dor mostram que observar sensações corporais com abertura e não julgamento reduz o 'sofrimento secundário' (tensão muscular defensiva, pavor, ruminação catastrófica), diminuindo a interferência da dor na vida cotidiana e modulando vias corticais descendentes."
    },
    {
      id: "hos-problema-oncologia-e18",
      difficulty: "medio",
      question: "A IASP diferencia três grandes mecanismos fisiopatológicos da dor: nociceptiva, neuropática e nociplástica. Por que o domínio conceitual dessa classificação pelo psicólogo hospitalar melhora a interlocução com a equipe e o cuidado ao paciente?",
      options: [
        "Porque permite ao psicólogo prescrever anticonvulsivantes e opioides fortes diretamente no prontuário.",
        "Porque ajuda a legitimar dores reais sem lesão tecidual visível (como nociplásticas) e combater o estigma de 'dor psicológica'.",
        "Porque demonstra que dores nociceptivas e neuropáticas nunca sofrem influência de estresse, medo ou depressão.",
        "Porque indica que apenas pacientes com dor nociplástica se beneficiam de técnicas psicológicas no hospital."
      ],
      correctIndex: 1,
      explanation: "Compreender que a dor pode decorrer de dano tecidual (nociceptiva), lesão do sistema somatossensorial (neuropática) ou alteração do processamento central da dor (nociplástica, ex.: fibromialgia) capacita o psicólogo a combater dicotomias ultrapassadas ('dor real vs. dor emocional') e integrar o cuidado biopsicossocial em todos os tipos de dor."
    },
    {
      id: "hos-problema-oncologia-e19",
      difficulty: "dificil",
      question: "Uma paciente de 26 anos com doença falciforme é internada pela quarta vez no ano em crise vaso-oclusiva com dor intensa (9/10). Por pedir morfina pelo nome e solicitar adiantamento das doses quando o efeito passa antes do horário, alguns membros da equipe comentam que ela é 'dependente química e manipuladora'. À luz da psicologia da dor e da bioética hospitalar, que fenômeno crítico precisa ser avaliado e problematizado?",
      options: [
        "Confirmação automática de transtorno por uso de opioides, exigindo substituição imediata da morfina por placebo.",
        "Evidência clínica de que crises falcêmicas causam desconforto leve amplificado por busca secundária de atenção.",
        "Possível 'pseudoadição' gerada por oligoanalgesia (subtratamento da dor) somada a estigma e viés racial/institucional.",
        "Recomendação de restringir visitas familiares até que a paciente aceite doses reduzidas sem reclamar."
      ],
      correctIndex: 2,
      explanation: "Em pacientes com doença falciforme — majoritariamente negros no Brasil —, a literatura documenta forte viés institucional e subtratamento da dor (oligoanalgesia). A chamada 'pseudoadição' (Weissman & Haddox) refere-se a comportamentos de busca insistente por analgesia que cessam quando a dor real é adequadamente controlada. O uso de placebo sem consentimento é antiético e iatrogênico."
    },
    {
      id: "hos-problema-oncologia-e20",
      difficulty: "dificil",
      question: "Uma mulher de 33 anos sem câncer ativo recebe resultado positivo para mutação patogênica no gene BRCA1 (alto risco hereditário de câncer de mama e ovário) durante acompanhamento em ambulatório hospitalar de oncogenética. Qual conjunto de repercussões psicológicas requer manejo especializado nessa etapa?",
      options: [
        "Apenas satisfação aliviada imediata, pois o teste genético positivo elimina completamente a incerteza.",
        "Indicação obrigatória de cirurgia profilática imediata sem necessidade de tempo para elaboração emocional.",
        "Irrelevância do contexto familiar, uma vez que mutações germinativas não envolvem repercussões intergeracionais.",
        "Ansiedade antecipatória, culpa genética frente aos filhos, dilemas sobre cirurgias redutoras de risco e imagem corporal."
      ],
      correctIndex: 3,
      explanation: "Na Psico-oncologia aplicada à oncogenética, testar positivo para BRCA1/2 transforma uma pessoa saudável em 'paciente em risco' ('previvor'), mobilizando angústia antecipatória, dilemas complexos entre vigilância intensiva e cirurgias profiláticas (mastectomia/salpingo-ooforectomia), luto pela imagem corporal/fertilidade e culpa quanto à transmissão hereditária aos filhos."
    },
    {
      id: "hos-problema-oncologia-e21",
      difficulty: "dificil",
      question: "Gerald Koocher e John O'Malley descreveram a 'Síndrome de Dâmocles' em sobreviventes de câncer (especialmente após longos tratamentos e remissão). O que caracteriza essa vivência e qual abordagem psicológica tem maior respaldo empírico para manejá-la?",
      options: [
        "Sensação crônica de ameaça iminente suspensa sobre a vida; manejada com TCC metacognitiva/ACT focada em tolerância à incerteza.",
        "Euforia maníaca persistente após a alta oncológica que leva o paciente a abandonar todos os exames de seguimento.",
        "Perda irreversível da memória autobiográfica referente ao período de internação hospitalar oncológica.",
        "Recusa deliberada de retomar a rotina visando manter permanentemente o benefício previdenciário de afastamento."
      ],
      correctIndex: 0,
      explanation: "Inspirada na espada suspensa por um fio sobre Dâmocles, a metáfora descreve o estado de alerta perpétuo vivido por sobreviventes diante da possibilidade de recaída ou efeitos tardios. Programas contemporâneos baseados em evidências (como ConquerFear — Butow et al., combinando Terapia Metacognitiva e ACT) ajudam a lidar com a incerteza e reinvestir em valores."
    },
    {
      id: "hos-problema-oncologia-e22",
      difficulty: "dificil",
      question: "Uma paciente de 29 anos internada em reumatologia por nefrite lúpica (Lúpus Eritematoso Sistêmico) inicia pulsoterapia com corticosteroides em altas doses e passa a apresentar insônia grave, irritabilidade intensa, choro lábil e angústia com o inchaço facial ('fácies em lua cheia'). Qual raciocínio clínico-diferencial hospitalar é indispensável ao psicólogo?",
      options: [
        "Atribuir os sintomas emocionais exclusivamente à vaidade com o rosto, descartando fatores orgânicos e medicamentosos.",
        "Considerar efeitos neuropsiquiátricos de corticoides e possível lúpus neuropsiquiátrico, além do luto da imagem corporal.",
        "Concluir que a paciente desenvolveu transtorno de personalidade borderline agudo durante a semana de internação.",
        "Recomendar à paciente que suspenda sozinha os corticosteroides para preservar sua estabilidade emocional e aparência."
      ],
      correctIndex: 1,
      explanation: "No hospital geral, o raciocínio biopsicossocial exige articular clínica médica e subjetividade: altas doses de corticosteroides frequentemente precipitam labilidade afetiva, insônia, hipomania ou psicose esteroide, e o próprio LES pode envolver o SNC (lúpus neuropsiquiátrico). O psicólogo sinaliza a observação à equipe médica/psiquiatria e acolhe o impacto real na imagem corporal."
    },
    {
      id: "hos-problema-oncologia-e23",
      difficulty: "dificil",
      question: "Em Psicocardiologia, um paciente de 57 anos portador de Cardiodesfibrilador Implantável (CDI) sobrevive a uma 'tempestade elétrica' (múltiplos choques internos em curto intervalo). Após a alta, recusa sair de casa, evita subir escadas e monitora o pulso obsessivamente por pavor de novos choques. Qual manejo psicológico é mais indicado?",
      options: [
        "Validar a evitação total de atividades físicas recomendando repouso absoluto no sofá por tempo indeterminado.",
        "Aconselhá-lo a desligar o aparelho temporariamente em casa sempre que sentir palpitações ansiosas.",
        "Psicoeducação sobre choques e batimentos normais, reestruturação de crenças catastróficas e exposição gradual segura.",
        "Desqualificar o medo explicando que o choque do CDI é indolor e não deve gerar qualquer apreensão."
      ],
      correctIndex: 2,
      explanation: "Choques múltiplos do CDI são eventos fisicamente dolorosos e psicologicamente traumáticos, altamente associados a TEPT, agorafobia e ansiedade cardíaca (Sears et al.). Intervenções cognitivo-comportamentais articuladas com a cardiologia — diferenciando taquicardia ansiosa de arritmia maligna, construindo plano claro para eventual choque e retomando atividades seguras gradualmente — restauram a qualidade de vida."
    },
    {
      id: "hos-problema-oncologia-e24",
      difficulty: "dificil",
      question: "Na reabilitação psicológica da dor crônica, observa-se frequentemente o ciclo 'boom-and-bust' (hiperatividade em dias de menor dor seguida de piora intensa e repouso prolongado). Como a estratégia de 'pacing contingente ao tempo' (time-contingent pacing) rompe esse padrão?",
      options: [
        "Orienta o paciente a realizar tarefas até o limite extremo da dor para aumentar progressivamente a tolerância física.",
        "Recomenda interromper todas as atividades domésticas e laborais até que a dor chegue permanentemente a zero.",
        "Prescreve analgésicos apenas quando a dor atinge intensidade 10/10 para evitar dependência psicológica.",
        "Estabelece cotas graduais de atividade e pausas baseadas em tempo/planejamento prévio, e não na oscilação momentânea da dor."
      ],
      correctIndex: 3,
      explanation: "No padrão boom-and-bust (operado sob contingência à dor), o paciente exagera nos 'dias bons', desencadeia crise álgica severa e fica prostrado por dias, reforçando incapacidade e desamparo. O time-contingent pacing (Fordyce; Turk) substitui esse ciclo por metas sustentáveis e pausas programadas antes da exaustão, devolvendo previsibilidade e funcionalidade."
    },
    {
      id: "hos-problema-oncologia-e25",
      difficulty: "dificil",
      question: "Estudos em Psico-oncologia e comunicação em saúde (inspirados em Susan Sontag e comprovados experimentalmente por David Hauser e Norbert Schwarz) analisam os efeitos das metáforas bélicas ('lutar como guerreiro', 'vencer a batalha contra o câncer'). Qual conclusão fundamenta a postura clínica do psicólogo?",
      options: [
        "Impor metáforas de guerra pode gerar culpa e sensação de fracasso moral na progressão; deve-se acompanhar a metáfora do paciente.",
        "Metáforas bélicas devem ser prescritas obrigatoriamente a todos os pacientes por elevarem a taxa de cura tumoral.",
        "O psicólogo deve corrigir e proibir o paciente sempre que este espontaneamente se referir a si mesmo como 'guerreiro'.",
        "A escolha de metáforas linguísticas sobre o adoecimento não exerce nenhum efeito sobre emoções ou fatalismo."
      ],
      correctIndex: 0,
      explanation: "Pesquisas de Hauser e Schwarz mostram que metáforas de batalha podem aumentar fatalismo e desamparo quando o tratamento não cura — sugerindo injustamente que quem piora 'não lutou o bastante'. Contudo, alguns pacientes se fortalecem usando-as espontaneamente; portanto, a postura ética é jamais impô-las e acolher/respeitar os significados construídos pelo próprio sujeito."
    },
    {
      id: "hos-problema-oncologia-e26",
      difficulty: "dificil",
      question: "Um paciente de 54 anos com câncer colorretal recidivado após três anos de remissão diz em atendimento na oncologia: 'Da primeira vez eu aguentei tudo achando que ia ficar livre; agora meu corpo me traiu de novo e não sei se tenho forças para recomeçar.' Qual foco clínico prioriza a singularidade desse momento?",
      options: [
        "Minimizar o cansaço lembrando-o de que ele já venceu uma vez e portanto vencerá exatamente igual agora.",
        "Validar o luto pela perda da remissão e o sentimento de traição corporal, explorando recursos atuais e metas reais.",
        "Confrontá-lo imediatamente para assinar recusa de quimioterapia já que expressou dúvida sobre suas forças.",
        "Restringir a conversa exclusivamente a técnicas de distração positiva para evitar contato com o medo da morte."
      ],
      correctIndex: 1,
      explanation: "A recidiva exige elaborar a perda da 'vida de volta' e a sensação de vulnerabilidade corporal ('traição do corpo'), que é qualitativamente distinta do choque inicial. Acolher a ambivalência e a exaustão legítimas — sem pressionar otimismo forçado nem precipitar renúncia — ajuda o paciente a reavaliar valores, rede de apoio e objetivos de cuidado junto à equipe."
    }
  ]);

  // =========================================================================
  // 7. PEDIATRIA, UTI NEONATAL & OBSTETRÍCIA (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("hos-problema-pediatria", [
    {
      id: "hos-problema-pediatria-e01",
      difficulty: "facil",
      question: "Na norma técnica brasileira do Ministério da Saúde (Portaria nº 1.683/2007), o Método Canguru para recém-nascidos pré-termo e de baixo peso organiza-se em três etapas sequenciais. O que caracteriza especificamente a SEGUNDA etapa?",
      options: [
        "Acompanhamento ambulatorial pós-alta na UBS até que o bebê atinja 2.500 g com segurança clínica.",
        "Estabilização na UCINCa (Unidade Canguru), onde a mãe permanece continuamente com o bebê em posição canguru.",
        "Internação exclusiva em UTI Neonatal crítica sob ventilação invasiva sem permissão de toque parental.",
        "Atendimento exclusivo durante o pré-natal de baixo risco antes mesmo do nascimento do recém-nascido."
      ],
      correctIndex: 1,
      explanation: "O Método Canguru possui três etapas integradas: 1ª (pré-natal de alto risco e UTIN/UCINCo com acolhimento familiar e início gradual do contato pele a pele), 2ª (Unidade de Cuidados Intermediários Canguru — UCINCa, com permanência contínua da mãe assumindo cuidados progressivos e posição canguru) e 3ª (seguimento ambulatorial pós-alta compartilhado com a Atenção Básica)."
    },
    {
      id: "hos-problema-pediatria-e02",
      difficulty: "facil",
      question: "No Brasil, o que assegura a Lei do Acompanhante no parto (Lei nº 11.108/2005, ampliada pela Lei nº 14.737/2023) nos serviços de saúde do SUS e da rede privada?",
      options: [
        "Permissão de acompanhante apenas quando o hospital dispõe de quartos individuais pagos à parte.",
        "Direito à presença de acompanhante restrito exclusivamente ao pai biológico durante cesarianas eletivas.",
        "Direito da mulher a um acompanhante de sua livre escolha durante trabalho de parto, parto e pós-parto imediato.",
        "Exigência de que o acompanhante seja profissional de saúde cadastrado no conselho regional local."
      ],
      correctIndex: 2,
      explanation: "A Lei nº 11.108/2005 garante à parturiente a presença de acompanhante de sua livre indicação durante todo o trabalho de parto, parto e pós-parto imediato (estendida pela Lei nº 14.737/2023 a consultas, exames e procedimentos). Evidências da OMS mostram que o suporte contínuo reduz ansiedade, dor percebida, intervenções desnecessárias e violência obstétrica."
    },
    {
      id: "hos-problema-pediatria-e03",
      difficulty: "facil",
      question: "Além do Brinquedo Terapêutico Dramático e do Instrucional, a literatura pediátrica (Green; Circéa Amalia Ribeiro) descreve uma terceira modalidade: o 'Brinquedo Terapêutico Capacitador de Funções Fisiológicas'. Qual atividade exemplifica essa modalidade?",
      options: [
        "Soprar bolas de sabão ou cata-ventos de forma lúdica para estimular expansão pulmonar na fisioterapia respiratória.",
        "Assistir passivamente a desenhos animados na televisão da enfermaria durante a visita médica matinal.",
        "Dramatizar com bonecos a angústia sentida após a internação inesperada do irmão mais velho.",
        "Acompanhar em maquete hospitalar o trajeto até o centro cirúrgico na véspera de uma amigdalectomia."
      ],
      correctIndex: 0,
      explanation: "O Brinquedo Terapêutico Capacitador de Funções Fisiológicas utiliza o lúdico para ajudar a criança a manter ou recuperar funções orgânicas necessárias à reabilitação — como exercícios respiratórios com bolas de sabão/apitos, mobilização motora ou incentivo à ingestão hídrica — ampliando cooperação e autonomia."
    },
    {
      id: "hos-problema-pediatria-e04",
      difficulty: "facil",
      question: "Na psicanálise winnicottiana aplicada à Psicologia Perinatal e à UTI Neonatal, como o conceito de 'preocupação materna primária' ajuda a compreender o impacto emocional do nascimento prematuro?",
      options: [
        "Refere-se ao planejamento financeiro racional dos pais para custear enxoval e escola durante a gestação.",
        "É um transtorno ansioso patológico grave que exige separação imediata da mãe logo após o parto.",
        "Descreve apenas o reflexo biológico de lactação, sem relação com sensibilidade ou adaptação psíquica.",
        "É um estado de sensibilidade aumentada ao bebê que fica abruptamente desafiado pela separação e incubadora."
      ],
      correctIndex: 3,
      explanation: "Donald Winnicott descreveu a preocupação materna primária como um estado transitório de profunda sensibilidade e identificação da mãe com as necessidades do recém-nascido. Na prematuridade e internação em UTIN, a interrupção precoce da gestação e a mediação de equipamentos dificultam esse encontro, exigindo acolhimento psicológico para sustentar a vinculação possível."
    },
    {
      id: "hos-problema-pediatria-e05",
      difficulty: "facil",
      question: "No cuidado humanizado em UTI Neonatal e no Método Canguru, como deve ser compreendido o papel do pai (ou da parceria da mãe) durante a internação do recém-nascido?",
      options: [
        "Como figura ativa de cuidado, contato pele a pele e suporte emocional à díade, com acesso livre e inclusão.",
        "Como visitante secundário cuja entrada deve ser limitada a dez minutos semanais para não sobrecarregar o setor.",
        "Como responsável estritamente por trâmites administrativos externos, dispensado de participar dos cuidados ao bebê.",
        "Como substituto clínico que só deve ser convidado à UTIN em caso de ausência ou impedimento total da mãe."
      ],
      correctIndex: 0,
      explanation: "As diretrizes do Método Canguru (MS) e da Psicologia Perinatal reconhecem o pai/parceria como sujeito de vínculo e cuidado desde os primeiros momentos — podendo realizar posição canguru, participar de informações clínicas e sustentar a rede afetiva familiar, reduzindo sobrecarga materna e favorecendo o desenvolvimento do bebê."
    },
    {
      id: "hos-problema-pediatria-e06",
      difficulty: "facil",
      question: "Do ponto de vista psicológico, qual é o principal benefício da existência de 'classes hospitalares' (acompanhamento pedagógico-educacional em enfermarias pediátricas, previsto na LDB e em normativas do MEC/CNE) para crianças em internações prolongadas?",
      options: [
        "Substituir o atendimento psicológico clínico por tarefas escolares rigorosas para distrair a dor física.",
        "Preservar o vínculo com a identidade saudável de estudante, a continuidade do desenvolvimento e a esperança pós-alta.",
        "Garantir exclusivamente aprovação automática no ano letivo sem impacto sobre autoestima ou sociabilidade.",
        "Impedir que a criança brinque na brinquedoteca hospitalar, mantendo disciplina rígida durante a internação."
      ],
      correctIndex: 1,
      explanation: "A classe hospitalar preserva a parte saudável e potente da criança internada: continuar aprendendo sinaliza que ela tem futuro, mantém laços simbólicos com a vida fora do hospital, reduz sentimento de exclusão e ameniza o impacto psicossocial de internações longas ou recorrentes."
    },
    {
      id: "hos-problema-pediatria-e07",
      difficulty: "facil",
      question: "Qual conjunto de fatores psicossociais apresenta forte associação empírica com maior risco de desenvolvimento de Depressão Pós-Parto (DPP) no período puerperal?",
      options: [
        "Presença de acompanhante escolhido no parto, rede de apoio ativa e ausência de intercorrências obstétricas.",
        "Exclusivamente a idade paterna avançada e o tipo de quarto ocupado na maternidade pública ou privada.",
        "Histórico prévio de depressão/ansiedade, baixa rede de apoio, conflito/violência conjugal e estresse obstétrico/UTIN.",
        "Apenas variações hormonais transitórias dos primeiros três dias, independentemente do contexto psicossocial."
      ],
      correctIndex: 2,
      explanation: "Revisões sistemáticas (O'Hara & McCabe) apontam que, embora alterações neuroendócrinas participem da vulnerabilidade puerperal, os preditores mais robustos de DPP são história prévia de depressão ou ansiedade (inclusive na gestação), suporte social insuficiente, conflitos conjugais/violência, eventos estressores recentes e internação do bebê em UTIN."
    },
    {
      id: "hos-problema-pediatria-e08",
      difficulty: "facil",
      question: "Em uma enfermaria pediátrica, qual diferença distingue o 'brincar recreativo' (livre na brinquedoteca) do 'Brinquedo Terapêutico' conduzido no cuidado psicológico ou interdisciplinar?",
      options: [
        "O brincar recreativo é proibido em hospitais brasileiros, sendo permitido apenas o brinquedo terapêutico.",
        "O brinquedo terapêutico exige uso exclusivo de jogos eletrônicos, enquanto o recreativo usa bonecos.",
        "Não existe diferença técnica; ambos referem-se apenas a distribuir brinquedos para silenciar o choro infantil.",
        "O brinquedo terapêutico é estruturado com finalidade clínica específica de elaboração, preparo ou reabilitação."
      ],
      correctIndex: 3,
      explanation: "Enquanto o brincar recreativo/normativo é espontâneo e busca lazer e expressão livre saudável da infância (valorizado pela Lei 11.104/2005), o Brinquedo Terapêutico possui intenção clínica direcionada — alívio de tensões traumáticas, preparo para procedimentos invasivos ou capacitação fisiológica — com escuta especializada."
    },
    {
      id: "hos-problema-pediatria-e09",
      difficulty: "facil",
      question: "Nos cuidados neuroprotetores da UTI Neonatal (baseados no programa NIDCAP e no Método Canguru), por que medidas como redução de ruídos, controle de luminosidade, agrupamento de manipulações e contenção suave em 'ninho' são priorizadas?",
      options: [
        "Porque o sistema nervoso imaturo do prematuro sofre estresse fisiológico e comportamental frente à hiperestimulação.",
        "Apenas para economizar energia elétrica da unidade hospitalar durante o turno noturno de enfermagem.",
        "Porque recém-nascidos prematuros são totalmente insensíveis à dor, respondendo somente à temperatura ambiente.",
        "Para impedir que os pais ouçam os monitores e assim evitar perguntas sobre a evolução do recém-nascido."
      ],
      correctIndex: 0,
      explanation: "O cérebro do recém-nascido pré-termo está em rápido desenvolvimento fora do útero; luz intensa, barulho constante e manipulações fragmentadas desencadeiam estresse autonômico, queda de saturação, gasto calórico excessivo e prejuízo ao neurodesenvolvimento. O cuidado neuroprotetor favorece autorregulação, sono reparador e vínculo."
    },
    {
      id: "hos-problema-pediatria-e10",
      difficulty: "medio",
      question: "Na primeira etapa do Método Canguru (dentro da UTI Neonatal), enquanto o prematuro extremo ainda está instável sob ventilação mecânica, qual é uma intervenção prioritária do psicólogo perinatal junto à mãe e à família?",
      options: [
        "Aguardar passivamente a alta da UTI para iniciar qualquer contato psicológico, evitando sobrecarga inicial.",
        "Acolher o choque frente à incubadora, mediar o primeiro encontro e ajudar os pais a reconhecerem o bebê real.",
        "Exigir que a mãe retire imediatamente o bebê da incubadora mesmo sem estabilidade clínica para acelerar o apego.",
        "Orientar os pais a não darem nome ao recém-nascido até que ele ultrapasse dois quilos de peso corporal."
      ],
      correctIndex: 1,
      explanation: "Na 1ª etapa do Método Canguru, o psicólogo ajuda a atravessar a estranheza e o medo frente a um bebê frágil cercado por fios e alarmes: acolhe o luto do parto/bebê imaginário, traduz sinais sutis de competência e resposta do bebê real, incentiva a voz e o toque suave quando seguros e apoia a construção do lugar parental."
    },
    {
      id: "hos-problema-pediatria-e11",
      difficulty: "medio",
      question: "Na Psicologia Perinatal e Obstétrica, é frequente que gestantes de alto risco ou puérperas expressem sentimentos ambivalentes em relação à maternidade (mistura de amor, medo, tristeza e desejo momentâneo de 'voltar à vida anterior'). Como o psicólogo deve compreender e acolher essa ambivalência?",
      options: [
        "Como evidência inequívoca de transtorno psicótico puerperal com risco iminente de infanticídio.",
        "Como falha moral grave decorrente da ausência do chamado 'instinto materno' inato e universal.",
        "Como experiência humana natural de transição identitária, cujo acolhimento sem culpa previne depressão e isolamento.",
        "Como tema que deve ser silenciado durante a internação para não comprometer o estímulo à amamentação."
      ],
      correctIndex: 2,
      explanation: "Desconstruindo o mito romântico da maternidade sem conflitos, a Psicologia Perinatal (Badinter; Maldonado; Iaconelli) reconhece a ambivalência como parte constitutiva da parentalidade, intensificada em gestações de alto risco ou puerpérios difíceis. Dar espaço seguro para verbalizá-la alivia a culpa esmagadora e protege o vínculo com o bebê."
    },
    {
      id: "hos-problema-pediatria-e12",
      difficulty: "medio",
      question: "Em obstetrícia, o Transtorno de Estresse Pós-Traumático Pós-Parto (TEPT perinatal) vem recebendo atenção crescente na literatura internacional. Qual fator tem se mostrado um dos maiores desencadeadores subjetivos desse quadro?",
      options: [
        "A realização de parto normal planejado com presença de acompanhante e respeito às decisões da parturiente.",
        "A participação prévia da gestante em grupos educativos de preparação emocional para o parto e puerpério.",
        "A amamentação iniciada ainda na primeira hora de vida (hora dourada) em alojamento conjunto humanizado.",
        "Vivência de impotência, ameaça à vida de si ou do bebê e desamparo/desrespeito pela equipe durante o parto."
      ],
      correctIndex: 3,
      explanation: "Pesquisas de Susan Ayers e colaboradores demonstram que o TEPT pós-parto depende não só de complicações obstétricas objetivas (hemorragia, cesárea emergencial), mas sobretudo da experiência subjetiva de terror, perda total de controle e falta de apoio/escuta ou violência obstétrica pela equipe, podendo gerar flashbacks, evitação de futuras gestações e dificuldades vinculares."
    },
    {
      id: "hos-problema-pediatria-e13",
      difficulty: "medio",
      question: "Segundo estudos sobre o desenvolvimento do conceito de morte na infância (Speece & Brent; Maria Júlia Kovács; Maria Helena Pereira Franco), quais componentes cognitivos consolidam-se gradualmente (em geral mais integrados na fase escolar) e orientam como conversar com a criança hospitalizada?",
      options: [
        "Irreversibilidade, universalidade, não funcionalidade corporal e causalidade biológica.",
        "Apenas a noção mágica de que a morte é um sono reversível causado por desobediência aos pais.",
        "Compreensão completa de todos os quatro componentes já a partir dos doze meses de idade.",
        "Incapacidade total de crianças menores de doze anos perceberem gravidade ou vivenciarem luto."
      ],
      correctIndex: 0,
      explanation: "Speece & Brent e Kovács descrevem a aquisição progressiva da irreversibilidade (não volta), não funcionalidade (o corpo para de sentir/funcionar), universalidade (todos morrem) e causalidade (causas biológicas, não culpa mágica). Conhecer essa trajetória evita explicações confusas ('foi dormir' gera medo de dormir) e guia comunicação honesta à idade."
    },
    {
      id: "hos-problema-pediatria-e14",
      difficulty: "medio",
      question: "Na maternidade, uma puérpera vivendo com HIV (em que o aleitamento materno é contraindicado no Brasil pelo risco de transmissão vertical) chora intensamente ao ver cartazes exaltando 'amamentar é o maior ato de amor' e sente-se 'menos mãe'. Qual manejo psicológico e institucional é mais sensível?",
      options: [
        "Repetir os benefícios biológicos do leite materno para que ela reconheça a importância da campanha hospitalar.",
        "Acolher o luto pela impossibilidade de amamentar, validar sua competência materna e fortalecer outras vias de vínculo.",
        "Orientá-la a amamentar escondida pelo menos nos primeiros dias para garantir o apego seguro do recém-nascido.",
        "Minimizar o choro afirmando que a fórmula infantil é mais prática e não há motivo racional para tristeza."
      ],
      correctIndex: 1,
      explanation: "Embora o aleitamento materno seja uma política fundamental de saúde pública, discursos absolutos podem gerar culpa devastadora em mulheres com contraindicação clínica (como HIV ou certos quimioterápicos) ou dificuldades graves. Acolher esse luto, garantir sigilo quanto ao diagnóstico e ressaltar que o vínculo se constrói pelo olhar, colo, voz e cuidado protetor é essencial."
    },
    {
      id: "hos-problema-pediatria-e15",
      difficulty: "medio",
      question: "Nos protocolos contemporâneos de acolhimento ao luto perinatal e neonatal em maternidades, por que se oferece à família — sempre de forma respeitosa e não impositiva — a possibilidade de criar 'memórias tangíveis' (carimbo do pezinho, foto, pulseira de identificação, segurar o bebê no colo)?",
      options: [
        "Porque o registro fotográfico é exigência legal compulsória para emissão da declaração de óbito fetal.",
        "Para obrigar todos os casais a enfrentarem o luto exatamente da mesma forma padronizada pela equipe.",
        "Porque o bebê teve existência real e esses objetos validam a parentalidade e auxiliam na elaboração concreta do luto.",
        "Porque evidências demonstram que evitar qualquer contato com o bebê natimorto sempre previne depressão materna."
      ],
      correctIndex: 2,
      explanation: "No luto perinatal, a escassez de memórias concretas amplifica a sensação de irrealidade e o 'luto não reconhecido' (Doka). Oferecer — sem jamais forçar — tempo com o bebê, escolha do nome e caixa de memórias (carimbo plantar, pulseirinha, mecha, fotografia guardada caso não queiram ver na hora) legitima a existência do filho e favorece a elaboração do luto."
    },
    {
      id: "hos-problema-pediatria-e16",
      difficulty: "medio",
      question: "Ao planejar a intervenção psicológica em enfermaria pediátrica conforme a etapa do desenvolvimento, qual preocupação tende a predominar caracteristicamente em crianças em IDADE ESCOLAR (cerca de 7 a 11 anos) hospitalizadas?",
      options: [
        "Exclusivamente medo de separação física da mãe por desconhecer a permanência de objeto.",
        "Apenas preocupações abstratas sobre escolha profissional e autonomia financeira pós-alta.",
        "Indiferença total às explicações sobre procedimentos médicos por ainda não compreenderem causa e efeito.",
        "Medo de perda de controle corporal, dor/lesão física, afastamento da escola/amigos e preocupação com desempenho."
      ],
      correctIndex: 3,
      explanation: "Na idade escolar (pensamento operatório concreto), a criança já compreende relações lógicas de causa e consequência, valoriza autonomia, escola e pares; assim, a hospitalização mobiliza fortemente temores de perda de controle, integridade corporal, ficar 'atrasada' na escola e perder o lugar no grupo — respondendo muito bem a explicações concretas e participação ativa."
    },
    {
      id: "hos-problema-pediatria-e17",
      difficulty: "medio",
      question: "Em uma enfermaria pediátrica, um menino de 4 anos internado por fraturas incompatíveis com a história relatada pelos responsáveis apresenta retraimento extremo e lesões em diferentes estágios de cicatrização. Qual conjunto de ações corresponde ao dever ético e legal do psicólogo hospitalar (ECA e CFP)?",
      options: [
        "Acolher a criança sem interrogatório revitimizador, discutir em equipe e assegurar notificação ao Conselho Tutelar.",
        "Manter sigilo absoluto sobre a suspeita para preservar o vínculo terapêutico futuro com os pais responsáveis.",
        "Confrontar agressivamente os pais no corredor exigindo confissão imediata diante dos outros acompanhantes.",
        "Aguardar confirmação judicial definitiva de culpa antes de comunicar a suspeita aos órgãos de proteção."
      ],
      correctIndex: 0,
      explanation: "O Estatuto da Criança e do Adolescente (Art. 13 e Art. 245) torna obrigatória a comunicação ao Conselho Tutelar de casos de SUSPEITA ou confirmação de maus-tratos (não exige prova judicial prévia), além da notificação epidemiológica no SINAN. O psicólogo protege a criança com escuta cuidadosa, evitando inquisição policialesca, e atua de forma articulada com serviço social e pediatria."
    },
    {
      id: "hos-problema-pediatria-e18",
      difficulty: "medio",
      question: "Após 50 dias na UTI Neonatal, um prematuro ganha peso e recebe indicação de transferência para a Enfermaria Canguru (2ª etapa) e posteriormente alta para casa (3ª etapa). Contrariando a expectativa da equipe, a mãe passa a chorar e dizer que 'não vai conseguir cuidar dele sem os aparelhos'. Como o psicólogo deve manejar essa transição?",
      options: [
        "Interpretar a fala como desinteresse materno e solicitar adiamento indefinido da alta por incapacidade parental.",
        "Normalizar a ansiedade de transição, fortalecer a autoeficácia gradual nos cuidados diários e articular rede pós-alta.",
        "Minimizar o medo afirmando que a partir daquele momento não existe mais nenhum risco para o bebê.",
        "Transferir todos os cuidados práticos exclusivamente para a avó materna para poupar a mãe do estresse."
      ],
      correctIndex: 1,
      explanation: "Após semanas confiando nos monitores e na enfermagem intensiva, é muito comum que os pais vivenciem intensa insegurança ('síndrome da alta da UTIN') ao assumir cuidados integrais. A 2ª etapa do Método Canguru existe justamente para essa transição gradual assistida; o psicólogo valida o medo, valoriza cada competência já adquirida e assegura articulação com a 3ª etapa ambulatorial."
    },
    {
      id: "hos-problema-pediatria-e19",
      difficulty: "dificil",
      question: "Na UTI Neonatal, um prematuro de 27 semanas com internação longa tem uma mãe adolescente de 17 anos, em situação de vulnerabilidade socioeconômica. Alguns profissionais comentam que 'ela fica muito no celular, quase não pergunta dos exames e parece imatura demais para ser mãe'. Qual atuação institucional e clínica do psicólogo é mais consistente?",
      options: [
        "Confirmar a avaliação da equipe e recomendar encaminhamento imediato da criança para acolhimento institucional.",
        "Repreender a adolescente exigindo que desligue o celular e permaneça 12 horas diárias em pé ao lado da incubadora.",
        "Acolher a jovem sem julgamento, investigar medos/barreiras (transporte, vergonha, incompreensão) e mediar com a equipe.",
        "Evitar conversar com a mãe adolescente e direcionar todas as decisões exclusivamente à avó do recém-nascido."
      ],
      correctIndex: 2,
      explanation: "Na UTI Neonatal, o retraimento ou uso do celular por mães adolescentes frequentemente encobre intimidação diante do ambiente tecnológico, medo de machucar o bebê, vergonha de parecer ignorante ou sobrecarga socioeconômica. O psicólogo oferece escuta empática e fortalecedora à jovem mãe, combate estigmas moralizantes na equipe e articula serviço social para garantir acesso e vinculação."
    },
    {
      id: "hos-problema-pediatria-e20",
      difficulty: "dificil",
      question: "Uma gestante de 30 semanas acompanhada em Medicina Fetal recebe diagnóstico confirmado de síndrome genética grave incompatível com sobrevida prolongada após o nascimento (como Trissomia do 18 severa) e decide manter a gestação com foco em dignidade e conforto. Como o psicólogo contribui nos Cuidados Paliativos Perinatais?",
      options: [
        "Desencorajar qualquer vínculo afetivo com o feto até o parto para tentar prevenir dor emocional posterior.",
        "Aguardar o nascimento e eventual óbito para iniciar o acompanhamento psicológico somente no puerpério tardio.",
        "Substituir a decisão do casal impondo protocolos invasivos de reanimação máxima na sala de parto.",
        "Construir junto à equipe e família um 'plano de parto paliativo' contemplando desejos, colo, rituais e suporte ao luto."
      ],
      correctIndex: 3,
      explanation: "Os Cuidados Paliativos Perinatais iniciam-se ainda na gestação diante de condições fetais limitantes da vida. O psicólogo acompanha o luto antecipatório do casal e auxilia na construção interdisciplinar de um plano de parto paliativo (quem estará presente, desejo de contato pele a pele imediato, conforto sem manobras fúteis, rituais espirituais, fotografias e despedida digna)."
    },
    {
      id: "hos-problema-pediatria-e21",
      difficulty: "dificil",
      question: "Um menino de 10 anos com Fibrose Cística é reinternado pela terceira vez no ano por exacerbação pulmonar associada à recusa domiciliar de fisioterapia respiratória e nebulizações. Os pais estão exaustos e alternam entre superproteção ansiosa e brigas punitivas. Qual intervenção sistêmico-pediátrica promove maior adesão?",
      options: [
        "Escutar a criança sobre o impacto na rotina/pares, reduzir embates punitivos e pactuar corresponsabilidade gradual com os pais.",
        "Mostrar à criança imagens assustadoras de complicações fatais para convencê-la pelo medo a obedecer imediatamente.",
        "Retirar completamente os pais da supervisão do tratamento, atribuindo 100% da responsabilidade ao menino de 10 anos.",
        "Orientar que os pais suspendam atividades escolares e brincadeiras até que a adesão atinja cem por cento."
      ],
      correctIndex: 0,
      explanation: "Em doenças crônicas pediátricas, a baixa adesão frequentemente reflete desgaste familiar, desejo infantil de 'ser normal' como os amigos e ciclos coercitivos entre pais e filhos. A Psicologia Pediátrica trabalha com ambos: valida a exaustão parental, substitui punição por negociação e reforço positivo, e constrói autonomia supervisionada compatível com a idade da criança."
    },
    {
      id: "hos-problema-pediatria-e22",
      difficulty: "dificil",
      question: "Uma mãe de gêmeos nascidos prematuramente com 28 semanas perde um dos bebês na primeira semana de UTI Neonatal, enquanto o irmão gêmeo permanece internado em estado grave, porém estável. Na visita, familiares e profissionais tentam consolá-la dizendo: 'Seja forte, pelo menos você ainda tem o outro para cuidar!' Qual leitura clínica e manejo psicológico são adequados?",
      options: [
        "Reforçar a frase dos familiares para direcionar toda a energia emocional apenas ao bebê sobrevivente.",
        "Reconhecer o luto e a alegria simultâneos, legitimar o filho falecido sem substituí-lo e acolher o medo pelo sobrevivente.",
        "Sugerir que a mãe evite visitar o bebê sobrevivente por alguns dias até concluir totalmente o luto pelo gêmeo.",
        "Recomendar que nunca mais se mencione o gêmeo falecido diante da família para proteger o desenvolvimento do irmão."
      ],
      correctIndex: 1,
      explanation: "A perda de um gêmeo com sobrevivência do outro impõe um paradoxo emocional doloroso: celebrar a vida de um filho enquanto enluta o outro, somado ao pavor de perder também o sobrevivente. Frases como 'pelo menos ficou um' invalidam a singularidade insubstituível do bebê falecido; o psicólogo valida ambos os sentimentos, nomeia cada bebê individualmente e apoia o vínculo sem culpa."
    },
    {
      id: "hos-problema-pediatria-e23",
      difficulty: "dificil",
      question: "Estudos epidemiológicos contemporâneos (Paulson & Bazemore; Cameron et al.) apontam que cerca de 8% a 10% dos pais (homens/parceiros) apresentam sintomas clinicamente significativos de depressão no período pré e pós-natal — taxa ainda maior quando o bebê fica em UTIN ou quando a mãe desenvolve DPP. Por que esse quadro frequentemente passa despercebido no hospital?",
      options: [
        "Porque homens são biologicamente imunes a estressores perinatais e mudanças de papel parental.",
        "Porque a depressão paterna nunca repercute sobre a saúde mental materna ou o desenvolvimento infantil.",
        "Porque rotinas obstétricas e neonatais raramente rastreiam o pai e sintomas podem expressar-se via irritabilidade ou afastamento.",
        "Porque o Código de Ética proíbe o psicólogo hospitalar de escutar o pai durante a internação da puérpera."
      ],
      correctIndex: 2,
      explanation: "A depressão perinatal paterna frequentemente manifesta-se de modo atípico (irritabilidade, excesso de trabalho, afastamento emocional, queixas somáticas ou uso de álcool) e fica invisibilizada por normas de gênero que cobram do pai 'ser o pilar forte'. Incluir e acolher o pai/parceria na maternidade e UTIN protege toda a tríade familiar e o desenvolvimento da criança."
    },
    {
      id: "hos-problema-pediatria-e24",
      difficulty: "dificil",
      question: "Em Medicina Fetal, gestantes que recebem um achado ultrassonográfico incerto ou submetem-se a cirurgia fetal intrauterina frequentemente desenvolvem o fenômeno descrito na literatura perinatal como 'gravidez em suspenso' (tentative pregnancy, Barbara Katz Rothman). O que caracteriza essa vivência?",
      options: [
        "Negação absoluta da gestação que impede a mulher de comparecer às consultas médicas especializadas.",
        "Apego eufórico imediato que elimina qualquer ansiedade diante de resultados genéticos inconclusivos.",
        "Interrupção biológica espontânea do crescimento fetal induzida diretamente pela ansiedade materna.",
        "Freio defensivo no investimento afetivo e nos preparativos do bebê até obter maior segurança prognóstica."
      ],
      correctIndex: 3,
      explanation: "Rothman cunhou 'tentative pregnancy' (gravidez em suspenso) para descrever o mecanismo protetor pelo qual gestantes diante de diagnósticos fetais incertos adiam escolhas de nome, enxoval ou vínculo aberto por medo de sofrer uma perda devastadora. Acolher essa defesa sem rotulá-la como 'frieza materna' permite sustentar a espera e reconstruir confiança gradualmente."
    },
    {
      id: "hos-problema-pediatria-e25",
      difficulty: "dificil",
      question: "Uma puérpera de 24 anos procura reservadamente o psicólogo da maternidade e afirma desejar realizar a 'entrega voluntária do recém-nascido para adoção', prevista legalmente no Brasil (Art. 19-A do ECA, Lei nº 13.509/2017). Qual conduta cumpre integralmente a lei e a ética profissional?",
      options: [
        "Garantir escuta sigilosa sem julgamento moral ou coerção, respeitar seu direito e acionar a Justiça da Infância e Juventude.",
        "Convencê-la emocionalmente a ficar com o bebê mostrando-o repetidamente até que mude de ideia.",
        "Comunicar imediatamente a família extensa e o suposto pai mesmo contra a vontade expressa da mulher.",
        "Registrar boletim de ocorrência policial por crime de abandono de incapaz ainda dentro da maternidade."
      ],
      correctIndex: 0,
      explanation: "A entrega voluntária para adoção NÃO é crime; é um direito garantido pelo Art. 19-A do ECA com sigilo assegurado (inclusive frente à família extensa, se assim desejar a mulher). A equipe hospitalar e o psicólogo devem oferecer acolhimento humanizado, livre de constrangimento ou persuasão, garantir assistência integral e encaminhar formalmente o caso à Vara da Infância e Juventude."
    },
    {
      id: "hos-problema-pediatria-e26",
      difficulty: "dificil",
      question: "Ensaios clínicos clássicos em anestesiologia e psicologia pediátrica (como o programa ADVANCE de Zeev Kain et al.) demonstraram uma estreita relação entre ansiedade pré-operatória dos pais e desfechos pós-operatórios da criança. Qual implicação prática orienta o preparo psicológico cirúrgico infantil?",
      options: [
        "Preparar apenas a criança isoladamente e proibir qualquer orientação prévia aos pais para evitar interferências.",
        "Preparar a díade criança-pais (informação adequada, brinquedo instrucional e manejo da ansiedade parental), reduzindo dor e delirium pós-anestésico.",
        "Evitar informar a criança sobre a cirurgia até o momento de entrar no centro cirúrgico para não antecipar medo.",
        "Substituir o preparo lúdico exclusivamente por sedação pré-anestésica pesada em todas as cirurgias eletivas."
      ],
      correctIndex: 1,
      explanation: "Zeev Kain e colaboradores demonstraram que a ansiedade elevada dos pais contagia diretamente a criança na indução anestésica e se associa a maior dor pós-operatória, delirium de emergência e distúrbios comportamentais (pesadelos, enurese, medo de separação) semanas após a alta. Preparar simultaneamente a criança e os cuidadores com estratégias concretas de enfrentamento melhora todos esses desfechos."
    }
  ]);

  // =========================================================================
  // 8. SAÚDE DA EQUIPE, TRANSPLANTES & BARIÁTRICA (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("hos-problema-equipe", [
    {
      id: "hos-problema-equipe-e01",
      difficulty: "facil",
      question: "Os 'Grupos Balint', amplamente adotados para reflexão clínica e prevenção de desgaste em equipes hospitalares, foram criados na década de 1950 na Clínica Tavistock (Londres) por:",
      options: [
        "Michael e Enid Balint, focando a análise da relação profissional-paciente e o 'profissional como remédio'.",
        "Christina Maslach e Susan Jackson, focando o treinamento administrativo de metas de produtividade hospitalar.",
        "Charles Figley e Beth Stamm, focando a aplicação individual de escalas psicométricas em pronto-socorro.",
        "Aaron Beck e Albert Ellis, focando a reestruturação cognitiva exclusiva de gestores financeiros de hospitais."
      ],
      correctIndex: 0,
      explanation: "O psicanalista húngaro-britânico Michael Balint, ao lado de Enid Balint, desenvolveu seminários grupais com médicos clínicos ('O Médico, seu Paciente e a Doença', 1957) para explorar os afetos mobilizados na relação clínica, evidenciando que o próprio vínculo profissional exerce efeito terapêutico (ou iatrogênico) decisivo."
    },
    {
      id: "hos-problema-equipe-e02",
      difficulty: "facil",
      question: "No modelo tridimensional de Burnout de Christina Maslach, o que caracteriza especificamente a dimensão da 'Despersonalização' (ou cinismo/distanciamento afetivo) em trabalhadores hospitalares?",
      options: [
        "Perda momentânea da memória biográfica causada por privação de sono após plantão cirúrgico noturno.",
        "Atitude defensiva de frieza, ironia ou indiferença afetiva tratando pacientes como objetos ou números.",
        "Engajamento empático profundo com satisfação pessoal elevada diante do alívio do sofrimento alheio.",
        "Sintoma neurológico transitório ligado à queda glicêmica durante procedimentos prolongados em UTI."
      ],
      correctIndex: 1,
      explanation: "Na Síndrome de Burnout (Maslach & Jackson), a despersonalização (cinismo) surge frequentemente como defesa contra a exaustão emocional crônica: o profissional passa a se distanciar afetivamente, rotular ou tratar usuários e colegas de modo impessoal e endurecido, prejudicando a humanização e a segurança assistencial."
    },
    {
      id: "hos-problema-equipe-e03",
      difficulty: "facil",
      question: "No Brasil, qual é a razão ética e institucional pela qual a Resolução CFM nº 2.173/2017 determina que os médicos responsáveis pela constatação da Morte Encefálica NÃO podem pertencer à equipe de remoção ou transplante de órgãos?",
      options: [
        "Apenas para dividir igualmente a carga horária noturna entre os plantonistas das diferentes especialidades.",
        "Porque cirurgiões de transplante não possuem formação médica básica em neurologia ou terapia intensiva.",
        "Para eliminar conflitos de interesse e garantir transparência, rigor técnico e confiança da família e sociedade.",
        "Porque a constatação de morte encefálica é dispensada quando a família manifesta intenção prévia de doar."
      ],
      correctIndex: 2,
      explanation: "A separação rigorosa entre a equipe que realiza os dois exames clínicos, o teste de apneia e o exame complementar da Morte Encefálica e a equipe transplantadora (Res. CFM 2.173/2017; Lei 9.434/1997) assegura isenção bioética absoluta e protege a credibilidade pública do Sistema Nacional de Transplantes."
    },
    {
      id: "hos-problema-equipe-e04",
      difficulty: "facil",
      question: "Em relação ao acompanhamento psicológico de pacientes submetidos à cirurgia bariátrica, qual afirmação reflete as diretrizes clínicas contemporâneas da área?",
      options: [
        "O papel do psicólogo encerra-se definitivamente assim que o laudo pré-operatório favorável é entregue.",
        "O atendimento pós-operatório só é indicado se o paciente desenvolver complicação cirúrgica infecciosa.",
        "A cirurgia bariátrica elimina automaticamente transtornos ansiosos, depressivos e comer emocional prévio.",
        "O seguimento pós-operatório é crucial para adaptação à nova imagem corporal, regulação emocional e prevenção de reganho."
      ],
      correctIndex: 3,
      explanation: "A cirurgia bariátrica modifica a anatomia gastrointestinal, mas não resolve sozinha padrões de comer emocional, conflitos relacionais ou distorções de imagem corporal. O seguimento psicológico longitudinal no pós-operatório (especialmente após o primeiro ano) é determinante para adesão nutricional, saúde mental e sustentabilidade dos resultados."
    },
    {
      id: "hos-problema-equipe-e05",
      difficulty: "facil",
      question: "Na literatura sobre saúde mental de profissionais de emergência e UTI, qual conjunto sintomático caracteriza o 'Estresse Traumático Secundário' (Charles Figley), componente agudo da fadiga por compaixão?",
      options: [
        "Pensamentos intrusivos sobre casos atendidos, evitação, pesadelos e hipervigilância semelhantes ao TEPT.",
        "Apenas insatisfação salarial isolada sem qualquer repercussão emocional, cognitiva ou sobre o sono.",
        "Aumento contínuo da energia física e entusiasmo profissional após exposição repetida a mortes traumáticas.",
        "Déficit exclusivo de conhecimento técnico farmacológico observado apenas em profissionais recém-formados."
      ],
      correctIndex: 0,
      explanation: "Figley descreve o Estresse Traumático Secundário como o custo emocional de cuidar de pessoas traumatizadas: o profissional pode desenvolver sintomas análogos ao TEPT — memórias intrusivas de cenas hospitalares, esquiva afetiva, irritabilidade, insônia e sobressalto — exigindo reconhecimento precoce e cuidado institucional."
    },
    {
      id: "hos-problema-equipe-e06",
      difficulty: "facil",
      question: "No Sistema Nacional de Transplantes (SNT) no Brasil, qual é o papel das CIHDOTTs (Comissões Intra-Hospitalares de Doação de Órgãos e Tecidos para Transplante) em hospitais gerais?",
      options: [
        "Comercializar órgãos excedentes entre hospitais privados e operadoras internacionais de planos de saúde.",
        "Organizar rotinas de identificação de potenciais doadores, protocolo de ME e acolhimento ético às famílias.",
        "Pressionar familiares indecisos a assinarem autorização de doação antes da conclusão dos exames de ME.",
        "Substituir integralmente a fila única nacional permitindo priorização de pacientes da própria instituição."
      ],
      correctIndex: 1,
      explanation: "As CIHDOTTs atuam dentro dos hospitais em articulação com as OPOs e Centrais Estaduais de Transplantes para garantir identificação qualificada de morte encefálica, rigor ético-legal no processo e acolhimento humanizado às famílias enlutadas — onde a participação do psicólogo qualifica enormemente a escuta e a entrevista familiar."
    },
    {
      id: "hos-problema-equipe-e07",
      difficulty: "facil",
      question: "No acompanhamento pós-operatório de cirurgia bariátrica, o que a literatura denomina período de 'lua de mel' (geralmente os primeiros 6 a 12 meses)?",
      options: [
        "Fase de proibição médica absoluta de retornar às atividades laborais ou ao convívio conjugal cotidiano.",
        "Estágio tardio após cinco anos em que o paciente já não precisa mais de suplementação vitamínica alguma.",
        "Fase inicial de perda rápida de peso, euforia e reforço social, que pode mascarar desafios emocionais futuros.",
        "Complicação cirúrgica imediata caracterizada por intolerância total à ingestão hídrica nos primeiros dias."
      ],
      correctIndex: 2,
      explanation: "Nos primeiros meses pós-bariátrica, a restrição mecânica/metabólica produz emagrecimento rápido acompanhado de muitos elogios e euforia ('lua de mel'), levando vários pacientes a abandonar o acompanhamento psicológico e nutricional. Quando o peso estabiliza (18–24 meses), antigas estratégias de regulação emocional pela comida podem ressurgir."
    },
    {
      id: "hos-problema-equipe-e08",
      difficulty: "facil",
      question: "Na legislação brasileira sobre transplante de órgãos entre pessoas VIVAS (Lei nº 9.434/1997 e Decreto nº 9.175/2017), qual salvaguarda legal busca prevenir coerção ou comércio de órgãos quando o candidato a doador NÃO é cônjuge nem parente consanguíneo até o quarto grau?",
      options: [
        "Basta uma declaração informal assinada por duas testemunhas no balcão da enfermaria do hospital.",
        "A doação entre não parentes é permitida livremente mediante pagamento simbólico acordado em cartório.",
        "A decisão cabe exclusivamente ao cirurgião chefe sem necessidade de parecer psicológico ou judicial.",
        "Exige-se autorização judicial prévia (além de avaliação clínica e psicossocial rigorosa), salvo medula óssea."
      ],
      correctIndex: 3,
      explanation: "Para coibir tráfico, venda ou coerção, a legislação brasileira permite doação em vida livremente (sempre altruísta e avaliada clinicamente) entre cônjuges e parentes até 4º grau; para doadores não aparentados (ex.: amigos), exige-se autorização judicial prévia — exceto para medula óssea — associada à avaliação psicológica da voluntariedade."
    },
    {
      id: "hos-problema-equipe-e09",
      difficulty: "facil",
      question: "Na avaliação psicológica pré-operatória para cirurgia bariátrica, quando o psicólogo identifica um quadro psiquiátrico agudo descompensado (como episódio psicótico ativo, ideação suicida recente ou dependência grave de álcool sem tratamento), qual deve ser o sentido clínico do parecer?",
      options: [
        "Indicar adiamento temporário para tratamento e estabilização prévia, protegendo a segurança do paciente.",
        "Emitir proibição vitalícia definitiva sem oferecer encaminhamento para a rede de saúde mental.",
        "Aprovar a cirurgia imediatamente na esperança de que o emagrecimento cure sozinho a crise aguda.",
        "Omitir os achados no relatório para evitar frustrar o paciente e a agenda da equipe cirúrgica."
      ],
      correctIndex: 0,
      explanation: "A avaliação pré-bariátrica tem função preventiva e terapêutica, não punitiva. Diante de quadros psiquiátricos graves não estabilizados ou uso ativo severo de substâncias, adiar a cirurgia e articular tratamento psiquiátrico/psicoterapêutico prévio protege o paciente contra descompensações graves e complicações pós-operatórias."
    },
    {
      id: "hos-problema-equipe-e10",
      difficulty: "medio",
      question: "Quanto ao funcionamento técnico de um Grupo Balint em ambiente hospitalar, qual regra de enquadre é essencial para preservar seu caráter reflexivo e seguro para os profissionais de saúde?",
      options: [
        "Transformar a reunião em auditoria de erros técnicos biomédicos com participação obrigatória da chefia punitiva.",
        "Focar nos afetos e na dinâmica da relação profissional-paciente a partir de relato espontâneo, sem julgamentos.",
        "Realizar psicoterapia pessoal profunda da infância de cada médico ou enfermeiro diante dos colegas de plantão.",
        "Exigir que cada participante leia o prontuário completo e apresente diretrizes farmacológicas atualizadas."
      ],
      correctIndex: 1,
      explanation: "No Grupo Balint autêntico, um membro apresenta espontaneamente (sem prontuário) uma situação clínica que o incomodou ou mobilizou; o grupo, guiado por coordenador treinado em clima de sigilo e não julgamento, explora fantasias, empatia e impasses da relação profissional-paciente — não é supervisão técnica biomédica nem terapia pessoal de grupo."
    },
    {
      id: "hos-problema-equipe-e11",
      difficulty: "medio",
      question: "Em estudos longitudinais sobre cirurgia bariátrica (especialmente após bypass gástrico em Y-de-Roux), observa-se aumento significativo do risco de Transtorno por Uso de Álcool (TUA) a partir do segundo ano pós-operatório. Qual explicação biopsicossocial sustenta esse fenômeno?",
      options: [
        "Exclusivamente predisposição genética rara que surge espontaneamente apenas após qualquer anestesia geral.",
        "Redução drástica da absorção intestinal do álcool, exigindo grandes volumes para gerar qualquer efeito.",
        "Absorção alcoólica mais rápida com picos plasmáticos elevados somada à busca de nova via de regulação emocional.",
        "Trata-se de mito popular já refutado por todas as coortes multicêntricas internacionais sobre bariátrica."
      ],
      correctIndex: 2,
      explanation: "Estudos como o LABS-2 (King et al., JAMA) demonstraram aumento real do risco de TUA após bypass gástrico: há tanto alteração farmacocinética (esvaziamento gástrico acelerado eleva rápida e intensamente a alcoolemia) quanto vulnerabilidade psicológica ('substituição de compulsão' ou uso do álcool para aliviar ansiedade quando comer em excesso não é mais possível)."
    },
    {
      id: "hos-problema-equipe-e12",
      difficulty: "medio",
      question: "Pesquisas longitudinais (como as de Tindle et al. e Neovius et al.) identificaram risco elevado de autoagressão e suicídio no pós-operatório tardio de cirurgia bariátrica em comparação à população geral. Qual conjunto de fatores contribui para essa vulnerabilidade e exige vigilância psicológica?",
      options: [
        "Apenas o sucesso na perda de peso, que por si só causa psicose orgânica irreversível na maioria dos casos.",
        "Exclusivamente a restrição de açúcares simples durante a primeira semana de dieta líquida hospitalar.",
        "Ausência total de qualquer histórico prévio de sofrimento psíquico em pacientes candidatos à bariátrica.",
        "Expectativas mágicas frustradas, histórico depressivo, alterações na absorção de psicofármacos e insatisfação corporal."
      ],
      correctIndex: 3,
      explanation: "O risco aumentado de autoagressão/suicídio pós-bariátrica é multifatorial: envolve maior prevalência prévia de depressão/trauma, decepção quando o emagrecimento não resolve problemas conjugais ou existenciais, mudanças na absorção gastrointestinal de antidepressivos/estabilizadores e sofrimento com excesso de pele ou reganho de peso — exigindo seguimento contínuo."
    },
    {
      id: "hos-problema-equipe-e13",
      difficulty: "medio",
      question: "Em 2000, Albert Wu cunhou o termo 'segunda vítima' (second victim) no campo da segurança do paciente e saúde do trabalhador hospitalar. A quem se refere esse conceito e qual atuação psicológica ele demanda?",
      options: [
        "Ao profissional de saúde traumatizado após se envolver em evento adverso ou erro assistencial, exigindo cultura justa e suporte.",
        "Ao familiar que acompanha o paciente durante a internação e precisa assinar termos de consentimento cirúrgico.",
        "Ao segundo paciente atendido na fila do pronto-socorro após uma ocorrência de parada cardiorrespiratória.",
        "Ao diretor administrativo responsabilizado financeiramente por glosas de planos de saúde privados."
      ],
      correctIndex: 0,
      explanation: "Albert Wu destacou que, após um erro clínico ou evento adverso grave, a primeira vítima é o paciente/família, mas o profissional envolvido torna-se a 'segunda vítima', frequentemente tomado por culpa devastadora, vergonha, medo punitivo, insônia, TEPT ou ideação suicida. Programas de suporte entre pares, acolhimento psicológico e 'cultura justa' (não punitiva) são essenciais."
    },
    {
      id: "hos-problema-equipe-e14",
      difficulty: "medio",
      question: "Na literatura sobre Burnout ocupacional em hospitais (Christina Maslach e Michael Leiter), qual diagnóstico explica por que programas restritos a ensinar 'resiliência individual' ou 'respiração' frequentemente falham em reduzir o esgotamento da equipe?",
      options: [
        "Porque técnicas de autocuidado individual são biologicamente contraindicadas para enfermeiros e médicos.",
        "Porque o burnout decorre sobretudo de desalinhamentos organizacionais (sobrecarga, falta de controle, injustiça e valores).",
        "Porque profissionais hospitalares se recusam sistematicamente a aprender estratégias de manejo de estresse.",
        "Porque o burnout é uma doença neurodegenerativa hereditária sem relação com as condições de trabalho."
      ],
      correctIndex: 1,
      explanation: "Maslach e Leiter identificaram seis domínios estruturais do trabalho que determinam o burnout: carga excessiva, baixo controle/autonomia, recompensa insuficiente, ruptura de comunidade, ausência de justiça e conflito de valores. Culpabilizar o trabalhador por 'falta de resiliência' mascara falhas organizacionais que exigem mudanças institucionais concretas."
    },
    {
      id: "hos-problema-equipe-e15",
      difficulty: "medio",
      question: "No acompanhamento psicológico pós-transplante de órgãos sólidos (como coração, fígado ou rim), qual vivência emocional específica costuma emergir na relação simbólica do receptor com o novo órgão?",
      options: [
        "Esquecimento imediato da doença prévia sem qualquer preocupação com rejeição ou efeitos imunossupressores.",
        "Desejo universal de interromper os exames de rotina já na primeira semana após a alta hospitalar.",
        "Fantasias de incorporação de traços do doador, culpa pela morte alheia e ansiedade constante quanto à rejeição.",
        "Melhora automática de todos os conflitos familiares antigos pelo simples sucesso técnico da cirurgia."
      ],
      correctIndex: 2,
      explanation: "Receptores frequentemente precisam 'integrar psiquicamente' o órgão recebido (processo de apropriação simbólica): podem surgir fantasias de herdar personalidade do doador, sentimento paradoxal de gratidão mesclada à culpa (especialmente de doador falecido) e hipervigilância frente ao medo de rejeição aguda ou crônica."
    },
    {
      id: "hos-problema-equipe-e16",
      difficulty: "medio",
      question: "Em unidades de terapia intensiva, oncologia e pronto-socorro, observa-se o fenômeno do 'luto não reconhecido do profissional de saúde' (professional disenfranchised grief). Como ele se manifesta e impacta a equipe?",
      options: [
        "Os profissionais recebem licença remunerada automática de sete dias após cada óbito ocorrido no setor.",
        "Trata-se de incapacidade legal de médicos e psicólogos comparecerem a funerais de familiares próprios.",
        "Refere-se exclusivamente à tristeza vivida por estudantes de graduação durante o primeiro estágio.",
        "A rotina acelerada nega espaço para elaborar perdas sucessivas de pacientes, favorecendo exaustão e endurecimento."
      ],
      correctIndex: 3,
      explanation: "Quando um paciente morre no hospital, o leito logo é higienizado para a próxima admissão e espera-se que a equipe siga 'profissional e inabalável'. Esse acúmulo de lutos não validados alimenta fadiga por compaixão, distanciamento defensivo e burnout, tornando valiosos espaços coletivos de elaboração e memória na instituição."
    },
    {
      id: "hos-problema-equipe-e17",
      difficulty: "medio",
      question: "Na entrevista familiar para doação de órgãos após confirmação de Morte Encefálica (segundo diretrizes da ABTO e do Modelo Espanhol), qual postura comunicacional demonstra respeito ético e está associada a decisões familiares mais serenas?",
      options: [
        "Acolhimento prévio em sala privativa, confirmação de compreensão da ME, oferta sem pressão e respeito à decisão.",
        "Abordar a família no corredor logo após o primeiro exame clínico apelando à culpa moral para garantir o 'sim'.",
        "Prometer prioridade futura na fila de transplantes aos familiares caso autorizem rapidamente a captação.",
        "Condicionar a liberação ágil do corpo para o velório à assinatura do termo de doação de múltiplos órgãos."
      ],
      correctIndex: 0,
      explanation: "A entrevista familiar ética respeita o desacoplamento temporal (primeiro acolher a notícia e a compreensão real da morte), ocorre em ambiente reservado com escuta empática, apresenta a doação como direito/possibilidade solidária — jamais por coerção, barganha ou culpa — e apoia integralmente a família seja qual for a decisão."
    },
    {
      id: "hos-problema-equipe-e18",
      difficulty: "medio",
      question: "Na avaliação psicológica de candidatos a DOADOR VIVO de rim ou lobo hepático, autores da Psicologia dos Transplantes descrevem o perfil de risco chamado 'doador ovelha negra' (black sheep donor). O que caracteriza essa motivação de risco?",
      options: [
        "Decisão madura, altruísta e plenamente esclarecida tomada após diálogo transparente com toda a família.",
        "Candidato marginalizado na família que busca doar como tentativa desesperada de conquistar aceitação ou perdão.",
        "Familiar que recusa a doação por contraindicação clínica comprovada em exames de compatibilidade.",
        "Doador que solicita esclarecimentos detalhados ao nefrologista sobre riscos cirúrgicos de longo prazo."
      ],
      correctIndex: 1,
      explanation: "O 'black sheep donor' (Simmons et al.) oferece o órgão sob vulnerabilidade relacional intensa, esperando reparar rupturas familiares ou comprar afeto — o que eleva muito o risco de decepção severa, depressão e arrependimento se a dinâmica familiar não mudar após o transplante. Avaliar motivações livres de coerção emocional é central."
    },
    {
      id: "hos-problema-equipe-e19",
      difficulty: "dificil",
      question: "Durante avaliação psicológica sigilosa de um jovem de 23 anos candidato a doar um rim vivo ao pai, o rapaz confessa angustiado ao psicólogo: 'Eu morro de pavor da cirurgia e não quero doar, mas se eu falar não, minha mãe e meus irmãos nunca mais vão falar comigo.' Qual conduta ética especializada protege a autonomia e a segurança relacional desse candidato?",
      options: [
        "Autorizar a doação mesmo contra sua vontade para evitar um conflito grave dentro da família do receptor.",
        "Reunir toda a família na sala e revelar abertamente que o filho está com medo e recusou ajudar o pai.",
        "Garantir recusa protegida via 'justificativa clínica genérica' (medical excuse), preservando sigilo e não coerção.",
        "Convencer o jovem de que o medo cirúrgico é irracional e que o dever filial supera sua autonomia corporal."
      ],
      correctIndex: 2,
      explanation: "Padrões éticos internacionais em transplante intervivos (OPTN/UNOS; ABTO) preveem o 'medical excuse' (ou justificativa clínica neutra protegida): a equipe avaliadora independente do doador informa apenas que ele não foi considerado clinicamente elegível/adequado para doação naquele momento, sem expor sua recusa subjetiva, protegendo tanto sua autonomia quanto seus laços familiares."
    },
    {
      id: "hos-problema-equipe-e20",
      difficulty: "dificil",
      question: "Uma mulher de 40 anos com obesidade grau III em avaliação pré-bariátrica não apresenta transtorno psicótico nem uso de substâncias, mas relata que comer é sua única estratégia diante da solidão e afirma: 'Assim que eu ficar magra, meu marido vai voltar a me desejar e todos os meus problemas no trabalho vão acabar.' Como o psicólogo deve conduzir essa avaliação?",
      options: [
        "Liberar o laudo em sessão única sem intervenções, pois expectativas emocionais não interferem no pós-operatório.",
        "Contraindicar definitivamente a cirurgia por considerar que a paciente apresenta delírio crônico de grandeza.",
        "Confirmar que a cirurgia de fato resolverá seu casamento para aumentar sua motivação pré-operatória.",
        "Trabalhar expectativas irreais e desenvolver repertório alternativo de regulação emocional antes e após a cirurgia."
      ],
      correctIndex: 3,
      explanation: "Expectativas mágicas ('a cirurgia resolverá minha vida afetiva e profissional') somadas ao comer emocional como único regulador são fortes preditores de frustração depressiva, alcoolismo secundário ou reganho de peso no pós-operatório. O psicólogo atua psicoeducativa e terapeuticamente sobre expectativas realistas e estratégias de coping, articulando psicoterapia pré e pós-cirúrgica."
    },
    {
      id: "hos-problema-equipe-e21",
      difficulty: "dificil",
      question: "Dois dispositivos institucionais contemporâneos reconhecidos internacionalmente para promover saúde ocupacional e humanização nas equipes hospitalares são o 'The Pause' (criado pelo enfermeiro Jonathan Bartels) e os 'Schwartz Rounds'. O que os caracteriza?",
      options: [
        "Pausa silenciosa breve após um óbito para honrar paciente/equipe ('The Pause') e fóruns interdisciplinares sobre emoções do cuidado ('Schwartz Rounds').",
        "Intervalos compulsórios de avaliação de metas financeiras e auditoria individual de erros médicos em plenário.",
        "Sessões individuais obrigatórias de hipnose clínica aplicadas a toda a enfermagem antes de cada plantão noturno.",
        "Protocolos farmacológicos preventivos de prescrição de ansiolíticos para equipes que atuam em sala vermelha."
      ],
      correctIndex: 0,
      explanation: "'The Pause' propõe 30–60 segundos de silêncio respeitoso imediatamente após o falecimento de um paciente, honrando sua vida e o esforço da equipe antes de retornar à rotina. Já os 'Schwartz Rounds' reúnem mensalmente trabalhadores de todos os setores do hospital para compartilhar aspectos emocionais e humanos de casos difíceis, reduzindo isolamento e burnout."
    },
    {
      id: "hos-problema-equipe-e22",
      difficulty: "dificil",
      question: "Após conclusão rigorosa e legal do protocolo de Morte Encefálica (Res. CFM nº 2.173/2017) em um homem de 35 anos na UTI, a família profundamente religiosa afirma: 'Enquanto o peito dele sobe e desce e o monitor mostra batimento, ele está vivo; vamos esperar o milagre.' Qual manejo comunicacional e ético é mais adequado?",
      options: [
        "Desligar os aparelhos de surpresa enquanto a família sai para almoçar, evitando prolongar a discussão.",
        "Acolher a dor e a fé sem confrontar Deus, explicar repetida e claramente a irreversibilidade da ME e dar tempo de processamento.",
        "Concordar que ele ainda está clinicamente vivo e manter o paciente em UTI por tempo indeterminado até parada espontânea.",
        "Solicitar avaliação psiquiátrica emergencial dos familiares por apresentarem pensamento religioso incompatível com a ciência."
      ],
      correctIndex: 1,
      explanation: "A morte encefálica é contraintuitiva: o corpo permanece quente, rosado e com batimentos sustentados artificialmente pelo ventilador e drogas vasoativas. Sem jamais ridicularizar a fé nem coludir com falsa esperança, a equipe e o psicólogo explicam com clareza empática que o cérebro cessou irreversivelmente e que apenas a máquina move o ar/sangue, oferecendo tempo razoável, apoio espiritual/familiar e cuidado digno na retirada de suporte (CFM 1.826/2007)."
    },
    {
      id: "hos-problema-equipe-e23",
      difficulty: "dificil",
      question: "Nos programas contemporâneos de transplante de órgãos sólidos, escalas estruturadas de avaliação psicossocial como a SIPAT (Stanford Integrated Psychosocial Assessment for Transplantation, José Maldonado et al.) avaliam prontidão do paciente, suporte social, psicopatologia e estilo de vida. Qual é a finalidade ética principal desse instrumento?",
      options: [
        "Criar um ranking moral excludente para negar definitivamente transplantes a pacientes de baixa renda.",
        "Substituir a entrevista clínica do psicólogo por uma pontuação matemática automática que decide a fila.",
        "Identificar precocemente vulnerabilidades psicossociais modificáveis para direcionar suporte e aumentar sucesso do enxerto.",
        "Avaliar exclusivamente a compatibilidade imunológica e o grau de urgência cirúrgica do órgão doado."
      ],
      correctIndex: 2,
      explanation: "A SIPAT (Maldonado et al., 2012) padroniza a avaliação psicossocial pré-transplante justamente para mapear riscos modificáveis (como fragilidade na rede de apoio, dúvidas sobre imunossupressores, depressão tratável ou risco de recaída etílica) e construir planos de intervenção interdisciplinares que ampliem a elegibilidade segura e a sobrevida do enxerto."
    },
    {
      id: "hos-problema-equipe-e24",
      difficulty: "dificil",
      question: "Três anos após cirurgia bariátrica (perda de 48 kg), uma paciente procura o psicólogo hospitalar relatando vergonha intensa da flacidez abdominal, estranhamento diante do espelho ('ainda me sinto obesa, não reconheço esse corpo') e padrão de 'beliscamento contínuo' (grazing) ansioso de alimentos hipercalóricos pastosos. Qual compreensão clínica orienta o cuidado?",
      options: [
        "Trata-se de ingratidão frente ao sucesso cirúrgico, bastando recomendar dieta restritiva rígida imediatamente.",
        "O estranhamento corporal indica psicose esquizofrênica tardia exigindo internação psiquiátrica fechada.",
        "O padrão de grazing é benigno após bariátrica por envolver pequenas quantidades por vez sem impacto no peso.",
        "A imagem corporal demora a acompanhar a mudança rápida e o grazing reflete regulação emocional ansiosa, exigindo psicoterapia."
      ],
      correctIndex: 3,
      explanation: "O 'corpo psíquico' frequentemente não acompanha a velocidade da transformação anatômica pós-bariátrica, gerando estranhamento identitário e sofrimento com excesso de pele. Além disso, o grazing (beliscar pequenas porções continuamente) burla a restrição gástrica e é forte preditor de reganho ponderal; requer psicoterapia focada em imagem corporal, regulação emocional e reintegração com nutrição."
    },
    {
      id: "hos-problema-equipe-e25",
      difficulty: "dificil",
      question: "Na literatura recente sobre saúde ocupacional de equipes hospitalares, autores como Wendy Dean, Simon Talbot e Brett Litz diferenciam 'Sofrimento Moral' (Moral Distress) de 'Lesão Moral' (Moral Injury). Qual distinção conceitual qualifica a leitura institucional do psicólogo?",
      options: [
        "A Lesão Moral envolve ferida profunda na integridade ética por perpetrar, testemunhar ou não impedir violações graves de valores essenciais.",
        "A Lesão Moral refere-se apenas a danos físicos ortopédicos sofridos pela enfermagem ao movimentar pacientes acamados.",
        "O Sofrimento Moral ocorre somente em contextos de guerra militar, enquanto a Lesão Moral nunca ocorre em hospitais.",
        "Ambos os conceitos atribuem a causa do esgotamento exclusivamente a traços frágeis de personalidade do trabalhador."
      ],
      correctIndex: 0,
      explanation: "Enquanto o Sofrimento Moral (Jameton) ocorre quando barreiras institucionais impedem o profissional de agir segundo o que sabe ser certo — deixando um 'resíduo moral' cumulativo (Webster & Baylis) —, a Lesão Moral (Litz; Dean & Talbot) designa a ruptura ética e espiritual mais profunda diante de traições institucionais ou impossibilidade crônica de oferecer cuidado digno (ex.: racionamento de leitos, precarização severa), exigindo reparação institucional e ética."
    },
    {
      id: "hos-problema-equipe-e26",
      difficulty: "dificil",
      question: "Um jovem de 19 anos transplantado renal há dois anos (transição recente da pediatria para o ambulatório adulto) interna por rejeição aguda do enxerto após meses de tomada irregular dos imunossupressores. Parte da equipe expressa revolta dizendo que 'ele jogou fora um rim precioso'. Qual abordagem sistêmica e clínica do psicólogo é mais efetiva?",
      options: [
        "Reforçar a repreensão moral da equipe para que o choque emocional o obrigue a nunca mais esquecer os horários.",
        "Investigar barreiras da transição juvenil (autonomia, efeitos estéticos, esquecimento, humor) e mediar a frustração da equipe.",
        "Concluir que houve tentativa deliberada de suicídio e solicitar transferência compulsória para ala psiquiátrica.",
        "Retirar o jovem de qualquer responsabilidade devolvendo o controle absoluto das medicações aos pais sem diálogo."
      ],
      correctIndex: 1,
      explanation: "A transição da adolescência para a vida adulta é o período de maior vulnerabilidade para não adesão e perda de enxerto em transplantes (Dobbels et al.). Fatores como busca de pertencimento aos pares, efeitos estéticos de corticoides/imunossupressores, funções executivas ainda em maturação, fadiga de tratamento e saída abrupta da equipe pediátrica exigem acolhimento não punitivo, Entrevista Motivacional, manejo da contratransferência da equipe e transição estruturada."
    }
  ]);
})();
