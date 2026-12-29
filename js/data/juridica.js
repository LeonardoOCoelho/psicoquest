(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  var q = (window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {});

  // =========================================================================
  // 1. FUNDAMENTOS DA PSICOLOGIA JURIDICA (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  q["jur-teoria-fundamentos"] = [
    {
      id: "jur-fund-01",
      difficulty: "facil",
      question: "Qual obra clássica de 1932, escrita por Emilio Mira y López, é considerada o marco fundador da sistematização da Psicologia Jurídica na Ibero-América e no Brasil?",
      options: [
        "Manual de Psicologia Jurídica.",
        "Tratado de Criminologia Positivista.",
        "Código de Perícia Psicológica Forense.",
        "Psicopatologia da Vida Judiciária."
      ],
      correctIndex: 0,
      explanation: "Emilio Mira y López publicou o 'Manual de Psicologia Jurídica' em 1932 e posteriormente radicou-se no Brasil (fundando o ISOP), influenciando decisivamente a consolidação do diálogo científico entre Psicologia e Direito na Ibero-América."
    },
    {
      id: "jur-fund-02",
      difficulty: "facil",
      question: "No Brasil, qual órgão regulamenta oficialmente o título de especialista em Psicologia Jurídica e os parâmetros éticos dessa área?",
      options: [
        "Conselho Nacional de Justiça (CNJ).",
        "Ordem dos Advogados do Brasil (OAB).",
        "Conselho Federal de Psicologia (CFP).",
        "Superior Tribunal de Justiça (STJ)."
      ],
      correctIndex: 2,
      explanation: "O Conselho Federal de Psicologia (CFP) reconheceu oficialmente a Psicologia Jurídica como especialidade profissional e edita resoluções normativas (como Res. 08/2010, 17/2012 e 06/2019) e referências técnicas do CREPOP para o sistema de justiça."
    },
    {
      id: "jur-fund-03",
      difficulty: "facil",
      question: "Historicamente, como se iniciou a inserção formal de psicólogos nos tribunais brasileiros, especialmente no Tribunal de Justiça de São Paulo (TJSP) nos anos 1980?",
      options: [
        "Exclusivamente em varas tributárias atuando em perícias de recuperação judicial empresarial.",
        "Nas Varas de Menores e Varas de Família, inicialmente por voluntariado e depois por concurso.",
        "Apenas no Supremo Tribunal Federal assessorando ministros na revisão de recursos constitucionais.",
        "Unicamente em delegacias criminais com a finalidade de substituir interrogatórios de escrivães."
      ],
      correctIndex: 1,
      explanation: "A entrada da Psicologia no Judiciário brasileiro consolidou-se nos anos 1970 e 1980 em Varas de Menores (atual Infância e Juventude) e Varas de Família — evoluindo de experiências voluntárias até a criação de cargos concursados, como no TJSP em 1985."
    },
    {
      id: "jur-fund-04",
      difficulty: "facil",
      question: "Na atuação forense segundo o Código de Processo Civil e a Resolução CFP nº 08/2010, qual é a diferença básica entre o perito judicial e o assistente técnico?",
      options: [
        "O perito judicial dispensa inscrição ativa no CRP; o assistente técnico precisa ser advogado.",
        "O perito judicial atua apenas na esfera penal; o assistente técnico atua só em causas laborais.",
        "Ambos são contratados pelas partes litigantes para defender juridicamente teses processuais.",
        "O perito é nomeado pelo juiz com imparcialidade; o assistente é da parte, mantendo rigor ético."
      ],
      correctIndex: 3,
      explanation: "Enquanto o perito atua como auxiliar do juízo compromissado com a imparcialidade, o assistente técnico é profissional de confiança contratado por uma das partes; porém, conforme a Res. CFP nº 08/2010, ambos devem rigoroso respeito ao Código de Ética e à ciência psicológica."
    },
    {
      id: "jur-fund-05",
      difficulty: "facil",
      question: "De acordo com a Resolução CFP nº 08/2010, um psicólogo que realiza psicoterapia com uma criança pode atuar como perito judicial no processo de guarda dessa mesma criança?",
      options: [
        "Sim, pois o vínculo clínico prévio facilita a descoberta mais rápida da verdade processual.",
        "Sim, desde que ambos os responsáveis assinem termo particular dispensando o sigilo clínico.",
        "Não, é vedado atuar como perito ou assistente técnico de pessoa atendida em psicoterapia.",
        "Sim, bastando determinação escrita do juízo autorizando a acumulação das duas funções."
      ],
      correctIndex: 2,
      explanation: "O art. 10 da Resolução CFP nº 08/2010 proíbe expressamente ao psicólogo exercer papel de perito ou assistente técnico de pessoa atendida em psicoterapia (ou com quem possua vínculos que comprometam a isenção), separando eticamente clínica e perícia."
    },
    {
      id: "jur-fund-06",
      difficulty: "facil",
      question: "O que significa afirmar que a Psicologia Jurídica deve manter 'autonomia técnica' em sua interface com o Direito?",
      options: [
        "Definir métodos, instrumentos e limites éticos pela ciência psicológica sem submeter-se à punição.",
        "Deter autoridade legal para reformar sentenças judiciais que contrariem pareceres psicológicos.",
        "Desconsiderar prazos processuais fixados pelo juízo recusando prestar esclarecimentos técnicos.",
        "Abandonar a fundamentação científica psicológica adotando apenas ritos formais do processo civil."
      ],
      correctIndex: 0,
      explanation: "Autonomia técnica significa colaborar de maneira interdisciplinar com o sistema de justiça oferecendo análises próprias da ciência psicológica, preservando escolha metodológica e princípios éticos sem confundir seu papel com o do magistrado."
    },
    {
      id: "jur-fund-07",
      difficulty: "facil",
      question: "No contexto da Psicologia Jurídica, como se aplica o dever de sigilo profissional previsto no Código de Ética do Psicólogo?",
      options: [
        "O sigilo deixa de vigorar no Judiciário, devendo todas as falas íntimas constar na íntegra nos autos.",
        "O sigilo profissional proíbe o psicólogo de redigir laudos ou relatórios para processos judiciais.",
        "O sigilo protege apenas depoimentos de adultos, sendo dispensado para crianças em litígios civis.",
        "Registrar nos documentos somente informações pertinentes à demanda judicial, pelo menor prejuízo."
      ],
      correctIndex: 3,
      explanation: "Mesmo quando o trabalho subsidia autos processuais, o Código de Ética exige limitar o registro documental ao estritamente necessário para responder à finalidade da solicitação judicial, resguardando a intimidade segundo o princípio do menor prejuízo."
    },
    {
      id: "jur-fund-08",
      difficulty: "facil",
      question: "Qual autora brasileira é referência clássica na construção crítica da Psicologia Jurídica no Brasil, problematizando a passagem de uma prática puramente avaliativa-classificatória para a defesa de direitos?",
      options: [
        "Bellkiss Wilma Romano.",
        "Leila Maria Torraca de Brito.",
        "Mathilde Neder.",
        "Katia Rubio."
      ],
      correctIndex: 1,
      explanation: "Leila Maria Torraca de Brito (UERJ) é referência central da Psicologia Jurídica crítica brasileira, analisando a interface entre Psicologia, Varas de Família, Infância e Direitos Humanos. Romano e Neder referem-se à Hospitalar e Rubio ao Esporte."
    },
    {
      id: "jur-fund-09",
      difficulty: "medio",
      question: "Segundo a Resolução CFP nº 08/2010, qual conduta ética deve ser adotada pelo assistente técnico em relação aos atendimentos conduzidos pelo perito judicial?",
      options: [
        "Ingressar livremente na sala de entrevista pericial para interrogar o periciando junto ao perito.",
        "Não estar presente durante os procedimentos metodológicos do perito, e vice-versa, sem interferir.",
        "Aplicar obrigatoriamente a mesma bateria de testes psicológicos na mesma sala do perito judicial.",
        "Abster-se de formular quesitos técnicos ou analisar criticamente o laudo juntado pelo perito."
      ],
      correctIndex: 1,
      explanation: "O art. 2º da Resolução CFP nº 08/2010 estabelece que o assistente técnico não deve estar presente durante os procedimentos metodológicos do psicólogo perito (e vice-versa), evitando interferência técnica e preservando a validade da avaliação."
    },
    {
      id: "jur-fund-10",
      difficulty: "medio",
      question: "De acordo com a Resolução CFP nº 17/2012, que dispõe sobre a atuação do psicólogo como perito nos diversos contextos, qual princípio orienta a escolha dos procedimentos e instrumentos periciais?",
      options: [
        "Aplicar obrigatoriamente os testes específicos indicados pelos advogados nos quesitos iniciais.",
        "Basear a perícia apenas na leitura documental dos autos, vedando entrevistas com os envolvidos.",
        "Seguir protocolos fechados de testagem definidos unilateralmente pelo Ministério Público local.",
        "Escolher com autonomia técnico-científica os métodos e instrumentos reconhecidos adequados ao caso."
      ],
      correctIndex: 3,
      explanation: "A Resolução CFP nº 17/2012 e o Código de Ética garantem que a escolha de entrevistas, observações e testes psicológicos (favoráveis no SATEPSI) é prerrogativa técnico-científica privativa do psicólogo conforme a natureza da demanda."
    },
    {
      id: "jur-fund-11",
      difficulty: "medio",
      question: "Em um processo judicial, o juiz solicita ao psicólogo que informe em seu laudo 'quem está mentindo' e 'qual sentença deve ser proferida'. Como o psicólogo deve se posicionar técnica e eticamente?",
      options: [
        "Recusar papel julgador ou detector de mentiras, oferecendo análise psicológica para subsidiar.",
        "Apontar quem mente por microexpressões faciais e esboçar a minuta da sentença ao magistrado.",
        "Desistir sumariamente do encargo pericial sem registrar justificativa técnica fundamentada nos autos.",
        "Empregar detector fisiológico de mentiras (polígrafo) como instrumento privativo da Psicologia."
      ],
      correctIndex: 0,
      explanation: "A Psicologia não possui métodos infalíveis de detecção de mentiras nem compete ao psicólogo decidir o mérito jurídico; sua função ética é produzir leitura psicossocial rigorosa que subsidie a autoridade judicial dentro dos limites científicos."
    },
    {
      id: "jur-fund-12",
      difficulty: "medio",
      question: "A literatura crítica de Psicologia Jurídica no Brasil (Sidney Shine; Leila Torraca de Brito) alerta para o risco da instrumentalização da Psicologia pela lógica punitiva do Direito. O que caracteriza esse risco?",
      options: [
        "Articulação intersetorial em rede para ampliar o acesso de famílias vulneráveis a direitos.",
        "Postura técnica que recusa emitir julgamentos morais sobre arranjos familiares empobrecidos.",
        "Reduzir o psicólogo a técnico que legitima controle e exclusão via rótulos individualizantes.",
        "Oferta de escuta qualificada e encaminhamentos protetivos voltados à rede pública territorial."
      ],
      correctIndex: 2,
      explanation: "Quando capturada acriticamente pela lógica punitivo-classificatória, a Psicologia corre o risco de psicologizar desigualdades sociais e fornecer rótulos estigmatizantes que legitimam punições ou exclusões sem analisar contextos."
    },
    {
      id: "jur-fund-13",
      difficulty: "medio",
      question: "Sobre impedimento e suspeição na atuação pericial (CPC e Código de Ética do Psicólogo), qual situação obriga o psicólogo nomeado como perito judicial a declarar-se impedido ou suspeito?",
      options: [
        "Quando o processo judicial tramita em comarca vizinha àquela em que reside o perito nomeado.",
        "Quando as partes litigantes apresentam versões profundamente divergentes sobre a guarda filial.",
        "Quando o psicólogo já realizou outra perícia independente na mesma vara em anos anteriores.",
        "Quando possui vínculo familiar, afetivo, de amizade, inimizade ou clínica prévia com uma parte."
      ],
      correctIndex: 3,
      explanation: "Relações familiares, afetivas, econômicas, de amizade íntima, inimizade ou vínculo clínico prévio comprometem a imparcialidade e a qualidade técnica da perícia, impondo ao psicólogo declarar impedimento ou suspeição nos autos."
    },
    {
      id: "jur-fund-14",
      difficulty: "medio",
      question: "Qual é o papel legítimo do assistente técnico contratado por uma das partes em um processo judicial, conforme a Resolução CFP nº 08/2010?",
      options: [
        "Omitir achados desfavoráveis ao contratante e desqualificar pessoalmente o perito do juízo.",
        "Formular quesitos, analisar o método pericial e emitir parecer técnico com rigor científico.",
        "Substituir o advogado constituído na audiência de instrução para inquirir testemunhas orais.",
        "Assegurar contratualmente ao cliente um parecer favorável antes mesmo de examinar os autos."
      ],
      correctIndex: 1,
      explanation: "Pela Resolução CFP nº 08/2010, o assistente técnico contribui com quesitos, acompanhamento crítico dos aspectos metodológicos e emissão de parecer fundamentado — sempre sob rigor ético, vedadas promessas de resultado prévio ou ataques pessoais."
    },
    {
      id: "jur-fund-15",
      difficulty: "medio",
      question: "Como deve proceder o psicólogo clínico que recebe uma intimação judicial para depor como testemunha sobre conteúdos confidenciais relatados por seu paciente em psicoterapia?",
      options: [
        "Entregar de imediato todo o prontuário psicoterapêutico ao advogado da parte litigante contrária.",
        "Desconsiderar a intimação oficial sem comparecer à audiência nem apresentar manifestação formal.",
        "Comparecer ou manifestar-se invocando o sigilo profissional, avaliando limites do menor prejuízo.",
        "Gravar sigilosamente a próxima sessão clínica sem ciência do paciente para anexar ao processo."
      ],
      correctIndex: 2,
      explanation: "O Código de Ética (arts. 9º e 10) e a legislação processual resguardam o sigilo profissional. O psicólogo atende formalmente à intimação esclarecendo seu impedimento ético de revelar confidências clínicas, salvo exceções extremas guiadas pelo menor prejuízo."
    },
    {
      id: "jur-fund-16",
      difficulty: "medio",
      question: "Em relação ao histórico da Psicologia Jurídica, qual diferença marca a transição da 'Psicologia no Direito' (visão tradicional) para uma Psicologia Jurídica contemporânea e interdisciplinar?",
      options: [
        "Superar a testagem classificatória incorporando mediação, estudo psicossocial e direitos humanos.",
        "Substituir progressivamente psicólogos concursados por sistemas automatizados de decisão judicial.",
        "Limitar a Psicologia Jurídica ao diagnóstico de insanidade mental em manicômios judiciários.",
        "Abolir a produção de documentos técnicos escritos nas varas cíveis, criminais e de família."
      ],
      correctIndex: 0,
      explanation: "A Psicologia Jurídica contemporânea transcendeu o papel subordinado de aplicar testes classificatórios, consolidando-se como campo interdisciplinar crítico voltado a estudos psicossociais, mediação, escuta protegida, políticas públicas e defesa de direitos."
    },
    {
      id: "jur-fund-17",
      difficulty: "dificil",
      question: "Segundo a Resolução CFP nº 08/2010, o que é vedado ao psicólogo assistente técnico quanto ao acesso e à avaliação direta de pessoas envolvidas no processo judicial quando já há perito nomeado?",
      options: [
        "Consultar o conteúdo integral dos autos judiciais após a juntada do laudo do perito oficial.",
        "Elaborar parecer técnico questionando a adequação metodológica de instrumentos usados no laudo.",
        "Submeter a outra parte ou crianças a avaliações unilaterais sem respaldo ou interferir na perícia.",
        "Reunir-se previamente com o advogado contratante para construir quesitos técnicos pertinentes."
      ],
      correctIndex: 2,
      explanation: "O assistente técnico não pode interferir nos procedimentos periciais em curso nem avaliar unilateralmente a parte contrária ou crianças sob litígio sem respaldo legal/consentimento cabível, tampouco diagnosticar quem não avaliou diretamente."
    },
    {
      id: "jur-fund-18",
      difficulty: "dificil",
      question: "A Resolução CFP nº 08/2010 trata do trabalho em equipe multiprofissional no Judiciário (psicólogos e assistentes sociais). Qual diretriz ética deve reger a elaboração de documentos conjuntos nesse contexto?",
      options: [
        "Cada profissional registra análises dentro de sua competência específica, preservando o sigilo.",
        "O psicólogo delega aplicação e correção de testes psicológicos ao assistente social por agilidade.",
        "O relatório conjunto omite assinatura e número de registro no CRP para manter sigilo institucional.",
        "O psicólogo assina conclusões privativas de outra profissão mesmo sem domínio metodológico."
      ],
      correctIndex: 0,
      explanation: "Tanto a Resolução CFP nº 08/2010 quanto a Res. CFP nº 06/2019 (Relatório Multiprofissional) determinam que cada profissional responda nos limites de sua competência técnica, com identificação, número de registro e proteção das informações sigilosas."
    },
    {
      id: "jur-fund-19",
      difficulty: "dificil",
      question: "Sidney Shine analisa a demanda judicial dirigida ao psicólogo como frequentemente marcada por um 'pedido de certeza'. Qual é o risco ético-epistemológico de o psicólogo responder com previsões deterministas sobre o futuro comportamento humano?",
      options: [
        "Consolidar maior prestígio e autoridade científica da Psicologia nos tribunais superiores.",
        "Reduzir significativamente o número de recursos processuais interpostos nas varas cíveis.",
        "Atender rigorosamente ao princípio processual da verdade real previsto no ordenamento penal.",
        "Extrapolar limites científicos convertendo hipóteses dinâmicas em profecias estigmatizantes."
      ],
      correctIndex: 3,
      explanation: "Sidney Shine adverte que a conduta humana é complexa, contextual e mutável; atender ao 'pedido de certeza' judicial com previsões deterministas sobre o futuro viola o rigor científico e produz decisões injustas baseadas em falsas garantias."
    },
    {
      id: "jur-fund-20",
      difficulty: "dificil",
      question: "No âmbito do Código de Ética Profissional do Psicólogo (art. 10), quando o psicólogo decide pela quebra de sigilo em contexto ligado à justiça ou proteção de direitos, qual critério decisório é obrigatório?",
      options: [
        "Apresentar todas as anotações clínicas em audiência pública para demonstrar boa-fé técnica.",
        "Pautar-se pelo menor prejuízo, limitando informações ao estritamente necessário à proteção.",
        "Obter concordância prévia de todos os advogados antes de sinalizar risco iminente à vida.",
        "Romper o sigilo profissional sempre que houver curiosidade investigativa de parentes próximos."
      ],
      correctIndex: 1,
      explanation: "Pelo art. 10 do Código de Ética, a quebra de sigilo é exceção extrema norteada pela busca do menor prejuízo, devendo o psicólogo prestar exclusivamente as informações estritamente necessárias para proteger direitos fundamentais e evitar danos maiores."
    },
    {
      id: "jur-fund-21",
      difficulty: "dificil",
      question: "Na análise histórica de Mira y López sobre a Psicologia Jurídica, qual tensionamento epistemológico já se anunciava e segue debatido na Psicologia Jurídica brasileira contemporânea?",
      options: [
        "Tensão entre Psicologia positivista de controle penal e Psicologia crítica atenta ao contexto.",
        "Debate protocolar sobre o uso obrigatório de vestes talares por psicólogos em audiências.",
        "Impossibilidade teórica de a Psicologia contribuir fora das demandas do direito empresarial.",
        "Consenso histórico de que a Psicologia Jurídica equivale integralmente à Psiquiatria Forense."
      ],
      correctIndex: 0,
      explanation: "Desde o século XX, a Psicologia Jurídica tensiona uma tradição positivista-classificatória voltada ao controle penal com abordagens críticas, compreensivas e comprometidas com determinações históricas e direitos humanos."
    },
    {
      id: "jur-fund-22",
      difficulty: "dificil",
      question: "Um psicólogo contratado como assistente técnico por um genitor analisa apenas o laudo do perito oficial, sem entrevistar a criança nem o outro genitor. O que é eticamente admissível em seu documento técnico?",
      options: [
        "Emitir diagnóstico definitivo sobre a saúde mental do outro genitor pelo relato do contratante.",
        "Atestar transtorno psiquiátrico grave na criança baseando-se apenas na petição inicial anexa.",
        "Emitir Parecer Psicológico sobre coerência metodológica do laudo, sem diagnosticar não avaliados.",
        "Transcrever itens sigilosos de testes psicológicos nos autos para contestar escores do perito."
      ],
      correctIndex: 2,
      explanation: "Pelas Resoluções CFP nº 08/2010 e 06/2019, o assistente técnico pode emitir Parecer Psicológico analisando o rigor teórico-metodológico de documento prévio, sendo falta ética diagnosticar quem não avaliou diretamente ou expor itens restritos de testes."
    },
    {
      id: "jur-fund-23",
      difficulty: "dificil",
      question: "No exercício da perícia psicológica, qual é o posicionamento ético exigido quanto ao consentimento informado do periciando (ou de seu responsável legal)?",
      options: [
        "Omitir os objetivos reais da perícia, pois o sigilo impede esclarecer o motivo do encontro.",
        "Esclarecer objetivos, solicitante, limites do sigilo nos autos e o caráter não psicoterapêutico.",
        "Apresentar o encontro como psicoterapia de apoio comum para facilitar relatos mais espontâneos.",
        "Evitar informar ao avaliado que conclusões pertinentes integrarão documento enviado ao juízo."
      ],
      correctIndex: 1,
      explanation: "A transparência inicial sobre o enquadre pericial — finalidade da avaliação, quem a solicitou, ausência de sigilo absoluto quanto ao pertinente aos autos e caráter não clínico — é exigência ética fundamental para respeitar a dignidade do periciando."
    },
    {
      id: "jur-fund-24",
      difficulty: "dificil",
      question: "Conforme a Resolução CFP nº 08/2010 e o Código de Ética, como deve ser realizada a guarda dos registros documentais (protocolos, anotações e testes) utilizados em uma perícia psicológica?",
      options: [
        "Anexar integralmente protocolos brutos e folhas de resposta de testes ao processo público.",
        "Entregar todo o material bruto de testagem ao advogado vencedor ao encerramento da demanda.",
        "Destruir imediatamente todos os protocolos e notas logo após assinar o laudo pericial final.",
        "Manter protocolos e registros sob guarda sigilosa pelo prazo normativo, sem juntá-los aos autos."
      ],
      correctIndex: 3,
      explanation: "Anexar protocolos brutos de testes ao processo viola tanto o sigilo profissional quanto a segurança dos instrumentos avaliativos. Eles permanecem sob guarda sigilosa do psicólogo pelo prazo mínimo previsto nas resoluções do CFP (5 anos)."
    }
  ];

  // =========================================================================
  // 2. AVALIACAO PERICIAL, DOCUMENTOS, ESCUTA E TESTEMUNHO (24: 8F / 8M / 8D)
  // =========================================================================
  q["jur-teoria-pericia"] = [
    {
      id: "jur-per-01",
      difficulty: "facil",
      question: "Qual resolução do Conselho Federal de Psicologia (CFP) regulamenta atualmente a elaboração de documentos escritos produzidos pela(o) psicóloga(o) no exercício profissional, incluindo Laudo e Parecer Psicológico?",
      options: [
        "Resolução CFP nº 01/1999.",
        "Resolução CFP nº 06/2019.",
        "Resolução CFP nº 14/2000.",
        "Resolução CFP nº 11/2018."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 06/2019 revogou a antiga Res. 07/2003 e estabelece os princípios técnicos, éticos e estruturais dos documentos psicológicos (Declaração, Atestado, Relatório Psicológico, Relatório Multiprofissional, Laudo e Parecer)."
    },
    {
      id: "jur-per-02",
      difficulty: "facil",
      question: "Na avaliação pericial judicial, o que são 'quesitos'?",
      options: [
        "Sentenças definitivas proferidas pelo tribunal após o encerramento de todos os recursos.",
        "Instrumentos projetivos padronizados aplicados exclusivamente em varas penais estaduais.",
        "Valores salariais pagos mensalmente aos psicólogos concursados do tribunal de justiça.",
        "Perguntas técnicas formuladas pelo juiz, MP e partes para delimitar o foco da perícia."
      ],
      correctIndex: 3,
      explanation: "Os quesitos delimitam objetivamente os pontos que o juízo, o Ministério Público e as partes solicitam esclarecer; o perito responde de modo claro, fundamentado e sempre dentro dos limites da ciência psicológica."
    },
    {
      id: "jur-per-03",
      difficulty: "facil",
      question: "Segundo a Resolução CFP nº 06/2019, qual documento psicológico é resultante de um processo completo de avaliação psicológica, com finalidade de subsidiar decisões relacionadas ao contexto em que surgiu a demanda (como uma perícia judicial)?",
      options: [
        "Declaração Psicológica.",
        "Atestado de Comparecimento.",
        "Laudo Psicológico.",
        "Prontuário Administrativo."
      ],
      correctIndex: 2,
      explanation: "Na Resolução CFP nº 06/2019, o Laudo Psicológico é o documento resultante diretamente de um processo estruturado de avaliação psicológica, composto por identificação, descrição da demanda, procedimento, análise, conclusão e referências."
    },
    {
      id: "jur-per-04",
      difficulty: "facil",
      question: "Qual lei brasileira (conhecida como Lei da Escuta Protegida) estabeleceu o sistema de garantia de direitos de crianças e adolescentes vítimas ou testemunhas de violência, distinguindo Escuta Especializada e Depoimento Especial?",
      options: [
        "Lei nº 13.431/2017.",
        "Lei nº 10.216/2001.",
        "Lei nº 8.080/1990.",
        "Lei nº 12.965/2014."
      ],
      correctIndex: 0,
      explanation: "A Lei nº 13.431/2017 (regulamentada pelo Decreto nº 9.603/2018) estruturou o sistema de garantia de direitos contra a revitimização, diferenciando a Escuta Especializada (rede de proteção) do Depoimento Especial (Justiça/Polícia)."
    },
    {
      id: "jur-per-05",
      difficulty: "facil",
      question: "Pela Lei nº 13.431/2017, onde ocorre e qual é a finalidade principal da 'Escuta Especializada'?",
      options: [
        "Ocorre em plenário do Tribunal do Júri com finalidade de produzir prova penal acusatória.",
        "Ocorre em delegacia com interrogatório policial sucessivo na presença física do investigado.",
        "Ocorre apenas por formulários eletrônicos remotos preenchidos pelos pais sem ouvir o menor.",
        "Ocorre na rede de proteção (saúde, SUAS, escola, CT) focando cuidado sem inquirição criminal."
      ],
      correctIndex: 3,
      explanation: "A Escuta Especializada pertence exclusivamente aos órgãos da rede de proteção e restringe-se ao estritamente necessário para acolhimento, proteção social e encaminhamentos — jamais assumindo caráter investigativo ou policial."
    },
    {
      id: "jur-per-06",
      difficulty: "facil",
      question: "De acordo com a Lei nº 13.431/2017, o que caracteriza o 'Depoimento Especial'?",
      options: [
        "Entrevista pedagógica conduzida na escola pelo professor sobre dificuldades de alfabetização.",
        "Oitiva perante autoridade policial ou judiciária em local acolhedor, gravada sem repetições.",
        "Manifestação escrita elaborada pelo advogado de defesa dispensando a escuta direta da criança.",
        "Psicoterapia clínica de longa duração direcionada ao tratamento de transtorno pós-traumático."
      ],
      correctIndex: 1,
      explanation: "O Depoimento Especial tem finalidade probatória perante autoridade policial ou judiciária, sendo realizado em sala acolhedora por profissional capacitado, com protocolo técnico e gravação em áudio e vídeo para evitar novas oitivas revitimizantes."
    },
    {
      id: "jur-per-07",
      difficulty: "facil",
      question: "Na Psicologia do Testemunho, qual pesquisadora tornou-se referência mundial nos estudos experimentais sobre falsas memórias e o 'efeito de desinformação' em relatos testemunhais?",
      options: [
        "Elizabeth Loftus.",
        "Melanie Klein.",
        "Karen Horney.",
        "Mary Ainsworth."
      ],
      correctIndex: 0,
      explanation: "Elizabeth Loftus demonstrou experimentalmente o caráter reconstrutivo da memória e o efeito de desinformação (informações pós-evento e perguntas indutivas alterando lembranças), revolucionando a Psicologia do Testemunho."
    },
    {
      id: "jur-per-08",
      difficulty: "facil",
      question: "Qual autora brasileira é referência clássica sobre a prática da perícia psicológica forense no Brasil, abordando as especificidades técnicas da avaliação psicológica no contexto jurídico?",
      options: [
        "Silvia Tatiana Maurer Lane.",
        "Nise Magalhães da Silveira.",
        "Sônia Liane Reichert Rovinski.",
        "Bader Burihan Sawaia."
      ],
      correctIndex: 2,
      explanation: "Sônia Liane Reichert Rovinski é autora de referência na Avaliação Psicológica Forense no Brasil, diferenciando com rigor o enquadre clínico do pericial e sistematizando métodos, triangulação de dados e limites da perícia."
    },
    {
      id: "jur-per-09",
      difficulty: "medio",
      question: "Qual é a diferença fundamental entre Laudo Psicológico e Parecer Psicológico segundo a Resolução CFP nº 06/2019?",
      options: [
        "O Laudo Psicológico dispensa conclusão final; o Parecer dispensa fundamentação científica.",
        "O Parecer Psicológico exige aplicar três testes projetivos; o Laudo dispensa qualquer método.",
        "O Laudo decorre de avaliação direta; o Parecer analisa questão-problema ou documento prévio.",
        "Os dois termos são equivalentes e intercambiáveis no texto oficial da Resolução CFP 06/2019."
      ],
      correctIndex: 2,
      explanation: "Na Resolução CFP nº 06/2019, o Laudo Psicológico resulta de uma avaliação psicológica direta; já o Parecer Psicológico é pronunciamento técnico-científico que responde a uma questão-problema específica ou analisa outro documento psicológico, sem ser avaliação."
    },
    {
      id: "jur-per-10",
      difficulty: "medio",
      question: "Na estrutura obrigatória do Laudo Psicológico prevista pela Resolução CFP nº 06/2019, quais são os seis itens essenciais que compõem o documento?",
      options: [
        "Identificação, Descrição da Demanda, Procedimento, Análise, Conclusão e Referências.",
        "Capa, Resumo, Revisão Bibliográfica, Diagnóstico Jurídico, Sentença e Anexos.",
        "Identificação, Anamnese Médica, Prescrição, Protocolos Brutos, Assinatura e Epílogo.",
        "Cabeçalho, Quesitos dos Advogados, Transcrição das Sessões, Opinião, Preço e Notas."
      ],
      correctIndex: 0,
      explanation: "A Resolução CFP nº 06/2019 fixa seis itens estruturais obrigatórios para o Laudo Psicológico: Identificação, Descrição da Demanda, Procedimento, Análise, Conclusão e Referências."
    },
    {
      id: "jur-per-11",
      difficulty: "medio",
      question: "Para Sônia Rovinski, qual é uma diferença central entre a avaliação psicológica clínica e a avaliação psicológica forense (pericial)?",
      options: [
        "Na avaliação forense não se realizam entrevistas clínicas, apenas exames laboratoriais diretos.",
        "Na forense responde-se a demanda legal com postura neutra, checagem multifonte e atenção a vieses.",
        "Na clínica o psicólogo envia o laudo ao Ministério Público; na forense o sigilo é absoluto.",
        "Na forense a aliança empática terapêutica substitui a necessidade de triangular informações."
      ],
      correctIndex: 1,
      explanation: "Rovinski distingue claramente ambos os enquadres: enquanto a clínica foca aliança terapêutica e cuidado ao sujeito, a perícia forense atende a uma demanda judicial externa com neutralidade técnica, triangulação de múltiplas fontes e atenção a possíveis simulações ou dissimulações."
    },
    {
      id: "jur-per-12",
      difficulty: "medio",
      question: "O que significa 'revitimização' (ou violência institucional secundária) no contexto da Lei nº 13.431/2017?",
      options: [
        "Encaminhamento protetivo da criança ao cuidado em saúde mental no CAPS infantojuvenil.",
        "Aplicação judicial célere de medida protetiva afastando o suposto agressor da residência.",
        "Oferta de suporte socioassistencial continuado à família protetora pela equipe do CREAS.",
        "Sofrimento adicional imposto por repetições de relatos, ambientes hostis ou culpabilização."
      ],
      correctIndex: 3,
      explanation: "A Lei nº 13.431/2017 combate diretamente a violência institucional secundária (revitimização), produzida quando crianças e adolescentes precisam repetir narrativas traumáticas em múltiplos órgãos ou enfrentam posturas culpabilizantes e desprotetivas."
    },
    {
      id: "jur-per-13",
      difficulty: "medio",
      question: "Na Psicologia do Testemunho, por que perguntas fechadas e sugestivas (ex.: 'O suspeito usava um boné vermelho, não era?') comprometem gravemente a confiabilidade de depoimentos, sobretudo de crianças?",
      options: [
        "Porque inserem desinformação pós-evento que distorce a memória mesmo sem intenção de mentir.",
        "Porque prolongam excessivamente a duração da audiência gerando fadiga para o escrevente.",
        "Porque infringem normas gramaticais formais exigidas na lavratura de atas judiciais escritas.",
        "Porque impedem tecnicamente a realização de reconhecimento fotográfico meses depois do fato."
      ],
      correctIndex: 0,
      explanation: "Pelo efeito de desinformação (Loftus), sugestões embutidas em perguntas fechadas podem integrar-se à memória episódica e gerar falsas memórias sinceras; por isso protocolos forenses (como NICHD) priorizam convites abertos e relato livre."
    },
    {
      id: "jur-per-14",
      difficulty: "medio",
      question: "Na técnica da Entrevista Cognitiva (desenvolvida por Geiselman e Fisher) aplicada à Psicologia do Testemunho, qual estratégia auxilia a recuperação mais fiel de memórias sem induzir respostas?",
      options: [
        "Interromper constantemente o depoente para exigir precisão cronológica imediata dos fatos.",
        "Pressionar a testemunha a apontar alguém no alinhamento mesmo quando declara insegurança.",
        "Reinstalar mentalmente o contexto original e estimular relato livre antes de perguntas abertas.",
        "Informar previamente à testemunha os relatos dos demais depoentes para uniformizar o caso."
      ],
      correctIndex: 2,
      explanation: "A Entrevista Cognitiva (Geiselman & Fisher) apoia-se em princípios da psicologia da memória — como reinstalação contextual e relato livre ininterrupto — ampliando detalhes acurados sem aumentar a taxa de erros sugestivos."
    },
    {
      id: "jur-per-15",
      difficulty: "medio",
      question: "Um quesito formulado pelo advogado pergunta se o avaliado 'cometeu o crime de estelionato narrado na denúncia'. Como o perito psicólogo deve responder a esse quesito?",
      options: [
        "Responder afirmativamente se o avaliado mostrar sinais de ansiedade durante a entrevista.",
        "Responder negativamente apoiando-se na postura educada e na escolaridade do periciando.",
        "Deixar o quesito sem resposta alguma no documento para evitar conflito com o advogado.",
        "Esclarecer que extrapola a ciência psicológica, pois apurar autoria penal cabe ao juízo."
      ],
      correctIndex: 3,
      explanation: "Quesitos que solicitam veredito jurídico sobre materialidade ou autoria criminal ultrapassam a competência técnica do psicólogo e devem ser respondidos indicando objetivamente esse limite científico-legal."
    },
    {
      id: "jur-per-16",
      difficulty: "medio",
      question: "O que o CFP destaca sobre a diferença de papel entre o psicólogo que atua na rede de proteção (Escuta Especializada) e o profissional que conduz o Depoimento Especial no Judiciário?",
      options: [
        "Ambos devem produzir provas penais paralelas para acelerar a responsabilização criminal.",
        "Separar o cuidado protetivo na rede da produção de prova no Judiciário, sem inquirição policial.",
        "Somente psicólogos do CREAS podem fazer Depoimento Especial, vedando sua prática em fóruns.",
        "Psicólogos clínicos particulares devem gravar sessões e enviá-las diretamente à delegacia."
      ],
      correctIndex: 1,
      explanation: "O CFP reforça que o psicólogo não é inquiridor policial: preservar a fronteira entre cuidado/proteção na rede (Escuta Especializada) e produção de prova judicial (Depoimento Especial) impede que o atendimento psicossocial se converta em interrogatório."
    },
    {
      id: "jur-per-17",
      difficulty: "dificil",
      question: "Na literatura sobre reconhecimento de pessoas em processos criminais (Psicologia do Testemunho), por que o reconhecimento fotográfico via 'álbum de suspeitos' ou 'show-up' (apresentação isolada de um único suspeito) é altamente criticado?",
      options: [
        "Porque possui margem de erro estatística equivalente à de exames laboratoriais de DNA.",
        "Porque reduz drasticamente o nível subjetivo de confiança relatado pelas testemunhas oculares.",
        "Porque produz erros somente quando realizado com crianças abaixo de seis anos de idade.",
        "Porque induz vieses confirmatórios e falsos reconhecimentos sem alinhamento justo duplo-cego."
      ],
      correctIndex: 3,
      explanation: "Estudos de Psicologia do Testemunho (Wells, Stein, Cecconello — acolhidos pelo STJ na revisão do art. 226 do CPP) mostram que 'show-ups' e álbuns informais geram altos índices de falsos reconhecimentos, exigindo alinhamento padronizado (lineup) e condução duplo-cega."
    },
    {
      id: "jur-per-18",
      difficulty: "dificil",
      question: "Segundo a Resolução CFP nº 06/2019, qual item é obrigatório constar no encerramento de documentos psicológicos como o Laudo e o Parecer, além da assinatura e do número do CRP?",
      options: [
        "Número de registro fiscal do juiz e certidão negativa de débitos tributários do periciando.",
        "Ressalva da natureza dinâmica/situacional dos dados e restrição de uso à finalidade informada.",
        "Lista integral dos estímulos e gabaritos de todos os testes psicológicos aplicados no processo.",
        "Declaração expressa de que as conclusões permanecem válidas e imutáveis por toda a vida."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 06/2019 exige explicitar o caráter dinâmico e contextual dos achados psicológicos (e prazo de validade, quando couber), bem como a vedação de utilizar o documento para fins diversos daquele especificado na identificação."
    },
    {
      id: "jur-per-19",
      difficulty: "dificil",
      question: "Ao utilizar testes psicológicos em uma perícia judicial, qual exigência normativa do CFP é indispensável para garantir validade ética e científica ao Laudo?",
      options: [
        "Usar apenas testes favoráveis no SATEPSI adequados ao contexto, integrados a outras fontes.",
        "Aplicar qualquer escala disponível na internet desde que traduzida livremente ao português.",
        "Basear integralmente a conclusão pericial no escore de um único teste dispensando entrevistas.",
        "Escolher testes antigos desfavoráveis no SATEPSI por serem mais familiares aos magistrados."
      ],
      correctIndex: 0,
      explanation: "Conforme a Resolução CFP nº 31/2022 e o Código de Ética, testes psicológicos utilizados em avaliação pericial devem ter parecer favorável no SATEPSI, adequação normativa à população avaliada e integração com entrevistas e dados contextuais."
    },
    {
      id: "jur-per-20",
      difficulty: "dificil",
      question: "Em Psicologia do Testemunho, qual é a relação empiricamente observada entre o grau de 'confiança subjetiva' expressado por uma testemunha ocular no tribunal e a 'acurácia real' de sua memória meses após o evento?",
      options: [
        "Correlação perfeita: quanto maior a firmeza da testemunha em audiência, maior a veracidade.",
        "Correlação negativa absoluta: testemunhas muito seguras cometem sistematicamente mais erros.",
        "Correlação fraca e inflável por feedbacks pós-evento; alta confiança não assegura precisão.",
        "A confiança depende exclusivamente da escolaridade, imune aos procedimentos policiais prévios."
      ],
      correctIndex: 2,
      explanation: "Estudos de Gary Wells e Elizabeth Loftus comprovam o efeito de feedback confirmatório pós-identificação: elogios ou pistas informais após o reconhecimento inflam artificialmente a certeza subjetiva da testemunha no tribunal sem melhorar a precisão real da memória."
    },
    {
      id: "jur-per-21",
      difficulty: "dificil",
      question: "Na análise crítica sobre a avaliação de alegações de abuso sexual infantil no contexto pericial, qual prática é considerada cientificamente inadequada e eticamente arriscada?",
      options: [
        "Examinar hipóteses alternativas e considerar o nível cognitivo e linguístico da criança.",
        "Concluir pela ocorrência de abuso apenas por traços de desenhos ou listas inespecíficas.",
        "Empregar protocolos de entrevista forense estruturados com perguntas abertas não indutivas.",
        "Explicitar os limites dos achados diferenciando sofrimento emocional de prova jurídica penal."
      ],
      correctIndex: 1,
      explanation: "A literatura forense contemporânea é consensual: não existe 'síndrome' nem sinal isolado patognomônico de abuso sexual infantil. Inferir materialidade delitiva a partir de traços de desenho ou sintomas inespecíficos gera graves erros periciais."
    },
    {
      id: "jur-per-22",
      difficulty: "dificil",
      question: "De acordo com a Resolução CFP nº 06/2019, quando o psicólogo elabora um 'Relatório Psicológico' no âmbito do acompanhamento na rede de proteção (CREAS ou atendimento psicossocial) solicitado pelo Judiciário, como ele se diferencia do Laudo Psicológico?",
      options: [
        "O Relatório Psicológico dispensa assinatura e número de registro profissional no conselho.",
        "O Relatório Psicológico destina-se exclusivamente à atribuição de códigos diagnósticos da CID.",
        "O Relatório Psicológico é comunicado informal que dispensa sigilo e fundamentação técnica.",
        "O Relatório descreve a atuação e encaminhamentos realizados, sem caráter de avaliação pericial."
      ],
      correctIndex: 3,
      explanation: "A Resolução CFP nº 06/2019 distingue claramente o Relatório Psicológico (comunica atuação profissional, intervenções, evolução e encaminhamentos sem finalidade diagnóstica avaliativa) do Laudo Psicológico (resultante de processo estruturado de avaliação psicológica)."
    },
    {
      id: "jur-per-23",
      difficulty: "dificil",
      question: "O que caracteriza o fenômeno da 'simulação' (malingering) versus 'dissimulação' em contextos de avaliação pericial psicológica?",
      options: [
        "Ambas são sempre mecanismos inconscientes equivalentes aos transtornos conversivos clínicos.",
        "Simulação ocorre apenas em Varas de Família e dissimulação restringe-se às Varas Criminais.",
        "Simulação é produzir/exagerar sintomas por ganho; dissimulação é ocultar problemas para parecer apto.",
        "Dissimulação constitui critério legal suficiente para decretar interdição sem perícia técnica."
      ],
      correctIndex: 2,
      explanation: "Na perícia forense, incentivos externos podem motivar tanto simulação (produzir ou amplificar sintomas para benefícios ou inimputabilidade) quanto dissimulação (minimizar dificuldades para parecer mais favorável em guarda), exigindo triangulação de fontes."
    },
    {
      id: "jur-per-24",
      difficulty: "dificil",
      question: "Na regulamentação da Lei nº 13.431/2017 (Decreto nº 9.603/2018), qual garantia é assegurada à criança ou adolescente durante o procedimento de Depoimento Especial?",
      options: [
        "Direito ao silêncio ou de não depor sem condições emocionais, além de informação clara à idade.",
        "Obrigatoriedade legal de acareação presencial face a face com o investigado para validar prova.",
        "Repetição obrigatória do depoimento em três audiências distintas para testar estabilidade mnêmica.",
        "Vedação de gravação audiovisual, admitindo-se somente resumo redigido pelo advogado presente."
      ],
      correctIndex: 0,
      explanation: "A Lei nº 13.431/2017 e o Decreto nº 9.603/2018 asseguram à criança e ao adolescente informação acessível à sua faixa etária, proteção contra contato com o suposto agressor e respeito integral ao direito de permanecer em silêncio."
    }
  ];

  // =========================================================================
  // 3. PSICOLOGIA E DIREITO DE FAMILIA (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  q["jur-teoria-familia-direito"] = [
    {
      id: "jur-fam-01",
      difficulty: "facil",
      question: "No Direito de Família brasileiro atual (Código Civil alterado pela Lei nº 13.058/2014), qual modalidade de guarda é estabelecida como regra geral quando ambos os genitores estão aptos a exercer o poder familiar?",
      options: [
        "Guarda unilateral materna automática até a maioridade.",
        "Guarda alternada obrigatória com troca semanal de escola.",
        "Guarda compartilhada com corresponsabilidade parental.",
        "Guarda institucional provisória supervisionada em fórum."
      ],
      correctIndex: 2,
      explanation: "A Lei nº 13.058/2014 fixou a guarda compartilhada como regra geral quando ambos os pais estão aptos ao poder familiar (ressalvadas exceções protetivas, como risco de violência doméstica), assegurando corresponsabilidade nas decisões sobre os filhos."
    },
    {
      id: "jur-fam-02",
      difficulty: "facil",
      question: "Qual é a principal diferença conceitual entre 'guarda compartilhada' e 'guarda unilateral'?",
      options: [
        "Na compartilhada há gestão conjunta de deveres; na unilateral um exerce e o outro supervisiona.",
        "Na compartilhada o filho troca obrigatoriamente de residência a cada quinze dias sem base fixa.",
        "Na unilateral o genitor não guardião perde o poder familiar e fica isento de pensão alimentícia.",
        "Na compartilhada extingue-se automaticamente o dever de alimentos entre os genitores separados."
      ],
      correctIndex: 0,
      explanation: "Guarda compartilhada refere-se ao exercício conjunto das responsabilidades e decisões parentais (com lar de referência definido no melhor interesse do filho), não se confundindo com guarda alternada nem dispensando alimentos."
    },
    {
      id: "jur-fam-03",
      difficulty: "facil",
      question: "No âmbito das Varas de Família, qual é o objetivo principal do 'estudo psicossocial' realizado por psicólogos e assistentes sociais?",
      options: [
        "Aplicar sanções patrimoniais ao cônjuge considerado culpado pela dissolução do casamento.",
        "Convencer o ex-casal litigante a retomar o vínculo amoroso para preservar o modelo conjugal.",
        "Substituir tecnicamente a representação dos advogados durante as audiências de instrução.",
        "Compreender dinâmicas familiares, vínculos e condições de cuidado para subsidiar o juízo."
      ],
      correctIndex: 3,
      explanation: "O estudo psicossocial investiga vínculos afetivos, rotinas de cuidado, fatores protetivos e eventuais riscos no contexto familiar, fornecendo subsídios técnicos ao magistrado em prol do superior interesse de crianças e adolescentes."
    },
    {
      id: "jur-fam-04",
      difficulty: "facil",
      question: "Qual é o objetivo central da mediação familiar em conflitos de separação e divórcio?",
      options: [
        "Impor uma solução judicial rápida dispensando a escuta das necessidades afetivas das partes.",
        "Facilitar o diálogo para acordos consensuais, distinguindo a conjugalidade da parentalidade.",
        "Conduzir psicoterapia psicanalítica de longa duração com ambos os ex-cônjuges no fórum.",
        "Apurar indícios de infidelidade conjugal para definir percentuais na partilha patrimonial."
      ],
      correctIndex: 1,
      explanation: "A mediação familiar promove protagonismo e comunicação cooperativa entre as partes para construírem acordos sustentáveis, apoiando a separação simbólica entre o fim da conjugalidade e a continuidade do cuidado parental."
    },
    {
      id: "jur-fam-05",
      difficulty: "facil",
      question: "Qual legislação brasileira dispôs especificamente sobre a chamada 'alienação parental' no ordenamento jurídico nacional?",
      options: [
        "Lei nº 12.318/2010.",
        "Lei nº 11.340/2006.",
        "Lei nº 13.146/2015.",
        "Lei nº 12.594/2012."
      ],
      correctIndex: 0,
      explanation: "A Lei nº 12.318/2010 tratou juridicamente da 'alienação parental' no Brasil, sendo alvo de intenso debate técnico-científico e ético pelo CFP e organismos internacionais devido aos riscos de uso punitivo e sem respaldo nosológico."
    },
    {
      id: "jur-fam-06",
      difficulty: "facil",
      question: "Quem cunhou, na década de 1980 nos Estados Unidos, o termo controverso 'Síndrome de Alienação Parental' (SAP)?",
      options: [
        "John Bowlby.",
        "Salvador Minuchin.",
        "Donald Winnicott.",
        "Richard Gardner."
      ],
      correctIndex: 3,
      explanation: "O psiquiatra norte-americano Richard Gardner propôs em 1985 a chamada 'Síndrome de Alienação Parental' (SAP) sem estudos empíricos controlados nem revisão por pares rigorosa — conceito rejeitado pela comunidade científica internacional."
    },
    {
      id: "jur-fam-07",
      difficulty: "facil",
      question: "Qual é o posicionamento atual da Organização Mundial da Saúde (OMS / CID-11) e da Associação Americana de Psiquiatria (DSM-5-TR) em relação à chamada 'Síndrome de Alienação Parental'?",
      options: [
        "Classificam-na como transtorno psiquiátrico infantil grave de base neurobiológica definida.",
        "Não reconhecem a 'Síndrome de Alienação Parental' como transtorno nem diagnóstico válido.",
        "Incluem-na como especificador obrigatório do transtorno de estresse pós-traumático infantil.",
        "Indicam farmacoterapia específica para crianças que expressem resistência durante visitas."
      ],
      correctIndex: 1,
      explanation: "Tanto a APA (DSM-5 / DSM-5-TR) quanto a OMS (que excluiu 'alienação parental' da CID-11) não reconhecem a 'SAP' como transtorno mental nem categoria diagnóstica, por falta de validade científica e risco de prejuízo protetivo."
    },
    {
      id: "jur-fam-08",
      difficulty: "facil",
      question: "Na Psicologia Jurídica aplicada à Família, o que significa diferenciar 'conjugalidade' de 'parentalidade' durante um processo de divórcio?",
      options: [
        "Suspender o convívio dos filhos com a família extensa de ambos os lados após a separação.",
        "Manter os pais morando obrigatoriamente na mesma casa até a maioridade civil dos filhos.",
        "Reconhecer que o fim do vínculo amoroso adulto não extingue deveres e laços de mãe e pai.",
        "Transferir temporariamente a autoridade parental ao Estado enquanto tramita o divórcio."
      ],
      correctIndex: 2,
      explanation: "Diferenciar conjugalidade de parentalidade ajuda ex-parceiros a não arrastarem os filhos para as mágoas do rompimento amoroso, reduzindo triangulações e preservando a continuidade dos cuidados parentais."
    },
    {
      id: "jur-fam-09",
      difficulty: "medio",
      question: "Qual crítica central o Conselho Federal de Psicologia (CFP) e entidades de direitos humanos dirigem ao conceito de 'Síndrome de Alienação Parental' e ao uso punitivo da Lei nº 12.318/2010?",
      options: [
        "Alegam que a legislação deveria impor prisão perpétua automática diante de atrasos em visitas.",
        "Apontam que a síndrome é validada pela OMS, porém insuficientemente estudada nos fóruns.",
        "Afirmam que o texto legal proíbe psicólogos jurídicos de entrevistarem crianças em litígio.",
        "Falta de base científica, patologização de conflitos e risco de silenciar denúncias de violência."
      ],
      correctIndex: 3,
      explanation: "Notas Técnicas do CFP e relatórios da ONU destacam que o rótulo 'SAP' carece de validade científica, reduz conflitos relacionais complexos a um diagnóstico inexistente e é frequentemente usado para desqualificar denúncias de violência doméstica ou abuso sexual."
    },
    {
      id: "jur-fam-10",
      difficulty: "medio",
      question: "Com a alteração do Código Civil pela Lei nº 14.713/2023, em qual situação a guarda compartilhada NÃO deve ser aplicada, mesmo que ambos os genitores tenham condições materiais?",
      options: [
        "Quando há diferença significativa entre a renda mensal declarada por cada um dos genitores.",
        "Quando houver elementos que evidenciem probabilidade de risco de violência doméstica/familiar.",
        "Quando os genitores professam religiões distintas quanto à educação moral das crianças.",
        "Sempre que a criança envolvida no processo de separação tiver idade inferior a sete anos."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 14.713/2023 alterou o art. 1.584 do Código Civil para vedar expressamente a guarda compartilhada quando existirem elementos que evidenciem probabilidade de risco de violência doméstica ou familiar, priorizando proteção."
    },
    {
      id: "jur-fam-11",
      difficulty: "medio",
      question: "Na prática da mediação familiar, em qual cenário o procedimento é tecnicamente contraindicado pelos manuais de Psicologia Jurídica e normativas de proteção?",
      options: [
        "Quando ex-cônjuges divergem sobre divisão de férias escolares e datas festivas dos filhos.",
        "Quando o ex-casal concorda com a separação mas necessita organizar a rotina de convivência.",
        "Quando há violência doméstica ativa, coação ou forte assimetria de poder que impede segurança.",
        "Quando a ruptura conjugal ocorreu recentemente e ainda há tristeza esperada pelo luto."
      ],
      correctIndex: 2,
      explanation: "Mediação exige voluntariedade, equilíbrio mínimo de poder e segurança física/psíquica. Em contextos de violência doméstica ativa ou coerção, colocar vítima e agressor frente a frente produz revitimização e risco concreto."
    },
    {
      id: "jur-fam-12",
      difficulty: "medio",
      question: "Em uma disputa judicial de guarda, uma criança de 10 anos demonstra forte resistência em conviver com um dos genitores. Qual postura técnica é mais adequada ao psicólogo perito no estudo psicossocial?",
      options: [
        "Investigar múltiplas hipóteses (violência, vínculos, litígio, lealdade) sem presumir 'SAP'.",
        "Diagnosticar de pronto 'Síndrome de Alienação Parental' propondo reversão súbita da guarda.",
        "Desconsiderar completamente o relato da criança por presumi-la manipulável em disputas.",
        "Solicitar condução coercitiva da criança por força policial para cumprir visitas semanais."
      ],
      correctIndex: 0,
      explanation: "A recusa ou resistência de uma criança ao convívio parental é multideterminada — podendo refletir medo legítimo, violência, negligência, distanciamento prévio ou conflito de lealdade — exigindo análise contextual rigorosa sem rótulos apriorísticos."
    },
    {
      id: "jur-fam-13",
      difficulty: "medio",
      question: "Na visão de Leila Maria Torraca de Brito sobre o trabalho do psicólogo nas Varas de Família, qual é o papel da escuta de crianças e adolescentes em processos de guarda e convivência?",
      options: [
        "Transferir à criança o peso e a culpa de decidir definitivamente com qual genitor morará.",
        "Garantir o direito de ser ouvida como sujeito sem colocá-la no papel de juíza dos pais.",
        "Dispensar entrevistas com adultos baseando o estudo psicossocial só na preferência infantil.",
        "Vedar qualquer modalidade de escuta de crianças e adolescentes antes dos dezesseis anos."
      ],
      correctIndex: 1,
      explanation: "Em consonância com o ECA e a Convenção da ONU sobre os Direitos da Criança, ouvir a criança reconhece sua condição de sujeito de direitos, mas com manejo técnico que a proteja de assumir culpa decisória ou conflitos de lealdade."
    },
    {
      id: "jur-fam-14",
      difficulty: "medio",
      question: "O conceito de 'multiparentalidade' e 'filiação socioafetiva', reconhecido pelo Supremo Tribunal Federal (STF) no Brasil, impacta a atuação do psicólogo nas Varas de Família porque:",
      options: [
        "Reconhece valor jurídico próprio ao cuidado socioafetivo, podendo coexistir com o biológico.",
        "Estabelece que apenas laços confirmados por exame de DNA têm relevância em estudos técnicos.",
        "Proíbe que padrastos ou madrastas sejam ouvidos durante os estudos psicossociais familiares.",
        "Restringe o reconhecimento de guarda compartilhada às famílias nucleares heteroafetivas."
      ],
      correctIndex: 0,
      explanation: "O STF (Tema 622) consolidou que a paternidade/maternidade socioafetiva não exclui a biológica, admitindo a multiparentalidade sem hierarquia — reforçando a centralidade dos vínculos concretos de afeto e cuidado na avaliação psicossocial."
    },
    {
      id: "jur-fam-15",
      difficulty: "medio",
      question: "Na literatura psicológica sobre divórcio litigioso, o que caracteriza o 'conflito de lealdade' vivenciado pelos filhos?",
      options: [
        "Preferência cotidiana da criança por atividades lúdicas disponíveis em apenas um dos lares.",
        "Recusa administrativa da escola em disponibilizar boletins escolares para ambos os genitores.",
        "Alteração neurobiológica hereditária ativada automaticamente após divórcios consensuais.",
        "Sofrimento infantil ao sentir que amar um genitor trai ou fere o outro em triangulações."
      ],
      correctIndex: 3,
      explanation: "Quando pais litigantes colocam o filho como mensageiro, espião ou aliado contra o ex-cônjuge (triangulação), a criança experimenta angústia intensa e conflito de lealdade, prejudicando seu desenvolvimento emocional."
    },
    {
      id: "jur-fam-16",
      difficulty: "medio",
      question: "O que diferencia a 'guarda compartilhada' da chamada 'guarda alternada' na perspectiva do desenvolvimento infantil e do Direito de Família brasileiro?",
      options: [
        "A guarda alternada é a regra obrigatória na Lei nº 13.058/2014 dispensando residência fixa.",
        "Na guarda alternada apenas um genitor toma todas as decisões médicas e escolares no ano.",
        "Na compartilhada há gestão conjunta e lar de referência; na alternada o poder e a casa mudam.",
        "Não existe diferença jurídica ou psicológica relevante entre os dois arranjos de guarda."
      ],
      correctIndex: 2,
      explanation: "Enquanto a guarda compartilhada mantém corresponsabilidade contínua e estabilidade de residência de referência, a guarda alternada fragmenta o poder decisório exclusivo e a rotina em blocos temporais, sendo geralmente desaconselhada pela instabilidade."
    },
    {
      id: "jur-fam-17",
      difficulty: "dificil",
      question: "Ao redigir um Laudo Psicológico em ação de guarda na qual uma das partes alega 'alienação parental', qual procedimento respeita integralmente a Resolução CFP nº 06/2019 e as Notas Técnicas do CFP?",
      options: [
        "Descrever dinâmicas, fatores de proteção/risco e necessidades infantis sem usar o rótulo 'SAP'.",
        "Inserir no laudo código diagnóstico da 'Síndrome de Alienação Parental' na CID-11 como prova.",
        "Entrevistar somente o genitor autor da ação e concluir pela incapacidade parental do outro.",
        "Indicar corte imediato do convívio materno diante de qualquer denúncia ainda não julgada."
      ],
      correctIndex: 0,
      explanation: "O CFP recomenda descrever com precisão científica os comportamentos observados, vínculos, riscos e recursos protetivos da rede familiar, abstendo-se de empregar o constructo sem validação científica 'SAP' como diagnóstico."
    },
    {
      id: "jur-fam-18",
      difficulty: "dificil",
      question: "Por que a doutrina crítica em Psicologia Jurídica e estudos de gênero apontam o fenômeno do 'uso gendrado' das acusações de alienação parental nos tribunais?",
      options: [
        "Porque homens são legalmente impedidos de acionar o Judiciário com base na Lei 12.318/2010.",
        "Porque a norma jurídica aplica-se exclusivamente a ex-cônjuges que não possuem filhos comuns.",
        "Porque estudos mostram recair sobretudo sobre mães que denunciam violência, com risco à guarda.",
        "Porque apenas psicólogas mulheres detêm autorização normativa para atuar em Varas de Família."
      ],
      correctIndex: 2,
      explanation: "Pesquisas nacionais e relatórios da ONU (Relatoria Especial sobre Violência contra Mulheres e Meninas, 2023) mostram que acusações de alienação parental são frequentemente manejadas contra mães que denunciam violência doméstica ou abuso sexual, podendo expor crianças a risco."
    },
    {
      id: "jur-fam-19",
      difficulty: "dificil",
      question: "Nas Varas de Família, qual é o posicionamento técnico do psicólogo diante de uma determinação judicial para realizar 'visitas assistidas' ou 'convivência monitorada'?",
      options: [
        "Converter o espaço de convivência assistida em interrogatório sigiloso da criança atendida.",
        "Reconhecer caráter excepcional e provisório focado na segurança infantil, sem papel policial.",
        "Prorrogar indefinidamente a convivência monitorada por anos sem reavaliar os riscos reais.",
        "Executar visitas assistidas sem preparo emocional prévio da criança nem clareza de objetivos."
      ],
      correctIndex: 1,
      explanation: "A convivência assistida deve ser excepcional, temporária e voltada à proteção física e afetiva da criança, com preparo adequado e reavaliação contínua de segurança — sem reduzir o psicólogo a mero vigilante policial."
    },
    {
      id: "jur-fam-20",
      difficulty: "dificil",
      question: "Em um estudo psicossocial de família reconstituída com intenso litígio, qual postura metodológica demonstra maior rigor científico e ético segundo Sidney Shine e Sônia Rovinski?",
      options: [
        "Aplicar um único teste projetivo isolado para decidir qual genitor tem personalidade superior.",
        "Fundamentar o laudo apenas no relato do genitor que exibiu maior calma na primeira entrevista.",
        "Emitir veredito técnico sobre quem detém razão jurídica na disputa pela partilha de bens.",
        "Usar abordagem multimétodo e multifonte (entrevistas, lúdico, escola e autos) sem reducionismos."
      ],
      correctIndex: 3,
      explanation: "Rovinski e Shine defendem a triangulação multimétodo e multifonte — articulando entrevistas individuais e conjuntas quando indicadas, observação vincular/lúdica, contatos institucionais pertinentes (como escola) e leitura crítica dos autos."
    },
    {
      id: "jur-fam-21",
      difficulty: "dificil",
      question: "Na perspectiva sistêmica e psicossocial aplicada às Varas de Família, como se explica o fenômeno da 'perpetuação do litígio' pós-divórcio?",
      options: [
        "Exclusivamente pela sobrecarga burocrática e lentidão administrativa dos cartórios judiciais.",
        "Pela presença obrigatória de transtorno psicótico crônico em ao menos um dos ex-cônjuges.",
        "Pela ausência de representação técnica por advogados particulares durante o processo inicial.",
        "Pelo luto conjugal não elaborado, em que a batalha judicial mantém deslocadamente o vínculo."
      ],
      correctIndex: 3,
      explanation: "Na leitura sistêmica e psicodinâmica, litígios intermináveis sobre detalhes mínimos da convivência frequentemente expressam dificuldade em elaborar o luto da separação: o conflito judicial perpetua o vínculo conjugal à custa do bem-estar dos filhos."
    },
    {
      id: "jur-fam-22",
      difficulty: "dificil",
      question: "Qual distinção fundamental deve ser mantida pelo psicólogo que atua como mediador judicial em relação ao psicólogo perito no mesmo processo de família?",
      options: [
        "O mediador pode anexar ao laudo pericial todas as confidências colhidas nas sessões conjuntas.",
        "Funções incompatíveis no mesmo caso: o sigilo da mediação impede atuar depois como perito.",
        "O perito judicial não pode acessar os autos, enquanto o mediador tem autoridade para sentenciar.",
        "O mediador tem o dever técnico de diagnosticar clinicamente ambos os pais ao fim da sessão."
      ],
      correctIndex: 1,
      explanation: "Pelo art. 166 do CPC/2015, pela Lei de Mediação (Lei nº 13.140/2015) e pelo Código de Ética, a confidencialidade da mediação veda categoricamente que o mediador atue como perito ou testemunha no mesmo conflito."
    },
    {
      id: "jur-fam-23",
      difficulty: "dificil",
      question: "Sobre o conceito de 'abandono afetivo' debatido no Direito de Família e na Psicologia Jurídica, qual contribuição técnica é eticamente compatível com o saber psicológico?",
      options: [
        "Analisar impactos psíquicos da negligência no cuidado, distinguindo dever de cuidar de impor afeto.",
        "Estipular tabela financeira exata correspondendo a cada demonstração de carinho omitida.",
        "Assegurar ao magistrado que a indenização monetária restaurará espontaneamente o amor filial.",
        "Sustentar que somente a inadimplência da pensão alimentícia gera dano emocional na infância."
      ],
      correctIndex: 0,
      explanation: "A Psicologia esclarece que o sentimento de amor não se impõe por sentença judicial, mas o dever objetivo de cuidado, proteção e responsabilidade parental é exigível e sua omissão persistente produz efeitos psicossociais relevantes."
    },
    {
      id: "jur-fam-24",
      difficulty: "dificil",
      question: "Um juiz solicita ao psicólogo da Vara de Família que avalie a possibilidade de 'reversão imediata da guarda' de uma criança de 6 anos devido a impasses de convivência entre os pais. Qual princípio técnico-ético deve nortear a análise?",
      options: [
        "Priorizar a sanção exemplar do genitor que atrasou entregas, sem ponderar o impacto infantil.",
        "Endossar automaticamente a reversão sem escutar a criança nem mapear sua rotina e rede.",
        "Priorizar o superior interesse da criança, pesando danos de ruptura brusca frente a ações graduais.",
        "Sugerir acolhimento institucional imediato em abrigo como medida pedagógica contra os pais."
      ],
      correctIndex: 2,
      explanation: "A guarda jamais deve ser usada como instrumento punitivo contra um dos adultos às custas da estabilidade emocional do filho; o critério soberano é o superior interesse da criança e a proteção de vínculos seguros."
    }
  ];

  // =========================================================================
  // 4. CRIMINOLOGIA CRITICA, PRISAO E JUSTICA RESTAURATIVA (24: 8F / 8M / 8D)
  // =========================================================================
  q["jur-teoria-criminologia"] = [
    {
      id: "jur-crim-01",
      difficulty: "facil",
      question: "Qual paradigma criminológico desloca o foco das 'causas biológicas ou individuais do criminoso' para os processos sociais, políticos e institucionais de criminalização e seletividade penal?",
      options: [
        "Antropologia Criminal Positivista clássica.",
        "Frenologia Forense determinista do século XIX.",
        "Determinismo Genético Penal contemporâneo.",
        "Criminologia Crítica histórico-social."
      ],
      correctIndex: 3,
      explanation: "A Criminologia Crítica (Alessandro Baratta; no Brasil, Vera Malaguti Batista e Nilo Batista) rompe com o positivismo lombrosiano, analisando o crime e a punição como construções políticas marcadas pela seletividade penal."
    },
    {
      id: "jur-crim-02",
      difficulty: "facil",
      question: "O que propõe a Teoria do Etiquetamento (Labeling Approach), associada a autores como Howard Becker e Erving Goffman?",
      options: [
        "Que a conduta desviante é determinada biologicamente por traços anatômicos cranianos.",
        "Que o desvio decorre de rotulação social por instâncias de controle que gera estigma.",
        "Que todas as pessoas que infringem normas penais recebem tratamento estatal idêntico.",
        "Que penas privativas de liberdade mais severas extinguem definitivamente a reincidência."
      ],
      correctIndex: 1,
      explanation: "Para o Labeling Approach (Howard Becker; Edwin Lemert), o desvio não é essência natural do ato, mas produto da rotulação seletiva por agências de controle — gerando estigma e desvio secundário que dificultam a reintegração."
    },
    {
      id: "jur-crim-03",
      difficulty: "facil",
      question: "O que significa o conceito de 'seletividade penal' amplamente discutido na Criminologia Crítica brasileira?",
      options: [
        "O sistema penal recai de forma desigual sobre grupos vulneráveis por classe, raça e território.",
        "A escolha meritocrática de magistrados criminais por meio de concursos públicos de títulos.",
        "A faculdade legal de a pessoa condenada escolher em qual presídio estadual cumprirá pena.",
        "O instrumento psicométrico padronizado utilizado na seleção de policiais penais concursados."
      ],
      correctIndex: 0,
      explanation: "Estatísticas do sistema prisional brasileiro comprovam a seletividade penal: embora ilícitos ocorram em todas as classes, o encarceramento recai majoritariamente sobre jovens negros, periféricos e de baixa escolaridade."
    },
    {
      id: "jur-crim-04",
      difficulty: "facil",
      question: "Quem é amplamente reconhecido como um dos principais pioneiros e teóricos mundiais da Justiça Restaurativa, autor de obras como 'Trocando as Lentes'?",
      options: [
        "Cesare Lombroso.",
        "Burrhus Skinner.",
        "Howard Zehr.",
        "Sigmund Freud."
      ],
      correctIndex: 2,
      explanation: "Em 'Trocando as Lentes' (1990), Howard Zehr sistematizou os princípios da Justiça Restaurativa, propondo deslocar o olhar retributivo focado no castigo para o reconhecimento de danos, necessidades e responsabilização reparadora."
    },
    {
      id: "jur-crim-05",
      difficulty: "facil",
      question: "Qual é o foco central da Justiça Restaurativa em contraposição ao modelo tradicional da Justiça Retributiva?",
      options: [
        "Ampliar o período de isolamento celular disciplinar restringindo visitas da rede familiar.",
        "Reconhecer danos às vítimas e relações, promovendo responsabilização, diálogo e reparação.",
        "Substituir garantias do devido processo legal por sanções rápidas aplicadas pela comunidade.",
        "Afastar a vítima do procedimento para evitar que suas necessidades influenciem a decisão."
      ],
      correctIndex: 1,
      explanation: "Enquanto a justiça retributiva centra-se em qual lei foi quebrada e qual pena aplicar, a Justiça Restaurativa (Zehr) foca quem foi ferido, quais são suas necessidades e como responsabilizar ativamente o ofensor na reparação possível."
    },
    {
      id: "jur-crim-06",
      difficulty: "facil",
      question: "Qual legislação brasileira estabeleceu a participação do psicólogo na Comissão Técnica de Classificação (CTC) no sistema prisional?",
      options: [
        "Lei Maria da Penha (Lei nº 11.340/2006).",
        "Estatuto da Pessoa Idosa (Lei nº 10.741/2003).",
        "Lei de Execução Penal (Lei nº 7.210/1984).",
        "Código de Defesa do Consumidor (Lei nº 8.078/1990)."
      ],
      correctIndex: 2,
      explanation: "A Lei de Execução Penal (LEP — Lei nº 7.210/1984) inseriu formalmente o psicólogo no sistema penitenciário integrando a Comissão Técnica de Classificação (CTC), voltada à individualização do acompanhamento penal."
    },
    {
      id: "jur-crim-07",
      difficulty: "facil",
      question: "No estudo de Erving Goffman sobre prisões e manicômios, qual conceito descreve estabelecimentos fechados nos quais a vida cotidiana é rigidamente controlada, levando à 'mortificação do eu'?",
      options: [
        "Comunidades terapêuticas abertas.",
        "Redes de atenção psicossocial.",
        "Associações civis democráticas.",
        "Instituições totais fechadas."
      ],
      correctIndex: 3,
      explanation: "Em 'Manicômios, Prisões e Conventos' (1961), Erving Goffman definiu instituições totais como espaços fechados e administrados que rompem a separação entre morar, trabalhar e descansar, despojando o sujeito de seus papéis civis ('mortificação do eu')."
    },
    {
      id: "jur-crim-08",
      difficulty: "facil",
      question: "Na atuação do psicólogo no sistema prisional orientada pelos Direitos Humanos, qual objetivo está alinhado às diretrizes do Conselho Federal de Psicologia (CFP)?",
      options: [
        "Promover saúde mental, escuta, vínculos familiares e dignidade, combatendo tortura e estigma.",
        "Conduzir interrogatórios disciplinares para obter confissões ou delações dentro das galerias.",
        "Emitir pareceres sistematicamente contrários à progressão de regime para conter a soltura.",
        "Classificar apenados como 'irrecuperáveis' apoiando-se em traços físicos e antecedentes."
      ],
      correctIndex: 0,
      explanation: "As Referências Técnicas do CREPOP/CFP para atuação no sistema prisional orientam o trabalho pela defesa dos direitos humanos, atenção integral à saúde mental (PNAISP/SUS), fortalecimento de laços familiares e redução dos danos do cárcere."
    },
    {
      id: "jur-crim-09",
      difficulty: "medio",
      question: "Qual é o principal fundamento técnico e ético do posicionamento crítico do CFP em relação ao chamado 'exame criminológico' voltado a prever 'periculosidade' e reincidência?",
      options: [
        "Faltam métodos válidos para prever delitos futuros e 'periculosidade' patologiza e estigmatiza.",
        "A recusa decorre apenas da extensão burocrática exigida na redação dos laudos prisionais.",
        "O CFP sustenta que a aplicação de escalas psicológicas prisionais cabe à polícia penal.",
        "A ciência psicológica pressupõe que condutas humanas são imutáveis desde a primeira infância."
      ],
      correctIndex: 0,
      explanation: "O CFP critica eticamente o caráter preditivo-punitivo do exame criminológico porque a Psicologia não dispõe de instrumentos cientificamente válidos para prever com certeza futura reincidência, e o rótulo de 'periculosidade' viola a dignidade e a mutabilidade do sujeito."
    },
    {
      id: "jur-crim-10",
      difficulty: "medio",
      question: "O que o conceito de 'prisionização' (descrito originalmente por Donald Clemmer e retomado pela Psicologia Prisional) designa?",
      options: [
        "A construção arquitetônica de novas penitenciárias federais de segurança máxima no país.",
        "A concessão judicial de livramento condicional antes do cumprimento integral da sentença.",
        "A assimilação progressiva de códigos e hábitos da cultura carcerária, dificultando o retorno.",
        "A garantia legal de acesso do apenado a cursos profissionalizantes fora da unidade penal."
      ],
      correctIndex: 2,
      explanation: "Donald Clemmer descreveu a prisionização como a absorção gradual das normas informais, linguagem e estratégias defensivas do cárcere — processo adaptativo que fragiliza a autonomia e dificulta a reintegração à vida em liberdade."
    },
    {
      id: "jur-crim-11",
      difficulty: "medio",
      question: "Na análise de Michel Foucault em 'Vigiar e Punir', qual transformação histórica caracteriza o surgimento da prisão moderna e dos saberes 'psi' articulados ao sistema penal?",
      options: [
        "O fim definitivo de qualquer modalidade estatal de vigilância sobre corpos e condutas civis.",
        "A retomada dos suplícios públicos em praça aberta como principal estratégia de controle penal.",
        "A substituição formal dos juízes de direito por psicólogos clínicos nas varas criminais.",
        "Passagem do suplício corporal para disciplina e exame, julgando não só o ato, mas a 'alma'."
      ],
      correctIndex: 3,
      explanation: "Em 'Vigiar e Punir' (1975), Foucault mostra como a sociedade disciplinar desloca a punição do espetáculo sobre o corpo para tecnologias de vigilância, normalização e exame que fabricam o 'delinquente' convocando saberes médico-psicológicos."
    },
    {
      id: "jur-crim-12",
      difficulty: "medio",
      question: "Quais impactos predominantes o encarceramento em massa e a superlotação prisional exercem sobre a saúde mental das pessoas privadas de liberdade no Brasil?",
      options: [
        "Induzem remissão espontânea de quadros depressivos e do uso problemático de substâncias.",
        "Agravam ansiedade, depressão, TEPT, autoagressão e risco de suicídio sob violência e isolamento.",
        "Não geram repercussões psicológicas mensuráveis, restringindo-se ao desgaste físico imediato.",
        "Eliminam completamente o consumo de substâncias psicoativas no interior das unidades penais."
      ],
      correctIndex: 1,
      explanation: "Superlotação, insalubridade, violência institucional e ruptura de vínculos tornam a prisão potente produtora de adoecimento mental — demandando atenção integral via SUS (PNAISP/RAPS) e políticas de redução do encarceramento."
    },
    {
      id: "jur-crim-13",
      difficulty: "medio",
      question: "Na implementação brasileira da Justiça Restaurativa (estimulada pela Resolução CNJ nº 225/2016), qual requisito ético é indispensável para a realização de círculos restaurativos?",
      options: [
        "Obrigação formal de a vítima perdoar o ofensor sob pena de arquivamento punitivo da ação.",
        "Condução exclusiva do círculo pelo representante do Ministério Público titular da denúncia.",
        "Voluntariedade informada, confidencialidade, responsabilização e segurança contra revitimização.",
        "Vedação da presença de familiares ou membros da rede comunitária apoiadores das partes."
      ],
      correctIndex: 2,
      explanation: "A Resolução CNJ nº 225/2016 e os princípios internacionais da ONU exigem adesão estritamente voluntária, confidencialidade, imparcialidade dos facilitadores, responsabilização e proteção efetiva à segurança emocional e física dos participantes."
    },
    {
      id: "jur-crim-14",
      difficulty: "medio",
      question: "Qual é o objetivo da Política Nacional de Atenção Integral à Saúde das Pessoas Privadas de Liberdade no Sistema Prisional (PNAISP)?",
      options: [
        "Encaminhar todos os detentos em sofrimento psíquico para manicômios judiciários perpétuos.",
        "Limitar a assistência à saúde carcerária apenas a emergências cirúrgicas de risco imediato.",
        "Autorizar agentes penitenciários a prescreverem psicofármacos em substituição às equipes.",
        "Garantir acesso universal e integral de pessoas presas ao SUS, incluindo saúde mental na RAPS."
      ],
      correctIndex: 3,
      explanation: "A PNAISP integra as unidades prisionais à rede do SUS e da RAPS, afirmando que a privação de liberdade restringe o direito de ir e vir, mas jamais suspende o direito constitucional à saúde integral e ao cuidado em saúde mental."
    },
    {
      id: "jur-crim-15",
      difficulty: "medio",
      question: "No Brasil, como a Lei da Reforma Psiquiátrica (Lei nº 10.216/2001) e a Resolução CNJ nº 487/2023 (Política Antimanicomial do Poder Judiciário) reconfiguram o tratamento da pessoa com transtorno mental em conflito com a lei?",
      options: [
        "Propõem superar manicômios judiciários (HCTPs), priorizando cuidado em liberdade na RAPS/SUS.",
        "Determinam ampliar vagas em manicômios judiciários para internações por prazo indeterminado.",
        "Retiram da pessoa com transtorno mental em conflito com a lei o direito à defesa técnica.",
        "Substituem progressivamente os CAPS territoriais por alas psiquiátricas em presídios fechados."
      ],
      correctIndex: 0,
      explanation: "Alinhada à Lei nº 10.216/2001 e à Convenção da ONU, a Resolução CNJ nº 487/2023 instituiu a Política Antimanicomial do Poder Judiciário, prevendo interdição/fechamento progressivo dos HCTPs e cuidado singular na RAPS/SUS."
    },
    {
      id: "jur-crim-16",
      difficulty: "medio",
      question: "Por que a Psicologia Jurídica crítica alerta que o termo 'ressocialização' (frequentemente usado na execução penal) contém contradições estruturais?",
      options: [
        "Porque pessoas presas perdem a capacidade cognitiva básica de aprender ofícios profissionais.",
        "Pelo paradoxo de preparar para a liberdade isolando sujeitos frequentemente já excluídos antes.",
        "Porque a Lei de Execução Penal proíbe expressamente trabalho e escolarização em presídios.",
        "Porque o conceito jurídico de ressocialização aplica-se somente a crimes de pessoas jurídicas."
      ],
      correctIndex: 1,
      explanation: "Alessandro Baratta e a Psicologia Prisional crítica apontam a contradição de tentar 'educar para a liberdade' num ambiente dessocializador, ignorando que muitos apenados nunca foram plenamente incluídos em direitos básicos — preferindo 'reintegração social'."
    },
    {
      id: "jur-crim-17",
      difficulty: "dificil",
      question: "No debate envolvendo a Resolução CFP nº 12/2011 e as mudanças legislativas recentes sobre o exame criminológico (Lei nº 14.843/2024), qual dilema central atravessa a atuação do psicólogo prisional?",
      options: [
        "A definição administrativa da cor de tinta obrigatória na assinatura de relatórios prisionais.",
        "Atender demandas legais de avaliação recusando juízos deterministas sobre 'periculosidade'.",
        "A obrigatoriedade de o psicólogo prisional portar equipamento letal durante entrevistas clínicas.",
        "A vedação normativa de realizar entrevistas com familiares de pessoas em privação de liberdade."
      ],
      correctIndex: 1,
      explanation: "Mesmo diante de reformas legais que ampliam a exigência judicial do exame criminológico, o psicólogo mantém o compromisso ético-científico de recusar rótulos deterministas de 'periculosidade', situando sua análise no presente, nos vínculos e nas condições concretas de reintegração."
    },
    {
      id: "jur-crim-18",
      difficulty: "dificil",
      question: "Em Criminologia Crítica, qual é a diferença entre 'criminalização primária' e 'criminalização secundária' (conceitos sistematizados por Eugenio Raúl Zaffaroni)?",
      options: [
        "Primária aplica-se apenas a réus sem antecedentes; secundária refere-se a réus reincidentes.",
        "Primária ocorre somente na justiça federal; secundária ocorre nas varas criminais estaduais.",
        "Primária compete aos psicólogos jurídicos; secundária compete aos assistentes sociais forenses.",
        "Primária é definir crimes na lei; secundária é a ação concreta e seletiva de polícia e Justiça."
      ],
      correctIndex: 3,
      explanation: "Eugenio Raúl Zaffaroni distingue o programa legislativo abstrato que define delitos (criminalização primária) da ação concreta das agências punitivas (criminalização secundária), estruturalmente incapaz de punir tudo e por isso profundamente seletiva."
    },
    {
      id: "jur-crim-19",
      difficulty: "dificil",
      question: "A Psicologia Jurídica e a Criminologia Feminista destacam especificidades do encarceramento feminino no Brasil. Qual aspecto é central nessa análise?",
      options: [
        "Mulheres presas respondem majoritariamente por crimes patrimoniais violentos de grande porte.",
        "Unidades femininas recebem volume muito maior de visitas afetivas que penitenciárias masculinas.",
        "Estrutura prisional androcêntrica ignora maternidade, saúde reprodutiva, abandono e vulnerabilidade.",
        "A legislação brasileira proíbe substituir prisão preventiva por domiciliar para mães de crianças."
      ],
      correctIndex: 2,
      explanation: "O encarceramento feminino brasileiro evidencia forte interseção de gênero, raça e pobreza (predomínio de delitos sem violência ligados a drogas), abandono familiar acentuado e desatenção à maternidade — motivando marcos como o HC coletivo 143.641 do STF (prisão domiciliar)."
    },
    {
      id: "jur-crim-20",
      difficulty: "dificil",
      question: "Qual crítica a Criminologia Crítica e a Psicologia Social dirigem ao uso de instrumentos atuariais ou escalas de 'risco de reincidência' (como escores de psicopatia) para fundamentar manutenção de prisão ou agravamento penal?",
      options: [
        "Convertem exclusões sociais prévias em 'risco individual', mascarando seletividade de ciência.",
        "Alcançam 100% de acerto preditivo futuro, mas geram custos financeiros excessivos ao Judiciário.",
        "São questionados apenas por barreiras linguísticas na tradução dos manuais para o português.",
        "Favorecem indevidamente a liberação imediata de autores de crimes violentos de alto impacto."
      ],
      correctIndex: 0,
      explanation: "Escalas atuariais frequentemente pontuam pobreza, baixa escolaridade, moradia precária e histórico institucional como 'fatores de risco', reciclando desigualdades raciais e de classe sob aparência neutra de estatística preditiva."
    },
    {
      id: "jur-crim-21",
      difficulty: "dificil",
      question: "Na análise crítica sobre a Justiça Restaurativa aplicada no Brasil, qual cautela é apontada por pesquisadores para evitar sua desvirtuação?",
      options: [
        "Restringir o emprego de círculos restaurativos exclusivamente a infrações leves de trânsito.",
        "Impedir que profissionais de Psicologia atuem como facilitadores de práticas restaurativas.",
        "Evitar alargamento da rede punitiva ('net-widening') ou reconciliações forçadas em violência.",
        "Substituir a voluntariedade inicial por comparecimento obrigatório sob ameaça de prisão."
      ],
      correctIndex: 2,
      explanation: "Pesquisadores alertam contra o 'net-widening' (usar a Justiça Restaurativa para expandir controle penal sobre casos que nem seriam judicializados) e contra forçar encontros em relações violentas assimétricas, o que violaria seus princípios."
    },
    {
      id: "jur-crim-22",
      difficulty: "dificil",
      question: "Como se articulam a 'medida de segurança' prevista no Código Penal brasileiro e o conceito jurídico-psiquiátrico de 'cessação de periculosidade', alvo de forte crítica da Psicologia Jurídica e da Reforma Psiquiátrica?",
      options: [
        "Atrelar a soltura à 'cessação de periculosidade' gerou internações quase perpétuas antimanicomiais.",
        "A medida de segurança tem limite máximo legal de trinta dias em qualquer delito praticado.",
        "O conceito de 'periculosidade' integra oficialmente os critérios nosológicos atuais da CID-11.",
        "A cessação de periculosidade é definida por sorteio administrativo dispensando equipe técnica."
      ],
      correctIndex: 0,
      explanation: "Historicamente, vincular a desinternação à prova impossível de 'cessação de periculosidade' transformou medidas de segurança em prisões perpétuas disfarçadas de tratamento em HCTPs — lógica hoje superada pela Lei 10.216/2001 e Res. CNJ 487/2023."
    },
    {
      id: "jur-crim-23",
      difficulty: "dificil",
      question: "No trabalho psicológico com egressos do sistema prisional e seus familiares, qual abordagem mostra maior consistência técnica na perspectiva da reintegração social?",
      options: [
        "Restringir a intervenção a palestras morais individuais sem articulação com políticas públicas.",
        "Acolhimento psicossocial, combate ao estigma e acesso a direitos (ex.: Escritórios Sociais).",
        "Orientar o egresso a romper definitivamente os laços familiares para recomeçar isoladamente.",
        "Manter vigilância psicológica compulsória vitalícia enviando relatórios diários à delegacia."
      ],
      correctIndex: 1,
      explanation: "A reintegração efetiva exige menos tutela moral e mais suporte psicossocial voluntário, enfrentamento do estigma pós-cárcere e articulação intersetorial de documentação, saúde, moradia e trabalho (como nos Escritórios Sociais do CNJ)."
    },
    {
      id: "jur-crim-24",
      difficulty: "dificil",
      question: "Na visão da Criminologia Crítica de Vera Malaguti Batista sobre o Brasil, qual relação histórica existe entre o passado escravocrata e o funcionamento contemporâneo do sistema penal?",
      options: [
        "A abolição de 1888 superou imediatamente o racismo institucional nas agências policiais e fóruns.",
        "O sistema penal nacional consolidou-se historicamente a partir de modelos nórdicos desencarceradores.",
        "A criminalização seletiva atingiu historicamente apenas elites urbanas no início do século XX.",
        "Matriz autoritária e racista atualiza o controle sobre corpos negros sob o mito de 'classes perigosas'."
      ],
      correctIndex: 3,
      explanation: "Em 'O Medo na Cidade do Rio de Janeiro' e 'Introdução Crítica à Criminologia Brasileira', Vera Malaguti Batista analisa como a herança escravocrata e o medo seletivo legitimam historicamente o controle punitivo sobre populações negras e periféricas."
    }
  ];

  // =========================================================================
  // 5. INFANCIA, JUVENTUDE, ECA, ACOLHIMENTO E ADOCAO (24: 8F / 8M / 8D)
  // =========================================================================
  q["jur-problema-infancia-eca"] = [
    {
      id: "jur-eca-01",
      difficulty: "facil",
      question: "Qual paradigma jurídico-social fundamenta o Estatuto da Criança e do Adolescente (ECA - Lei nº 8.069/1990), rompendo com a antiga doutrina da 'situação irregular' do Código de Menores?",
      options: [
        "Proteção Integral: crianças e adolescentes como sujeitos de direitos com prioridade absoluta.",
        "Doutrina do Menor Abandonado, voltada exclusivamente à tutela de crianças de famílias pobres.",
        "Doutrina Penal Juvenil, equiparando juridicamente adolescentes a adultos imputáveis aos 12 anos.",
        "Doutrina da Institucionalização Permanente, priorizando grandes internatos estatais fechados."
      ],
      correctIndex: 0,
      explanation: "Baseado no art. 227 da Constituição de 1988, o ECA rompeu com o paradigma menorista-tutelar do Código de Menores e consagrou a Doutrina da Proteção Integral, afirmando crianças e adolescentes como sujeitos de direitos em desenvolvimento."
    },
    {
      id: "jur-eca-02",
      difficulty: "facil",
      question: "Para efeitos do Estatuto da Criança e do Adolescente (ECA, art. 2º), quais são as faixas etárias que definem 'criança' e 'adolescente'?",
      options: [
        "Criança até 10 anos incompletos; adolescente entre 10 e 21 anos completos.",
        "Criança até 14 anos incompletos; adolescente entre 14 e 18 anos completos.",
        "Criança até 7 anos completos; adolescente entre 8 e 16 anos incompletos.",
        "Criança até 12 anos incompletos; adolescente entre 12 e 18 anos de idade."
      ],
      correctIndex: 3,
      explanation: "O art. 2º do ECA estabelece: criança é a pessoa até 12 anos de idade incompletos, e adolescente aquela entre 12 e 18 anos — aplicando-se excepcionalmente até os 21 anos nos casos previstos em lei (como cumprimento de medida socioeducativa)."
    },
    {
      id: "jur-eca-03",
      difficulty: "facil",
      question: "De acordo com o art. 23 do ECA, a falta ou carência de recursos materiais (pobreza) da família constitui motivo suficiente para a perda ou suspensão do poder familiar?",
      options: [
        "Sim, pois a pobreza severa demonstra incapacidade afetiva imediata dos responsáveis legais.",
        "Não; carência material jamais basta para perda familiar, exigindo inclusão em políticas públicas.",
        "Sim, sempre que a renda mensal domiciliar ficar abaixo de um salário mínimo por residente.",
        "Não, exceto quando a criança em idade escolar necessitar de acompanhamento pedagógico."
      ],
      correctIndex: 1,
      explanation: "O art. 23 do ECA veda expressamente criminalizar ou punir a pobreza com o afastamento dos filhos: inexistindo outro motivo grave que comprometa a segurança, a família deve ser mantida unida e apoiada por programas oficiais."
    },
    {
      id: "jur-eca-04",
      difficulty: "facil",
      question: "Segundo o ECA, quais são as duas características essenciais das medidas de acolhimento institucional e de acolhimento familiar?",
      options: [
        "Caráter disciplinar punitivo e permanência definitiva até a maioridade civil aos 18 anos.",
        "Caráter obrigatório e irrevogável aplicado diante de qualquer conflito escolar recorrente.",
        "Caráter provisório e excepcional, como transição para reintegração ou família substituta.",
        "Caráter sigiloso e gerido por entidades privadas sem necessidade de supervisão judicial."
      ],
      correctIndex: 2,
      explanation: "O art. 101, § 1º do ECA determina que acolhimento institucional e familiar são medidas excepcionais e provisórias, jamais implicando privação de liberdade nem devendo se cronificar em abrigamentos intermináveis."
    },
    {
      id: "jur-eca-05",
      difficulty: "facil",
      question: "Entre as modalidades de acolhimento protetivo previstas no ECA, qual modalidade tem preferência legal sobre o acolhimento institucional em abrigo?",
      options: [
        "Internação em unidade socioeducativa de regime fechado.",
        "Internação prolongada em enfermaria psiquiátrica infantil.",
        "Permanência provisória em delegacia especializada de proteção.",
        "Serviço de Acolhimento em Família Acolhedora no território."
      ],
      correctIndex: 3,
      explanation: "O art. 34, § 1º do ECA confere prioridade ao acolhimento familiar (Família Acolhedora) sobre o institucional em abrigo, por proporcionar vínculo individualizado e convivência comunitária mais protetiva ao desenvolvimento, sobretudo na primeira infância."
    },
    {
      id: "jur-eca-06",
      difficulty: "facil",
      question: "Qual é o objetivo central da preparação psicossocial e jurídica obrigatória de pretendentes à adoção prevista no ECA?",
      options: [
        "Desconstruir mitos, elaborar expectativas e preparar os adultos para a história real da criança.",
        "Instruir os candidatos a selecionarem crianças exclusivamente por traços físicos semelhantes.",
        "Filtrar apenas casais heterossexuais com renda mensal superior a vinte salários mínimos.",
        "Recomendar aos pais adotivos que ocultem permanentemente da criança sua história adotiva."
      ],
      correctIndex: 0,
      explanation: "Prevista nos arts. 50 e 197-C do ECA, a preparação psicossocial e jurídica promove elaboração de motivações e lutos, estimula adoção tardia, inter-racial e de grupos de irmãos e fortalece o respeito ao direito à história de origem."
    },
    {
      id: "jur-eca-07",
      difficulty: "facil",
      question: "Sobre a adoção constituída por sentença judicial no Brasil (ECA, art. 39, § 1º), qual característica jurídica define esse vínculo?",
      options: [
        "É revogável por pedido administrativo caso o casal adotante decida divorciar-se no futuro.",
        "Pode ser desfeita unilateralmente se o adolescente apresentar conflitos disciplinares graves.",
        "É medida excepcional e irrevogável, conferindo condição plena de filho com igualdade total.",
        "Autoriza a devolução formal da criança ao serviço de acolhimento sem consequência jurídica."
      ],
      correctIndex: 2,
      explanation: "A adoção é excepcional e irrevogável (art. 39, § 1º do ECA), atribuindo filiação plena com idênticos direitos e deveres (inclusive sucessórios) sem qualquer discriminação — filho adotivo não está sob contrato de teste."
    },
    {
      id: "jur-eca-08",
      difficulty: "facil",
      question: "No Sistema de Garantia de Direitos previsto no ECA, qual órgão permanente e autônomo, não jurisdicional, é encarregado pela sociedade de zelar pelo cumprimento dos direitos da criança e do adolescente?",
      options: [
        "Vara de Execuções Fiscais.",
        "Conselho Tutelar municipal.",
        "Tribunal Regional Eleitoral.",
        "Polícia Rodoviária Federal."
      ],
      correctIndex: 1,
      explanation: "O Conselho Tutelar (art. 131 do ECA) é órgão permanente, autônomo e não jurisdicional incumbido de zelar pelos direitos de crianças e adolescentes, aplicar medidas protetivas iniciais e requisitar serviços — mas o afastamento do lar é ato exclusivo da autoridade judicial."
    },
    {
      id: "jur-eca-09",
      difficulty: "medio",
      question: "De acordo com as alterações promovidas pela Lei nº 13.509/2017 no ECA (art. 19), qual é o prazo máximo para reavaliação periódica da situação de cada criança ou adolescente em programa de acolhimento e qual o limite geral de permanência?",
      options: [
        "Reavaliação a cada dois anos, com prazo máximo geral de permanência de dez anos.",
        "Reavaliação a cada 3 meses e permanência de até 18 meses, salvo decisão fundamentada.",
        "Reavaliação mensal obrigatória, com limite máximo improrrogável de apenas trinta dias.",
        "Inexistem prazos legais de reavaliação após a guia judicial inicial de acolhimento."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 13.509/2017 reduziu prazos no art. 19 do ECA para combater o esquecimento em abrigos: reavaliação máxima trimestral (subsidiada por relatório interprofissional) e limite geral de 18 meses, prorrogável só por necessidade fundamentada no superior interesse."
    },
    {
      id: "jur-eca-10",
      difficulty: "medio",
      question: "Na atuação do psicólogo em serviços de acolhimento institucional, qual ferramenta técnica prevista no ECA (art. 101, § 4º) deve ser elaborada imediatamente após o acolhimento visando à reintegração familiar ou encaminhamento seguro?",
      options: [
        "Plano Individual de Atendimento (PIA), construído com a criança/adolescente e sua família.",
        "Boletim de Ocorrência Policial retroativo instaurado contra os responsáveis biológicos.",
        "Exame criminológico preditivo de periculosidade infantil para classificação de quartos.",
        "Termo definitivo de renúncia aos vínculos afetivos com irmãos igualmente acolhidos."
      ],
      correctIndex: 0,
      explanation: "O PIA do acolhimento (art. 101, § 4º do ECA) organiza metas, prazos e ações intersetoriais com participação da criança/adolescente e sua família (salvo veto judicial), orientando a superação dos motivos do afastamento ou colocação segura em família substituta."
    },
    {
      id: "jur-eca-11",
      difficulty: "medio",
      question: "Por que a Psicologia Jurídica enfatiza o princípio do 'não desmembramento de grupos de irmãos' (previsto no art. 28, § 4º do ECA) no acolhimento e na adoção?",
      options: [
        "Apenas para otimizar custos administrativos e financeiros dos abrigos públicos locais.",
        "Porque a legislação brasileira proíbe legalmente a adoção individual de filhos únicos.",
        "Porque o vínculo fraterno protege a identidade e amortece rupturas, salvo risco comprovado.",
        "Porque irmãos biológicos são legalmente impedidos de frequentar escolas distintas."
      ],
      correctIndex: 2,
      explanation: "O art. 28, § 4º do ECA determina manter grupos de irmãos sob a mesma tutela, guarda ou adoção (salvo risco comprovado ou interesse contrário), pois o vínculo fraterno é fonte vital de continuidade biográfica e proteção emocional."
    },
    {
      id: "jur-eca-12",
      difficulty: "medio",
      question: "Na preparação e avaliação psicológica de pretendentes à adoção (habilitação), qual postura técnica do psicólogo evita o erro da 'seleção de pais perfeitos'?",
      options: [
        "Inabilitar automaticamente candidatos que tenham vivido tristeza ou luto por infertilidade.",
        "Aprovar qualquer inscrito sem entrevistas presenciais para reduzir rapidamente a fila nacional.",
        "Definir a aptidão parental baseando-se unicamente em escore de teste de inteligência geral.",
        "Avaliar disponibilidade afetiva, flexibilidade, elaboração e rede — não uma família idealizada."
      ],
      correctIndex: 3,
      explanation: "A habilitação à adoção é um processo simultaneamente avaliativo e reflexivo: investiga recursos emocionais, realismo e preparo para parentalidade adotiva, reconhecendo famílias plurais (monoparentais, homoafetivas, reconstituídas) sem critérios moralizantes."
    },
    {
      id: "jur-eca-13",
      difficulty: "medio",
      question: "O que estabelece o ECA (art. 19-A, incluído pela Lei nº 13.509/2017) sobre a 'Entrega Voluntária' de recém-nascido ou criança para adoção pela gestante ou mãe?",
      options: [
        "É direito legal acolhido com sigilo, sem punição, com encaminhamento à Justiça e equipe técnica.",
        "Configura crime imediato de abandono de incapaz sujeito à prisão em flagrante na maternidade.",
        "Autoriza a mãe a entregar diretamente o bebê a vizinhos dispensando o trâmite judicial formal.",
        "Veda que a gestante acesse atendimento psicológico público antes da realização do parto."
      ],
      correctIndex: 0,
      explanation: "A Entrega Voluntária (art. 19-A do ECA) garante à gestante ou mãe acolhimento ético, sigilo do nascimento quando desejado, ausência de constrangimento ou sanção penal e encaminhamento seguro via Justiça da Infância — combatendo o abandono inseguro."
    },
    {
      id: "jur-eca-14",
      difficulty: "medio",
      question: "Sobre a chamada 'devolução' de crianças ou adolescentes durante o estágio de convivência ou após a adoção, qual compreensão orienta a Psicologia Jurídica contemporânea?",
      options: [
        "É procedimento rotineiro e emocionalmente neutro, equiparável à rescisão de contrato civil.",
        "Origina-se exclusivamente de traços genéticos ou 'mau caráter' inato da criança adotada.",
        "Deve ser estimulada pela equipe técnica diante da primeira dificuldade disciplinar na casa.",
        "É nova ruptura traumática (reedição do abandono), ligada a idealizações e baixo apoio pós-adotivo."
      ],
      correctIndex: 3,
      explanation: "A Psicologia critica inclusive o termo mercadológico 'devolução' (preferindo desistência ou ruptura vinculativa), destacando seu impacto devastador de reedição de abandono e culpa, e reforçando a necessidade de preparo consistente e acompanhamento pós-adotivo."
    },
    {
      id: "jur-eca-15",
      difficulty: "medio",
      question: "No processo de destituição do poder familiar, qual é a ordem de prioridade que o ECA e o trabalho psicossocial devem respeitar antes de concluir pela colocação em família substituta?",
      options: [
        "Encaminhar primeiro à adoção internacional antes de consultar parentes próximos da criança.",
        "Esgotar esforços reais de reintegração na família natural e extensa, garantindo a segurança.",
        "Decretar destituição automática do poder familiar logo na primeira visita do Conselho Tutelar.",
        "Manter a criança indefinidamente no abrigo sem trabalhar nem a família extensa nem a adoção."
      ],
      correctIndex: 1,
      explanation: "O ECA prioriza a convivência na família de origem e na família extensa (avós, tios e parentes com vínculo afetivo) com suporte de políticas públicas; a destituição do poder familiar é medida extrema adotada apenas quando esgotadas possibilidades seguras."
    },
    {
      id: "jur-eca-16",
      difficulty: "medio",
      question: "Qual papel fundamental a família acolhedora (Serviço de Acolhimento Familiar) desempenha em relação à família de origem da criança acolhida e a uma eventual família adotiva?",
      options: [
        "Adotar prioritariamente todas as crianças acolhidas, passando à frente do cadastro nacional.",
        "Substituir a autoridade judicial decidindo sozinha se a mãe biológica pode visitar a criança.",
        "Oferecer cuidado temporário seguro, preservando a história e facilitando transição gradual.",
        "Evitar qualquer menção ou referência à família de origem para acelerar o esquecimento infantil."
      ],
      correctIndex: 2,
      explanation: "Por lei, famílias acolhedoras não podem constar no cadastro de adoção justamente porque cumprem função protetiva temporária: oferecem cuidado afetivo individualizado, preservam a memória biográfica e facilitam a transição para retorno ou adoção."
    },
    {
      id: "jur-eca-17",
      difficulty: "dificil",
      question: "Em estudos psicossociais envolvendo destituição do poder familiar de mães em situação de rua ou uso problemático de substâncias, qual dilema ético-político exige especial vigilância crítica do psicólogo jurídico?",
      options: [
        "Assegurar o afastamento automático de todos os recém-nascidos dessas mulheres na maternidade.",
        "Desconsiderar sinais graves de risco físico concreto para evitar acionar a rede protetiva.",
        "Distinguir risco real da criminalização da pobreza/racismo sem oferta prévia de SUS e SUAS.",
        "Emitir parecer favorável ao afastamento sem ouvir a mulher nem articular serviços territoriais."
      ],
      correctIndex: 2,
      explanation: "Notas Técnicas do CFP e diretrizes do CNJ combatem afastamentos compulsórios higienistas baseados em pobreza, raça ou uso de drogas sem oferta prévia de cuidado no SUS (CAPS AD) e SUAS — exigindo avaliação situada de riscos concretos e trabalho em rede."
    },
    {
      id: "jur-eca-18",
      difficulty: "dificil",
      question: "Na clínica e na Psicologia Jurídica da adoção (especialmente na adoção tardia de crianças maiores e adolescentes), qual aspecto psicológico é decisivo durante o estágio de convivência?",
      options: [
        "Exigir que a criança chame os pretendentes de pai e mãe no primeiro encontro como validação.",
        "Reconhecer vínculo gradual com ambivalências, testes de limites e lutos sob apoio contínuo.",
        "Descartar fotografias, objetos e nomes afetivos anteriores para 'recomeçar do zero' a vida.",
        "Dispensar o estágio de convivência sempre que o adotando tiver mais de dez anos de idade."
      ],
      correctIndex: 1,
      explanation: "Na adoção tardia, a criança traz história, vínculos prévios e defesas contra novos abandonos; testar limites é frequentemente um modo de verificar se os novos adultos permanecerão. A aproximação gradual e o suporte técnico são vitais."
    },
    {
      id: "jur-eca-19",
      difficulty: "dificil",
      question: "Sobre o direito ao conhecimento da origem biológica (ECA, art. 48), o que a legislação brasileira e a Psicologia da Adoção asseguram ao adotado?",
      options: [
        "Vedam o acesso ao processo de adoção em qualquer idade para preservar o sigilo cartorial.",
        "Condicionam o acesso ao processo à autorização escrita dos pais adotivos mesmo após os 30 anos.",
        "Estabelecem que buscar a origem biológica revoga automaticamente a filiação adotiva anterior.",
        "Garantem conhecer a origem biológica e acessar o processo aos 18 anos (ou antes com apoio)."
      ],
      correctIndex: 3,
      explanation: "O art. 48 do ECA assegura ao adotado o direito identitário de conhecer sua origem biológica e ter acesso irrestrito ao processo após os 18 anos (ou antes, a seu pedido, com orientação jurídica e psicológica), sem alterar o vínculo adotivo."
    },
    {
      id: "jur-eca-20",
      difficulty: "dificil",
      question: "O que significa, nos casos de 'adoção intuitu personae' ou 'adoção à brasileira' (registro ilegal de filho alheio como próprio), a ponderação psicológica que o psicólogo jurídico precisa oferecer ao juízo?",
      options: [
        "Ponderar vínculos socioafetivos consolidados e risco de retraumatização sem legitimar fraude.",
        "Indicar sempre a retirada imediata da criança em qualquer época sem avaliar vínculos criados.",
        "Desconsiderar o Sistema Nacional de Adoção estimulando acordos diretos fora do cadastro.",
        "Estipular pena criminal condenatória contra os adultos envolvidos no próprio laudo psicológico."
      ],
      correctIndex: 0,
      explanation: "Embora o cadastro (SNA) seja proteção essencial contra tráfico e fraude, a Psicologia Jurídica e a jurisprudência do STJ avaliam criteriosamente se romper vínculos socioafetivos já profundamente consolidados causaria dano ainda maior à criança."
    },
    {
      id: "jur-eca-21",
      difficulty: "dificil",
      question: "No trabalho psicológico com adolescentes que se aproximam dos 18 anos em serviços de acolhimento institucional (sem perspectiva de adoção ou retorno familiar), qual intervenção é prioritária segundo as Orientações Técnicas do SUAS/CONANDA?",
      options: [
        "Encerrar o vínculo de modo súbito no aniversário de 18 anos para acelerar a independência.",
        "Preparação gradual para autonomia (República Jovem, estudo, trabalho, rede) anos antes.",
        "Transferir automaticamente o jovem acolhido para unidade prisional ou hospital psiquiátrico.",
        "Impedir a participação do adolescente na construção do próprio Plano Individual de Atendimento."
      ],
      correctIndex: 1,
      explanation: "O desligamento por maioridade sem transição planejada expõe o jovem a extrema vulnerabilidade. A preparação progressiva para a autonomia — articulando Repúblicas Jovens, qualificação, saúde mental e redes afetivas — começa anos antes dos 18."
    },
    {
      id: "jur-eca-22",
      difficulty: "dificil",
      question: "Na prática da equipe interprofissional da Vara da Infância e Juventude, qual é a exigência legal do ECA (art. 45, § 2º e art. 28, § 1º) quanto à manifestação de vontade da criança e do adolescente no processo de adoção?",
      options: [
        "A opinião infantil jamais deve constar nos autos para evitar atrasos no trâmite processual.",
        "Crianças de qualquer faixa etária assinam diretamente o termo de adoção com plena capacidade.",
        "Ouvir previamente em equipe conforme desenvolvimento; a partir dos 12 anos exige consentimento.",
        "Apenas adolescentes acima de dezesseis anos podem ser escutados pela equipe psicossocial."
      ],
      correctIndex: 2,
      explanation: "Os arts. 28, § 1º e 45, § 2º do ECA garantem a escuta prévia por equipe interprofissional respeitando o estágio de desenvolvimento, exigindo-se expressamente o consentimento em audiência quando o adotando tiver 12 anos ou mais."
    },
    {
      id: "jur-eca-23",
      difficulty: "dificil",
      question: "Qual risco institucional a Psicologia Jurídica identifica quando o acolhimento institucional reproduz práticas massificadas e rotatividade excessiva de cuidadores, sobretudo com bebês e crianças pequenas?",
      options: [
        "Aceleração espontânea do desenvolvimento da linguagem oral e da autonomia emocional precoce.",
        "Elevação sustentável da renda e da estabilidade habitacional das famílias de origem.",
        "Eliminação integral da necessidade de suporte psicológico durante o estágio de convivência.",
        "Prejuízos ao apego seguro, desenvolvimento e identidade, reforçando a preferência familiar."
      ],
      correctIndex: 3,
      explanation: "De Bowlby e Spitz às pesquisas contemporâneas sobre institucionalização precoce, rotinas impessoais e alta rotatividade de cuidadores prejudicam o apego seguro e o neurodesenvolvimento — reforçando a excepcionalidade do abrigo e a prioridade à Família Acolhedora."
    },
    {
      id: "jur-eca-24",
      difficulty: "dificil",
      question: "Em casos de desistência injustificada durante o estágio de convivência ou após a adoção ('devolução'), qual posicionamento ético e jurídico vem se consolidando no Brasil em diálogo com a Psicologia?",
      options: [
        "Priorizar cuidado emocional à criança, rever habilitação no SNA e admitir reparação civil.",
        "Omitir o episódio no cadastro nacional permitindo nova entrega imediata aos mesmos adultos.",
        "Atribuir a culpa do insucesso à criança e aplicar-lhe medida socioeducativa disciplinar.",
        "Suspender o atendimento psicoterapêutico da criança após seu retorno ao serviço de abrigo."
      ],
      correctIndex: 0,
      explanation: "A prioridade absoluta recai sobre o acolhimento clínico-protetivo da criança diante da retraumatização; paralelamente, avalia-se tecnicamente a exclusão/reabilitação dos desistentes no SNA e a jurisprudência reconhece possível responsabilização civil por danos morais."
    }
  ];

  // =========================================================================
  // 6. ADOLESCENTE EM CONFLITO COM A LEI E SINASE (24: 8F / 8M / 8D)
  // =========================================================================
  q["jur-problema-sinase"] = [
    {
      id: "jur-sin-01",
      difficulty: "facil",
      question: "Qual lei federal instituiu o Sistema Nacional de Atendimento Socioeducativo (SINASE) e regulamentou a execução das medidas socioeducativas destinadas a adolescentes que pratiquem ato infracional?",
      options: [
        "Lei nº 11.340/2006.",
        "Lei nº 12.594/2012.",
        "Lei nº 13.146/2015.",
        "Lei nº 10.741/2003."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 12.594/2012 instituiu o SINASE, normatizando a gestão intersetorial, os princípios pedagógicos e a execução das medidas socioeducativas em articulação com o ECA. (11.340 é Maria da Penha; 13.146 é LBI; 10.741 é Estatuto da Pessoa Idosa.)"
    },
    {
      id: "jur-sin-02",
      difficulty: "facil",
      question: "No ECA, como é tecnicamente denominada a conduta descrita como crime ou contravenção penal quando praticada por criança ou adolescente?",
      options: [
        "Delito menorista.",
        "Infração disciplinar penal.",
        "Ato infracional.",
        "Crime hediondo juvenil."
      ],
      correctIndex: 2,
      explanation: "O art. 103 do ECA define 'ato infracional' como a conduta descrita como crime ou contravenção penal praticada por criança ou adolescente; embora penalmente inimputáveis, adolescentes são responsabilizados pelo ECA."
    },
    {
      id: "jur-sin-03",
      difficulty: "facil",
      question: "Quando uma CRIANÇA (menor de 12 anos incompletos) pratica um ato infracional, qual medida prevista no ECA pode lhe ser aplicada?",
      options: [
        "Somente medidas específicas de proteção (art. 101), sendo vedadas medidas socioeducativas.",
        "Internação em unidade socioeducativa fechada pelo prazo máximo legal de até três anos.",
        "Prestação de serviços à comunidade cumprida em dependências de penitenciária estadual.",
        "Inserção imediata em regime de semiliberdade com restrição escolar e de circulação."
      ],
      correctIndex: 0,
      explanation: "Pelo art. 105 do ECA, ao ato infracional praticado por criança (até 12 anos incompletos) correspondem exclusivamente medidas de proteção (art. 101: orientação, apoio familiar, escolarização, saúde), jamais medidas socioeducativas."
    },
    {
      id: "jur-sin-04",
      difficulty: "facil",
      question: "Quais são as seis medidas socioeducativas previstas no art. 112 do ECA para adolescentes autores de ato infracional?",
      options: [
        "Multa penal, prisão simples, reclusão, detenção, trabalho forçado e expulsão territorial.",
        "Reprimenda policial, suspensão escolar, internação manicomial, fiança, recolher e cárcere.",
        "Acolhimento institucional, adoção, tutela, curatela, guarda compartilhada e mediação.",
        "Advertência, reparação do dano, PSC, Liberdade Assistida, semiliberdade e internação."
      ],
      correctIndex: 3,
      explanation: "O art. 112 do ECA estabelece seis medidas em gradação: advertência, obrigação de reparar o dano, Prestação de Serviços à Comunidade (PSC), Liberdade Assistida (LA), semiliberdade e internação em estabelecimento educacional."
    },
    {
      id: "jur-sin-05",
      difficulty: "facil",
      question: "Quais três princípios constitucionais e estatutários regem obrigatoriamente a aplicação da medida socioeducativa de internação (privação de liberdade)?",
      options: [
        "Perpetuidade da sanção, rigor punitivo máximo e isolamento absoluto.",
        "Seletividade territorial, obrigatoriedade legal e sigilo familiar rígido.",
        "Brevidade, excepcionalidade e respeito à condição peculiar de desenvolvimento.",
        "Retribuição exemplar, castigo físico proporcional e suspensão das aulas."
      ],
      correctIndex: 2,
      explanation: "O art. 227, § 3º, V da Constituição Federal e o art. 121 do ECA submetem a internação estritamente aos princípios de brevidade, excepcionalidade e respeito à condição peculiar de pessoa em desenvolvimento."
    },
    {
      id: "jur-sin-06",
      difficulty: "facil",
      question: "Qual é o prazo máximo legal de duração da medida socioeducativa de internação no Brasil, segundo o ECA, e com que periodicidade máxima ela deve ser reavaliada?",
      options: [
        "Prazo máximo de 10 anos completos, com reavaliação técnica obrigatória a cada 2 anos.",
        "Prazo máximo de 3 anos (liberação compulsória aos 21), com reavaliação no máximo semestral.",
        "Prazo totalmente indeterminado até confirmação psiquiátrica de cessação de periculosidade.",
        "Prazo mínimo obrigatório de 5 anos sem possibilidade legal de progressão antecipada."
      ],
      correctIndex: 1,
      explanation: "Pelo art. 121 do ECA, a internação não tem prazo fixo na sentença, nunca pode exceder 3 anos (com liberação compulsória aos 21 anos) e exige reavaliação fundamentada no máximo a cada 6 meses."
    },
    {
      id: "jur-sin-07",
      difficulty: "facil",
      question: "No SINASE (Lei nº 12.594/2012), o que é o Plano Individual de Atendimento (PIA)?",
      options: [
        "Prontuário policial reservado utilizado para ampliar o tempo de restrição do jovem.",
        "Bateria psicométrica de inteligência aplicada para separar adolescentes por alojamento.",
        "Formulário padronizado único para todos os internos sem consulta ao jovem ou à família.",
        "Instrumento técnico singular de metas socioeducativas elaborado com o jovem e responsáveis."
      ],
      correctIndex: 3,
      explanation: "Regulado pelos arts. 52 a 59 da Lei do SINASE, o PIA individualiza o acompanhamento socioeducativo com metas pactuadas de escolarização, saúde, cultura, profissionalização e fortalecimento familiar, com participação do adolescente e seus responsáveis."
    },
    {
      id: "jur-sin-08",
      difficulty: "facil",
      question: "Qual é o posicionamento oficial e histórico do Conselho Federal de Psicologia (CFP) em relação às propostas de redução da maioridade penal no Brasil (de 18 para 16 anos)?",
      options: [
        "Contrário à redução, defendendo efetivar o ECA, o SINASE e políticas de proteção e inclusão.",
        "Favorável à redução para 14 anos com transferência imediata para penitenciárias de adultos.",
        "Neutro, por considerar que a Psicologia não deve pronunciar-se sobre adolescência e justiça.",
        "Favorável a substituir o SINASE por penas perpétuas aplicadas a adolescentes em regime fechado."
      ],
      correctIndex: 0,
      explanation: "O CFP mantém posição histórica contrária à redução da maioridade penal, sustentada por evidências de que o cárcere adulto agrava a reincidência, aprofunda o racismo e a seletividade social e viola o desenvolvimento de adolescentes."
    },
    {
      id: "jur-sin-09",
      difficulty: "medio",
      question: "De acordo com a Lei do SINASE (Lei nº 12.594/2012, arts. 55 e 56), quais são os prazos máximos para elaboração do Plano Individual de Atendimento (PIA) a partir do ingresso do adolescente no programa socioeducativo?",
      options: [
        "Até 180 dias corridos para qualquer modalidade de medida socioeducativa aplicada.",
        "Até 5 dias para internação fechada e até 90 dias para a medida de liberdade assistida.",
        "Até 45 dias na internação e semiliberdade, e até 15 dias em meio aberto (PSC e LA).",
        "O PIA precisa ser elaborado somente no último mês antes da audiência de desligamento."
      ],
      correctIndex: 2,
      explanation: "Os arts. 55 e 56 da Lei nº 12.594/2012 estabelecem prazos objetivos: até 45 dias do ingresso nas medidas de internação e semiliberdade, e até 15 dias nas medidas em meio aberto (PSC e Liberdade Assistida)."
    },
    {
      id: "jur-sin-10",
      difficulty: "medio",
      question: "Segundo o art. 122 do ECA, em quais hipóteses taxativas é legalmente admitida a aplicação da medida de internação?",
      options: [
        "Em qualquer ato infracional leve, como pichação urbana ou desentendimento escolar.",
        "Sempre que o adolescente pertencer a núcleo familiar em condição de extrema pobreza.",
        "Sempre que houver reiteração de faltas escolares injustificadas por mais de duas semanas.",
        "Grave ameaça/violência à pessoa, reiteração de infrações graves ou descumprimento (até 3m)."
      ],
      correctIndex: 3,
      explanation: "O rol do art. 122 do ECA é taxativo: apenas diante de grave ameaça ou violência à pessoa, reiteração no cometimento de outras infrações graves ou descumprimento reiterado e injustificável de medida anterior (internação-sanção de até 3 meses)."
    },
    {
      id: "jur-sin-11",
      difficulty: "medio",
      question: "No âmbito do Sistema Único de Assistência Social (SUAS), qual equipamento público é responsável pela execução das medidas socioeducativas em meio aberto — Liberdade Assistida (LA) e Prestação de Serviços à Comunidade (PSC)?",
      options: [
        "Delegacia de Polícia Civil do território.",
        "Centro de Referência Especializado de Assistência Social (CREAS).",
        "Hospital Geral de Urgência e Emergência.",
        "Penitenciária Estadual de Segurança Máxima."
      ],
      correctIndex: 1,
      explanation: "As medidas em meio aberto (LA e PSC) são municipalizadas e integram a Proteção Social Especial de Média Complexidade do SUAS, sendo ofertadas prioritariamente nos CREAS em articulação intersetorial."
    },
    {
      id: "jur-sin-12",
      difficulty: "medio",
      question: "Na atuação do psicólogo em unidades de atendimento socioeducativo, qual diretriz diferencia o projeto ético-político do SINASE da chamada 'lógica prisional ou menorista'?",
      options: [
        "Primazia pedagógica, incompletude institucional (rede SUS/escola/cultura) e sem estigma.",
        "Substituição do currículo escolar regular por rotinas disciplinares militares padronizadas.",
        "Suspensão de visitas familiares como sanção educativa frente a notas escolares insuficientes.",
        "Concentração de todos os serviços intramuros para isolar o adolescente de sua comunidade."
      ],
      correctIndex: 0,
      explanation: "O princípio da incompletude institucional do SINASE recusa o modelo de instituição total fechada: a unidade socioeducativa deve acionar políticas externas de educação, saúde (SUS), cultura, esporte e trabalho, priorizando o caráter pedagógico sobre o punitivo."
    },
    {
      id: "jur-sin-13",
      difficulty: "medio",
      question: "Qual é o objetivo central da medida socioeducativa de Liberdade Assistida (LA), conforme o art. 118 do ECA?",
      options: [
        "Manter o jovem recolhido em alojamento coletivo durante todos os finais de semana.",
        "Exigir ressarcimento financeiro em dobro mesmo quando a família não possui renda própria.",
        "Inserir o adolescente em atividades noturnas insalubres como prática disciplinar corretiva.",
        "Acompanhar e orientar em meio aberto promovendo escola, trabalho, políticas e laços familiares."
      ],
      correctIndex: 3,
      explanation: "Com prazo mínimo de 6 meses (podendo ser prorrogada, revogada ou substituída), a Liberdade Assistida promove responsabilização em liberdade via acompanhamento técnico contínuo, escolarização, profissionalização e fortalecimento familiar."
    },
    {
      id: "jur-sin-14",
      difficulty: "medio",
      question: "Sobre a medida socioeducativa de Prestação de Serviços à Comunidade (PSC) prevista no ECA (art. 117), quais limites legais protegem a condição de pessoa em desenvolvimento?",
      options: [
        "Cumprimento mínimo de dois anos em jornadas de 40 horas semanais sem vínculo escolar.",
        "Inclusão de tarefas perigosas ou vexatórias para maximizar o efeito pedagógico exemplar.",
        "Tarefas gratuitas de interesse geral por até 6 meses e máximo 8h semanais sem ferir a escola.",
        "Execução restrita exclusivamente ao interior de delegacias e batalhões policiais locais."
      ],
      correctIndex: 2,
      explanation: "A PSC (art. 117 do ECA) tem natureza pedagógica e comunitária — nunca trabalho forçado ou humilhante — sendo limitada a no máximo 6 meses e até 8 horas semanais junto a escolas, hospitais e entidades assistenciais sem prejudicar estudos ou trabalho."
    },
    {
      id: "jur-sin-15",
      difficulty: "medio",
      question: "Como a Lei do SINASE (art. 64) e o SUS (Política Nacional de Atenção Integral à Saúde de Adolescentes em Atendimento Socioeducativo — PNAISARI) tratam adolescentes em cumprimento de medida que apresentam sofrimento psíquico grave ou uso problemático de drogas?",
      options: [
        "Garantem atenção na RAPS/SUS (CAPSi e CAPS AD), vedando alas asilares manicomiais internas.",
        "Determinam transferência compulsória do jovem para hospitais de custódia voltados a adultos.",
        "Interrompem a escolarização mantendo o adolescente em contenção medicamentosa isolada.",
        "Proíbem a articulação entre psicólogos socioeducativos e serviços de saúde do município."
      ],
      correctIndex: 0,
      explanation: "A PNAISARI e o art. 64 da Lei do SINASE asseguram cuidado integral em saúde mental no SUS/RAPS (CAPSi, CAPS AD) alinhado à Reforma Psiquiátrica (Lei nº 10.216/2001), vedando internações manicomiais ou punitivas intramuros."
    },
    {
      id: "jur-sin-16",
      difficulty: "medio",
      question: "Na elaboração dos relatórios técnicos de acompanhamento do PIA enviados ao juiz da Infância e Juventude, qual cuidado ético-técnico é fundamental ao psicólogo do SINASE?",
      options: [
        "Anexar confissões íntimas colhidas em escuta clínica para embasar extensão da internação.",
        "Relatar avanços nas metas do PIA, rede e direitos, sem moralismo nem profecias de reincidência.",
        "Opinar sempre pela manutenção da internação até o teto de 3 anos por cautela administrativa.",
        "Fundamentar o documento só em ocorrências disciplinares da segurança sem ouvir o jovem."
      ],
      correctIndex: 1,
      explanation: "Relatórios de acompanhamento no SINASE avaliam a trajetória frente às metas do PIA, vínculos familiares e garantia de direitos — respeitando o sigilo (Res. CFP nº 06/2019) e recusando rótulos moralistas ou previsões deterministas."
    },
    {
      id: "jur-sin-17",
      difficulty: "dificil",
      question: "Qual argumento técnico-científico oriundo da Psicologia do Desenvolvimento e das Políticas Públicas embasa o posicionamento do CFP contra a redução da maioridade penal?",
      options: [
        "Adolescentes de 16 anos são totalmente incapazes de compreender normas ou ser responsabilizados.",
        "O ECA garante impunidade completa, não prevendo qualquer medida diante de infrações graves.",
        "Presídios adultos brasileiros demonstram taxas estatisticamente nulas de reincidência penal.",
        "O ECA já responsabiliza aos 12 anos; cárcere adulto amplia reincidência, danos e seletividade."
      ],
      correctIndex: 3,
      explanation: "O CFP desmonta o mito da impunidade (o ECA já prevê responsabilização proporcional a partir dos 12 anos) e evidencia que transferir jovens ao sistema prisional adulto agrava reincidência, viola o desenvolvimento e aprofunda a seletividade racial."
    },
    {
      id: "jur-sin-18",
      difficulty: "dificil",
      question: "Na prática cotidiana das unidades de internação socioeducativa, qual tensão ética recorrente é analisada pelas Referências Técnicas do CREPOP/CFP para atuação de psicólogos no SINASE?",
      options: [
        "Tensão entre mandato socioeducativo/cuidado e pressões institucionais de vigilância punitiva.",
        "Ausência estatística de adolescentes cumprindo medidas de internação no território brasileiro.",
        "Impedimento legal de psicólogos atuarem em equipes interdisciplinares junto a pedagogos.",
        "Obrigatoriedade normativa de o psicólogo assumir o lugar do magistrado em audiências iniciais."
      ],
      correctIndex: 0,
      explanation: "As Referências Técnicas do CREPOP/CFP analisam o desafio constante de sustentar a clínica ampliada, a escuta ética e os direitos humanos diante de culturas institucionais que pressionam por controle disciplinar e laudos punitivos."
    },
    {
      id: "jur-sin-19",
      difficulty: "dificil",
      question: "No âmbito do SINASE, o que significa trabalhar a 'responsabilização subjetiva' do adolescente autor de ato infracional na perspectiva psicológica?",
      options: [
        "Submeter o jovem a constrangimentos públicos sucessivos até obter pedido formal de perdão.",
        "Exigir confissão escrita detalhada do fato sem assistência da Defensoria Pública ou advogado.",
        "Favorecer reflexão sobre efeitos do ato e novos projetos de vida sem reduzir o sujeito ao ato.",
        "Ignorar o ato infracional cometido responsabilizando exclusivamente os professores da escola."
      ],
      correctIndex: 2,
      explanation: "Diferentemente da culpa estigmatizante ou da negação do ato, a responsabilização subjetiva cria espaços de elaboração simbólica em que o adolescente reconhece implicações de seus atos e constrói alternativas de cidadania sem ficar aprisionado ao rótulo infracional."
    },
    {
      id: "jur-sin-20",
      difficulty: "dificil",
      question: "O que estabelece a Lei do SINASE (art. 35, II e III) quanto à aplicação de práticas de Justiça Restaurativa no atendimento ao adolescente em conflito com a lei?",
      options: [
        "Proíbe práticas restaurativas por julgá-las incompatíveis com o rito estatutário do ECA.",
        "Prevê prioridade a práticas restaurativas atendendo vítimas e excepcionalidade judicial.",
        "Dispensa a atuação da Defensoria Pública sempre que um círculo restaurativo for agendado.",
        "Restringe o uso de círculos restaurativos exclusivamente a jovens acima de dezoito anos."
      ],
      correctIndex: 1,
      explanation: "O art. 35 da Lei nº 12.594/2012 consagra expressamente a excepcionalidade da intervenção judicial e a prioridade a práticas ou medidas restaurativas que atendam, sempre que possível, às necessidades das vítimas."
    },
    {
      id: "jur-sin-21",
      difficulty: "dificil",
      question: "Na medida socioeducativa de semiliberdade (art. 120 do ECA), qual característica estrutural a diferencia da internação fechada e orienta o trabalho do psicólogo?",
      options: [
        "Permite atividades externas (escola, trabalho, família) sem autorização judicial específica.",
        "Exige isolamento intramuros rigoroso por doze meses antes de qualquer circulação externa.",
        "Impede a matrícula do adolescente em escolas públicas regulares fora do prédio socioeducativo.",
        "Possui duração obrigatória mínima de três anos sem possibilidade de reavaliação semestral."
      ],
      correctIndex: 0,
      explanation: "Pelo art. 120 do ECA, a semiliberdade viabiliza atividades externas de escolarização, profissionalização e convivência comunitária independentemente de autorização judicial específica — operando desde o início ou como transição ao meio aberto."
    },
    {
      id: "jur-sin-22",
      difficulty: "dificil",
      question: "Qual fenômeno é apontado por estudos da Psicologia Social e Jurídica quando unidades socioeducativas adotam sanções disciplinares abusivas (como isolamento prolongado em 'quartos de reflexão' ou 'trancas')?",
      options: [
        "Consolidação acelerada da aliança de confiança entre o adolescente e a equipe técnica.",
        "Violência institucional análoga à tortura, violando o SINASE e exigindo recusa ética.",
        "Alinhamento estrito às diretrizes da Organização Mundial da Saúde para a adolescência.",
        "Redução cientificamente demonstrada da ansiedade aguda e da agressividade em jovens."
      ],
      correctIndex: 1,
      explanation: "O isolamento punitivo prolongado viola o ECA, o SINASE e as Regras de Havana da ONU; pelo art. 2º do Código de Ética Profissional, é vedado ao psicólogo ser conivente com tortura ou tratamento degradante, cabendo denúncia aos órgãos competentes."
    },
    {
      id: "jur-sin-23",
      difficulty: "dificil",
      question: "Por que a participação da família (ou pessoas de referência) na construção e reavaliação do PIA no SINASE requer uma postura crítica e não culpabilizante por parte do psicólogo?",
      options: [
        "Porque a Lei do SINASE veda contato com parentes durante o cumprimento da medida judicial.",
        "Porque mães e pais devem responder criminalmente pelos atos infracionais dos adolescentes.",
        "Porque muitas famílias vivem desproteção estatal; acolher sem moralismo fortalece a rede.",
        "Porque somente arranjos familiares nucleares tradicionais podem integrar o plano no CREAS."
      ],
      correctIndex: 2,
      explanation: "Culpar 'famílias desestruturadas' reproduz estigmas de classe e gênero; o psicólogo reconhece arranjos familiares diversos, identifica fragilidades produzidas pela ausência prévia do Estado e aciona políticas protetivas para fortalecer o núcleo familiar."
    },
    {
      id: "jur-sin-24",
      difficulty: "dificil",
      question: "Qual é o papel estratégico da atuação intersetorial após o encerramento da medida socioeducativa (acompanhamento pós-medida/egresso) na visão da Psicologia Jurídica?",
      options: [
        "Manter vigilância policial ostensiva diária no endereço de trabalho do adolescente egresso.",
        "Obrigar o jovem a comparecer semanalmente à unidade de internação após extinta a medida.",
        "Encerrar definitivamente o prontuário bloqueando o acesso do jovem ao CRAS e ao SUS local.",
        "Garantir acesso voluntário a escola, renda, saúde mental e proteção, reduzindo vulnerabilidades."
      ],
      correctIndex: 3,
      explanation: "Sair da medida sem suporte devolve o jovem ao estigma e às mesmas vulnerabilidades territoriais. Programas de acompanhamento pós-medida voluntários (articulados a educação, trabalho, cultura e saúde mental) sustentam projetos de vida emancipadores."
    }
  ];

  // =========================================================================
  // 7. VIOLENCIA DOMESTICA, LEI MARIA DA PENHA E GENERO (24: 8F / 8M / 8D)
  // =========================================================================
  q["jur-problema-violencia"] = [
    {
      id: "jur-viol-01",
      difficulty: "facil",
      question: "Qual lei federal brasileira criou mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher, configurando-a como violação dos direitos humanos?",
      options: [
        "Lei nº 8.069/1990 (ECA).",
        "Lei nº 12.594/2012 (SINASE).",
        "Lei nº 11.340/2006 (Maria da Penha).",
        "Lei nº 13.146/2015 (LBI)."
      ],
      correctIndex: 2,
      explanation: "A Lei nº 11.340/2006 (Lei Maria da Penha) instituiu política integrada de prevenção, assistência, proteção (medidas protetivas de urgência) e responsabilização frente à violência doméstica e familiar contra a mulher baseada no gênero."
    },
    {
      id: "jur-viol-02",
      difficulty: "facil",
      question: "De acordo com o art. 7º da Lei Maria da Penha (Lei nº 11.340/2006), quais são as cinco formas expressamente tipificadas de violência doméstica e familiar contra a mulher?",
      options: [
        "Física, trabalhista, tributária, política e digital.",
        "Física, psicológica, sexual, patrimonial e moral.",
        "Doméstica, urbana, institucional, escolar e midiática.",
        "Verbal, financeira, corporal, espiritual e administrativa."
      ],
      correctIndex: 1,
      explanation: "O art. 7º da Lei nº 11.340/2006 supera a redução da violência apenas às agressões corporais, tipificando expressamente cinco formas: violência física, psicológica, sexual, patrimonial e moral."
    },
    {
      id: "jur-viol-03",
      difficulty: "facil",
      question: "Qual psicóloga norte-americana formulou o modelo clássico do 'Ciclo da Violência' em relacionamentos abusivos, amplamente utilizado na compreensão psicossocial da violência doméstica?",
      options: [
        "Elizabeth Loftus.",
        "Anna Freud.",
        "Melanie Klein.",
        "Lenore Walker."
      ],
      correctIndex: 3,
      explanation: "Lenore Walker (1979) sistematizou o Ciclo da Violência em três fases — aumento da tensão, explosão/ato de violência e lua de mel/arrependimento — ferramenta essencial para compreender o aprisionamento afetivo sem culpar a mulher."
    },
    {
      id: "jur-viol-04",
      difficulty: "facil",
      question: "Quais são as três fases clássicas do Ciclo da Violência descrito por Lenore Walker?",
      options: [
        "Aumento da tensão, ato de violência (explosão) e lua de mel (arrependimento).",
        "Negação defensiva inicial, barganha afetiva e aceitação serena da perda.",
        "Reação de alarme, fase de resistência adaptativa e exaustão fisiológica.",
        "Triagem institucional inicial, diagnóstico clínico e alta ambulatorial."
      ],
      correctIndex: 0,
      explanation: "No modelo de Lenore Walker, a escalada de tensões culmina no episódio violento agudo, seguido por pedidos de desculpa e promessas de mudança ('lua de mel') — fase que costuma encurtar-se progressivamente enquanto a gravidade aumenta."
    },
    {
      id: "jur-viol-05",
      difficulty: "facil",
      question: "Na tipificação da Lei Maria da Penha (art. 7º, IV), destruir documentos pessoais, reter salário, quebrar objetos de trabalho ou subtrair bens da mulher caracteriza qual forma de violência?",
      options: [
        "Violência patrimonial.",
        "Violência moral.",
        "Violência sexual.",
        "Violência física."
      ],
      correctIndex: 0,
      explanation: "O art. 7º, IV da Lei nº 11.340/2006 define violência patrimonial como retenção, subtração ou destruição parcial ou total de objetos, instrumentos de trabalho, documentos pessoais, bens, valores ou recursos econômicos da mulher."
    },
    {
      id: "jur-viol-06",
      difficulty: "facil",
      question: "Calúnia, difamação e injúria praticadas no contexto doméstico e familiar contra a mulher (como espalhar mentiras para destruir sua reputação) configuram, segundo a Lei Maria da Penha:",
      options: [
        "Violência patrimonial.",
        "Violência física.",
        "Violência sexual.",
        "Violência moral."
      ],
      correctIndex: 3,
      explanation: "O art. 7º, V da Lei nº 11.340/2006 enquadra como violência moral toda conduta que configure calúnia, difamação ou injúria dirigida contra a mulher no âmbito doméstico, familiar ou de relação íntima de afeto."
    },
    {
      id: "jur-viol-07",
      difficulty: "facil",
      question: "Na rede de enfrentamento à violência contra a mulher no Brasil, qual serviço oferece atendimento psicossocial, jurídico e de orientação especializada no âmbito municipal, sem exigir boletim de ocorrência prévio?",
      options: [
        "Vara de Execução Fiscal Estadual.",
        "Junta Comercial do Município.",
        "CRAM ou Casa da Mulher Brasileira.",
        "Conselho Regional de Contabilidade."
      ],
      correctIndex: 2,
      explanation: "Os Centros de Referência de Atendimento à Mulher (CRAM) e a Casa da Mulher Brasileira integram a rede especializada de acolhimento psicossocial e orientação jurídica articulada ao SUS, SUAS e Justiça, sem exigir registro policial prévio."
    },
    {
      id: "jur-viol-08",
      difficulty: "facil",
      question: "Qual atitude profissional define o 'acolhimento não revitimizante' de uma mulher em situação de violência doméstica?",
      options: [
        "Indagar por que ela demorou a sair de casa ou sugerir que ela provocou a reação violenta.",
        "Escuta empática e sigilosa sem julgamento, respeitando seu ritmo e pactuando segurança.",
        "Pressionar a mulher a perdoar o agressor visando preservar a estabilidade do casamento.",
        "Reunir vítima e agressor imediatamente na mesma sala para confrontar as duas versões."
      ],
      correctIndex: 1,
      explanation: "Culpar a vítima ou forçar reconciliação configura violência institucional. O acolhimento ético (CREPOP/CFP) oferece escuta livre de julgamentos, fortalece autonomia, avalia risco de feminicídio e constrói estratégias concretas de proteção."
    },
    {
      id: "jur-viol-09",
      difficulty: "medio",
      question: "Segundo a Lei Maria da Penha (art. 7º, II), qual conduta caracteriza especificamente a 'violência psicológica' contra a mulher?",
      options: [
        "Apenas agressões corporais capazes de deixar hematomas comprovados em corpo de delito.",
        "Somente a retenção de cartões bancários, senhas eletrônicas e documentos de identidade.",
        "Unicamente divergências eventuais sobre a divisão cotidiana das tarefas domésticas.",
        "Conduta que cause dano emocional, humilhação, controle, vigilância, manipulação ou isolamento."
      ],
      correctIndex: 3,
      explanation: "A violência psicológica (art. 7º, II da Lei Maria da Penha e art. 147-B do Código Penal, incluído pela Lei nº 14.188/2021) abrange dano emocional, diminuição da autoestima e controle coercitivo via ameaça, humilhação, manipulação, isolamento ou vigilância."
    },
    {
      id: "jur-viol-10",
      difficulty: "medio",
      question: "Como a compreensão do Ciclo da Violência (Lenore Walker) e dos determinantes psicossociais ajuda o psicólogo a superar o senso comum de perguntar 'por que a mulher não se separa logo?'?",
      options: [
        "Indica que permanecer na relação reflete masoquismo inconsciente ou gosto pelo sofrimento.",
        "Sinaliza perda da capacidade civil exigindo pedido judicial de curatela patrimonial imediata.",
        "Revela medo real de feminicídio ao romper, dependência econômica, isolamento e a 'lua de mel'.",
        "Comprova que relacionamentos abusivos restringem-se a famílias sem escolaridade formal."
      ],
      correctIndex: 2,
      explanation: "Romper uma relação abusiva é frequentemente o momento de maior risco de feminicídio; compreender barreiras concretas de segurança, dependência financeira, filhos, isolamento, vergonha e alternância afetiva da 'lua de mel' elimina a culpabilização da mulher."
    },
    {
      id: "jur-viol-11",
      difficulty: "medio",
      question: "De acordo com a Lei nº 12.845/2013 (conhecida como Lei do Minuto Seguinte), qual garantia fundamental assiste às vítimas de violência sexual atendidas nos hospitais do SUS?",
      options: [
        "Atendimento integral imediato (psicologia, profilaxias, contracepção) sem exigir BO prévio.",
        "Acesso ao cuidado hospitalar somente após sentença penal condenatória transitada em julgado.",
        "Obrigatoriedade de apresentar boletim de ocorrência antes de receber qualquer profilaxia.",
        "Restrição da assistência emergencial gratuita apenas a mulheres maiores de vinte e um anos."
      ],
      correctIndex: 0,
      explanation: "A Lei nº 12.845/2013 assegura atendimento emergencial, multidisciplinar e sigiloso no SUS — incluindo acolhimento psicológico, profilaxia de ISTs/HIV e contracepção de emergência — independentemente de registro policial prévio."
    },
    {
      id: "jur-viol-12",
      difficulty: "medio",
      question: "Qual é o foco metodológico e ético dos 'grupos reflexivos e responsabilizantes com homens autores de violência doméstica', previstos na Lei Maria da Penha (atualizada pela Lei nº 13.984/2020)?",
      options: [
        "Substituir as medidas protetivas da mulher por sessões obrigatórias de terapia de casal.",
        "Refletir masculinidades e gênero para responsabilizar e cessar reincidência sem vitimizar.",
        "Aplicar repreensões públicas vexatórias em grupo como punição moral corretiva rápida.",
        "Instruir os homens sobre recursos processuais para revogar medidas protetivas de urgência."
      ],
      correctIndex: 1,
      explanation: "Os grupos reflexivos de gênero (Lei nº 13.984/2020) operam em perspectiva psicossocial crítica: problematizam padrões machistas de dominação e promovem responsabilização efetiva para interromper ciclos de violência, sem desculpar o autor."
    },
    {
      id: "jur-viol-13",
      difficulty: "medio",
      question: "Sobre a abrangência da Lei Maria da Penha quanto à identidade de gênero e orientação sexual, qual entendimento está consolidado no sistema de justiça brasileiro e nas diretrizes do CFP?",
      options: [
        "Protege exclusivamente mulheres cisgênero formalmente casadas no civil com parceiros homens.",
        "Independe de orientação sexual (inclui relações lésbicas) e protege mulheres trans e travestis.",
        "Aplica-se somente quando vítima e agressor residem no mesmo domicílio há mais de cinco anos.",
        "Exclui violências praticadas no âmbito familiar entre pai e filha ou entre irmãos adultos."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 11.340/2006 (art. 5º, parágrafo único) vale independentemente de orientação sexual ou coabitação, abrangendo vínculos familiares/afetivos e tendo proteção expressamente estendida a mulheres trans e travestis pelo STJ e STF."
    },
    {
      id: "jur-viol-14",
      difficulty: "medio",
      question: "Qual é a diferença fundamental entre a 'notificação compulsória de violência' no sistema de saúde (SINAN) e a 'comunicação externa / denúncia policial' no atendimento psicológico a mulheres adultas?",
      options: [
        "SINAN tem fins epidemiológicos sigilosos; denúncia policial pede sigilo, autonomia e cautela.",
        "Preencher a ficha do SINAN instaura automaticamente um inquérito criminal público na polícia.",
        "Psicólogos da rede de saúde são impedidos pelo sigilo de preencher notificações no SINAN.",
        "O psicólogo deve acionar a polícia contra a vontade da mulher adulta mesmo elevando o risco."
      ],
      correctIndex: 0,
      explanation: "O Ministério da Saúde e o CFP distinguem a notificação epidemiológica sigilosa (SINAN, voltada a políticas públicas) da denúncia policial; com mulheres adultas, romper o sigilo sem pactuar segurança pode expô-las a retaliação letal imediata."
    },
    {
      id: "jur-viol-15",
      difficulty: "medio",
      question: "Na Lei Maria da Penha (art. 17 e atualizações), qual prática jurídica é expressamente VEDADA em casos de violência doméstica contra a mulher por banalizar a gravidade do delito?",
      options: [
        "Concessão judicial célere de medida protetiva de afastamento do agressor do domicílio.",
        "Encaminhamento articulado da mulher ofendida à assistência social e à Defensoria Pública.",
        "Aplicação de penas de cesta básica, prestação pecuniária ou substituição por multa isolada.",
        "Determinação legal de comparecimento do agressor a programas reflexivos e de reeducação."
      ],
      correctIndex: 2,
      explanation: "O art. 17 da Lei nº 11.340/2006 veda expressamente penas de cesta básica ou pagamento isolado de multa, superando a antiga banalização da violência doméstica sob a lógica dos Juizados Especiais Criminais."
    },
    {
      id: "jur-viol-16",
      difficulty: "medio",
      question: "Em casos de violência doméstica com crianças e adolescentes presentes no lar, como a Psicologia Jurídica compreende a exposição infantil a essa violência?",
      options: [
        "Como situação neutra para a infância sempre que a criança não sofrer agressão física direta.",
        "Como fundamento imediato para destituir o poder familiar da mãe vitimizada pela violência.",
        "Como vivência educativa que desenvolve precocemente resiliência emocional nas crianças.",
        "Como violência psicológica grave (Lei 13.431/17), pedindo proteção conjunta sem culpar a mãe."
      ],
      correctIndex: 3,
      explanation: "Testemunhar violência doméstica constitui grave violação de direitos e violência psicológica (reconhecida pela Lei nº 13.431/2017); a resposta protetiva fortalece e protege simultaneamente a mãe e os filhos, sem responsabilizar a mulher vitimizada."
    },
    {
      id: "jur-viol-17",
      difficulty: "dificil",
      question: "No manejo técnico da avaliação de risco em violência doméstica (como o Formulário Nacional de Avaliação de Risco — FRIDA, instituído pelo CNJ/CNMP), qual papel o psicólogo exerce ao aplicá-lo ou interpretá-lo?",
      options: [
        "Ferramenta de escuta e prevenção de feminicídio que articula sinais de escalada ao plano seguro.",
        "Teste psicológico privativo padronizado para diagnosticar transtorno de personalidade na vítima.",
        "Substituto completo da entrevista clínica mediante escore automático que dispensa acolhimento.",
        "Questionário cujas respostas devem ser apresentadas ao agressor para sensibilizá-lo à mudança."
      ],
      correctIndex: 0,
      explanation: "O Formulário Nacional de Avaliação de Risco (FRIDA, CNJ/CNMP) não é teste psicológico, mas instrumento estruturado que identifica indicadores críticos de letalidade (estrangulamento, armas, perseguição, separação recente) para acionar plano de segurança e rede."
    },
    {
      id: "jur-viol-18",
      difficulty: "dificil",
      question: "Na análise crítica interseccional adotada pelas Referências Técnicas do CREPOP/CFP para atuação de psicólogas em políticas para mulheres em situação de violência, por que o recorte de raça, classe, território e deficiência é indispensável?",
      options: [
        "Porque a violência doméstica restringe-se estatisticamente a populações negras e empobrecidas.",
        "Porque marcadores sociais não alteram o acolhimento institucional nem o acesso à proteção.",
        "Porque a Psicologia deve restringir suas análises exclusivamente a conflitos intrapsíquicos.",
        "Porque racismo, pobreza e capacitismo agravam barreiras, risco de feminicídio e desproteção."
      ],
      correctIndex: 3,
      explanation: "A abordagem interseccional (Crenshaw; Akotirene; CREPOP/CFP) demonstra que, embora a violência atravesse todas as classes, racismo estrutural, pobreza, território periférico e capacitismo produzem acesso desigual à justiça e maior letalidade contra mulheres negras."
    },
    {
      id: "jur-viol-19",
      difficulty: "dificil",
      question: "Por que a literatura técnica em Psicologia Jurídica e os protocolos nacionais contraindicam a terapia de casal ou a mediação conjunta enquanto há violência doméstica ativa?",
      options: [
        "Porque o Código de Ética do Psicólogo proíbe terapia de casal em qualquer contexto clínico.",
        "Porque pressupõem simetria de poder, expõem a mulher a retaliação e diluem a culpa do autor.",
        "Porque casais atravessados por conflitos nunca aceitam comparecer juntos ao mesmo ambiente.",
        "Porque a Lei Maria da Penha veda aos psicólogos atender homens em qualquer serviço público."
      ],
      correctIndex: 1,
      explanation: "Violência não é problema simétrico de comunicação: colocar vítima e agressor na mesma sessão sob coerção aumenta o risco de represália pós-encontro e sugere indevidamente corresponsabilidade da mulher pela violência sofrida."
    },
    {
      id: "jur-viol-20",
      difficulty: "dificil",
      question: "O que significa o conceito de 'gaslighting' (manipulação psicológica sistemática) frequentemente analisado em perícias e atendimentos de violência psicológica?",
      options: [
        "Transtorno neurológico degenerativo que exige internação psiquiátrica involuntária imediata.",
        "Estratégia dialógica saudável empregada em negociações conjugais sobre finanças domésticas.",
        "Manipulação que distorce fatos e invalida percepções, minando a sanidade e ampliando controle.",
        "Expressão jurídica equivalente à violência patrimonial em ações judiciais de inventário."
      ],
      correctIndex: 2,
      explanation: "O gaslighting é forma insidiosa de violência psicológica na qual o agressor nega fatos, distorce memórias e desqualifica a sanidade da vítima — frequentemente utilizada inclusive no Judiciário para rotular a mulher como 'desequilibrada'."
    },
    {
      id: "jur-viol-21",
      difficulty: "dificil",
      question: "No atendimento psicológico a mulheres que sofreram violência sexual, qual diretriz técnica protege contra a revitimização e fortalece o cuidado em saúde mental?",
      options: [
        "Solicitar relato gráfico minucioso de cada detalhe da agressão logo no primeiro atendimento.",
        "Direcionar a mulher a interromper ou manter eventual gestação segundo convicções do psicólogo.",
        "Respeitar limites e sigilo, isentar de culpa, informar direitos (aborto legal) e articular rede.",
        "Propor encontro de conciliação direta com o autor como etapa prévia ao cuidado em saúde."
      ],
      correctIndex: 2,
      explanation: "O Código de Ética proíbe induzir convicções morais ou religiosas. No cuidado à violência sexual, garantem-se escuta sem revitimização, desconstrução da culpa, informação clara sobre todos os direitos em saúde (inclusive interrupção legal prevista no art. 128 do CP) e autonomia."
    },
    {
      id: "jur-viol-22",
      difficulty: "dificil",
      question: "A Lei nº 14.245/2021 (Lei Mariana Ferrer) alterou o Código de Processo Penal e o CPC para coibir a violência institucional em audiências de crimes contra a dignidade sexual. Qual prática ela proíbe expressamente?",
      options: [
        "A inserção de psicólogos nas redes públicas de atendimento especializado a vítimas sexuais.",
        "Manifestações alheias aos fatos e linguagens que ofendam a dignidade de vítimas ou testemunhas.",
        "A realização de audiências de instrução presenciais em processos criminais de ação pública.",
        "O acompanhamento da mulher ofendida por advogado particular ou defensor público em juízo."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 14.245/2021 (Lei Mariana Ferrer) proíbe explorar elementos alheios aos fatos e utilizar linguagem ou material que humilhe a dignidade da vítima ou de testemunhas, enfrentando o julgamento moral revitimizante nas audiências."
    },
    {
      id: "jur-viol-23",
      difficulty: "dificil",
      question: "Em um Juizado de Violência Doméstica, um psicólogo é chamado a elaborar documento psicológico sobre o dano emocional sofrido por uma mulher em contexto de violência psicológica. Qual cuidado metodológico é exigido pela Resolução CFP nº 06/2019?",
      options: [
        "Confirmar a prática delitiva apenas por captura de tela enviada sem entrevistar a mulher.",
        "Adotar tom enfático emitindo juízo penal condenatório direto sobre a culpa do investigado.",
        "Isolar o exame apenas a traços prévios de personalidade, desconsiderando a dinâmica relacional.",
        "Avaliar impactos psíquicos e funcionais com método reconhecido, sem invadir juízo penal do juiz."
      ],
      correctIndex: 3,
      explanation: "A avaliação de dano emocional/psicológico (Res. CFP nº 06/2019) analisa sintomas, prejuízos funcionais e nexo técnico no campo psicológico com métodos válidos e fundamentação científica, respeitando o limite entre análise psicológica e sentença penal."
    },
    {
      id: "jur-viol-24",
      difficulty: "dificil",
      question: "A Lei nº 14.550/2023 reforçou o caráter protetivo das medidas protetivas de urgência na Lei Maria da Penha. Qual princípio fundamental ela consolidou quanto à concessão e duração dessas medidas?",
      options: [
        "Concedidas pelo relato de risco mesmo sem BO ou inquérito, vigorando enquanto persistir risco.",
        "Somente passam a produzir efeito após o trânsito em julgado da condenação criminal definitiva.",
        "Caducam automaticamente após trinta dias mesmo quando persistem ameaças ativas contra a mulher.",
        "Dependem obrigatoriamente de laudo psiquiátrico prévio assinado em conjunto por dois peritos."
      ],
      correctIndex: 0,
      explanation: "A Lei nº 14.550/2023 consolidou a natureza autônoma e satisfativa das medidas protetivas de urgência: bastam o depoimento ou alegações de risco (dispensando BO ou processo penal prévio), mantendo-se enquanto houver risco físico, psicológico, sexual, patrimonial ou moral."
    }
  ];

  // =========================================================================
  // 8. LBI, CAPACIDADE CIVIL, CURATELA, TDA E MEDIACAO (24: 8F / 8M / 8D)
  // =========================================================================
  q["jur-problema-interdicao"] = [
    {
      id: "jur-int-01",
      difficulty: "facil",
      question: "Qual lei federal instituiu o Estatuto da Pessoa com Deficiência (Lei Brasileira de Inclusão — LBI), transformando profundamente o regime da capacidade civil e da curatela no Brasil?",
      options: [
        "Lei nº 8.069/1990.",
        "Lei nº 11.340/2006.",
        "Lei nº 12.594/2012.",
        "Lei nº 13.146/2015."
      ],
      correctIndex: 3,
      explanation: "A Lei nº 13.146/2015 (LBI) incorporou a Convenção da ONU sobre os Direitos das Pessoas com Deficiência ao ordenamento infraconstitucional, revolucionando a capacidade civil, a curatela e criando a Tomada de Decisão Apoiada."
    },
    {
      id: "jur-int-02",
      difficulty: "facil",
      question: "De acordo com o art. 6º e o art. 84 da Lei Brasileira de Inclusão (LBI - Lei nº 13.146/2015), qual é a regra geral quanto à capacidade civil da pessoa com deficiência (inclusive deficiência intelectual ou psicossocial)?",
      options: [
        "A deficiência não afeta a capacidade civil plena; curatela é medida protetiva excepcional.",
        "Toda pessoa com deficiência intelectual ou transtorno mental é legalmente incapaz absoluta.",
        "Pessoas com deficiência dependem de alvará judicial para casar, votar ou decidir sobre filhos.",
        "A capacidade civil plena condiciona-se à aprovação em reavaliação psicométrica obrigatória."
      ],
      correctIndex: 0,
      explanation: "A LBI extinguiu a incapacidade absoluta por motivo de deficiência ou transtorno mental no Código Civil brasileiro, firmando a plena capacidade civil em igualdade de condições como regra e a curatela apenas como exceção."
    },
    {
      id: "jur-int-03",
      difficulty: "facil",
      question: "Segundo o art. 85 da LBI (Lei nº 13.146/2015), a curatela — quando excepcionalmente necessária — afeta EXCLUSIVAMENTE quais atos da vida da pessoa curatelada?",
      options: [
        "Todos os atos existenciais, afetivos, sexuais, reprodutivos e eleitorais da pessoa.",
        "Somente a filiação religiosa e a liberdade cotidiana de circulação no território urbano.",
        "Tão somente os atos relacionados aos direitos de natureza patrimonial e negocial.",
        "Exclusivamente o exercício do voto eleitoral e a matrícula em escolas de ensino regular."
      ],
      correctIndex: 2,
      explanation: "O art. 85 da LBI limita expressamente a curatela a atos de natureza patrimonial e negocial, assegurando que ela não alcança o direito ao próprio corpo, sexualidade, matrimônio, privacidade, educação, saúde, trabalho e voto."
    },
    {
      id: "jur-int-04",
      difficulty: "facil",
      question: "Qual instituto jurídico criado pela LBI (incluído no art. 1.783-A do Código Civil) permite que a própria pessoa com deficiência eleja pessoas de sua confiança para auxiliá-la na tomada de decisões sobre atos da vida civil, sem perder sua autonomia?",
      options: [
        "Interdição absoluta perpétua.",
        "Tomada de Decisão Apoiada (TDA).",
        "Internação compulsória preventiva.",
        "Destituição da personalidade civil."
      ],
      correctIndex: 1,
      explanation: "A Tomada de Decisão Apoiada (TDA, art. 1.783-A do Código Civil) permite à própria pessoa com deficiência indicar pessoas idôneas de sua confiança para apoiá-la em atos civis específicos, preservando integralmente sua capacidade legal."
    },
    {
      id: "jur-int-05",
      difficulty: "facil",
      question: "Qual modelo conceitual de deficiência fundamenta a Convenção da ONU e a Lei Brasileira de Inclusão (LBI), em oposição ao antigo modelo puramente médico-assistencialista?",
      options: [
        "Modelo eugenista voltado à segregação institucional permanente de corpos divergentes.",
        "Modelo puramente biomédico reduzido ao diagnóstico de déficits orgânicos individuais.",
        "Modelo social/biopsicossocial: interação entre impedimentos e barreiras do ambiente social.",
        "Modelo caritativo-tutelar estruturado sobre a presunção automática de incapacidade civil."
      ],
      correctIndex: 2,
      explanation: "O art. 2º da LBI adota o modelo social e biopsicossocial (alinhado à CIF/OMS): a deficiência emerge da interação entre impedimentos de longo prazo e barreiras ambientais, atitudinais e comunicacionais que restringem a participação plena."
    },
    {
      id: "jur-int-06",
      difficulty: "facil",
      question: "No sistema de justiça brasileiro (CPC/2015 e Lei nº 13.140/2015), qual é a diferença básica entre 'mediação' e 'conciliação' judicial quanto à atuação do facilitador?",
      options: [
        "O mediador impõe sentença obrigatória definitiva e o conciliador aplica multas penais.",
        "Ambas são proibidas pelo CPC em conflitos familiares ou disputas contínuas de vizinhança.",
        "O conciliador atua só em crimes dolosos graves; o mediador atua apenas em causas laborais.",
        "Mediador atua com vínculo prévio sem sugerir acordos; conciliador sem vínculo pode sugerir."
      ],
      correctIndex: 3,
      explanation: "O art. 165 do CPC/2015 diferencia os dois métodos: a mediação atua preferencialmente onde há vínculo anterior (família, vizinhança, sociedade) facilitando a comunicação sem propor soluções; a conciliação atua sem vínculo prévio podendo sugerir saídas."
    },
    {
      id: "jur-int-07",
      difficulty: "facil",
      question: "Na Tomada de Decisão Apoiada (art. 1.783-A do Código Civil), quantas pessoas idôneas de sua confiança a pessoa com deficiência deve eleger no mínimo para prestar-lhe apoio?",
      options: [
        "Pelo menos 2 (duas) pessoas idôneas.",
        "Exatamente 1 (uma) pessoa nomeada pelo banco.",
        "No mínimo 5 (cinco) peritos concursados.",
        "Nenhuma pessoa física, apenas um gestor."
      ],
      correctIndex: 0,
      explanation: "O art. 1.783-A do Código Civil determina que a pessoa com deficiência eleja pelo menos duas pessoas idôneas com as quais mantenha vínculos e confiança, definindo os limites do apoio em termo homologado pelo juiz após oitiva em equipe."
    },
    {
      id: "jur-int-08",
      difficulty: "facil",
      question: "Qual princípio central rege tanto a mediação quanto a conciliação judicial previstas no Código de Processo Civil de 2015 (art. 166)?",
      options: [
        "Obrigatoriedade de fechar acordo rápido sob pena de aplicação de multa processual severa.",
        "Autonomia da vontade, confidencialidade, imparcialidade, independência e decisão informada.",
        "Publicidade integral das declarações das sessões para uso probatório posterior contra a parte.",
        "Substituição do interesse das partes pela avaliação moral pessoal do mediador responsável."
      ],
      correctIndex: 1,
      explanation: "O art. 166 do CPC/2015 consagra independência, imparcialidade, autonomia da vontade, confidencialidade, oralidade, informalidade e decisão informada — vedando qualquer coerção para forçar acordos."
    },
    {
      id: "jur-int-09",
      difficulty: "medio",
      question: "Em uma ação judicial de curatela, qual deve ser o foco da avaliação biopsicossocial e psicológica à luz da LBI (Lei nº 13.146/2015) e do CPC/2015?",
      options: [
        "Avaliar capacidades preservadas, barreiras, rede e atos patrimoniais específicos — não só CID.",
        "Sugerir interdição plena automática diante de qualquer diagnóstico psiquiátrico ou intelectual.",
        "Dispensar entrevista direta com o curatelando sempre que houver atestado médico particular.",
        "Solicitar no laudo restrição expressa ao voto, matrimônio e escolhas afetivas do avaliado."
      ],
      correctIndex: 0,
      explanation: "Sob a LBI, diagnóstico clínico jamais equivale automaticamente a incapacidade civil! A avaliação psicológica forense é funcional e singular, mapeando autonomias preservadas e eventuais atos patrimoniais específicos que demandem apoio proporcional."
    },
    {
      id: "jur-int-10",
      difficulty: "medio",
      question: "Quais características definem legalmente a curatela segundo o art. 84, § 3º da Lei Brasileira de Inclusão (LBI)?",
      options: [
        "Medida ordinária, irrestrita sobre toda a vida civil e decretada em caráter vitalício.",
        "Medida protetiva extraordinária, proporcional às necessidades do caso e pelo menor tempo.",
        "Medida punitiva destinada a restringir o convívio comunitário de pessoas idosas frágeis.",
        "Medida administrativa lavrada em cartório dispensando processo judicial e equipe técnica."
      ],
      correctIndex: 1,
      explanation: "O art. 84, § 3º da LBI estabelece que a curatela é medida protetiva extraordinária, proporcional às necessidades e circunstâncias concretas de cada caso, e que durará o menor tempo possível — superando a lógica vitalícia anterior."
    },
    {
      id: "jur-int-11",
      difficulty: "medio",
      question: "Por que a Psicologia Jurídica e os movimentos de direitos humanos substituíram criticamente a terminologia e a lógica da antiga 'interdição total' pela perspectiva da curatela restrita e dos apoios?",
      options: [
        "Exclusivamente por reforma terminológica estética sem efeitos práticos na vida processual.",
        "Porque pessoas com deficiência ou demência avançada nunca requerem apoios patrimoniais.",
        "Porque o Código Civil atual revogou completamente o instituto da curatela no direito nacional.",
        "Porque a interdição total anulava o sujeito ('morte civil') e facilitava abusos e tutelas."
      ],
      correctIndex: 3,
      explanation: "A antiga 'interdição total' configurava verdadeira 'morte civil', retirando direitos existenciais e facilitando apropriações patrimoniais. A LBI inaugura a lógica da proteção proporcional sem expropriação da dignidade e da autodeterminação possível."
    },
    {
      id: "jur-int-12",
      difficulty: "medio",
      question: "No procedimento judicial de Tomada de Decisão Apoiada (art. 1.783-A, § 3º do Código Civil), qual é o papel da equipe multidisciplinar (incluindo psicólogos) antes de o juiz homologar o pedido?",
      options: [
        "Escolher unilateralmente os apoiadores adequados sem escutar a preferência do requerente.",
        "Converter obrigatoriamente o pedido de apoio em processo tradicional de curatela ampla.",
        "Auxiliar o juiz escutando a pessoa e apoiadores para verificar escolha livre e limites protetivos.",
        "Conduzir apenas auditoria contábil dos imóveis e contas bancárias da pessoa interessada."
      ],
      correctIndex: 2,
      explanation: "Pelo art. 1.783-A, § 3º do Código Civil, antes de homologar a TDA o juiz — assistido por equipe multidisciplinar e ouvido o MP — escuta pessoalmente requerente e apoiadores para certificar escolha autônoma, vínculos de confiança e ausência de coerção."
    },
    {
      id: "jur-int-13",
      difficulty: "medio",
      question: "A LBI (art. 84, § 2º e art. 1.775-A do Código Civil) prevê também a possibilidade de 'curatela compartilhada'. O que significa esse instituto?",
      options: [
        "Transferência automática da gestão patrimonial do curatelado para fundos públicos estatais.",
        "Vedação legal de mais de um familiar participar das decisões cotidianas de uma pessoa idosa.",
        "Divisão formal da administração do patrimônio entre o magistrado e o promotor de justiça.",
        "Atribuição da curatela a mais de uma pessoa, somando corresponsabilidade e fiscalização mútua."
      ],
      correctIndex: 3,
      explanation: "A curatela compartilhada (art. 1.775-A do CC) permite nomear mais de uma pessoa idônea para dividir o encargo protetivo, reduzindo sobrecarga de um cuidador isolado e ampliando transparência e proteção contra abusos patrimoniais."
    },
    {
      id: "jur-int-14",
      difficulty: "medio",
      question: "No campo da mediação judicial (Resolução CNJ nº 125/2010 e CPC/2015), como o psicólogo que atua como mediador deve diferenciar sua postura daquela adotada na psicoterapia clínica?",
      options: [
        "Na mediação foca-se gerir o conflito e restabelecer diálogo com prazo delimitado, sem clínica.",
        "Na mediação conduz-se análise profunda da infância dos envolvidos ao longo de vários anos.",
        "Na mediação prescrevem-se sessões terapêuticas obrigatórias como cláusula da sentença judicial.",
        "Inexiste diferença técnica ou de enquadre entre conduzir psicoterapia e mediar um processo."
      ],
      correctIndex: 0,
      explanation: "Embora competências psicológicas de escuta e manejo relacional enriqueçam a mediação, o mediador não diagnostica nem trata clinicamente as partes: atua por tempo delimitado para facilitar a comunicação e apoiar decisões autônomas."
    },
    {
      id: "jur-int-15",
      difficulty: "medio",
      question: "Em pedidos de curatela envolvendo pessoas idosas com declínio cognitivo inicial ou moderado, qual atenção ética é central na avaliação psicológica forense?",
      options: [
        "Aceitar sem investigação o relato dos parentes que pleiteiam gerir de pronto a aposentadoria.",
        "Avaliar funcionalidade preservada, escutar o idoso e investigar eventual violência financeira.",
        "Presumir que pessoas acima de setenta e cinco anos necessitam rotineiramente de curatela.",
        "Dispensar o comparecimento pessoal do idoso à entrevista com o juiz e a equipe técnica."
      ],
      correctIndex: 1,
      explanation: "Idade avançada ou declínio leve não justificam retirar autonomia. A avaliação forense resguarda capacidades preservadas do idoso (Estatuto da Pessoa Idosa + LBI) e permanece atenta a conflitos de interesse, negligência ou exploração patrimonial."
    },
    {
      id: "jur-int-16",
      difficulty: "medio",
      question: "Segundo o art. 6º da LBI, qual conjunto de direitos existenciais permanece expressamente assegurado à pessoa com deficiência em igualdade de oportunidades com as demais pessoas?",
      options: [
        "Apenas recebimento de benefícios assistenciais sem acesso garantido ao mercado de trabalho.",
        "Somente acesso gratuito a psicofármacos, ficando suspenso o direito civil ao matrimônio.",
        "Casar, exercer direitos sexuais/reprodutivos (vedada esterilização forçada), família e adoção.",
        "Unicamente administração de bens, vedando-se o exercício da guarda ou tutela de filhos."
      ],
      correctIndex: 2,
      explanation: "O art. 6º da LBI assegura plenamente direitos afetivos, sexuais, reprodutivos e parentais — casar, constituir união estável, decidir sobre filhos, conservar fertilidade (vedada esterilização compulsória) e exercer guarda, tutela, curatela e adoção."
    },
    {
      id: "jur-int-17",
      difficulty: "dificil",
      question: "No âmbito do CPC/2015 (art. 751) e da LBI, qual é a função da entrevista pessoal do curatelando pelo juiz — frequentemente acompanhada por equipe multidisciplinar — no processo de curatela?",
      options: [
        "Cumprir formalidade burocrática dispensável quando há atestado médico particular anexado.",
        "Conhecer diretamente história, vontades e capacidades do sujeito, com acessibilidade garantida.",
        "Aplicar prova escrita de matemática financeira para definir se o sujeito perde o direito ao voto.",
        "Inquirir o curatelando sem defensor nem curador especial para agilizar a sentença de curatela."
      ],
      correctIndex: 1,
      explanation: "A entrevista pessoal prevista no art. 751 do CPC assegura contato direto e acessível (com intérpretes ou recursos assistivos quando necessário) para compreender vontades, afetos e capacidades funcionais reais do sujeito antes de delimitar eventual curatela."
    },
    {
      id: "jur-int-18",
      difficulty: "dificil",
      question: "Na interface entre LBI (Lei nº 13.146/2015) e Reforma Psiquiátrica (Lei nº 10.216/2001), qual crítica ética é dirigida a ações judiciais que utilizam a curatela como pretexto para impor 'internação psiquiátrica compulsória' ou cercear decisões sobre saúde?",
      options: [
        "A curatela confere ao curador poder absoluto de internar o curatelado por prazo indeterminado.",
        "A LBI revogou dispositivos da Lei nº 10.216/2001 para facilitar internações asilares fechadas.",
        "A curatela é só patrimonial (art. 85) e não anula consentimento em saúde nem a antimanicomial.",
        "Decisões clínicas em saúde mental pertencem apenas ao curador mesmo com vontade expressa."
      ],
      correctIndex: 2,
      explanation: "Pelo art. 85 da LBI, a curatela alcança apenas atos patrimoniais/negociais, e o art. 12 exige consentimento prévio, livre e esclarecido em intervenções de saúde — impedindo usar a curatela para contornar a Lei da Reforma Psiquiátrica."
    },
    {
      id: "jur-int-19",
      difficulty: "dificil",
      question: "Uma família pede curatela para um jovem adulto com deficiência intelectual leve que trabalha e gerencia gastos diários, mas tem dificuldade em contratos bancários complexos. Qual encaminhamento técnico melhor reflete a LBI?",
      options: [
        "Destacar autonomia cotidiana e apontar TDA ou salvaguarda hiperespecífica só a grandes contratos.",
        "Recomendar curatela total abrangendo salário, namoro, saúde e voto para prevenir riscos futuros.",
        "Desconsiderar a vontade do jovem adulto acolhendo integralmente a restrição ampla pedida.",
        "Sugerir o desligamento do trabalho formal alegando incompatibilidade com a deficiência atual."
      ],
      correctIndex: 0,
      explanation: "Pelo princípio da intervenção mínima e proporcionalidade da LBI, o psicólogo evidencia as capacidades preservadas no cotidiano e indica alternativas menos restritivas — priorizando a Tomada de Decisão Apoiada (TDA) ou limites estritamente pontuais."
    },
    {
      id: "jur-int-20",
      difficulty: "dificil",
      question: "Na prática da mediação judicial com base na Resolução CNJ nº 125/2010 e na Psicologia Jurídica, o que significa o princípio da 'imparcialidade' versus 'neutralidade' do mediador?",
      options: [
        "Manter indiferença completa ao sofrimento humano sem interromper agressões verbais na mesa.",
        "Favorecer discretamente a parte que comparece acompanhada por advogado particular constituído.",
        "Decidir moralmente qual das partes possui razão antes de encerrar a segunda sessão conjunta.",
        "Não há neutralidade de valores (direitos/segurança), mas há imparcialidade sem tomar partido."
      ],
      correctIndex: 3,
      explanation: "A teoria crítica da mediação diferencia neutralidade ilusória de imparcialidade ética: o mediador trata ambas as partes com equidade sem impor soluções, mas sustenta compromisso ativo com direitos humanos, segurança e simetria comunicacional."
    },
    {
      id: "jur-int-21",
      difficulty: "dificil",
      question: "Qual é a relevância do conceito de 'avaliação biopsicossocial da deficiência' previsto no art. 2º, § 1º da LBI para a atuação do psicólogo junto ao Judiciário e à Previdência/Assistência (BPC/LOAS)?",
      options: [
        "Supera o laudo médico isolado unindo equipe interdisciplinar para avaliar barreiras e participação.",
        "Substitui a equipe multiprofissional por formulário eletrônico automatizado sem entrevista.",
        "Restringe o acesso a direitos e benefícios assistenciais apenas a pessoas acamadas permanentes.",
        "Retira do psicólogo a prerrogativa de integrar avaliações funcionais sobre deficiência no país."
      ],
      correctIndex: 0,
      explanation: "Baseada na CIF/OMS, a avaliação biopsicossocial (art. 2º, § 1º da LBI) integra olhar multiprofissional sobre impedimentos corporais, fatores socioambientais, psicológicos, limitação de atividades e restrição de participação — superando o reducionismo biomédico."
    },
    {
      id: "jur-int-22",
      difficulty: "dificil",
      question: "Sobre a prestação de contas e o levantamento (cessação) da curatela no ordenamento jurídico brasileiro pós-LBI, qual diretriz orienta o acompanhamento psicossocial periódico?",
      options: [
        "Uma vez sentenciada judicialmente, a curatela torna-se definitiva e não admite revisão futura.",
        "Somente o curador detém legitimidade para pedir revisão, sendo vedado ao curatelado solicitá-la.",
        "O levantamento depende exclusivamente de cura biológica completa de uma condição congênita.",
        "Deve ser revista conforme ganhos de autonomia, podendo virar TDA ou cessar a pedido do próprio."
      ],
      correctIndex: 3,
      explanation: "O art. 756 do CPC/2015 assegura expressamente ao próprio curatelado legitimidade para requerer levantamento parcial ou total da curatela — podendo ainda flexibilizá-la ou convertê-la em TDA conforme ampliação de autonomia e rede de apoio."
    },
    {
      id: "jur-int-23",
      difficulty: "dificil",
      question: "Na mediação judicial e extrajudicial, qual técnica comunicacional derivada da Psicologia e da Teoria dos Conflitos (Escola de Harvard e mediação transformativa) ajuda as partes a saírem de 'posições rígidas' para 'interesses e necessidades subjacentes'?",
      options: [
        "Confrontação diretiva apontando qual litigante apresenta contradições morais em cada frase.",
        "Escuta ativa, parafraseamento, resumo neutro e perguntas abertas ampliando opções consensuais.",
        "Leitura enfática de artigos penais para persuadir as partes a assinarem rapidamente o termo.",
        "Proibição absoluta de expressão emocional durante todo o encontro de mediação no CEJUSC."
      ],
      correctIndex: 1,
      explanation: "Recursos comunicacionais como escuta ativa, parafraseamento sem juízo de valor, resumo reorganizador e perguntas abertas deslocam o debate de acusações rígidas para necessidades reais e reconhecimento mútuo."
    },
    {
      id: "jur-int-24",
      difficulty: "dificil",
      question: "Quando o psicólogo perito avalia um pedido de curatela de pessoa com deficiência comunicacional severa ou surdez, qual obrigação ética e legal imposta pela LBI (art. 9º e art. 80) deve ser garantida antes de qualquer conclusão sobre capacidade decisória?",
      options: [
        "Concluir prontamente pela incapacidade decisória diante da ausência de fala oral fluente.",
        "Realizar entrevistas exclusivamente com os familiares requerentes dispensando o curatelando.",
        "Assegurar acessibilidade (Libras, CAA, linguagem simples), sem confundir barreira com déficit.",
        "Aplicar testes padronizados somente em português escrito complexo sem adaptações razoáveis."
      ],
      correctIndex: 2,
      explanation: "Confundir barreira comunicacional ou falta de acessibilidade com incapacidade cognitiva configura capacitismo grave. Os arts. 9º e 80 da LBI obrigam assegurar tradutor/intérprete de Libras, CAA e adaptações razoáveis para garantir expressão autônoma da vontade."
    }
  ];
})();
