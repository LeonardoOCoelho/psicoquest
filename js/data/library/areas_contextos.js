(function () {
  if (!window.PsicoQuest || !window.PsicoQuest.LibraryAPI) return;
  var registerArea = window.PsicoQuest.LibraryAPI.registerArea;

  /* =========================================================================
     1. PSICOLOGIA ESCOLAR E DA EDUCAÇÃO
     ========================================================================= */
  registerArea({
    id: "escolar",
    tagline: "A escola não é apenas um lugar de notas: é um território de mediação cultural, inclusão, vínculos e produção coletiva do aprender.",
    summary: "A Psicologia Escolar e da Educação investiga os processos de ensino, aprendizagem, desenvolvimento e convivência no interior das instituições educativas, articulando dimensões subjetivas, pedagógicas, relacionais e sócio-históricas. Longe do modelo clínico-remediativo que culpabiliza estudantes e famílias pelas dificuldades de escolarização, a perspectiva contemporânea compreende a escola como instituição viva atravessada por políticas públicas, desigualdades e práticas cotidianas. O campo dialoga com teorias cognitivas e sócio-históricas da aprendizagem (Ausubel, Vygotsky, Piaget, Wallon), com a pedagogia crítica de Paulo Freire e com a virada crítica brasileira inaugurada por Maria Helena Souza Patto e consolidada por Marilene Proença. Na prática, psicólogas e psicólogos escolares atuam junto a equipes docentes, gestão, estudantes, famílias e rede intersetorial para enfrentar a medicalização, efetivar a educação inclusiva e fortalecer a gestão democrática.",
    epistemology: {
      origin: "A aproximação entre Psicologia e Educação nasceu no final do século XIX e início do século XX fortemente marcada pelo paradigma psicométrico e higienista. Em 1905, na França, Alfred Binet e Théodore Simon criaram a primeira escala métrica de inteligência a pedido do Ministério da Instrução Pública para identificar crianças que necessitavam de apoio pedagógico especial — instrumento que, todavia, logo foi apropriado nos Estados Unidos e em outros países com viés classificatório e determinista. Ao longo da primeira metade do século XX, predominou o modelo médico-clínico de atuação escolar, no qual o psicólogo operava como aplicador de testes para diagnosticar supostas deficiências individuais e encaminhar 'alunos-problema' a classes especiais. Essa hegemonia começou a ser frontalmente questionada nas décadas de 1970 e 1980, em diálogo com a sociologia da educação (Bourdieu, Passeron) e com o materialismo histórico-dialético. No Brasil, o grande marco epistemológico dessa ruptura foram as obras 'Psicologia e Ideologia' (1984) e 'A Produção do Fracasso Escolar' (1990), de Maria Helena Souza Patto, que expuseram o papel ideológico de teorias como a da 'carência cultural' na naturalização da exclusão escolar das classes populares. A partir dessa virada crítica, consolidou-se a Psicologia Escolar Crítica, deslocando o foco do 'aluno com problema' para a rede de relações institucionais e pedagógicas que produzem o sucesso ou o fracasso escolar.",
      historicalContext: "No cenário internacional, a Psicologia Educacional desenvolveu-se em múltiplas vertentes: nos Estados Unidos, Edward Thorndike e depois David Ausubel e Jerome Bruner consolidaram pesquisas cognitivas sobre instrução e aprendizagem significativa, enquanto na União Soviética Lev Vygotsky articulou cultura, linguagem e educação escolar como motores do desenvolvimento humano. Na América Latina, o pensamento de Paulo Freire revolucionou a educação ao vincular alfabetização, diálogo crítico e emancipação social, influenciando profundamente a psicologia educativa brasileira. No Brasil, após a regulamentação da profissão em 1962 (Lei nº 4.119), os primeiros psicólogos nas escolas reproduziram inicialmente o consultório dentro da escola, aplicando testes e atendendo individualmente alunos encaminhados por queixas de aprendizagem ou comportamento. A partir da redemocratização, da Constituição de 1988, do Estatuto da Criança e do Adolescente (1990) e da Lei de Diretrizes e Bases da Educação Nacional (LDB, 1996), entidades como a ABRAPEE e o Sistema Conselhos de Psicologia passaram a defender uma atuação institucional, preventiva e comprometida com o direito público à educação. Após quase duas décadas de mobilização liderada por pesquisadoras como Marilene Proença e pelo CFP, foi sancionada a Lei nº 13.935/2019, que instituiu a presença obrigatória de serviços de Psicologia e Serviço Social nas redes públicas de educação básica em todo o país.",
      objectAndPurpose: "O objeto de estudo e intervenção da Psicologia Escolar e da Educação são os processos de escolarização, ensino-aprendizagem, constituição subjetiva e relações institucionais produzidos no contexto educativo formal e não formal. Sua finalidade ético-política é promover o desenvolvimento integral dos estudantes, qualificar as práticas pedagógicas, combater toda forma de exclusão, discriminação e medicalização e fortalecer a função social democratizadora da escola. O campo opera sobre o princípio da mediação institucional: dificuldades escolares nunca são reduzidas a déficits biológicos ou falhas morais isoladas, sendo analisadas na interseção entre currículo, formação docente, condições de trabalho, políticas públicas e realidade sociocultural das famílias. Busca-se, assim, construir escolas mais inclusivas, participativas, afetivamente seguras e comprometidas com a apropriação crítica do conhecimento científico e cultural."
    },
    authors: [
      {
        name: "Maria Helena Souza Patto",
        period: "1942–presente",
        landmarkWorks: "Psicologia e Ideologia (1984); A Produção do Fracasso Escolar: Histórias de Submissão e Rebeldia (1990); Introdução à Psicologia Escolar (org., 1981)",
        contribution: "Protagonista da virada crítica na Psicologia Escolar brasileira, Patto realizou uma etnografia rigorosa em escolas públicas de São Paulo para demonstrar que o fracasso escolar não decorre de inferioridade intelectual ou carência familiar das crianças pobres. Sua obra desconstruiu o discurso psicologizante e biologicista que transformava desigualdades sociais e precariedades institucionais em diagnósticos individuais de incapacidade. Ao resgatar a voz de crianças, mães e professoras, inaugurou uma epistemologia histórico-crítica que transformou a formação e a prática dos psicólogos escolares no Brasil."
      },
      {
        name: "Marilene Proença Rebello de Souza",
        period: "1955–presente",
        landmarkWorks: "Psicologia Escolar: Em Busca de Novos Rumos (org. com Adriana Marcondes Machado, 1997); Ouvindo Crianças na Escola (2010)",
        contribution: "Referência central na consolidação da Psicologia Escolar Crítica e na articulação com políticas públicas educacionais brasileiras, Marilene Proença desenvolveu metodologias concretas de intervenção diante da queixa escolar em oposição ao encaminhamento clínico-médico. Coordenou pesquisas nacionais sobre a atuação de psicólogos na rede pública e sobre a medicalização da vida escolar, além de desempenhar papel histórico na tramitação e aprovação da Lei nº 13.935/2019. Sua produção mostra como o psicólogo escolar atua como parceiro da equipe pedagógica na elaboração do Projeto Político-Pedagógico e na garantia do direito à aprendizagem."
      },
      {
        name: "David Paul Ausubel",
        period: "1918–2008",
        landmarkWorks: "The Psychology of Meaningful Verbal Learning (1963); Educational Psychology: A Cognitive View (1968); Aquisição e Retenção de Conhecimentos (2000)",
        contribution: "Psicólogo cognitivista norte-americano que formulou a Teoria da Aprendizagem Significativa, contrapondo-se tanto ao behaviorismo mecânico quanto ao ensino puramente memorístico. Demonstrou que o fator isolado mais importante que influencia a aprendizagem é aquilo que o aprendiz já sabe, cabendo ao educador investigar esses conhecimentos prévios (subsunçores) e ensinar a partir deles. Criou estratégias pedagógicas de grande aplicabilidade escolar, como os organizadores prévios, a diferenciação progressiva e a reconciliação integradora, posteriormente associadas aos mapas conceituais de Joseph Novak."
      },
      {
        name: "Lev Semionovitch Vygotsky",
        period: "1896–1934",
        landmarkWorks: "Psicologia Pedagógica (1926); A Construção do Pensamento e da Linguagem (1934); A Formação Social da Mente (org., 1978)",
        contribution: "Fundador da Psicologia Histórico-Cultural, Vygotsky revolucionou a compreensão da educação ao propor que o bom ensino é aquele que se adianta ao desenvolvimento, atuando na Zona de Desenvolvimento Proximal (ZDP). Destacou que as funções psicológicas superiores — atenção voluntária, memória lógica e formação de conceitos científicos — nascem nas relações sociais mediadas pela linguagem e pelos instrumentos culturais. No campo da educação inclusiva, seus estudos sobre defectologia anteciparam o modelo social da deficiência, defendendo que o desenvolvimento depende da qualidade das mediações sociais e não apenas da limitação orgânica."
      },
      {
        name: "Paulo Reglus Neves Freire",
        period: "1921–1997",
        landmarkWorks: "Educação como Prática da Liberdade (1967); Pedagogia do Oprimido (1970); Pedagogia da Autonomia (1996)",
        contribution: "Patrono da Educação Brasileira e referência mundial da pedagogia crítica, Paulo Freire criticou a 'educação bancária' — que trata o aluno como recipiente passivo de informações — e propôs a educação problematizadora e dialógica. Sua obra fornece à Psicologia Escolar fundamentos éticos sobre autonomia, escuta ativa, leitura crítica do mundo e valorização dos saberes comunitários no processo educativo. Ao enfatizar que ensinar exige rigorosidade metódica, afetividade e respeito à dignidade do educando, Freire inspira práticas democráticas, conselhos participativos e projetos de combate à evasão escolar."
      }
    ],
    deepConcepts: [
      {
        term: "Produção do Fracasso Escolar (Maria Helena Souza Patto)",
        shortPlain: "Conceito que rejeita a culpa individual do aluno pelo baixo rendimento e demonstra que o fracasso é produzido pela interação entre desigualdade social, políticas precárias e práticas escolares excludentes.",
        deepAnalysis: "Em 'A Produção do Fracasso Escolar' (1990), Maria Helena Souza Patto analisou minuciosamente a trajetória de crianças multirrepetentes em escolas públicas periféricas, desmontando explicações naturalizantes que atribuíam a não aprendizagem à suposta deficiência genética, imaturidade neurológica ou 'desestruturação familiar'. Patto evidenciou como o conceito ideológico de 'carência cultural' transformou diferenças de classe e linguagem em patologias individuais, legitimando práticas seletivas e rotuladoras dentro da própria instituição escolar. O fracasso escolar é compreendido como um fenômeno político-institucional produzido no encontro conflituoso entre políticas educacionais descontínuas, formação e remuneração docente precarizadas, burocracia escolar rígida e estereótipos de classe e raça dirigidos às famílias populares. Na pesquisa de campo, a autora mostrou que as mesmas crianças consideradas 'incapazes' em sala revelavam inteligência, criatividade e estratégias de resistência fora dos rituais mecânicos de avaliação. Esse conceito redirecionou toda a Psicologia Escolar brasileira: em vez de buscar 'o que há de errado na criança', o psicólogo investiga como a escola produz — ou bloqueia — condições efetivas para que todos aprendam.",
        clinicalOrPracticalIllustration: "Diante de uma turma de 3º ano com dez alunos encaminhados por 'suspeita de déficit cognitivo', a psicóloga escolar recusa aplicar testes individuais em série e observa a rotina pedagógica. Descobre alta rotatividade de professores, turmas superlotadas e ausência de mediação alfabetizadora, propondo rearranjos didáticos e formação docente em vez de laudos patologizantes."
      },
      {
        term: "Queixa Escolar e Desmedicalização da Educação",
        shortPlain: "A queixa escolar é o sintoma de uma rede de relações na escola, e a desmedicalização combate a transformação indevida de questões pedagógicas e sociais em transtornos médicos.",
        deepAnalysis: "O conceito de queixa escolar, sistematizado por Adriana Marcondes Machado e Marilene Proença (1997), parte da premissa de que o pedido de ajuda encaminhado por professores ou gestores sobre um aluno ('não presta atenção', 'é agitado', 'não aprende') nunca pertence apenas à criança, mas expressa impasses na relação ensinar-aprender e no funcionamento institucional. Quando essa queixa é acolhida de modo acrítico pelo paradigma biomédico, ocorre a medicalização da educação — processo analisado criticamente por Maria Aparecida Affonso Moysés e Cecília Collares — no qual comportamentos infantis esperados, conflitos relacionais ou falhas de ensino são convertidos em diagnósticos psiquiátricos precoces e tratados com psicofármacos. Desmedicalizar não significa negar a existência real de transtornos do neurodesenvolvimento ou de sofrimentos que necessitam de atenção em saúde, mas recusar o reducionismo biológico que apaga história, território e metodologia de ensino. Na intervenção crítica sobre a queixa escolar, o psicólogo escuta todos os atores envolvidos (criança, docentes, gestão e família), analisa produções escolares reais e co-constrói estratégias pedagógicas antes de qualquer hipótese diagnóstica. Essa postura protege a infância do estigma precoce e devolve à escola seu protagonismo formativo.",
        clinicalOrPracticalIllustration: "Um menino de 7 anos é encaminhado com pedido de 'avaliação para TDAH' porque se levanta constantemente da carteira. Ao observar a sala e conversar com o aluno, a psicóloga identifica que ele termina as tarefas muito rápido, fica ocioso e tem dificuldade de enxergar o quadro; um exame oftalmológico e atividades desafiadoras dissolvem a queixa sem necessidade de medicalização."
      },
      {
        term: "Aprendizagem Significativa, Subsunçores e Organizadores Prévios (David Ausubel)",
        shortPlain: "Para Ausubel, aprender significativamente ocorre quando uma nova ideia se ancora de modo lógico e não arbitrário nos conhecimentos prévios relevantes (subsunçores) do estudante.",
        deepAnalysis: "Na teoria cognitiva de David Ausubel (1968, 2000), a aprendizagem escolar distribui-se em um contínuo entre aprendizagem mecânica — memorização literal e arbitrária de informações isoladas, rapidamente esquecidas — e aprendizagem significativa, na qual o novo conteúdo se integra substantivamente à estrutura cognitiva pré-existente do aluno. Os conhecimentos prévios específicos que servem de ponto de ancoragem são chamados de subsunçores; nesse processo de interação, tanto a informação nova ganha significado quanto o subsunçor se modifica, ficando mais rico e diferenciado. Ausubel estabelece duas condições indispensáveis para que isso ocorra: o material de ensino deve ser potencialmente significativo (lógica e psicologicamente estruturado) e o aprendiz precisa apresentar disposição intencional para relacionar o novo ao que já conhece. Quando o estudante ainda não possui subsunçores adequados, o educador deve empregar organizadores prévios — materiais introdutórios em nível mais amplo de abstração que funcionam como 'pontes cognitivas' entre o repertório atual e o conteúdo alvo. A teoria valoriza ainda a diferenciação progressiva (partir das ideias mais gerais para as específicas) e a reconciliação integradora (explicitar semelhanças e diferenças entre conceitos aparentados), superando aulas puramente expositivas sem conexão com a vida do aprendiz.",
        clinicalOrPracticalIllustration: "Antes de ensinar fotossíntese no 6º ano, o professor inicia com uma roda sobre como plantas de casa mudam quando ficam sem luz ou água (ativando subsunçores) e apresenta um esquema visual comparando energia solar e alimentação (organizador prévio), permitindo que os alunos compreendam o processo em vez de decorar equações químicas."
      },
      {
        term: "Zona de Desenvolvimento Proximal (ZDP) e Mediação Pedagógica (Vygotsky)",
        shortPlain: "A ZDP é o espaço entre o que o estudante consegue fazer sozinho e o que realiza com apoio qualificado, mostrando que o ensino escolar promove o desenvolvimento.",
        deepAnalysis: "Lev Vygotsky (1934/2001) distinguiu dois níveis de desenvolvimento: o nível de desenvolvimento real, correspondente às tarefas que a criança já domina de forma independente, e o nível de desenvolvimento potencial, revelado naquilo que ela consegue realizar sob orientação de um adulto ou em colaboração com pares mais experientes. A distância dinâmica entre ambos constitui a Zona de Desenvolvimento Proximal (ZDP), que representa as funções psíquicas ainda em processo de maturação — 'os brotos do desenvolvimento', segundo a metáfora do autor. Ao contrário de concepções maturacionistas que esperam o aluno 'estar pronto' para então ensinar, Vygotsky sustenta que a aprendizagem escolar adequadamente mediada cria ZDP e impulsiona o desenvolvimento cognitivo e afetivo. A mediação pedagógica envolve signos, linguagem, instrumentos culturais e andaimes provisórios (conceito posteriormente expandido por Jerome Bruner como scaffolding), que vão sendo gradualmente retirados conforme o aluno internaliza a competência. Na prática escolar, trabalhar na ZDP valoriza a heterogeneidade da sala de aula: duplas e grupos cooperativos potencializam aprendizagens mútuas e transformam a diferença em recurso pedagógico.",
        clinicalOrPracticalIllustration: "Durante a produção de um texto argumentativo, uma estudante trava ao estruturar parágrafos sozinha, mas consegue formular excelentes argumentos quando debate oralmente com um colega e usa um roteiro de perguntas disparadoras proposto pela professora; após três semanas, passa a redigir de forma autônoma."
      },
      {
        term: "Educação Bancária vs. Educação Problematizadora (Paulo Freire)",
        shortPlain: "Freire contrapõe o ensino autoritário que deposita conteúdos prontos no aluno (educação bancária) a uma prática dialógica que forma sujeitos críticos e autônomos.",
        deepAnalysis: "Em 'Pedagogia do Oprimido' (1970), Paulo Freire analisa a chamada 'educação bancária' como uma concepção antidialógica na qual o educador é posicionado como detentor absoluto do saber e os educandos são reduzidos a 'vasilhas vazias' nas quais se depositam conteúdos desconectados de sua realidade concreta. Esse modelo silencia a curiosidade epistemológica, desestimula o pensamento crítico e reproduz relações sociais de submissão, gerando apatia, desmotivação e evasão escolar. Em contraposição, Freire propõe a educação problematizadora e libertadora, fundamentada no diálogo rigoroso, na pesquisa dos temas geradores ligados ao cotidiano da comunidade e na compreensão de que 'ninguém educa ninguém, ninguém educa a si mesmo, os homens se educam entre si, mediatizados pelo mundo'. Em 'Pedagogia da Autonomia' (1996), o autor reforça que essa postura não significa espontaneísmo nem perda de rigor científico: exige domínio técnico do professor, escuta ética, reconhecimento da afetividade e respeito à identidade cultural dos estudantes. Para a Psicologia Escolar, o pensamento freireano fundamenta dispositivos participativos — como grêmios, assembleias escolares e projetos interdisciplinares — que vinculam aprendizagem escolar a pertencimento e cidadania.",
        clinicalOrPracticalIllustration: "Em uma escola de ensino médio com altos índices de evasão, a equipe psicopedagógica e os docentes substituem palestras punitivas por assembleias estudantis e projetos investigativos sobre trabalho juvenil, transporte e cultura local, elevando o engajamento nas aulas de sociologia, português e matemática."
      },
      {
        term: "Educação Inclusiva, AEE e Lei Brasileira de Inclusão (LBI nº 13.146/2015)",
        shortPlain: "A educação inclusiva assegura o acesso, a permanência e a aprendizagem de todos na escola regular, exigindo eliminação de barreiras e Atendimento Educacional Especializado (AEE).",
        deepAnalysis: "Ancorada na Convenção da ONU sobre os Direitos das Pessoas com Deficiência e na Lei Brasileira de Inclusão (Lei nº 13.146/2015), a Educação Inclusiva parte do modelo social da deficiência: o impedimento não reside apenas em características corporais, sensoriais ou intelectuais da pessoa, mas nas barreiras arquitetônicas, comunicacionais, metodológicas e atitudinais erguidas pelo ambiente. Diferentemente da antiga integração — que exigia que o aluno se adaptasse à escola para ser aceito —, a inclusão exige que a instituição transforme suas práticas, currículos e avaliações para acolher a diversidade humana, incluindo estudantes com deficiência, Transtorno do Espectro Autista (TEA) e altas habilidades/superdotação. Dois pilares operacionais estruturam essa política no Brasil: o Atendimento Educacional Especializado (AEE), realizado preferencialmente nas Salas de Recursos Multifuncionais no contraturno de forma complementar ou suplementar (nunca substitutiva à sala comum), e o Plano Educacional Individualizado (PEI), documento vivo elaborado coletivamente para definir metas, recursos de tecnologia assistiva e flexibilizações razoáveis. O psicólogo escolar atua na desconstrução do capacitismo, no apoio aos professores regulares e de AEE e na mediação da convivência escolar para que a inclusão seja efetiva e não meramente formal.",
        clinicalOrPracticalIllustration: "Ao receber uma aluna autista não oralizada no 4º ano, a psicóloga escolar articula professor regente, professora do AEE e família para construir o PEI com comunicação aumentativa e alternativa (pranchas visuais), previsibilidade de rotina e sensibilização da turma contra o capacitismo, garantindo participação real nas atividades coletivas."
      }
    ],
    methodology: {
      settingAndStance: "O setting da Psicologia Escolar não é uma sala fechada de psicoterapia dentro da escola, mas o conjunto dos espaços educativos: salas de aula, sala dos professores, pátio, reuniões pedagógicas, conselhos de classe, encontros com famílias e instâncias da rede intersetorial. A postura profissional é institucional, dialógica, preventiva e colaborativa, recusando tanto o lugar de 'fiscal de professores' quanto o de 'clínico salvador' que recolhe alunos indesejados. O psicólogo escolar escuta múltiplas versões antes de intervir, valoriza o saber docente, analisa as condições materiais da instituição e atua de maneira articulada com o Projeto Político-Pedagógico (PPP). Pela Lei nº 13.935/2019, sua atuação na rede pública de educação básica integra equipes multiprofissionais em parceria direta com o Serviço Social.",
      coreTechniques: [
        {
          name: "Mapeamento Institucional e Participação no PPP",
          howItWorks: "Consiste em levantar dados sobre história da escola, perfil da comunidade, índices de evasão/reprovação, clima relacional e demandas prioritárias. A partir desse diagnóstico participativo, o psicólogo colabora na construção e revisão contínua do Projeto Político-Pedagógico para alinhar metas pedagógicas e cuidado psicossocial."
        },
        {
          name: "Análise Institucional da Queixa Escolar e Observação de Sala",
          howItWorks: "Em vez de testar isoladamente o estudante encaminhado, o profissional realiza entrevistas com professores e responsáveis, analisa cadernos e atividades, observa dinâmicas de sala de aula e escuta a própria criança ou adolescente. O foco é mapear o que facilita e o que obstrui a aprendizagem naquele contexto concreto."
        },
        {
          name: "Formação Continuada e Grupos Reflexivos com Docentes e Famílias",
          howItWorks: "Dispositivos grupais que oferecem espaço protegido para discutir desenvolvimento infantil, manejo de conflitos, saúde mental docente, práticas inclusivas e relações família-escola. Reduzem o isolamento profissional dos professores e substituem a culpabilização mútua por corresponsabilização."
        },
        {
          name: "Articulação em Rede Intersetorial e Práticas Restaurativas",
          howItWorks: "Envolve o acionamento ético e coordenado de UBS, CAPS Infantojuvenil, CRAS, CREAS e Conselho Tutelar quando há vulnerabilidade social, violência ou necessidade de atendimento clínico externo. No cotidiano escolar, inclui círculos restaurativos e mediação de conflitos para enfrentar bullying e violências."
        }
      ],
      ethicalBoundaries: "Segundo as Referências Técnicas do CREPOP/CFP para a Educação Básica e o Código de Ética Profissional, é vedado ao psicólogo escolar realizar psicoterapia clínica no espaço escolar (que possui outro enquadre e finalidade) ou emitir laudos estigmatizantes baseados apenas em testes aplicados fora de contexto. Deve-se assegurar sigilo rigoroso sobre informações sensíveis de estudantes e famílias, compartilhando com a equipe escolar apenas o estritamente necessário ao cuidado pedagógico (Art. 9º e 10º do Código de Ética). Diante de suspeita ou confirmação de maus-tratos ou violência contra crianças e adolescentes, o Art. 13 do ECA obriga a comunicação imediata ao Conselho Tutelar e à rede de proteção."
    },
    branches: [
      {
        name: "Psicologia Escolar Crítica (Maria Helena Souza Patto)",
        desc: "Virada crítica brasileira, desmontagem da ideologia da carência cultural, produção institucional do fracasso escolar e atuação comprometida com a escola pública.",
        levelId: "esc-teoria-fundamentos"
      },
      {
        name: "Teorias da Aprendizagem na Sala de Aula",
        desc: "Aprendizagem significativa (Ausubel), mediação e ZDP (Vygotsky), epistemologia genética (Piaget), afetividade (Wallon) e educação dialógica (Paulo Freire).",
        levelId: "esc-teoria-aprendizagem"
      },
      {
        name: "Políticas Públicas, PPP & Lei nº 13.935/2019",
        desc: "LDB, ECA, BNCC, Referências Técnicas do CREPOP/CFP, trabalho conjunto com Serviço Social e gestão democrática escolar.",
        levelId: "esc-teoria-politicas"
      },
      {
        name: "Motivação, Autorregulação & Afeto na Escola",
        desc: "Metas de aprendizagem, autoeficácia acadêmica, metacognição, clima afetivo em sala e prevenção da evasão e do adoecimento docente.",
        levelId: "esc-teoria-motivacao-escolar"
      }
    ],
    everydayExample: {
      title: "Na prática: quando a escola pede 'laudo' para uma turma inteira",
      scenario: "Em uma escola municipal, a coordenação solicita à psicóloga da rede que avalie nove alunos do 5º ano por 'indisciplina grave e suspeita de déficit de atenção', relatando que a professora está exausta e cogitando afastamento médico.",
      breakdown: [
        "1. Escuta ampliada da queixa: Em vez de retirar as nove crianças para testagem individual, a psicóloga conversa com a professora, a gestão, os alunos e as famílias, observando duas aulas completas.",
        "2. Leitura institucional: Percebe-se uma sala com 38 estudantes, ventilação precária, ausência de apoio para dois alunos com deficiência e uma professora sobrecarregada sem momentos coletivos de planejamento.",
        "3. Intervenção no contexto: A psicóloga propõe rearranjo de grupos cooperativos (ZDP de Vygotsky), articulação imediata com a sala de AEE para construir os PEIs e rodas de escuta com a turma para pactuar combinados de convivência.",
        "4. Cuidado com a saúde docente e desmedicalização: Com apoio da gestão, cria-se um grupo mensal de suporte pedagógico para professores e encaminha-se à UBS apenas um estudante que apresentava sofrimento emocional específico, evitando oito rotulações indevidas."
      ]
    },
    clinicalView: {
      title: "Eixos Centrais da Atuação Escolar & Educacional",
      items: [
        {
          label: "Atuação Institucional e Pedagógica",
          text: "Participação no PPP, conselhos de classe, análise de práticas avaliativas, mediação de conflitos e construção de metodologias que favoreçam aprendizagem significativa e pertencimento."
        },
        {
          label: "Inclusão e Enfrentamento à Medicalização",
          text: "Desconstrução de estigmas e capacitismo, construção colaborativa de PEIs junto ao AEE, escuta crítica da queixa escolar e garantia do direito à educação sem patologização."
        },
        {
          label: "Convivência, Orientação Profissional e Saúde Docente",
          text: "Prevenção ao bullying e violências via práticas restaurativas, projetos de vida e orientação profissional no ensino médio, e ações preventivas frente ao burnout de educadores."
        }
      ]
    },
    myths: [
      {
        myth: "O papel do psicólogo na escola é fazer psicoterapia individual com alunos problemáticos.",
        reality: "A escola não é um ambulatório clínico. O psicólogo escolar atua institucionalmente sobre relações, práticas pedagógicas, clima escolar e inclusão; casos que exigem psicoterapia individual são encaminhados para a rede de saúde (SUS/clínicas)."
      },
      {
        myth: "Se uma criança não acompanha a turma, o problema quase sempre é um transtorno neurológico ou falta de apoio da família.",
        reality: "A Psicologia Escolar Crítica (Patto) demonstra que dificuldades de escolarização resultam de múltiplos fatores — didáticos, institucionais, sociais e afetivos. Diagnosticar precocemente sem investigar a escola produz medicalização e estigma."
      },
      {
        myth: "Inclusão escolar significa apenas matricular alunos com deficiência e deixá-los socializando sem exigir aprendizagem.",
        reality: "A LBI (Lei nº 13.146/2015) assegura o direito pleno à aprendizagem com acessibilidade, AEE e PEI. Reduzir a inclusão à mera presença física reproduz exclusão dentro da própria escola."
      }
    ],
    critiquesAndDebates: "Os debates contemporâneos na Psicologia Escolar brasileira giram em torno da efetiva implementação da Lei nº 13.935/2019 nos municípios e estados, frequentemente entravada por restrições orçamentárias, contratações precárias e incompreensão de gestores públicos que ainda esperam um modelo clínico-individualizante nas secretarias de educação. Outro debate crucial envolve a tensão entre a crítica necessária à hipermedicalização da infância e o risco de minimizar sofrimentos reais ou atrasar o reconhecimento ético de neurodivergências (como TEA, TDAH e dislexia) que efetivamente se beneficiam de adaptações pedagógicas e suporte interdisciplinar. Discute-se também o impacto da plataformização do ensino, das avaliações padronizadas em larga escala e da precarização do trabalho docente sobre a autonomia pedagógica e a saúde mental de professores. Além disso, o recrudescimento de violências extremas em escolas brasileiras desafia o campo a responder com prevenção comunitária, fortalecimento de vínculos e mediação democrática, rechaçando propostas puramente punitivas ou militarizadas. Por fim, a agenda antirracista e de equidade de gênero na educação exige que a Psicologia Escolar incorpore explicitamente marcadores interseccionais na análise do currículo e das trajetórias escolares.",
    studyQuestions: [
      "Como Maria Helena Souza Patto contrapõe o conceito de 'produção do fracasso escolar' às explicações tradicionais baseadas na 'carência cultural' e nos testes psicométricos?",
      "De que maneira a Teoria da Aprendizagem Significativa (Ausubel) e a Zona de Desenvolvimento Proximal (Vygotsky) podem orientar um psicólogo escolar ao apoiar professores diante de uma queixa escolar?",
      "Quais são os limites éticos e técnicos que diferenciam a atuação institucional do psicólogo escolar (Lei nº 13.935/2019 e CREPOP/CFP) do atendimento psicoterápico clínico, especialmente no enfrentamento à medicalização?"
    ],
    references: {
      books: [
        "Ausubel, D. P. (2003). Aquisição e retenção de conhecimentos: Uma perspectiva cognitiva (L. Teopisto, Trad.). Plátano Edições Técnicas. (Obra original publicada em 2000)",
        "Freire, P. (2019). Pedagogia do oprimido (67ª ed.). Paz e Terra. (Obra original publicada em 1970)",
        "Machado, A. M., & Souza, M. P. R. (Orgs.). (2004). Psicologia escolar: Em busca de novos rumos (4ª ed.). Casa do Psicólogo. (Obra original publicada em 1997)",
        "Patto, M. H. S. (2015). A produção do fracasso escolar: Histórias de submissão e rebeldia (4ª ed.). Intermeios. (Obra original publicada em 1990)",
        "Vigotski, L. S. (2001). A construção do pensamento e da linguagem (P. Bezerra, Trad.). Martins Fontes. (Obra original publicada em 1934)"
      ],
      articles: [
        "Brasil. (2015). Lei nº 13.146, de 6 de julho de 2015. Institui a Lei Brasileira de Inclusão da Pessoa com Deficiência (Estatuto da Pessoa com Deficiência). Diário Oficial da União.",
        "Brasil. (2019). Lei nº 13.935, de 11 de dezembro de 2019. Dispõe sobre a prestação de serviços de psicologia e de serviço social nas redes públicas de educação básica. Diário Oficial da União.",
        "Conselho Federal de Psicologia. (2019). Referências técnicas para atuação de psicólogas(os) na educação básica (2ª ed.). CFP / CREPOP.",
        "Patto, M. H. S. (1997). Para uma crítica da razão psicométrica. Psicologia USP, 8(1), 47–62."
      ]
    }
  });

  /* =========================================================================
     2. PSICOLOGIA INSTITUCIONAL, ORGANIZACIONAL E DO TRABALHO (POT)
     ========================================================================= */
  registerArea({
    id: "pot",
    tagline: "Trabalhar nunca é apenas executar tarefas: nas organizações e instituições disputam-se sentidos, reconhecimento, poder, saúde mental e criação coletiva.",
    summary: "A Psicologia Institucional, Organizacional e do Trabalho (POT) reúne tradições teóricas e práticas voltadas à compreensão das relações entre sujeitos, grupos, organizações e instituições na atividade laboral. O campo articula três grandes eixos historicamente tensionados: a Psicologia Institucional e a Análise Institucional (José Bleger, René Lourau, Georges Lapassade, Pichon-Rivière e Marlene Guirado), focadas nas dinâmicas inconscientes, políticas e discursivas das instituições; as Clínicas do Trabalho (Christophe Dejours e Yves Clot), dedicadas ao sofrimento, prazer, reconhecimento e poder de agir no trabalho real; e a Psicologia Organizacional (Elton Mayo, Edgar Schein, Amy Edmondson), dedicada à cultura, liderança, aprendizagem coletiva e gestão de pessoas. No Brasil contemporâneo, a área enfrenta desafios urgentes como a síndrome de burnout, o assédio moral, a precarização digital e a construção de ambientes laborais eticamente saudáveis e inclusivos.",
    epistemology: {
      origin: "A Psicologia do Trabalho nasceu no início do século XX como Psicologia Industrial, estreitamente vinculada à Administração Científica de Frederick Taylor e à necessidade fabril de selecionar trabalhadores 'aptos' por meio de testes psicotécnicos — marco ilustrado pela obra 'Psychology and Industrial Efficiency' (1913), de Hugo Münsterberg. Entre 1924 e 1932, os célebres Estudos de Hawthorne conduzidos por Elton Mayo e colaboradores na Western Electric provocaram a primeira grande virada: demonstraram que produtividade e engajamento não respondiam apenas a fatores físicos ou incentivos salariais, mas à organização informal, às normas grupais e ao sentimento de ser escutado (Escola das Relações Humanas). Nas décadas de 1960 e 1970, duas poderosas rupturas críticas ampliaram radicalmente o horizonte epistemológico para além da lógica gerencial. Na Argentina, José Bleger publicou 'Psico-higiene e Psicologia Institucional' (1966) e Enrique Pichon-Rivière sistematizou os Grupos Operativos, trazendo a psicanálise e a saúde coletiva para o interior das instituições; na França, René Lourau ('A Análise Institucional', 1970) e Georges Lapassade fundaram a Análise Institucional (Socioanálise), desvendando as relações de poder e a dialética instituído–instituinte. Paralelamente, nos anos 1980, Christophe Dejours inaugurou a Psicodinâmica do Trabalho com 'A Loucura do Trabalho' (1980), seguida nos anos 1990 pela Clínica da Atividade de Yves Clot, colocando a subjetividade e a saúde do trabalhador no centro do debate.",
      historicalContext: "No Brasil, as raízes da área remontam às décadas de 1920 e 1940, com os serviços de seleção profissional nas ferrovias paulistas (Roberto Mange), no IDORT e no Instituto de Seleção e Orientação Profissional (ISOP), criado em 1947 por Emilio Mira y López na Fundação Getulio Vargas. Durante décadas, a 'Psicologia Industrial' e depois a 'Psicologia Organizacional' concentraram-se em recrutamento, treinamento e avaliação de desempenho em empresas privadas, o que gerou fortes críticas acadêmicas nos anos 1970–1980 quanto ao risco de o psicólogo atuar como mero instrumento de controle patronal. A entrada da Psicologia Institucional argentina e da Análise Institucional francesa — com forte interlocução brasileira liderada por autoras como Marlene Guirado, Gregório Baremblitt e Heliana Conde Rodrigues —, somada à consolidação da Psicologia do Trabalho e da Saúde do Trabalhador no SUS, redefiniu o campo como 'Psicologia Organizacional e do Trabalho' (POT) articulada à análise institucional. A partir dos anos 2000, a criação da SBPOT, a inclusão da Síndrome de Burnout na CID-11 (OMS) como fenômeno ocupacional e a atualização das normas de saúde e segurança (como a incorporação dos riscos psicossociais na NR-1) reforçaram a dimensão ética e sanitária da área.",
      objectAndPurpose: "O objeto de estudo da área compreende as interações dinâmicas entre a subjetividade humana, os coletivos de trabalho, as estruturas organizacionais e as lógicas institucionais que atravessam o trabalhar. Sua finalidade é dupla e exige constante vigilância ética: promover saúde mental, autonomia, sentido, segurança psicológica e justiça nas relações de trabalho, ao mesmo tempo em que analisa e transforma processos institucionais que produzem adoecimento, alienação ou violência. Seus princípios centrais recusam tanto o reducionismo individualizante (culpar o trabalhador pelo próprio estresse) quanto a ilusão de neutralidade absoluta do profissional. Trata-se de reconhecer o trabalho como operador fundamental da construção identitária e da saúde psíquica — podendo ser fonte de realização e sublimação ou de sofrimento patogênico conforme a organização do trabalho."
    },
    authors: [
      {
        name: "José Bleger",
        period: "1922–1972",
        landmarkWorks: "Psico-higiene e Psicologia Institucional (1966); Temas de Psicologia: Entrevista e Grupos (1971); Psicologia da Conduta (1963)",
        contribution: "Psiquiatra e psicanalista argentino, Bleger fundou as bases da Psicologia Institucional na América Latina ao propor que o psicólogo deve deslocar-se da clínica individual curativa para a 'psico-higiene' — a intervenção preventiva nas instituições cotidianas onde as pessoas vivem, estudam e trabalham. Formulou o rigoroso conceito de enquadre institucional e demonstrou que o psicólogo é um assessor técnico autônomo, nunca um empregado subordinado aos interesses de controle da direção. Sua obra inspirou gerações de profissionais brasileiros, inclusive a Psicologia Institucional formulada por Marlene Guirado."
      },
      {
        name: "René Lourau & Georges Lapassade",
        period: "Lourau: 1933–2000 | Lapassade: 1924–2008",
        landmarkWorks: "A Análise Institucional (Lourau, 1970); Grupos, Organizações e Instituições (Lapassade, 1967); Chaves da Sociologia (Lapassade & Lourau, 1972)",
        contribution: "Criadores da Análise Institucional francesa (Socioanálise), Lourau e Lapassade redefiniram o conceito de instituição não como um prédio ou empresa, mas como um movimento dialético contínuo entre forças do instituído (normas estabelecidas) e do instituinte (criação e contestação). Desenvolveram operadores metodológicos decisivos como o analisador, a análise da encomenda e da demanda, a autogestão e a análise de implicação — exigindo que o interventor analise seus próprios vínculos libidinais, profissionais e políticos com o campo. Sua abordagem abriu caminhos para intervenções críticas em hospitais, escolas, empresas e políticas públicas."
      },
      {
        name: "Enrique Pichon-Rivière",
        period: "1907–1977",
        landmarkWorks: "O Processo Grupal (1971); Teoria do Vínculo (1980)",
        contribution: "Psicanalista e psicólogo social suíço-argentino, Pichon-Rivière concebeu os Grupos Operativos como dispositivo privilegiado de intervenção em instituições, hospitais e organizações. Definiu o grupo como um conjunto restrito de pessoas ligadas por constantes de tempo e espaço, articuladas por mútua representação interna em torno de uma tarefa explícita e implícita. Criou os conceitos de ECRO (Esquema Conceitual, Referencial e Operativo), ansiedades básicas diante da mudança (medo da perda e medo do ataque) e papéis grupais móveis (porta-voz, líder, bode expiatório e sabotador)."
      },
      {
        name: "Christophe Dejours",
        period: "1949–presente",
        landmarkWorks: "A Loucura do Trabalho (1980); A Banalização da Injustiça Social (1998); Trabalho Vivo (2009)",
        contribution: "Médico psiquiatra, psicanalista e ergonomista francês, Dejours fundou a Psicodinâmica do Trabalho ao investigar não apenas como o trabalho adoece, mas sobretudo como a maioria dos trabalhadores consegue manter a normalidade psíquica mesmo sob pressões severas. Formulou a distinção clássica entre trabalho prescrito e trabalho real, descreveu as estratégias defensivas individuais e coletivas contra o sofrimento e demonstrou o papel central do reconhecimento (julgamentos de utilidade e de beleza) na transformação do sofrimento em prazer e identidade. Seus livros oferecem uma das críticas mais contundentes aos modelos contemporâneos de avaliação individualizada de desempenho e gestão pelo medo."
      },
      {
        name: "Yves Clot & Edgar Schein",
        period: "Clot: 1952–presente | Schein: 1928–2023",
        landmarkWorks: "A Função Psicológica do Trabalho (Clot, 1999); Trabalho e Poder de Agir (Clot, 2008); Cultura Organizacional e Liderança (Schein, 1985/2010)",
        contribution: "Representando duas grandes frentes da área, Yves Clot desenvolveu na França a Clínica da Atividade (em diálogo com Vygotsky e Bakhtin), diferenciando a atividade realizada do 'real da atividade' e criando o método de autoconfrontação para ampliar o gênero profissional e o poder de agir dos trabalhadores. Já Edgar Schein, referência maior da Psicologia Organizacional, estruturou o modelo clássico dos três níveis da cultura organizacional (artefatos visíveis, valores declarados e pressupostos básicos subjacentes) e a consultoria de processos. Juntos, ilustram a riqueza do diálogo entre análise clínica do trabalho vivo e compreensão sistêmica das culturas organizacionais."
      }
    ],
    deepConcepts: [
      {
        term: "Instituído, Instituinte, Analisador e Análise de Implicação (Lourau & Lapassade)",
        shortPlain: "Na Análise Institucional, toda instituição resulta da tensão entre normas fixas (instituído) e forças de mudança (instituinte), reveladas por analisadores e pela análise de implicação do psicólogo.",
        deepAnalysis: "Em 'A Análise Institucional' (1970), René Lourau — em estreito diálogo com Georges Lapassade — rompe com a visão estática que confunde instituição com estabelecimento físico. Para os autores, a instituição é um processo dialético composto por três momentos: o instituído (o que está cristalizado em leis, normas, rotinas e hierarquias), o instituinte (as forças criadoras, desejos e movimentos que questionam e transformam o estabelecido) e a institucionalização (o movimento histórico pelo qual o instituinte se converte em novo instituído). Para tornar visíveis as contradições e jogos de poder geralmente encobertos pelo cotidiano burocrático, a socioanálise apoia-se no conceito de analisador: um acontecimento espontâneo (como uma greve, um alto índice de absenteísmo ou uma crise setorial) ou um dispositivo artificialmente criado na intervenção que faz a instituição 'falar'. Outro pilar é a distinção entre encomenda (o pedido oficial de quem contrata o psicólogo, muitas vezes pedindo adaptação) e demanda (as necessidades múltiplas e muitas vezes silenciadas dos diversos grupos). Por fim, Lourau substitui o mito positivista da neutralidade pela análise de implicação: o profissional está sempre implicado afetiva, financeira, teórica e politicamente no campo, devendo analisar continuamente essa implicação para não reproduzir opressões.",
        clinicalOrPracticalIllustration: "Contratada por uma empresa que pede 'palestra motivacional contra faltas' (encomenda), a psicóloga institucional lê o alto absenteísmo como um analisador. Ao escutar equipes, descobre metas abusivas e chefias autoritárias, restituindo essa contradição ao coletivo em vez de apenas adestrar funcionários."
      },
      {
        term: "Psico-higiene, Enquadre e Práticas Discursivas Institucionais (Bleger & Guirado)",
        shortPlain: "Bleger propõe a psico-higiene preventiva sob enquadre autônomo nas instituições, enquanto Marlene Guirado analisa a instituição como conjunto de práticas e discursos cotidianos.",
        deepAnalysis: "Em 'Psico-higiene e Psicologia Institucional' (1966), José Bleger formula uma estratégia de saúde mental coletiva segundo a qual o psicólogo não deve esperar o adoecimento grave no consultório, mas atuar preventivamente nas instituições que estruturam a vida cotidiana. Para que essa intervenção não seja capturada pela direção institucional, Bleger insiste na clareza rigorosa do enquadre (contrato de trabalho): definição transparente de objetivos, independência técnica, sigilo, acesso a todos os setores e recusa de assumir papéis gerenciais ou punitivos. No Brasil, Marlene Guirado aprofundou criticamente a proposta de Bleger articulando-a à análise do discurso francesa (Foucault e Maingueneau) e à sociologia de Guilhon Albuquerque. Para Guirado, a instituição não é um ente abstrato acima das pessoas, mas um conjunto de práticas sociais concretas que se repetem, legitimam lugares de poder e são sustentadas por discursos que naturalizam 'quem pode falar e quem deve obedecer'. O trabalho do psicólogo institucional consiste em escutar a cena discursiva dessas práticas, criando deslocamentos que permitam aos sujeitos reconhecer como reproduzem — e como podem transformar — as relações institucionais em que estão inseridos.",
        clinicalOrPracticalIllustration: "Em um serviço público onde técnicos reclamam que 'os usuários não valorizam nada', uma intervenção inspirada em Bleger e Guirado preserva enquadre ético de escuta coletiva e analisa como esse discurso naturaliza a distância da equipe, abrindo espaço para novas práticas de acolhimento."
      },
      {
        term: "Grupos Operativos, ECRO e Dinâmica de Papéis (Enrique Pichon-Rivière)",
        shortPlain: "O Grupo Operativo reúne pessoas em torno de uma tarefa comum para elaborar ansiedades diante da mudança e promover aprendizagem coletiva e adaptação ativa à realidade.",
        deepAnalysis: "Desenvolvido por Enrique Pichon-Rivière a partir de sua célebre intervenção no Hospício de Las Mercedes e sistematizado em 'O Processo Grupal' (1971), o Grupo Operativo é uma técnica de trabalho grupal centrada na tarefa. Pichon distingue dois níveis inseparáveis: a tarefa explícita (o objetivo manifesto, como melhorar um fluxo de trabalho ou estudar um tema) e a tarefa implícita (a elaboração das ansiedades inconscientes mobilizadas pelo encontro e pela mudança). Toda situação nova desperta duas ansiedades básicas: o medo da perda (ansiedade depressiva ligada ao abandono de referências conhecidas) e o medo do ataque (ansiedade paranoide frente ao desconhecido), que geram resistência à mudança ou 'pré-tarefa'. No processo grupal, o coletivo constrói progressivamente um ECRO (Esquema Conceitual, Referencial e Operativo) comum, por meio do qual papéis funcionais circulam de forma saudável — o líder de mudança, o porta-voz (que enuncia algo latente do grupo todo), o bode expiatório (depositário das tensões) e o sabotador. O coordenador atua como copensor que interpreta obstáculos sem ocupar o lugar de autoridade salvadora, visando que o grupo alcance adaptação ativa e criativa à realidade.",
        clinicalOrPracticalIllustration: "Durante a fusão de dois departamentos hospitalares, a psicóloga coordena um Grupo Operativo semanal. Quando um técnico questiona duramente o novo sistema e é criticado pelos colegas, ela o reconhece como porta-voz do medo coletivo de perder autonomia, destravando o diálogo e evitando que ele se cristalize como bode expiatório."
      },
      {
        term: "Trabalho Prescrito vs. Trabalho Real, Defesas e Reconhecimento (Christophe Dejours)",
        shortPlain: "Entre a norma oficial (trabalho prescrito) e os imprevistos concretos (trabalho real) existe sempre uma lacuna que exige inteligência prática e precisa de reconhecimento para gerar saúde.",
        deepAnalysis: "Fundamento da Psicodinâmica do Trabalho de Christophe Dejours (1980, 2009), a distinção herdada da ergonomia francesa entre trabalho prescrito (normas, metas, scripts e manuais definidos pela organização) e trabalho real (imprevistos, falhas técnicas, demandas humanas e contradições encontradas no cotidiano) revela que trabalhar nunca é mera obediência mecânica. Para preencher essa lacuna inevitável, o trabalhador mobiliza sua subjetividade, seu corpo e sua 'inteligência astuciosa' (métis), vivenciando inevitavelmente um encontro com o fracasso provisório que gera sofrimento. Esse sofrimento pode evoluir por duas vias opostas: o sofrimento criativo, quando há autonomia e espaço de deliberação para inventar soluções, ou o sofrimento patogênico, quando a organização rígida impede a criação e obriga o trabalhador a construir estratégias defensivas (como negação do risco, cinismo ou hiperativismo) que anestesiam a dor sem transformar sua causa. O operador decisivo que converte sofrimento em prazer e fortalecimento identitário é o reconhecimento — estruturado pelo julgamento de utilidade (feito por chefias e clientes sobre a contribuição social/econômica) e pelo julgamento de beleza (feito pelos pares sobre a qualidade técnica conforme as regras do ofício). Sem reconhecimento e sem cooperação, instala-se o risco de adoecimento psíquico grave e até de suicídio relacionado ao trabalho.",
        clinicalOrPracticalIllustration: "Atendentes de telemarketing recebem um script rígido de 3 minutos (trabalho prescrito), mas lidam com sistemas lentos e clientes idosos desesperados (trabalho real). Quando a empresa pune desvios do script e ignora o esforço real, cresce o sofrimento patogênico e o afastamento por transtornos ansiosos."
      },
      {
        term: "Clínica da Atividade, Real da Atividade e Poder de Agir (Yves Clot)",
        shortPlain: "Yves Clot mostra que o trabalho real inclui também tudo aquilo que o trabalhador gostaria de fazer mas foi impedido, sendo a saúde ligada à ampliação coletiva do poder de agir.",
        deepAnalysis: "Na Clínica da Atividade — apresentada em 'A Função Psicológica do Trabalho' (1999) e 'Trabalho e Poder de Agir' (2008) —, Yves Clot amplia a tradição ergonômica e vigotskiana ao distinguir a atividade realizada (o comportamento observável que efetivamente aconteceu) do real da atividade. O real da atividade abrange não só o que se fez, mas também o que não se pôde fazer, o que se tentou sem êxito, o que se pensou em fazer e o que precisou ser refeito sob constrangimento — ou seja, a 'atividade impedida', grande fonte de fadiga e desgaste psíquico. Para Clot, a saúde no trabalho não é mera ausência de doença, mas a capacidade de manter vivo o poder de agir sobre o próprio meio e sobre si mesmo. Esse poder apoia-se no gênero profissional (a memória coletiva, tácita e compartilhada de regras e soluções de um ofício, construída historicamente pelos pares) e no estilo individual (a singularidade com que cada trabalhador recria o gênero). Quando a gestão isola indivíduos e destrói o gênero profissional, o trabalhador fica solitário diante do real; por isso, métodos como a autoconfrontação colocam o coletivo para debater o trabalho bem-feito e revitalizar o ofício.",
        clinicalOrPracticalIllustration: "Motoristas de ônibus relatam exaustão intensa não apenas pelo trânsito, mas por não conseguirem parar com calma para idosos devido ao controle eletrônico rigoroso de minutos (atividade impedida). Em sessões de autoconfrontação cruzada filmadas com pares, o coletivo reconstrói propostas concretas de ajuste de rotas e devolve vitalidade ao gênero profissional."
      },
      {
        term: "Cultura Organizacional, Segurança Psicológica e Síndrome de Burnout",
        shortPlain: "A cultura orienta crenças profundas de uma organização (Schein); a segurança psicológica permite aprender sem medo (Edmondson); e sua ruptura crônica favorece o burnout ocupacional (Maslach).",
        deepAnalysis: "Edgar Schein (1985/2010) definiu a cultura organizacional como um padrão de pressupostos básicos compartilhados aprendidos por um grupo ao resolver problemas de adaptação externa e integração interna, estruturado em três níveis: artefatos visíveis (layout, vestimenta, rituais), valores declarados (missão, códigos publicados) e pressupostos básicos subjacentes (crenças tácitas e inconscientes que realmente governam as decisões). Frequentemente há um abismo entre os valores estampados na parede ('saúde em primeiro lugar') e os pressupostos reais ('quem descansa não está comprometido'). Nesse terreno atua o conceito de segurança psicológica, formulado por Amy Edmondson (1999): a crença compartilhada por uma equipe de que o ambiente é seguro para assumir riscos interpessoais — fazer perguntas, admitir erros, propor ideias ou discordar — sem sofrer humilhação ou retaliação. Quando a cultura combina sobrecarga crônica, baixa autonomia, injustiça, ausência de segurança psicológica e assédio moral, emerge a Síndrome de Burnout, conceituada por Christina Maslach e Michael Leiter (2016) e classificada na CID-11 como fenômeno ocupacional (QD85), caracterizada por três dimensões: exaustão emocional/física, cinismo ou distanciamento mental em relação ao trabalho e sensação de ineficácia profissional.",
        clinicalOrPracticalIllustration: "Uma empresa de tecnologia exibe cartazes sobre 'inovação e bem-estar' (valores declarados), mas pune publicamente quem reporta atrasos e envia mensagens fora do expediente (pressupostos reais). Sem segurança psicológica, erros são escondidos até gerarem crises e múltiplos profissionais desenvolvem burnout."
      }
    ],
    methodology: {
      settingAndStance: "A intervenção em Psicologia Institucional, Organizacional e do Trabalho ocorre em múltiplos settings: fábricas, hospitais, órgãos públicos, empresas privadas, cooperativas, sindicatos e ambientes de trabalho remoto. A postura técnica exige rigor ético diante da tensão estrutural entre capital e trabalho: o psicólogo não atua como polícia comportamental nem como porta-voz acrítico da gestão, tampouco reduz problemas estruturais a falhas individuais de resiliência. É indispensável esclarecer o contrato (enquadre), assegurar transparência sobre quem acessará os resultados, proteger o sigilo individual e sustentar espaços de escuta coletiva que promovam saúde, justiça organizacional e autonomia.",
      coreTechniques: [
        {
          name: "Análise de Encomenda/Demanda e Restituição Institucional",
          howItWorks: "Dispositivo da Análise Institucional que desnaturaliza o pedido inicial da contratante, escuta todos os segmentos envolvidos (inclusive os silenciados) e devolve sistematicamente as análises ao coletivo (restituição) para que os próprios participantes deliberem mudanças."
        },
        {
          name: "Grupos Operativos e Espaços Coletivos de Deliberação",
          howItWorks: "Rodas estruturadas de trabalhadores (inspiradas em Pichon-Rivière e Dejours) voltadas à discussão das contradições entre trabalho prescrito e real, elaboração de ansiedades diante de mudanças e reconstrução de laços de cooperação e reconhecimento."
        },
        {
          name: "Autoconfrontação e Análise Ergonômica do Trabalho (AET)",
          howItWorks: "Na AET observa-se minuciosamente a atividade real no posto de trabalho para adaptá-lo ao trabalhador; na autoconfrontação (Clot), trabalhadores assistem e debatem gravações da própria atividade com o pesquisador e com pares, reativando o gênero profissional."
        },
        {
          name: "Gestão de Riscos Psicossociais e Seleção Ética por Competências",
          howItWorks: "Mapeamento sistematizado de fatores organizacionais de adoecimento (sobrecarga, assédio, ambiguidade de papéis, falta de autonomia) articulado a planos preventivos, bem como processos seletivos, avaliações de desempenho e T&D livres de vieses discriminatórios e baseados em instrumentos válidos no SATEPSI."
        }
      ],
      ethicalBoundaries: "O psicólogo em contextos institucionais e organizacionais rege-se pelo Código de Ética Profissional do Psicólogo, pela Resolução CFP nº 06/2019 (documentos), pela Resolução CFP nº 31/2022 (SATEPSI para testes em seleção) e pelas Referências Técnicas do CREPOP para POT. É estritamente vedado utilizar entrevistas, avaliações psicológicas ou dados de saúde mental para perseguir trabalhadores, embasar demissões discriminatórias ou violar o sigilo profissional entregando prontuários à chefia. Em situações de assédio moral, violência institucional ou risco ocupacional grave, o compromisso ético do profissional é com a dignidade humana e a saúde do trabalhador, devendo posicionar-se tecnicamente pela transformação das condições de trabalho."
    },
    branches: [
      {
        name: "Psicologia Institucional & Análise Institucional",
        desc: "Psico-higiene e enquadre (José Bleger), instituído/instituinte, analisador e implicação (Lourau & Lapassade) e práticas discursivas (Marlene Guirado).",
        levelId: "pot-teoria-institucional"
      },
      {
        name: "Psicodinâmica do Trabalho & Clínicas do Trabalho",
        desc: "Trabalho prescrito vs. real, estratégias defensivas e reconhecimento (Dejours), Clínica da Atividade (Yves Clot) e Ergologia (Yves Schwartz).",
        levelId: "pot-teoria-trabalho"
      },
      {
        name: "Cultura, Clima, Liderança & Segurança Psicológica",
        desc: "Estudos de Hawthorne (Elton Mayo), níveis da cultura organizacional (Edgar Schein), estilos de liderança, motivação e segurança psicológica (Edmondson).",
        levelId: "pot-teoria-organizacoes"
      },
      {
        name: "Grupos Operativos, Ergonomia & Dispositivos",
        desc: "Grupos Operativos, ECRO e papéis (Pichon-Rivière), Análise Ergonômica do Trabalho (AET) e dispositivos contemporâneos de intervenção institucional.",
        levelId: "pot-teoria-grupos-dispositivos"
      }
    ],
    everydayExample: {
      title: "Na prática: alta rotatividade e adoecimento em um hospital privado",
      scenario: "A diretoria de um hospital contrata uma consultoria de POT preocupada com o aumento de 40% nos afastamentos por ansiedade e burnout na equipe de enfermagem do pronto-socorro, pedindo um 'programa de mindfulness e resiliência'.",
      breakdown: [
        "1. Recusa do reducionismo individual: A psicóloga aceita a encomenda apenas com liberdade para realizar diagnóstico institucional e escuta da atividade real, explicando que técnicas individuais de relaxamento não resolvem sobrecarga estrutural.",
        "2. Escuta do trabalho real (Dejours/Clot): Observações de plantão e grupos focais revelam dimensionamento insuficiente de pessoal, plantões dobrados sem pausa real, falta de autonomia para decisões urgentes e ausência de reconhecimento das chefias.",
        "3. Restituição e intervenção organizacional: Os dados anonimizados são restituídos à diretoria e às equipes, demonstrando a relação direta entre organização do trabalho e burnout (CID-11), resultando na revisão das escalas e na criação de espaços quinzenais de deliberação interdisciplinar.",
        "4. Segurança psicológica e prevenção contínua: Implantam-se canais protegidos contra assédio, formação de lideranças focada em segurança psicológica (Edmondson) e monitoramento permanente de riscos psicossociais."
      ]
    },
    clinicalView: {
      title: "Frentes de Atuação Institucional, Organizacional & do Trabalho",
      items: [
        {
          label: "Saúde Mental do Trabalhador e Prevenção de Riscos",
          text: "Diagnóstico e mitigação de riscos psicossociais, prevenção ao burnout e ao assédio moral/sexual, acolhimento qualificado em retornos pós-afastamento e articulação com saúde ocupacional."
        },
        {
          label: "Análise Institucional e Desenvolvimento de Coletivos",
          text: "Condução de Grupos Operativos, mediação de conflitos institucionais, análise de cultura e poder, e fortalecimento da cooperação e da segurança psicológica em equipes."
        },
        {
          label: "Gestão Ética de Pessoas e Inclusão no Trabalho",
          text: "Recrutamento e seleção livres de vieses, avaliação de desempenho justa e transparente, treinamento e desenvolvimento contínuo, e inclusão efetiva de pessoas com deficiência (PCD) e grupos minorizados."
        }
      ]
    },
    myths: [
      {
        myth: "O psicólogo organizacional existe apenas para aplicar testes de RH e defender os interesses da empresa contra os funcionários.",
        reality: "Essa visão reduz a área ao modelo industrial ultrapassado. A POT contemporânea e a Psicologia Institucional têm compromisso ético com a saúde mental, a justiça nas relações de trabalho e a transformação de práticas organizacionais adoecedoras."
      },
      {
        myth: "Burnout é sinal de fraqueza emocional ou falta de inteligência emocional do funcionário.",
        reality: "Na CID-11 (OMS) e na pesquisa de Maslach e Leiter, o burnout é um fenômeno estritamente ocupacional resultante de estresse crônico mal gerenciado no trabalho — exigindo mudanças na organização do trabalho, e não apenas 'mais resiliência' individual."
      },
      {
        myth: "Se o psicólogo institucional for neutro e não tomar partido, conseguirá enxergar a instituição sem interferências.",
        reality: "A Análise Institucional (Lourau) demonstra que a neutralidade absoluta é uma ilusão ideológica. Toda intervenção produz efeitos políticos; por isso, exige-se análise constante de implicação e transparência ética de enquadre."
      }
    ],
    critiquesAndDebates: "Um dos debates mais vivos na POT contemporânea refere-se à chamada 'uberização' e à gestão algorítmica do trabalho mediado por plataformas digitais, que combinam aparência de autonomia ('empreendedorismo de si') com controle opaco por métricas, jornadas extenuantes, isolamento social e perda de proteção trabalhista. Paralelamente, o avanço do teletrabalho e da hiperconectividade borrou as fronteiras entre tempo de trabalho e descanso, exigindo novas políticas de direito à desconexão e redesenho dos coletivos de ofício. No plano teórico, persiste a tensão saudável entre vertentes gerenciais focadas em produtividade e engajamento — frequentemente criticadas quando promovem programas cosméticos de 'felicidade corporativa' que ocultam metas abusivas — e as vertentes críticas da Psicologia Institucional e das Clínicas do Trabalho, que questionam as estruturas de poder e a precarização. A inclusão dos riscos psicossociais nas normas regulamentadoras de saúde e segurança no Brasil (NR-1) abre um campo decisivo de atuação técnica, mas impõe o desafio ético de impedir que avaliações psicossociais sejam reduzidas a questionários burocráticos sem mudança real nas condições de trabalho. Finalmente, temas como diversidade, equidade racial e de gênero em lideranças e inclusão anticapacitista consolidaram-se como critérios indissociáveis da qualidade ética das organizações.",
    studyQuestions: [
      "Como os conceitos de instituído, instituinte, analisador e análise de implicação (Lourau e Lapassade) transformam o modo de atender à encomenda de uma diretoria institucional?",
      "Explique a diferença entre trabalho prescrito e trabalho real na Psicodinâmica do Trabalho de Christophe Dejours e analise o papel do reconhecimento na passagem do sofrimento ao prazer.",
      "Por que programas corporativos focados exclusivamente em resiliência individual são insuficientes para prevenir a Síndrome de Burnout à luz de Maslach, Schein e Edmondson?"
    ],
    references: {
      books: [
        "Bleger, J. (1984). Psico-higiene e psicologia institucional (E. O. Diehl, Trad.). Artes Médicas. (Obra original publicada em 1966)",
        "Clot, Y. (2010). Trabalho e poder de agir (G. J. F. Teixeira & M. M. Z. Vianna, Trads.). Fabrefactum. (Obra original publicada em 2008)",
        "Dejours, C. (1992). A loucura do trabalho: Estudo de psicopatologia do trabalho (5ª ed.; A. I. Paraguay & L. L. Ferreira, Trads.). Cortez / Oboré. (Obra original publicada em 1980)",
        "Lourau, R. (2014). A análise institucional (3ª ed.; M. Ferreira, Trad.). Vozes. (Obra original publicada em 1970)",
        "Pichon-Rivière, E. (2005). O processo grupal (7ª ed.; M. A. F. Velloso & M. S. Gonçalves, Trads.). Martins Fontes. (Obra original publicada em 1971)"
      ],
      articles: [
        "Conselho Federal de Psicologia. (2022). Referências técnicas para atuação de psicólogas(os) em psicologia organizacional e do trabalho. CFP / CREPOP.",
        "Edmondson, A. (1999). Psychological safety and learning behavior in work teams. Administrative Science Quarterly, 44(2), 350–383.",
        "Guirado, M. (2009). Psicologia institucional: O exercício da psicologia como instituição. Interação em Psicologia, 13(2), 323–333.",
        "Maslach, C., & Leiter, M. P. (2016). Understanding the burnout experience: Recent research and its implications for psychiatry. World Psychiatry, 15(2), 103–111."
      ]
    }
  });

  /* =========================================================================
     3. PSICOLOGIA SOCIAL, POLÍTICA & COMUNITÁRIA
     ========================================================================= */
  registerArea({
    id: "social",
    tagline: "Não existe psiquismo fora da história: somos constituídos na linguagem, nos grupos, na cultura e nas lutas concretas por direitos e cidadania.",
    summary: "A Psicologia Social, Política e Comunitária estuda como subjetividades, crenças, identidades, emoções e ações coletivas são produzidas nas interações sociais e nas estruturas históricas, econômicas e culturais. O campo integra desde a tradição experimental europeia e norte-americana — que investigou dinâmica de grupos, conformidade, obediência, dissonância cognitiva e representações sociais (Kurt Lewin, Solomon Asch, Stanley Milgram, Leon Festinger, Serge Moscovici) — até a potente virada crítica latino-americana construída por Silvia Lane, Ignacio Martín-Baró e Maritza Montero. Contemporaneamente, dialoga intensamente com os estudos de interseccionalidade (Kimberlé Crenshaw), relações raciais, gênero, Psicologia Política e defesa dos direitos humanos. No Brasil, sua principal inserção profissional pública consolidou-se no Sistema Único de Assistência Social (SUAS), nos territórios comunitários (CRAS e CREAS) e junto a movimentos sociais e populações em situação de vulnerabilidade.",
    epistemology: {
      origin: "A Psicologia Social emergiu como disciplina formal no início do século XX — simbolicamente marcada pela publicação simultânea, em 1908, dos primeiros manuais da área por William McDougall e Edward Ross — e ganhou forte impulso experimental nos Estados Unidos após a Segunda Guerra Mundial. Diante do trauma do nazismo, do autoritarismo e da propaganda de massa, pesquisadores como Kurt Lewin (criador da Teoria de Campo e da pesquisa-ação), Solomon Asch (conformidade, 1951–1956), Leon Festinger (dissonância cognitiva, 1957) e Stanley Milgram (obediência à autoridade, 1963) demonstraram o imenso poder do contexto situacional e da pressão grupal sobre o julgamento e a conduta moral de pessoas comuns. Nos anos 1960 e 1970, porém, eclodiu a chamada 'Crise da Psicologia Social': psicólogos europeus e latino-americanos denunciaram o individualismo metodológico, a artificialidade dos laboratórios e a suposta neutralidade da psicologia social norte-americana, que ignorava história, ideologia, cultura e desigualdade estrutural. Na Europa, Serge Moscovici propôs a Teoria das Representações Sociais (1961) e Henri Tajfel formulou a Teoria da Identidade Social, resgatando o papel dos significados coletivos e das relações intergrupais. Na América Latina, essa ruptura gerou a Psicologia Social Crítica e a Psicologia da Libertação — lideradas por Silvia Lane no Brasil, Ignacio Martín-Baró em El Salvador e Maritza Montero na Venezuela —, que redefiniram a disciplina como ciência comprometida com a transformação social das maiorias populares.",
      historicalContext: "No Brasil, a Psicologia Social das décadas de 1950 a 1970 seguiu inicialmente o modelo psicossocial norte-americano focado em atitudes e adaptação individual, mas sofreu uma transformação radical no final da ditadura civil-militar. Em 1980, foi fundada a Associação Brasileira de Psicologia Social (ABRAPSO), tendo Silvia Lane como liderança intelectual decisiva na formulação de uma Psicologia Social sócio-histórica inspirada em Vygotsky, Leontiev e no materialismo histórico, cristalizada no clássico 'Psicologia Social: O Homem em Movimento' (Lane & Codo, 1984). Simultaneamente, psicólogos começaram a atuar diretamente em periferias, associações de moradores, comunidades rurais e movimentos populares, consolidando a Psicologia Comunitária brasileira (com contribuições como as de Bader Sawaia, Maria de Fátima Quintal de Freitas e Cezar Wagner de Lima Góis). A partir da Constituição de 1988, da Lei Orgânica da Assistência Social (LOAS, 1993) e da implantação do SUAS em 2005, milhares de psicólogos passaram a compor equipes de referência nos CRAS e CREAS, consolidando o 'compromisso social da Psicologia'. Mais recentemente, a Psicologia Política, os estudos da branquitude e do racismo estrutural e a perspectiva interseccional tornaram-se eixos incontornáveis do campo.",
      objectAndPurpose: "O objeto de estudo da Psicologia Social, Política e Comunitária é a relação dialética entre indivíduo e sociedade — isto é, o modo como sujeitos historicamente situados são constituídos pelas relações sociais, discursos, ideologias e condições materiais, ao mesmo tempo em que produzem cultura, resistência e transformação coletiva. Sua finalidade ético-política é desnaturalizar desigualdades, combater preconceitos e violações de direitos, fortalecer a autonomia comunitária e ampliar a consciência crítica e a participação democrática. O campo rejeita a dicotomia artificial entre 'mundo interno' e 'mundo externo', entendendo sofrimento ético-político, identidade, poder e pertencimento como dimensões inseparáveis. Sua atuação orienta-se pela integralidade, territorialidade, laicidade e promoção ativa dos direitos humanos."
    },
    authors: [
      {
        name: "Kurt Lewin",
        period: "1890–1947",
        landmarkWorks: "Princípios de Psicologia Topológica (1936); Problemas de Dinâmica de Grupo (1948); Teoria de Campo em Ciência Social (1951)",
        contribution: "Considerado um dos fundadores da Psicologia Social moderna, Lewin rompeu com explicações puramente intrapsíquicas ao formular a Teoria de Campo — sintetizada na equação C = f(P, A), indicando que o comportamento resulta da interação dinâmica entre a pessoa e seu ambiente percebido (espaço vital). Pioneiro nos estudos sobre estilos de liderança (autocrática, democrática e laissez-faire) e dinâmica de grupos, compreendia o grupo como um todo dinâmico maior que a soma das partes. Criou também a pesquisa-ação, defendendo que a ciência social deve articular rigor investigativo e resolução democrática de problemas sociais reais, como o preconceito intergrupal."
      },
      {
        name: "Serge Moscovici",
        period: "1925–2014",
        landmarkWorks: "A Psicanálise, sua Imagem e seu Público (1961); Psicologia das Minorias Ativas (1976); Representações Sociais: Investigações em Psicologia Social (2000)",
        contribution: "Psicólogo social franco-romeno que renovou profundamente a Psicologia Social europeia ao propor a Teoria das Representações Sociais, resgatando a dimensão simbólica, comunicacional e coletiva do pensamento cotidiano. Em sua tese seminal de 1961, demonstrou como teorias científicas (como a psicanálise) são apropriadas e transformadas pelo senso comum por meio da ancoragem e da objetivação para tornar familiar o que é estranho. Além disso, em 'Psicologia das Minorias Ativas', desafiou o foco exclusivo na conformidade majoritária ao provar que minorias consistentes e persistentes são capazes de gerar inovação social e mudar normas coletivas."
      },
      {
        name: "Silvia Tatiana Maurer Lane",
        period: "1933–2006",
        landmarkWorks: "O que é Psicologia Social (1981); Psicologia Social: O Homem em Movimento (org. com Wanderley Codo, 1984); Novas Veredas da Psicologia Social (org. com Bader Sawaia, 1995)",
        contribution: "Grande referência da Psicologia Social Crítica brasileira e cofundadora da ABRAPSO, Silvia Lane liderou a superação da psicologia social positivista e adaptacionista no país. A partir do diálogo com a psicologia histórico-cultural soviética (Vygotsky, Leontiev) e o materialismo dialético, propôs que o psiquismo deve ser estudado através das categorias fundamentais de linguagem, pensamento, atividade, consciência, identidade e afetividade. Formou gerações de pesquisadores comprometidos com a realidade latino-americana, demonstrando que toda psicologia é, em última análise, psicologia social e histórica."
      },
      {
        name: "Ignacio Martín-Baró",
        period: "1942–1989",
        landmarkWorks: "Acción e Ideología (1983); Sistema, Grupo y Poder (1989); Psicología de la Liberación (org. póstuma, 1998)",
        contribution: "Psicólogo social e sacerdote jesuíta hispano-salvadorenho assassinado durante a guerra civil de El Salvador, Martín-Baró formulou a Psicologia da Libertação como resposta ética às desigualdades, ditaduras e violências estruturais da América Latina. Criticou o 'mimetismo científico' que importava teorias estrangeiras descontextualizadas e propôs três tarefas urgentes para a psicologia: recuperar a memória histórica, desideologizar o senso comum cotidiano (superando o fatalismo) e potencializar as virtudes populares. Inspirado em Paulo Freire, situou a conscientização como horizonte central do trabalho psicossocial."
      },
      {
        name: "Maritza Montero & Kimberlé Crenshaw",
        period: "Montero: 1939–presente | Crenshaw: 1959–presente",
        landmarkWorks: "Teoría y Práctica de la Psicología Comunitaria (Montero, 2003); Introducción a la Psicología Comunitaria (Montero, 2004); Demarginalizing the Intersection of Race and Sex (Crenshaw, 1989)",
        contribution: "Maritza Montero sistematizou os fundamentos teóricos e metodológicos da Psicologia Social Comunitária na América Latina, articulando fortalecimento (empoderamento coletivo), participação, problematização, ética relacional e Pesquisa-Ação Participante (PAP). Kimberlé Crenshaw, jurista e intelectual negra norte-americana, cunhou e sistematizou o conceito analítico de interseccionalidade (1989, 1991), demonstrando como racismo, sexismo e opressões de classe não atuam como camadas separadas, mas se entrelaçam estruturalmente na produção de vulnerabilidades e silenciamentos. Ambas fornecem lentes indispensáveis para a atuação comunitária e em políticas públicas no Brasil."
      }
    ],
    deepConcepts: [
      {
        term: "Conformidade, Obediência à Autoridade e Dissonância Cognitiva (Asch, Milgram & Festinger)",
        shortPlain: "Experimentos clássicos revelaram como pressão grupal, autoridade legítima e busca de coerência interna moldam intensamente escolhas e julgamentos humanos.",
        deepAnalysis: "Três programas de pesquisa tornaram-se pilares da Psicologia Social experimental ao demonstrar a força do contexto sobre o indivíduo. Nos estudos de Solomon Asch (1956), participantes deviam julgar o comprimento óbvio de linhas na presença de comparsas que davam respostas unânimes incorretas: cerca de 75% conformaram-se ao erro ao menos uma vez, revelando o peso da influência normativa (desejo de aceitação e medo de rejeição) e da influência informacional. Nos experimentos de Stanley Milgram (1963), cerca de 65% dos participantes administraram supostos choques elétricos de até 450 volts a um desconhecido diante de comandos verbais calmos de um pesquisador de jaleco, evidenciando como a obediência a uma autoridade percebida como legítima pode suspender freios morais pessoais ('estado agêntico'). Já Leon Festinger (1957) descreveu a dissonância cognitiva: o desconforto psicológico gerado quando duas cognições — ou uma crença e uma ação — entram em contradição, motivando o indivíduo a racionalizar, distorcer informações ou mudar de atitude para restaurar coerência. Juntos, esses mecanismos ajudam a compreender fenômenos políticos e cotidianos como polarização, adesão a desinformação, silêncio diante de injustiças e naturalização de violências institucionais.",
        clinicalOrPracticalIllustration: "Em uma equipe comunitária, vários moradores silenciam diante de uma fala preconceituosa de uma liderança influente (conformidade); basta uma única pessoa discordar de forma respeitosa — fenômeno que Asch chamou de 'aliado dissidente' — para reduzir drasticamente a pressão conformista e abrir o debate."
      },
      {
        term: "Dinâmica de Grupos, Teoria de Campo e Identidade Social (Lewin, Tajfel & Turner)",
        shortPlain: "Os grupos moldam percepções e pertenças: nossa autoestima vincula-se parcialmente aos grupos com que nos identificamos, podendo gerar solidariedade ou favoritismo endogrupal.",
        deepAnalysis: "Para Kurt Lewin (1951), o grupo é um campo de forças interdependentes que cria normas, climas emocionais e possibilidades de mudança coletiva muito mais duradouras do que apelos individuais isolados — princípio confirmado em seus estudos sobre liderança democrática e mudança de hábitos. Décadas depois, Henri Tajfel e John Turner desenvolveram a Teoria da Identidade Social e a Teoria da Autocategorização, mostrando por meio do paradigma dos grupos mínimos que a simples divisão arbitrária de pessoas em 'nós' (endogrupo) e 'eles' (exogrupo) já basta para desencadear favoritismo endogrupal e comparação social competitiva. Como parte do autoconceito deriva da pertença grupal, ameaças simbólicas ou materiais ao grupo frequentemente intensificam estereótipos, polarização grupal e desumanização do outro. Nos processos decisórios coletivos, Irving Janis descreveu ainda o 'pensamento grupal' (groupthink), quando a busca excessiva de consenso e coesão sufoca críticas divergentes e leva a decisões desastrosas. Compreender esses mecanismos permite ao psicólogo social mediar conflitos intergrupais por meio de metas superordenadas (Muzafer Sherif) e contato cooperativo em igualdade de condições (Gordon Allport).",
        clinicalOrPracticalIllustration: "Em um bairro marcado por rivalidade entre jovens de duas associações vizinhas, a equipe do CRAS propõe uma oficina cultural com objetivo comum que exige cooperação entre ambos os grupos (meta superordenada), diminuindo estereótipos hostis construídos pelo isolamento."
      },
      {
        term: "Teoria das Representações Sociais: Ancoragem e Objetivação (Serge Moscovici)",
        shortPlain: "Representações sociais são saberes práticos compartilhados no senso comum que transformam ideias abstratas ou desconhecidas em imagens familiares e guias de ação.",
        deepAnalysis: "Formulada por Serge Moscovici em 'A Psicanálise, sua Imagem e seu Público' (1961) e expandida por Denise Jodelet e Jean-Claude Abric, a Teoria das Representações Sociais estuda o 'universo consensual' do pensamento cotidiano — não como conhecimento inferior ou erro cognitivo, mas como forma legítima e socialmente construída de saber que orienta comunicações e condutas. Toda representação social cumpre a função de tornar familiar aquilo que inicialmente é estranho, ameaçador ou científico-abstrato, operando por dois processos complementares: a ancoragem e a objetivação. Na ancoragem, o grupo classifica e enquadra o objeto novo dentro de categorias, valores e memórias já conhecidos (por exemplo, aproximar a depressão ou uma nova vacina de referências religiosas ou morais preexistentes). Na objetivação, o conceito abstrato é materializado em uma imagem concreta, metáfora ou figura palpável ('núcleo figurativo') que passa a circular como se fosse a própria realidade. Para a Psicologia Social, investigar representações sociais sobre saúde mental, pobreza, violência ou juventude é essencial para compreender resistências comunitárias e construir intervenções culturalmente pertinentes.",
        clinicalOrPracticalIllustration: "Ao implantar um CAPS em um município do interior, a equipe percebe que moradores evitam o serviço por associá-lo à antiga imagem de 'hospício' (ancoragem e objetivação estigmatizante). Rodas comunitárias, visitas abertas e comunicação territorial ajudam a reconstruir a representação social do serviço como espaço de cuidado em liberdade."
      },
      {
        term: "Psicologia Social Sócio-Histórica: Atividade, Consciência e Identidade (Silvia Lane)",
        shortPlain: "Para Silvia Lane, identidade não é uma essência fixa, mas metamorfose contínua construída na linguagem, na atividade social e nas relações históricas de cada sujeito.",
        deepAnalysis: "No clássico 'Psicologia Social: O Homem em Movimento' (Lane & Codo, 1984), Silvia Lane propõe um referencial materialista histórico-dialético que supera o sujeito a-histórico e universal da psicologia tradicional. Segundo essa perspectiva, o ser humano constitui-se como sujeito na atividade prática transformadora do mundo, mediada pela linguagem — que carrega significados historicamente acumulados e ideologias capazes tanto de emancipar quanto de alienar. A consciência não é um espelho neutro da realidade, mas um processo ativo de apropriação de sentidos pessoais a partir de significados sociais; quando a ideologia naturaliza a opressão ('sempre foi assim'), produz-se alienação e sofrimento ético-político (conceito aprofundado por Bader Sawaia). Em diálogo com Antônio da Costa Ciampa, a identidade deixa de ser vista como traço estático de personalidade e passa a ser compreendida como 'identidade-metamorfose': um processo contínuo no qual o sujeito assume personagens sociais e pode, pela reflexão crítica e ação coletiva, superar a mesmice imposta por estigmas. Assim, o foco da intervenção social recai sobre a criação de vínculos coletivos que ampliem a potência de agir e o protagonismo histórico dos sujeitos.",
        clinicalOrPracticalIllustration: "Em um grupo de mulheres chefes de família atendidas em projeto comunitário, o relato inicial gira em torno da culpa individual pelo desemprego. Ao compartilhar trajetórias e analisar fatores locais de acesso a creches e trabalho, deslocam a identidade da 'incapacidade pessoal' para a organização coletiva por direitos."
      },
      {
        term: "Psicologia da Libertação, Fatalismo e Conscientização (Martín-Baró & Montero)",
        shortPlain: "A Psicologia da Libertação enfrenta o fatalismo que naturaliza a opressão e promove conscientização, fortalecimento comunitário e protagonismo popular.",
        deepAnalysis: "Ignacio Martín-Baró (1983, 1998) diagnosticou que as estruturas coloniais e desiguais da América Latina produzem o que denominou 'fatalismo latino-americano': uma síndrome psicossocial de resignação, conformismo e crença de que o destino já está traçado pela natureza ou por forças superiores, funcional para manter privilégios e bloquear a mobilização coletiva. Para enfrentar essa subjetivação da opressão, Martín-Baró propôs a Psicologia da Libertação — cujo horizonte não é adaptar os pobres à miséria nem oferecer paliativos assistencialistas, mas promover a conscientização (conceito de Paulo Freire): o processo pelo qual pessoas e comunidades decifram criticamente as raízes históricas de suas condições de vida e descobrem sua capacidade coletiva de transformá-las. Em continuidade rigorosa, Maritza Montero (2003, 2004) estruturou a Psicologia Comunitária em torno dos conceitos de fortalecimento (desenvolvimento conjunto de recursos, controle e poder decisório pela comunidade), problematização (questionar o que parece natural), desnaturalização e respeito à alteridade. Nessa epistemologia, os moradores não são 'objetos de estudo' ou beneficiários passivos, mas sujeitos produtores de conhecimento em parceria horizontal com o psicólogo.",
        clinicalOrPracticalIllustration: "Após enchentes recorrentes em uma comunidade periférica, moradores inicialmente dizem que 'é castigo e não tem jeito' (fatalismo). Por meio de cartografia participativa e assembleias facilitadas pela equipe comunitária, o grupo mapeia obras de drenagem omitidas pelo poder público e protocola demandas organizadas no orçamento participativo."
      },
      {
        term: "Interseccionalidade, Racismo Estrutural e Atuação no SUAS (Crenshaw & Políticas Públicas)",
        shortPlain: "A interseccionalidade analisa o cruzamento estrutural de raça, gênero e classe na produção de desigualdades, orientando a proteção social garantida pelo SUAS nos CRAS e CREAS.",
        deepAnalysis: "Cunhada por Kimberlé Crenshaw (1989) — em ressonância histórica com pensadoras negras brasileiras como Lélia Gonzalez e Sueli Carneiro —, a interseccionalidade é uma ferramenta analítica que demonstra que marcadores sociais como raça, gênero, classe social, deficiência, idade e orientação sexual não operam de forma aditiva ou isolada, mas se interseccionam produzindo experiências específicas de opressão e privilégio. No Brasil, essa lente articula-se à compreensão do racismo estrutural (Silvio Almeida) e da branquitude (Maria Aparecida Bento), evidenciando como desigualdades raciais e de gênero moldam o acesso desigual a saúde, moradia, segurança e justiça, gerando impactos diretos sobre a saúde mental. É nesse cenário concreto que atua a Psicologia no Sistema Único de Assistência Social (SUAS), política pública de seguridade social não contributiva dividida em Proteção Social Básica (CRAS — Serviço de Proteção e Atendimento Integral à Família, PAIF, focado em prevenção e fortalecimento de vínculos) e Proteção Social Especial (CREAS — PAEFI, focado em famílias e indivíduos que já sofreram violações de direitos como violência, abandono ou situação de rua). A atuação no SUAS recusa o modelo clínico tradicional privatizado, exigindo trabalho territorial, intersetorial, antirracista e voltado à garantia de cidadania.",
        clinicalOrPracticalIllustration: "No CREAS, ao acompanhar uma mulher negra periférica vítima de violência doméstica e sem rede de apoio, a psicóloga não individualiza a permanência na relação como 'dependência emocional', mas articula acolhimento psicossocial, acesso a benefício eventual, rede de proteção à mulher, creche e autonomia econômica, considerando as barreiras raciais e de classe."
      }
    ],
    methodology: {
      settingAndStance: "O setting da Psicologia Social e Comunitária é o território vivo: praças, associações de bairro, centros comunitários, unidades do CRAS e CREAS, abrigos, ocupações urbanas, ruas (em articulação com Consultório na Rua) e conselhos de direitos. A postura profissional é dialógica, horizontal, culturalmente sensível e politicamente implicada com os direitos humanos — recusando tanto o assistencialismo paternalista quanto a psicologização individualizante da pobreza. O psicólogo social reconhece os saberes locais da comunidade, trabalha em equipes interdisciplinares (especialmente com assistentes sociais e educadores sociais) e atua na interface entre escuta singular e incidência coletiva nas políticas públicas.",
      coreTechniques: [
        {
          name: "Pesquisa-Ação Participante (PAP) e Cartografia Territorial",
          howItWorks: "Metodologia de investigação-intervenção (Lewin, Fals Borda, Montero) em que profissionais e moradores mapeiam conjuntamente vulnerabilidades, potências, lideranças, serviços e memórias do território, transformando o diagnóstico em plano coletivo de ação."
        },
        {
          name: "Oficinas Comunitárias e Grupos de Fortalecimento de Vínculos (PAIF)",
          howItWorks: "Dispositivos grupais temáticos realizados nos CRAS e territórios para promover convivência, troca de experiências, problematização de desigualdades, autonomia familiar e prevenção de rupturas vinculares e violências."
        },
        {
          name: "Acompanhamento Psicossocial Especializado (PAEFI) e Visita Domiciliar",
          howItWorks: "Escuta qualificada e construção de planos de acompanhamento com famílias em situação de violação de direitos (violência, trabalho infantil, negligência, situação de rua), utilizando visitas domiciliares de forma ética e não fiscalizatória."
        },
        {
          name: "Articulação Intersetorial e Controle Social",
          howItWorks: "Construção de fluxos integrados entre Assistência Social (SUAS), Saúde (SUS/RAPS), Educação e Sistema de Justiça, além do incentivo à participação comunitária em conferências e conselhos municipais de direitos."
        }
      ],
      ethicalBoundaries: "A prática orienta-se pelo Código de Ética Profissional do Psicólogo, pelas Referências Técnicas do CREPOP para CRAS/SUAS e CREAS, e pelas resoluções de Direitos Humanos do CFP — incluindo a Resolução nº 18/2002 (combate ao racismo), Resolução nº 01/1999 (orientação sexual) e Resolução nº 01/2018 (identidades trans). No SUAS, é vedado ao psicólogo realizar psicoterapia clínica nos equipamentos da assistência social (que pertencem à política de saúde/SUS) ou utilizar relatórios psicossociais com caráter policialesco, moralista ou punitivo contra famílias empobrecidas. Sigilo, respeito à autonomia dos usuários e recusa de imposição de valores religiosos ou morais constituem deveres inegociáveis."
    },
    branches: [
      {
        name: "Cognição Social, Influência & Experimentos Clássicos",
        desc: "Conformidade (Asch), obediência à autoridade (Milgram), dissonância cognitiva (Festinger), atribuição causal e vieses de julgamento social.",
        levelId: "soc-teoria-cognicao"
      },
      {
        name: "Psicologia Social Crítica & Representações Sociais",
        desc: "Psicologia sócio-histórica (Silvia Lane), Psicologia da Libertação (Martín-Baró), Psicologia Comunitária (Montero) e Representações Sociais (Moscovici).",
        levelId: "soc-teoria-critica"
      },
      {
        name: "Dinâmica de Grupos, Liderança & Identidade Social",
        desc: "Teoria de Campo e pesquisa-ação (Kurt Lewin), pensamento grupal (Janis), polarização e Teoria da Identidade Social (Tajfel & Turner).",
        levelId: "soc-teoria-grupos-identidade"
      },
      {
        name: "Psicologia Política, Ideologia & Movimentos Sociais",
        desc: "Consciência política, polarização, desinformação, democracia, mobilização coletiva, interseccionalidade e subjetividade contemporânea.",
        levelId: "soc-teoria-politica"
      }
    ],
    everydayExample: {
      title: "Na prática: superando a culpabilização de famílias em um território vulnerável",
      scenario: "Em um CRAS periférico, técnicos de diferentes órgãos comentam que 'as famílias da ocupação são desinteressadas' porque poucos responsáveis comparecem às reuniões marcadas às 14h de terça-feira sobre condicionalidades de benefícios.",
      breakdown: [
        "1. Problematização do estigma: A psicóloga social analisa criticamente o discurso de 'desinteresse' à luz das representações sociais sobre pobreza e da interseccionalidade de classe, raça e gênero.",
        "2. Escuta territorial: Em visitas respeitosas e conversas com lideranças locais, descobre-se que o horário coincide com trabalho informal e saída escolar das crianças, além de haver medo de perder o benefício caso exponham dificuldades.",
        "3. Dispositivo participativo (PAIF/Montero): As reuniões são redesenhadas em horário alternativo na associação do próprio território, com espaço lúdico para crianças e linguagem acessível centrada em direitos — não em fiscalização.",
        "4. Fortalecimento coletivo: A participação multiplica-se e o grupo passa a pautar junto à rede intersetorial a ampliação de vagas em creche e transporte público, transformando demanda individualizada em cidadania ativa."
      ]
    },
    clinicalView: {
      title: "Frentes de Atuação Social, Política & Comunitária",
      items: [
        {
          label: "Política de Assistência Social (SUAS — CRAS e CREAS)",
          text: "Execução do PAIF e do PAEFI, fortalecimento de vínculos familiares e comunitários, proteção a populações em situação de rua, migrantes e vítimas de violações de direitos."
        },
        {
          label: "Enfrentamento ao Racismo, Sexismo e Preconceitos",
          text: "Ações educativas, grupos reflexivos e incidência institucional orientados pela interseccionalidade e pelas resoluções de direitos humanos do CFP para combater discriminações estruturais."
        },
        {
          label: "Psicologia Política e Participação Democrática",
          text: "Estudo e intervenção sobre polarização, desinformação, movimentos sociais, políticas públicas participativas e fortalecimento do controle social."
        }
      ]
    },
    myths: [
      {
        myth: "O psicólogo do CRAS ou CREAS faz psicoterapia gratuita para quem não pode pagar consultório particular.",
        reality: "O SUAS é política de Assistência Social voltada à proteção social, garantia de direitos e fortalecimento de vínculos territoriais. Psicoterapia clínica pertence à rede de saúde (SUS/UBS/CAPS), com a qual o SUAS atua de forma intersetorial."
      },
      {
        myth: "Psicologia Social estuda apenas pequenas interações entre amigos ou dinâmica de equipes.",
        reality: "Além dos processos grupais e interpessoais, a Psicologia Social investiga ideologia, racismo estrutural, desigualdade de classe, políticas públicas, democracia, mídia e transformações históricas da subjetividade."
      },
      {
        myth: "Falar de política, racismo e direitos humanos na Psicologia fere a neutralidade científica da profissão.",
        reality: "O próprio Código de Ética Profissional do Psicólogo estabelece como princípio fundamental a promoção da dignidade, da igualdade e da eliminação de toda forma de discriminação, violência e opressão. Ignorar o contexto social é o que distorce a ciência."
      }
    ],
    critiquesAndDebates: "Os debates contemporâneos na Psicologia Social, Política e Comunitária concentram-se na compreensão da crise democrática global, da radicalização afetiva nas redes digitais e dos algoritmos de desinformação que exploram vieses cognitivos, identidades grupais e ressentimentos sociais. Na esfera das políticas públicas brasileiras, psicólogos do SUAS denunciam o subfinanciamento crônico, a precarização dos vínculos empregatícios das equipes de referência e a pressão burocrática que ameaça reduzir o trabalho territorial criativo ao mero preenchimento de cadastros. Há também um intenso debate epistemológico decolonial que questiona a hegemonia anglo-saxã na psicologia social experimental — cuja crise de replicação expôs limites de amostras WEIRD (ocidentais, escolarizadas, industrializadas, ricas e democráticas) — e reivindica maior reconhecimento das epistemologias negras, indígenas e latino-americanas. Paralelamente, discute-se o desafio da justiça climática e dos deslocamentos forçados por desastres socioambientais e migrações, que impactam desproporcionalmente populações periféricas e tradicionais. Manter viva a articulação entre rigor teórico, escuta singular do sofrimento ético-político e compromisso coletivo segue sendo o coração crítico da área.",
    studyQuestions: [
      "Em que aspectos a Psicologia Social Crítica latino-americana (Silvia Lane e Ignacio Martín-Baró) rompeu com a Psicologia Social experimental tradicional, e o que ainda permanece relevante nos achados de Asch, Milgram e Moscovici?",
      "Como o conceito de interseccionalidade (Kimberlé Crenshaw) qualifica a leitura técnica e ética de um psicólogo atuando no CRAS ou no CREAS diante de situações de vulnerabilidade?",
      "Qual a diferença entre assistência psicossocial no SUAS (PAIF/PAEFI) e psicoterapia clínica no SUS, e por que a confusão entre esses papéis compromete a política pública?"
    ],
    references: {
      books: [
        "Lane, S. T. M., & Codo, W. (Orgs.). (1984). Psicologia social: O homem em movimento. Brasiliense.",
        "Lewin, K. (1965). Teoria de campo em ciência social (C. M. Bori, Trad.). Pioneira. (Obra original publicada em 1951)",
        "Martín-Baró, I. (2017). Crítica e libertação na psicologia: Estudos psicossociais (F. Lacerda Jr., Org. e Trad.). Vozes. (Obra póstuma original publicada em 1998)",
        "Montero, M. (2004). Introducción a la psicología comunitaria: Desarrollo, conceptos y procesos. Paidós.",
        "Moscovici, S. (2012). A psicanálise, sua imagem e seu público (S. Fuhrmann, Trad.). Vozes. (Obra original publicada em 1961)"
      ],
      articles: [
        "Asch, S. E. (1956). Studies of independence and conformity: I. A minority of one against a unanimous majority. Psychological Monographs: General and Applied, 70(9), 1–70.",
        "Conselho Federal de Psicologia. (2021). Referências técnicas para atuação de psicólogas(os) no CRAS/SUAS (Ed. rev.). CFP / CREPOP.",
        "Crenshaw, K. (1989). Demarginalizing the intersection of race and sex: A Black feminist critique of antidiscrimination doctrine, feminist theory and antiracist politics. University of Chicago Legal Forum, 1989(1), 139–167.",
        "Milgram, S. (1963). Behavioral study of obedience. Journal of Abnormal and Social Psychology, 67(4), 371–378."
      ]
    }
  });

  /* =========================================================================
     4. PSICOLOGIA JURÍDICA & FORENSE
     ========================================================================= */
  registerArea({
    id: "juridica",
    tagline: "Na interface entre Psicologia e Direito, o psicólogo não julga nem condena: produz conhecimento técnico rigoroso para subsidiar decisões justas e proteger direitos.",
    summary: "A Psicologia Jurídica e Forense situa-se na interlocução complexa entre a ciência psicológica e o Sistema de Justiça, abrangendo Varas de Família, Infância e Juventude, Juizados de Violência Doméstica, Sistema Socioeducativo (SINASE), sistema prisional, mediação e Justiça Restaurativa. Embora historicamente vinculada à perícia criminológica e ao exame testemunhal, a área evoluiu de um papel meramente auxiliar e classificatório para uma prática autônoma, crítica e comprometida com os direitos humanos. No Brasil, autoras e autores como Emilio Mira y López, Leila Maria Torraca de Brito, Sidney Shine e Sônia Rovinski — somados ao paradigma restaurativo de Howard Zehr — estruturaram bases técnicas e éticas sólidas para perícias, estudos psicossociais e intervenções protetivas. O campo é fortemente balizado por marcos legais e normativos, como o ECA, o SINASE, a Lei Maria da Penha, a Lei nº 13.431/2017, a LBI e as Resoluções CFP nº 08/2010 e nº 06/2019.",
    epistemology: {
      origin: "As raízes históricas da Psicologia Jurídica remontam ao final do século XIX e início do século XX na Europa e nos Estados Unidos, inicialmente centradas na Psicologia do Testemunho e na criminologia positivista. Experimentos pioneiros de William Stern (1902), Alfred Binet e Hugo Münsterberg ('On the Witness Stand', 1908) demonstraram a falibilidade da memória humana e a vulnerabilidade de testemunhas à sugestão — tema revolucionado décadas depois por Elizabeth Loftus em seus estudos sobre falsas memórias. Em 1932, o médico e psicólogo hispano-cubano Emilio Mira y López publicou o clássico 'Manual de Psicologia Jurídica', primeira sistematização abrangente da área em língua espanhola e de enorme influência no Brasil, abordando testemunho, delito, perícia e avaliação forense. Durante grande parte do século XX, contudo, a prática forense esteve atrelada ao positivismo criminológico lombrosiano e ao modelo correcional, no qual se esperava que o psicólogo previsse 'periculosidade' ou emitisse diagnósticos definitivos para legitimar punições e internações. A partir das décadas de 1980 e 1990, o diálogo com a criminologia crítica (Alessandro Baratta), os direitos humanos e a psicologia institucional provocou uma ruptura decisiva: o psicólogo jurídico deixou de ser um técnico subordinado à lógica punitiva para afirmar sua autonomia científica e o compromisso ético com a proteção integral e a não revitimização.",
      historicalContext: "No Brasil, a inserção sistemática de psicólogos no Poder Judiciário consolidou-se na década de 1980, com a realização dos primeiros concursos públicos para os Tribunais de Justiça (como o TJSP em 1985) e a atuação nas Varas de Família e da Infância, além da entrada no sistema penitenciário prevista pela Lei de Execução Penal (LEP, 1984). A promulgação da Constituição de 1988 e do Estatuto da Criança e do Adolescente (ECA, Lei nº 8.069/1990) representou um marco civilizatório ao substituir o antigo Código de Menores — de caráter repressivo e tutelar — pela Doutrina da Proteção Integral, exigindo equipes interprofissionais qualificadas para adoção, acolhimento institucional e medidas socioeducativas (posteriormente regulamentadas pelo SINASE, Lei nº 12.594/2012). Pesquisadores brasileiros como Leila Torraca de Brito, Sidney Shine e Sônia Rovinski construíram uma sólida literatura nacional que diferenciou avaliação clínica de avaliação forense, criticou o uso acrítico de conceitos sem respaldo científico como a 'Síndrome da Alienação Parental' e qualificou a produção de laudos. O Conselho Federal de Psicologia regulamentou pontos vitais por meio da Resolução nº 08/2010 (perito e assistente técnico) e da Resolução nº 06/2019 (documentos escritos), enquanto a Lei nº 13.431/2017 redefiniu o atendimento a crianças e adolescentes vítimas ou testemunhas de violência, distinguindo Escuta Especializada e Depoimento Especial.",
      objectAndPurpose: "O objeto de estudo e atuação da Psicologia Jurídica abrange os fenômenos psicológicos, relacionais e institucionais que atravessam o campo jurídico — incluindo conflitos familiares, violências, processos de adoção e acolhimento, responsabilização de adolescentes, memória testemunhal, capacidade civil e impactos subjetivos do encarceramento. Sua finalidade é subsidiar o Sistema de Justiça com conhecimento técnico-científico rigoroso e ético, sem jamais substituir a função decisória do juiz nem adotar postura inquisitorial ou policialesca. O campo orienta-se pelos princípios da autonomia técnica, da imparcialidade metodológica na perícia, da proteção integral, da mínima intervenção penal e da reparação de danos (Justiça Restaurativa). Trata-se de traduzir a complexidade subjetiva e relacional de modo claro e respeitoso, evitando rótulos deterministas e protegendo a dignidade de todos os jurisdicionados."
    },
    authors: [
      {
        name: "Emilio Mira y López",
        period: "1896–1964",
        landmarkWorks: "Manual de Psicologia Jurídica (1932); Psicodiagnóstico Miocinético — PMK (1940)",
        contribution: "Pioneiro na sistematização da Psicologia Jurídica na Ibero-América e figura fundamental da história da Psicologia no Brasil (onde fundou e dirigiu o ISOP na FGV), Mira y López definiu a disciplina como a psicologia aplicada ao melhor exercício do Direito. Em seu clássico manual de 1932, organizou temas então inovadores como psicologia do testemunho, motivação do delito, avaliação forense e reforma do sistema penal, defendendo que o Direito não pode ignorar as leis do funcionamento psíquico. Embora parte de sua visão psicométrica reflita o paradigma de sua época, sua obra abriu caminho institucional para a inserção profissional do psicólogo no campo jurídico brasileiro."
      },
      {
        name: "Leila Maria Torraca de Brito",
        period: "Contemporânea",
        landmarkWorks: "Jovens em Conflito com a Lei (2000); Famílias e Separações: Perspectivas da Psicologia Jurídica (org., 2008); Escuta de Crianças e de Adolescentes sob a Ótica da Psicologia Jurídica (org., 2012)",
        contribution: "Professora da UERJ e uma das principais referências da Psicologia Jurídica crítica brasileira, Leila Torraca de Brito consolidou estudos rigorosos sobre direito de família, guarda compartilhada, socioeducação e escuta judicial de crianças e adolescentes. Sua produção destaca a tensão epistemológica entre a lógica normativa do Direito (que busca verdade formal e vereditos binários) e a lógica da Psicologia (que trabalha com sentidos, vínculos e contextos históricos). Teve protagonismo decisivo nos debates éticos nacionais sobre os riscos de revitimização no depoimento infantil e sobre a desconstrução científica da chamada 'Síndrome da Alienação Parental'."
      },
      {
        name: "Sidney Kiyoshi Shine",
        period: "Contemporâneo",
        landmarkWorks: "A Espada de Salomão: A Psicologia e a Disputa de Guarda de Filhos (2003); Avaliação Psicológica e Lei (org., 2005)",
        contribution: "Psicólogo judiciário do TJSP e doutor pela USP, Sidney Shine produziu obras clássicas sobre a atuação pericial em Varas de Família, analisando criticamente o lugar simbólico atribuído ao psicólogo quando o Judiciário espera uma resposta salomônica sobre 'quem é o melhor genitor'. Demonstrou as especificidades técnicas do estudo psicossocial em disputas de guarda, adoção e vitimização, enfatizando a necessidade de separar rigorosamente o papel avaliativo-pericial do papel psicoterápico. Sua escrita articula profundo domínio da prática forense cotidiana com atenção constante às implicações éticas dos laudos sobre a vida das famílias."
      },
      {
        name: "Sônia Liane Reichert Rovinski",
        period: "Contemporânea",
        landmarkWorks: "Fundamentos da Perícia Psicológica Forense (2004/2013); Psicologia Jurídica: Perspectivas Teóricas e Processos de Intervenção (org. com Roberto Moraes Cruz, 2009)",
        contribution: "Referência nacional em avaliação psicológica no contexto forense, Sônia Rovinski sistematizou metodologicamente as diferenças estruturais entre avaliação clínica e avaliação pericial quanto a objetivo, enquadre, confidencialidade, posição do avaliando e risco de simulação ou dissimulação. Defende o rigor multimétodo — integrando entrevistas forenses estruturadas, observação, análise documental, colaterais e testes com parecer favorável no SATEPSI — para garantir fundamentação científica aos laudos judiciais. Suas obras são adotadas na formação de peritos e assistentes técnicos em todo o Brasil."
      },
      {
        name: "Howard Zehr",
        period: "1944–presente",
        landmarkWorks: "Trocando as Lentes: Um Novo Foco sobre o Crime e a Justiça (1990); Justiça Restaurativa (2002)",
        contribution: "Sociólogo e criminólogo norte-americano reconhecido internacionalmente como um dos fundadores do movimento contemporâneo de Justiça Restaurativa. Em 'Trocando as Lentes', contrapôs o paradigma retributivo — que define o crime apenas como violação de uma lei do Estado respondida com punição — ao paradigma restaurativo, que compreende o delito como violação de pessoas e relações que gera obrigações de reparação. Sua proposta de escuta segura das vítimas, responsabilização ativa dos ofensores e envolvimento da comunidade inspirou programas judiciais, escolares e socioeducativos em dezenas de países, incluindo a política nacional de Justiça Restaurativa do CNJ no Brasil."
      }
    ],
    deepConcepts: [
      {
        term: "Perito Judicial vs. Assistente Técnico e Autonomia Ética (Resolução CFP nº 08/2010)",
        shortPlain: "O perito é nomeado pelo juiz com dever de imparcialidade, e o assistente técnico é contratado por uma das partes para formular quesitos e analisar o laudo — ambos sem confundir perícia com psicoterapia.",
        deepAnalysis: "A Resolução CFP nº 08/2010, em consonância com o Código de Processo Civil (CPC), estabelece balizas técnicas e éticas rígidas para a atuação de psicólogos no Poder Judiciário. O perito judicial é o profissional nomeado pelo juiz (ou integrante do quadro técnico do Tribunal) incumbido de realizar avaliação psicológica imparcial e responder tecnicamente aos quesitos do processo mediante laudo psicológico. O assistente técnico, por sua vez, é contratado por uma das partes para acompanhar o trabalho pericial, formular quesitos pertinentes, dialogar com o perito quando apropriado e elaborar parecer técnico-crítico sobre o laudo apresentado — mantendo rigor científico e nunca agindo como advogado da parte. Um princípio ético central da Resolução nº 08/2010 (Art. 10) proíbe que o psicólogo que atua ou atuou como psicoterapeuta de qualquer uma das partes atue como perito ou assistente técnico no mesmo processo, pois os enquadres são incompatíveis: a psicoterapia exige sigilo amplo e aliança terapêutica centrada no paciente, enquanto a perícia visa responder a uma demanda judicial com sigilo relativizado aos autos e postura investigativa imparcial. Em ambos os papéis, o profissional preserva autonomia técnica para definir métodos e recusar quesitos que violem a ética profissional.",
        clinicalOrPracticalIllustration: "Em um divórcio litigioso, a mãe pede que a psicóloga clínica de sua filha atue como assistente técnica e emita um laudo recomendando guarda unilateral. A psicóloga recusa fundamentadamente com base na Resolução CFP nº 08/2010 para preservar o vínculo terapêutico e a ética profissional, podendo fornecer apenas declaração ou relatório técnico estritamente limitado ao acompanhamento clínico, se cabível."
      },
      {
        term: "Escuta Especializada vs. Depoimento Especial (Lei nº 13.431/2017)",
        shortPlain: "A Lei nº 13.431/2017 distingue a Escuta Especializada (feita na rede de proteção para cuidado) do Depoimento Especial (colhido no Judiciário sob protocolo protetivo para produção de prova).",
        deepAnalysis: "Sancionada para estruturar o sistema de garantia de direitos de crianças e adolescentes vítimas ou testemunhas de violência, a Lei nº 13.431/2017 enfrentou um problema histórico grave: a violência institucional e a revitimização provocadas quando uma criança era forçada a repetir o relato traumático inúmeras vezes em delegacias, conselhos tutelares, escolas e audiências judiciais. Para organizar fluxos e proteger o desenvolvimento infantojuvenil, a lei definiu dois procedimentos distintos e não intercambiáveis. A Escuta Especializada (Art. 7º) é o procedimento de entrevista realizado perante órgãos da rede de proteção (saúde, assistência social/CREAS, educação, Conselho Tutelar), limitado estritamente ao necessário para acolher, proteger e ofertar cuidado, sem caráter investigativo-policial. O Depoimento Especial (Art. 8º) é a oitiva realizada perante autoridade policial ou judiciária, em sala acolhedora e reservada com transmissão em tempo real para a sala de audiência, conduzida por profissional capacitado mediante protocolos científicos não-sugestivos (como o NICHD) e, sempre que possível, gravada em vídeo para ocorrer uma única vez. Os debates da Psicologia Jurídica ressaltam que o psicólogo deve zelar pelo direito da criança tanto de falar quanto de permanecer em silêncio, evitando que a lógica probatória se sobreponha à proteção psíquica.",
        clinicalOrPracticalIllustration: "Uma criança de 8 anos relata abuso a uma professora; em vez de interrogá-la detalhadamente na escola, a rede aciona a Escuta Especializada no CREAS para garantir proteção imediata e cuidado em saúde, deixando eventual produção de prova judicial para um único Depoimento Especial conduzido sob protocolo protetivo no fórum."
      },
      {
        term: "Debate Crítico sobre a 'Síndrome da Alienação Parental' (SAP) e Disputas de Guarda",
        shortPlain: "A 'SAP' (proposta por Richard Gardner) não possui reconhecimento científico no DSM-5-TR nem na CID-11 e é criticada por patologizar litígios complexos e poder encobrir denúncias reais de violência.",
        deepAnalysis: "Em 1985, o psiquiatra norte-americano Richard Gardner cunhou o termo 'Síndrome da Alienação Parental' (SAP) para descrever casos em que um genitor supostamente 'programaria' o filho para rejeitar o outro durante divórcios litigiosos, propondo medidas drásticas como a inversão abrupta da guarda. Entretanto, a SAP nunca alcançou validade empírica para integrar o DSM-5-TR (APA) ou a CID-11 (OMS), sendo amplamente questionada por entidades científicas internacionais, pela ONU e pelo Conselho Federal de Psicologia (Nota Técnica CFP nº 04/2022). No Brasil, embora a Lei nº 12.318/2010 trate de 'atos de alienação parental' (e não de 'síndrome'), a literatura da Psicologia Jurídica (Leila Torraca de Brito, Sidney Shine) alerta para usos distorcidos da lei: frequentemente rotulam-se conflitos pós-divórcio multifatoriais com um diagnóstico inexistente ou utilizam-se acusações de alienação parental como estratégia de defesa para desqualificar mulheres e crianças que denunciam violência doméstica ou abuso sexual real. Diante de uma criança que recusa contato com um genitor, a avaliação psicológica rigorosa deve investigar todas as hipóteses — desde lealdades divididas e dificuldades parentais até medo fundado em maus-tratos —, avaliando vínculos concretos sem apelar a rótulos pseudocientíficos.",
        clinicalOrPracticalIllustration: "Numa perícia de Vara de Família em que o pai acusa a mãe de 'SAP' porque o filho de 10 anos se recusa a visitá-lo, a psicóloga judicial rejeita o rótulo patologizante e realiza estudo psicossocial amplo; identifica episódios prévios de violência verbal do genitor e propõe visitas assistidas e mediação, priorizando a segurança emocional da criança."
      },
      {
        term: "Sistema de Garantia de Direitos: ECA, Adoção e SINASE",
        shortPlain: "O ECA (1990) e a Lei do SINASE (2012) afirmam crianças e adolescentes como sujeitos de direitos em desenvolvimento, priorizando convivência familiar e caráter pedagógico das medidas socioeducativas.",
        deepAnalysis: "O Estatuto da Criança e do Adolescente (Lei nº 8.069/1990) revolucionou o ordenamento jurídico brasileiro ao substituir a doutrina da 'situação irregular' pela Doutrina da Proteção Integral, reconhecendo crianças e adolescentes como sujeitos de direitos com prioridade absoluta. Nas ações de acolhimento institucional e familiar, o psicólogo atua para garantir excepcionalidade e provisoriedade do afastamento — trabalhando pela reintegração à família de origem ou extensa sempre que seguro e, esgotadas as possibilidades, preparando criteriosamente a criança e os pretendentes para a adoção (na qual o foco é buscar uma família para a criança, e não uma criança idealizada para a família). No campo dos adolescentes a quem se atribui a prática de ato infracional, a Lei do SINASE (Lei nº 12.594/2012) regulamenta a execução das medidas socioeducativas — em meio aberto (Advertência, Obrigação de Reparar o Dano, Prestação de Serviços à Comunidade e Liberdade Assistida) e restritivas de liberdade (Semiliberdade e Internação, sujeitas aos princípios da brevidade e excepcionalidade). Instrumento central da prática psicológica nesse eixo é o Plano Individual de Atendimento (PIA), construído participativamente com o adolescente e sua família para articular escolarização, profissionalização, saúde, cultura e projetos de vida, em oposição à lógica meramente punitiva.",
        clinicalOrPracticalIllustration: "Ao elaborar o PIA de um adolescente de 16 anos em medida de Liberdade Assistida, a psicóloga do CREAS escuta seus interesses e barreiras cotidianas, pactua retorno à escola noturna, oficina de áudio e acompanhamento familiar, evitando relatórios que estigmatizem o jovem como 'irrecuperável'."
      },
      {
        term: "Justiça Restaurativa, Criminologia Crítica e Saúde Mental no Cárcere",
        shortPlain: "A Justiça Restaurativa desloca o foco da punição isolada para a reparação de danos e escuta das partes, enquanto a criminologia crítica analisa seletividade penal e efeitos adoecedores da prisão.",
        deepAnalysis: "A partir da obra de Howard Zehr (1990, 2002), a Justiça Restaurativa propõe uma mudança de lente sobre conflitos e crimes: em vez de perguntar apenas 'qual lei foi quebrada, quem errou e qual punição merece?', pergunta 'quem foi prejudicado, quais são suas necessidades e quem tem a obrigação de reparar o dano?'. Por meio de dispositivos voluntários e estruturados — como círculos de construção de paz, conferências vítima-ofensor e mediação penal —, busca-se acolher a dor da vítima, promover responsabilização consciente (não humilhante) do ofensor e reconstruir laços comunitários. Em diálogo com a criminologia crítica e a teoria da rotulação (labeling approach), a Psicologia Jurídica analisa também a seletividade estrutural do sistema penal brasileiro — que encarcera majoritariamente jovens negros e periféricos — e os severos efeitos de 'prisionalização', perda de vínculos e adoecimento mental provocados pelo cárcere superlotado. Nesse contexto, o CFP posicionou-se criticamente frente ao tradicional 'exame criminológico' de caráter profético sobre reincidência, defendendo que o psicólogo prisional atue na promoção de saúde mental, garantia de direitos, elaboração de projetos de reinserção e articulação com a RAPS.",
        clinicalOrPracticalIllustration: "Após um conflito com dano patrimonial envolvendo adolescentes em uma escola comunitária, um círculo restaurativo facilitado por equipe capacitada permite que a vítima expresse o impacto sofrido, os jovens assumam responsabilidade ativa na reparação do espaço e o conflito seja solucionado sem criminalização estigmatizante."
      },
      {
        term: "Capacidade Civil, Curatela, Tomada de Decisão Apoiada (LBI) e Documentos (CFP 06/2019)",
        shortPlain: "A LBI (2015) restringiu a curatela a medida extraordinária e criou a Tomada de Decisão Apoiada para preservar autonomia, enquanto a Res. CFP 06/2019 define o rigor dos documentos psicológicos.",
        deepAnalysis: "A Lei Brasileira de Inclusão (Lei nº 13.146/2015) promoveu uma transformação histórica no regime das incapacidades do Código Civil: pessoas com deficiência intelectual ou psicossocial não são mais presumidas 'absolutamente incapazes', sendo a plena capacidade civil a regra. A curatela passou a constituir medida extraordinária, proporcional às necessidades específicas, temporária e restrita, em regra, a atos de natureza patrimonial e negocial — nunca podendo retirar direitos existenciais como casar, constituir família, votar ou decidir sobre o próprio corpo. Como alternativa menos restritiva, a LBI instituiu a Tomada de Decisão Apoiada (Art. 1.783-A do Código Civil), permitindo que a própria pessoa com deficiência eleja ao menos duas pessoas idôneas de sua confiança para apoiá-la em decisões civis sem perder sua autonomia jurídica. Na interface forense, todas as avaliações e intervenções materializam-se em documentos regulamentados pela Resolução CFP nº 06/2019 (Declaração, Atestado, Relatório Psicológico, Relatório Multiprofissional, Laudo Psicológico e Parecer Psicológico), exigindo linguagem técnica clara, fundamentação científica, recusa de determinismos, respeito ao sigilo e guarda documental mínima de cinco anos.",
        clinicalOrPracticalIllustration: "Em uma ação judicial pedindo interdição total de um jovem adulto com deficiência intelectual leve, a perícia psicológica evidencia plena capacidade para decisões cotidianas e afetivas com suporte pontual para contratos financeiros, subsidiando o juiz na adoção da Tomada de Decisão Apoiada em vez de curatela restritiva."
      }
    ],
    methodology: {
      settingAndStance: "O setting da Psicologia Jurídica é marcado pela mediação institucional do Sistema de Justiça: salas de perícia nos fóruns, equipes interprofissionais de Varas, unidades socioeducativas, estabelecimentos prisionais, centros de mediação e visitas domiciliares ou institucionais. Diferentemente da clínica voluntária, a demanda jurídica costuma ser compulsória ou litigiosa, exigindo esclarecimento inicial inequívoco sobre o papel do psicólogo, o objetivo da avaliação e os limites do sigilo (uma vez que o laudo integrará os autos do processo). A postura profissional combina acolhimento ético, rigor metodológico, distanciamento crítico frente às pressões das partes e recusa absoluta de atuar como juiz, investigador policial ou moralizador.",
      coreTechniques: [
        {
          name: "Perícia Psicológica Forense Multimétodo e Estudo Psicossocial",
          howItWorks: "Integra análise criteriosa dos autos, entrevistas forenses semiestruturadas com os envolvidos, observação de interações familiares, contatos com fontes colaterais (escola, saúde) e, quando tecnicamente indicados, testes psicológicos favoráveis no SATEPSI, triangulando dados para reduzir vieses."
        },
        {
          name: "Entrevista Forense Não-Sugestiva e Análise da Memória Testemunhal",
          howItWorks: "Emprega protocolos validados internacionalmente baseados em perguntas abertas e convites narrativos livres, evitando questões indutivas ou repetitivas que possam contaminar a memória (efeito de desinformação descrito por Loftus) ou revitimizar crianças e testemunhas."
        },
        {
          name: "Elaboração de Laudos, Pareceres e Quesitos (Res. CFP nº 06/2019)",
          howItWorks: "Redação estruturada contendo identificação, descrição da demanda, procedimento, análise técnica fundamentada e conclusão estritamente respondida aos limites do que foi avaliado, abstendo-se de emitir juízos jurídicos sobre culpa ou sentença."
        },
        {
          name: "Práticas Restaurativas, Mediação Familiar e Construção do PIA",
          howItWorks: "Dispositivos interventivos não adversariais voltados à autocomposição de conflitos familiares, círculos restaurativos de reparação de danos e planejamento participativo de trajetórias socioeducativas em articulação com a rede de proteção."
        }
      ],
      ethicalBoundaries: "A prática é regida pelo Código de Ética Profissional do Psicólogo, pela Resolução CFP nº 08/2010 (separação estrita entre perito, assistente técnico e psicoterapeuta) e pela Resolução CFP nº 06/2019 (regras para documentos psicológicos). É vedado ao psicólogo fazer previsões deterministas de 'periculosidade' futura, diagnosticar pessoas que não avaliou presencialmente, utilizar instrumentos desfavoráveis no SATEPSI ou ultrapassar sua competência opinando sobre a tipificação penal ou a culpa jurídica do acusado. Deve-se relatar nos documentos apenas informações pertinentes à demanda judicial, protegendo a intimidade dos envolvidos contra exposições desnecessárias."
    },
    branches: [
      {
        name: "Fundamentos, Ética & Perícia vs. Assistência Técnica",
        desc: "Interface Psicologia–Direito, autonomia técnica, Código de Processo Civil, Resolução CFP nº 08/2010 e elaboração de documentos (Res. CFP nº 06/2019).",
        levelId: "jur-teoria-fundamentos"
      },
      {
        name: "Avaliação Pericial, Memória Testemunhal & Lei 13.431/2017",
        desc: "Perícia multimétodo (Rovinski), quesitos judiciais, falibilidade da memória (Loftus), Escuta Especializada e Depoimento Especial.",
        levelId: "jur-teoria-pericia"
      },
      {
        name: "Direito de Família, Guarda, ECA & Capacidade Civil",
        desc: "Estudo psicossocial em guarda (Shine/Brito), crítica científica à 'SAP', adoção, acolhimento institucional e Tomada de Decisão Apoiada (LBI).",
        levelId: "jur-teoria-familia-direito"
      },
      {
        name: "Criminologia Crítica, SINASE, Cárcere & Justiça Restaurativa",
        desc: "Medidas socioeducativas e PIA, crítica ao exame criminológico, saúde mental prisional, violência doméstica e paradigma restaurativo (Howard Zehr).",
        levelId: "jur-teoria-criminologia"
      }
    ],
    everydayExample: {
      title: "Na prática: avaliação psicológica imparcial em disputa de guarda",
      scenario: "Em uma Vara de Família, pais recém-divorciados disputam judicialmente a guarda de uma criança de 6 anos com acusações mútuas graves. O juiz determina perícia psicológica e o advogado de um dos pais contrata uma assistente técnica.",
      breakdown: [
        "1. Clareza de enquadre (Res. CFP nº 08/2010): A perita nomeada pelo juiz explica a ambos os genitores que o procedimento não é terapia, esclarece o destino do laudo nos autos e atua com total imparcialidade, mantendo interlocução técnica ética com a assistente técnica.",
        "2. Método multimétodo (Rovinski/Shine): Em vez de decidir com base em um único teste ou relato, a perita realiza entrevistas individuais, observa a interação lúdica da criança com cada genitor, contata a escola e analisa documentos processuais.",
        "3. Recusa de rótulos simplistas: Afasta acusações genéricas de 'SAP' e descreve com precisão o conflito de lealdade vivido pela criança, evidenciando vínculos afetivos preservados com ambos os cuidadores e a necessidade de reduzir a exposição do filho às brigas.",
        "4. Laudo ético (Res. CFP nº 06/2019): Entrega um laudo fundamentado sem invadir a decisão legal do magistrado, sugerindo encaminhamento dos pais à mediação familiar e acompanhamento terapêutico externo para a criança."
      ]
    },
    clinicalView: {
      title: "Eixos de Atuação na Psicologia Jurídica & Forense",
      items: [
        {
          label: "Varas de Família e Infância (ECA)",
          text: "Estudos psicossociais em guarda e convivência, habilitação e preparação para adoção, acompanhamento de acolhimento institucional/familiar e mediação de conflitos familiares."
        },
        {
          label: "Proteção a Vítimas e Enfrentamento à Violência",
          text: "Atendimento não revitimizante em contextos de violência doméstica (Lei Maria da Penha), grupos reflexivos para autores de violência e atuação ética na rede da Lei nº 13.431/2017."
        },
        {
          label: "Socioeducação (SINASE), Sistema Prisional e Justiça Restaurativa",
          text: "Elaboração participativa do PIA, cuidado em saúde mental no cárcere, defesa de direitos humanos e facilitação de círculos e práticas restaurativas."
        }
      ]
    },
    myths: [
      {
        myth: "O psicólogo jurídico é um detector de mentiras que descobre com certeza absoluta quem está falando a verdade no processo.",
        reality: "A ciência psicológica não possui técnicas infalíveis para detectar mentiras nem pode atestar a veracidade jurídica de fatos. O psicólogo avalia coerência clínica, impactos subjetivos, dinâmicas vinculares e fatores de risco/proteção dentro dos limites metodológicos."
      },
      {
        myth: "O psicoterapeuta do paciente pode emitir um laudo pericial completo defendendo o cliente na Justiça.",
        reality: "A Resolução CFP nº 08/2010 proíbe explicitamente que o psicoterapeuta atue como perito ou assistente técnico do próprio paciente, pois o acúmulo de papéis viola o sigilo, distorce a aliança terapêutica e compromete a objetividade técnica."
      },
      {
        myth: "A 'Síndrome da Alienação Parental' é um transtorno psiquiátrico oficial reconhecido pela OMS.",
        reality: "A 'SAP' não consta no DSM-5-TR nem na CID-11 por falta de validade científica. O CFP orienta psicólogos a evitar esse diagnóstico e investigar a complexidade real das relações familiares e possíveis situações de violência."
      }
    ],
    critiquesAndDebates: "Os debates mais intensos da Psicologia Jurídica contemporânea no Brasil envolvem o tensionamento permanente entre demandas judiciais por respostas rápidas, conclusivas e punitivas versus o tempo ético e a complexidade da subjetividade humana. Um ponto particularmente controverso refere-se à implementação do Depoimento Especial (Lei nº 13.431/2017): parte expressiva da categoria e do Sistema Conselhos alerta para o risco de instrumentalização do psicólogo como 'inquiridor judicial' voltado à produção de prova penal, defendendo que o cuidado protetivo da criança prevaleça sempre sobre a urgência condenatória. Persiste também o debate legislativo e científico em torno da Lei da Alienação Parental (Lei nº 12.318/2010), alvo de projetos de revogação ou reforma devido a relatos documentados de seu uso abusivo contra mães protetoras em contextos de violência doméstica. No campo penal, a insistência de setores jurídicos em requisitar exames criminológicos de cunho prognóstico confronta evidências científicas sobre a baixa validade preditiva de periculosidade e o agravamento do racismo estrutural no sistema prisional. Por fim, o avanço de provas digitais, crimes cibernéticos contra crianças e ferramentas algorítmicas de avaliação de risco judicial inaugura novas fronteiras éticas que exigem rigor científico e vigilância em direitos humanos.",
    studyQuestions: [
      "Por que a Resolução CFP nº 08/2010 proíbe que o psicoterapeuta atue como perito ou assistente técnico do próprio paciente, e quais são as diferenças estruturais entre esses três papéis?",
      "Diferencie Escuta Especializada e Depoimento Especial segundo a Lei nº 13.431/2017 e analise os cuidados técnicos necessários para prevenir revitimização e contaminação da memória testemunhal.",
      "Quais são os argumentos científicos e éticos que sustentam a crítica contemporânea da Psicologia Jurídica à 'Síndrome da Alienação Parental' (SAP) e ao exame criminológico tradicional?"
    ],
    references: {
      books: [
        "Brito, L. M. T. (Org.). (2008). Famílias e separações: Perspectivas da psicologia jurídica. EdUERJ.",
        "Mira y López, E. (2017). Manual de psicologia jurídica (3ª ed.). LZN / Servanda. (Obra original publicada em 1932)",
        "Rovinski, S. L. R. (2013). Fundamentos da perícia psicológica forense (3ª ed.). Vetor. (Obra original publicada em 2004)",
        "Shine, S. K. (2003). A espada de Salomão: A psicologia e a disputa de guarda de filhos. Casa do Psicólogo.",
        "Zehr, H. (2008). Trocando as lentes: Um novo foco sobre o crime e a justiça (T. Van Acker, Trad.). Palas Athena. (Obra original publicada em 1990)"
      ],
      articles: [
        "Conselho Federal de Psicologia. (2010). Resolução CFP nº 08/2010: Dispõe sobre a atuação do psicólogo como perito e assistente técnico no Poder Judiciário. CFP.",
        "Conselho Federal de Psicologia. (2019). Resolução CFP nº 06/2019: Institui regras para a elaboração de documentos escritos produzidos pela(o) psicóloga(o) no exercício profissional. CFP.",
        "Conselho Federal de Psicologia. (2019). Referências técnicas para atuação de psicólogas(os) em varas de família (2ª ed.). CFP / CREPOP.",
        "Loftus, E. F. (2005). Planting misinformation in the human mind: A 30-year investigation of the malleability of memory. Learning & Memory, 12(4), 361–366."
      ]
    }
  });

  /* =========================================================================
     5. PSICOLOGIA DO ESPORTE & E-SPORTS
     ========================================================================= */
  registerArea({
    id: "esporte",
    tagline: "Alta performance sustentável nasce do encontro entre preparo mental, regulação emocional, coesão de equipe e proteção integral da saúde mental do atleta.",
    summary: "A Psicologia do Esporte e dos e-Sports investiga os fatores psicológicos, cognitivos, emocionais e grupais que influenciam a participação, o bem-estar e o desempenho em práticas esportivas, exercícios físicos e competições eletrônicas de alto rendimento. Reconhecida como especialidade pelo Conselho Federal de Psicologia no Brasil, a área vai muito além da busca por medalhas: abarca iniciação esportiva infantojuvenil, projetos sociais de esporte educacional, prevenção de lesões e burnout, dinâmica de equipes e transição para a pós-carreira. Seus marcos teóricos incluem o pioneirismo experimental de Coleman Griffith, o Estado de Flow de Mihaly Csikszentmihalyi, o modelo das Zonas Individuais de Funcionamento Ótimo (IZOF) de Yuri Hanin, a sistematização aplicada de Robert Weinberg e Daniel Gould e a perspectiva sociocultural e olímpica de Katia Rubio. Na última década, a explosão profissional dos e-Sports abriu uma nova fronteira científica voltada à carga cognitiva, tomada de decisão sob milissegundos, manejo de tilt, sono e saúde mental de pro-players.",
    epistemology: {
      origin: "Os primeiros experimentos em Psicologia do Esporte datam do final do século XIX, quando Norman Triplett (1898) investigou nos Estados Unidos por que ciclistas pedalavam mais rápido em competição contra rivais do que correndo sozinhos contra o relógio — estudo pioneiro sobre facilitação social. A institucionalização científica da área, contudo, deu-se em 1925 com Coleman Griffith, considerado o 'pai da Psicologia do Esporte norte-americana', que fundou o Laboratório de Pesquisa Atlética na Universidade de Illinois, publicou 'The Psychology of Coaching' (1926) e 'The Psychology of Athletics' (1928) e atuou diretamente com o time profissional Chicago Cubs. Na União Soviética e no Leste Europeu, entre as décadas de 1920 e 1970, autores como Avksenty Puni, Piotr Rudik e posteriormente Yuri Hanin (criador do modelo IZOF) desenvolveram programas sistemáticos de preparação psicológica e autorregulação para atletas olímpicos. Em 1965, o Primeiro Congresso Mundial de Psicologia do Esporte, em Roma, fundou a International Society of Sport Psychology (ISSP), consolidando a disciplina como campo científico autônomo. A partir dos anos 1970 e 1990, a integração entre Psicologia Cognitiva, Psicofisiologia e Psicologia Positiva (com o conceito de Flow de Mihaly Csikszentmihalyi) estruturou protocolos baseados em evidências de Treinamento de Habilidades Psicológicas (PST), enquanto a partir de 2015 o crescimento global dos esportes eletrônicos impulsionou a pesquisa em Psicologia dos e-Sports.",
      historicalContext: "No Brasil, a Psicologia do Esporte ganhou notoriedade internacional histórica em 1958, quando João Carvalhaes integrou a comissão técnica da Seleção Brasileira campeã da Copa do Mundo na Suécia — aplicando avaliações psicológicas e acompanhando atletas em um momento anterior até mesmo à regulamentação da Psicologia no país (1962). Nas décadas de 1970 a 1990, pioneiros como Athayde Ribeiro da Silva, Benno Becker Jr., Dietmar Samulski e Regina Brandão expandiram o ensino, a pesquisa e o atendimento em clubes e seleções olímpicas. A partir dos anos 2000, Katia Rubio consolidou uma abordagem brasileira sensível às dimensões sociais, culturais, biográficas e identitárias do atleta, estudando memória olímpica, gênero no esporte e os desafios da aposentadoria esportiva. Em 2000, o CFP reconheceu oficialmente a Psicologia do Esporte como especialidade (Resolução CFP nº 014/2000, atualizada em normativas posteriores), e o CREPOP publicou em 2019 as Referências Técnicas para atuação em políticas públicas de esporte. Hoje, clubes de futebol, comitês olímpicos e paralímpicos e grandes organizações de e-Sports (como equipes de League of Legends, Valorant e Counter-Strike) incorporam psicólogos do esporte em suas comissões técnicas multidisciplinares.",
      objectAndPurpose: "O objeto de estudo da Psicologia do Esporte e dos e-Sports compreende a interação bidirecional entre processos psicológicos (atenção, ativação fisiológica, emoções, motivação, coesão, identidade e enfrentamento) e a prática esportiva ou competitiva em todos os seus níveis — educacional, recreativo, de reabilitação e de alto rendimento. Sua finalidade central é promover o desenvolvimento humano integral, a saúde mental e o desempenho ótimo sustentável, recusando práticas abusivas que sacrificam a integridade psíquica do atleta em nome do resultado imediato. O campo articula avaliação individualizada, treinamento sistemático de habilidades mentais, trabalho com comissões técnicas e famílias (especialmente em categorias de base) e cuidado ético nos momentos críticos de lesão, derrota ou encerramento de carreira. Nos e-Sports, essa finalidade estende-se à proteção contra jornadas exaustivas, toxicidade digital e instabilidade precoce de carreira."
    },
    authors: [
      {
        name: "Coleman Roberts Griffith",
        period: "1893–1966",
        landmarkWorks: "The Psychology of Coaching (1926); The Psychology of Athletics (1928)",
        contribution: "Psicólogo norte-americano reconhecido como o fundador institucional da Psicologia do Esporte moderna, Griffith criou em 1925 o primeiro laboratório dedicado à pesquisa psicológica aplicada ao atletismo na Universidade de Illinois. Investigou habilidades psicomotoras, aprendizagem de gestos esportivos, liderança de treinadores e traços emocionais em competição, integrando rigor experimental e observação de campo. Seu trabalho pioneiro junto a treinadores lendários e equipes profissionais estabeleceu o papel do psicólogo como pesquisador e consultor da performance esportiva."
      },
      {
        name: "Mihaly Csikszentmihalyi",
        period: "1934–2021",
        landmarkWorks: "Flow: A Psicologia do Alto Desempenho e da Felicidade (1990); Flow in Sports (com Susan A. Jackson, 1999)",
        contribution: "Psicólogo húngaro-americano que formulou a teoria do Estado de Flow (fluxo), descrevendo a experiência psicológica ótima vivida por atletas, artistas e competidores quando alcançam absorção total na atividade presente. Em parceria com Susan Jackson, mapeou as nove dimensões do Flow no esporte — destacando o equilíbrio dinâmico entre alto desafio percebido e alta habilidade percebida, metas claras, feedback imediato e foco sem autoconsciência ansiosa. Sua obra transformou a compreensão da motivação intrínseca e do pico de desempenho tanto nos esportes tradicionais quanto nos e-Sports."
      },
      {
        name: "Yuri Leonidovich Hanin",
        period: "1937–presente",
        landmarkWorks: "Emotions in Sport (org., 2000); Individual Zones of Optimal Functioning (IZOF) Model (1978–2007)",
        contribution: "Psicólogo do esporte russo-finlandês que superou a visão simplista de que 'ansiedade é sempre prejudicial' ou de que existe um único nível ótimo de ativação igual para todos os atletas (como sugeria uma leitura rígida da curva de U invertido). Por meio do modelo das Zonas Individuais de Funcionamento Ótimo (IZOF), Hanin demonstrou que cada competidor possui um perfil idiossincrático de emoções prazerosas e desprazerosas que podem ser funcionais ou disfuncionais para o seu desempenho. Seu modelo revolucionou a avaliação emocional pré-competitiva e o desenho de estratégias personalizadas de autorregulação."
      },
      {
        name: "Robert S. Weinberg & Daniel Gould",
        period: "Contemporâneos",
        landmarkWorks: "Fundamentos da Psicologia do Esporte e do Exercício (1995; 6ª ed. bras., 2017); Psychological Preparation for the Olympic Games (Gould & Maynard, 2009)",
        contribution: "Autores do manual mais influente da Psicologia do Esporte mundial, Weinberg e Gould integraram décadas de pesquisa empírica sobre motivação, ativação, ansiedade, coesão de equipe, liderança, lesões e Treinamento de Habilidades Psicológicas (PST). Daniel Gould conduziu estudos clássicos com campeões olímpicos norte-americanos, demonstrando que o sucesso sustentado sob pressão depende de rotinas estruturadas, planejamento para imprevistos, autoconfiança realista e suporte organizacional equilibrado. Sua obra fornece a espinha dorsal metodológica da preparação mental baseada em evidências."
      },
      {
        name: "Katia Rubio",
        period: "1961–presente",
        landmarkWorks: "Psicologia do Esporte: Interfaces, Pesquisa e Intervenção (org., 2000); Encontros e Despedidas: A Transição de Carreira no Esporte (2012); Atletas Olímpicos Brasileiros (2015)",
        contribution: "Professora da USP e uma das maiores referências da Psicologia do Esporte na América Latina, Katia Rubio articulou a prática esportiva às dimensões históricas, simbólicas, éticas e socioculturais do sujeito atleta. Liderou amplas pesquisas biográficas sobre atletas olímpicos brasileiros, estudando identidade atlética, desigualdades de gênero no esporte e o impacto psíquico da aposentadoria precoce. Sua obra alerta que o atleta é antes de tudo um ser humano com história e direitos, combatendo a objetificação corporal no alto rendimento."
      }
    ],
    deepConcepts: [
      {
        term: "Estado de Flow e Experiência Ótima (Mihaly Csikszentmihalyi)",
        shortPlain: "Flow é o estado de imersão total no presente em que o desafio competitivo equilibra-se às habilidades do atleta, produzindo foco fluido, controle sem tensão excessiva e motivação intrínseca.",
        deepAnalysis: "Descrito por Mihaly Csikszentmihalyi (1990) e aplicado especificamente ao rendimento esportivo por Susan Jackson e Csikszentmihalyi em 'Flow in Sports' (1999), o Estado de Flow (conhecido popularmente entre atletas como 'estar na zona') ocorre quando a pessoa está completamente absorta na execução da tarefa. O modelo identifica nove características centrais: equilíbrio entre desafio elevado e habilidades elevadas (se o desafio excede muito a habilidade, surge ansiedade; se a habilidade excede muito o desafio, surge tédio), fusão entre ação e consciência, metas claras, feedback imediato e inequívoco, concentração total na tarefa, senso de controle sem esforço rígido, perda da autoconsciência crítica (medo do julgamento), transformação na percepção do tempo e experiência autotélica (recompensadora por si mesma). Embora o Flow não possa ser 'ligado por um botão', a preparação psicológica aumenta drasticamente sua probabilidade ao fortalecer confiança, rotinas de foco, regulação da ativação e atenção ao processo em vez de obsessão pelo placar. Tanto em esportes tradicionais quanto em partidas de alto nível nos e-Sports, preservar metas de processo e reduzir distrações externas é decisivo para sustentar esse estado.",
        clinicalOrPracticalIllustration: "Durante uma final de tênis, uma atleta deixa de pensar 'não posso perder este game' (autoconsciência ansiosa) e concentra-se na respiração pré-saque e na trajetória da bola (metas de processo), entrando em ritmo fluido em que escolhas táticas acontecem com precisão natural."
      },
      {
        term: "Ativação, Ansiedade Competitiva, Modelo IZOF (Hanin) e Teoria da Catástrofe",
        shortPlain: "Cada atleta possui uma faixa emocional individual de ótimo rendimento (IZOF); quando ansiedade cognitiva e ativação fisiológica ultrapassam o limite crítico, pode ocorrer queda abrupta de desempenho.",
        deepAnalysis: "A Psicologia do Esporte diferencia ativação (arousal — nível geral de prontidão fisiológica e psicológica, do sono profundo à excitação extrema) de ansiedade competitiva, que possui um componente cognitivo (preocupações, pensamentos negativos e dúvida) e um componente somático (taquicardia, sudorese, tensão muscular). A antiga hipótese do U invertido (derivada da Lei de Yerkes-Dodson) sugeria um ponto médio ótimo genérico, mas revelou-se insuficiente para explicar a diversidade entre atletas e modalidades. Yuri Hanin (2000) revolucionou o campo com o modelo das Zonas Individuais de Funcionamento Ótimo (IZOF), demonstrando empiricamente que um esportista pode atingir seu melhor rendimento em baixa ansiedade e calma, enquanto outro precisa de alta intensidade emocional — e que até emoções desprazerosas (como raiva canalizada) podem ser funcionais para certos perfis, enquanto excesso de euforia pode ser disfuncional. Complementarmente, a Teoria da Catástrofe (Hardy & Fazey) explica que, quando a ansiedade cognitiva está elevada, o excesso de ativação fisiológica não produz queda gradual, mas um colapso brusco e difícil de reverter no desempenho. Por isso, o psicólogo mapeia a zona ótima singular de cada atleta e treina técnicas tanto de desaceleração quanto de energização.",
        clinicalOrPracticalIllustration: "Em uma equipe de vôlei, o psicólogo observa via perfil IZOF que a levantadora rende melhor com ativação moderada-baixa (usando respiração lenta antes do jogo), enquanto a ponteira atinge sua zona ótima com música agitada e ativação alta — evitando aplicar o mesmo ritual de 'calma' a todo o elenco."
      },
      {
        term: "Treinamento de Habilidades Psicológicas (PST), PETTLEP e Self-Talk",
        shortPlain: "Habilidades mentais como visualização motora (modelo PETTLEP), diálogo interno (self-talk), metas e rotinas pré-jogo são treináveis sistematicamente tanto quanto força e técnica.",
        deepAnalysis: "O Treinamento de Habilidades Psicológicas (PST — Psychological Skills Training), sistematizado por Weinberg e Gould (2017), estrutura-se em três fases: educação (compreender o papel mental), aquisição (aprender estratégias específicas) e prática/automatização (integrá-las aos treinos físicos e simulações competitivas). Entre as técnicas com maior suporte empírico está a prática mental ou visualização motora baseada no modelo PETTLEP de Paul Holmes e Dave Collins (2001) — acrônimo para Physical (postura/equipamento real), Environment (ambiente semelhante ao palco competitivo), Task (tarefa ajustada ao nível do atleta), Timing (velocidade real do movimento), Learning (atualização conforme o aprendizado), Emotion (sensações afetivas reais) e Perspective (visão em 1ª ou 3ª pessoa) —, fundamentado na equivalência funcional entre redes neurais ativadas na imaginação e na execução motora. Associam-se ao PST o manejo do self-talk (diálogo interno instrucional para orientar técnica e motivacional para sustentar esforço), o estabelecimento de metas de processo e desempenho (e não apenas de resultado) e as rotinas pré-competitivas que estabilizam a atenção em ambientes hostis.",
        clinicalOrPracticalIllustration: "Um batedor de pênaltis treina visualização PETTLEP vestindo chuteiras no gramado, reproduzindo em tempo real a caminhada até a marca, o som da torcida, a sensação no peito e uma palavra-âncora instrucional ('firme e canto'), automatizando a rotina antes do campeonato."
      },
      {
        term: "Pressão Competitiva, Choking (Paralisia sob Pressão) e Foco Atencional",
        shortPlain: "Choking é a queda acentuada de desempenho sob pressão em uma habilidade já automatizada, geralmente causada por distração ansiosa ou excesso de controle consciente sobre o movimento.",
        deepAnalysis: "No alto rendimento, erros isolados fazem parte do jogo, mas o fenômeno do choking under pressure designa uma deterioração aguda e sistemática do rendimento em momentos decisivos apesar de o atleta possuir pleno domínio técnico e alta motivação. A literatura experimental identifica dois mecanismos cognitivos principais por trás do choking: a Teoria da Distração, segundo a qual preocupações intrusivas com o resultado ou o julgamento ocupam a memória de trabalho necessária para decisões táticas complexas; e a Teoria do Monitoramento Explícito (ou reinvestimento, estudada por Beilock e Masters), na qual a ansiedade faz o atleta tentar controlar passo a passo, de modo consciente, uma habilidade motora que já estava automatizada — desorganizando sua fluidez natural (como um jogador de basquete que 'pensa demais' no ângulo do punho no lance livre decisivo). Segundo o modelo atencional de Robert Nideffer, o desempenho ótimo exige flexibilidade entre quatro quadrantes de foco (amplo/estreito e externo/interno) conforme a demanda da jogada. O manejo preventivo envolve treino sob pressão simulada, foco em pistas externas relevantes, rotinas rápidas de recuperação pós-erro ('reset atencional') e desfusão cognitiva frente a pensamentos catastróficos.",
        clinicalOrPracticalIllustration: "Uma ginasta erra movimentos básicos apenas em finais televisionadas por monitorar rigidamente cada articulação. O psicólogo trabalha foco externo em alvos visuais do aparelho, simulações com plateia e uma rotina de 5 segundos de reset após falhas, restaurando a automatização fluida."
      },
      {
        term: "Psicologia dos e-Sports: Tilt, Carga Cognitiva, Comunicação e Rotina Pro-Player",
        shortPlain: "Nos esportes eletrônicos, o desempenho depende de altíssima demanda perceptivo-cognitiva, controle emocional contra o tilt, comunicação clara em equipe e higiene de sono e rotina.",
        deepAnalysis: "Conforme sistematizado na revisão de referência de Pedraza-Ramirez, Musculus, Raab e Laborde (2020), os e-Sports compartilham demandas psicológicas centrais com esportes tradicionais — pressão competitiva, coesão de equipe, preparação tática e manejo de ansiedade —, mas apresentam especificidades marcantes: tomada de decisão de alta velocidade sob intensa carga cognitiva e informacional, fadiga visual e neural acumulada, rotina sedentária prolongada, exposição constante a redes sociais e toxicidade online, e profissionalização muito precoce (frequentemente entre 16 e 22 anos). Um fenômeno crítico específico é o tilt: um estado de frustração, raiva ou desesperança aguda desencadeado por erros próprios, derrotas em sequência ou provocações, que sequestra funções executivas (controle inibitório e flexibilidade), deteriora a precisão mecânica e contamina a comunicação de voz (comms) do time inteiro. Além do manejo de tilt e da reestruturação de comunicação em scrims (treinos), o psicólogo de e-Sports atua sobre fatores frequentemente negligenciados nas gaming houses: higiene do sono e ritmo circadiano, pausas cognitivas entre blocos de treino, atividade física compensatória, limites frente ao assédio de torcedores online e construção de identidade além do jogo.",
        clinicalOrPracticalIllustration: "Num time profissional de Valorant, um jogador jovem começa a forçar jogadas impulsivas e silenciar no headset após perder dois rounds seguidos (tilt). A psicóloga implanta um protocolo de pausa respiratória entre rounds, palavras neutras de feedback na comunicação de voz e revisões de VOD (vídeo) focadas em processo, estabilizando o desempenho coletivo."
      },
      {
        term: "Lesões Esportivas, Burnout Atlético, Overtraining e Transição de Carreira (Katia Rubio)",
        shortPlain: "Lesões graves, sobrecarga crônica sem recuperação e aposentadoria esportiva mobilizam intenso luto identitário, exigindo cuidado clínico-esportivo que proteja o sujeito além do atleta.",
        deepAnalysis: "No esporte de rendimento, o corpo é simultaneamente instrumento de trabalho e núcleo da identidade pessoal; quando ocorre uma lesão grave, o atleta enfrenta não apenas dor física e afastamento, mas frequentemente um processo de luto esportivo, medo de relesão (cinesiofobia), perda de status no elenco e sintomas depressivos ou ansiosos. A intervenção psicológica integrada à fisioterapia e medicina esportiva — utilizando metas de reabilitação, suporte social e visualização de recuperação — aumenta significativamente a adesão terapêutica e a confiança no retorno ao jogo. Outro risco central é o burnout esportivo (descrito por Raedeke e Smith como exaustão física/emocional, desvalorização do esporte e senso reduzido de realização), frequentemente associado à síndrome de overtraining (excesso crônico de carga sem recuperação adequada) e à perda de autonomia em jovens atletas hiperespecializados precocemente. Por fim, Katia Rubio (2012) destaca a transição de carreira e a aposentadoria esportiva como um momento de vulnerabilidade profunda, sobretudo quando a identidade foi construída de modo unidimensional ('identidade atlética exclusiva'): preparar precocemente projetos educacionais, vocacionais e redes de apoio fora das quadras é uma obrigação ética da Psicologia do Esporte.",
        clinicalOrPracticalIllustration: "Após romper o ligamento cruzado anterior meses antes de uma seletiva olímpica, um atleta isola-se do clube e pensa em abandonar o esporte. O acompanhamento psicológico acolhe o luto sem otimismo forçado, estrutura micrometas semanais junto à fisioterapia e fortalece outros projetos pessoais além das pistas."
      }
    ],
    methodology: {
      settingAndStance: "O setting da Psicologia do Esporte e dos e-Sports é dinâmico e ecológico: beira de quadra, campos de treino, vestiários, concentrações, viagens competitivas, gaming offices, salas de revisão tática e atendimentos individuais protegidos. A postura do psicólogo esportivo é interdisciplinar, colaborativa e eticamente independente — trabalhando em diálogo com treinadores, preparadores físicos, médicos e fisioterapeutas sem jamais violar o sigilo dos atletas ou atuar como informante da diretoria. No esporte de base e nos e-Sports juvenis, a atuação inclui orientação ativa a pais e responsáveis para prevenir cobranças abusivas e especialização precoce adoecedora.",
      coreTechniques: [
        {
          name: "Perfil de Desempenho e Mapeamento Emocional IZOF",
          howItWorks: "Avaliação colaborativa das competências psicológicas (foco, confiança, resiliência, comunicação) e identificação das zonas emocionais ótimas e disfuncionais de cada atleta antes e durante competições, orientando planos individualizados."
        },
        {
          name: "Treinamento de Habilidades Psicológicas (PST) e Visualização PETTLEP",
          howItWorks: "Sessões estruturadas que integram metas de processo, self-talk instrucional/motivacional, visualização motora multissensorial (PETTLEP) e rotinas pré-competitivas e pós-erro praticadas diretamente no ambiente de treino."
        },
        {
          name: "Regulação Psicofisiológica, Biofeedback e Protocolos Anti-Tilt",
          howItWorks: "Uso de respiração diafragmática, relaxamento muscular progressivo, atenção plena (mindfulness esportivo), biofeedback de variabilidade da frequência cardíaca e pausas estratégicas para manter clareza decisória sob estresse intenso."
        },
        {
          name: "Intervenção em Coesão de Equipes, Debriefing e Apoio a Lesões",
          howItWorks: "Dinâmicas de alinhamento de papéis e comunicação sob pressão (incluindo análise de comms em e-Sports), revisões construtivas pós-jogo focadas em aprendizagem e acompanhamento emocional durante afastamentos e transição de carreira."
        }
      ],
      ethicalBoundaries: "A prática é norteada pelo Código de Ética Profissional do Psicólogo e pelas Referências Técnicas do CREPOP/CFP para o Esporte. Um limite ético crítico no alto rendimento é a gestão do sigilo em equipes: o psicólogo deve pactuar previamente com diretoria, comissão técnica e atletas que conteúdos clínicos ou pessoais confidenciais não serão repassados ao treinador para decidir escalação, renovação de contrato ou punição. É estritamente vedado compactuar com práticas de assédio moral esportivo, doping, exploração infantil ou negligência frente a transtornos alimentares, depressão ou risco suicida — casos em que a proteção à saúde do atleta prevalece absolutamente sobre qualquer meta competitiva."
    },
    branches: [
      {
        name: "Fundamentos, História & Ética na Psicologia do Esporte",
        desc: "Origens (Triplett, Coleman Griffith), história no Brasil (Carvalhaes, Katia Rubio), esporte educacional vs. rendimento e ética do sigilo em equipes.",
        levelId: "esp-teoria-fundamentos"
      },
      {
        name: "Ativação, Ansiedade Competitiva, IZOF & Estado de Flow",
        desc: "Relação ativação–desempenho, Zonas Individuais de Funcionamento Ótimo (Yuri Hanin), Teoria da Catástrofe e Estado de Flow (Csikszentmihalyi).",
        levelId: "esp-teoria-arousal-flow"
      },
      {
        name: "Treinamento de Habilidades Psicológicas (PST)",
        desc: "Metas de processo, visualização motora (modelo PETTLEP), diálogo interno (self-talk), atenção sob pressão e rotinas pré-competitivas.",
        levelId: "esp-teoria-habilidades"
      },
      {
        name: "Psicologia dos e-Sports & Performance Digital",
        desc: "Carga cognitiva, controle de tilt, comunicação em scrims, sono, toxicidade online, saúde mental e longevidade de carreira pro-player.",
        levelId: "esp-teoria-esports"
      }
    ],
    everydayExample: {
      title: "Na prática: superando o tilt e a queda sob pressão em uma equipe de e-Sports",
      scenario: "Uma equipe jovem de e-Sports vence quase todos os treinos (scrims), mas sofre derrotas bruscas em campeonatos presenciais: após um único erro tático, os jogadores começam a se culpar no headset, perdem a comunicação e jogam impulsivamente.",
      breakdown: [
        "1. Diagnóstico ecológico: O psicólogo acompanha treinos, gravações de voz (comms) e rotina de sono, constatando privação de descanso (6 horas irregulares), ausência de protocolo de comunicação sob crise e episódios recorrentes de tilt coletivo.",
        "2. Mapeamento IZOF e controle de tilt: Cada jogador identifica seus sinais precoces físicos e cognitivos de tilt e treina uma rotina rápida de 10 segundos entre rounds (respiração + frase neutra de foco na próxima jogada).",
        "3. Treino de pressão e comunicação: Em parceria com o treinador, simulam cenários adversos com ruído de plateia e pactuam regras objetivas de comunicação — substituindo acusações retrospectivas ('por que você fez isso?') por chamadas informativas voltadas à ação presente.",
        "4. Saúde sustentável: Ajustam-se horários de treino, higiene de sono, pausas ativas e limites ao uso de redes sociais pós-partida, elevando a consistência competitiva e reduzindo sinais de exaustão."
      ]
    },
    clinicalView: {
      title: "Frentes de Atuação no Esporte & e-Sports",
      items: [
        {
          label: "Preparação Mental e Alta Performance Sustentável",
          text: "Desenvolvimento de habilidades psicológicas (PST), manejo de pressão competitiva e choking, regulação emocional (IZOF), foco atencional e coesão de equipes."
        },
        {
          label: "Saúde Mental, Lesões e Transição de Carreira",
          text: "Prevenção e cuidado frente a burnout esportivo, overtraining, transtornos alimentares, ansiedade/depressão, reabilitação de lesões e planejamento da pós-carreira."
        },
        {
          label: "Iniciação Esportiva, e-Sports e Políticas Públicas",
          text: "Proteção de crianças e adolescentes em categorias de base, mediação com famílias e treinadores, profissionalização saudável nos e-Sports e projetos sociais esportivos."
        }
      ]
    },
    myths: [
      {
        myth: "Psicologia do Esporte serve apenas para fazer discursos motivacionais no vestiário antes de finais.",
        reality: "Motivação episódica tem efeito curtíssimo e pode até gerar excesso prejudicial de ativação. A Psicologia do Esporte é um trabalho científico contínuo integrado aos treinos, focado em habilidades cognitivas, regulação emocional, dinâmica grupal e saúde mental."
      },
      {
        myth: "Atletas profissionais que procuram psicólogo são 'fracos mentalmente' ou estão em crise grave.",
        reality: "Na elite olímpica e nos grandes clubes e times de e-Sports, a preparação psicológica é pilar preventivo e estratégico do rendimento — assim como nutrição, fisioterapia e preparação física."
      },
      {
        myth: "e-Sports são 'apenas videogame' e não exigem preparação psicológica ou cuidados de saúde reais.",
        reality: "Pro-players enfrentam altíssima carga cognitiva, pressão de grandes audiências, risco de lesões por esforço repetitivo, privação de sono, assédio digital e burnout precoce — demandando rigor científico equivalente ao esporte tradicional."
      }
    ],
    critiquesAndDebates: "Os debates contemporâneos na Psicologia do Esporte e dos e-Sports destacam, em primeiro lugar, o rompimento do antigo tabu sobre saúde mental no alto rendimento — impulsionado por posicionamentos públicos de atletas olímpicos (como Simone Biles e Michael Phelps) que expuseram os custos psíquicos da pressão extrema, do assédio moral e da desumanização midiática. No Brasil, discute-se criticamente a invasão do mercado esportivo por práticas sem fundamentação científica (como 'coaching quântico' ou pseudoterapias motivacionais), reforçando a importância da formação regulamentada em Psicologia e de intervenções baseadas em evidências. Outro debate urgente envolve a hiperespecialização precoce em categorias de base e nos e-Sports juvenis, frequentemente acompanhada de abandono escolar, jornadas excessivas e violação de direitos de crianças e adolescentes sob promessa de ascensão financeira rápida. Questões de gênero, racismo nos estádios, inclusão de atletas paralímpicos e combate a abusos sexuais e morais em ambientes esportivos também passaram ao centro da agenda ético-política da especialidade. Por fim, no campo dos e-Sports, cresce o debate científico sobre como equilibrar métricas de desempenho digital e patrocinadores com rotinas saudáveis de sono, atividade física e proteção contra a toxicidade das plataformas online.",
    studyQuestions: [
      "Por que o modelo das Zonas Individuais de Funcionamento Ótimo (IZOF) de Yuri Hanin supera a aplicação genérica da curva do U invertido na preparação emocional de uma equipe esportiva?",
      "Explique como o modelo PETTLEP (Holmes & Collins) e a teoria do Estado de Flow (Csikszentmihalyi) podem ser integrados para reduzir episódios de choking sob pressão competitiva.",
      "Quais demandas psicológicas específicas caracterizam os e-Sports (como tilt, carga cognitiva e rotina de pro-players) e quais limites éticos de sigilo o psicólogo deve sustentar diante de treinadores e diretorias?"
    ],
    references: {
      books: [
        "Csikszentmihalyi, M. (2020). Flow: A psicologia do alto desempenho e da felicidade (C. Duarte, Trad.). Objetiva. (Obra original publicada em 1990)",
        "Hanin, Y. L. (Ed.). (2000). Emotions in sport. Human Kinetics.",
        "Jackson, S. A., & Csikszentmihalyi, M. (1999). Flow in sports: The keys to optimal experiences and performances. Human Kinetics.",
        "Rubio, K. (Org.). (2000). Psicologia do esporte: Interfaces, pesquisa e intervenção. Casa do Psicólogo.",
        "Weinberg, R. S., & Gould, D. (2017). Fundamentos da psicologia do esporte e do exercício (6ª ed.; M. C. Monteiro, Trad.). Artmed."
      ],
      articles: [
        "Conselho Federal de Psicologia. (2019). Referências técnicas para atuação de psicólogas(os) em políticas públicas de esporte. CFP / CREPOP.",
        "Gould, D., & Maynard, I. (2009). Psychological preparation for the Olympic Games. Journal of Sports Sciences, 27(13), 1393–1408.",
        "Holmes, P. S., & Collins, D. J. (2001). The PETTLEP approach to motor imagery: A functional equivalence model for sport psychologists. Journal of Applied Sport Psychology, 13(1), 60–83.",
        "Pedraza-Ramirez, I., Musculus, L., Raab, M., & Laborde, S. (2020). Setting the scientific stage for esports psychology: A systematic review. International Review of Sport and Exercise Psychology, 13(1), 319–352."
      ]
    }
  });
})();
