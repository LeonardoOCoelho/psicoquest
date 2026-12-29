(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};

  // =========================================================================
  // 1. VERTENTES DO BEHAVIORISMO & TERAPIAS COMPORTAMENTAIS (30 perguntas)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["beh-teoria-vertentes"] = [
    {
      id: "beh-teoria-vertentes-01",
      difficulty: "facil",
      question: "Qual critério metodológico caracteriza o Behaviorismo Clássico formulado por John B. Watson em seu manifesto de 1913?",
      options: [
        "Incluir pensamentos e sentimentos como eventos naturais privados submetidos às mesmas leis do ambiente.",
        "Restringir o objeto da psicologia científica ao comportamento publicamente observável e mensurável.",
        "Explicar condutas complexas por mapas cognitivos internos e variáveis intervenientes inferidas.",
        "Definir o comportamento operante como unidade selecionada por consequências culturais e ontogenéticas."
      ],
      correctIndex: 1,
      explanation: "No manifesto de 1913, Watson rompeu com a introspecção exigindo observabilidade pública consensual. A inclusão de eventos privados pertence ao Behaviorismo Radical de Skinner (1945), e mapas cognitivos a Tolman."
    },
    {
      id: "beh-teoria-vertentes-02",
      difficulty: "facil",
      question: "Como o Behaviorismo Radical de B. F. Skinner (1945, 1974) compreende os chamados eventos privados, como dores, pensamentos e emoções?",
      options: [
        "Como causas mentais autônomas que iniciam o comportamento público de modo independente das contingências.",
        "Como fenômenos imateriais inacessíveis que devem permanecer fora do escopo empírico da ciência psicológica.",
        "Como comportamentos naturais sob a pele, diferenciados dos públicos apenas pela acessibilidade restrita.",
        "Como variáveis intervenientes simbólicas construídas exclusivamente por observação vicária de modelos sociais."
      ],
      correctIndex: 2,
      explanation: "Em 'About Behaviorism' (1974), Skinner rejeitou o critério de concordância pública de Watson e incluiu eventos privados como comportamentos reais. A armadilha é atribuir-lhes status causal autônomo (mentalismo)."
    },
    {
      id: "beh-teoria-vertentes-03",
      difficulty: "facil",
      question: "No modelo de seleção por consequências proposto por B. F. Skinner (1981), quais são os três níveis interdependentes de determinação do comportamento?",
      options: [
        "Filogênese da espécie, ontogênese da história individual e evolução de práticas culturais.",
        "Atenção ao modelo social, retenção simbólica na memória e motivação por reforçamento vicário.",
        "Estímulo discriminativo antecedente, resposta operante emitida e consequência reforçadora imediata.",
        "Condicionamento respondente pavloviano, generalização de estímulos e recuperação espontânea."
      ],
      correctIndex: 0,
      explanation: "Em 'Selection by Consequences' (1981), Skinner articulou seleção filogenética, ontogenética e cultural. Não confunda esses três níveis causais com a tríplice contingência (S^D-R-S^R) ou os processos de Bandura."
    },
    {
      id: "beh-teoria-vertentes-04",
      difficulty: "facil",
      question: "Nos experimentos de Edward Tolman com ratos em labirintos sem reforço inicial, o desempenho rápido após a introdução do alimento embasou o conceito de:",
      options: [
        "Seleção cultural por contingências verbais mediadas pelo comportamento de um ouvinte treinado.",
        "Modelagem por aproximações sucessivas mediante reforçamento diferencial em esquema contínuo.",
        "Condicionamento respondente de segunda ordem baseado em contiguidade temporal de estímulos neutros.",
        "Aprendizagem latente apoiada na formação de mapas cognitivos e expectativas orientadas a metas."
      ],
      correctIndex: 3,
      explanation: "No behaviorismo propositivo de Tolman, os animais aprendiam a estrutura espacial do labirinto mesmo sem reforço imediato (aprendizagem latente). O erro comum é confundir esse achado com modelagem skinneriana."
    },
    {
      id: "beh-teoria-vertentes-05",
      difficulty: "facil",
      question: "O experimento do boneco Bobo conduzido por Albert Bandura, Dorothea Ross e Sheila Ross (1961) evidenciou principalmente que:",
      options: [
        "A supressão de comportamentos agressivos na infância requer punição positiva contingente ao ato.",
        "O medo fóbico instala-se por pareamento respondente e perpetua-se pelo reforço negativo da esquiva crônica.",
        "Crianças adquirem respostas complexas por observação de modelos mesmo sem reforço direto.",
        "O controle instrucional rígido produz insensibilidade às mudanças nas contingências ambientais."
      ],
      correctIndex: 2,
      explanation: "Bandura, Ross e Ross (1961) demonstraram a modelação e a aprendizagem vicária, superando modelos restritos ao reforço direto. A opção sobre fobia remete à Teoria dos Dois Fatores de O. H. Mowrer (1947)."
    },
    {
      id: "beh-teoria-vertentes-06",
      difficulty: "facil",
      question: "Na Teoria Social Cognitiva de Albert Bandura (1977, 1997), o construto de autoeficácia percebida define-se com precisão como:",
      options: [
        "A avaliação afetiva global de autovalor construída a partir da consideração positiva incondicional.",
        "A crença na própria capacidade de organizar e executar ações diante de desafios específicos.",
        "A previsão cognitiva de que determinado comportamento produzirá recompensas no ambiente social.",
        "O conjunto de reforçadores naturais acumulados ao longo da história ontogenética de aprendizagem."
      ],
      correctIndex: 1,
      explanation: "Em 'Self-Efficacy' (1977, 1997), Bandura definiu autoeficácia como julgamento específico de capacidade executiva. Não confunda com expectativa de resultado (opção 2) nem com autoestima global (opção 0)."
    },
    {
      id: "beh-teoria-vertentes-07",
      difficulty: "facil",
      question: "De acordo com a formulação clássica de Baer, Wolf e Risley (1968), qual objetivo define a Análise do Comportamento Aplicada (ABA)?",
      options: [
        "Aplicar princípios comportamentais para melhorar condutas socialmente relevantes com rigor empírico.",
        "Executar um pacote padronizado de treinos em mesa restrito exclusivamente a crianças com autismo.",
        "Substituir a formulação funcional individual por protocolos uniformes de dessensibilização sistemática.",
        "Investigar variáveis mediacionais internas por meio de experimentos laboratoriais com modelos animais."
      ],
      correctIndex: 0,
      explanation: "Em 1968, Baer, Wolf e Risley definiram a ABA como disciplina científica dedicada a comportamentos de relevância social em contextos diversos. Reduzi-la a um pacote rígido exclusivo para TEA é um equívoco comum."
    },
    {
      id: "beh-teoria-vertentes-08",
      difficulty: "facil",
      question: "Na Psicoterapia Analítica Funcional (FAP), proposta por Robert Kohlenberg e Mavis Tsai (1991), qual é o principal veículo de mudança clínica?",
      options: [
        "A disputa filosófica estruturada de crenças irracionais por meio de questionamento socrático direto.",
        "A exposição gradual a uma hierarquia de estímulos temidos pareada ao relaxamento muscular progressivo.",
        "O ensino sistemático de operantes verbais elementares por meio de fichas e reforçadores arbitrários.",
        "A própria relação terapêutica ao vivo como ambiente de evocação e reforço natural de repertórios."
      ],
      correctIndex: 3,
      explanation: "Kohlenberg e Tsai (1991) traduziram a intensidade do vínculo terapêutico em contingências imediatas do Behaviorismo Radical, diferenciando a FAP da TREC (Ellis), da dessensibilização (Wolpe) e de fichas arbitrárias."
    },
    {
      id: "beh-teoria-vertentes-09",
      difficulty: "facil",
      question: "Na taxonomia clínica da Psicoterapia Analítica Funcional (FAP), o que caracteriza especificamente um CRB1?",
      options: [
        "Uma melhora interpessoal emitida pelo cliente pela primeira vez na interação direta com o terapeuta.",
        "Uma formulação verbal feita pelo cliente sobre as variáveis funcionais que controlam suas condutas.",
        "Um comportamento-problema do cliente que ocorre ao vivo em sessão e busca-se reduzir.",
        "Uma regra clínica seguida pelo terapeuta para avaliar o efeito reforçador de suas próprias falas."
      ],
      correctIndex: 2,
      explanation: "Na FAP (Kohlenberg & Tsai, 1991), CRB1 são problemas clínicos ao vivo em sessão; melhoras são CRB2 (opção 0) e descrições funcionais do cliente são CRB3 (opção 1). Já a opção 3 descreve a Regra 4 do terapeuta."
    },
    {
      id: "beh-teoria-vertentes-10",
      difficulty: "facil",
      question: "Qual inovação clínica caracteriza a Terapia Comportamental Integrativa de Casal (IBCT) desenvolvida por Neil Jacobson e Andrew Christensen (1996)?",
      options: [
        "Substituir o treino de comunicação conjugal por contratos estritos de troca contingente de favores.",
        "Articular aceitação emocional das diferenças do casal com técnicas de mudança comportamental.",
        "Focar exclusivamente no atendimento individual de cada parceiro para evitar escaladas coercitivas.",
        "Aplicar extinção operante sistemática a todas as manifestações de vulnerabilidade durante conflitos."
      ],
      correctIndex: 1,
      explanation: "Jacobson e Christensen (1996) criaram a IBCT após constatar que a terapia comportamental tradicional de casais (focada só em troca de comportamentos) falhava em impasses profundos, integrando aceitação e mudança."
    },
    {
      id: "beh-teoria-vertentes-11",
      difficulty: "medio",
      question: "Qual diferença filosófica separa o Behaviorismo Metodológico de Watson (1913) do Behaviorismo Radical de Skinner (1945) frente à subjetividade?",
      options: [
        "Watson reconhecia pensamentos como comportamentos encobertos, enquanto Skinner negou sua existência.",
        "Ambos baniram a subjetividade da psicologia por defenderem que emoções são meros epifenômenos irreais.",
        "Watson adotou a introspecção fenomenológica como método, enquanto Skinner exigiu consenso público rígido.",
        "Watson excluiu eventos privados por critério público; Skinner os incluiu em ontologia monista."
      ],
      correctIndex: 3,
      explanation: "Skinner (1945, 1974) mostrou que o critério de concordância pública de Watson preservava implicitamente o dualismo ao banir o privado. O Behaviorismo Radical é monista e analisa eventos públicos e privados pelas mesmas leis."
    },
    {
      id: "beh-teoria-vertentes-12",
      difficulty: "medio",
      question: "Por que o Behaviorismo Radical de Skinner (1953) recusa explicações mentalistas como 'o cliente faltou à sessão porque estava sem motivação interna'?",
      options: [
        "Porque tomar um estado privado como causa última oculta as contingências que geram o sentir e o agir.",
        "Porque o Behaviorismo Radical considera impossível que seres humanos sintam desânimo ou cansaço reais.",
        "Porque estados privados só podem ser investigados cientificamente por meio de exames de neuroimagem.",
        "Porque a clínica comportamental rejeita o relato verbal do cliente sobre suas próprias experiências afetivas."
      ],
      correctIndex: 0,
      explanation: "Para Skinner (1953, 1974), o sentimento de desânimo existe, mas é efeito das contingências (como privação ou extinção), não causa autônoma. A armadilha comum é achar que o behaviorismo radical nega o sentir."
    },
    {
      id: "beh-teoria-vertentes-13",
      difficulty: "medio",
      question: "Na arquitetura teórica do Behaviorismo Propositivo de Edward Tolman, qual função explicativa desempenham as variáveis intervenientes?",
      options: [
        "Representam estímulos discriminativos externos que sinalizam a disponibilidade imediata de reforçamento.",
        "Descrevem operações motivadoras fisiológicas que alteram o valor de um reforçador sem mediação cognitiva.",
        "Designam construtos internos inferidos, como expectativas e mapas, que medeiam estímulos e respostas.",
        "Correspondem a reforçadores sociais generalizados que mantêm tatos precisos na comunidade verbal."
      ],
      correctIndex: 2,
      explanation: "Tolman expandiu o esquema S-R para S-O-R inserindo variáveis intervenientes (propósitos, expectativas, mapas cognitivos). Não confunda com estímulos discriminativos ou operações motivadoras da análise funcional."
    },
    {
      id: "beh-teoria-vertentes-14",
      difficulty: "medio",
      question: "O modelo de determinismo recíproco triádico proposto por Albert Bandura em 'Social Foundations of Thought and Action' (1986) postula que:",
      options: [
        "O ambiente físico determina unilateralmente as condutas, cabendo à cognição apenas registrar esse efeito.",
        "Fatores pessoais cognitivo-afetivos, comportamento e ambiente exercem influência causal mútua contínua.",
        "A personalidade resulta da seleção em três níveis independentes: filogênese, ontogênese e práticas culturais.",
        "Antecedentes discriminativos, respostas operantes e consequências formam a unidade mínima da análise."
      ],
      correctIndex: 1,
      explanation: "Em Bandura (1986), pessoa, comportamento e ambiente se codeterminam reciprocamente. As opções 2 e 3 trazem distratores skinnerianos reais (três níveis de seleção e tríplice contingência), não o modelo triádico de Bandura."
    },
    {
      id: "beh-teoria-vertentes-15",
      difficulty: "medio",
      question: "Segundo Albert Bandura (1977), quais quatro subprocessos governam a passagem da observação de um modelo à execução efetiva do comportamento?",
      options: [
        "Estímulo incondicionado, pareamento contingente, generalização de estímulos e extinção respondente.",
        "Operação motivadora, estímulo discriminativo, modelagem por aproximações sucessivas e manutenção.",
        "Auto-observação, julgamento moral, desengajamento cognitivo e comparação social vantajosa.",
        "Atenção ao modelo, retenção simbólica, capacidade de reprodução motora e motivação para o desempenho."
      ],
      correctIndex: 3,
      explanation: "Em 'Social Learning Theory' (1977), Bandura sistematizou atenção, retenção, reprodução motora e motivação como etapas da modelação. A opção 2 mistura subprocessos da autorregulação com desengajamento moral."
    },
    {
      id: "beh-teoria-vertentes-16",
      difficulty: "medio",
      question: "Nas sete dimensões da ABA definidas por Baer, Wolf e Risley (1968), cumprir o critério de uma intervenção ser 'tecnológica' exige que:",
      options: [
        "Os procedimentos sejam descritos com clareza operacional suficiente para replicação fiel por outro clínico.",
        "O programa utilize softwares digitais, sensores fisiológicos ou tablets para registro de dados em sessão.",
        "Os efeitos produzidos demonstrem controle experimental rigoroso por delineamentos de reversão ou linha de base.",
        "Os ganhos comportamentais persistam ao longo do tempo e se transfiram para ambientes naturais cotidianos."
      ],
      correctIndex: 0,
      explanation: "Para Baer, Wolf e Risley (1968), 'tecnológica' significa descrição completa e replicável da técnica, nunca uso de eletrônicos (opção 1). Controle experimental é 'analítica' (opção 2) e transferência é 'generalidade' (opção 3)."
    },
    {
      id: "beh-teoria-vertentes-17",
      difficulty: "medio",
      question: "Na ABA aplicada ao TEA (Cooper et al., 2020; Schreibman et al., 2015), como se diferenciam o Ensino por Tentativas Discretas (DTT) e o Ensino Naturalístico (NET)?",
      options: [
        "O DTT foca apenas na extinção de comportamentos desafiadores, enquanto o NET ensina exclusivamente fala vocal.",
        "O DTT dispensa hierarquia de dicas e coleta de dados, enquanto o NET exige registro contínuo em laboratório.",
        "O DTT estrutura ciclos dirigidos pelo terapeuta; o NET usa a motivação da criança com reforços naturais.",
        "Ambos proíbem o uso de interesses espontâneos do aprendiz para evitar a dispersão do controle instrucional."
      ],
      correctIndex: 2,
      explanation: "O DTT organiza tentativas breves e estruturadas úteis à aquisição inicial, ao passo que o NET e as NDBIs (Schreibman et al., 2015) inserem o ensino na brincadeira e na rotina com reforçadores naturais, favorecendo generalização."
    },
    {
      id: "beh-teoria-vertentes-18",
      difficulty: "medio",
      question: "Em sessão de FAP, um cliente que costuma silenciar sua raiva diz ao terapeuta: 'Fiquei magoado quando você olhou o relógio; quero te dizer isso agora'. Essa fala é um:",
      options: [
        "CRB1, pois representa um episódio de hostilidade defensiva que prejudica a aliança terapêutica na sessão.",
        "CRB3, pois o cliente limitou-se a formular uma explicação teórica sobre sua história familiar fora dali.",
        "Reforçador arbitrário verbal emitido pelo cliente para testar os limites éticos do enquadre analítico.",
        "CRB2, pois constitui uma melhora interpessoal relevante emitida ao vivo na relação terapêutica."
      ],
      correctIndex: 3,
      explanation: "Na FAP (Kohlenberg & Tsai, 1991), expressar assertivamente uma mágoa no lugar do silenciamento habitual é uma melhora ao vivo (CRB2) a ser reforçada naturalmente. CRB3 seria apenas descrever funcionalmente o padrão."
    },
    {
      id: "beh-teoria-vertentes-19",
      difficulty: "medio",
      question: "Dentro da formulação clínica da Psicoterapia Analítica Funcional (FAP), qual conduta do cliente exemplifica corretamente um CRB3?",
      options: [
        "Desviar abruptamente de assuntos afetivos fazendo piadas sempre que o terapeuta se aproxima emocionalmente.",
        "Descrever funcionalmente seu próprio padrão e as variáveis contextuais que evocam e mantêm suas ações.",
        "Arriscar pedir acolhimento direto ao terapeuta em vez de retrair-se em silêncio diante de uma frustração.",
        "Cumprir fielmente um contrato comportamental de tarefas semanais combinado fora do consultório clínico."
      ],
      correctIndex: 1,
      explanation: "Para Kohlenberg e Tsai (1991), CRB3 corresponde às interpretações e análises funcionais feitas pelo cliente ('percebo que mudo de assunto quando temo rejeição'), apoiando a generalização. As opções 0 e 2 ilustram CRB1 e CRB2."
    },
    {
      id: "beh-teoria-vertentes-20",
      difficulty: "medio",
      question: "Na Terapia Comportamental Integrativa de Casal (IBCT; Jacobson & Christensen, 1996), qual é a finalidade clínica do 'desapego unificado' (unified detachment)?",
      options: [
        "Ajudar o casal a observar seu padrão de conflito de modo descritivo e colaborativo como um problema externo.",
        "Promover a expressão direta das dores e vulnerabilidades suaves escondidas sob acusações raivosas do casal.",
        "Estabelecer uma separação temporária planejada para reduzir a exposição mútua a estímulos aversivos crônicos.",
        "Aumentar a resistência emocional a frustrações inevitáveis por meio de ensaios controlados de desacordo."
      ],
      correctIndex: 0,
      explanation: "Na IBCT (Jacobson & Christensen, 1996), o desapego unificado convida o casal a analisar o ciclo destrutivo em equipe ('nós contra o padrão'). A opção 1 descreve união empática e a opção 3 descreve construção de tolerância."
    },
    {
      id: "beh-teoria-vertentes-21",
      difficulty: "dificil",
      question: "Na crítica epistemológica apresentada por B. F. Skinner em 1945 e 1974, por que o Behaviorismo Metodológico acaba preservando um dualismo implícito?",
      options: [
        "Porque estuda exclusivamente organismos animais, recusando qualquer generalização para o comportamento humano.",
        "Porque adota variáveis intervenientes cognitivas que reduzem a ciência do comportamento a relatos subjetivos.",
        "Porque, ao excluir eventos privados pela falta de acordo público, mantém separada uma esfera mental não natural.",
        "Porque reduz todas as aprendizagens sociais ao condicionamento operante ignorando reflexos incondicionados."
      ],
      correctIndex: 2,
      explanation: "Em 'The Operational Analysis of Psychological Terms' (1945), Skinner apontou que exigir concordância pública para definir o científico deixa o mundo interno de fora como 'outra substância', preservando o dualismo cartesiano."
    },
    {
      id: "beh-teoria-vertentes-22",
      difficulty: "dificil",
      question: "Segundo Skinner (1945, 1974), como a comunidade verbal ensina um indivíduo a relatar ('tatear') seus próprios estados privados sem ter acesso direto a eles?",
      options: [
        "Por meio de reforçamento genético filogenético que grava nomes exatos para emoções desde o nascimento.",
        "Pela observação introspectiva direta dos pensamentos do aprendiz durante o treino de operantes ecoicos.",
        "Mediante instruções verbais abstratas que dispensam qualquer correlação com eventos públicos observáveis.",
        "Por acompanhamentos públicos, respostas colaterais, extensões metafóricas e redução motora."
      ],
      correctIndex: 3,
      explanation: "Skinner (1945) descreveu quatro vias pelas quais a comunidade verbal modela tatos de eventos privados (ex.: ver um corte e nomear 'dor', observar choro, metáforas como 'dor aguda'). Por isso o autoconhecimento é social e falível."
    },
    {
      id: "beh-teoria-vertentes-23",
      difficulty: "dificil",
      question: "Qual objeção epistemológica central o Behaviorismo Radical dirige às variáveis intervenientes e mapas cognitivos de Edward Tolman e do cognitivismo mediacional?",
      options: [
        "O risco de convertê-los em ficções explicativas circulares que interrompem a busca das contingências históricas.",
        "A suposição incorreta de que organismos não humanos sejam capazes de apresentar variabilidade comportamental.",
        "A ausência de delineamentos experimentais controlados nos estudos laboratoriais conduzidos por Tolman.",
        "A ênfase excessiva de Tolman na punição positiva como mecanismo explicativo da aprendizagem em labirintos."
      ],
      correctIndex: 0,
      explanation: "Analistas do comportamento reconhecem o rigor experimental de Tolman, mas criticam o uso de entidades internas inferidas quando passam a substituir a identificação funcional das variáveis ambientais e históricas que geram a conduta."
    },
    {
      id: "beh-teoria-vertentes-24",
      difficulty: "dificil",
      question: "Na teoria de Albert Bandura (1977, 1997), por que as experiências diretas de domínio superam as demais fontes na construção de uma autoeficácia robusta?",
      options: [
        "Porque a persuasão verbal de figuras de autoridade nunca produz qualquer impacto na confiança do observador.",
        "Porque fornecem evidências autênticas e concretas de capacidade ao superar obstáculos pelo próprio esforço.",
        "Porque eliminam completamente a influência dos estados fisiológicos e emocionais durante tarefas difíceis.",
        "Porque garantem que a alta expectativa de resultado se converta automaticamente em aprovação coletiva."
      ],
      correctIndex: 1,
      explanation: "Bandura (1977, 1997) hierarquizou as quatro fontes de autoeficácia colocando experiências de domínio no topo: vencer desafios reais constrói crença resiliente, enquanto persuasão verbal ou experiências vicárias são mais frágeis."
    },
    {
      id: "beh-teoria-vertentes-25",
      difficulty: "dificil",
      question: "De acordo com Baer, Wolf e Risley (1968), em qual situação uma intervenção em ABA atende rigorosamente à dimensão denominada 'analítica'?",
      options: [
        "Quando descreve cada procedimento passo a passo com clareza operacional para replicação por terceiros.",
        "Quando vincula todas as técnicas utilizadas aos princípios conceituais básicos da análise experimental.",
        "Quando produz mudanças de magnitude clinicamente relevante reconhecidas pelos familiares e pela escola.",
        "Quando demonstra controle experimental crível sobre a ocorrência ou não do comportamento-alvo manipulado."
      ],
      correctIndex: 3,
      explanation: "Nas 7 dimensões de Baer, Wolf e Risley (1968), 'analítica' exige demonstrar relação funcional (ex.: linha de base múltipla ou reversão). As demais opções descrevem respectivamente tecnológica, conceitualmente sistemática e eficaz."
    },
    {
      id: "beh-teoria-vertentes-26",
      difficulty: "dificil",
      question: "Frente às críticas contemporâneas da neurodiversidade a práticas antigas de ABA no TEA, como a ética atual alinhada a Baer, Wolf e Risley (1968) orienta as metas?",
      options: [
        "Priorizando a supressão sistemática de estereotipias motoras inofensivas para ampliar a aparência neurotípica.",
        "Substituindo a avaliação funcional por obediência imediata a comandos verbais padronizados em mesa.",
        "Garantindo validade social, assentimento, comunicação funcional e respeito a autorregulações benignas.",
        "Restringindo o atendimento a reforçamento arbitrário contínuo para evitar dependência de vínculos afetivos."
      ],
      correctIndex: 2,
      explanation: "A ABA contemporânea (Cooper et al., 2020; Schreibman et al., 2015) rechaça normalização coercitiva e camuflagem forçada: a dimensão 'aplicada' exige validade social centrada na dignidade, assentimento e bem-estar da pessoa autista."
    },
    {
      id: "beh-teoria-vertentes-27",
      difficulty: "dificil",
      question: "Na Regra 3 da FAP (Kohlenberg & Tsai, 1991), por que o reforçamento natural é preferido ao reforçamento arbitrário diante de um CRB2 emitido em sessão?",
      options: [
        "Porque o impacto autêntico na relação aproxima-se das contingências reais externas, favorecendo generalização.",
        "Porque o reforçamento natural consiste em elogios técnicos padronizados que mantêm a neutralidade do clínico.",
        "Porque reforçadores arbitrários são sempre ineficazes na aquisição inicial de qualquer repertório comportamental.",
        "Porque o reforçamento natural elimina a necessidade de formular interpretações funcionais com o cliente."
      ],
      correctIndex: 0,
      explanation: "Kohlenberg e Tsai (1991) mostram que responder genuinamente a uma vulnerabilidade do cliente (CRB2) com proximidade real reflete o mundo externo, enquanto dizer 'ótimo CRB2!' é arbitrário e generaliza mal. A opção 2 exagera sobre arbitrários."
    },
    {
      id: "beh-teoria-vertentes-28",
      difficulty: "dificil",
      question: "Qual sequência ordena corretamente as cinco regras clínicas da Psicoterapia Analítica Funcional (FAP) sistematizadas por Kohlenberg e Tsai (1991)?",
      options: [
        "1) Evocar CRB1; 2) Extinguir afetos; 3) Aplicar fichas; 4) Treinar relaxamento; 5) Prescrever exposição.",
        "1) Observar CRBs; 2) Evocar CRBs; 3) Reforçar CRB2; 4) Checar efeito do terapeuta; 5) Gerar interpretações.",
        "1) Mapear DEEP; 2) Unir empaticamente; 3) Desapegar do padrão; 4) Treinar tolerância; 5) Negociar trocas.",
        "1) Coletar linha de base; 2) Aplicar DTT; 3) Esvanecer dicas; 4) Fazer DRA; 5) Testar reversão experimental."
      ],
      correctIndex: 1,
      explanation: "As cinco regras da FAP articulam: notar CRBs (1), evocá-los (2), reforçar naturalmente CRB2s (3), observar o efeito real da resposta do terapeuta (4) e promover análises funcionais/generalização (5). A opção 2 refere-se à IBCT."
    },
    {
      id: "beh-teoria-vertentes-29",
      difficulty: "dificil",
      question: "Na Psicoterapia Analítica Funcional (FAP), por que a Regra 4 (observar o efeito reforçador da própria resposta do terapeuta) é indispensável à prática ética?",
      options: [
        "Porque obriga o clínico a verificar se o cliente memorizou corretamente a diferença entre CRB1, CRB2 e CRB3.",
        "Porque exige que toda sessão de FAP seja encerrada com um questionário padronizado de satisfação conjugal.",
        "Porque substitui a necessidade de supervisão clínica ao padronizar respostas idênticas para todos os pacientes.",
        "Porque reforço define-se pelo efeito real: um elogio ou acolhimento bem-intencionado pode punir ou manter CRB1."
      ],
      correctIndex: 3,
      explanation: "Na Análise do Comportamento (Skinner, 1953; Kohlenberg & Tsai, 1991), consequências definem-se funcionalmente pelo efeito futuro, não pela intenção. Um elogio efusivo pode gerar esquiva em clientes desconfiados, exigindo checagem contínua."
    },
    {
      id: "beh-teoria-vertentes-30",
      difficulty: "dificil",
      question: "Na formulação DEEP e nas intervenções da IBCT (Jacobson & Christensen, 1996), como a estratégia de 'união empática' transforma ciclos coercitivos do casal?",
      options: [
        "Evidenciando as emoções suaves e vulneráveis sob as acusações duras, transformando a dor em aproximação mútua.",
        "Solicitando que o casal analise intelectualmente sua discussão de fora como um objeto neutro e despersonalizado.",
        "Reforçando diferencialmente a ausência de discussões por meio de trocas comportamentais agendadas na semana.",
        "Ensinando cada cônjuge a neutralizar suas sensibilidades emocionais históricas mediante exposição repetida."
      ],
      correctIndex: 0,
      explanation: "Na IBCT (Jacobson & Christensen, 1996), a união empática dá voz às dores suaves (medo de abandono, solidão) ocultas sob raiva ou crítica, promovendo aceitação. A opção 1 descreve desapego unificado, e a 3 descreve construção de tolerância."
    }
  ];

  // =========================================================================
  // 2. GESTALT-TERAPIA (PERLS) & FENOMENOLOGIA / DASEINSANALYSE (30 perguntas)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["hum-teoria-gestalt-fenom"] = [
    {
      id: "hum-teoria-gestalt-fenom-01",
      difficulty: "facil",
      question: "Na fenomenologia filosófica de Edmund Husserl, o princípio da intencionalidade da consciência estabelece que:",
      options: [
        "Toda conduta humana resulta de decisões deliberadas e racionais conscientes sobre o próprio futuro.",
        "A mente funciona como um recipiente interno isolado que primeiro existe sozinho e depois acessa o mundo.",
        "A consciência é sempre consciência de algo, constituindo-se numa relação originária dirigida ao mundo.",
        "A experiência vivida deve ser explicada pela soma mecânica de sensações físicas captadas pelos sentidos."
      ],
      correctIndex: 2,
      explanation: "Para Husserl, intencionalidade não significa 'ter propósito deliberado' (armadilha da opção 0), mas o caráter correlacional da consciência, sempre voltada a um objeto ou sentido — rompendo com o sujeito encapsulado cartesiano."
    },
    {
      id: "hum-teoria-gestalt-fenom-02",
      difficulty: "facil",
      question: "Na clínica fenomenológico-existencial inspirada em Husserl (Giorgi, 1997; Wertz, 2005), adotar a atitude da epoché significa:",
      options: [
        "Suspender temporariamente pré-juízos e teorias prontas para acolher o fenômeno tal como ele se manifesta.",
        "Manter distanciamento emocional rigoroso e neutro para impedir qualquer implicação subjetiva na escuta.",
        "Traduzir rapidamente as falas do cliente em categorias nosológicas prévias ou símbolos inconscientes fixos.",
        "Apagar todo conhecimento científico adquirido na formação para conversar com o paciente em nível informal."
      ],
      correctIndex: 0,
      explanation: "Na fenomenologia (Husserl; Giorgi, 1997), a epoché suspende a atitude natural e pressupostos apressados para retornar às coisas mesmas. Não equivale a frieza afetiva (opção 1) nem a ignorar a formação (opção 3)."
    },
    {
      id: "hum-teoria-gestalt-fenom-03",
      difficulty: "facil",
      question: "Na filosofia existencialista de Jean-Paul Sartre, a afirmação de que 'a existência precede a essência' sustenta que:",
      options: [
        "O ser humano nasce com uma natureza fixa pré-definida que se limita a desdobrar-se ao longo da vida.",
        "A identidade humana é determinada pelas contingências ambientais sem espaço real para escolha situada.",
        "O sujeito só alcança autenticidade quando descobre sua essência arquetípica inata no inconsciente coletivo.",
        "O humano primeiro existe no mundo e constrói continuamente quem é por meio de suas escolhas e ações."
      ],
      correctIndex: 3,
      explanation: "Para Sartre, diferente de um artefato fabricado com finalidade prévia, o ser humano não tem essência fixa anterior ao existir: ele é projeto aberto e responsável por seus atos. A opção 2 remete a uma visão essencialista/junguiana."
    },
    {
      id: "hum-teoria-gestalt-fenom-04",
      difficulty: "facil",
      question: "Quais autores são reconhecidos como os principais cofundadores da Gestalt-Terapia a partir da obra seminal de 1951?",
      options: [
        "Carl Rogers, Abraham Maslow e Rollo May, articuladores da Terceira Força norte-americana.",
        "Fritz Perls, Laura Perls e Paul Goodman, com colaboração de Ralph Hefferline na parte prática.",
        "Ludwig Binswanger, Medard Boss e Viktor Frankl, pioneiros da clínica fenomenológica europeia.",
        "Max Wertheimer, Wolfgang Köhler e Kurt Koffka, criadores da Gestalt-Terapia clínica em Nova York."
      ],
      correctIndex: 1,
      explanation: "A Gestalt-Terapia nasceu do trabalho de Fritz Perls, Laura Perls e Paul Goodman em 'Gestalt Therapy' (1951, com Hefferline). A armadilha está na opção 3: Wertheimer, Köhler e Koffka fundaram a Psicologia da Gestalt (da percepção), não a terapia."
    },
    {
      id: "hum-teoria-gestalt-fenom-05",
      difficulty: "facil",
      question: "Qual princípio herdado da Psicologia da Gestalt e da teoria organísmica estrutura a compreensão da experiência na Gestalt-Terapia?",
      options: [
        "O todo difere da soma das partes, e as necessidades organizam-se na dinâmica fluida de figura e fundo.",
        "A percepção humana constrói-se de modo elementarista pela associação sequencial de sensações isoladas.",
        "A experiência psíquica divide-se em instâncias topográficas fixas governadas por energia pulsional oculta.",
        "O comportamento adaptativo organiza-se exclusivamente por esquemas de reforçamento em razão ou intervalo."
      ],
      correctIndex: 0,
      explanation: "Perls, Hefferline e Goodman (1951) integraram o holismo (Goldstein) e a dinâmica figura-fundo da Psicologia da Gestalt: a necessidade emergente destaca-se como figura nítida sobre o fundo experiencial até seu fechamento."
    },
    {
      id: "hum-teoria-gestalt-fenom-06",
      difficulty: "facil",
      question: "Na Gestalt-Terapia (Yontef, 1993), o conceito nuclear de awareness caracteriza-se com maior precisão como:",
      options: [
        "Uma reflexão intelectual distanciada voltada a encontrar causas infantis para explicar o sintoma atual.",
        "Um exercício disciplinado de supressão voluntária de afetos incômodos para preservar o equilíbrio egoico.",
        "A consciência direta, sensorial e afetiva do que emerge no campo organismo-ambiente no presente.",
        "A memorização descritiva dos mecanismos de interrupção de contato para evitá-los nas relações diárias."
      ],
      correctIndex: 2,
      explanation: "Para Yontef (1993) e Perls (1951), awareness não é falar 'sobre' si intelectualmente (opção 0) nem controlar emoções (opção 1), mas estar plenamente presente — corpo, afeto e percepção — ao 'o quê' e 'como' do aqui-e-agora."
    },
    {
      id: "hum-teoria-gestalt-fenom-07",
      difficulty: "facil",
      question: "Qual enunciado traduz fielmente a Teoria Paradoxal da Mudança proposta por Arnold Beisser (1970) na Gestalt-Terapia?",
      options: [
        "A mudança terapêutica ocorre quando o cliente confronta e derrota suas partes resistentes pela força de vontade.",
        "A transformação depende de o terapeuta definir metas comportamentais claras e corrigir distorções do paciente.",
        "A mudança genuína só emerge após a dissolução completa da Persona e o encontro com o Self arquetípico.",
        "A mudança acontece quando a pessoa se torna plenamente quem é, e não quando tenta forçar ser quem não é."
      ],
      correctIndex: 3,
      explanation: "Beisser (1970) formulou que lutar contra a própria experiência atual cria paralisia interna; assumir e habitar honestamente quem se é no presente libera o movimento orgânico de transformação. A opção 0 reproduz o conflito topdog/underdog."
    },
    {
      id: "hum-teoria-gestalt-fenom-08",
      difficulty: "facil",
      question: "Um cliente repete regras familiares como 'preciso sempre agradar a todos' sem examiná-las ou assimilá-las criticamente. Na Gestalt-Terapia, esse bloqueio é a:",
      options: [
        "Confluência, pois dilui os limites eu-outro impedindo o reconhecimento de qualquer divergência afetiva.",
        "Introjeção, pois o sujeito engole normas e valores externos inteiros sem mastigá-los nem discriminá-los.",
        "Retroflexão, pois redireciona contra o próprio organismo um impulso hostil originalmente dirigido ao ambiente.",
        "Projeção, pois atribui a figuras externas exigências perfeccionistas que pertencem à própria consciência."
      ],
      correctIndex: 1,
      explanation: "Em Perls, Hefferline e Goodman (1951) e Polster e Polster (1973), a introjeção consiste em engolir valores do ambiente sem digestão crítica. Não confunda com confluência (fusão de fronteiras sem discriminar diferenças)."
    },
    {
      id: "hum-teoria-gestalt-fenom-09",
      difficulty: "facil",
      question: "Na clínica gestáltica (Greenberg & Malcolm, 2002), qual é o objetivo principal do experimento vivencial da cadeira vazia?",
      options: [
        "Promover o relaxamento muscular progressivo por meio do isolamento silencioso frente a estímulos fóbicos.",
        "Testar objetivamente a veracidade lógica de pensamentos automáticos por meio de registros escritos em dupla.",
        "Atualizar no aqui-e-agora o diálogo vivo com assuntos inacabados ou polaridades internas, ampliando awareness.",
        "Substituir a relação dialógica entre terapeuta e cliente por encenações dramáticas padronizadas em toda sessão."
      ],
      correctIndex: 2,
      explanation: "A cadeira vazia traz gestalts abertas (assuntos inacabados) ou polaridades internas para o presente vivo, com suporte empírico em Greenberg e Malcolm (2002). Ela jamais substitui o vínculo dialógico (armadilha da opção 3)."
    },
    {
      id: "hum-teoria-gestalt-fenom-10",
      difficulty: "facil",
      question: "A Daseinsanalyse, desenvolvida clinicamente por Ludwig Binswanger (1963) e Medard Boss (1963), ancora-se fundamentalmente na ontologia de:",
      options: [
        "Martin Heidegger, cuja analítica existencial em 'Ser e Tempo' vê o humano como Dasein aberto ao mundo.",
        "Edmund Husserl, cuja psicologia experimental naturalista reduziu a consciência a leis causais verificáveis.",
        "Viktor Frankl, cuja Logoterapia estruturou a clínica em torno da vontade de sentido e da intenção paradoxal.",
        "Martin Buber, cuja filosofia dialógica Eu-Tu foi o único fundamento teórico da psiquiatria fenomenológica."
      ],
      correctIndex: 0,
      explanation: "A Daseinsanalyse fundamenta-se na analítica do Dasein de Martin Heidegger ('Ser e Tempo', 1927), articulada clinicamente por Binswanger e Boss. A opção 1 erra sobre Husserl (crítico do naturalismo) e a 2 refere-se à Logoterapia."
    },
    {
      id: "hum-teoria-gestalt-fenom-11",
      difficulty: "medio",
      question: "Na obra fundadora de Perls, Hefferline e Goodman (1951), como o conceito de 'Self' é definido na Gestalt-Terapia?",
      options: [
        "Como o arquétipo central da totalidade inconsciente que orienta a individuação na segunda metade da vida.",
        "Como o sistema dinâmico de contatos que se atualiza na fronteira entre organismo e ambiente.",
        "Como uma instância estrutural encapsulada responsável por mediar exigências pulsionais e normas morais.",
        "Como o conjunto estável de traços de temperamento e autoconceito fixados desde a primeira infância."
      ],
      correctIndex: 1,
      explanation: "Na Gestalt-Terapia (Perls et al., 1951), o Self não é uma coisa fixa nem o Self arquetípico de Jung (opção 0) ou o Ego freudiano (opção 2), mas um processo temporal que emerge e se transforma na fronteira de contato."
    },
    {
      id: "hum-teoria-gestalt-fenom-12",
      difficulty: "medio",
      question: "O conceito gestáltico de 'ajustamento criativo' (Perls, Hefferline & Goodman, 1951; Roubal et al., 2013) implica compreender o sintoma clínico como:",
      options: [
        "Uma falha estrutural de adaptação social que exige conformidade passiva às demandas normativas do meio.",
        "Um déficit exclusivo de aprendizagem operante mantido por ausência de habilidades assertivas no repertório.",
        "Um bloqueio defensivo sem valor funcional que precisa ser rapidamente eliminado por confrontação técnica.",
        "A resposta mais viável criada pelo organismo frente às condições e limites do campo naquele momento."
      ],
      correctIndex: 3,
      explanation: "O ajustamento criativo confere dignidade fenomenológica até aos sintomas: eles nasceram como a melhor saída possível em um campo adverso, tornando-se sofrimento quando enrijecem. Não se confunde com conformismo passivo (opção 0)."
    },
    {
      id: "hum-teoria-gestalt-fenom-13",
      difficulty: "medio",
      question: "Sempre que se indigna com cobranças injustas do chefe, Lucas contém sua resposta, trava a mandíbula com dor intensa e se insulta em silêncio. Esse bloqueio é a:",
      options: [
        "Introjeção, pois Lucas engole sem questionar a avaliação crítica feita pelo superior sobre seu trabalho.",
        "Deflexão, pois Lucas amortece o calor do conflito desviando a atenção para sensações corporais periféricas.",
        "Retroflexão, pois Lucas volta contra si mesmo a energia e a ação originalmente dirigidas ao ambiente.",
        "Projeção, pois Lucas atribui ao superior uma hostilidade interna que ele recusa reconhecer em si mesmo."
      ],
      correctIndex: 2,
      explanation: "Na retroflexão ('voltar-se contra si'), o sujeito faz a si mesmo o que gostaria de fazer ao outro (ou o que gostaria de receber), gerando tensões somáticas e autocrítica (Polster & Polster, 1973). Não é deflexão nem introjeção."
    },
    {
      id: "hum-teoria-gestalt-fenom-14",
      difficulty: "medio",
      question: "Sempre que a sessão toca em um luto recente, uma paciente faz piadas rápidas, olha o relógio e fala em termos abstratos e vagos. Esse modo de contato exemplifica a:",
      options: [
        "Deflexão, manobra que amortece e desvia o impacto direto do encontro emocional no aqui-e-agora.",
        "Confluência, diluição da fronteira eu-outro na qual a paciente concorda com tudo para evitar atritos.",
        "Egotismo, hipercontrole auto-observador que busca dominar o desfecho do contato final na relação.",
        "Retroflexão, retenção corporal silenciosa que redireciona a dor do luto para sintomas musculares rígidos."
      ],
      correctIndex: 0,
      explanation: "Descrita por Erving e Miriam Polster (1973), a deflexão reduz o calor do contato por humor evasivo, verborragia, abstração ou mudança de foco. Difere do egotismo (hipervigilância controladora de si na fronteira)."
    },
    {
      id: "hum-teoria-gestalt-fenom-15",
      difficulty: "medio",
      question: "Um casal afirma não suportar nenhuma opinião divergente nem atividades separadas, dizendo não saber onde termina o sentimento de um e começa o do outro. Isso ilustra a:",
      options: [
        "Projeção recíproca, na qual cada parceiro atribui ao outro seus próprios medos inconscientes de rejeição.",
        "Confluência crônica, na qual a fronteira de contato dissolve-se e impede diferenciação eu-outro.",
        "Introjeção conjugal, na qual os parceiros apenas reproduzem normas familiares sem perder autonomia afetiva.",
        "Deflexão relacional, na qual o casal evita temas profundos por meio de ironia e distanciamento intelectual."
      ],
      correctIndex: 1,
      explanation: "Na confluência disfuncional (Perls et al., 1951; Polster & Polster, 1973), a fronteira entre eu e outro apaga-se de modo rígido, tornando qualquer diferença ameaçadora. Na intimidade saudável, a confluência é fluida e temporária."
    },
    {
      id: "hum-teoria-gestalt-fenom-16",
      difficulty: "medio",
      question: "Na taxonomia dos mecanismos de fronteira da Gestalt-Terapia (Perls, Hefferline & Goodman, 1951), o que distingue propriamente o egotismo?",
      options: [
        "A recusa em assimilar qualquer frustração externa, atribuindo sempre a culpa dos conflitos ao ambiente.",
        "A fusão simbiótica com o parceiro ou terapeuta por incapacidade de sustentar limites individuais claros.",
        "O desvio sistemático de conversas afetivas mediante humor superficial, prolixidade e foco em detalhes.",
        "A hipervigilância auto-observadora da fronteira, bloqueando a entrega espontânea no contato final."
      ],
      correctIndex: 3,
      explanation: "No egotismo, o indivíduo permanece de fora fiscalizando sua imagem e controlando cada passo da interação, o que bloqueia a entrega espontânea no momento de contato final. Não confunda com projeção (0) nem confluência (1)."
    },
    {
      id: "hum-teoria-gestalt-fenom-17",
      difficulty: "medio",
      question: "No trabalho gestáltico com polaridades internas, o que representam os polos 'topdog' (cão de cima) e 'underdog' (cão de baixo) descritos por Fritz Perls?",
      options: [
        "O polo autoritário que impõe exigências moralistas ('deveria') e o polo passivo que sabota indiretamente.",
        "O polo racional da função dominante consciente e o polo instintivo da função inferior arcaica na tipologia.",
        "A polaridade entre o Self real organísmico e o autoconceito idealizado moldado por condições de valor.",
        "O conflito transferencial entre o paciente identificado e o subsistema parental com fronteiras difusas."
      ],
      correctIndex: 0,
      explanation: "Perls descreveu o jogo interno entre topdog (exigente, perfeccionista) e underdog (aparentemente submisso, mas procrastinador e sabotador). As opções 1, 2 e 3 trazem conceitos reais de Jung, Rogers e Minuchin como distratores."
    },
    {
      id: "hum-teoria-gestalt-fenom-18",
      difficulty: "medio",
      question: "Na filosofia existencial de Søren Kierkegaard, precursor direto da clínica fenomenológico-existencial, como a angústia (Angst) é compreendida?",
      options: [
        "Como o medo objetivo e determinado disparado pela presença concreta de uma ameaça física identificável.",
        "Como um resíduo de conflitos pulsionais infantis recalcados que retornam sob a forma de sintoma fóbico.",
        "Como a vertigem diante da liberdade, emergente quando o sujeito se abre a possibilidades e escolhas.",
        "Como a incongruência gerada pelo choque entre a experiência organísmica e as condições de valor externas."
      ],
      correctIndex: 2,
      explanation: "Kierkegaard distinguiu o medo (que tem objeto específico) da angústia, descrita como a 'vertigem da liberdade' frente às possibilidades abertas sem garantias prévias — base direta para Heidegger e a clínica existencial."
    },
    {
      id: "hum-teoria-gestalt-fenom-19",
      difficulty: "medio",
      question: "Na ontologia de Martin Heidegger ('Ser e Tempo', 1927) que fundamenta a Daseinsanalyse, designar o humano como 'Dasein' (ser-aí) significa que ele:",
      options: [
        "É uma substância pensante encapsulada no corpo que secundariamente constrói representações do mundo externo.",
        "Possui uma estrutura psíquica intrapsíquica dividida em aparelhos que processam energia segundo leis causais.",
        "Define-se por um núcleo essencial imutável que se realiza independentemente de sua facticidade histórica.",
        "É constitutivamente ser-no-mundo e clareira aberta de sentidos, sempre em relação histórica com o que encontra."
      ],
      correctIndex: 3,
      explanation: "Heidegger cunhou Dasein ('ser-aí') justamente para superar o dualismo sujeito-objeto cartesiano (opção 0) e a reificação do aparelho psíquico (opção 1): existir humanamente já é habitar uma abertura de sentidos no mundo."
    },
    {
      id: "hum-teoria-gestalt-fenom-20",
      difficulty: "medio",
      question: "Na analítica existencial de Heidegger e na Daseinsanalyse de Medard Boss, qual sentido possui o conceito ontológico de Cuidado (Sorge)?",
      options: [
        "O sentimento afetivo de ternura e proteção exercido pelos pais diante da fragilidade biológica do bebê.",
        "A estrutura ontológica do Dasein, indicando que existir é estar implicado e em jogo com seu poder-ser.",
        "A preocupação ansiosa cotidiana voltada a evitar perigos materiais e garantir estabilidade financeira futura.",
        "A postura técnica de consideração positiva incondicional oferecida pelo terapeuta ao cliente em sessão."
      ],
      correctIndex: 1,
      explanation: "Em Heidegger ('Ser e Tempo', 1927), Sorge (Cuidado) não se reduz a afeto carinhoso (opção 0) nem a inquietação cotidiana (opção 2): é o próprio modo ontológico do existir humano, sempre implicado em sua temporalidade e escolhas."
    },
    {
      id: "hum-teoria-gestalt-fenom-21",
      difficulty: "dificil",
      question: "Na fenomenologia de Edmund Husserl, a máxima 'voltar às coisas mesmas' dirige uma crítica epistemológica direta a qual postura científica de sua época?",
      options: [
        "Ao naturalismo positivista e ao psicologismo, que reduziam a consciência a meros fatos físico-causais.",
        "Ao existencialismo heideggeriano por enfatizar a temporalidade histórica em detrimento da lógica formal.",
        "À teoria da Gestalt da percepção por investigar a organização figura-fundo em experimentos laboratoriais.",
        "À hermenêutica filosófica por defender que toda compreensão humana ocorre atravessada pela linguagem."
      ],
      correctIndex: 0,
      explanation: "Husserl opôs-se ao positivismo naturalista (que coisificava a consciência como objeto físico) e ao psicologismo (que reduzia leis lógicas a processos empíricos), propondo descrever com rigor como os fenômenos se dão à consciência."
    },
    {
      id: "hum-teoria-gestalt-fenom-22",
      difficulty: "dificil",
      question: "Na filosofia de Jean-Paul Sartre, em que consiste propriamente o fenômeno existencial da 'má-fé' (mauvaise foi)?",
      options: [
        "Em mentir deliberadamente a outra pessoa para ocultar intenções egoístas e evitar punições sociais imediatas.",
        "Em vivenciar a angústia diante da indeterminação da escolha sem conseguir eliminar a dúvida existencial.",
        "Em adotar a postura da epoché fenomenológica suspendendo certezas morais herdadas da comunidade local.",
        "Em enganar a si mesmo negando a própria liberdade, tratando-se como objeto fixado por papéis ou determinismos."
      ],
      correctIndex: 3,
      explanation: "Diferente da mentira simples dirigida a terceiros (opção 0), a má-fé sartreana é um autoengano ontológico: o sujeito mascara sua liberdade e responsabilidade refugiando-se em papéis fixos ou desculpas deterministas ('não tive escolha')."
    },
    {
      id: "hum-teoria-gestalt-fenom-23",
      difficulty: "dificil",
      question: "No ciclo de contato clássico da Gestalt-Terapia (pré-contato, contato, contato final e pós-contato), qual processo define especificamente o pós-contato?",
      options: [
        "A emergência inicial de uma excitação corporal difusa no fundo antes que uma figura nítida se delimite.",
        "A exploração ativa do ambiente e a escolha de recursos para enfrentar ou satisfazer a necessidade emergente.",
        "A assimilação silenciosa da experiência vivida e o recolhimento da figura ao fundo, gerando crescimento.",
        "A entrega plena e espontânea na fronteira de contato com relaxamento temporário da vigilância egoica."
      ],
      correctIndex: 2,
      explanation: "Em Perls, Hefferline e Goodman (1951), o pós-contato (retração) é o momento de digerir e integrar o vivido para enriquecer o fundo; a opção 0 descreve o pré-contato, a 1 o contato (orientação/manipulação) e a 3 o contato final."
    },
    {
      id: "hum-teoria-gestalt-fenom-24",
      difficulty: "dificil",
      question: "Na clínica gestáltica contemporânea (Yontef, 1993), por que se privilegiam 'experimentos' cocriados em vez de 'técnicas' padronizadas pré-definidas?",
      options: [
        "Porque a Gestalt-Terapia descarta a conversa fenomenológica e exige encenações corporais em todas as sessões.",
        "Porque o experimento brota do encontro atual sem meta fixa, ampliando awareness sobre o que emerge.",
        "Porque experimentos servem para confrontar racionalmente o cliente até que ele abandone suas defesas rígidas.",
        "Porque técnicas estruturadas funcionam apenas em atendimentos grupais, sendo ineficazes na clínica individual."
      ],
      correctIndex: 1,
      explanation: "A Gestalt relacional (Yontef, 1993) critica o tecnicismo teatral dos anos 1960: um experimento autêntico é cocriado com suporte de campo e sem agenda de 'consertar', abrindo espaço experiencial para nova awareness."
    },
    {
      id: "hum-teoria-gestalt-fenom-25",
      difficulty: "dificil",
      question: "Um cliente fala calmamente sobre uma demissão enquanto fecha os punhos com força e balança a perna. Qual conduta ilustra a 'amplificação corporal' gestáltica?",
      options: [
        "Convidá-lo a exagerar intencionalmente o gesto dos punhos e observar que sensações, emoções ou falas emergem.",
        "Interpretar prontamente que os punhos fechados revelam um complexo paterno recalcado desde a infância.",
        "Orientá-lo a descruzar as mãos e realizar respiração diafragmática imediata para extinguir a tensão motora.",
        "Confrontá-lo diretamente apontando que sua fala calma contradiz sua linguagem corporal e configura negação."
      ],
      correctIndex: 0,
      explanation: "A amplificação corporal é um experimento fenomenológico: intensificar um gesto quase imperceptível torna-o figura nítida de awareness, revelando emoções retrofletidas sem impor interpretações externas (opção 1) nem suprimir o sinal (opção 2)."
    },
    {
      id: "hum-teoria-gestalt-fenom-26",
      difficulty: "dificil",
      question: "Na perspectiva ético-clínica da Gestalt-Terapia contemporânea (Polster & Polster, 1973; Roubal et al., 2013), como os mecanismos de fronteira são avaliados?",
      options: [
        "Como resistências intrinsecamente patológicas que precisam ser erradicadas para alcançar saúde plena.",
        "Como etapas normativas fixas do desenvolvimento infantil que desaparecem naturalmente na maturidade.",
        "Como erros de processamento perceptivo restritos a transtornos graves da personalidade e quadros psicóticos.",
        "Como funções relacionais potencialmente saudáveis e protetoras que adoecem quando rígidas e sem awareness."
      ],
      correctIndex: 3,
      explanation: "Na Gestalt contemporânea, introjeção, confluência, retroflexão e deflexão não são 'defeitos' absolutos: certa confluência enriquece o amor e certa retroflexão modula impulsos. O sofrimento surge da cronicidade rígida e perda de escolha."
    },
    {
      id: "hum-teoria-gestalt-fenom-27",
      difficulty: "dificil",
      question: "Nos Seminários de Zollikon (Heidegger, 2001; Boss, 1963), qual crítica fundamental Medard Boss e Martin Heidegger dirigiram à metapsicologia naturalista?",
      options: [
        "A de que a medicina biológica deveria abandonar o método experimental também no tratamento de doenças orgânicas.",
        "A de que reduzir o existir a um aparelho causal de forças ocultas encobre o Dasein como abertura livre de sentido.",
        "A de que a escuta analítica da história de vida e dos sonhos carece de relevância na psicoterapia existencial.",
        "A de que a clínica psiquiátrica deveria substituir a relação terapêutica por especulação filosófica abstrata."
      ],
      correctIndex: 1,
      explanation: "Nos Seminários de Zollikon (1959–1969), Heidegger e Boss não negaram a medicina física nem os sonhos, mas criticaram transpor o causalismo mecanicista das ciências naturais para a existência humana, reificando-a em 'aparelhos'."
    },
    {
      id: "hum-teoria-gestalt-fenom-28",
      difficulty: "dificil",
      question: "Qual diferença teórico-histórica distingue a Daseinsanalyse de Ludwig Binswanger (1963) da vertente consolidada por Medard Boss (1963)?",
      options: [
        "Binswanger adotou a metapsicologia pulsional freudiana intacta, enquanto Boss migrou para o behaviorismo radical.",
        "Binswanger limitou-se à clínica fenomenológica com crianças, enquanto Boss dedicou-se apenas à terapia de grupos.",
        "Binswanger leu Heidegger em chave antropológica propondo o amor como ser-além-do-mundo; Boss seguiu sua ontologia.",
        "Binswanger rejeitou os conceitos de ser-no-mundo e temporalidade, enquanto Boss rejeitou a noção de cuidado."
      ],
      correctIndex: 2,
      explanation: "Binswanger (1963) quis complementar o Cuidado (Sorge) heideggeriano com a dualidade do amor ('ser-além-do-mundo'), leitura vista por Heidegger como antropológica. Boss (1963), em diálogo direto com Heidegger, manteve estrita fidelidade ontológica."
    },
    {
      id: "hum-teoria-gestalt-fenom-29",
      difficulty: "dificil",
      question: "Na compreensão daseinsanalítica da temporalidade existencial (Heidegger, 1927; Boss, 1963), como passado, presente e futuro se articulam no existir humano?",
      options: [
        "De modo extático e cooriginário: ter-sido, presente e porvir interpenetram-se, podendo o adoecer fechar esse fluxo.",
        "Como sucessão linear e causal de instantes cronológicos independentes em que o passado empurra mecanicamente o agora.",
        "Com primazia absoluta do passado traumático infantil, restando ao futuro apenas o papel de repetição transferencial.",
        "Como percepções subjetivas secundárias que dependem exclusivamente da integridade cronológica do relógio biológico."
      ],
      correctIndex: 0,
      explanation: "Para Heidegger e Boss, a temporalidade existencial é extática e unitária, distinta do tempo cronológico do relógio (opção 1). Na depressão grave, o horizonte do porvir se estreita e o ter-sido cristaliza-se como culpa imutável."
    },
    {
      id: "hum-teoria-gestalt-fenom-30",
      difficulty: "dificil",
      question: "Na Daseinsanalyse, como a distinção heideggeriana entre solicitude substitutiva e solicitude antepositiva-libertadora orienta a ética do psicoterapeuta?",
      options: [
        "Justificando que o clínico decida em lugar do paciente durante crises para poupá-lo da angústia da escolha.",
        "Indicando que o terapeuta deve adotar silêncio impessoal absoluto para não interferir na facticidade do outro.",
        "Prescrevendo o rompimento com a dimensão do ser-com (Mitsein), pois a propriedade exige isolamento afetivo.",
        "Orientando o clínico a devolver ao paciente o seu próprio cuidado e poder-ser livre, sem tutelá-lo."
      ],
      correctIndex: 3,
      explanation: "Em 'Ser e Tempo' (1927), a solicitude substitutiva 'salta no lugar' do outro e gera dependência (opção 0); já a solicitude antepositiva-libertadora 'salta adiante' para devolver ao paciente a apropriação lúcida de sua liberdade."
    }
  ];

  // =========================================================================
  // 3. ESCOLAS PÓS-JUNGUIANAS: CLÁSSICA, DESENVOLVIMENTISTA & ARQUETÍPICA (30 perguntas)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["jung-teoria-posjung"] = [
    {
      id: "jung-teoria-posjung-01",
      difficulty: "facil",
      question: "Qual analista sistematizou as três grandes escolas pós-junguianas — Clássica, Desenvolvimentista e Arquetípica — na obra clássica de 1985?",
      options: [
        "Andrew Samuels, em 'Jung and the Post-Jungians' (1985), ao mapear ênfases do campo analítico.",
        "Michael Fordham, em 'The Self and Autism' (1976), ao fundar a sociedade analítica londrina.",
        "James Hillman, em 'Re-Visioning Psychology' (1975), ao propor a psicologia poética da alma.",
        "Edward Edinger, em 'Ego and Archetype' (1972), ao formular a dinâmica clínica do eixo Ego-Self."
      ],
      correctIndex: 0,
      explanation: "Andrew Samuels (1985) cunhou e sistematizou a taxonomia das três escolas pós-junguianas. Fordham, Hillman e Edinger são figuras centrais do pós-junguianismo, mas não os autores dessa classificação comparativa."
    },
    {
      id: "jung-teoria-posjung-02",
      difficulty: "facil",
      question: "Na classificação histórica proposta por Andrew Samuels (1985), quais são as três escolas que estruturam o movimento pós-junguiano?",
      options: [
        "Escola Estrutural, Escola Estratégica e Escola Narrativa, organizadas segundo o modelo de comunicação.",
        "Escola Pulsional, Escola das Relações Objetais e Escola do Ego, herdadas das controvérsias de Londres.",
        "Escola Metodológica, Escola Radical e Escola Mediacional, definidas pelo estatuto dos eventos privados.",
        "Escola Clássica, Escola Desenvolvimentista e Escola Arquetípica, segundo prioridades clínicas."
      ],
      correctIndex: 3,
      explanation: "Samuels ('Jung and the Post-Jungians', 1985) distinguiu as escolas Clássica (Zurique/von Franz), Desenvolvimentista (Londres/Fordham) e Arquetípica (Hillman). As demais remetem a Sistêmica, Psicanálise e Behaviorismo."
    },
    {
      id: "jung-teoria-posjung-03",
      difficulty: "facil",
      question: "Qual analista é reconhecida como a principal expoente da Escola Clássica de Zurique, célebre pelos estudos sobre contos de fadas, alquimia e função inferior?",
      options: [
        "Aniela Jaffé, conhecida principalmente por inaugurar a teoria do Self primário na infância em Londres.",
        "Marie-Louise von Franz, colaboradora direta de Jung durante quase três décadas na pesquisa simbólica.",
        "Polly Young-Eisendrath, principal criadora da psicologia arquetípica politeísta voltada à alma do mundo.",
        "Dora Kalff, sistematizadora da escola desenvolvimentista britânica centrada na contratransferência sintônica."
      ],
      correctIndex: 1,
      explanation: "Marie-Louise von Franz ('A Interpretação dos Contos de Fadas', 1970; 'Alquimia', 1980) é o maior nome da Escola Clássica. Os distratores cruzam corretamente autoras junguianas reais (Jaffé, Young-Eisendrath, Kalff) com contribuições trocadas."
    },
    {
      id: "jung-teoria-posjung-04",
      difficulty: "facil",
      question: "Na clínica da Escola Clássica pós-junguiana (Jung; von Franz), qual é o propósito metodológico da amplificação simbólica diante de um sonho?",
      options: [
        "Seguir cadeias livres de palavras que se afastam da imagem onírica até revelar um desejo infantil censurado.",
        "Traduzir cada figura do sonho por meio de um dicionário universal de códigos fixos já conhecidos pela razão.",
        "Enriquecer a imagem com associações pessoais e paralelos míticos ou folclóricos para ampliar seus sentidos.",
        "Interpretar todas as personagens do sonho exclusivamente como projeções transferenciais dirigidas ao analista."
      ],
      correctIndex: 2,
      explanation: "A amplificação circunda a imagem unindo primeiro associações pessoais e depois paralelos culturais/mitológicos. Difere da associação livre freudiana (opção 0), do dicionário mecânico (1) e do foco transferencial estrito (3)."
    },
    {
      id: "jung-teoria-posjung-05",
      difficulty: "facil",
      question: "Na leitura psicológica da alquimia pela Escola Clássica (Jung, 1944; von Franz, 1980), o que simboliza clinicamente a etapa da 'nigredo'?",
      options: [
        "A fase de purificação lunar e clareza reflexiva que sucede o alívio das tensões emocionais iniciais.",
        "A encarnação solar plena dos opostos integrados na vida cotidiana após o encerramento da análise.",
        "A identificação rígida com a Persona social que protege o Ego contra qualquer contato com o inconsciente.",
        "Um período de escurecimento, crise e encontro com a Sombra que prepara transformações profundas."
      ],
      correctIndex: 3,
      explanation: "Na opus alquímica (Jung, 1944; von Franz, 1980), a nigredo ('enegrecimento') simboliza decomposição de formas antigas, luto e confronto com a Sombra — terreno fértil para renovação. As opções 0 e 1 descrevem albedo e rubedo."
    },
    {
      id: "jung-teoria-posjung-06",
      difficulty: "facil",
      question: "Quem fundou a Escola Desenvolvimentista (ou Escola de Londres) da Psicologia Analítica e foi o primeiro editor do 'Journal of Analytical Psychology'?",
      options: [
        "Michael Fordham, psiquiatra infantil britânico que formulou o Self primário e os ciclos de deintegração.",
        "James Hillman, analista norte-americano que descentralizou o Self em favor da imaginação poética da alma.",
        "Erich Neumann, analista clássico que mapeou as origens mitológicas da consciência e o eixo Ego-Self.",
        "Murray Stein, autor contemporâneo dedicado especialmente à travessia liminar na crise da meia-idade."
      ],
      correctIndex: 0,
      explanation: "Michael Fordham (1957, 1969, 1976) fundou a Escola Desenvolvimentista de Londres e o 'Journal of Analytical Psychology', revolucionando a análise infantil e a técnica transferencial no campo junguiano."
    },
    {
      id: "jung-teoria-posjung-07",
      difficulty: "facil",
      question: "Qual prioridade clínica e teórica distingue centralmente a Escola Desenvolvimentista (Londres) frente às demais escolas pós-junguianas?",
      options: [
        "A recusa da clínica infantil por considerar que a individuação só se inicia a partir da meia-idade.",
        "O foco exclusivo em mitologia comparada e textos alquímicos sem examinar o vínculo transferencial atual.",
        "A ênfase no desenvolvimento infantil precoce e na análise da transferência e contratransferência.",
        "O abandono do conceito de Self em favor de uma rede politeísta de imagens poéticas sem hierarquia."
      ],
      correctIndex: 2,
      explanation: "Fordham e a Escola de Londres preencheram a lacuna de Jung sobre a infância, colocando o vínculo primário e a análise fina da transferência/contratransferência no centro. As opções 0/1 remetem à Clássica e a 3 à Arquetípica."
    },
    {
      id: "jung-teoria-posjung-08",
      difficulty: "facil",
      question: "Qual autor fundou a Escola Arquetípica pós-junguiana a partir de obras marcantes como 'Re-Visioning Psychology' (1975)?",
      options: [
        "Jolande Jacobi, responsável pela sistematização didática de complexo, arquétipo e símbolo em Zurique.",
        "James Hillman, criador da psicologia imaginal focada na autonomia poética das imagens e na alma.",
        "Andrew Samuels, teórico britânico dedicado à classificação das escolas e à psicologia política pluralista.",
        "Wolfgang Giegerich, analista pós-junguiano voltado à lógica dialética negativa da vida lógica da alma."
      ],
      correctIndex: 1,
      explanation: "James Hillman fundou a Psicologia Arquetípica nos anos 1970 ('Re-Visioning Psychology', 1975), deslocando o eixo do Ego heroico e do desenvolvimento linear para o 'fazer alma' (soul-making) e a pluralidade das imagens."
    },
    {
      id: "jung-teoria-posjung-09",
      difficulty: "facil",
      question: "Na Psicologia Arquetípica de James Hillman (1975), qual postura clínica expressa a máxima 'ater-se à imagem' (stick to the image)?",
      options: [
        "Traduzir rapidamente uma figura onírica em conceitos clínicos abstratos para acelerar o insight racional.",
        "Substituir imagens sombrias ou perturbadoras por visualizações luminosas voltadas ao equilíbrio do Ego.",
        "Associar livremente até afastar-se da cena original e localizar o evento traumático infantil que a causou.",
        "Permanecer fiel aos detalhes e à atmosfera poética da própria imagem sem reduzi-la a conceitos."
      ],
      correctIndex: 3,
      explanation: "Hillman criticava interpretações apressadas que 'matam' a imagem dizendo o que ela 'significa' abstratamente. Ater-se à imagem é investigar sua textura exata, ações e atmosfera imaginal sem literalizá-la."
    },
    {
      id: "jung-teoria-posjung-10",
      difficulty: "facil",
      question: "Inspirado no poeta romântico John Keats, qual propósito central define o horizonte da Psicologia Arquetípica de James Hillman?",
      options: [
        "Fortalecer a adaptação egoica e a Persona social para otimizar o desempenho na primeira metade da vida.",
        "Reconstruir a história de apego infantil mediante a interpretação contínua das defesas do Self em sessão.",
        "Cultivar o 'fazer alma' (soul-making), aprofundando a experiência humana em imagem e imaginação.",
        "Alcançar a síntese monoteísta definitiva de todos os opostos psíquicos sob a primazia unificadora do Self."
      ],
      correctIndex: 2,
      explanation: "Hillman tomou de Keats a metáfora do mundo como 'vale de fazer alma' (soul-making): aprofundar eventos em experiências imaginais de alma, contrastando tanto com o foco egoico adaptativo quanto com o monoteísmo do Self."
    },
    {
      id: "jung-teoria-posjung-11",
      difficulty: "medio",
      question: "Em 'Jung and the Post-Jungians' (1985), quais três eixos teóricos Andrew Samuels utilizou para comparar e ordenar as três escolas pós-junguianas?",
      options: [
        "O peso atribuído ao conceito de arquétipo, ao conceito de Self e ao desenvolvimento da personalidade.",
        "A frequência semanal das sessões, o uso de divã analítico e a adesão ao método da imaginação ativa.",
        "O papel da sincronicidade física, da tipologia psicológica de 1921 e da terapia expressiva com Sandplay.",
        "A distinção entre inconsciente pessoal, inconsciente coletivo e função transcendente na segunda metade."
      ],
      correctIndex: 0,
      explanation: "Samuels (1985) ranqueou as escolas segundo três eixos teóricos — Arquétipo, Self e Desenvolvimento da Personalidade — e três clínicos (análise da transferência, vivências simbólicas do Self e exame altamente diferenciado das imagens)."
    },
    {
      id: "jung-teoria-posjung-12",
      difficulty: "medio",
      question: "Segundo Marie-Louise von Franz ('A Interpretação dos Contos de Fadas', 1970), por que os contos populares são tão valiosos à Psicologia Analítica?",
      options: [
        "Porque preservam relatos biográficos literais sobre conflitos familiares reais da Europa medieval.",
        "Porque expressam de modo puro a anatomia básica da psique coletiva com menos verniz cultural.",
        "Porque substituem o levantamento das associações pessoais do analisando no trabalho clínico com sonhos.",
        "Porque foram criados intencionalmente por terapeutas antigos para ilustrar o desenvolvimento do bebê."
      ],
      correctIndex: 1,
      explanation: "Von Franz (1970) demonstrou que, comparados aos grandes mitos elaborados por tradições eruditas, os contos de fadas revelam estruturas arquetípicas elementares de modo mais direto e transparente, jamais dispensando a história pessoal."
    },
    {
      id: "jung-teoria-posjung-13",
      difficulty: "medio",
      question: "Qual afirmação descreve com precisão os legados respectivos de Jolande Jacobi e Aniela Jaffé na consolidação da Escola Clássica pós-junguiana?",
      options: [
        "Jacobi formulou o modelo desenvolvimentista de Londres e Jaffé criou a técnica da caixa de areia (Sandplay).",
        "Ambas divergiram da Escola de Zurique ao propor a abolição do conceito de Self em favor do politeísmo.",
        "Jacobi dedicou-se à análise da transferência kleiniana e Jaffé à crítica psicométrica do teste MBTI.",
        "Jacobi sistematizou complexos e símbolos; Jaffé estudou arte simbólica e editou memórias de Jung."
      ],
      correctIndex: 3,
      explanation: "Jolande Jacobi ('Complex, Archetype, Symbol', 1959) foi grande sistematizadora da teoria clássica, e Aniela Jaffé editou 'Memórias, Sonhos, Reflexões' (1961) e investigou o simbolismo nas artes visuais. Sandplay foi criado por Dora Kalff."
    },
    {
      id: "jung-teoria-posjung-14",
      difficulty: "medio",
      question: "Na metáfora alquímica da individuação estudada por Jung (1944, 1955) e von Franz (1980), o que representam respectivamente 'albedo' e 'rubedo'?",
      options: [
        "Albedo indica o colapso depressivo inicial do Ego; rubedo indica a negação racional das emoções sombrias.",
        "Albedo corresponde à adaptação juvenil da Persona; rubedo corresponde ao retraimento contemplativo na velhice.",
        "Albedo expressa clareza reflexiva após o caos; rubedo expressa integração vital encarnada na vida.",
        "Ambas nomeiam formas de defesa do Self acionadas precocemente diante de falhas ambientais na infância."
      ],
      correctIndex: 2,
      explanation: "Após a nigredo (escurecimento), a albedo ('embranquecimento') traz lucidez lunar e discernimento, enquanto a rubedo ('avermelhamento') simboliza sangue, vitalidade e encarnação concreta da consciência no cotidiano."
    },
    {
      id: "jung-teoria-posjung-15",
      difficulty: "medio",
      question: "Na teoria desenvolvimentista de Michael Fordham (1976; Urban, 2005), como é concebida a condição psíquica original do recém-nascido?",
      options: [
        "Como um organismo caótico e totalmente fragmentado que só adquire unidade psíquica após os dois anos.",
        "Como um Self primário integrado e potencial que, em relação ao ambiente, origina gradualmente o Ego.",
        "Como uma consciência egoica já estruturada que apenas aguarda a aquisição da fala para se expressar.",
        "Como uma matriz puramente imaginal politeísta independente do vínculo real com os cuidadores primários."
      ],
      correctIndex: 1,
      explanation: "Fordham (1976; Urban, 2005) propôs o Self primário como totalidade psicossomática original do bebê, superando tanto a ideia de caos sem unidade quanto a crença de que o Self só emerge na segunda metade da vida."
    },
    {
      id: "jung-teoria-posjung-16",
      difficulty: "medio",
      question: "Como operam os ciclos rítmicos de 'deintegração' e 'reintegração' formulados por Michael Fordham na Escola Desenvolvimentista?",
      options: [
        "O Self abre-se ao ambiente e cuidadores (deintegração) e assimila essas vivências (reintegração), crescendo.",
        "A deintegração designa uma fragmentação psicótica grave e a reintegração corresponde à contenção hospitalar.",
        "A deintegração consiste no recalque de memórias traumáticas e a reintegração no retorno simbólico em sonhos.",
        "Ambos descrevem a alternância entre atitude extrovertida na juventude e introvertida na segunda metade da vida."
      ],
      correctIndex: 0,
      explanation: "Fordham diferenciou cuidadosamente 'desintegração' (colapso patológico, opção 1) de 'deintegração' (abertura saudável do Self primário ao seio, olhar e mundo), seguida de reintegração assimiladora que constrói o Ego."
    },
    {
      id: "jung-teoria-posjung-17",
      difficulty: "medio",
      question: "A Escola Desenvolvimentista de Londres, liderada por Michael Fordham, construiu um diálogo teórico-clínico especialmente profundo com:",
      options: [
        "A fenomenologia transcendental de Husserl e a ontologia daseinsanalítica de Martin Heidegger e Medard Boss.",
        "A terapia cognitiva de Aaron Beck e a teoria dos esquemas iniciais desadaptativos de Jeffrey Young.",
        "O retorno estruturalista a Freud empreendido por Jacques Lacan a partir da linguística de Saussure.",
        "A psicanálise britânica das relações objetais, sobretudo Melanie Klein, Donald Winnicott e Wilfred Bion."
      ],
      correctIndex: 3,
      explanation: "Inserida no ambiente londrino, a escola de Fordham (SAP) articulou a Psicologia Analítica com Klein (posições, identificação projetiva), Winnicott (ambiente suficientemente bom) e Bion (continente-contido), enriquecendo a clínica infantil."
    },
    {
      id: "jung-teoria-posjung-18",
      difficulty: "medio",
      question: "Na Psicologia Arquetípica de James Hillman (1975), o que significa propor uma psicologia 'politeísta' em contraste com o 'monoteísmo' psíquico?",
      options: [
        "Recomendar que o paciente pratique rituais devocionais politeístas antigos como tarefa complementar à análise.",
        "Afirmar que toda subjetividade saudável apresenta dissociação clínica estrutural entre identidades autônomas.",
        "Reconhecer múltiplos centros arquetípicos da alma, criticando a hegemonia de um Ego unificador.",
        "Rejeitar a existência de padrões mitológicos recorrentes para focar apenas nas contingências do cotidiano."
      ],
      correctIndex: 2,
      explanation: "Para Hillman ('Re-Visioning Psychology', 1975), o 'monoteísmo' subordina toda a vida psíquica a um único ideal heroico de unidade egoica; o politeísmo psicológico acolhe a pluralidade de modos imaginais e humores da alma."
    },
    {
      id: "jung-teoria-posjung-19",
      difficulty: "medio",
      question: "Entre os quatro pilares de 'Re-Visioning Psychology' (1975), qual é o significado próprio do conceito de 'patologizar' (pathologizing) em James Hillman?",
      options: [
        "A prática biomédica de converter qualquer tristeza existencial legítima em diagnóstico nosológico rígido.",
        "A capacidade autônoma da psique de gerar sintomas e feridas que aprofundam a alma e resistem ao ego raso.",
        "A recusa incondicional de cuidados médicos ou intervenções protetivas diante de quadros psiquiátricos agudos.",
        "O mecanismo pelo qual o Self primário aciona barreiras impermeáveis contra traumas relacionais precoces."
      ],
      correctIndex: 1,
      explanation: "Em Hillman (1975), 'patologizar' não é diagnosticar excessivamente (opção 0) nem negar medicina (2), mas escutar como sintomas, dores e desvios funcionam como movimentos significativos da alma. A opção 3 descreve defesas do Self em Fordham."
    },
    {
      id: "jung-teoria-posjung-20",
      difficulty: "medio",
      question: "Por que James Hillman critica a narrativa cultural dominante do 'crescimento pessoal' linear e do mito exclusivo do Herói egoico na psicoterapia?",
      options: [
        "Porque o ideal de ascensão contínua desvaloriza a descida, a melancolia e a finitude onde a alma se aprofunda.",
        "Porque considera impossível que a experiência terapêutica produza qualquer mudança na percepção do sujeito.",
        "Porque defende que o objetivo primordial da análise é o reforçamento da Persona produtiva no trabalho.",
        "Porque sustenta que os mitos heroicos são invenções modernas desprovidas de raiz arquetípica coletiva."
      ],
      correctIndex: 0,
      explanation: "Hillman contrapõe o 'espírito' (picos, superação ascendente, unidade heroica) à 'alma' (vales, profundidade, luto e ambiguidade), questionando uma cultura terapêutica obcecada por otimização constante do Ego."
    },
    {
      id: "jung-teoria-posjung-21",
      difficulty: "dificil",
      question: "Segundo a análise clínica comparativa de Andrew Samuels (1985), qual diferença de prioridade separa a Escola Clássica da Escola Desenvolvimentista?",
      options: [
        "A Escola Clássica rejeita qualquer vínculo afetivo no setting; a Desenvolvimentista dispensa o trabalho onírico.",
        "A Escola Clássica centra-se apenas na transferência infantil; a Desenvolvimentista foca na amplificação mítica.",
        "Ambas abandonaram a análise da contratransferência por considerá-la interferência neurótica indesejável.",
        "A Clássica prioriza vivências simbólicas do Self e amplificação; a Desenvolvimentista centra-se na transferência."
      ],
      correctIndex: 3,
      explanation: "Samuels (1985) mostrou que a diferença não é exclusão absoluta, mas hierarquia clínica: a Escola de Londres prioriza a análise minuciosa da transferência/contratransferência no setting, enquanto a Clássica enfatiza o diálogo simbólico com o Self."
    },
    {
      id: "jung-teoria-posjung-22",
      difficulty: "dificil",
      question: "Na Escola Clássica de Zurique, a ênfase na individuação durante a segunda metade da vida preserva qual formulação original de Carl Gustav Jung (1931)?",
      options: [
        "A tese de que crianças pequenas não apresentam sonhos simbólicos nem complexos no inconsciente pessoal.",
        "A visão de que a primeira metade consolida Ego e adaptação; a segunda volta-se ao sentido e ao Self.",
        "A restrição técnica segundo a qual a psicoterapia analítica só se mostra eficaz em adultos acima de 40 anos.",
        "A concepção de que o Self só se constitui psiquicamente após o encerramento das atividades profissionais."
      ],
      correctIndex: 1,
      explanation: "Em 'As Etapas da Vida Humana' (1931), Jung distinguiu a tarefa expansiva da primeira metade (Ego, Persona, profissão) da virada interior da segunda metade rumo à totalidade — visão que Fordham depois ampliou para incluir a infância."
    },
    {
      id: "jung-teoria-posjung-23",
      difficulty: "dificil",
      question: "Na simbologia alquímica interpretada por Jung ('Mysterium Coniunctionis', 1955–1956) e von Franz, o que expressa propriamente a 'coniunctio'?",
      options: [
        "A vitória definitiva da consciência racional sobre os afetos arcaicos mediante supressão da função inferior.",
        "A fusão regressiva e indiferenciada em que o Ego perde seus limites e dissolve-se no inconsciente coletivo.",
        "A síntese criativa de polaridades psíquicas diferenciadas, gerando novo patamar de consciência e totalidade.",
        "A adaptação harmoniosa da Persona às normas coletivas para eliminar conflitos entre indivíduo e sociedade."
      ],
      correctIndex: 2,
      explanation: "A coniunctio (casamento dos opostos, como Sol e Lua ou Rei e Rainha) representa a união simbólica sustentada pela função transcendente sem anular a diferença — oposta tanto à vitória unilateral (0) quanto à fusão indiferenciada (1)."
    },
    {
      id: "jung-teoria-posjung-24",
      difficulty: "dificil",
      question: "Em 'The Self and Autism' (1976), Michael Fordham introduziu o conceito de 'defesas do Self'. Em qual contexto clínico esse mecanismo se manifesta?",
      options: [
        "Frente a traumas precoces ou falhas graves, erguendo barreiras rígidas contra o 'não-eu'.",
        "Durante o aprendizado escolar típico, quando a criança precisa consolidar sua função dominante racional.",
        "Na crise da meia-idade, quando o adulto abandona a Persona antiga em busca de renovação existencial.",
        "No momento saudável de deintegração em que o bebê explora o ambiente e assimila o cuidado materno."
      ],
      correctIndex: 0,
      explanation: "Fordham (1976) descreveu as defesas do Self em quadros de autismo infantil, traumas severos e impasses analíticos profundos: quando o ambiente é vivido como ameaça extrema, o sistema repele ferozmente o 'não-eu' para sobreviver."
    },
    {
      id: "jung-teoria-posjung-25",
      difficulty: "dificil",
      question: "No artigo seminal 'Technique and Counter-Transference' (1969), como Michael Fordham diferencia contratransferência sintônica de contratransferência ilusória?",
      options: [
        "A sintônica decorre de conflitos neuróticos do analista; a ilusória expressa empatia precisa com o paciente.",
        "A sintônica é considerada um erro técnico evitável; a ilusória serve como guia criativo na amplificação mítica.",
        "A sintônica restringe-se à clínica infantil com brinquedos; a ilusória ocorre apenas na análise de adultos.",
        "A sintônica ressoa conteúdos inconscientes do paciente; a ilusória nasce de complexos não elaborados do analista."
      ],
      correctIndex: 3,
      explanation: "Fordham (1969) legitimou a contratransferência sintônica (ressonância deintegrativa/empática com o mundo interno do paciente) como valioso instrumento clínico, distinguindo-a das projeções pessoais do analista (ilusória)."
    },
    {
      id: "jung-teoria-posjung-26",
      difficulty: "dificil",
      question: "Qual divergência conceitual marcante separa a Psicologia Arquetípica de James Hillman (1975) das escolas Clássica e Desenvolvimentista quanto ao 'Self'?",
      options: [
        "Hillman eleva o Self a meta teleológica suprema e obrigatória que governa linearmente toda a análise.",
        "Hillman substitui o Self clássico pelo modelo de Self primário e deintegração proposto por Michael Fordham.",
        "Hillman descentraliza a supremacia unificadora do Self, privilegiando a alma plural e uma rede de imagens.",
        "Hillman reduz o Self a um esquema neurocognitivo inato emergente nos primeiros meses de vínculo de apego."
      ],
      correctIndex: 2,
      explanation: "Como destacou Samuels (1985), enquanto Clássicos e Desenvolvimentistas preservam o Self como eixo central, Hillman relativiza sua hegemonia unificadora, colocando 'anima' (alma) e a multiplicidade de imagens arquetípicas no centro."
    },
    {
      id: "jung-teoria-posjung-27",
      difficulty: "dificil",
      question: "Em James Hillman (1975), como opera o movimento chamado 'psicologizar' ou 'ver através' (seeing through / desliteralização)?",
      options: [
        "Impedindo o analisando de relatar eventos concretos da semana para manter a sessão em nível estritamente onírico.",
        "Percebendo as fantasias e metáforas arquetípicas sob fatos, diagnósticos e sintomas, escapando do literalismo.",
        "Explicando mitos antigos e imagens religiosas a partir de causas puramente econômicas ou condicionamentos.",
        "Transformando cada figura do sonho em um plano comportamental objetivo a ser executado fora do consultório."
      ],
      correctIndex: 1,
      explanation: "Ver através (psicologizar) é um dos quatro movimentos de 'Re-Visioning Psychology' (1975): desfazer a literalidade positivista que toma sintomas ou ideias como fatos brutos, revelando a fantasia imaginal que atua por trás deles."
    },
    {
      id: "jung-teoria-posjung-28",
      difficulty: "dificil",
      question: "À luz da distinção hillmaniana entre 'picos' (espírito) e 'vales' (alma), qual postura clínica caracteriza a Escola Arquetípica diante de uma melancolia?",
      options: [
        "Acompanhar a descida com imaginação, escutando imagens e densidade do vale em vez de combatê-lo às pressas.",
        "Pressionar o paciente a adotar metas heroicas imediatas para recuperar rapidamente a produtividade egoica.",
        "Interromper o trabalho com imagens sombrias até que surjam mandalas simétricas de reorganização do Self.",
        "Interpretar a depressão exclusivamente como defesa do Self infantil reativada pela ausência de continência."
      ],
      correctIndex: 0,
      explanation: "Hillman distingue o espírito ascensional (picos) da alma profunda (vales, associados a Hades/Perséfone): a melancolia traz peso, limite e densidade imaginal que merecem escuta cuidadosa, sem romantizar riscos clínicos graves."
    },
    {
      id: "jung-teoria-posjung-29",
      difficulty: "dificil",
      question: "Na obra de James Hillman ('Re-Visioning Psychology', 1975), qual função psicológica cumpre a 'personificação' (personifying)?",
      options: [
        "Constitui um resquício animista infantil que o pensamento adulto racional precisa superar na individuação.",
        "Designa a construção deliberada da Persona profissional para atender às expectativas éticas da coletividade.",
        "Dá rosto, voz e autonomia imaginal a afetos e figuras internas, permitindo dialogar sem coisificá-las.",
        "Consiste na projeção defensiva da Sombra sobre pessoas reais do convívio familiar para evitar responsabilidade."
      ],
      correctIndex: 2,
      explanation: "Hillman reabilitou a personificação como modo espontâneo e fértil de 'fazer alma': tratar uma angústia ou imagem onírica como presença autônoma com voz própria evita reduzi-la a conceitos frios e abre diálogo imaginal."
    },
    {
      id: "jung-teoria-posjung-30",
      difficulty: "dificil",
      question: "Em revisões posteriores à sua classificação de 1985, qual avaliação crítica o próprio Andrew Samuels apresentou sobre as três escolas pós-junguianas?",
      options: [
        "Concluiu que as fronteiras entre as três escolas deveriam ser endurecidas para preservar pureza doutrinária.",
        "Constatou que apenas a Escola Desenvolvimentista manteve relevância clínica frente às pesquisas contemporâneas.",
        "Apontou que o campo pós-junguiano abandonou o estudo dos sonhos em favor de protocolos cognitivos breves.",
        "Destacou fronteiras mais híbridas, com vertentes integrativas voltadas também a temas sociais."
      ],
      correctIndex: 3,
      explanation: "Posteriormente a 'Jung and the Post-Jungians' (1985), Samuels observou que muitos analistas integram aportes clássicos, desenvolvimentistas e arquetípicos, além de abrir a Psicologia Analítica a questões políticas, culturais e coletivas."
    }
  ];
})();
