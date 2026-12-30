(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. PSICOLOGIA INSTITUCIONAL & ANALISE INSTITUCIONAL (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("pot-teoria-institucional", [
    {
      "id": "pot-teoria-institucional-e01",
      "difficulty": "facil",
      "question": "Na formulação de José Bleger sobre a Psicologia Institucional, o primeiro passo técnico antes de aceitar qualquer intervenção em um estabelecimento consiste em:",
      "options": [
        "Garantir à diretoria sigilo absoluto sobre os problemas ocultando-os dos demais trabalhadores.",
        "Substituir temporariamente a chefia imediata para reorganizar os fluxos administrativos internos.",
        "Diagnosticar o grau de cooperação, a motivação real do pedido e a viabilidade do enquadre.",
        "Aplicar baterias psicométricas em todos os funcionários para traçar o perfil psicológico geral."
      ],
      "correctIndex": 2,
      "explanation": "Em 'Psicohigiene e Psicologia Institucional', José Bleger enfatiza que o psicólogo precisa avaliar inicialmente o grau de aceitação, as expectativas subjacentes ao pedido e as condições mínimas de independência técnica. Sem enquadre claro e viabilidade diagnóstica, a intervenção tende a ser capturada pelas resistências da instituição."
    },
    {
      "id": "pot-teoria-institucional-e02",
      "difficulty": "facil",
      "question": "Na Socioanálise de René Lourau e Georges Lapassade, o campo de intervenção refere-se ao estabelecimento concreto onde o socioanalista atua, enquanto o 'campo de análise' abrange:",
      "options": [
        "O conjunto amplo de instituições sociais, políticas e econômicas que atravessam aquele local.",
        "Os testes projetivos utilizados para classificar traços de personalidade da equipe técnica.",
        "Apenas o organograma interno e o regimento disciplinar assinado pela diretoria atual.",
        "Exclusivamente a sala de reuniões onde ocorrem as entrevistas individuais com gestores."
      ],
      "correctIndex": 0,
      "explanation": "Lourau diferencia campo de intervenção (o espaço-tempo delimitado da atuação, como uma escola ou hospital) de campo de análise, que é muito mais extenso e inclui as instituições transversais (Estado, família, trabalho, mercado, gênero) que produzem efeitos naquele estabelecimento."
    },
    {
      "id": "pot-teoria-institucional-e03",
      "difficulty": "facil",
      "question": "Qual foi a principal contribuição de Georges Lapassade em obras como 'Grupos, Organizações e Instituições' para o surgimento da Análise Institucional francesa?",
      "options": [
        "Defender que o psicólogo institucional deve restringir-se à psicoterapia psicanalítica de gabinete.",
        "Demonstrar que a psicologia de pequenos grupos basta para explicar conflitos sociais amplos.",
        "Propor que a burocracia estatal elimina naturalmente toda forma de poder informal no trabalho.",
        "Mostrar que os grupos não são isolados, sendo atravessados por organizações e instituições sociais."
      ],
      "correctIndex": 3,
      "explanation": "Georges Lapassade criticou o 'grupismo' da dinâmica de grupos clássica, que tratava o grupo como uma ilha autossuficiente. Ele evidenciou a articulação entre os níveis do grupo, da organização e da instituição, inaugurando as bases da Socioanálise e da autogestão pedagógica."
    },
    {
      "id": "pot-teoria-institucional-e04",
      "difficulty": "facil",
      "question": "Na Psicologia Institucional de José Bleger, o que significa afirmar que as instituições funcionam frequentemente como 'depósitos' das partes mais primitivas ou indiferenciadas da personalidade?",
      "options": [
        "Que apenas pessoas com transtornos psicóticos graves buscam emprego em instituições públicas.",
        "Que os sujeitos tendem a projetar e imobilizar na rotina institucional suas ansiedades simbióticas.",
        "Que a instituição elimina completamente a ansiedade humana por meio de regulamentos escritos.",
        "Que os trabalhadores perdem toda capacidade cognitiva ao ingressar em organizações burocráticas."
      ],
      "correctIndex": 1,
      "explanation": "Em 'Simbiose e Ambiguidade' e 'Psicohigiene e Psicologia Institucional', Bleger explica que o enquadre e a rotina institucional frequentemente servem de continente para núcleos aglutinados e ansiedades primitivas. Por isso, mudanças abruptas nas regras institucionais costumam desencadear intenso pânico e resistência."
    },
    {
      "id": "pot-teoria-institucional-e05",
      "difficulty": "facil",
      "question": "Na tradição institucionalista de Gregório Baremblitt, os 'dispositivos' criados durante uma intervenção caracterizam-se fundamentalmente por serem:",
      "options": [
        "Montagens provisórias e estratégicas que articulam saberes e práticas para produzir novos sentidos.",
        "Questionários padronizados fechados destinados a confirmar hipóteses prévias da diretoria.",
        "Normas jurídicas permanentes elaboradas pelo Poder Legislativo para punir infrações laborais.",
        "Equipamentos eletrônicos de monitoramento usados para controlar a produtividade por minuto."
      ],
      "correctIndex": 0,
      "explanation": "Para Gregório Baremblitt (inspirado em Foucault e Deleuze), um dispositivo é uma montagem heterogênea — técnica, discursiva, espacial ou grupal — criada para perturbar naturalizações, catalisar analisadores e abrir brechas de autoanálise e autogestão coletivas."
    },
    {
      "id": "pot-teoria-institucional-e06",
      "difficulty": "facil",
      "question": "No trabalho de Marlene Guirado com Psicologia Institucional, o conceito de 'prática institucional' enfatiza que a realidade de uma instituição deve ser investigada a partir:",
      "options": [
        "Da hereditariedade biológica e do temperamento inato dos profissionais contratados.",
        "Unicamente dos estatutos fundadores arquivados em cartório há várias décadas.",
        "Das relações concretas, falas e lugares que os sujeitos ocupam e legitimam no dia a dia.",
        "De escalas numéricas de inteligência emocional aplicadas na admissão dos empregados."
      ],
      "correctIndex": 2,
      "explanation": "Marlene Guirado propõe pensar a instituição como conjunto de práticas sociais reiteradas que produzem modos de agir e dizer. Ao escutar os discursos em ato, o psicólogo analisa como lugares, expectativas e relações de poder são construídos e naturalizados."
    },
    {
      "id": "pot-teoria-institucional-e07",
      "difficulty": "facil",
      "question": "Na Socioanálise de René Lourau, qual papel específico é atribuído ao 'dinheiro' (honorários e financiamento da intervenção) durante o trabalho com um coletivo?",
      "options": [
        "Garante automaticamente que o socioanalista permaneça neutro diante de conflitos internos.",
        "Constitui um analisador central das relações de poder, da encomenda e das implicações em jogo.",
        "Deve ser tratado como tema tabu e ocultado dos participantes para não poluir a transferência.",
        "Serve apenas como detalhe contábil irrelevante para a compreensão das relações de poder."
      ],
      "correctIndex": 1,
      "explanation": "Lourau destaca o dinheiro como um poderoso analisador institucional: quem paga, quanto paga e sob quais condições revela a base material da encomenda e das relações de dominação. Tornar explícitas essas condições faz parte do rigor ético-político da Socioanálise."
    },
    {
      "id": "pot-teoria-institucional-e08",
      "difficulty": "facil",
      "question": "Para José Bleger, qual é o principal instrumento técnico de trabalho do psicólogo institucional ao longo de todo o processo de intervenção em uma organização?",
      "options": [
        "A prescrição farmacológica preventiva para reduzir tensões em setores críticos.",
        "A autoridade administrativa delegada pelo diretor para aplicar advertências formais.",
        "A avaliação psicométrica seriada visando ranquear setores por produtividade.",
        "A própria pessoa do psicólogo operando a observação, a entrevista e o manejo do enquadre."
      ],
      "correctIndex": 3,
      "explanation": "Bleger sublinha que o psicólogo institucional trabalha com o método clínico ampliado ao campo institucional, no qual sua escuta, capacidade de observação participante, manejo do enquadre e interpretação das ansiedades coletivas constituem o núcleo de sua ferramenta técnica."
    },
    {
      "id": "pot-teoria-institucional-e09",
      "difficulty": "facil",
      "question": "Na Análise Institucional, o movimento conhecido como 'Pedagogia Institucional' — associado a nomes como Fernand Oury, Raymond Fonvieille e Georges Lapassade — propôs transformar a escola por meio:",
      "options": [
        "Do reforço da disciplina militar tradicional e da centralização absoluta da palavra no professor.",
        "Da triagem médica obrigatória de alunos indisciplinados para encaminhamento psiquiátrico.",
        "Da autogestão pedagógica, dos conselhos de classe cooperativos e da análise das relações de poder.",
        "Da substituição completa dos docentes por sistemas informatizados de instrução programada."
      ],
      "correctIndex": 2,
      "explanation": "A Pedagogia Institucional nasceu no diálogo com a Psicoterapia Institucional e a Socioanálise (Lapassade, Lobrot, Oury), propondo dispositivos como conselhos cooperativos e autogestão pedagógica para problematizar o instituído escolar e ampliar a autonomia dos estudantes."
    },
    {
      "id": "pot-teoria-institucional-e10",
      "difficulty": "medio",
      "question": "Em uma universidade pública, uma comissão é chamada para resolver a evasão estudantil, mas o socioanalista nota que o próprio formato fechado das reuniões — sem presença discente — reproduz a exclusão que se pretende combater. Na Análise Institucional, esse fenômeno é analisado como:",
      "options": [
        "Prova de que os estudantes possuem baixo coeficiente de inteligência acadêmica para o curso.",
        "Um analisador que expõe o instituído hierárquico presente na própria encomenda oficial.",
        "Evidência de que a autogestão pedagógica já está plenamente consolidada naquela faculdade.",
        "Simples falha logística de calendário sem relevância simbólica para o diagnóstico institucional."
      ],
      "correctIndex": 1,
      "explanation": "Na Socioanálise (Lourau), a forma como o problema é formulado e o dispositivo inicial montado já falam da instituição. A exclusão dos estudantes da comissão atua como analisador vivo das relações de saber-poder instituídas, exigindo colocar a encomenda em análise."
    },
    {
      "id": "pot-teoria-institucional-e11",
      "difficulty": "medio",
      "question": "No 'Compêndio de Análise Institucional', Gregório Baremblitt diferencia 'atravessamento' de 'transversalidade'. Qual alternativa expressa corretamente essa distinção?",
      "options": [
        "Atravessamento ocorre apenas em empresas privadas; transversalidade restringe-se a hospitais públicos.",
        "Atravessamento produz criação libertária; transversalidade reproduz normas burocráticas rígidas.",
        "Ambos são sinônimos exatos que descrevem apenas o fluxo formal de memorandos entre chefias.",
        "Atravessamento é a interpenetração conservadora do instituído; transversalidade é articulação instituinte."
      ],
      "correctIndex": 3,
      "explanation": "Para Baremblitt, o atravessamento designa a interpenetração de lógicas instituídas conservadoras e exploradoras que capturam os estabelecimentos (por exemplo, o racismo ou o produtivismo). Já a transversalidade (Guattari) corresponde à conexão criativa e instituinte que amplia a autonomia dos coletivos."
    },
    {
      "id": "pot-teoria-institucional-e12",
      "difficulty": "medio",
      "question": "Ao discutir a 'psicohigiene' aplicada a hospitais, escolas e empresas, José Bleger afirma que o psicólogo deve evitar transformar problemas da estrutura institucional em conflitos meramente pessoais. Essa postura implica:",
      "options": [
        "Ler o sintoma individual como emergência também vinculada às dinâmicas e contradições da instituição.",
        "Abolir a entrevista psicológica e substituí-la por auditorias financeiras de custo-benefício.",
        "Recusar qualquer conversa com pessoas que manifestem sofrimento emocional agudo.",
        "Culpabilizar os gestores individualmente como únicos responsáveis pelas falhas coletivas."
      ],
      "correctIndex": 0,
      "explanation": "Bleger alerta contra a psicologização individualizante: quando um setor apresenta conflitos recorrentes ou adoecimento, trata-se frequentemente de expressão de tensões estruturais e ambiguidades da tarefa institucional, não de mero 'desajuste' isolado de um indivíduo."
    },
    {
      "id": "pot-teoria-institucional-e13",
      "difficulty": "medio",
      "question": "Em um hospital psiquiátrico em reforma, técnicos antigos continuam trancando salas de convivência 'por precaução', embora a nova portaria garanta livre circulação. À luz da dialética de René Lourau, essa prática ilustra:",
      "options": [
        "A ausência de qualquer contradição entre normas formais e hábitos cotidianos dos trabalhadores.",
        "Um exemplo clássico de sobreimplicação dos usuários nas assembleias democráticas do serviço.",
        "A persistência de um instituído manicomial que resiste à institucionalização de práticas instituintes.",
        "A vitória definitiva da transversalidade sobre as normas verticais do estabelecimento de saúde."
      ],
      "correctIndex": 2,
      "explanation": "A Análise Institucional mostra que mudanças puramente legais ou decretos não apagam automaticamente o instituído: hábitos, medos e micropolíticas sedimentadas continuam operando no cotidiano, revelando que a institucionalização é um processo de disputa permanente."
    },
    {
      "id": "pot-teoria-institucional-e14",
      "difficulty": "medio",
      "question": "Na Análise Institucional do Discurso desenvolvida por Marlene Guirado, o conceito de 'cena enunciativa' orienta o psicólogo a prestar atenção sobretudo:",
      "options": [
        "Ao modo como quem fala se posiciona, legitima verdades e atribui lugares ao interlocutor.",
        "À correspondência literal entre o relato verbal e eventos objetivos independentes do discurso.",
        "Aos erros gramaticais cometidos pelos entrevistados para classificar seu nível escolar.",
        "À frequência estatística de substantivos abstratos isolados de seu contexto de enunciação."
      ],
      "correctIndex": 0,
      "explanation": "Marlene Guirado, articulando Foucault, Maingueneau e Psicanálise, mostra que o discurso não é mera janela transparente dos fatos, mas ato que institui lugares e relações de poder. Analisar a cena enunciativa revela expectativas, reconhecimentos e desconhecimentos em jogo no vínculo."
    },
    {
      "id": "pot-teoria-institucional-e15",
      "difficulty": "medio",
      "question": "Durante uma intervenção socioanalítica em uma ONG, um pesquisador percebe que está defendendo apaixonadamente a pauta da diretoria porque compartilha da mesma militância política dos fundadores. Segundo René Lourau, o procedimento metodológico adequado é:",
      "options": [
        "Esconder essa afinidade do grupo e redigir um parecer técnico impessoal simulando neutralidade.",
        "Colocar sua própria implicação ideológica e afetiva em análise, inclusive junto ao coletivo.",
        "Aumentar ainda mais sua adesão à diretoria para garantir acesso privilegiado aos documentos.",
        "Interromper definitivamente a Psicologia Institucional por impossibilidade de pesquisa científica."
      ],
      "correctIndex": 1,
      "explanation": "Na Análise Institucional, a implicação não é um erro a ser negado em nome de uma neutralidade ilusória, mas matéria-prima do conhecimento. Analisar as implicações primárias (com o objeto/campo) e secundárias (com o saber, a profissão e a política) impede a captura pela sobreimplicação."
    },
    {
      "id": "pot-teoria-institucional-e16",
      "difficulty": "medio",
      "question": "Na Psicoterapia Institucional francesa — berço histórico da transversalidade de Félix Guattari, ao lado de François Tosquelles e Jean Oury na clínica de La Borde —, o princípio 'tratar a instituição' significava que:",
      "options": [
        "Os pacientes precisavam ser isolados de qualquer contato comunitário para evitar recaídas.",
        "Apenas médicos psiquiatras deveriam decidir sobre todas as atividades cotidianas da clínica.",
        "Os edifícios hospitalares deveriam ser reformados esteticamente antes de receber novos pacientes.",
        "O próprio funcionamento hierárquico e alienado do hospital precisava ser analisado para tornar-se terapêutico."
      ],
      "correctIndex": 3,
      "explanation": "Tosquelles, Jean Oury e Guattari demonstraram que um hospital alienado e rigidamente hierarquizado reproduz adoecimento. Em La Borde, a criação de clubes terapêuticos, a rotação de tarefas ('grade') e a abertura transversal visavam curar a própria instituição para que ela pudesse acolher a loucura."
    },
    {
      "id": "pot-teoria-institucional-e17",
      "difficulty": "medio",
      "question": "Segundo José Bleger, qual é o risco principal quando o psicólogo institucional aceita o contrato sob a condição de enviar relatórios individuais de desempenho dos empregados à gerência?",
      "options": [
        "Romper o enquadre de independência técnica e converter-se em agente de vigilância gerencial.",
        "Ampliar a transversalidade entre a base operacional e o conselho administrativo da empresa.",
        "Fortalecer a psicohigiene preventiva ao identificar precocemente conflitos interpessoais.",
        "Acelerar a autoanálise coletiva por meio do aumento da transparência hierárquica imediata."
      ],
      "correctIndex": 0,
      "explanation": "Bleger é taxativo ao afirmar que o psicólogo institucional não pode aceitar missões de controle disciplinar nem repassar informações sigilosas individuais à administração. Tal prática destrói a confiança necessária ao enquadre e transforma a Psicologia em instrumento de dominação."
    },
    {
      "id": "pot-teoria-institucional-e18",
      "difficulty": "medio",
      "question": "No vocabulário da Análise Institucional brasileira (como em Heliana Conde Rodrigues e Eduardo Passos), a prática da 'pesquisa-intervenção' rompe com o modelo positivista tradicional porque assume que:",
      "options": [
        "Apenas dados coletados por questionários anônimos fechados possuem validade institucional.",
        "A restituição final deve ser suprimida para não contaminar futuras coletas estatísticas.",
        "Conhecer e transformar são inseparáveis, produzindo sujeito e objeto no próprio ato de intervir.",
        "O pesquisador deve primeiro observar passivamente sem gerar qualquer efeito sobre o campo."
      ],
      "correctIndex": 2,
      "explanation": "A pesquisa-intervenção institucionalista adota o lema 'transformar para conhecer' (e não apenas conhecer para depois intervir). Ao desnaturalizar práticas cotidianas e analisar implicações coletivamente, a própria investigação cria deslocamentos subjetivos e institucionais."
    },
    {
      "id": "pot-teoria-institucional-e19",
      "difficulty": "dificil",
      "question": "René Lourau utiliza o conceito de 'efeito Mühlmann' (ou processo de institucionalização do profetismo) para analisar um destino histórico recorrente dos movimentos instituintes. O que esse efeito descreve?",
      "options": [
        "A destruição imediata de toda organização burocrática assim que surge uma greve espontânea.",
        "A neutralização completa das implicações afetivas do analista ao publicar sua tese acadêmica.",
        "O aumento espontâneo da transversalidade sempre que uma empresa adota gestão matricial.",
        "A tendência de um movimento contestatório instituinte estabilizar-se e converter-se em novo instituído."
      ],
      "correctIndex": 3,
      "explanation": "Retomando o sociólogo Wilhelm Mühlmann, Lourau mostra como o fracasso ou o sucesso da 'profecia inicial' instituinte tende a burocratizar o movimento, cristalizando suas ideias originais em dogmas, hierarquias e normas instituídas — o que exige vigilância analítica contínua."
    },
    {
      "id": "pot-teoria-institucional-e20",
      "difficulty": "dificil",
      "question": "Na obra de José Bleger, a noção de 'instituição como sistema de defesa contra ansiedades psicóticas' (em diálogo com Elliott Jaques e Isabel Menzies) ajuda a explicar por que reformas organizacionais aparentemente racionais fracassam quando:",
      "options": [
        "Os trabalhadores não possuem formação universitária suficiente para ler o novo manual.",
        "Desmontam rotinas que continham ansiedades profundas sem oferecer novos espaços de elaboração.",
        "O sindicato aprova previamente todas as alterações propostas pela consultoria externa.",
        "Os salários são reajustados acima da inflação antes da implementação das mudanças técnicas."
      ],
      "correctIndex": 1,
      "explanation": "Bleger, dialogando com Jaques e Menzies, mostra que normas rígidas, burocracias e hierarquias frequentemente servem de defesa social contra angústias primitivas despertadas pela tarefa (como lidar com a morte em hospitais). Alterá-las burocraticamente sem elaboração coletiva intensifica resistências defensivas."
    },
    {
      "id": "pot-teoria-institucional-e21",
      "difficulty": "dificil",
      "question": "Em 'O Analista Institucional em Tempo Integral', René Lourau alerta para a chamada 'implicação institucional' do próprio campo da Psicologia. O que significa colocar a instituição 'Psicologia' em análise durante uma intervenção?",
      "options": [
        "Restringir o trabalho do psicólogo institucional à aplicação de testes aprovados pelo SATEPSI.",
        "Abandonar qualquer fundamentação teórica e atuar exclusivamente com base no senso comum.",
        "Interrogar como nossos conceitos, técnicas e lugar de especialista podem reproduzir poder e tutela.",
        "Recusar a remuneração financeira pelo trabalho técnico para eliminar vínculos contratuais."
      ],
      "correctIndex": 2,
      "explanation": "Para Lourau, a própria profissão e o saber acadêmico constituem instituições atravessadas por demandas de controle social. Analisar a implicação com o saber psicológico evita que o profissional reproduza, sob verniz científico, a tutela sobre os coletivos que deveria emancipar."
    },
    {
      "id": "pot-teoria-institucional-e22",
      "difficulty": "dificil",
      "question": "Ao articular Michel Foucault e a Psicanálise na sua Psicologia Institucional, Marlene Guirado propõe o conceito de 'estratégia de pensamento' e reinterpreta a 'transferência' no campo institucional como:",
      "options": [
        "Reedição, na cena discursiva atual, dos lugares e expectativas produzidos nas relações institucionais.",
        "Fenômeno estritamente restrito ao divã psicanalítico, inexistente em escolas, empresas ou serviços.",
        "Repetição exclusiva de conflitos edípicos infantis desconectados das práticas sociais presentes.",
        "Simple simpatia pessoal entre o consultor externo e o dirigente que assinou o contrato."
      ],
      "correctIndex": 0,
      "explanation": "Guirado desloca a noção de transferência para o campo institucional: na relação com o psicólogo, os sujeitos reeditam lugares, demandas de saber e jogos de poder próprios das instituições em que se constituem. Escutar esses lugares permite desnaturalizar o instituído."
    },
    {
      "id": "pot-teoria-institucional-e23",
      "difficulty": "dificil",
      "question": "Na esquizoanálise e no institucionalismo articulados por Gregório Baremblitt (em diálogo com Deleuze e Guattari), como se distinguem os planos 'molar' e 'molecular' na vida das instituições?",
      "options": [
        "O molar existe apenas nas empresas industriais; o molecular surge apenas em comunidades rurais.",
        "O molar designa conflitos entre colegas de equipe; o molecular designa disputas sindicais nacionais.",
        "O molar refere-se às emoções inconscientes sutis; o molecular refere-se às leis federais rígidas.",
        "O molar corresponde às grandes formas segmentadas e instituídas; o molecular aos fluxos micropolíticos desejantes."
      ],
      "correctIndex": 3,
      "explanation": "Baremblitt articula o institucionalismo à esquizoanálise ao mostrar que o plano molar engloba grandes categorias, organogramas, identidades e leis instituídas, enquanto o plano molecular diz respeito aos afetos, microrresistências e fluxos desejantes onde germinam devires instituintes."
    },
    {
      "id": "pot-teoria-institucional-e24",
      "difficulty": "dificil",
      "question": "Uma secretaria municipal contrata uma equipe socioanalítica para intervir em uma rede de abrigos, mas impõe como cláusula que 'não se pode discutir orçamento nem terceirização nas assembleias'. Do ponto de vista de Lourau e Lapassade, essa restrição:",
      "options": [
        "Deve ser ignorada secretamente, promovendo reuniões clandestinas sem conhecimento da gestão.",
        "Configura uma 'interdição de palavra' que deve ser tomada como analisador e negociada no contrato.",
        "É irrelevante porque aspectos econômicos não fazem parte do campo da Psicologia Institucional.",
        "Deve ser acatada sem ressalvas para manter a boa relação política com o contratante público."
      ],
      "correctIndex": 1,
      "explanation": "Na Socioanálise, tentar interditar temas vitais — como o financiamento ou a precarização contratual — expõe o ponto neurálgico do instituído. A equipe deve analisar essa restrição abertamente como parte do contrato e da encomenda, recusando a captura silenciosa que inviabilizaria a autoanálise."
    },
    {
      "id": "pot-teoria-institucional-e25",
      "difficulty": "dificil",
      "question": "Em 'Psicohigiene e Psicologia Institucional', José Bleger descreve o 'grau de dinâmica' de uma instituição como indicador de saúde institucional. Uma instituição com alto grau de dinâmica caracteriza-se pela capacidade de:",
      "options": [
        "Explicitar, assumir e elaborar seus conflitos internos, em vez de negá-los ou paralisar-se diante deles.",
        "Trocar mensalmente toda a equipe operacional para impedir a formação de vínculos afetivos.",
        "Eliminar integralmente qualquer divergência entre departamentos mantendo consenso permanente.",
        "Transferir todas as tensões administrativas para atendimentos psicoterápicos fora do estabelecimento."
      ],
      "correctIndex": 0,
      "explanation": "Para Bleger, saúde institucional não é ausência de conflitos — o que frequentemente sinaliza repressão, estereotipia ou negação —, mas a capacidade ('grau de dinâmica') de explicitar contradições, colocá-las em pauta e elaborá-las coletivamente em favor da tarefa."
    },
    {
      "id": "pot-teoria-institucional-e26",
      "difficulty": "dificil",
      "question": "Ao discutir os 'desvios' na Análise Institucional, René Lourau descreve o 'desvio organizacional' como o erro analítico que ocorre quando:",
      "options": [
        "O socioanalista inclui a análise dos honorários e da encomenda na sessão de restituição coletiva.",
        "As contradições políticas e históricas de uma instituição são reduzidas a meras falhas de organograma.",
        "A instituição reconhece a existência de forças instituintes em tensão permanente com o instituído.",
        "O coletivo consegue articular autoanálise e autogestão em assembleias ampliadas com usuários."
      ],
      "correctIndex": 1,
      "explanation": "Lourau identifica desvios que neutralizam a potência crítica da Análise Institucional: no desvio organizacional (ou organizacionismo), conflitos de poder, classe e finalidade social são rebaixados a meros problemas técnicos de fluxo, comunicação interna ou rearranjo de caixas no organograma."
    }
  ]);

  // =========================================================================
  // 2. PSICODINAMICA DO TRABALHO & CLINICAS DO TRABALHO (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("pot-teoria-trabalho", [
    {
      "id": "pot-teoria-trabalho-e01",
      "difficulty": "facil",
      "question": "Na Psicodinâmica do Trabalho de Christophe Dejours, a noção de 'normalidade sofrente' evidencia que a ausência de doença mental diagnosticada no trabalho:",
      "options": [
        "Comprova que a organização prescrita foi desenhada de forma cientificamente perfeita.",
        "Resulta de uma luta ativa e custosa entre o sofrimento produzido pelo trabalho e as defesas.",
        "Depende exclusivamente de traços genéticos de resistência física anteriores à contratação.",
        "Indica que o trabalhador vivencia satisfação plena e ausência total de pressões organizacionais."
      ],
      "correctIndex": 1,
      "explanation": "Para Christophe Dejours, a normalidade no trabalho não é sinônimo de ausência de sofrimento nem de equilíbrio passivo, mas um compromisso precário e dinâmico ('normalidade sofrente') sustentado por estratégias defensivas que impedem a descompensação psicopatológica."
    },
    {
      "id": "pot-teoria-trabalho-e02",
      "difficulty": "facil",
      "question": "Em 'A Loucura do Trabalho', Christophe Dejours diferencia 'condições de trabalho' de 'organização do trabalho'. Segundo o autor, a organização do trabalho impacta prioritariamente:",
      "options": [
        "Exclusivamente o trajeto casa-trabalho e o tempo de descanso aos finais de semana.",
        "Apenas o sistema osteomuscular, por meio de temperatura, ruído e mobiliário inadequado.",
        "Somente a remuneração variável e os benefícios previdenciários previstos em convenção coletiva.",
        "O funcionamento psíquico, mediante a divisão das tarefas, cadências, hierarquia e controle."
      ],
      "correctIndex": 3,
      "explanation": "Dejours (1980/1992) distingue condições de trabalho (ambiente físico, químico, biológico e ergonômico, que incidem sobretudo sobre o corpo) da organização do trabalho (divisão do trabalho e divisão de homens: conteúdo da tarefa, ritmos, hierarquia e poder), principal fonte de sofrimento psíquico."
    },
    {
      "id": "pot-teoria-trabalho-e03",
      "difficulty": "facil",
      "question": "Na Psicodinâmica do Trabalho, o que Christophe Dejours denomina 'regras de ofício' (ou regras de trabalho)?",
      "options": [
        "Acordos técnicos, sociais e éticos construídos coletivamente pelos pares para cooperar no real.",
        "Apenas os artigos da Consolidação das Leis do Trabalho afixados no mural do refeitório.",
        "As punições disciplinares aplicadas pelo RH quando há atraso no registro eletrônico de ponto.",
        "Os scripts padronizados impostos unilateralmente pela diretoria para eliminar a autonomia."
      ],
      "correctIndex": 0,
      "explanation": "Para Dejours, as regras de ofício não são ordens verticais, mas acordos estabilizados no coletivo de trabalho por meio da deliberação entre pares. Elas articulam critérios de eficácia técnica, convivência social e ética profissional, tornando a cooperação possível."
    },
    {
      "id": "pot-teoria-trabalho-e04",
      "difficulty": "facil",
      "question": "Na Clínica da Atividade desenvolvida por Yves Clot, o que ocorre quando o trabalhador se vê impedido de realizar um trabalho que considera 'bem-feito' segundo os critérios de seu ofício?",
      "options": [
        "Desaparece o real da atividade, já que o sujeito limita-se a seguir o roteiro prescrito.",
        "Aumenta automaticamente o poder de agir, pois o trabalhador economiza esforço cognitivo.",
        "Instala-se o fenômeno da 'qualidade impedida', gerando desgaste, desengajamento e perda de sentido.",
        "Fortalece-se o gênero profissional pela eliminação completa das controvérsias técnicas entre pares."
      ],
      "correctIndex": 2,
      "explanation": "Yves Clot mostra que o sofrimento no trabalho frequentemente nasce da 'atividade impedida' e do impedimento da qualidade: ser obrigado a entregar um trabalho malfeito ou contrário aos valores do ofício corrói o poder de agir e ameaça a saúde psíquica."
    },
    {
      "id": "pot-teoria-trabalho-e05",
      "difficulty": "facil",
      "question": "Na Psicodinâmica do Trabalho, qual é o papel da 'inteligência prática' (ou inteligência astuciosa, ligada à 'métis' grega) diante das falhas da prescrição?",
      "options": [
        "Decorar integralmente os manuais normativos para reproduzir gestos idênticos sem adaptação.",
        "Bloquear qualquer modificação nas rotinas produtivas para preservar a estabilidade hierárquica.",
        "Substituir integralmente a cooperação coletiva pela competição individual por bônus anuais.",
        "Mobilizar o corpo, a sensibilidade e o engenho para inventar soluções diante do imprevisto."
      ],
      "correctIndex": 3,
      "explanation": "Inspirado na 'métis' dos gregos antigos, Dejours descreve a inteligência prática como um saber enraizado no corpo e na experiência sensível, fundamentalmente transgressor em relação à prescrição rígida, indispensável para fazer frente à resistência do real do trabalho."
    },
    {
      "id": "pot-teoria-trabalho-e06",
      "difficulty": "facil",
      "question": "Na Ergologia de Yves Schwartz, o conceito de 'corpo-si' indica que a pessoa que trabalha:",
      "options": [
        "Separa rigidamente o raciocínio abstrato da motricidade física durante a jornada laboral.",
        "Envolve simultaneamente corpo, história, valores, afetos e escolhas microdecisórias na atividade.",
        "Atua como organismo puramente biológico que responde de modo reflexo a ordens gerenciais.",
        "Deixa sua subjetividade fora da empresa ao vestir o uniforme e assumir o cargo prescrito."
      ],
      "correctIndex": 1,
      "explanation": "Para Yves Schwartz, o 'corpo-si' supera o dualismo corpo/mente: é a entidade histórica, biológica, psíquica e axiológica que arbitra, a cada instante da atividade, entre as normas antecedentes e as exigências singulares da situação vivida."
    },
    {
      "id": "pot-teoria-trabalho-e07",
      "difficulty": "facil",
      "question": "Na Psicodinâmica do Trabalho, como se define a 'cooperação' em oposição à mera 'coordenação' formal das tarefas?",
      "options": [
        "Ambas significam obedecer simultaneamente às ordens diretas do supervisor imediato.",
        "A cooperação é imposta pelo organograma, enquanto a coordenação surge de modo espontâneo.",
        "A cooperação depende da vontade livre e da confiança dos pares para articular inteligências práticas.",
        "A cooperação restringe-se a momentos festivos fora do expediente sem relação com a tarefa."
      ],
      "correctIndex": 2,
      "explanation": "Dejours diferencia coordenação (prescrita pela organização formal) de cooperação, que não pode ser decretada por ordem superior: ela nasce da vontade de trabalhar junto, apoiada na confiança, na visibilidade dos macetes e na construção coletiva de regras de ofício."
    },
    {
      "id": "pot-teoria-trabalho-e08",
      "difficulty": "facil",
      "question": "Na Clínica da Atividade de Yves Clot, a técnica da 'instrução ao sósia' tem como objetivo central:",
      "options": [
        "Ajudar o trabalhador a explicitar detalhes, dilemas e gestos tácitos de sua atividade cotidiana.",
        "Treinar um substituto novato para demitir o trabalhador experiente com menor custo salarial.",
        "Avaliar a memória verbal do empregado para fins de classificação em promoção anual.",
        "Comparar a velocidade de dois operários para fixar metas mais altas na linha de produção."
      ],
      "correctIndex": 0,
      "explanation": "Retomada de Ivar Oddone por Yves Clot, a instrução ao sósia pede ao trabalhador que diga ao pesquisador como este deveria agir para substituí-lo no dia seguinte sem que ninguém perceba. Esse estranhamento traz à luz escolhas sutis, conflitos e o real da atividade."
    },
    {
      "id": "pot-teoria-trabalho-e09",
      "difficulty": "facil",
      "question": "Para Christophe Dejours, a 'sublimação' no trabalho ocorre quando o sofrimento mobilizado pelo encontro com o real consegue ser transformado em prazer e realização por intermédio:",
      "options": [
        "Da ampliação das horas extras remuneradas sem modificação do conteúdo empobrecido da tarefa.",
        "Do reconhecimento social — especialmente dos julgamentos de utilidade e de beleza — sobre o fazer.",
        "Da negação completa do risco ocupacional por meio de piadas machistas e bravatas coletivas.",
        "Do isolamento total do trabalhador em metas individuais desconectadas do julgamento dos pares."
      ],
      "correctIndex": 1,
      "explanation": "Articulando psicanálise e clínica do trabalho, Dejours sustenta que o trabalho oferece uma via privilegiada de sublimação e construção identitária quando a engenhosidade investida pelo sujeito recebe reconhecimento simbólico de utilidade e de beleza."
    },
    {
      "id": "pot-teoria-trabalho-e10",
      "difficulty": "medio",
      "question": "Em uma equipe de cirurgia cardíaca, um médico sênior reconhece que a instrumentadora antecipou a pinça exata antes do pedido verbal durante uma hemorragia, comentando: 'trabalhou com maestria, dentro da melhor arte do ofício'. Segundo Dejours, esse comentário expressa:",
      "options": [
        "Julgamento de utilidade econômica, emitido exclusivamente pela diretoria financeira do hospital.",
        "Ideologia defensiva de ofício voltada à negação do medo diante da morte no centro cirúrgico.",
        "Avaliação individualizada de desempenho orientada pela competição interna entre profissionais.",
        "Julgamento de beleza (conformidade às regras da arte e originalidade), proferido pelos pares."
      ],
      "correctIndex": 3,
      "explanation": "Na psicodinâmica do reconhecimento (Dejours), o julgamento de beleza é proferido pelos pares que conhecem as sutilezas do ofício e envolve dois planos: conformidade às regras da arte (pertença ao coletivo) e originalidade do estilo singular. Ele confere pertencimento e reconhecimento identitário."
    },
    {
      "id": "pot-teoria-trabalho-e11",
      "difficulty": "medio",
      "question": "Na Psicodinâmica do Trabalho, qual a diferença conceitual entre uma 'estratégia coletiva de defesa' e uma 'ideologia defensiva de ofício'?",
      "options": [
        "A estratégia defensiva ocorre apenas em cargos gerenciais; a ideologia defensiva só em fábricas.",
        "Não há diferença entre ambas, pois os dois termos designam medidas ergonômicas de segurança.",
        "A ideologia defensiva radicaliza a defesa, excluindo quem não adere e substituindo a realidade pelo mito.",
        "A estratégia defensiva é sempre patológica, enquanto a ideologia defensiva promove criatividade."
      ],
      "correctIndex": 2,
      "explanation": "Dejours mostra que, quando uma estratégia coletiva de defesa se enrijece e passa a exigir adesão obrigatória de todos — punindo ou ostracizando quem expressa medo ou dúvida, como na virilidade defensiva da construção civil —, ela se converte em ideologia defensiva de ofício, tornando-se alienante."
    },
    {
      "id": "pot-teoria-trabalho-e12",
      "difficulty": "medio",
      "question": "Na Ergologia de Yves Schwartz, o que caracteriza a tensão permanente entre 'saberes constituídos' (disciplinares, acadêmicos) e 'saberes investidos' (da experiência na atividade)?",
      "options": [
        "Ambos são necessários e incompletos, exigindo diálogo mútuo e humildade epistemológica para compreender o trabalho.",
        "Os saberes constituídos são sempre superiores e devem substituir integralmente a experiência operária.",
        "Os saberes investidos dispensam qualquer diálogo com a ciência, pois bastam para transformar a sociedade.",
        "Os dois tipos de saber pertencem a mundos incomunicáveis que nunca se cruzam no chão de fábrica."
      ],
      "correctIndex": 0,
      "explanation": "Schwartz enfatiza que nenhum saber acadêmico esgota a singularidade do trabalho vivo, assim como o saber da experiência beneficia-se do diálogo com conceitos científicos. Essa colaboração respeitosa — marcada pelo desconforto intelectual mútuo — funda o Dispositivo Dinâmico de Três Polos."
    },
    {
      "id": "pot-teoria-trabalho-e13",
      "difficulty": "medio",
      "question": "Em uma agência bancária, os escriturários precisam vender seguros a aposentados endividados para bater metas diárias, embora considerem essa prática desonesta. Muitos passam a repetir 'se eu não vender, outro vende; é apenas negócio'. Na análise de Dejours em 'A Banalização da Injustiça Social', esse discurso ilustra:",
      "options": [
        "Julgamento de beleza compartilhado pelos pares para fortalecer a ética do coletivo profissional.",
        "Renormatização emancipatória que transforma as normas antecedentes em benefício dos clientes.",
        "Inteligência prática criativa voltada a ampliar a utilidade social dos serviços bancários.",
        "Estratégia defensiva de cinismo e racionalização frente ao sofrimento ético gerado pelo trabalho."
      ],
      "correctIndex": 3,
      "explanation": "Em 'A Banalização da Injustiça Social', Dejours analisa como trabalhadores submetidos à ameaça de demissão e a metas eticamente condenáveis recorrem ao cinismo viril e à negação do sofrimento alheio como defesa contra o próprio sofrimento ético, colaborando com o 'trabalho sujo'."
    },
    {
      "id": "pot-teoria-trabalho-e14",
      "difficulty": "medio",
      "question": "Na Clínica da Atividade de Yves Clot, o trabalho é analisado como uma 'atividade triplamente dirigida'. Quais são os três polos para os quais se dirige simultaneamente a atividade de um trabalhador?",
      "options": [
        "Para o lucro do acionista, para a fiscalização trabalhista e para o sindicato patronal.",
        "Para o próprio sujeito, para o objeto da tarefa e para a atividade dos outros (colegas, clientes, chefia).",
        "Para o salário mensal, para o plano de carreira formal e para o tempo de aposentadoria.",
        "Para o passado infantil, para a herança biológica e para os testes psicométricos admissionais."
      ],
      "correctIndex": 1,
      "explanation": "Apoiado em Vygotsky e Bakhtin, Yves Clot define a atividade como triplamente dirigida: dirigida ao sujeito (seus motivos e história), ao objeto (o real a transformar) e aos outros (destinatários, pares e prescrições). É no conflito entre essas direções que o desenvolvimento do ofício pode ocorrer."
    },
    {
      "id": "pot-teoria-trabalho-e15",
      "difficulty": "medio",
      "question": "Durante uma intervenção em Clínica da Atividade com motoristas de ônibus, dois profissionais assistem juntos ao vídeo de suas próprias jornadas e debatem por que um espera mais tempo no ponto para idosos enquanto o outro acelera para não perder o horário. Segundo Yves Clot, esse debate é terapeuticamente fecundo porque:",
      "options": [
        "Reanima a controvérsia profissional sobre o trabalho bem-feito, revitalizando o gênero e o poder de agir.",
        "Permite à gerência identificar o motorista mais lento e aplicar advertência disciplinar imediata.",
        "Substitui a melhoria das condições de trânsito pela aceitação resignada das escalas atuais.",
        "Elimina definitivamente os estilos individuais para impor um procedimento único e imutável."
      ],
      "correctIndex": 0,
      "explanation": "Na autoconfrontação cruzada de Clot, o confronto dialógico entre pares sobre os gestos filmados faz emergir o 'real da atividade' (o que não se fez, o que se hesitou fazer) e reabre a controvérsia sobre a qualidade do trabalho, fortalecendo o coletivo para negociar mudanças reais."
    },
    {
      "id": "pot-teoria-trabalho-e16",
      "difficulty": "medio",
      "question": "Na Psicodinâmica do Trabalho, por que Christophe Dejours afirma que a visibilidade do trabalho real exige um ambiente de confiança no coletivo?",
      "options": [
        "Porque os gestores sempre recompensam financeiramente qualquer descumprimento de procedimentos formais.",
        "Porque a confiança dispensa completamente a existência de regras de ofício e espaços de deliberação.",
        "Porque os macetes e ajustes da inteligência prática frequentemente infringem normas prescritas e expõem o trabalhador a sanções.",
        "Porque o trabalho real coincide integralmente com os manuais e só depende de boa memória técnica."
      ],
      "correctIndex": 2,
      "explanation": "Dejours chama atenção para um paradoxo central: trabalhar bem quase sempre exige 'trapacear' levemente com a prescrição rígida. Sem confiança entre pares e chefia, o trabalhador esconde sua inteligência prática por medo de punição, bloqueando o reconhecimento e a cooperação."
    },
    {
      "id": "pot-teoria-trabalho-e17",
      "difficulty": "medio",
      "question": "Na Ergologia de Yves Schwartz, o que significa o princípio de que 'não existe trabalho de mera execução' — mesmo nas tarefas mais repetitivas e taylorizadas?",
      "options": [
        "Que operários de linha de montagem possuem autonomia estratégica idêntica à dos diretores.",
        "Que o trabalhador sempre realiza microescolhas e renormatizações diante da variabilidade do meio.",
        "Que o taylorismo foi integralmente extinto do mercado de trabalho contemporâneo.",
        "Que as normas antecedentes são inúteis e nunca orientam a atividade produtiva cotidiana."
      ],
      "correctIndex": 1,
      "explanation": "Schwartz demonstra que o meio é sempre parcialmente infiel (Canguilhem) e que nenhuma norma antecedente consegue antecipar todas as microvariabilidades. Logo, mesmo na tarefa mais controlada, há uso de si e renormatização — ainda que frequentemente invisibilizados e negados pela gestão."
    },
    {
      "id": "pot-teoria-trabalho-e18",
      "difficulty": "medio",
      "question": "Na Psicodinâmica do Trabalho, o 'espaço de deliberação' (ou espaço público interno de discussão) tem como função primordial dentro da organização do trabalho:",
      "options": [
        "Substituir a psicoterapia clínica individual de trabalhadores com diagnóstico psiquiátrico prévio.",
        "Realizar pesquisas anônimas de satisfação para ranquear departamentos por clima organizacional.",
        "Promover dinâmicas motivacionais de integração focadas exclusivamente em metas comerciais.",
        "Permitir que trabalhadores confrontem opiniões sobre o trabalho real e construam regras de ofício comuns."
      ],
      "correctIndex": 3,
      "explanation": "Para Dejours, o espaço de deliberação é o lugar onde a palavra circula sob condições de equidade e escuta, permitindo que cada trabalhador exponha os dilemas do trabalho real, negocie compromissos técnicos e éticos e elabore regras de ofício legitimadas pelo coletivo."
    },
    {
      "id": "pot-teoria-trabalho-e19",
      "difficulty": "dificil",
      "question": "Em sua análise crítica sobre os novos métodos de gestão ('A Avaliação do Trabalho Submetida à Prova do Real'), Christophe Dejours argumenta que a avaliação quantitativa individualizada de desempenho é cientificamente falaciosa porque:",
      "options": [
        "A parte mais decisiva do trabalho (mobilização subjetiva, zelo e cooperação) é invisível e coletiva.",
        "O desempenho individual só pode ser medido corretamente em empresas do setor industrial pesado.",
        "Os indicadores financeiros são sempre imprecisos quando comparados a testes projetivos individuais.",
        "Os trabalhadores não sabem utilizar planilhas eletrônicas para registrar suas entregas semanais."
      ],
      "correctIndex": 0,
      "explanation": "Dejours demonstra que o trabalho efetivo envolve zelo, engenhosidade, fracassos temporários e cooperação coletiva que escapam à mensuração objetiva individual. Ao pretender medir o imensurável, a avaliação individualizada fomenta concorrência, quebra a solidariedade e destrói o coletivo de trabalho."
    },
    {
      "id": "pot-teoria-trabalho-e20",
      "difficulty": "dificil",
      "question": "Na Clínica da Atividade de Yves Clot, o 'ofício' não se reduz a um cargo fixo, mas é concebido como uma arquitetura dinâmica de quatro instâncias em tensão constante. Quais são essas quatro instâncias?",
      "options": [
        "Econômica, jurídica, ergonômica e salarial, reguladas exclusivamente pela hierarquia formal.",
        "Sensorial, motora, mnemônica e verbal, avaliadas individualmente por testes neuropsicológicos.",
        "Pessoal, interpessoal, impessoal e transpessoal, cuja vitalidade depende do diálogo entre elas.",
        "Prescritiva, punitiva, competitiva e administrativa, definidas no contrato inicial de trabalho."
      ],
      "correctIndex": 2,
      "explanation": "Yves Clot modela o ofício em quatro dimensões articuladas: impessoal (a tarefa prescrita), pessoal (o sujeito singular em situação), interpessoal (as trocas e controvérsias no coletivo atual) e transpessoal (o gênero profissional herdado historicamente). O adoecimento cresce quando essas instâncias se desconectam."
    },
    {
      "id": "pot-teoria-trabalho-e21",
      "difficulty": "dificil",
      "question": "Ao comparar a Psicodinâmica do Trabalho (Dejours) e a Clínica da Atividade (Clot), qual divergência teórica e metodológica distingue de modo preciso essas duas tradições francesas?",
      "options": [
        "Clot rejeita o papel dos coletivos de trabalho, enquanto Dejours recusa qualquer importância da subjetividade.",
        "Dejours prioriza a psicodinâmica do sofrimento, defesas e reconhecimento pela palavra; Clot foca o desenvolvimento do poder de agir e do gênero via análise da atividade.",
        "Dejours foca apenas no trabalho industrial; Clot estuda exclusivamente profissionais autônomos digitais.",
        "Dejours baseia-se na psicologia comportamental experimental; Clot fundamenta-se na teoria clássica de Taylor."
      ],
      "correctIndex": 1,
      "explanation": "Embora ambas sejam Clínicas do Trabalho críticas ao gerencialismo, Dejours ancora-se na psicanálise e na ergonomia para analisar a dinâmica prazer-sofrimento, defesas e reconhecimento pela fala em grupos; já Clot apoia-se em Vygotsky e Bakhtin, usando autoconfrontações e instrução ao sósia para desenvolver o ofício e o poder de agir."
    },
    {
      "id": "pot-teoria-trabalho-e22",
      "difficulty": "dificil",
      "question": "Na Ergologia de Yves Schwartz, o conceito de 'valores sem dimensão' (como saúde, dignidade, justiça e bem comum) em contraste com os 'valores dimensionados' (quantificáveis no mercado) explica que trabalhar envolve:",
      "options": [
        "Separar o espaço produtivo — regido só pela técnica — da esfera política reservada às eleições.",
        "Eliminar toda métrica quantitativa de custos, prazos e metas nas instituições contemporâneas.",
        "Escolher exclusivamente valores financeiros dimensionados para garantir a sobrevivência da empresa.",
        "Debates de normas e arbitragens ético-políticas cotidianas entre critérios mercantis e bens humanos."
      ],
      "correctIndex": 3,
      "explanation": "Schwartz mostra que toda situação de trabalho cruza valores dimensionados (preços, prazos, indicadores) e valores sem dimensão (cuidado, saúde, cidadania, beleza). A atividade humana nunca é neutra: o trabalhador arbitra esses valores em ato, o que confere dimensão política e ética ao trabalho."
    },
    {
      "id": "pot-teoria-trabalho-e23",
      "difficulty": "dificil",
      "question": "Em uma unidade de terapia intensiva, enfermeiros enfrentam falta crônica de insumos e, para suportar a angústia, desenvolvem humor cínico e distanciamento afetivo rígido. Segundo a metodologia clínica de Christophe Dejours, a conduta técnica adequada do psicodinamicista diante dessa defesa coletiva é:",
      "options": [
        "Notificar a chefia sobre a 'frieza emocional' da equipe para que sejam aplicadas medidas disciplinares.",
        "Desmontar abruptamente a defesa na primeira reunião, exigindo que todos expressem sua dor imediatamente.",
        "Respeitar a função protetora inicial da defesa, evitando atacá-la frontalmente sem abrir espaço para elaborar suas causas organizacionais.",
        "Reforçar o distanciamento afetivo como técnica científica definitiva de prevenção do esgotamento."
      ],
      "correctIndex": 2,
      "explanation": "Na clínica psicodinâmica, estratégias defensivas protegem o psiquismo contra a descompensação em condições adversas. Atacar ou desmontar uma defesa sem criar espaço coletivo de elaboração e sem visar a transformação da organização do trabalho pode precipitar crises psíquicas graves."
    },
    {
      "id": "pot-teoria-trabalho-e24",
      "difficulty": "dificil",
      "question": "Na obra de Christophe Dejours sobre 'Trabalho Vivo', por que o autor atribui ao trabalho um papel central não apenas na saúde mental, mas na própria sustentação da democracia?",
      "options": [
        "Porque o aprendizado da deliberação, da escuta do outro e da construção de regras comuns no coletivo de trabalho sustenta a convivência democrática na sociedade.",
        "Porque a democracia depende de que cada cidadão maximize sua produtividade individual de modo isolado.",
        "Porque o trabalho assalariado elimina automaticamente todas as desigualdades de classe e gênero no espaço público.",
        "Porque empresas com metas agressivas treinam cidadãos mais obedientes às decisões estatais centralizadas."
      ],
      "correctIndex": 0,
      "explanation": "Em 'Trabalho Vivo' (t. II — Trabalho e Emancipação), Dejours sustenta a tese da centralidade política do trabalho: é no exercício da cooperação e da deliberação deôntica nos coletivos de trabalho que se cultivam virtudes cívicas e democráticas — ameaçadas quando o gerencialismo destrói a solidariedade."
    },
    {
      "id": "pot-teoria-trabalho-e25",
      "difficulty": "dificil",
      "question": "Na Clínica da Atividade de Yves Clot, o que significa o fenômeno da 'amputação do poder de agir' e qual sua consequência sobre a relação entre o trabalhador e o gênero profissional?",
      "options": [
        "O trabalhador passa a dominar plenamente os critérios de qualidade sem precisar dialogar com os pares.",
        "O conflito entre atividade realizada e atividade impedida desaparece, produzindo bem-estar estável.",
        "O gênero profissional expande-se criativamente, permitindo maior autonomia individual diante da chefia.",
        "A atividade fica encurralada em emoções sem saída prática, desgastando o gênero que deixa de servir de recurso para agir."
      ],
      "correctIndex": 3,
      "explanation": "Clot demonstra que, quando a organização bloqueia a controvérsia coletiva e impede o sujeito de influir sobre os meios e a qualidade de seu fazer, o gênero profissional esvazia-se (ou enrijece em dogma) e o poder de agir é amputado, abrindo caminho para o sofrimento patogênico e o cinismo."
    },
    {
      "id": "pot-teoria-trabalho-e26",
      "difficulty": "dificil",
      "question": "Na abordagem ergológica de Yves Schwartz, o que caracteriza as 'entidades coletivas relativamente pertinentes' (ECRP) observadas nos ambientes de trabalho?",
      "options": [
        "Grupos fechados de diretores executivos que definem normas antecedentes sem consultar o chão de fábrica.",
        "Departamentos formais desenhados rigidamente no organograma anual pela consultoria de estratégia.",
        "Coletivos móveis e informais que se formam na atividade real, atravessando fronteiras hierárquicas para dar conta do trabalho.",
        "Sindicatos nacionais responsáveis exclusivamente pela negociação salarial de toda uma categoria."
      ],
      "correctIndex": 2,
      "explanation": "Yves Schwartz cria o conceito de ECRP para mostrar que os verdadeiros coletivos que fazem o trabalho acontecer raramente coincidem com as caixas estáticas do organograma: eles são geometrias variáveis, construídas na ação cotidiana por pessoas que compartilham saberes e regulações para enfrentar o real."
    }
  ]);

  // =========================================================================
  // 3. CULTURA, CLIMA, LIDERANCA & MOTIVACAO (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("pot-teoria-organizacoes", [
    {
      "id": "pot-teoria-organizacoes-e01",
      "difficulty": "facil",
      "question": "Na teoria gerencial de Douglas McGregor, qual visão sobre o ser humano no trabalho orienta os gestores alinhados à chamada 'Teoria Y'?",
      "options": [
        "Os empregados preferem evitar qualquer autonomia decisória, aguardando sempre ordens rígidas da chefia.",
        "As pessoas possuem aversão inata ao trabalho e só produzem mediante coação, vigilância e ameaça de punição.",
        "A motivação profissional depende exclusivamente de premiações financeiras diárias e competição entre pares.",
        "Os trabalhadores podem exercer autocontrole, criatividade e responsabilidade quando comprometidos com objetivos."
      ],
      "correctIndex": 3,
      "explanation": "Em 'O Lado Humano da Empresa' (1960), Douglas McGregor contrapôs a Teoria X (visão autocrática que pressupõe preguiça inata e necessidade de controle rígido) à Teoria Y, que concebe o trabalho como fonte potencial de satisfação, responsabilidade e criatividade quando há condições adequadas."
    },
    {
      "id": "pot-teoria-organizacoes-e02",
      "difficulty": "facil",
      "question": "Considerada precursora da Escola das Relações Humanas, Mary Parker Follett propôs distinguir 'poder sobre' de 'poder com' nas organizações. O que caracteriza o 'poder com'?",
      "options": [
        "A imposição unilateral de ordens pelo topo da hierarquia para eliminar divergências técnicas.",
        "Um poder cooperativo e codesenvolvido entre líderes e liderados para resolver problemas comuns.",
        "A abdicação completa de metas organizacionais para preservar a simpatia pessoal no grupo.",
        "A substituição de equipes de trabalho por contratos individuais sem vínculo coletivo."
      ],
      "correctIndex": 1,
      "explanation": "Mary Parker Follett antecipou debates contemporâneos ao criticar o autoritarismo do 'poder sobre' e defender o 'poder com' — uma autoridade compartilhada e funcional que nasce da integração construtiva das diferenças e da responsabilidade conjunta."
    },
    {
      "id": "pot-teoria-organizacoes-e03",
      "difficulty": "facil",
      "question": "No modelo de liderança servidora formulado por Robert Greenleaf, qual é a prioridade central que orienta a conduta do líder?",
      "options": [
        "Evitar tomar decisões estratégicas, deixando a equipe sem direção diante de crises.",
        "Acumular prestígio hierárquico e visibilidade pessoal junto ao conselho administrativo.",
        "Atender às necessidades legítimas de desenvolvimento, autonomia e bem-estar dos liderados.",
        "Controlar rigidamente cada microtarefa da equipe mediante metas punitivas diárias."
      ],
      "correctIndex": 2,
      "explanation": "Robert Greenleaf (1970) cunhou o conceito de liderança servidora para descrever o líder que coloca o serviço, a escuta empática, o desenvolvimento ético e o fortalecimento da autonomia dos liderados à frente do autointeresse ou do exercício autocrático do poder."
    },
    {
      "id": "pot-teoria-organizacoes-e04",
      "difficulty": "facil",
      "question": "Na Teoria da Autodeterminação de Edward Deci e Richard Ryan aplicada ao trabalho, quais são as três necessidades psicológicas básicas que sustentam a motivação intrínseca e o bem-estar?",
      "options": [
        "Autonomia, competência e pertencimento (vínculo relacional significativo).",
        "Poder institucional, afiliação exclusiva e evitação de qualquer avaliação técnica.",
        "Salário elevado, estabilidade funcional vitalícia e redução máxima da jornada semanal.",
        "Expectativa de sucesso, instrumentalidade contratual e equidade salarial externa."
      ],
      "correctIndex": 0,
      "explanation": "A Teoria da Autodeterminação (Deci & Ryan) demonstra que ambientes laborais que nutrem autonomia (senso de escolha), competência (domínio eficaz) e pertencimento (conexão respeitosa) favorecem motivação autônoma, engajamento sustentável e saúde psicológica."
    },
    {
      "id": "pot-teoria-organizacoes-e05",
      "difficulty": "facil",
      "question": "No modelo tridimensional de Comprometimento Organizacional proposto por John Meyer e Natalie Allen, o 'comprometimento afetivo' caracteriza-se quando o colaborador permanece na organização principalmente porque:",
      "options": [
        "Teme punições disciplinares previstas no contrato caso solicite desligamento antecipado.",
        "Identifica-se com seus valores, sente vínculo emocional positivo e deseja continuar nela.",
        "Sente obrigação moral rígida de retribuir um investimento ou favor recebido no passado.",
        "Avalia que sair geraria custos financeiros altos ou falta de alternativas no mercado."
      ],
      "correctIndex": 1,
      "explanation": "Meyer e Allen (1991) distinguiram três bases do comprometimento organizacional: afetivo (desejo e identificação emocional), de continuidade ou instrumental (percepção de custos associados à saída) e normativo (senso de dever ou obrigação moral)."
    },
    {
      "id": "pot-teoria-organizacoes-e06",
      "difficulty": "facil",
      "question": "Na abordagem de Edgar Schein sobre a origem da Cultura Organizacional, quem exerce a influência inicial mais decisiva na moldagem dos primeiros pressupostos básicos de uma organização?",
      "options": [
        "As agências de publicidade contratadas anos depois para redesenhar a marca corporativa.",
        "Os clientes eventuais que respondem a pesquisas rápidas de satisfação após o atendimento.",
        "Os regulamentos governamentais genéricos aplicáveis a todas as empresas do mesmo setor.",
        "Os fundadores, cujos valores, crenças e escolhas iniciais se consolidam quando geram sucesso."
      ],
      "correctIndex": 3,
      "explanation": "Schein explica que a cultura organizacional nasce fortemente ancorada nas crenças e hipóteses dos fundadores. Quando suas soluções levam o grupo a enfrentar com êxito problemas de adaptação externa e integração interna, essas crenças validam-se e sedimentam-se como pressupostos básicos."
    },
    {
      "id": "pot-teoria-organizacoes-e07",
      "difficulty": "facil",
      "question": "Na Teoria dos Dois Fatores de Frederick Herzberg, por que a relação entre satisfação e insatisfação no trabalho é concebida como dois eixos distintos e não como polos opostos de um único contínuo?",
      "options": [
        "Porque o oposto de insatisfação é 'não insatisfação', enquanto o oposto de satisfação é 'não satisfação'.",
        "Porque o oposto de insatisfação é satisfação plena, obtida apenas por aumentos salariais.",
        "Porque fatores motivacionais e higiênicos se anulam mutuamente em organizações de serviços.",
        "Porque trabalhadores insatisfeitos com condições físicas não conseguem sentir motivação alguma."
      ],
      "correctIndex": 0,
      "explanation": "A inovação central de Herzberg foi propor dois continua independentes: melhorar fatores higiênicos elimina a insatisfação (levando à 'não insatisfação'), mas somente a presença de fatores motivacionais ligados ao conteúdo do trabalho promove efetivamente a satisfação motivadora."
    },
    {
      "id": "pot-teoria-organizacoes-e08",
      "difficulty": "facil",
      "question": "No estudo da liderança de alcance pleno (Bass & Avolio), o estilo denominado 'laissez-faire' caracteriza-se fundamentalmente por:",
      "options": [
        "Delegação estruturada acompanhada de metas claras, recursos adequados e feedback contínuo.",
        "Inspiração coletiva por meio de visão ética compartilhada e estímulo à criatividade crítica.",
        "Ausência ou omissão de liderança, evitando decisões, feedback e suporte em momentos críticos.",
        "Intervenção firme diante de desvios graves de procedimento mediante regras transparentes."
      ],
      "correctIndex": 2,
      "explanation": "Diferentemente da delegação madura, a liderança laissez-faire representa a não liderança: o gestor esquiva-se de responsabilidades, adia decisões importantes e deixa a equipe sem direcionamento, associando-se frequentemente a ambiguidade de papel, conflitos e queda de desempenho."
    },
    {
      "id": "pot-teoria-organizacoes-e09",
      "difficulty": "facil",
      "question": "Na perspectiva de sistemas abertos aplicada às organizações (Daniel Katz e Robert Kahn), afirmar que uma organização é um 'sistema aberto' implica reconhecer que ela:",
      "options": [
        "Funciona de maneira autossuficiente e hermética, imune às mudanças econômicas e culturais.",
        "Depende apenas da padronização interna de tarefas para eliminar toda influência ambiental.",
        "Mantém estrutura idêntica ao longo do tempo sem necessidade de diferenciação ou feedback.",
        "Mantém trocas contínuas de energia, informações e recursos com o ambiente externo para sobreviver."
      ],
      "correctIndex": 3,
      "explanation": "Katz e Kahn ('Psicologia Social das Organizações', 1966) aplicaram a Teoria Geral dos Sistemas às organizações, destacando importação de energia, transformação, exportação de produtos, feedback ambiental, entropia negativa e equifinalidade."
    },
    {
      "id": "pot-teoria-organizacoes-e10",
      "difficulty": "medio",
      "question": "No Modelo das Características do Cargo de Richard Hackman e Greg Oldham, cinco dimensões centrais (variedade de habilidades, identidade da tarefa, significado da tarefa, autonomia e feedback) elevam a motivação interna porque produzem:",
      "options": [
        "Três estados psicológicos críticos: significância percebida, responsabilidade e conhecimento dos resultados.",
        "Conformidade automática às normas informais dos grupos descritas nos Estudos de Hawthorne.",
        "Redução imediata da necessidade de remuneração justa e de segurança contratual básica.",
        "Substituição completa da liderança formal por algoritmos de monitoramento em tempo real."
      ],
      "correctIndex": 0,
      "explanation": "Hackman e Oldham (1976) demonstraram que variedade, identidade e significado geram significância experimentada; autonomia gera responsabilidade pelos resultados; e feedback gera conhecimento dos resultados reais — estados psicológicos que impulsionam motivação intrínseca e qualidade, moderados pela necessidade de crescimento."
    },
    {
      "id": "pot-teoria-organizacoes-e11",
      "difficulty": "medio",
      "question": "Em uma pesquisa sobre Justiça Organizacional, trabalhadores de uma fábrica aceitam um congelamento temporário de bônus durante uma crise financeira sem queda abrupta de confiança porque os critérios foram transparentes, consistentes e todos os setores foram ouvidos. Esse achado evidencia o peso da:",
      "options": [
        "Justiça estritamente distributiva, pois o valor monetário recebido foi o único fator decisivo.",
        "Justiça procedimental e informacional, ligadas à lisura dos processos e à clareza das explicações.",
        "Injustiça normativa, pois os trabalhadores abriram mão de seus direitos por medo de punição.",
        "Teoria X de McGregor, segundo a qual a transparência reduz a obediência operacional."
      ],
      "correctIndex": 1,
      "explanation": "A literatura de Justiça Organizacional (Greenberg; Colquitt) distingue justiça distributiva (equidade dos resultados), procedimental (lisura e voz nos processos decisórios) e interacional — dividida em interpessoal (respeito) e informacional (explicações honestas). Processos justos amortecem impactos de resultados desfavoráveis."
    },
    {
      "id": "pot-teoria-organizacoes-e12",
      "difficulty": "medio",
      "question": "Na Teoria da Troca Líder-Membro (LMX — Leader-Member Exchange, de Graen e Uhl-Bien), observa-se que líderes não estabelecem o mesmo tipo de vínculo com todos os subordinados, tendendo a formar 'grupo interno' (in-group) e 'grupo externo' (out-group). Qual risco organizacional decorre de uma diferenciação LMX mal gerida?",
      "options": [
        "Fortalecimento automático do comprometimento afetivo entre os integrantes do grupo externo.",
        "Eliminação completa das diferenças de desempenho individual entre membros da mesma equipe.",
        "Percepção de favoritismo e injustiça, gerando ressentimento, retraimento e rotatividade no grupo externo.",
        "Aumento imediato da segurança psicológica em todos os subgrupos pela clareza de favoritismo."
      ],
      "correctIndex": 2,
      "explanation": "A teoria LMX mostra que relações de alta qualidade (confiança, apoio e autonomia) elevam engajamento e desempenho, mas quando o líder restringe essa troca a um círculo fechado por afinidades pessoais, cria desigualdade percebida e exclusão no out-group, prejudicando a coesão coletiva."
    },
    {
      "id": "pot-teoria-organizacoes-e13",
      "difficulty": "medio",
      "question": "Ao discutir a construção cotidiana da Segurança Psicológica nas equipes, Amy Edmondson aponta três práticas concretas fundamentais que as lideranças devem exercitar:",
      "options": [
        "Enquadrar o trabalho como problema de aprendizagem, admitir a própria falibilidade e modelar curiosidade.",
        "Abolir metas técnicas desafiadoras, proibir críticas em reuniões e evitar conversas sobre erros.",
        "Exigir perfeição imediata, recompensar apenas acertos individuais e silenciar discordâncias públicas.",
        "Transferir toda avaliação de desempenho para consultorias externas sem envolvimento da equipe."
      ],
      "correctIndex": 0,
      "explanation": "Amy Edmondson descreve três alavancas práticas de liderança para criar segurança psicológica: preparar o terreno (enquadrando incerteza e interdependência como espaço de aprendizagem), convidar à participação (humildade situacional e perguntas genuínas) e responder produtivamente (valorizando relatos de erro e sancionando violações éticas claras)."
    },
    {
      "id": "pot-teoria-organizacoes-e14",
      "difficulty": "medio",
      "question": "Na obra de Edgar Schein sobre subculturas organizacionais, por que grandes empresas frequentemente enfrentam falhas recorrentes de comunicação entre a diretoria financeira, a área de engenharia/TI e as equipes de atendimento na linha de frente?",
      "options": [
        "Porque cada área recruta pessoas com níveis intelectuais biologicamente incompatíveis entre si.",
        "Porque a cultura organizacional só existe na matriz, jamais se manifestando em departamentos operacionais.",
        "Porque o clima organizacional impede a existência de mais de um valor declarado em cada empresa.",
        "Porque se formam subculturas ocupacionais distintas (executiva, de engenharia e operacional) com pressupostos próprios."
      ],
      "correctIndex": 3,
      "explanation": "Schein identificou três subculturas recorrentes nas organizações complexas: a cultura operacional (focada em pessoas e trabalho real), a cultura de engenharia (focada em soluções técnicas sem erro humano) e a cultura executiva (focada em capital e resultados financeiros). Alinhá-las exige diálogo contínuo."
    },
    {
      "id": "pot-teoria-organizacoes-e15",
      "difficulty": "medio",
      "question": "Na Teoria da Autodeterminação (Deci & Ryan), um enfermeiro cumpre protocolos de higiene hospitalar não apenas para evitar advertências, mas porque compreende e valoriza genuinamente a proteção à vida dos pacientes. No continuum de internalização, essa motivação corresponde à:",
      "options": [
        "Desmotivação completa, marcada pela ausência de intencionalidade e senso de competência.",
        "Regulação externa pura, movida exclusivamente pelo medo de punição disciplinar imediata.",
        "Regulação identificada (ou integrada), forma autônoma de motivação extrínseca internalizada.",
        "Teoria da expectativa negativa, em que a valência da tarefa é percebida como repulsiva."
      ],
      "correctIndex": 2,
      "explanation": "Deci e Ryan mostram que a motivação extrínseca não é homogênea: ela varia da regulação externa (prêmios/punições) e introjetada (culpa/ego) até formas autônomas como a regulação identificada (valorização consciente da utilidade) e integrada (coerência com a identidade), que geram alta qualidade e bem-estar."
    },
    {
      "id": "pot-teoria-organizacoes-e16",
      "difficulty": "medio",
      "question": "Uma organização aplica anualmente uma Pesquisa de Clima Organizacional com ótima taxa de adesão, mas nunca divulga os resultados nem implementa planos de ação coerentes com as críticas apontadas. Qual efeito psicossocial costuma emergir no ciclo seguinte?",
      "options": [
        "Transformação profunda dos pressupostos básicos da cultura sem custo financeiro adicional.",
        "Cinismo organizacional, queda na participação e descrédito tanto na pesquisa quanto na liderança.",
        "Aumento espontâneo da confiança institucional devido à sensação de liberdade de expressão.",
        "Redução imediata da rotatividade voluntária, pois responder ao questionário já basta como catarse."
      ],
      "correctIndex": 1,
      "explanation": "Na metodologia de Pesquisa de Clima em POT (Zanelli, Borges-Andrade & Bastos), o instrumento gera expectativas legítimas de escuta e mudança. Coletar dados sem devolutiva transparente nem ações consequentes produz cinismo organizacional, reduz a confiabilidade das respostas futuras e deteriora o próprio clima."
    },
    {
      "id": "pot-teoria-organizacoes-e17",
      "difficulty": "medio",
      "question": "Na Teoria Contingencial das Organizações (Paul Lawrence e Jay Lorsch), os conceitos de 'diferenciação' e 'integração' indicam que empresas atuando em ambientes altamente dinâmicos e incertos precisam:",
      "options": [
        "Reduzir a comunicação interdepartamental para evitar conflitos cognitivos entre especialistas.",
        "Substituir o planejamento estratégico por decisões aleatórias tomadas sem análise ambiental.",
        "Eliminar departamentos especializados e adotar uma estrutura burocrática rígida e centralizada.",
        "Combinar alto grau de especialização entre áreas com mecanismos robustos de coordenação mútua."
      ],
      "correctIndex": 3,
      "explanation": "Lawrence e Lorsch (1967) demonstraram que não há uma única estrutura organizacional ótima: ambientes turbulentos exigem forte diferenciação (departamentos com orientações técnicas e temporais próprias), mas quanto maior a diferenciação, mais sofisticados devem ser os dispositivos de integração."
    },
    {
      "id": "pot-teoria-organizacoes-e18",
      "difficulty": "medio",
      "question": "No estudo da Liderança Autêntica (Bruce Avolio, Fred Walumbwa e colegas), quais quatro componentes definem a conduta do líder autêntico?",
      "options": [
        "Autoconsciência, transparência relacional, processamento equilibrado de informações e perspectiva moral internalizada.",
        "Acomodação constante, ausência de metas, dependência afetiva e delegação sem acompanhamento.",
        "Carisma dramático, centralização decisória, controle punitivo e foco exclusivo em lucro trimestral.",
        "Obediência cega às tradições, segredo estratégico absoluto, competição interna e rigor hierárquico."
      ],
      "correctIndex": 0,
      "explanation": "A Liderança Autêntica articula quatro dimensões validadas empiricamente: autoconsciência (conhecer forças, limites e impactos nos outros), transparência relacional (comunicação aberta e genuína), processamento equilibrado (ouvir visões divergentes antes de decidir) e perspectiva moral internalizada (coerência ética)."
    },
    {
      "id": "pot-teoria-organizacoes-e19",
      "difficulty": "dificil",
      "question": "Em um hospital de alta complexidade, uma pesquisa inspirada em Amy Edmondson descobre que as equipes de enfermagem consideradas de 'melhor desempenho' reportam inicialmente MAIS erros de medicação do que equipes com baixo desempenho. Como Edmondson interpreta esse achado aparentemente paradoxal?",
      "options": [
        "A liderança autoritária reduz falhas técnicas reais ao inibir a comunicação aberta sobre quase-erros.",
        "Os formulários de notificação hospitalar não têm validade para medir qualidade assistencial.",
        "Equipes com maior segurança psicológica sentem-se seguras para relatar erros e aprender, enquanto equipes amedrontadas os escondem.",
        "As melhores equipes cometem mais falhas graves por relaxamento excessivo causado pela harmonia."
      ],
      "correctIndex": 2,
      "explanation": "No estudo seminal de Amy Edmondson (1996/1999) em unidades hospitalares, a correlação positiva entre qualidade da equipe e taxa de erros reportados revelou o viés de subnotificação: equipes com alta segurança psicológica não erravam mais, mas tinham coragem de relatar falhas abertamente, prevenindo desastres futuros."
    },
    {
      "id": "pot-teoria-organizacoes-e20",
      "difficulty": "dificil",
      "question": "Na literatura crítica sobre a Teoria do Estabelecimento de Metas (Locke & Latham), pesquisadores como Lisa Ordóñez e colegas apontaram efeitos colaterais de metas excessivamente rígidas e estreitas ('goals gone wild'). Qual risco psicossocial e ético destaca-se nessa crítica?",
      "options": [
        "Metas específicas sempre eliminam a motivação intrínseca, mesmo quando pactuadas com autonomia.",
        "Visão em túnel, negligência de dimensões não mensuradas (como qualidade e cooperação) e incentivo a condutas antiéticas.",
        "O estabelecimento de metas só funciona em tarefas criativas, fracassando em atividades operacionais.",
        "Equipes com metas claras deixam de precisar de feedback contínuo durante a execução das tarefas."
      ],
      "correctIndex": 1,
      "explanation": "Ordóñez et al. (2009) — em debate direto com Locke e Latham — alertaram que metas mal calibradas, excessivamente agressivas ou vinculadas a punições severas podem gerar visão de túnel, erosão da cooperação, redução da motivação intrínseca e fraudes para 'bater o número' a qualquer custo."
    },
    {
      "id": "pot-teoria-organizacoes-e21",
      "difficulty": "dificil",
      "question": "Na análise de Chester Barnard ('As Funções do Executivo') sobre a autoridade nas organizações, o conceito de 'zona de indiferença' (ou zona de aceitação) estabelece que a autoridade de uma ordem:",
      "options": [
        "Depende em última instância da aceitação pelo subordinado, desde que compreendida e compatível com seus valores e capacidades.",
        "Opera apenas mediante incentivos financeiros diretos, independentemente de legitimidade social.",
        "Desaparece completamente sempre que existe comunicação horizontal entre departamentos técnicos.",
        "É absoluta e automática a partir do cargo formal ocupado no topo do organograma administrativo."
      ],
      "correctIndex": 0,
      "explanation": "Chester Barnard (1938) formulou a teoria da aceitação da autoridade: uma ordem só se efetiva se for compreendida, percebida como coerente com o propósito organizacional e com o interesse pessoal, e exequível. Ordens dentro da 'zona de indiferença' são aceitas sem questionamento; fora dela, geram resistência."
    },
    {
      "id": "pot-teoria-organizacoes-e22",
      "difficulty": "dificil",
      "question": "Em processos de fusão ou aquisição entre duas empresas financeiramente complementares, por que Edgar Schein destaca o 'choque cultural' como uma das principais causas de fracasso pós-fusão?",
      "options": [
        "Porque os artefatos visíveis, como logotipos e uniformes, nunca podem ser redesenhados rapidamente.",
        "Porque a fusão altera apenas o clima organizacional imediato sem afetar práticas de liderança.",
        "Porque a legislação trabalhista proíbe a integração de departamentos com culturas distintas.",
        "Porque pressupostos básicos tácitos e conflitantes sobre poder, tempo, risco e confiança geram desconfiança e paralisia."
      ],
      "correctIndex": 3,
      "explanation": "Schein mostra que análises puramente financeiras ignoram a compatibilidade cultural: quando duas organizações com pressupostos básicos antagônicos (por exemplo, autonomia empreendedora vs. controle hierárquico rígido) se fundem sem diagnóstico cultural, surgem mal-entendidos morais, resistência e fuga de talentos."
    },
    {
      "id": "pot-teoria-organizacoes-e23",
      "difficulty": "dificil",
      "question": "No estudo do Comprometimento Organizacional (Meyer & Allen), pesquisas brasileiras e internacionais revelam que um perfil com ALTO comprometimento instrumental (de continuidade) e BAIXO comprometimento afetivo associa-se frequentemente a:",
      "options": [
        "Máxima cidadania organizacional, inovação espontânea e profundo bem-estar psicológico no cargo.",
        "Permanência por aprisionamento percebido ('ficar por falta de opção'), menor desempenho extra-papel e maior desgaste.",
        "Desligamento voluntário imediato na semana seguinte, independentemente da situação do mercado.",
        "Ausência total de estresse ocupacional, pois o trabalhador prioriza apenas a segurança financeira."
      ],
      "correctIndex": 1,
      "explanation": "Estudos sobre perfis de comprometimento (Meyer & Herscovitch; Bastos et al.) demonstram que o comprometimento de continuidade isolado — sem vínculo afetivo — gera 'permanência aprisionada': o trabalhador fica pelos custos da saída, mas apresenta menor engajamento, menor cidadania organizacional e maior vulnerabilidade ao esgotamento."
    },
    {
      "id": "pot-teoria-organizacoes-e24",
      "difficulty": "dificil",
      "question": "Ao examinar os efeitos do pagamento variável agressivo sobre tarefas criativas e complexas à luz da Teoria da Autodeterminação (Deci & Ryan), o chamado 'efeito de deslocamento' (crowding-out effect) ocorre quando:",
      "options": [
        "Recompensas extrínsecas sempre duplicam a motivação intrínseca, independentemente de como são usadas.",
        "A ausência de metas financeiras elimina qualquer interesse humano por atividades desafiadoras.",
        "Recompensas contingentes percebidas como controladoras enfraquecem a autonomia e minam a motivação intrínseca prévia.",
        "O aumento do salário-base destrói automaticamente o senso de pertencimento entre colegas de equipe."
      ],
      "correctIndex": 2,
      "explanation": "A metanálise clássica de Deci, Koestner e Ryan (1999) demonstrou que recompensas tangíveis esperadas e vinculadas de modo controlador ao desempenho podem deslocar o lócus de causalidade para fora do sujeito, reduzindo a motivação intrínseca — ao passo que reconhecimento informativo e remuneração justa preservam a autonomia."
    },
    {
      "id": "pot-teoria-organizacoes-e25",
      "difficulty": "dificil",
      "question": "Em 'Psicologia Social das Organizações', Daniel Katz e Robert Kahn destacam que sistemas sociais organizacionais sobrevivem graças à 'entropia negativa' e à 'equifinalidade'. O que significa equifinalidade nesse modelo sistêmico?",
      "options": [
        "Todas as organizações do mesmo setor precisam copiar exatamente o mesmo organograma para atingir sucesso.",
        "Cada departamento deve buscar metas isoladas e incompatíveis com o objetivo global da empresa.",
        "Todo sistema aberto caminha inevitavelmente para a desorganização máxima sem possibilidade de renovação.",
        "Uma organização pode alcançar um mesmo resultado ou estado final por diferentes caminhos e configurações iniciais."
      ],
      "correctIndex": 3,
      "explanation": "Retomando Bertalanffy, Katz e Kahn aplicam o princípio da equifinalidade às organizações: diferentemente de sistemas mecânicos fechados com uma única 'melhor maneira' (como no taylorismo), sistemas abertos podem atingir objetivos semelhantes por trajetórias, estruturas e arranjos variados."
    },
    {
      "id": "pot-teoria-organizacoes-e26",
      "difficulty": "dificil",
      "question": "Ao articular a crítica de Edgar Schein sobre pesquisas quantitativas de cultura com a metodologia qualitativa em Psicologia Organizacional, por que questionários fechados isolados costumam ser insuficientes para apreender a cultura organizacional?",
      "options": [
        "Porque captam sobretudo artefatos e valores expostos conscientes, dificilmente alcançando pressupostos básicos tácitos.",
        "Porque trabalhadores jamais respondem honestamente a instrumentos padronizados, mesmo sob anonimato.",
        "Porque a cultura organizacional muda semanalmente, invalidando qualquer coleta realizada em um semestre.",
        "Porque questionários fechados só medem indicadores financeiros e nunca avaliam comportamentos humanos."
      ],
      "correctIndex": 0,
      "explanation": "Schein argumenta que pressupostos básicos são inconscientes e tomados como óbvios pelos membros; questionários estruturados tendem a refletir o clima atual ou os valores oficialmente esposados. Decifrar a cultura profunda exige triangulação com observação participante, análise de rituais, incidentes críticos e grupos clínicos de reflexão."
    }
  ]);

  // =========================================================================
  // 4. GRUPOS OPERATIVOS, ERGONOMIA & DISPOSITIVOS (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("pot-teoria-grupos-dispositivos", [
    {
      "id": "pot-teoria-grupos-dispositivos-e01",
      "difficulty": "facil",
      "question": "Na teoria dos Grupos Operativos de Enrique Pichon-Rivière, qual é o papel técnico principal do coordenador durante as reuniões grupais?",
      "options": [
        "Atuar como copensor que auxilia o grupo a pensar, interpretando obstáculos e facilitando a comunicação.",
        "Escolher um único membro como representante oficial para falar em nome dos demais participantes.",
        "Manter silêncio absoluto durante todo o encontro, limitando-se a anotar faltas e horários.",
        "Impor soluções prontas e responder a todas as dúvidas técnicas para acelerar a conclusão da tarefa."
      ],
      "correctIndex": 0,
      "explanation": "Para Pichon-Rivière, o coordenador não é um líder autoritário nem um professor transmissor de respostas prontas, mas um 'copensor' que ajuda o grupo a explicitar o implícito, elaborar os medos básicos e superar obstáculos que bloqueiam a relação com a tarefa."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e02",
      "difficulty": "facil",
      "question": "No esquema do 'Cone Invertido' proposto por Enrique Pichon-Rivière para avaliar a dinâmica de um Grupo Operativo, o vetor 'pertinência' refere-se à capacidade do grupo de:",
      "options": [
        "Evitar qualquer divergência de opiniões para impedir o surgimento de ansiedades emocionais.",
        "Seguir cegamente um único líder carismático sem questionar as normas estabelecidas no grupo.",
        "Centrar-se na tarefa explícita e implícita, direcionando esforços para o esclarecimento de seu objetivo.",
        "Manter amizade íntima entre os membros mesmo quando ninguém discute o objetivo do encontro."
      ],
      "correctIndex": 2,
      "explanation": "No Cone Invertido (que reúne seis vetores: afiliação/pertença, cooperação, pertinência, comunicação, aprendizagem e telê), a pertinência mede o quanto o grupo consegue focar e investir produtivamente na tarefa proposta, diferenciando-se da evasão da pré-tarefa."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e03",
      "difficulty": "facil",
      "question": "Na Análise Ergonômica do Trabalho (AET) sistematizada por François Guérin e colaboradores ('Compreender o Trabalho para Transformá-lo'), qual é o ponto de partida metodológico da intervenção?",
      "options": [
        "A aplicação de testes de personalidade para identificar trabalhadores propensos a acidentes.",
        "A análise da demanda, investigando quem formula o pedido, seus interesses e os problemas reais.",
        "A elaboração prévia de um novo manual de normas sem visitar os postos reais de trabalho.",
        "A compra imediata de cadeiras ergonômicas padronizadas para todos os setores da organização."
      ],
      "correctIndex": 1,
      "explanation": "Guérin, Laville, Daniellou, Duraffourg e Kerguelen estabelecem que toda AET inicia-se pela análise e reformulação da demanda: o ergonomista dialoga com gestores, trabalhadores e representantes sindicais para compreender a origem do pedido antes de definir o recorte da análise da atividade."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e04",
      "difficulty": "facil",
      "question": "Nos Grupos Operativos de Pichon-Rivière, além dos momentos de 'pré-tarefa' e 'tarefa', qual é o terceiro momento que expressa a capacidade do grupo de planejar o futuro e transcender o aqui-e-agora?",
      "options": [
        "A estereotipia, quando os papéis se fixam definitivamente sem possibilidade de rotação.",
        "A regressão, quando o coletivo retorna aos medos básicos de ataque e perda sem elaboração.",
        "A burocratização, quando as reuniões passam a seguir atas rígidas sem troca afetiva.",
        "O projeto, quando o grupo articula estratégias e objetivos para além da situação imediata."
      ],
      "correctIndex": 3,
      "explanation": "Pichon-Rivière descreve três momentos dialéticos no funcionamento grupal: a pré-tarefa (predomínio de técnicas defensivas e evitação), a tarefa (elaboração das ansiedades e abordagem real do objeto) e o projeto (abertura para o futuro, criação de planos e ação transformadora)."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e05",
      "difficulty": "facil",
      "question": "Na Ergonomia da Atividade, como se diferenciam a 'ergonomia de correção' e a 'ergonomia de concepção'?",
      "options": [
        "A de correção escuta os trabalhadores; a de concepção dispensa completamente a participação operária.",
        "A de correção atua só em hospitais; a de concepção atua exclusivamente em linhas industriais.",
        "A de correção ajusta situações já existentes com problemas; a de concepção atua desde o projeto inicial.",
        "A de correção trata de mobiliário físico; a de concepção ocupa-se apenas de escalas salariais."
      ],
      "correctIndex": 2,
      "explanation": "A ergonomia de correção intervém sobre postos, fluxos e equipamentos já implantados que geram adoecimento ou ineficiência — sendo mais limitada e custosa. Já a ergonomia de concepção integra o conhecimento da atividade desde o desenho de novos espaços, softwares e processos."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e06",
      "difficulty": "facil",
      "question": "Nos dispositivos grupais em instituições, qual é a finalidade principal de uma 'roda de conversa' bem conduzida por um psicólogo institucional ou do trabalho?",
      "options": [
        "Promover circulação horizontal da palavra, escuta mútua e elaboração coletiva de vivências.",
        "Substituir o tratamento psiquiátrico individual de trabalhadores afastados por transtorno grave.",
        "Ministrar uma palestra verticalizada na qual apenas o especialista detém o direito de falar.",
        "Realizar avaliação individualizada de produtividade para subsidiar desligamentos no setor."
      ],
      "correctIndex": 0,
      "explanation": "Como dispositivo metodológico e interventivo, a roda de conversa desfaz a disposição frontal e hierárquica tradicional, favorecendo horizontalidade, reconhecimento das singularidades e construção compartilhada de sentidos sobre o cotidiano institucional."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e07",
      "difficulty": "facil",
      "question": "Na equipe de coordenação de um Grupo Operativo segundo Pichon-Rivière, qual é a função específica do 'observador'?",
      "options": [
        "Disputar com o coordenador a liderança das interpretações verbais durante todo o encontro.",
        "Atribuir notas individuais de participação a cada integrante ao final de cada sessão grupal.",
        "Interromper os participantes sempre que desviarem do tema para corrigir sua postura corporal.",
        "Registrar falas, silêncios, gestos e emergentes, colaborando com o coordenador na leitura do grupo."
      ],
      "correctIndex": 3,
      "explanation": "No enquadre pichoniano, a equipe técnica geralmente combina coordenador e observador (frequentemente silencioso durante o encontro ou devolvendo uma síntese ao final). O observador registra a dinâmica manifesta e latente, oferecendo apoio fundamental para a leitura pós-sessão do processo grupal."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e08",
      "difficulty": "facil",
      "question": "Em instituições de saúde, educação e assistência social, as 'assembleias institucionais' funcionam como dispositivos estratégicos de cogestão porque permitem:",
      "options": [
        "Abolir qualquer forma de contrato, horário ou divisão de responsabilidades dentro do serviço.",
        "Reunir diferentes segmentos (trabalhadores, gestores e usuários) para debater impasses e pactuar regras.",
        "Transferir todas as responsabilidades técnicas dos profissionais exclusivamente para os usuários.",
        "Ocultar conflitos estruturais por meio da aprovação automática de comunicados da diretoria."
      ],
      "correctIndex": 1,
      "explanation": "As assembleias institucionais — inspiradas na psicoterapia institucional, na socioanálise e na cogestão — criam um espaço público ampliado no qual decisões, tensões cotidianas e regras de convivência são debatidas de forma transparente e corresponsável."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e09",
      "difficulty": "facil",
      "question": "No Cone Invertido de Pichon-Rivière, a passagem da 'afiliação' para a 'pertença' indica um avanço no desenvolvimento grupal porque na pertença os membros:",
      "options": [
        "Reconhecem-se efetivamente como parte do 'nós' grupal, integrando-se de modo ativo à tarefa.",
        "Eliminam completamente suas identidades pessoais em favor da submissão cega ao coordenador.",
        "Comparecem às reuniões apenas por obrigação formal, mantendo distância afetiva do coletivo.",
        "Deixam de comunicar divergências por medo de que o grupo se dissolva imediatamente."
      ],
      "correctIndex": 0,
      "explanation": "No primeiro vetor do Cone Invertido, a afiliação representa uma aproximação inicial ainda distanciada ('estou no grupo, mas de fora'); a pertença expressa maior vínculo, identificação e compromisso com o coletivo e sua tarefa, base indispensável para a cooperação."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e10",
      "difficulty": "medio",
      "question": "Em um Grupo Operativo com professores sobre inclusão escolar, o grupo repete piadas e reclamações genéricas sobre o governo durante três encontros seguidos, evitando discutir casos concretos da própria escola. Segundo Pichon-Rivière, essa dinâmica indica:",
      "options": [
        "A consolidação plena do momento de projeto e elevada pertinência em relação à tarefa.",
        "Falta de capacidade cognitiva dos docentes para compreender a legislação educacional vigente.",
        "Fixação na pré-tarefa diante de obstáculos epistemofílicos ligados aos medos de perda e ataque.",
        "Ausência total de ansiedades básicas, demonstrando maturidade afetiva do grupo."
      ],
      "correctIndex": 2,
      "explanation": "Pichon-Rivière distingue obstáculos epistemológicos (ligados a conceitos e saberes) de obstáculos epistemofílicos (ligados aos afetos e ansiedades frente à mudança). Falar 'como se' trabalhasse sem tocar no núcleo do problema é típico da pré-tarefa defensiva, exigindo intervenção do coordenador."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e11",
      "difficulty": "medio",
      "question": "Na teoria do Grupo Operativo, por que Enrique Pichon-Rivière afirma que a saúde de um grupo se evidencia pela 'rotatividade (ou mobilidade) dos papéis' em contraste com a 'estereotipia'?",
      "options": [
        "Porque a rotatividade impede que os integrantes construam qualquer vínculo de confiança mútua.",
        "Porque a estereotipia de papéis garante maior produtividade e menos conflitos em grupos criativos.",
        "Porque todos os participantes devem ocupar simultaneamente o cargo formal de coordenador técnico.",
        "Porque papéis fixos aprisionam sujeitos (como bode expiatório permanente), enquanto papéis móveis permitem elaboração coletiva."
      ],
      "correctIndex": 3,
      "explanation": "Para Pichon-Rivière, os papéis (líder, porta-voz, bode expiatório, sabotador) resultam do interjogo entre adjudicação grupal e assunção individual. Quando um papel se cristaliza sobre uma mesma pessoa (estereotipia), o grupo se defende rigidamente; quando os papéis circulam, há plasticidade e aprendizagem."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e12",
      "difficulty": "medio",
      "question": "Na Ergonomia da Atividade (Guérin et al.), o conceito de 'variabilidade' é central para criticar o desenho taylorista de postos de trabalho porque mostra que a atividade real precisa lidar continuamente com:",
      "options": [
        "Somente oscilações de humor pessoal que devem ser eliminadas mediante controle disciplinar rigoroso.",
        "Tanto a variabilidade técnica/organizacional (incidentes, matérias-primas, picos) quanto a variabilidade humana (fadiga, idade, ritmo).",
        "Exclusivamente mudanças climáticas externas, sem relação com as diferenças entre trabalhadores.",
        "Apenas defeitos raros de máquinas importadas, já que o desempenho humano é biologicamente constante."
      ],
      "correctIndex": 1,
      "explanation": "Guérin e colaboradores destacam dois eixos indissociáveis: a variabilidade da produção (normal/sazonal e incidental/panes) e a variabilidade dos trabalhadores (interindividual — idade, experiência, estatura — e intraindividual — fadiga, sono, ritmos circadianos). O posto precisa oferecer margem de manobra para essas regulações."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e13",
      "difficulty": "medio",
      "question": "Retomando Jacob Levy Moreno, Enrique Pichon-Rivière inclui o vetor 'telê' no Cone Invertido dos Grupos Operativos. O que avalia esse vetor na dinâmica grupal?",
      "options": [
        "A distância geográfica entre a residência dos participantes e o local onde o grupo se reúne.",
        "O nível de domínio tecnológico dos membros no uso de ferramentas de videoconferência.",
        "A disposição afetiva positiva ou negativa para trabalhar com determinados colegas, moldando o clima grupal.",
        "O número de metas quantitativas entregues pelo grupo ao final de cada trimestre fiscal."
      ],
      "correctIndex": 2,
      "explanation": "No Cone Invertido, a telê refere-se à disposição de aceitação ou rejeição afetiva entre os membros do grupo (em contraste com projeções transferenciais distorcidas). Trabalhar as tensões de telê negativa ajuda a desbloquear a comunicação e viabilizar a cooperação na tarefa."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e14",
      "difficulty": "medio",
      "question": "Ao conduzir uma Análise Ergonômica do Trabalho (AET) em um centro de distribuição logística, por que a etapa de 'validação do diagnóstico' junto aos operadores é considerada tecnicamente indispensável pela escola francesa?",
      "options": [
        "Porque os trabalhadores desconhecem sua própria atividade e precisam aceitar passivamente o laudo.",
        "Porque a legislação obriga a aprovação unânime da diretoria antes de entrevistar qualquer operário.",
        "Porque os ergonomistas precisam obter assinaturas jurídicas que isentem a empresa de processos.",
        "Porque confrontar os achados com quem executa o trabalho corrige equívocos e fortalece a apropriação das mudanças."
      ],
      "correctIndex": 3,
      "explanation": "Em Guérin et al. e Wisner, o trabalhador é ator central da AET, não objeto passivo de medição. Validar observações e hipóteses diagnósticas com os coletivos de trabalho assegura precisão sobre os determinantes reais da atividade e aumenta a viabilidade das transformações propostas."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e15",
      "difficulty": "medio",
      "question": "Qual diferença metodológica fundamental distingue um 'grupo focal' de um 'grupo operativo' quando utilizados como dispositivos em Psicologia Organizacional e do Trabalho?",
      "options": [
        "O grupo focal visa prioritariamente coletar percepções sobre um tema; o grupo operativo visa elaborar ansiedades e operar transformações na tarefa.",
        "Não existe diferença técnica entre ambos, sendo termos intercambiáveis na literatura de POT.",
        "O grupo operativo proíbe o registro das falas; o grupo focal exige análise psicanalítica do inconsciente.",
        "O grupo focal exige no mínimo cem participantes; o grupo operativo funciona apenas com duas pessoas."
      ],
      "correctIndex": 0,
      "explanation": "Embora ambos usem interação grupal mediada, o grupo focal é primordialmente uma técnica de pesquisa/diagnóstico para levantar representações e opiniões sobre um foco delimitado; já o grupo operativo pichoniano é um dispositivo clínico-interventivo orientado à aprendizagem, elaboração de obstáculos e mudança."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e16",
      "difficulty": "medio",
      "question": "Na obra de Alain Wisner, o conceito de 'Antropotecnologia' foi formulado a partir da constatação ergonômica de que a transferência de fábricas e tecnologias de países industrializados para países em desenvolvimento frequentemente fracassa porque:",
      "options": [
        "As máquinas deveriam ser simplificadas ao extremo para dispensar qualquer formação técnica local.",
        "Ignora fatores geográficos, culturais, educacionais, infraestruturais e sociais do contexto receptor.",
        "A ergonomia física de dimensões antropométricas resolve sozinha todos os impasses produtivos.",
        "Os trabalhadores locais possuem menor capacidade cognitiva inata para operar máquinas modernas."
      ],
      "correctIndex": 1,
      "explanation": "Alain Wisner criou a Antropotecnologia para ampliar a ergonomia ao plano macro: uma tecnologia nunca é neutra nem autossuficiente; sua implantação segura exige considerar o tecido industrial, transporte, manutenção, língua, hábitos corporais e organização social do país onde será operada."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e17",
      "difficulty": "medio",
      "question": "Nos dispositivos de pesquisa e intervenção institucional, o 'diário de campo' (ou diário institucional, valorizado por René Lourau e Rémi Hess) distingue-se de uma ata burocrática comum porque:",
      "options": [
        "Substitui integralmente a escuta coletiva, pois dispensa o retorno ao grupo participante.",
        "Registra apenas datas, assinaturas de presença e deliberações oficiais aprovadas pela diretoria.",
        "Acolhe impressões subjetivas, estranhamentos, incidentes informais e a análise das implicações do interventor.",
        "Deve ser mantido sob segredo eterno e jamais usado para refletir sobre a condução do trabalho."
      ],
      "correctIndex": 2,
      "explanation": "O diário de campo/institucional é um dispositivo reflexivo de escrita contínua que registra o 'fora-texto' das intervenções: afetos, corredores, silêncios, surpresas e implicações do psicólogo — material valioso para elaborar analisadores e qualificar a restituição."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e18",
      "difficulty": "medio",
      "question": "Na teoria de Enrique Pichon-Rivière, a 'adaptação ativa à realidade' — critério central de saúde mental em grupos e instituições — diferencia-se da 'adaptação passiva' porque:",
      "options": [
        "Na adaptação ativa o sujeito transforma a realidade ao mesmo tempo em que se transforma na interação dialética.",
        "A adaptação ativa dispensa o diálogo grupal, baseando-se no ajuste individual às expectativas da chefia.",
        "A adaptação passiva promove criatividade coletiva, enquanto a ativa gera isolamento defensivo.",
        "Na adaptação ativa o sujeito conforma-se silenciosamente às normas para evitar conflitos internos."
      ],
      "correctIndex": 0,
      "explanation": "Pichon-Rivière recusa igualar saúde mental a conformismo (adaptação passiva/alienada). Na adaptação ativa, sujeito e grupo mantêm relação dialética e crítica com o meio: apropriam-se instrumentalmente da realidade para modificá-la e, nesse processo, modificam seus próprios esquemas referenciais."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e19",
      "difficulty": "dificil",
      "question": "Na psicologia social de Enrique Pichon-Rivière, o conceito de 'vínculo' é definido como uma estrutura complexa 'bicorporal e tripessoal'. Por que um vínculo entre duas pessoas reais é considerado tripessoal?",
      "options": [
        "Porque o coordenador precisa intermediar fisicamente todas as conversas entre dois colegas.",
        "Porque toda relação interpessoal envolve dois corpos concretos, mas é mediada por um terceiro internalizado (modelos, normas, figuras do mundo interno).",
        "Porque todo grupo operativo exige exatamente três participantes por sessão para funcionar.",
        "Porque a legislação institucional exige sempre a presença de uma testemunha neutra nos diálogos."
      ],
      "correctIndex": 1,
      "explanation": "Pichon-Rivière formula a Teoria do Vínculo em diálogo crítico com a psicanálise de objeto: embora envolva dois corpos no plano concreto (bicorporal), todo vínculo é atravessado pelo 'terceiro' (cultura, instituições, figuras internalizadas e o grupo interno), tornando-o sempre tripessoal e social."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e20",
      "difficulty": "dificil",
      "question": "Em projetos de Ergonomia de Concepção participativa (François Daniellou), como o ergonomista consegue antecipar dificuldades de uma 'atividade futura provável' em uma fábrica ou software que ainda não existe fisicamente?",
      "options": [
        "Copiando literalmente o projeto de outro país sem testar cenários de incidentes e variabilidade.",
        "Aguardando a inauguração definitiva do sistema para só então observar acidentes e retrabalhos.",
        "Aplicando equações biomecânicas teóricas isoladas sem consultar operadores de unidades similares.",
        "Analisando situações de referência existentes e realizando simulações organizacionais e técnicas com trabalhadores."
      ],
      "correctIndex": 3,
      "explanation": "Daniellou desenvolveu a metodologia da análise da atividade futura na ergonomia de concepção: estudam-se 'situações de ação características' em instalações de referência semelhantes e promovem-se simulações (maquetes, protótipos, cenários de falha) com futuros usuários para construir o caderno de encargos."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e21",
      "difficulty": "dificil",
      "question": "Na intervenção psicossociológica francesa (André Lévy, Eugène Enriquez e Jacqueline Barus-Michel), qual é o eixo metodológico que orienta a escuta de um coletivo institucional em crise?",
      "options": [
        "Sustentar dispositivos de palavra que permitam simbolizar conflitos, desejos, ideais e relações de poder na demanda.",
        "Substituir as lideranças formais pelo psicossociólogo até que os indicadores financeiros se recuperem.",
        "Aplicar um pacote padronizado de técnicas motivacionais sem investigar a história singular do grupo.",
        "Focar exclusivamente em variáveis ergonômicas de iluminação e ruído, desconsiderando o imaginário social."
      ],
      "correctIndex": 0,
      "explanation": "A psicossociologia clínica (Enriquez, Lévy, Barus-Michel) concebe a organização como espaço atravessado pelo simbólico, pelo imaginário e pelo poder. A intervenção busca criar dispositivos clínicos que devolvam aos sujeitos capacidade de elaboração, simbolização e ação coletiva diante de crises de sentido."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e22",
      "difficulty": "dificil",
      "question": "Em um Grupo Operativo hospitalar, uma técnica de enfermagem recém-chegada pergunta, com a voz embargada, se 'alguém aqui já sentiu vontade de desistir depois de perder um paciente jovem', enquanto o restante do grupo se cala abruptamente. Segundo Pichon-Rivière, como o coordenador deve ler e manejar esse emergente?",
      "options": [
        "Interpretar o episódio como fragilidade individual da novata e encaminhá-la imediatamente para licença.",
        "Mudar rapidamente de assunto para evitar que o sofrimento emocional atrapalhe a pauta técnica do dia.",
        "Reconhecer a fala como expressão de porta-voz de uma angústia latente do coletivo e devolvê-la para elaboração grupal.",
        "Repreender o grupo pelo silêncio e obrigar cada participante, por ordem alfabética, a relatar um trauma."
      ],
      "correctIndex": 2,
      "explanation": "Na leitura pichoniana, o emergente enunciado pela porta-voz condensa a interseção entre sua história singular (verticalidade) e a dor silenciada do coletivo (horizontalidade). O coordenador acolhe a fala sem individualizá-la como 'defeito', convidando o grupo a reconhecer e elaborar essa ansiedade compartilhada."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e23",
      "difficulty": "dificil",
      "question": "Na Ergonomia da Atividade (Guérin et al.), o conceito de 'margem de manobra' descreve um requisito fundamental para preservar simultaneamente a saúde do trabalhador e a qualidade produtiva. O que acontece quando a organização reduz drasticamente essa margem?",
      "options": [
        "A cooperação espontânea entre operadores aumenta por não haver mais necessidade de escolhas técnicas.",
        "A variabilidade incidental da produção desaparece automaticamente graças ao controle rígido do tempo.",
        "Os trabalhadores desenvolvem modos operatórios mais variados e conseguem prevenir facilmente a fadiga.",
        "Ficam bloqueadas as estratégias de regulação diante dos imprevistos, elevando a sobrecarga, os erros e o adoecimento."
      ],
      "correctIndex": 3,
      "explanation": "A margem de manobra (espaço de autonomia temporal, técnica e coletiva para ajustar modos operatórios) é o que permite ao trabalhador regular sua carga de trabalho frente às variabilidades. Sem margem de manobra, o operador não consegue compensar incidentes nem fadiga, precipitando LER/DORT, erros e esgotamento."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e24",
      "difficulty": "dificil",
      "question": "Ao articular a dialética em espiral da aprendizagem em Pichon-Rivière com a noção de 'ECRO grupal', como se transforma o esquema referencial ao longo de um Grupo Operativo bem-sucedido?",
      "options": [
        "O ECRO grupal permanece imutável do primeiro ao último encontro, garantindo estabilidade contra ansiedades.",
        "A partir da heterogeneidade de ECROs individuais, o grupo constrói um ECRO comum mais plástico, superando rigidez prévia.",
        "Os membros abandonam todos os seus saberes prévios para adotar literalmente o ECRO pessoal do coordenador.",
        "A homogeneidade inicial absoluta entre os membros é requisito obrigatório para que haja aprendizagem grupal."
      ],
      "correctIndex": 1,
      "explanation": "Pichon-Rivière formula a lei básica da dinâmica operativa: 'quanto maior a heterogeneidade dos membros e maior a homogeneidade na tarefa, maior a produtividade'. Do confronto comunicacional entre ECROs individuais nasce, em espiral dialética, um ECRO grupal compartilhado e aberto a novas revisões."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e25",
      "difficulty": "dificil",
      "question": "Na comparação entre a Ergonomia clássica norte-americana ('Human Factors') e a Ergonomia da Atividade franco-belga (Wisner, Guérin, Daniellou), qual distinção epistemológica e metodológica é mais precisa?",
      "options": [
        "Ambas adotam exatamente o mesmo método de cronometragem taylorista para definir o tempo padrão ideal.",
        "A escola franco-belga rejeita qualquer dado fisiológico; a norte-americana rejeita estudos de laboratório.",
        "A tradição 'Human Factors' privilegia modelos laboratoriais e padrões universais homem-máquina; a Ergonomia da Atividade foca a análise situada da atividade real no contexto de trabalho.",
        "A escola norte-americana originou-se dos sindicatos fabris europeus; a franco-belga nasceu exclusivamente na aviação militar."
      ],
      "correctIndex": 2,
      "explanation": "Enquanto a tradição anglo-saxônica de Human Factors desenvolveu-se fortemente a partir de estudos experimentais de laboratório sobre desempenho humano, displays e antropometria, a Ergonomia da Atividade franco-belga estruturou-se na análise de campo do trabalho real, da distância prescrito/real e das regulações situadas."
    },
    {
      "id": "pot-teoria-grupos-dispositivos-e26",
      "difficulty": "dificil",
      "question": "Ao coordenar oficinas e dispositivos de intervenção institucional com equipes multiprofissionais de um serviço público precarizado, qual erro técnico compromete mais gravemente a potência transformadora do dispositivo?",
      "options": [
        "Utilizar recursos disparadores (como mapas de processo ou casos reais) para estimular a palavra coletiva.",
        "Registrar impasses e tensões institucionais para trabalhá-los na restituição junto ao coletivo.",
        "Pactuar previamente objetivos, sigilo, horários e forma de devolutiva com os participantes.",
        "Transformar o dispositivo em mera válvula de escape catártica sem conexão com instâncias de decisão ou pactuação de mudanças."
      ],
      "correctIndex": 3,
      "explanation": "Dispositivos grupais (rodas, oficinas, grupos operativos) perdem potência instituinte e geram frustração quando operam apenas como 'espaços de desabafo' desconectados de governança e transformação concreta. É essencial articular escuta coletiva com construção de encaminhamentos e corresponsabilização institucional."
    }
  ]);

  // =========================================================================
  // 5. SELECAO, AVALIACAO DE DESEMPENHO & T&D (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("pot-problema-gestao", [
    {
      "id": "pot-problema-gestao-e01",
      "difficulty": "facil",
      "question": "Na etapa de Análise de Cargos em Psicologia Organizacional, qual é a diferença técnica entre 'descrição do cargo' e 'especificação do cargo'?",
      "options": [
        "A descrição aplica-se somente a cargos operacionais; a especificação aplica-se apenas à alta diretoria executiva.",
        "A descrição lista apenas o salário e os benefícios financeiros; a especificação define o organograma geral da empresa.",
        "A descrição detalha tarefas, responsabilidades e condições da função; a especificação define os requisitos e competências do ocupante.",
        "A descrição é feita após a contratação do profissional; a especificação é dispensável em processos seletivos formais."
      ],
      "correctIndex": 2,
      "explanation": "Na análise de cargos (Zanelli, Borges-Andrade & Bastos), a descrição do cargo enfoca o trabalho em si (o que se faz, como, por que e em que contexto), enquanto a especificação traduz essas exigências nos conhecimentos, habilidades, atitudes e qualificações requeridos do ocupante."
    },
    {
      "id": "pot-problema-gestao-e02",
      "difficulty": "facil",
      "question": "Em Recrutamento e Seleção, a técnica denominada 'amostra de trabalho' (work sample test) caracteriza-se por:",
      "options": [
        "Solicitar cartas de recomendação informais de familiares e amigos próximos do candidato.",
        "Avaliar exclusivamente o histórico escolar de ensino médio como preditor único de desempenho.",
        "Aplicar um questionário genérico de personalidade sem relação direta com a rotina do cargo.",
        "Solicitar ao candidato a execução prática de uma tarefa representativa e padronizada do trabalho real."
      ],
      "correctIndex": 3,
      "explanation": "As amostras de trabalho colocam o candidato diante de simulações padronizadas de atividades centrais da função (como programar um código, redigir um parecer técnico ou operar um equipamento). Metanálises clássicas (Schmidt & Hunter) destacam sua elevada validade preditiva."
    },
    {
      "id": "pot-problema-gestao-e03",
      "difficulty": "facil",
      "question": "Na Avaliação de Desempenho, qual modalidade combina especificamente a autoavaliação do colaborador com a avaliação realizada pelo seu gestor imediato, promovendo diálogo bilateral sobre entregas e desenvolvimento?",
      "options": [
        "Avaliação 180 graus, focada na comparação estruturada entre a visão do colaborador e a da chefia.",
        "Avaliação 360 graus, que exige necessariamente a participação de clientes externos e fornecedores.",
        "Avaliação unidimensional fechada, em que apenas o departamento financeiro atribui notas.",
        "Avaliação de escolha forçada, na qual o gestor marca frases sem conversar com o avaliado."
      ],
      "correctIndex": 0,
      "explanation": "A Avaliação 180° articula duas perspectivas centrais — autoavaliação e avaliação do gestor imediato —, reduzindo a unilateralidade da avaliação tradicional (90°) e preparando a organização para culturas de feedback antes de eventual adoção de modelos 360°."
    },
    {
      "id": "pot-problema-gestao-e04",
      "difficulty": "facil",
      "question": "No Levantamento de Necessidades de Treinamento (LNT), a literatura clássica de T&D (Goldstein; Borges-Andrade) recomenda diagnosticar lacunas em três níveis complementares. Quais são esses três níveis?",
      "options": [
        "Nível salarial, nível sindical e nível publicitário da marca empregadora.",
        "Análise organizacional, análise das tarefas (ou operações) e análise das pessoas.",
        "Nível arquitetônico, nível contábil e nível tributário da organização.",
        "Nível inconsciente, nível transferencial e nível psicopatológico individual."
      ],
      "correctIndex": 1,
      "explanation": "O diagnóstico clássico de LNT integra três planos: análise organizacional (estratégia, cultura e recursos), análise das tarefas (competências exigidas para o desempenho eficaz) e análise das pessoas (quem apresenta lacunas de desempenho que demandam aprendizagem)."
    },
    {
      "id": "pot-problema-gestao-e05",
      "difficulty": "facil",
      "question": "Em Avaliação de Desempenho, o viés conhecido como 'efeito horn' (ou efeito chifre) ocorre quando o avaliador:",
      "options": [
        "Atribui notas máximas a todos os colaboradores da equipe para evitar conversas difíceis de feedback.",
        "Avalia positivamente todas as competências do funcionário devido a um único acerto recente de destaque.",
        "Concentra todas as pontuações no ponto médio da escala por insegurança ou falta de observação.",
        "Permite que uma única característica ou falha negativa contamine desfavoravelmente todas as demais dimensões avaliadas."
      ],
      "correctIndex": 3,
      "explanation": "O efeito horn (chifre) é o inverso do efeito halo: uma impressão negativa isolada — como um atraso pontual ou um desacordo em reunião — generaliza-se indevidamente e rebaixa a avaliação de competências técnicas totalmente independentes."
    },
    {
      "id": "pot-problema-gestao-e06",
      "difficulty": "facil",
      "question": "Nos programas de Treinamento e Desenvolvimento voltados a adultos no trabalho, a 'Andragogia' (sistematizada por Malcolm Knowles) destaca que aprendizes adultos engajam-se melhor quando o treinamento:",
      "options": [
        "Valoriza sua experiência prévia, explicita a relevância prática imediata e estimula participação ativa.",
        "Aplica provas punitivas de memorização literal sem espaço para debate ou aplicação em casos reais.",
        "Trata os trabalhadores como tábulas rasas dependentes de controle rígido pelo instrutor.",
        "Reproduz aulas expositivas longas e passivas desconectadas dos problemas cotidianos do cargo."
      ],
      "correctIndex": 0,
      "explanation": "Malcolm Knowles formulou princípios andragógicos centrais para T&D: adultos precisam compreender o porquê de aprender, trazem repertório prévio valioso, orientam-se pela resolução de problemas concretos e respondem melhor a metodologias ativas e autônomas."
    },
    {
      "id": "pot-problema-gestao-e07",
      "difficulty": "facil",
      "question": "Em processos seletivos, a prática chamada 'apresentação realista do cargo' (Realistic Job Preview — RJP) consiste em:",
      "options": [
        "Omitir informações sobre jornada, metas e dificuldades da rotina até o término do período de experiência.",
        "Aplicar dinâmicas competitivas surpresa sem explicar os critérios avaliativos aos candidatos.",
        "Informar de maneira honesta tanto os atrativos quanto os desafios reais da função antes da contratação.",
        "Exaltar apenas os benefícios e promessas ideais da empresa para atrair o maior número de inscritos."
      ],
      "correctIndex": 2,
      "explanation": "Estudos empíricos em POT demonstram que a Realistic Job Preview (RJP) alinha expectativas previamente, permitindo autosseleção consciente e reduzindo significativamente o choque de realidade e a rotatividade precoce após a admissão."
    },
    {
      "id": "pot-problema-gestao-e08",
      "difficulty": "facil",
      "question": "Na gestão do desempenho, o Plano de Desenvolvimento Individual (PDI) cumpre adequadamente seu papel técnico quando é estruturado como:",
      "options": [
        "Uma advertência formal arquivada pelo departamento jurídico para justificar demissão por justa causa.",
        "Um acordo coconstruído com metas de aprendizagem específicas, ações concretas, recursos e acompanhamento.",
        "Um formulário burocrático preenchido apenas pelo RH sem participação ou ciência do colaborador.",
        "Uma lista genérica de adjetivos pessoais ('ser mais proativo') sem ações, prazos nem apoio do gestor."
      ],
      "correctIndex": 1,
      "explanation": "O PDI transforma o diagnóstico da avaliação de desempenho em desenvolvimento concreto: deve ser pactuado entre gestor e profissional, combinando objetivos claros, ações práticas no trabalho (70-20-10), prazos realistas e suporte contínuo."
    },
    {
      "id": "pot-problema-gestao-e09",
      "difficulty": "facil",
      "question": "No contexto da Avaliação Psicológica aplicada à Seleção de Pessoas no Brasil (Resoluções CFP nº 09/2018 e nº 31/2022), a consulta ao SATEPSI é obrigatória para verificar se:",
      "options": [
        "O teste psicológico escolhido possui parecer favorável vigente quanto às suas qualidades psicométricas.",
        "O candidato já participou de outros processos seletivos em empresas concorrentes no último ano.",
        "A empresa está dispensada de oferecer entrevista devolutiva caso o candidato não seja aprovado.",
        "O gestor solicitante da vaga possui diploma universitário para aplicar e corrigir testes projetivos."
      ],
      "correctIndex": 0,
      "explanation": "O Sistema de Avaliação de Testes Psicológicos (SATEPSI) do Conselho Federal de Psicologia certifica os requisitos técnico-científicos mínimos (validade, precisão, normatização) dos testes psicológicos. O uso de testes com parecer desfavorável ou não avaliados constitui falta ética."
    },
    {
      "id": "pot-problema-gestao-e10",
      "difficulty": "medio",
      "question": "Ao estruturar um processo de seleção para gerentes de projetos, a psicóloga combina simulação de negociação, exercício de 'caixa de entrada' (in-basket), estudo de caso e entrevista comportamental, conduzidos por múltiplos avaliadores treinados. Essa metodologia é denominada:",
      "options": [
        "Triagem curricular automatizada por palavras-chave isoladas.",
        "Avaliação de escolha forçada unidimensional aplicada em massa.",
        "Entrevista livre não diretiva baseada na intuição clínica do recrutador.",
        "Centro de Avaliação (Assessment Center), reconhecido pela triangulação de múltiplas técnicas e observadores."
      ],
      "correctIndex": 3,
      "explanation": "O Assessment Center integra múltiplas simulações situacionais (in-basket, role-play, discussão em grupo, estudo de caso) avaliadas por diversos observadores calibrados sobre critérios comportamentais explícitos, reduzindo vieses individuais e ampliando a validade preditiva."
    },
    {
      "id": "pot-problema-gestao-e11",
      "difficulty": "medio",
      "question": "Na Avaliação de Desempenho, um gestor elogia excessivamente todos os membros do time com notas máximas para manter popularidade; outro, recém-saído de uma avaliação de um analista excepcional, dá nota injustamente baixa ao candidato seguinte que teve desempenho mediano. Esses dois erros avaliativos são, respectivamente:",
      "options": [
        "Viés de recência e erro de rigor excessivo (severidade).",
        "Erro de leniência (complacência) e erro de contraste.",
        "Efeito horn e viés de semelhança interpessoal.",
        "Efeito de primazia e viés de tendência central."
      ],
      "correctIndex": 1,
      "explanation": "O erro de leniência consiste em atribuir avaliações sistematicamente benevolentes acima do desempenho real; já o erro de contraste ocorre quando o avaliador julga um profissional comparando-o imediatamente ao desempenho extremo do avaliado anterior, em vez de usar o padrão objetivo do cargo."
    },
    {
      "id": "pot-problema-gestao-e12",
      "difficulty": "medio",
      "question": "Para reduzir ambiguidades subjetivas das escalas gráficas tradicionais (como 'bom', 'regular' ou 'ótimo'), a Psicologia Organizacional desenvolveu as Escalas Ancoradas Comportamentalmente (BARS). Qual é o principal diferencial técnico das BARS?",
      "options": [
        "Eliminam a necessidade de feedback, pois geram uma nota secreta usada apenas pelo setor financeiro.",
        "Substituem critérios ligados ao trabalho por adjetivos amplos de personalidade e temperamento.",
        "Associam cada ponto da escala a exemplos concretos e observáveis de comportamentos críticos do cargo.",
        "Exigem que o gestor classifique obrigatoriamente 20% da equipe como insatisfatória a cada semestre."
      ],
      "correctIndex": 2,
      "explanation": "As BARS (Behaviorally Anchored Rating Scales) são construídas com base na técnica dos incidentes críticos: cada nível numérico da escala é ancorado em descrições comportamentais específicas do cargo, aumentando a fidedignidade entre avaliadores e a qualidade do feedback."
    },
    {
      "id": "pot-problema-gestao-e13",
      "difficulty": "medio",
      "question": "Ao avaliar programas de T&D para além do modelo de quatro níveis de Donald Kirkpatrick, Jack Phillips propôs a inclusão de um quinto nível avaliativo. O que busca mensurar esse 5º nível?",
      "options": [
        "O grau de retenção teórica obtido em questionários de múltipla escolha aplicados no último dia do curso.",
        "A percepção informal do instrutor sobre a simpatia e a pontualidade dos treinandos durante as oficinas.",
        "A reação emocional imediata dos participantes quanto à infraestrutura física e ao lanche da sala de aula.",
        "O Retorno sobre Investimento (ROI), comparando monetariamente os benefícios líquidos gerados ao custo total do treinamento."
      ],
      "correctIndex": 3,
      "explanation": "Jack Phillips expandiu o modelo de Kirkpatrick (Reação, Aprendizagem, Comportamento e Resultados) acrescentando o 5º nível: ROI (Return on Investment), que busca isolar os efeitos do treinamento, convertê-los em valor monetário e confrontá-los com os custos totais do programa."
    },
    {
      "id": "pot-problema-gestao-e14",
      "difficulty": "medio",
      "question": "Na seleção por competências, o que caracteriza a 'validade preditiva' (uma forma de validade relacionada a critério) de um procedimento seletivo?",
      "options": [
        "A rapidez operacional com que o sistema informatizado descarta currículos recebidos em massa.",
        "A capacidade empírica de os escores obtidos na seleção preverem o desempenho futuro real no cargo.",
        "A aparência atrativa das perguntas aos olhos dos candidatos durante a entrevista inicial.",
        "A concordância entre dois recrutadores sobre o estilo de vestimenta adequado ao ambiente corporativo."
      ],
      "correctIndex": 1,
      "explanation": "A validade preditiva verifica a correlação estatística entre os resultados dos preditores usados na seleção (entrevistas estruturadas, testes cognitivos, amostras de trabalho) e medidas confiáveis de desempenho futuro no trabalho (critérios), sendo o padrão-ouro de eficácia seletiva."
    },
    {
      "id": "pot-problema-gestao-e15",
      "difficulty": "medio",
      "question": "No Modelo de Avaliação Integrado e Somativo (MAIS), desenvolvido no Brasil por Jairo Eduardo Borges-Andrade para sistemas de TD&E, por que o componente 'Ambiente' (subdividido em necessidades, suporte, disseminação e efeitos em longo prazo) é tão central?",
      "options": [
        "Porque evidencia que fatores contextuais — como suporte da chefia, dos pares e recursos — condicionam a transferência ao trabalho.",
        "Porque demonstra que a qualidade do instrutor e dos slides determina sozinha 100% do impacto no cargo.",
        "Porque dispensa o levantamento de necessidades prévias quando o curso é oferecido em plataforma digital.",
        "Porque restringe a avaliação de treinamentos às variáveis físicas de ventilação e acústica da sala."
      ],
      "correctIndex": 0,
      "explanation": "O modelo MAIS (Borges-Andrade) e os estudos de Gardênia Abbad mostram que um excelente desenho instrucional não basta: o suporte à transferência (psicossocial — incentivo da chefia e abertura dos colegas — e material — ferramentas e tempo) é um dos maiores preditores de impacto real no trabalho."
    },
    {
      "id": "pot-problema-gestao-e16",
      "difficulty": "medio",
      "question": "Durante a análise de cargos de uma equipe de atendimento de emergências médicas, o psicólogo pede a profissionais experientes que relatem episódios específicos em que ações concretas levaram a desfechos altamente bem-sucedidos ou gravemente falhos. Essa metodologia clássica, criada por John Flanagan, denomina-se:",
      "options": [
        "Análise fatorial confirmatória de traços de personalidade.",
        "Técnica da distribuição forçada de desempenho anual.",
        "Técnica dos Incidentes Críticos, fundamental para mapear comportamentos decisivos do cargo.",
        "Método de escalonamento simples por ordem de antiguidade."
      ],
      "correctIndex": 2,
      "explanation": "Desenvolvida por John Flanagan (1954), a Técnica dos Incidentes Críticos coleta relatos detalhados de comportamentos reais decisivos para o sucesso ou fracasso na função, servindo de base rigorosa para descrições de cargo, entrevistas comportamentais, BARS e LNT."
    },
    {
      "id": "pot-problema-gestao-e17",
      "difficulty": "medio",
      "question": "Ao conduzir uma dinâmica de grupo em processo seletivo, qual prática compromete tanto a ética profissional quanto a validade técnica do procedimento?",
      "options": [
        "Definir previamente comportamentos observáveis alinhados ao perfil profissiográfico da vaga.",
        "Submeter candidatos a provas constrangedoras, infantis ou sem relação com as competências reais do cargo.",
        "Garantir acessibilidade comunicacional e física para todos os participantes convocados.",
        "Explicar claramente as regras, o tempo disponível e o objetivo da atividade antes de iniciá-la."
      ],
      "correctIndex": 1,
      "explanation": "Dinâmicas de grupo só têm legitimidade técnica e ética quando simulam situações vinculadas às competências do cargo, usam roteiros claros de observação e preservam a dignidade dos participantes. Jogos vexatórios ou 'pegadinhas psicológicas' violam o Código de Ética do CFP e têm validade nula."
    },
    {
      "id": "pot-problema-gestao-e18",
      "difficulty": "medio",
      "question": "Na gestão do conhecimento e aprendizagem organizacional, o modelo SECI de Ikujiro Nonaka e Hirotaka Takeuchi destaca a conversão contínua entre dois tipos de conhecimento. Qual é a diferença entre 'conhecimento tácito' e 'conhecimento explícito'?",
      "options": [
        "O tácito é pessoal, experiencial e difícil de formalizar; o explícito é codificável, sistematizado e transmissível em documentos.",
        "O tácito pertence apenas à alta diretoria; o explícito pertence exclusivamente aos recém-contratados.",
        "Ambos significam informações públicas disponíveis em cursos externos de curta duração.",
        "O tácito está sempre registrado em manuais escritos; o explícito existe apenas na intuição inconsciente."
      ],
      "correctIndex": 0,
      "explanation": "Nonaka e Takeuchi descrevem a espiral do conhecimento (Socialização, Externalização, Combinação e Internalização) a partir da interação entre conhecimento tácito (enraizado na prática, modelos mentais e experiência) e explícito (articulado em códigos, procedimentos e bases documentais)."
    },
    {
      "id": "pot-problema-gestao-e19",
      "difficulty": "dificil",
      "question": "Uma grande varejista adota um software de inteligência artificial (ATS) treinado com os perfis de seus gerentes contratados nos últimos 15 anos para triar automaticamente currículos. Sem que o RH perceba, o algoritmo passa a pontuar negativamente candidatas mulheres e egressos de universidades periféricas. À luz da Psicologia Organizacional e da ética na seleção, esse caso ilustra:",
      "options": [
        "Aplicação correta da seleção às cegas prevista nas diretrizes do Conselho Federal de Psicologia.",
        "Aumento legítimo da validade preditiva, pois dados históricos sempre refletem mérito puro.",
        "Neutralidade matemática garantida pela automação, dispensando auditoria humana de validade.",
        "Reprodução algorítmica de vieses históricos (impacto adverso), exigindo auditoria de equidade e revisão de critérios."
      ],
      "correctIndex": 3,
      "explanation": "Sistemas de triagem algorítmica treinados em históricos organizacionais enviesados cristalizam desigualdades passadas sob aparência de objetividade, gerando impacto adverso discriminatório. O psicólogo deve auditar validade, transparência, critérios relacionados ao cargo e equidade em ferramentas de IA."
    },
    {
      "id": "pot-problema-gestao-e20",
      "difficulty": "dificil",
      "question": "Na literatura especializada sobre Avaliação de Desempenho, por que diversos pesquisadores alertam para a tensão estrutural quando o mesmo ciclo avaliativo tenta cumprir simultaneamente finalidade administrativa (bônus, promoção, demissão) e finalidade desenvolvimental (escuta de fragilidades e PDI)?",
      "options": [
        "Porque a finalidade administrativa dispensa critérios claros, enquanto a desenvolvimental exige notas secretas.",
        "Porque gestores não conseguem utilizar escalas numéricas quando existem metas anuais de carreira.",
        "Porque o risco de perda financeira ou punição induz defensividade e ocultação de lacunas, bloqueando o diálogo honesto de aprendizagem.",
        "Porque trabalhadores só aceitam receber feedback de desenvolvimento quando ameaçados de demissão imediata."
      ],
      "correctIndex": 2,
      "explanation": "Desde os estudos clássicos de Herbert Meyer e colaboradores até a literatura contemporânea de gestão de desempenho, evidencia-se que mesclar na mesma conversa decisões salariais/punitivas e desenvolvimento induz postura defensiva no avaliado. Separar rituais de desenvolvimento contínuo e decisões administrativas qualifica ambos."
    },
    {
      "id": "pot-problema-gestao-e21",
      "difficulty": "dificil",
      "question": "Em um projeto de Avaliação Psicológica para seleção de condutores de veículos pesados, um consultor aplica apenas um teste projetivo isolado sem consultar o perfil profissiográfico, utilizando normas desatualizadas de 1998. À luz da Resolução CFP nº 31/2022 e da psicometria em POT, quais falhas técnicas e éticas graves ocorreram?",
      "options": [
        "Violação do uso de múltiplas fontes fundamentais, ausência de vinculação ao cargo e emprego de normas vencidas fora do prazo do SATEPSI.",
        "Apenas uma infração administrativa leve, já que testes projetivos dispensam atualização normativa periódica.",
        "Nenhuma irregularidade técnica, pois a Resolução CFP nº 31/2022 aplica-se apenas à psicologia clínica hospitalar.",
        "Erro restrito à escolha do local físico da aplicação, visto que um único instrumento basta para decisões seletivas."
      ],
      "correctIndex": 0,
      "explanation": "A Resolução CFP nº 31/2022 exige fundamentação científica, vinculação à demanda/cargo, integração de fontes fundamentais (incluindo testes com parecer favorável no SATEPSI, cujos estudos normativos valem por até 15 anos e estudos de validade/precisão por até 20 anos) e recusa de decisões baseadas em instrumento isolado desatualizado."
    },
    {
      "id": "pot-problema-gestao-e22",
      "difficulty": "dificil",
      "question": "Uma empresa institui o sistema de 'distribuição forçada' (forced ranking ou curva de Bell rígida) na avaliação de desempenho, obrigando cada gerente a classificar anualmente 10% de sua equipe na faixa inferior para desligamento, mesmo em times de alto desempenho. Qual consequência psicossocial e técnica é amplamente documentada na pesquisa em POT?",
      "options": [
        "Eliminação completa de todos os vieses avaliativos, como halo, leniência e favoritismo gerencial.",
        "Sabotagem da colaboração, percepção de injustiça procedimental, distorção de notas e saída de bons profissionais.",
        "Elevação duradoura da cooperação entre pares e da segurança psicológica no compartilhamento de erros.",
        "Garantia estatística de que os 10% pior avaliados de qualquer equipe pequena são tecnicamente incompetentes."
      ],
      "correctIndex": 1,
      "explanation": "Embora historicamente popularizada para combater a leniência, a distribuição forçada falha estatisticamente em equipes pequenas e selecionadas, penaliza a cooperação (visto que ajudar colegas reduz a própria posição relativa), gera forte injustiça percebida e destrói a confiança nas equipes."
    },
    {
      "id": "pot-problema-gestao-e23",
      "difficulty": "dificil",
      "question": "Nos estudos metanalíticos clássicos de Frank Schmidt e John Hunter sobre métodos de seleção de pessoal, qual combinação de procedimentos apresenta historicamente a maior validade preditiva incremental para o desempenho no trabalho?",
      "options": [
        "Verificação de referências informais combinada apenas à idade cronológica e anos de escolaridade.",
        "Análise grafológica combinada a entrevista livre não estruturada e tempo de experiência isolado.",
        "Dinâmicas lúdicas sem roteiro combinadas à primeira impressão intuitiva do gestor contratante.",
        "Avaliação de habilidades cognitivas relevantes combinada a entrevistas estruturadas, amostras de trabalho ou testes de integridade/conscienciosidade."
      ],
      "correctIndex": 3,
      "explanation": "As metanálises de Schmidt e Hunter (1998; atualizações posteriores de Sackett et al., 2022) demonstraram que entrevistas comportamentais estruturadas, amostras de trabalho (work samples), testes de conhecimento do trabalho e medidas válidas de habilidade cognitiva e conscienciosidade apresentam as mais altas validades preditivas, especialmente quando combinadas com rigor."
    },
    {
      "id": "pot-problema-gestao-e24",
      "difficulty": "dificil",
      "question": "Em um programa de Treinamento de Lideranças, os participantes aprendem técnicas de comunicação assertiva em sala, mas ao retornarem às agências voltam em duas semanas ao estilo autoritário anterior porque seus diretores regionais continuam cobrando metas com gritos e premiando apenas resultados de curto prazo. Na literatura brasileira de TD&E (Abbad; Borges-Andrade), esse fenômeno exemplifica falha em:",
      "options": [
        "Reação inicial ao instrutor, demonstrando que o material didático era teoricamente incorreto.",
        "Validade de conteúdo das provas teóricas aplicadas imediatamente ao final do módulo presencial.",
        "Transferência de treinamento em amplitude devido à ausência de suporte psicossocial e alinhamento das contingências organizacionais.",
        "Capacidade intelectual dos gerentes de agência para compreender conceitos básicos de liderança."
      ],
      "correctIndex": 2,
      "explanation": "Mesmo com elevada aprendizagem em sala, a transferência de treinamento (aplicação duradoura e generalizada no cargo) depende criticamente do suporte à transferência e da coerência das práticas gerenciais superiores. Quando o ambiente pune ou ignora o novo comportamento, ocorre rápida extinção do aprendizado."
    },
    {
      "id": "pot-problema-gestao-e25",
      "difficulty": "dificil",
      "question": "Ao diferenciar 'transferência próxima' (near transfer) de 'transferência distante' (far transfer) no desenho instrucional de programas de T&D, qual estratégia pedagógica é mais adequada para promover transferência distante em cargos complexos?",
      "options": [
        "Eliminar qualquer discussão sobre exceções e falhas para manter a instrução simples e padronizada.",
        "Ensinar princípios conceituais subjacentes, variar contextos de prática e usar simulações com problemas abertos e imprevistos.",
        "Restringir o treinamento a vídeos curtos expositivos sem exercícios aplicados nem feedback corretivo.",
        "Treinar repetição mecânica de um único passo a passo idêntico sem explicar o raciocínio por trás da regra."
      ],
      "correctIndex": 1,
      "explanation": "A transferência próxima aplica-se a rotinas altamente padronizadas e previsíveis (foco em fidelidade de passos); já a transferência distante — necessária em funções complexas e mutáveis — exige compreender princípios gerais, praticar em cenários diversificados e refletir sobre adaptações a novos contextos."
    },
    {
      "id": "pot-problema-gestao-e26",
      "difficulty": "dificil",
      "question": "Ao conduzir um processo de Recrutamento e Seleção para uma função crítica, o psicólogo constata que os entrevistadores estão rejeitando sistematicamente candidatos que pausam antes de responder, rotulando-os como 'inseguros', apesar de fornecerem respostas técnicas excelentes. Do ponto de vista da psicologia cognitiva aplicada à seleção, qual intervenção metodológica corrige de modo mais eficaz esse viés?",
      "options": [
        "Calibrar entrevistadores com guias de pontuação ancorados em evidências comportamentais, perguntas padronizadas e registro independente antes do consenso.",
        "Substituir as entrevistas por conversas informais em cafés para deixar os entrevistadores mais espontâneos.",
        "Aumentar o peso da impressão inicial nos primeiros cinco minutos de conversa para ganhar agilidade.",
        "Permitir que cada gestor formule perguntas improvisadas diferentes conforme sua intuição sobre cada candidato."
      ],
      "correctIndex": 0,
      "explanation": "A estruturação rigorosa da entrevista — perguntas padronizadas baseadas em competências, rubricas ancoradas em evidências observáveis, treinamento de entrevistadores contra vieses (como confundir estilo comunicacional com competência) e pontuação individual prévia à discussão em painel — eleva drasticamente a confiabilidade e a justiça seletiva."
    }
  ]);

  // =========================================================================
  // 6. BURNOUT, ASSEDIO MORAL & RISCOS PSICOSSOCIAIS (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("pot-problema-saude", [
    {
      "id": "pot-problema-saude-e01",
      "difficulty": "facil",
      "question": "Na atualização da Norma Regulamentadora nº 1 (NR-1 — Portaria MTE nº 1.419/2024), qual obrigação passou a integrar explicitamente o Gerenciamento de Riscos Ocupacionais (GRO) e o Programa de Gerenciamento de Riscos (PGR) das organizações brasileiras?",
      "options": [
        "Afastar preventivamente qualquer trabalhador que relate cansaço emocional durante o turno.",
        "Identificar, avaliar e controlar fatores de risco psicossociais relacionados ao trabalho no inventário e no plano de ação.",
        "Oferecer sessões individuais obrigatórias de psicanálise para todos os colaboradores da empresa.",
        "Substituir integralmente os exames médicos ocupacionais por pesquisas mensais de satisfação salarial."
      ],
      "correctIndex": 1,
      "explanation": "A atualização da NR-1 (Portaria MTE nº 1.419/2024) incorporou expressamente os fatores de risco psicossociais relacionados ao trabalho no GRO/PGR, exigindo que as organizações identifiquem perigos ligados à organização do trabalho, avaliem riscos e adotem medidas preventivas documentadas."
    },
    {
      "id": "pot-problema-saude-e02",
      "difficulty": "facil",
      "question": "De acordo com a Organização Internacional do Trabalho (OIT) e a Psicologia da Saúde Ocupacional, os 'fatores de risco psicossocial no trabalho' referem-se fundamentalmente:",
      "options": [
        "A aspectos da concepção, organização e gestão do trabalho e de seu contexto social com potencial de causar dano físico ou psicológico.",
        "A problemas estritamente familiares vividos fora do expediente que interferem na concentração diária.",
        "Exclusivamente à exposição a agentes químicos, ruído intenso e radiações ionizantes em fábricas.",
        "A traços hereditários de personalidade que tornam alguns indivíduos inadequados para cargos exigentes."
      ],
      "correctIndex": 0,
      "explanation": "Segundo a OIT e a OMS, riscos psicossociais derivam das interações entre conteúdo da tarefa, carga e ritmo de trabalho, autonomia, cultura organizacional, relações interpessoais e segurança contratual — constituindo características do trabalho, e não defeitos individuais do trabalhador."
    },
    {
      "id": "pot-problema-saude-e03",
      "difficulty": "facil",
      "question": "Na classificação das modalidades de assédio moral segundo a direção hierárquica (Marie-France Hirigoyen; Margarida Barreto), como se caracteriza o 'assédio moral ascendente'?",
      "options": [
        "Violência institucional imposta por metas corporativas contra todos os setores operacionais.",
        "Humilhações praticadas por um diretor contra estagiários recém-contratados na empresa.",
        "Hostilidade sistemática entre colegas do mesmo nível hierárquico por disputa de promoção.",
        "Condutas hostis, boicotes e desqualificações sistemáticas praticadas por subordinados contra um superior hierárquico."
      ],
      "correctIndex": 3,
      "explanation": "Embora menos frequente que o vertical descendente, o assédio moral ascendente ocorre quando um ou mais subordinados se articulam para boicotar, isolar, desautorizar ou humilhar sistematicamente um gestor — por exemplo, um líder recém-chegado ou promovido que enfrenta resistência coordenada."
    },
    {
      "id": "pot-problema-saude-e04",
      "difficulty": "facil",
      "question": "No Modelo de Desequilíbrio Esforço-Recompensa (ERI) de Johannes Siegrist, além da remuneração salarial adequada, quais outras duas formas de recompensa são consideradas essenciais para prevenir o estresse ocupacional crônico?",
      "options": [
        "Ausência total de supervisão técnica e eliminação de quaisquer metas ou prazos de entrega.",
        "Lazer gratuito aos sábados e flexibilidade para trocar de uniforme durante o expediente.",
        "Estima (reconhecimento e respeito) e segurança no emprego com perspectivas justas de carreira.",
        "Prêmios em sorteios mensais e palestras motivacionais sobre pensamento positivo."
      ],
      "correctIndex": 2,
      "explanation": "Siegrist estrutura as recompensas do contrato de reciprocidade social no trabalho em três dimensões igualmente importantes: recompensa financeira (salário), recompensa de estima (respeito, apoio e reconhecimento) e controle de status (segurança no emprego e oportunidade de promoção)."
    },
    {
      "id": "pot-problema-saude-e05",
      "difficulty": "facil",
      "question": "Na Síndrome de Burnout conforme a CID-11 (código QD85), por que a Organização Mundial da Saúde estabelece explicitamente que o fenômeno refere-se somente ao contexto ocupacional?",
      "options": [
        "Porque o conceito descreve estresse crônico no local de trabalho não gerenciado com sucesso, não devendo ser aplicado a outras esferas da vida.",
        "Porque apenas profissionais da área de saúde podem receber o registro QD85 em prontuários.",
        "Porque o estresse profissional nunca produz sintomas físicos ou emocionais fora do horário de trabalho.",
        "Porque a OMS classifica o Burnout como transtorno psicótico hereditário de origem estritamente orgânica."
      ],
      "correctIndex": 0,
      "explanation": "Na CID-11, o Burnout (QD85) é classificado como fenômeno ocupacional (e não condição médica genérica), resultante de estresse crônico no trabalho não manejado com êxito; a OMS adverte que o termo não deve ser estendido indiscriminadamente a vivências não laborais."
    },
    {
      "id": "pot-problema-saude-e06",
      "difficulty": "facil",
      "question": "Segundo Marie-France Hirigoyen ('Mal-Estar no Trabalho: redefinindo o assédio moral'), o assédio moral nem sempre se manifesta por gritos explícitos, podendo assumir formas sutis como:",
      "options": [
        "Divergências pontuais de opinião técnica durante uma reunião de planejamento estratégico.",
        "Avaliações anuais transparentes com critérios objetivos compartilhados com toda a equipe.",
        "Cobranças respeitosas de prazos pactuados acompanhadas de suporte técnico e feedback claro.",
        "Recusa de comunicação, isolamento deliberado, sonegação de informações e esvaziamento de tarefas ('geladeira')."
      ],
      "correctIndex": 3,
      "explanation": "Hirigoyen destaca que o assédio moral frequentemente opera por procedimentos insidiosos — isolamento relacional, silêncio punitivo, ocultação de informações vitais, desqualificação indireta e atribuição de tarefas inúteis ou abaixo da qualificação — que minam a autoestima e a identidade profissional."
    },
    {
      "id": "pot-problema-saude-e07",
      "difficulty": "facil",
      "question": "No Modelo Demanda-Controle de Robert Karasek, qual é a principal característica do quadrante denominado 'Trabalho Passivo'?",
      "options": [
        "Combinação de altas demandas psicológicas com baixíssimo controle e elevado risco de adoecimento agudo.",
        "Combinação de baixas demandas psicológicas com baixo controle, favorecendo atrofia de habilidades e desmotivação.",
        "Combinação de altas demandas psicológicas com alto grau de autonomia decisória e aprendizagem.",
        "Combinação de baixas demandas psicológicas com amplo controle decisório e bem-estar estável."
      ],
      "correctIndex": 1,
      "explanation": "Os quatro quadrantes de Karasek são: Alta Exigência (alta demanda + baixo controle), Trabalho Ativo (alta demanda + alto controle), Baixa Exigência (baixa demanda + alto controle) e Trabalho Passivo (baixa demanda + baixo controle), este último associado à perda gradual de repertório, apatia e desengajamento."
    },
    {
      "id": "pot-problema-saude-e08",
      "difficulty": "facil",
      "question": "No Sistema Único de Saúde (SUS) brasileiro, qual é o papel estratégico dos Centros de Referência em Saúde do Trabalhador (CEREST), integrantes da RENAST?",
      "options": [
        "Emitir atestados de aptidão admissional no lugar dos médicos do trabalho das empresas privadas.",
        "Substituir integralmente os planos de saúde privados no atendimento estético de executivos.",
        "Atuar como retaguarda técnica e polo de vigilância em saúde do trabalhador, articulando prevenção e investigação de ambientes laborais.",
        "Aplicar multas criminais diretamente contra empregados que faltam ao serviço sem justificativa."
      ],
      "correctIndex": 2,
      "explanation": "Os CEREST constituem a espinha dorsal da Rede Nacional de Atenção Integral à Saúde do Trabalhador (RENAST/SUS), com foco prioritário em vigilância de ambientes e processos de trabalho, matriciamento da rede de atenção, notificação de agravos e promoção da saúde."
    },
    {
      "id": "pot-problema-saude-e09",
      "difficulty": "facil",
      "question": "Na Saúde do Trabalhador, qual é a finalidade técnica da Comunicação de Acidente de Trabalho (CAT) diante de um adoecimento mental com nexo causal estabelecido com o trabalho?",
      "options": [
        "Encerrar automaticamente o contrato de trabalho sem necessidade de acompanhamento médico.",
        "Punir disciplinarmente o trabalhador afastado por não ter suportado a rotina do departamento.",
        "Dispensar a organização de revisar os riscos psicossociais presentes no setor de origem.",
        "Notificar formalmente o agravo à Previdência Social, garantindo registro epidemiológico e acesso a direitos previdenciários."
      ],
      "correctIndex": 3,
      "explanation": "A CAT é instrumento essencial tanto de proteção previdenciária (como o auxílio-doença acidentário e estabilidade após retorno) quanto de vigilância epidemiológica, dando visibilidade estatística aos agravos mentais relacionados ao trabalho para subsidiar ações preventivas."
    },
    {
      "id": "pot-problema-saude-e10",
      "difficulty": "medio",
      "question": "No modelo das 'Seis Áreas da Vida no Trabalho' desenvolvido por Christina Maslach e Michael Leiter para explicar a gênese do Burnout, o adoecimento emerge principalmente de desajustes crônicos entre a pessoa e a organização em quais domínios?",
      "options": [
        "Estatura física, genética familiar, idade cronológica, estado civil, escolaridade e tempo de deslocamento.",
        "Carga de trabalho, controle, recompensa, comunidade, justiça organizacional e conflito de valores.",
        "Remuneração variável, tamanho do escritório, cor do uniforme, marca do computador, férias e transporte.",
        "Inteligência verbal, extroversão, abertura à experiência, amabilidade, memória e velocidade motora."
      ],
      "correctIndex": 1,
      "explanation": "Maslach e Leiter superam leituras individualistas do Burnout ao mostrar que o esgotamento resulta de desajustes (mismatches) persistentes em seis domínios organizacionais: sobrecarga, falta de controle, recompensa insuficiente, colapso de comunidade, ausência de justiça e conflito ético de valores."
    },
    {
      "id": "pot-problema-saude-e11",
      "difficulty": "medio",
      "question": "No Modelo Demandas-Recursos do Trabalho (JD-R — Job Demands-Resources), formulado por Evangelia Demerouti e Arnold Bakker, como atuam os dois processos psicológicos paralelos que ligam o contexto laboral à saúde e ao desempenho?",
      "options": [
        "Demandas crônicas excessivas acionam o processo de deterioração da saúde (esgotamento); recursos do trabalho acionam o processo motivacional (engajamento) e amortecem o impacto das demandas.",
        "Demandas elevadas geram sempre engajamento positivo, enquanto recursos elevados provocam tédio e Burnout.",
        "Demandas e recursos produzem exatamente o mesmo efeito fisiológico de exaustão crônica acumulada.",
        "Apenas os recursos pessoais do trabalhador determinam o adoecimento, independentemente das demandas do cargo."
      ],
      "correctIndex": 0,
      "explanation": "O modelo JD-R (Demerouti, Bakker & Schaufeli) integra estresse e motivação em dois caminhos: altas demandas sem recuperação levam à exaustão e adoecimento, enquanto recursos laborais (autonomia, apoio social, feedback, clareza) promovem engajamento e exercem efeito amortecedor (buffering) sobre as demandas."
    },
    {
      "id": "pot-problema-saude-e12",
      "difficulty": "medio",
      "question": "Um supervisor cobra com firmeza e educação que um analista cumpra os prazos pactuados de entrega, oferece apoio técnico e registra formalmente dois atrasos injustificados em reunião privada e respeitosa. À luz da literatura de Marie-France Hirigoyen e Roberto Heloani, como deve ser analisada essa situação?",
      "options": [
        "Síndrome de Burnout induzida imediatamente pela primeira reunião individual de feedback.",
        "Assédio moral organizacional estrutural, visto que todo registro formal caracteriza violência simbólica.",
        "Exercício legítimo do poder diretivo e da gestão técnica, que não configura assédio moral por faltar hostilidade, humilhação ou perseguição.",
        "Assédio moral vertical descendente consumado, pois qualquer cobrança de prazo gera dano psicológico."
      ],
      "correctIndex": 2,
      "explanation": "Hirigoyen, Barreto e Heloani destacam a importância técnica e jurídica de diferenciar conflito aberto, estresse pontual e exercício regular do poder diretivo (cobrança respeitosa e razoável) do assédio moral, marcado por condutas abusivas, repetitivas ou graves que atentam contra a dignidade."
    },
    {
      "id": "pot-problema-saude-e13",
      "difficulty": "medio",
      "question": "Na ampliação do Modelo Demanda-Controle de Karasek por Jeffrey Johnson e Töres Theorell, o conceito de 'iso-strain' descreve a combinação mais deletéria para a saúde cardiovascular e mental do trabalhador. Quais três fatores compõem o iso-strain?",
      "options": [
        "Baixa demanda psicológica, alto controle decisório e elevado apoio dos colegas de equipe.",
        "Alta demanda psicológica, baixo controle decisório e baixo apoio social de chefias e pares.",
        "Alta demanda psicológica, alto controle decisório e forte apoio social institucional.",
        "Baixa demanda psicológica, baixo controle decisório e excelente recompensa financeira."
      ],
      "correctIndex": 1,
      "explanation": "Ao incluir a dimensão do Apoio Social (suporte emocional e instrumental de colegas e supervisores), Johnson e Theorell identificaram o 'iso-strain' (tensão em isolamento): alta exigência combinada à solidão relacional, condição que potencializa drasticamente doenças cardiovasculares, depressão e Burnout."
    },
    {
      "id": "pot-problema-saude-e14",
      "difficulty": "medio",
      "question": "Para atender à atualização da NR-1 sobre gerenciamento de riscos psicossociais, uma empresa decide aplicar apenas uma pesquisa anual genérica de 'felicidade corporativa' sem inventariar perigos organizacionais, sem ouvir trabalhadores nem elaborar plano de ação. Qual erro técnico e regulatório ocorre?",
      "options": [
        "Excesso de rigor técnico, já que a NR-1 exige apenas palestras anuais durante a semana de prevenção.",
        "O único problema é aplicar a pesquisa uma vez por ano em vez de semanalmente por aplicativo.",
        "Nenhum erro, pois pesquisas de felicidade corporativa substituem integralmente o PGR e o GRO.",
        "Confundir satisfação genérica com avaliação de fatores de risco psicossociais, descumprindo as etapas de identificação de perigos, avaliação e controle do GRO."
      ],
      "correctIndex": 3,
      "explanation": "O gerenciamento de riscos psicossociais na NR-1 exige método técnico alinhado ao GRO: identificar perigos concretos da organização do trabalho (com instrumentos validados como COPSOQ/HSE aliados a escuta qualitativa e dados de absenteísmo/rotatividade), avaliar gravidade e probabilidade e controlar na fonte."
    },
    {
      "id": "pot-problema-saude-e15",
      "difficulty": "medio",
      "question": "Na compreensão processual da Síndrome de Burnout (Christina Maslach), como a dimensão de 'despersonalização' (ou cinismo/distanciamento mental) se articula frequentemente com a 'exaustão emocional'?",
      "options": [
        "A despersonalização indica recuperação plena das energias emocionais após períodos de sobrecarga.",
        "A despersonalização surge primeiro por falha moral do caráter e nunca se relaciona ao cansaço extremo.",
        "Diante da exaustão emocional prolongada, o distanciamento cínico opera inicialmente como tentativa defensiva de proteção, acabando por deteriorar vínculos e realização.",
        "Exaustão emocional e despersonalização são dimensões mutuamente excludentes que não coexistem no mesmo sujeito."
      ],
      "correctIndex": 2,
      "explanation": "Maslach e Leiter demonstram que o cinismo/despersonalização não é mera 'frieza de caráter', mas frequentemente uma resposta defensiva frente à exaustão crônica para tentar estancar o desgaste afetivo — porém, ao endurecer o trato com usuários e colegas, agrava o sentimento de ineficácia profissional."
    },
    {
      "id": "pot-problema-saude-e16",
      "difficulty": "medio",
      "question": "Na abordagem brasileira de Margarida Barreto e Roberto Heloani sobre o 'assédio moral organizacional' (ou gestão por estresse/medo), qual característica distingue esse fenômeno de um conflito entre dois indivíduos isolados?",
      "options": [
        "Trata-se de uma estratégia gerencial institucionalizada de controle pelo medo, humilhação e competição, voltada a extrair metas de todo um coletivo.",
        "Resolve-se de maneira definitiva apenas transferindo a vítima para outro setor sem alterar a política de gestão.",
        "Atinge exclusivamente trabalhadores sem escolaridade formal em pequenas empresas familiares.",
        "Ocorre apenas quando dois colegas do mesmo nível têm desavenças pessoais fora do horário de expediente."
      ],
      "correctIndex": 0,
      "explanation": "Barreto e Heloani mostram que o assédio moral organizacional não depende da 'perversidade' isolada de um chefe: ele está inscrito nos próprios métodos de gestão (rankings vexatórios, ameaças contínuas de demissão, metas inatingíveis) para disciplinar o coletivo pelo medo e intensificar o trabalho."
    },
    {
      "id": "pot-problema-saude-e17",
      "difficulty": "medio",
      "question": "Na Classificação de Schilling (adotada pelo Ministério da Saúde do Brasil para doenças relacionadas ao trabalho), qual é a diferença entre o Grupo I e o Grupo II?",
      "options": [
        "O Grupo I abrange apenas transtornos mentais graves; o Grupo II abrange apenas acidentes de trajeto.",
        "Ambos os grupos excluem o reconhecimento previdenciário por falta de comprovação científica de nexo.",
        "No Grupo I o trabalho é apenas desencadeante secundário; no Grupo II o trabalho é sempre a causa única e obrigatória.",
        "No Grupo I o trabalho é causa necessária (doenças profissionais típicas, como silicose); no Grupo II o trabalho é fator contributivo relevante, mas não necessário."
      ],
      "correctIndex": 3,
      "explanation": "Na Classificação de Schilling: Grupo I (trabalho como causa necessária — ex.: intoxicação por chumbo, silicose); Grupo II (trabalho como fator contributivo, mas não necessário — ex.: LER/DORT, hipertensão, doença coronariana); Grupo III (trabalho como provocador ou agravador de distúrbio latente — muitos transtornos mentais)."
    },
    {
      "id": "pot-problema-saude-e18",
      "difficulty": "medio",
      "question": "Após um assalto armado violento em uma agência bancária, vários caixas passam a apresentar flashbacks intrusivos, hipervigilância, pesadelos e evitação fóbica do local de trabalho. Qual conduta institucional e psicológica corresponde às boas práticas em Saúde Mental no Trabalho diante desse evento crítico?",
      "options": [
        "Reunir todos os funcionários em uma sessão coletiva única obrigando cada um a reviver em detalhes o trauma (debriefing compulsório).",
        "Garantir primeiros cuidados psicológicos, acolhimento voluntário, emissão de CAT, avaliação clínica para TEPT ocupacional e revisão de segurança.",
        "Exigir o retorno imediato ao guichê no dia seguinte para evitar a formação de hábitos de evitação.",
        "Considerar o episódio como evento externo sem vínculo laboral, dispensando suporte ou registro previdenciário."
      ],
      "correctIndex": 1,
      "explanation": "Eventos violentos no trabalho podem desencadear Transtorno de Estresse Pós-Traumático (TEPT) ocupacional (previsto na LDRT). Diretrizes internacionais (OMS) recomendam Primeiros Cuidados Psicológicos (em vez de debriefing emocional forçado, que pode retraumatizar), emissão de CAT, tratamento especializado e melhoria real da segurança."
    },
    {
      "id": "pot-problema-saude-e19",
      "difficulty": "dificil",
      "question": "No estudo pioneiro de Heinz Leymann sobre 'mobbing' (terror psicológico no trabalho), o autor propôs critérios operacionais rigorosos para diferenciá-lo de tensões cotidianas passageiras, além de analisar o papel da organização na escalada do processo. Qual é o ponto central da análise de Leymann?",
      "options": [
        "O mobbing origina-se exclusivamente da psicopatologia prévia da vítima, independentemente da gestão.",
        "Basta um único desentendimento verbal isolado entre colegas para caracterizar mobbing crônico grave.",
        "O mobbing envolve hostilidade sistemática (tradicionalmente semanal por ao menos seis meses) frequentemente alimentada por má organização do trabalho e omissão gerencial.",
        "O mobbing desaparece espontaneamente quando a chefia ignora as reclamações e deixa os pares resolverem sozinhos."
      ],
      "correctIndex": 2,
      "explanation": "Heinz Leymann (anos 1980–1990) definiu o mobbing como comunicação hostil e antiética sistemática que empurra a vítima a uma posição indefesa — destacando que deficiências na organização do trabalho, papéis ambíguos e lideranças omissas ou coniventes são os principais catalisadores da escalada."
    },
    {
      "id": "pot-problema-saude-e20",
      "difficulty": "dificil",
      "question": "Em uma empresa de teleatendimento, o setor de Saúde e Segurança discute medidas para reduzir o Burnout. Quais ações representam, respectivamente, intervenções de prevenção PRIMÁRIA, SECUNDÁRIA e TERCIÁRIA?",
      "options": [
        "Redesenho de metas, pausas e autonomia (primária); oficinas de manejo de estresse e apoio precoce (secundária); tratamento clínico e reabilitação pós-afastamento (terciária).",
        "Afastamento pelo INSS (primária); redesenho dos processos de trabalho (secundária); palestras sobre ergonomia (terciária).",
        "Ginástica laboral opcional (primária); revisão das jornadas abusivas (secundária); pesquisa de clima anual (terciária).",
        "Psicoterapia individual pós-crise (primária); contratação de plano de saúde (secundária); ampliação da autonomia decisória (terciária)."
      ],
      "correctIndex": 0,
      "explanation": "Na prevenção em saúde ocupacional (Quick; OIT): a prevenção primária elimina ou reduz os estressores na fonte (organização do trabalho, carga, autonomia, lideranças); a secundária fortalece recursos de enfrentamento e detecção precoce; e a terciária trata agravos já instalados e promove reabilitação e retorno sustentável."
    },
    {
      "id": "pot-problema-saude-e21",
      "difficulty": "dificil",
      "question": "No Brasil, o Nexo Técnico Epidemiológico Previdenciário (NTEP) representou um marco na proteção contra agravos ocupacionais — inclusive transtornos mentais — porque:",
      "options": [
        "Aplica-se exclusivamente a fraturas ósseas decorrentes de quedas em canteiros de obras industriais.",
        "Exige que o trabalhador apresente gravações em vídeo comprovando a culpa intencional do empregador.",
        "Elimina a necessidade de perícia médica ou de políticas preventivas dentro das empresas abrangidas.",
        "Estabelece presunção epidemiológica de vínculo entre certos diagnósticos (CID) e ramos econômicos (CNAE), invertendo o ônus da prova em favor do trabalhador."
      ],
      "correctIndex": 3,
      "explanation": "Instituído pela Lei nº 11.430/2006, o NTEP cruza estatisticamente o código da doença (CID) com a atividade econômica da empresa (CNAE). Quando há significância epidemiológica, presume-se a natureza ocupacional do agravo (inclusive episódios depressivos e reações ao estresse em certos setores), cabendo à empresa o ônus de eventual contestação técnica."
    },
    {
      "id": "pot-problema-saude-e22",
      "difficulty": "dificil",
      "question": "Ao utilizar o Maslach Burnout Inventory (MBI) em um levantamento de saúde ocupacional de uma rede de clínicas, um psicólogo classifica como 'doente com Burnout' todos os profissionais acima do percentil 75 em exaustão emocional e entrega uma lista nominal à diretoria. Quais erros técnicos e éticos graves foram cometidos?",
      "options": [
        "Apenas um erro estatístico menor, pois a entrega de listas nominais à diretoria é exigida pela NR-1.",
        "Subutilização do teste, que deveria ter sido usado também para justificar demissões preventivas imediatas.",
        "Uso indevido do MBI como diagnóstico clínico individual isolado, quebra de sigilo profissional e ausência de análise coletiva dos determinantes organizacionais.",
        "Nenhum erro metodológico, visto que o MBI é instrumento diagnóstico clínico conclusivo de aplicação rápida."
      ],
      "correctIndex": 2,
      "explanation": "A própria Christina Maslach adverte que o MBI é um instrumento de pesquisa e rastreamento dimensional, não um diagnóstico médico isolado com ponto de corte arbitrário. Ademais, revelar listas nominais viola o sigilo ético (CFP) e desloca o foco da prevenção coletiva na organização do trabalho para a estigmatização individual."
    },
    {
      "id": "pot-problema-saude-e23",
      "difficulty": "dificil",
      "question": "Diante de um caso de suicídio ocorrido no ambiente de trabalho (ou diretamente associado a uma reestruturação violenta e assédio sistemático na empresa), qual é a leitura crítica sustentada pela Psicologia do Trabalho contemporânea (Christophe Dejours; Roberto Heloani; Margarida Barreto)?",
      "options": [
        "Trata-se inevitavelmente de uma tragédia estritamente privada causada por predisposição genética, sem relação com a empresa.",
        "Sem reduzir o fenômeno a causa única, impõe-se investigar a degradação do coletivo, o isolamento e a violência organizacional, além de oferecer posvenção ética e revisar a gestão.",
        "O evento deve ser resolvido apenas com o envio de um comunicado motivacional padrão por e-mail institucional.",
        "A organização deve proibir qualquer menção ao ocorrido entre os colegas para impedir que o clima de produtividade caia."
      ],
      "correctIndex": 1,
      "explanation": "Como analisaram Dejours e Bègue ('Suicídio e Trabalho') e pesquisadores brasileiros, suicídios no trabalho não podem ser automaticamente patologizados como 'fragilidade pessoal': quando a organização destrói coletivos de solidariedade, impõe metas humilhantes ou isola trabalhadores, o trabalho pode atuar como fator precipitante crítico, exigindo posvenção cuidadosa e transformação estrutural."
    },
    {
      "id": "pot-problema-saude-e24",
      "difficulty": "dificil",
      "question": "Em um projeto de diagnóstico de riscos psicossociais alinhado à NR-1 utilizando o COPSOQ (Copenhagen Psychosocial Questionnaire), por que a literatura de Saúde Ocupacional recomenda triangular os escores do questionário com indicadores administrativos e grupos de escuta por setor?",
      "options": [
        "Porque a triangulação revela tanto a distribuição quantitativa dos riscos quanto os mecanismos concretos do trabalho real, evitando médias globais que mascaram setores críticos.",
        "Porque questionários validados internacionalmente como o COPSOQ não possuem base psicométrica confiável.",
        "Porque os grupos de escuta dispensam a elaboração de um plano de ação preventivo no PGR.",
        "Porque o cruzamento de dados permite identificar individualmente quem respondeu negativamente para aplicar punições."
      ],
      "correctIndex": 0,
      "explanation": "Médias organizacionais globais frequentemente escondem bolsões graves de sofrimento (como um turno específico ou uma equipe sob assédio). Triangular instrumentos validados (como COPSOQ), dados epidemiológicos (absenteísmo, rotatividade, afastamentos) e grupos de escuta qualifica o diagnóstico para ações efetivas na fonte."
    },
    {
      "id": "pot-problema-saude-e25",
      "difficulty": "dificil",
      "question": "Na diferenciação entre 'assédio moral misto' e outros quadros de violência laboral, qual cenário organizacional ilustra com precisão o assédio moral misto?",
      "options": [
        "A cobrança simultânea de metas de vendas e de preenchimento de relatórios financeiros mensais.",
        "Um conflito episódico entre dois gerentes de áreas diferentes durante o fechamento do orçamento anual.",
        "Uma trabalhadora alvo simultaneamente de humilhações da chefia imediata (vertical) e de isolamento/hostilidade dos colegas do setor (horizontal).",
        "A combinação de ruído industrial excessivo com temperaturas elevadas em uma caldeira metalúrgica."
      ],
      "correctIndex": 2,
      "explanation": "O assédio moral misto combina a dimensão vertical (geralmente descendente, por parte da chefia) e a horizontal (colegas que passam a isolar, zombar ou hostilizar a vítima — seja por contágio do medo, competição incentivada ou conivência), amplificando drasticamente o desamparo psíquico."
    },
    {
      "id": "pot-problema-saude-e26",
      "difficulty": "dificil",
      "question": "Em um hospital universitário, profissionais de enfermagem apresentam simultaneamente altas demandas emocionais, turnos noturnos rotativos, falta crônica de pessoal e baixo reconhecimento. À luz da integração entre Karasek, Siegrist e Maslach, por que o simples aumento de 10% no salário-base dificilmente interromperá a curva de Burnout?",
      "options": [
        "Porque aumentos salariais produzem automaticamente aumento de despersonalização e queda na realização pessoal.",
        "Porque o salário não integra nenhuma dimensão do Modelo de Desequilíbrio Esforço-Recompensa de Siegrist.",
        "Porque profissionais de saúde não valorizam remuneração financeira justa por exercerem vocação altruísta.",
        "Porque, mantidos a sobrecarga crônica, a privação de controle/recuperação e o déficit de estima e justiça, o desequilíbrio estrutural e a exaustão persistem."
      ],
      "correctIndex": 3,
      "explanation": "Embora salário digno seja condição material indispensável, os modelos integrados de Karasek, Siegrist e Maslach/Leiter demonstram que dinheiro isolado não compensa sobrecarga crônica sem recuperação, baixa autonomia, déficit de apoio social e conflito de valores — fatores centrais que sustentam o Burnout."
    }
  ]);

  // =========================================================================
  // 7. PRECARIZACAO, DESEMPREGO & TRABALHO DIGITAL (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("pot-problema-precarizacao", [
    {
      "id": "pot-problema-precarizacao-e01",
      "difficulty": "facil",
      "question": "Na transição da reestruturação produtiva a partir da década de 1970, qual conjunto de princípios caracterizou o modelo Toyotista em oposição à rigidez do modelo Fordista clássico?",
      "options": [
        "Abolição completa de metas produtivas e redução generalizada da jornada para vinte horas semanais.",
        "Proibição do uso de tecnologias digitais e retorno ao trabalho artesanal autônomo de base familiar.",
        "Produção rígida em massa para grandes estoques, tarefas fixas unidimensionais e estabilidade vitalícia universal.",
        "Produção enxuta sob demanda (just-in-time), estoques mínimos, polivalência multifuncional e terceirização."
      ],
      "correctIndex": 3,
      "explanation": "O toyotismo (acumulação flexível) substituiu a rigidez fordista por produção puxada pela demanda (just-in-time e kanban), equipes enxutas, trabalhadores polivalentes, círculos de qualidade e subcontratação em rede, intensificando o ritmo e flexibilizando contratos."
    },
    {
      "id": "pot-problema-precarizacao-e02",
      "difficulty": "facil",
      "question": "Na obra de Ricardo Antunes ('O Privilégio da Servidão' e 'Os Sentidos do Trabalho'), o conceito de 'classe-que-vive-do-trabalho' foi proposto para:",
      "options": [
        "Demonstrar que o trabalho humano deixou de ser relevante para a criação de valor no capitalismo contemporâneo.",
        "Classificar apenas executivos acionistas e gestores financeiros que coordenam grandes corporações.",
        "Incluir o conjunto heterogêneo de assalariados urbanos e rurais, setor de serviços, digitais, terceirizados, informais e desempregados.",
        "Restringir a análise da classe trabalhadora exclusivamente aos operários metalúrgicos de grandes fábricas."
      ],
      "correctIndex": 2,
      "explanation": "Contra teses sobre o 'fim do trabalho', Ricardo Antunes propõe a noção ampliada de 'classe-que-vive-do-trabalho', abarcando trabalhadores industriais, do setor de serviços, teleatendimento, aplicativos, terceirizados, intermitentes e desempregados — todos sujeitos a novas morfologias de precarização."
    },
    {
      "id": "pot-problema-precarizacao-e03",
      "difficulty": "facil",
      "question": "No contexto das relações trabalhistas brasileiras contemporâneas, a prática conhecida como 'pejotização' fraudulenta caracteriza-se por:",
      "options": [
        "Oferecer participação nos lucros e controle acionário equivalente aos diretores da contratante.",
        "Exigir que o trabalhador abra Pessoa Jurídica (PJ/MEI) para mascarar vínculo subordinado e suprimir direitos trabalhistas.",
        "Garantir plano de carreira formal, férias remuneradas e proteção previdenciária integral ao empregado.",
        "Criar cooperativas autogestionárias democráticas voltadas à economia solidária comunitária."
      ],
      "correctIndex": 1,
      "explanation": "Na pejotização fraudulenta, o trabalhador cumpre jornada, subordinação, habitualidade e pessoalidade típicas de emprego formal, mas é contratado como empresa individual, perdendo férias, 13º salário, FGTS e proteção previdenciária enquanto assume riscos do negócio."
    },
    {
      "id": "pot-problema-precarizacao-e04",
      "difficulty": "facil",
      "question": "Qual característica define o 'trabalho intermitente' (semelhante aos contratos 'zero-hora') e explica seu impacto negativo sobre a saúde mental e a organização da vida cotidiana?",
      "options": [
        "Convocação esporádica sob demanda com pagamento apenas pelas horas trabalhadas, gerando imprevisibilidade de renda e tempo.",
        "Salário fixo mensal garantido independentemente do volume de horas efetivamente trabalhadas.",
        "Autonomia plena do trabalhador para definir o valor de sua hora técnica e recusar tarefas sem consequências.",
        "Jornada contínua previsível em turnos fixos com acesso integral a creche e plano de carreira."
      ],
      "correctIndex": 0,
      "explanation": "No trabalho intermitente, o trabalhador permanece à disposição sem garantia de horas mínimas nem de renda mensal estável. Essa incerteza crônica dificulta planejar o orçamento, os estudos, o descanso e a vida familiar, elevando ansiedade e vulnerabilidade."
    },
    {
      "id": "pot-problema-precarizacao-e05",
      "difficulty": "facil",
      "question": "No estudo clássico de Marie Jahoda sobre o desemprego em Marienthal (Modelo da Privação), além da função manifesta (obter renda), o emprego cumpre cinco 'funções latentes' psicológicas. Entre elas destacam-se:",
      "options": [
        "Isolamento domiciliar voluntário, eliminação de rotinas fixas e redução do convívio comunitário.",
        "Exclusivamente o treinamento de obediência hierárquica e a competição salarial entre vizinhos.",
        "Estruturação do tempo, contatos sociais fora da família, propósito coletivo, identidade/status e atividade regular.",
        "Apenas acesso a planos odontológicos, viagens corporativas e status estético nas redes sociais."
      ],
      "correctIndex": 2,
      "explanation": "Marie Jahoda demonstrou que o sofrimento do desemprego não decorre apenas da pobreza material, mas também da privação das funções latentes do trabalho: organização temporal do dia, sociabilidade ampliada, pertencimento a objetivos coletivos, identidade social e engajamento regular."
    },
    {
      "id": "pot-problema-precarizacao-e06",
      "difficulty": "facil",
      "question": "Na Psicologia da Saúde Ocupacional (Craig Brod; Marisa Salanova), o fenômeno do 'tecnoestresse' no trabalho digital refere-se a:",
      "options": [
        "O aumento espontâneo do bem-estar proporcionado pela disponibilidade permanente por smartphone.",
        "Um estado psicológico negativo ligado ao uso intensivo e mal gerido de tecnologias digitais, envolvendo tecnoansiedade, tecnofadiga e tecnoinvasão.",
        "Uma reação alérgica cutânea causada exclusivamente pelo contato físico com teclados de plástico.",
        "A recusa ideológica de trabalhadores mais jovens em utilizar qualquer software de comunicação corporativa."
      ],
      "correctIndex": 1,
      "explanation": "Marisa Salanova e colegas descrevem o tecnoestresse como um desajuste entre demandas tecnológicas (hiperconectividade, velocidade, invasão do espaço privado, complexidade incessante) e recursos do trabalhador, manifestando-se como tecnoansiedade, tecnofadiga e até tecnoadição."
    },
    {
      "id": "pot-problema-precarizacao-e07",
      "difficulty": "facil",
      "question": "Nos levantamentos socioeconômicos brasileiros (IBGE/PNAD Contínua), o termo 'trabalhador desalentado' designa a pessoa que:",
      "options": [
        "Recusou várias propostas salariais elevadas por preferir atuar exclusivamente em trabalho voluntário.",
        "Optou voluntariamente por tirar um ano sabático remunerado para viajar pelo exterior.",
        "Trabalha em dois empregos formais simultâneos com elevada satisfação profissional.",
        "Gostaria de trabalhar e estaria disponível, mas desistiu de procurar vaga por desacreditar que encontrará emprego."
      ],
      "correctIndex": 3,
      "explanation": "O desalento expressa uma face psicossocial grave do desemprego prolongado: após sucessivas recusas, discriminação etária ou estagnação econômica, o sujeito internaliza desesperança e abandona a busca ativa — ficando muitas vezes invisibilizado nas estatísticas estritas de desocupação."
    },
    {
      "id": "pot-problema-precarizacao-e08",
      "difficulty": "facil",
      "question": "Nos estudos de Estelle Morin sobre os sentidos do trabalho, além de remuneração digna e segurança, quais características tornam uma atividade laboral percebida como dotada de sentido?",
      "options": [
        "Utilidade social percebida, autonomia, oportunidades de aprendizagem, relações respeitosas e retidão ética.",
        "Vigilância constante por câmera, tarefas fragmentadas sem finalidade clara e isolamento dos colegas.",
        "Competição predatória por rankings públicos, ambiguidade moral e ausência total de feedback.",
        "Padronização rígida de gestos repetitivos sem espaço para aprendizagem ou escolha pessoal."
      ],
      "correctIndex": 0,
      "explanation": "Com base em investigações empíricas em múltiplos países, Estelle Morin identificou seis atributos centrais do trabalho com sentido: ser eficiente/útil, intrinsecamente satisfatório/aprendizagem, moralmente aceitável, fonte de relações humanas positivas, garantidor de segurança/autonomia e capaz de estruturar a ocupação."
    },
    {
      "id": "pot-problema-precarizacao-e09",
      "difficulty": "facil",
      "question": "Para o economista britânico Guy Standing, o conceito sociológico de 'precariado' descreve uma classe social emergente no capitalismo global caracterizada sobretudo por:",
      "options": [
        "Estabilidade funcional vitalícia em carreiras diplomáticas e altos cargos do funcionalismo público.",
        "Pleno acesso a previdência complementar privada, sindicatos fortalecidos e progressão linear de carreira.",
        "Insegurança crônica de renda, vínculo contratual, representação coletiva e ausência de identidade ocupacional estável.",
        "Propriedade de grandes plataformas digitais e controle exclusivo sobre algoritmos de logística."
      ],
      "correctIndex": 2,
      "explanation": "Guy Standing cunhou o termo 'precariado' (precário + proletariado) para analisar milhões de trabalhadores submetidos à perda simultânea de sete formas de segurança laboral, vivenciando o que ele chama de 'quatro As': ansiedade, anomia, alienação e raiva."
    },
    {
      "id": "pot-problema-precarizacao-e10",
      "difficulty": "medio",
      "question": "Na análise de Giovanni Alves sobre o toyotismo e a reestruturação produtiva, o conceito de 'captura da subjetividade' indica que o capitalismo flexível contemporâneo busca:",
      "options": [
        "Mobilizar o engajamento afetivo, cognitivo e moral do trabalhador para que ele internalize as metas corporativas como projetos pessoais.",
        "Dispensar completamente o envolvimento emocional dos trabalhadores, exigindo apenas força muscular bruta.",
        "Abolir todas as formas de avaliação de desempenho para promover a autogestão anticapitalista nas fábricas.",
        "Substituir integralmente as equipes humanas por robôs autônomos em todos os setores de serviços."
      ],
      "correctIndex": 0,
      "explanation": "Diferentemente do taylorismo-fordismo — que disciplinava sobretudo o corpo —, o toyotismo promove a 'captura da subjetividade' (Giovanni Alves): por meio de programas de qualidade, retórica de 'colaboradores' e metas participativas, busca o consentimento ativo da mente e dos afetos do trabalhador."
    },
    {
      "id": "pot-problema-precarizacao-e11",
      "difficulty": "medio",
      "question": "Nas plataformas digitais de transporte e entregas, como funciona psicossocialmente o mecanismo de 'avaliação por estrelas' atribuída pelos clientes ao final de cada corrida ou pedido?",
      "options": [
        "Aumenta automaticamente o valor pago por quilômetro rodado para toda a categoria de trabalhadores.",
        "Substitui com plena imparcialidade técnica a ergonomia da atividade na proteção da saúde do entregador.",
        "Garante que o trabalhador tenha direito de defesa presencial antes de qualquer penalidade no aplicativo.",
        "Descentraliza a vigilância disciplinar para o consumidor, impondo subserviência emocional constante sob ameaça de bloqueio algorítmico."
      ],
      "correctIndex": 3,
      "explanation": "A gestão algorítmica terceiriza o papel de supervisor aos próprios clientes via notas de 1 a 5 estrelas. Como quedas mínimas na média podem gerar redução de chamadas ou desligamento sumário sem recurso, o trabalhador fica submetido a hipervigilância e trabalho emocional exaustivo."
    },
    {
      "id": "pot-problema-precarizacao-e12",
      "difficulty": "medio",
      "question": "Em relação ao fenômeno conhecido como 'fadiga de videoconferência' (Zoom fatigue), pesquisas psicológicas como as de Jeremy Bailenson (Universidade de Stanford) explicam que reuniões virtuais prolongadas desgastam mais do que encontros presenciais equivalentes devido a fatores como:",
      "options": [
        "Excesso de movimentação corporal livre pela sala e ausência total de estímulos visuais na tela.",
        "Contato visual próximo contínuo, sobrecarga cognitiva para decodificar sinais não verbais, imobilidade física e autoexposição constante no vídeo ('espelho permanente').",
        "Facilidade natural de interpretar sinais não verbais sutis sem qualquer esforço cognitivo extra.",
        "Diminuição drástica do número de reuniões diárias e ampliação das pausas informais no corredor."
      ],
      "correctIndex": 1,
      "explanation": "Bailenson (2021) identificou quatro mecanismos psicológicos da fadiga de videoconferência: contato visual exagerado em close-up, desgaste de ver a própria imagem em tempo real o tempo todo, redução da mobilidade física e maior carga cognitiva para emitir e interpretar gestos mediados pela câmera."
    },
    {
      "id": "pot-problema-precarizacao-e13",
      "difficulty": "medio",
      "question": "Uma empresa de tecnologia adota o modelo híbrido, permitindo que parte da equipe trabalhe remotamente enquanto outra parte vai diariamente ao escritório. Após um ano, nota-se que profissionais presenciais recebem quase todas as promoções e projetos estratégicos, apesar de entregarem resultados equivalentes aos remotos. Esse fenômeno denomina-se:",
      "options": [
        "Viés de proximidade (proximity bias), que penaliza trabalhadores remotos — frequentemente mulheres com encargos de cuidado — e amplia desigualdades internas.",
        "Segurança psicológica equilibrada, visto que a presença física mede com exatidão o mérito criativo.",
        "Direito à desconexão efetivo, garantindo equidade plena entre todas as modalidades contratuais.",
        "Transferência de treinamento em amplitude, resultante do convívio informal no escritório."
      ],
      "correctIndex": 0,
      "explanation": "O viés de proximidade leva gestores a confundir visibilidade física com produtividade e comprometimento. No trabalho híbrido sem critérios objetivos de avaliação por entregas, esse viés reforça desigualdades — atingindo desproporcionalmente mulheres, cuidadores e pessoas com deficiência que dependem do remoto."
    },
    {
      "id": "pot-problema-precarizacao-e14",
      "difficulty": "medio",
      "question": "Estudos sobre a terceirização irrestrita no Brasil (como os de Ricardo Antunes, Graça Druck e DIEESE) evidenciam consequências graves tanto para a segurança quanto para a subjetividade no trabalho. Qual quadro resume corretamente esses achados?",
      "options": [
        "Eliminação completa das desigualdades de tratamento entre trabalhadores alocados no mesmo estabelecimento.",
        "Fortalecimento imediato da solidariedade sindical e integração plena nos espaços de deliberação da empresa contratante.",
        "Maior incidência de acidentes e mortes no trabalho, salários menores, alta rotatividade e cisão identitária entre 'efetivos' e 'terceirizados'.",
        "Redução expressiva dos acidentes graves e elevação salarial uniforme para terceirizados e efetivos."
      ],
      "correctIndex": 2,
      "explanation": "Pesquisas de Graça Druck, Ricardo Antunes e do DIEESE demonstram que trabalhadores terceirizados sofrem salários menores, jornadas maiores, mais acidentes graves/fatais e discriminação simbólica ('trabalhadores de segunda classe'), fragmentando a identidade coletiva e enfraquecendo a prevenção."
    },
    {
      "id": "pot-problema-precarizacao-e15",
      "difficulty": "medio",
      "question": "No trabalho digital global conhecido como 'crowdwork' ou 'trabalho fantasma' (ghost work — Mary Gray e Siddharth Suri), milhares de pessoas realizam microtarefas mal remuneradas como rotular imagens para treinar inteligência artificial ou moderar vídeos violentos nas redes sociais. Qual risco psicossocial é particularmente agudo nesse setor?",
      "options": [
        "Apenas cansaço visual leve, já que algoritmos filtram previamente todos os conteúdos perturbadores.",
        "Sobrecarga exclusiva de reuniões presenciais e excesso de feedback face a face com supervisores.",
        "Excesso de estabilidade sindical e proteções previdenciárias que desestimulam a inovação técnica.",
        "Invisibilidade laboral, isolamento extremo, pagamento irrisório por tarefa e exposição traumática contínua sem suporte clínico adequado."
      ],
      "correctIndex": 3,
      "explanation": "Por trás da aparência 'mágica' da Inteligência Artificial há um vasto contingente global de trabalhadores invisibilizados (infoproletariado digital). Moderadores de conteúdo e microtrabalhadores enfrentam remuneração por centavos, ausência de direitos, metas por segundo e trauma vicário/TEPT por exposição a violências extremas."
    },
    {
      "id": "pot-problema-precarizacao-e16",
      "difficulty": "medio",
      "question": "Ao detalhar seu modelo tridimensional de Sentido do Trabalho (significado, orientação e coerência), Estelle Morin distingue os componentes 'significado' e 'orientação'. Qual alternativa expressa corretamente esses dois conceitos?",
      "options": [
        "Significado é o valor do salário líquido; orientação é o mapa físico do prédio da organização.",
        "Significado refere-se à representação e valor atribuídos à atividade; orientação refere-se aos objetivos, valores e intenções que guiam a ação no trabalho.",
        "Ambos designam apenas o treinamento inicial oferecido no primeiro dia de integração do novato.",
        "Significado é a obediência às normas da chefia; orientação é o controle rígido do relógio de ponto."
      ],
      "correctIndex": 1,
      "explanation": "No modelo de Estelle Morin, o sentido do trabalho emerge da articulação entre significado (o que o trabalho representa e o valor que tem para o sujeito), orientação (a finalidade e direção que o sujeito busca em sua atividade) e coerência (alinhamento entre o que se espera do trabalho e o que se vive de fato)."
    },
    {
      "id": "pot-problema-precarizacao-e17",
      "difficulty": "medio",
      "question": "Em uma empresa de consultoria, a diretoria publica um comunicado formal reconhecendo o 'direito à desconexão' e proibindo o envio de mensagens após as 18h, mas mantém metas semanais que exigem 60 horas de execução e premia quem entrega relatórios às 8h de segunda-feira. À luz da Psicologia do Trabalho, por que essa política tende a falhar?",
      "options": [
        "Porque o direito à desconexão só se efetiva quando acompanhado de redimensionamento da carga de trabalho e coerência nas metas e critérios de reconhecimento.",
        "Porque basta instalar bloqueadores automáticos de e-mail sem alterar prazos ou volume de entregas.",
        "Porque os trabalhadores preferem voluntariamente trabalhar durante os finais de semana por lazer pessoal.",
        "Porque o direito à desconexão é juridicamente incompatível com qualquer modalidade de trabalho intelectual."
      ],
      "correctIndex": 0,
      "explanation": "Pesquisas sobre hiperconectividade mostram que normas formais de desconexão fracassam quando a organização mantém sobrecarga crônica e recompensas implícitas à disponibilidade 24/7: os trabalhadores acabam trabalhando 'offline' ou em canais paralelos fora do registro, agravando a invisibilidade do desgaste."
    },
    {
      "id": "pot-problema-precarizacao-e18",
      "difficulty": "medio",
      "question": "Na experiência brasileira de Economia Solidária (teorizada por Paul Singer e estudada pela Psicologia Social do Trabalho, como por Leny Sato e Fábio de Oliveira), qual é o potencial psicossocial de empreendimentos autogestionários diante do desemprego e da precarização?",
      "options": [
        "Reproduzir internamente a hierarquia taylorista tradicional para maximizar lucros de investidores externos.",
        "Garantir enriquecimento financeiro rápido individual sem necessidade de participação nas assembleias.",
        "Substituir integralmente as políticas públicas estatais de proteção social e seguridade trabalhista.",
        "Resgatar vínculos de solidariedade, autogestão democrática, dignidade e pertencimento coletivo, embora enfrentando desafios de sustentabilidade no mercado."
      ],
      "correctIndex": 3,
      "explanation": "A Economia Solidária (Paul Singer) propõe propriedade coletiva, divisão equitativa e gestão democrática (autogestão). A Psicologia Social do Trabalho destaca sua potência na reconstrução de sentidos e laços frente ao desemprego, alertando contudo para o risco de 'autoexploração' quando faltam políticas públicas de fomento."
    },
    {
      "id": "pot-problema-precarizacao-e19",
      "difficulty": "dificil",
      "question": "Na análise de Ricardo Antunes sobre o 'privilégio da servidão' no século XXI, o autor recorre a uma expressão aparentemente paradoxal para caracterizar a condição contemporânea da classe trabalhadora. O que essa metáfora denuncia?",
      "options": [
        "Que a automação digital eliminou a necessidade de vender a força de trabalho para garantir a sobrevivência.",
        "Que, diante do desemprego estrutural massivo, aceitar empregos hiperprecarizados, intermitentes ou uberizados passa a ser vivido como um 'privilégio' frente à exclusão total.",
        "Que os trabalhadores plataformizados conquistaram autonomia plena semelhante à dos antigos artesãos livres.",
        "Que o emprego formal protegido pela CLT tornou-se universal em todos os países da América Latina."
      ],
      "correctIndex": 1,
      "explanation": "Em 'O Privilégio da Servidão' (2018), Ricardo Antunes analisa a combinação destrutiva entre desemprego estrutural e plataformas digitais: a ameaça permanente da sobra populacional faz com que submeter-se à servidão digital, sem direitos e com longas jornadas, pareça 'sorte' ou 'privilégio' diante do desamparo absoluto."
    },
    {
      "id": "pot-problema-precarizacao-e20",
      "difficulty": "dificil",
      "question": "Um estudo com entregadores de aplicativo revela que, durante tempestades intensas, o sistema dispara alertas coloridos de 'tarifa dinâmica +40% apenas nos próximos 30 minutos' e oferece bônus cumulativos se o entregador completar 12 corridas seguidas sem recusar nenhuma. Sob a ótica da Psicologia do Trabalho e da gestão algorítmica, esse desenho operacional produz:",
      "options": [
        "Liberdade plena de escolha racional sem qualquer interferência comportamental sobre a decisão do trabalhador.",
        "Redução automática da jornada média diária graças ao ganho imediato proporcionado pelo bônus temporário.",
        "Indução comportamental ('nudging' predatório) que neutraliza a percepção de risco, intensifica a corrida contra o relógio e eleva acidentes graves e mortes no trânsito.",
        "Ampliação genuína da segurança viária ao incentivar pausas preventivas em condições climáticas adversas."
      ],
      "correctIndex": 2,
      "explanation": "A arquitetura comportamental dos aplicativos combina incentivos variáveis, escassez artificial e penalidades ocultas por recusa para induzir o trabalhador a assumir riscos extremos — como trafegar em alta velocidade sob tempestade ou exaustão — transferindo o custo humano dos acidentes inteiramente ao entregador."
    },
    {
      "id": "pot-problema-precarizacao-e21",
      "difficulty": "dificil",
      "question": "Ao investigar os efeitos subjetivos do desemprego de longa duração em adultos de meia-idade demitidos após 20 anos de fábrica, a Psicologia Social do Trabalho observa frequentemente um processo de 'culpabilização internalizada'. Como a ideologia meritocrática neoliberal agrava esse quadro clínico e social?",
      "options": [
        "Ao demonstrar coletivamente as causas históricas do fechamento de postos industriais, aliviando a culpa individual.",
        "Ao substituir a identidade vinculada ao emprego por redes comunitárias de apoio mútuo altamente coesas.",
        "Ao garantir imediatamente renda básica universal e requalificação pública gratuita a todos os demitidos.",
        "Ao converter um problema macroeconômico estrutural em suposta falha pessoal de 'resiliência' ou 'atualização', intensificando vergonha, isolamento e sintomas depressivos."
      ],
      "correctIndex": 3,
      "explanation": "Quando o discurso dominante atribui sucesso e fracasso exclusivamente ao esforço individual ('se não tem emprego, não se qualificou o suficiente'), o desemprego estrutural é vivido como fracasso moral íntimo. Essa psicologização alimenta vergonha, retração dos vínculos, depressão e risco aumentado de agravos à saúde mental."
    },
    {
      "id": "pot-problema-precarizacao-e22",
      "difficulty": "dificil",
      "question": "No debate sobre a 'Indústria 4.0' e a difusão de sistemas de Inteligência Artificial Generativa no trabalho administrativo e criativo, qual posicionamento está alinhado a uma Psicologia Organizacional e do Trabalho crítica e baseada em evidências?",
      "options": [
        "Analisar como a tecnologia é apropriada politicamente — podendo tanto eliminar tarefas penosas quanto intensificar controle, desqualificação e demissões — e defender governança participativa na transição.",
        "Proibir categoricamente qualquer uso de ferramentas digitais nas organizações por serem intrinsecamente patogênicas.",
        "Acreditar que cursos curtos de autoajuda digital bastam sozinhos para absorver milhões de trabalhadores deslocados.",
        "Assumir o determinismo tecnológico de que a IA definirá inevitavelmente um único futuro imutável, cabendo apenas adaptar passivamente os trabalhadores."
      ],
      "correctIndex": 0,
      "explanation": "A POT crítica recusa tanto o tecnofobismo quanto o determinismo tecnológico: o impacto psicossocial da IA e da automação depende das escolhas de gestão, regulação trabalhista e participação dos coletivos — definindo se os ganhos de produtividade reduzem jornadas e qualificam o trabalho ou ampliam precarização e vigilância."
    },
    {
      "id": "pot-problema-precarizacao-e23",
      "difficulty": "dificil",
      "question": "Em sua análise crítica sobre o modelo de funções latentes de Marie Jahoda, psicólogos do trabalho contemporâneos (como David Fryer, com a 'Teoria da Agência') acrescentaram uma ponderação decisiva para compreender o sofrimento no desemprego e no subemprego precarizado. Qual é essa contribuição?",
      "options": [
        "Que as cinco funções latentes de Jahoda operam de modo idêntico independentemente de classe social ou gênero.",
        "Que o dinheiro não tem qualquer relevância para o bem-estar psicológico de pessoas desempregadas.",
        "Que a privação de renda e de segurança material restringe a agência pessoal (capacidade de planejar e decidir a própria vida), e que empregos altamente precarizados podem gerar desgaste tão severo quanto o desemprego.",
        "Que qualquer emprego, mesmo humilhante, violento e precário, sempre protege integralmente a saúde mental."
      ],
      "correctIndex": 2,
      "explanation": "David Fryer complementou Jahoda enfatizando a agência humana (a pobreza e a incerteza bloqueiam projetos de vida e autodeterminação). Além disso, pesquisas longitudinais (como as de Peter Butterworth) mostram que transitar do desemprego para um emprego de baixíssima qualidade psicossocial não melhora — e pode até piorar — a saúde mental."
    },
    {
      "id": "pot-problema-precarizacao-e24",
      "difficulty": "dificil",
      "question": "Na obra da pesquisadora Ursula Huws (dialogando com Ricardo Antunes) sobre o 'cibertariado', por que a autora afirma que a digitalização do trabalho contemporâneo produz uma tensão permanente entre 'mercantilização de novas esferas da vida' e 'invisibilização do trabalho vivo'?",
      "options": [
        "Porque os consumidores passaram a conhecer detalhadamente todas as condições salariais de quem produz cada aplicativo.",
        "Porque tarefas antes domésticas ou informais passam a ser intermediadas e mercantilizadas por plataformas enquanto os trabalhadores reais ficam ocultos por trás de interfaces digitais.",
        "Porque o trabalho digital ocorre em nuvens imateriais que dispensam energia elétrica, infraestrutura física ou esforço humano.",
        "Porque o trabalho em plataformas eliminou completamente a divisão sexual e racial do trabalho no setor de serviços."
      ],
      "correctIndex": 1,
      "explanation": "Ursula Huws analisa a formação do 'cibertariado': atividades de cuidado, limpeza, entrega, atendimento e processamento de dados são padronizadas e monetizadas por grandes plataformas digitais, ao passo que o esforço corporal e psíquico dos trabalhadores permanece encoberto pela tela limpa do aplicativo."
    },
    {
      "id": "pot-problema-precarizacao-e25",
      "difficulty": "dificil",
      "question": "Um escritório de engenharia migra para o teletrabalho integral sem fornecer cadeiras adequadas, ajuda de custo ou pactuação de horários. Passados seis meses, os colaboradores relatam dor lombar, culpa ao se afastar do computador para almoçar e dificuldade de encerrar o expediente mentalmente. Qual conjunto articulado de conceitos da POT explica esse fenômeno?",
      "options": [
        "Transferência de custos produtivos ao trabalhador, borramento das fronteiras casa-trabalho, tecnopresenteísmo e erosão da recuperação psicofisiológica.",
        "Apenas má administração individual do tempo livre, solucionável exclusivamente com aplicativos de agenda pessoal.",
        "Enriquecimento vertical do cargo conforme Herzberg, elevando autonomia e motivação intrínseca.",
        "Efeito Hawthorne positivo gerado pelo aumento da flexibilidade geográfica no ambiente domiciliar."
      ],
      "correctIndex": 0,
      "explanation": "No teletrabalho desregulamentado, a organização transfere custos de infraestrutura (energia, internet, ergonomia) para o domicílio do trabalhador, enquanto a pressão por resposta imediata ('tecnopresenteísmo') apaga as fronteiras espaciais e temporais entre trabalho e descanso, bloqueando o desligamento psicológico (Sonnentag)."
    },
    {
      "id": "pot-problema-precarizacao-e26",
      "difficulty": "dificil",
      "question": "Ao articular os estudos sobre sentidos do trabalho (Estelle Morin) com a análise sociológica da precarização (Ricardo Antunes; Danièle Linhart), qual paradoxo caracteriza frequentemente jovens trabalhadores altamente escolarizados inseridos em contratos flexíveis ou 'startups' hiperaceleradas?",
      "options": [
        "Rejeição completa de qualquer busca por propósito profissional, focando apenas em aposentadoria precoce.",
        "Imunidade psicológica ao esgotamento devido ao ambiente descontraído com jogos e alimentação gratuita.",
        "Forte mobilização subjetiva pelo discurso de 'propósito e autonomia' coexistindo com insegurança contratual, jornadas exaustivas e rápida erosão da saúde mental.",
        "Garantia de estabilidade contratual de longo prazo combinada a ausência de cobrança por resultados."
      ],
      "correctIndex": 2,
      "explanation": "A literatura crítica (Linhart; Antunes; Dardot & Laval) evidencia como a captura do desejo de sentido e realização — simbolizada por escritórios descolados e retórica de 'mudar o mundo' — frequentemente opera junto à pejotização, metas extremas e insegurança, convertendo engajamento em autoexploração exaustiva."
    }
  ]);

  // =========================================================================
  // 8. PODER, BUROCRACIA & INCLUSAO NAS INSTITUICOES (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("pot-problema-conflitos-inst", [
    {
      "id": "pot-problema-conflitos-inst-e01",
      "difficulty": "facil",
      "question": "Na sociologia das organizações de Max Weber, a burocracia moderna foi concebida originalmente como um tipo ideal de dominação racional-legal fundamentado em:",
      "options": [
        "Normas escritas impessoais, hierarquia definida, competência técnica meritocrática e separação entre patrimônio público e privado.",
        "Improviso cotidiano das chefias conforme afinidades políticas momentâneas com cada subordinado.",
        "Laços familiares hereditários, favoritismo afetivo e decisões baseadas no carisma pessoal do chefe.",
        "Abolição completa de registros escritos, regulamentos e divisão formal de atribuições nos serviços."
      ],
      "correctIndex": 0,
      "explanation": "Max Weber descreveu a burocracia como forma racional-legal destinada a superar o patrimonialismo e o arbítrio pessoal por meio da impessoalidade, previsibilidade e competência técnica — alertando, porém, para o risco de aprisionamento na 'gaiola de ferro' da racionalidade instrumental."
    },
    {
      "id": "pot-problema-conflitos-inst-e02",
      "difficulty": "facil",
      "question": "No contexto das relações de trabalho e do direito brasileiro, como se diferenciam o 'assédio sexual por chantagem' (quid pro quo) e o 'assédio sexual por intimidação' (ou ambiental)?",
      "options": [
        "O por chantagem ocorre apenas fora da empresa; o por intimidação ocorre somente em mensagens eletrônicas.",
        "O por intimidação é considerado apenas brincadeira inofensiva sem repercussão ética ou trabalhista.",
        "Ambos exigem obrigatoriamente que o agressor seja o presidente formal da organização.",
        "O por chantagem condiciona benefícios ou manutenção do emprego a favores sexuais em relação hierárquica; o por intimidação cria ambiente hostil e sexualizado, podendo ocorrer inclusive entre pares."
      ],
      "correctIndex": 3,
      "explanation": "A literatura jurídica e de POT distingue duas modalidades: o assédio por chantagem (uso de posição hierárquica para exigir favor sexual sob ameaça ou promessa) e o assédio ambiental/por intimidação (insinuações, gestos, comentários e abordagens indesejadas que tornam o ambiente hostil, inclusive entre colegas do mesmo nível)."
    },
    {
      "id": "pot-problema-conflitos-inst-e03",
      "difficulty": "facil",
      "question": "No Brasil, a Lei nº 14.457/2022 modificou a nomenclatura e as atribuições da CIPA — passando a denominá-la Comissão Interna de Prevenção de Acidentes e de Assédio (CIPA+A) — ao obrigar as empresas abrangidas a:",
      "options": [
        "Substituir as investigações internas de assédio por advertências verbais informais sem registro.",
        "Transferir toda a prevenção de violências no trabalho para clínicas psicológicas externas sem normas internas.",
        "Incluir regras de conduta, canais de denúncia com garantia de anonimato/proteção e capacitações anuais de combate ao assédio sexual e outras violências.",
        "Limitar a atuação da comissão exclusivamente à fiscalização de capacetes, luvas e protetores auriculares."
      ],
      "correctIndex": 2,
      "explanation": "A Lei nº 14.457/2022 ampliou o papel da CIPA para CIPA+A, determinando adoção de código de conduta sobre assédio, procedimentos seguros de recebimento e apuração de denúncias, ações periódicas de sensibilização sobre equidade de gênero e combate a toda forma de violência no trabalho."
    },
    {
      "id": "pot-problema-conflitos-inst-e04",
      "difficulty": "facil",
      "question": "Na Lei Brasileira de Inclusão da Pessoa com Deficiência (LBI — Lei nº 13.146/2015), o conceito de 'desenho universal' aplicado aos espaços, sistemas e processos de trabalho significa:",
      "options": [
        "Exigir que a própria pessoa com deficiência financie todos os recursos assistivos necessários ao cargo.",
        "Conceber ambientes, produtos e tecnologias utilizáveis por todas as pessoas, na maior extensão possível, sem necessidade de adaptação segregada.",
        "Padronizar todos os postos segundo as medidas médias de um jovem adulto sem deficiência física.",
        "Construir anexos físicos separados exclusivamente para profissionais contratados pela Lei de Cotas."
      ],
      "correctIndex": 1,
      "explanation": "A LBI (art. 3º) adota o modelo biopsicossocial e define o desenho universal como concepção inclusiva desde a origem — complementada, quando necessária para demandas específicas, pela 'adaptação razoável' que não imponha ônus desproporcional e assegure igualdade de oportunidades."
    },
    {
      "id": "pot-problema-conflitos-inst-e05",
      "difficulty": "facil",
      "question": "No mercado de trabalho contemporâneo, o fenômeno do 'etarismo' (ou idadismo, cunhado por Robert Butler) manifesta-se principalmente por meio de:",
      "options": [
        "Programas estruturados de convivência intergeracional e compartilhamento de experiências entre equipes.",
        "Critérios objetivos de avaliação técnica baseados exclusivamente nas entregas reais do cargo.",
        "Políticas de aprendizagem contínua voltadas a trabalhadores de todas as faixas etárias na empresa.",
        "Estereótipos, preconceitos e discriminação baseados na idade — excluindo sobretudo profissionais 50+, mas também desqualificando jovens."
      ],
      "correctIndex": 3,
      "explanation": "O etarismo no trabalho naturaliza preconceitos ligados à idade cronológica: trabalhadores mais velhos (50+) são frequentemente rotulados como 'resistentes à tecnologia' e barrados em seleções, enquanto jovens também sofrem desqualificação como 'imaturos' ou 'descomprometidos'."
    },
    {
      "id": "pot-problema-conflitos-inst-e06",
      "difficulty": "facil",
      "question": "Na classificação clássica das bases de poder nas organizações formulada por John French e Bertram Raven, qual tipo de poder deriva especificamente do conhecimento técnico especializado, da competência reconhecida e do domínio de saberes valiosos?",
      "options": [
        "Poder legítimo, conferido automaticamente apenas pela posição formal no organograma.",
        "Poder coercitivo, sustentado exclusivamente na capacidade de aplicar punições e demissões.",
        "Poder de competência (ou poder de especialista), reconhecido pelos pares pela maestria e saber técnico.",
        "Poder de recompensa, restrito à distribuição financeira de bônus salariais anuais."
      ],
      "correctIndex": 2,
      "explanation": "French e Raven (1959) classificaram cinco bases clássicas de poder: legítimo (cargo formal), de recompensa, coercitivo (punição), referente (admiração/identificação pessoal) e de competência/especialista (conhecimento técnico reconhecido), posteriormente ampliadas pelo poder informacional."
    },
    {
      "id": "pot-problema-conflitos-inst-e07",
      "difficulty": "facil",
      "question": "Na Lei de Cotas brasileira (Lei nº 8.213/1991, art. 93), empresas com 100 ou mais empregados devem preencher um percentual progressivo de seus cargos com beneficiários reabilitados ou pessoas com deficiência habilitadas. Qual faixa percentual vigora nessa norma?",
      "options": [
        "Percentual progressivo de 2% (de 100 a 200 empregados) até 5% (acima de 1.000 empregados).",
        "Percentual fixo único de 1% para qualquer empresa privada independente do porte.",
        "Reserva puramente voluntária sem percentuais definidos nem fiscalização trabalhista.",
        "Entre 10% e 25% das vagas exclusivamente em funções administrativas de nível superior."
      ],
      "correctIndex": 0,
      "explanation": "O art. 93 da Lei nº 8.213/1991 estabelece escalas progressivas: 2% (100 a 200 empregados), 3% (201 a 500), 4% (501 a 1.000) e 5% (1.001 em diante). Na POT crítica, a cota é compreendida como ação afirmativa reparatória de barreiras históricas, ponto de partida para inclusão efetiva."
    },
    {
      "id": "pot-problema-conflitos-inst-e08",
      "difficulty": "facil",
      "question": "Para que um Canal de Ética ou Ouvidoria institucional cumpra de fato seu papel protetivo contra assédio, discriminação e irregularidades, qual requisito operacional é indispensável?",
      "options": [
        "Exigência obrigatória de identificação pública do denunciante no mural interno para validar a queixa.",
        "Independência na apuração, opção de anonimato, confidencialidade rigorosa e garantia efetiva de não retaliação ao denunciante.",
        "Encaminhamento imediato de todas as denúncias diretamente ao chefe imediato acusado para que ele decida o caso.",
        "Arquivamento sigiloso de todas as reclamações sem retorno ao denunciante nem medidas corretivas."
      ],
      "correctIndex": 1,
      "explanation": "Sem independência de governança (especialmente quando o denunciado ocupa cargo de poder), confidencialidade, proteção real contra retaliação e investigação imparcial com consequências proporcionais, o canal ético perde credibilidade e reforça o silenciamento organizacional."
    },
    {
      "id": "pot-problema-conflitos-inst-e09",
      "difficulty": "facil",
      "question": "Em políticas institucionais de inclusão voltadas a pessoas trans e travestis no ambiente de trabalho, quais medidas básicas asseguram dignidade e respeito cotidiano desde o ingresso na organização?",
      "options": [
        "Restringir o diálogo sobre diversidade de gênero apenas a uma postagem simbólica anual nas redes sociais.",
        "Exigir que a pessoa utilize obrigatoriamente o nome de registro civil até concluir eventual cirurgia médica.",
        "Alocar profissionais trans apenas em setores de bastidores sem contato com clientes para 'evitar constrangimentos'.",
        "Garantir uso irrestrito do nome social em crachás, e-mails e sistemas, acesso seguro ao banheiro conforme identidade de gênero e letramento das equipes."
      ],
      "correctIndex": 3,
      "explanation": "A inclusão real de pessoas trans e travestis demanda respeito imediato ao nome social e pronomes em todos os sistemas internos, segurança no uso de espaços comuns, acesso equitativo a vagas qualificadas e formação continuada das lideranças contra a transfobia institucional."
    },
    {
      "id": "pot-problema-conflitos-inst-e10",
      "difficulty": "medio",
      "question": "Na obra 'O Pacto da Branquitude', a psicóloga social brasileira Cida Bento analisa como desigualdades raciais persistem nas organizações mesmo quando executivos se declaram 'não racistas'. O que explica esse 'pacto narcísico'?",
      "options": [
        "Falta de interesse de profissionais negros em concorrer a posições de liderança técnica e executiva.",
        "Apenas leis explícitas vigentes no Brasil que proíbem pessoas negras de assumir cargos de direção.",
        "Um acordo tácito e não verbalizado de autopreservação de privilégios pelo qual grupos brancos favorecem seus semelhantes via redes de indicação e critérios subjetivos como 'fit cultural'.",
        "Diferenças biológicas de perfil comportamental comprovadas em testes psicométricos padronizados."
      ],
      "correctIndex": 2,
      "explanation": "Cida Bento demonstra que o racismo institucional se perpetua silenciosamente pelo pacto narcísico da branquitude: redes homogêneas de indicação, critérios vagos de 'perfil cultural' e naturalização de espaços de liderança exclusivamente brancos mantêm privilégios sem precisar de declarações racistas abertas."
    },
    {
      "id": "pot-problema-conflitos-inst-e11",
      "difficulty": "medio",
      "question": "Em 'O Fenômeno Burocrático', o sociólogo francês Michel Crozier mostrou que, mesmo nas organizações mais rigidamente regulamentadas, o poder real não coincide apenas com o organograma formal porque emerge do controle das chamadas:",
      "options": [
        "Normas escritas idênticas divulgadas abertamente a todos os departamentos da instituição.",
        "Zonas de incerteza relevantes (como domínio técnico de manutenção, fluxos de informação e relações com o ambiente), negociadas estrategicamente pelos atores.",
        "Avaliações psicométricas individuais aplicadas durante o processo de recrutamento externo.",
        "Reuniões festivas mensais organizadas pelo setor de comunicação interna."
      ],
      "correctIndex": 1,
      "explanation": "Michel Crozier (em seu célebre estudo de fábricas francesas de tabaco) demonstrou que regras burocráticas nunca eliminam totalmente a incerteza: quem controla uma zona crítica de incerteza (como os técnicos de manutenção diante de máquinas que quebram) conquista margem real de poder informal sobre o sistema."
    },
    {
      "id": "pot-problema-conflitos-inst-e12",
      "difficulty": "medio",
      "question": "Nos estudos sobre desigualdade de gênero e raça nas organizações, o conceito de 'penhasco de vidro' (glass cliff — Michelle Ryan e Alex Haslam) descreve o fenômeno pelo qual mulheres e pessoas negras têm maior probabilidade relativa de serem nomeadas para cargos de alta liderança justamente quando:",
      "options": [
        "A organização enfrenta crises severas e risco elevado de fracasso, expondo essas lideranças a maior escrutínio e chance de queda.",
        "A empresa atravessa seu período de maior estabilidade financeira, recursos abundantes e apoio unânime.",
        "O setor econômico registra crescimento acelerado sem nenhuma ameaça reputacional ou orçamentária.",
        "Os conselhos administrativos adotam políticas robustas de equidade salarial e mentoria estruturada."
      ],
      "correctIndex": 0,
      "explanation": "Além do 'teto de vidro' (barreiras à ascensão), Ryan e Haslam identificaram o 'penhasco de vidro': grupos sub-representados são frequentemente chamados a liderar em cenários precários ou de crise aguda; quando a crise persiste, o fracasso é injustamente atribuído à sua suposta incompetência."
    },
    {
      "id": "pot-problema-conflitos-inst-e13",
      "difficulty": "medio",
      "question": "Na inclusão laboral de pessoas com deficiência intelectual ou psicossocial, a metodologia do 'Emprego Apoiado' (Supported Employment) rompe com o modelo segregado das 'oficinas protegidas' porque propõe:",
      "options": [
        "Substituir o salário formal por bolsas assistenciais simbólicas sem vínculo empregatício nem direitos.",
        "Inserir diretamente a pessoa no mercado aberto de trabalho com remuneração justa, oferecendo apoios personalizados no posto e cultivando suportes naturais na equipe.",
        "Treinar a pessoa indefinidamente em centros isolados até que ela atinja autonomia total antes de qualquer contratação.",
        "Concentrar todos os profissionais com deficiência em um único setor separado sem contato com os demais colegas."
      ],
      "correctIndex": 1,
      "explanation": "Baseado no princípio 'colocar e depois treinar' (place then train), o Emprego Apoiado assegura acesso direto ao trabalho competitivo remunerado, com suporte de um técnico de apoio que adapta rotinas, sensibiliza pares e reduz gradativamente sua presença conforme se fortalecem os apoios naturais."
    },
    {
      "id": "pot-problema-conflitos-inst-e14",
      "difficulty": "medio",
      "question": "Uma empresa de tecnologia afirma ser inclusiva para pessoas com deficiência visual, mas utiliza um sistema interno de ponto eletrônico, intranet e treinamentos em vídeo sem audiodescrição nem compatibilidade com leitores de tela. Segundo a tipologia da LBI (Lei nº 13.146/2015), essa situação configura principalmente:",
      "options": [
        "Barreira estritamente arquitetônica ligada apenas à ausência de rampas na entrada do edifício.",
        "Incapacidade técnica individual do trabalhador para atuar na área de tecnologia da informação.",
        "Cumprimento integral da Lei de Cotas, visto que a empresa já efetivou a assinatura do contrato formal.",
        "Barreiras tecnológicas e comunicacionais/informacionais que violam o direito à acessibilidade e à adaptação razoável."
      ],
      "correctIndex": 3,
      "explanation": "A LBI (art. 3º, IV) detalha múltiplas barreiras que produzem a deficiência na interação com o ambiente — entre elas as tecnológicas e as nas comunicações e na informação. Contratar sem garantir acessibilidade digital (leitores de tela, contraste, legendas/Libras, audiodescrição) inviabiliza a autonomia e a carreira."
    },
    {
      "id": "pot-problema-conflitos-inst-e15",
      "difficulty": "medio",
      "question": "Ao conduzir a gestão de conflitos institucionais, em qual situação a indicação de 'mediação interpessoal' ou 'círculo restaurativo' entre as partes é CONTRAINDICADA do ponto de vista ético e técnico?",
      "options": [
        "Em falhas recorrentes de comunicação entre colegas de equipe sobre divisão de tarefas em um projeto.",
        "Em divergências operacionais entre duas áreas técnicas com poder equivalente sobre fluxos de atendimento.",
        "Em denúncias de assédio sexual, violência grave ou assédio moral abusivo com forte assimetria de poder, que exigem apuração, proteção e responsabilização.",
        "Em tensões intergeracionais relativas a estilos de comunicação e uso de ferramentas digitais no setor."
      ],
      "correctIndex": 2,
      "explanation": "A mediação pressupõe voluntariedade, equilíbrio mínimo de poder e boa-fé negociável. Colocar uma vítima de assédio sexual ou violência sistemática frente a frente com o agressor hierárquico para 'entrar em acordo' promove revitimização, silenciamento e impunidade institucional."
    },
    {
      "id": "pot-problema-conflitos-inst-e16",
      "difficulty": "medio",
      "question": "Na obra 'Racismo Estrutural', Silvio Almeida diferencia racismo individual, racismo institucional e racismo estrutural. Segundo essa análise, por que uma organização não supera o racismo apenas punindo insultos raciais explícitos e adotando postura 'neutra/daltônica' (colorblind)?",
      "options": [
        "Porque o racismo estrutura historicamente a distribuição de oportunidades, poder e critérios de seleção, exigindo políticas ativas de equidade e revisão institucional.",
        "Porque o racismo institucional ocorre apenas em órgãos públicos e não se manifesta em empresas privadas.",
        "Porque a postura neutra garante automaticamente a paridade racial na diretoria em poucos meses.",
        "Porque insultos explícitos são a única forma pela qual o racismo produz exclusão no mercado de trabalho."
      ],
      "correctIndex": 0,
      "explanation": "Silvio Almeida demonstra que o racismo não é anomalia moral individual, mas dimensão estrutural reproduzida cotidianamente pelo funcionamento 'normal' das instituições. A aparente neutralidade ('tratamos todos igual') conserva desigualdades de partida, demandando diagnóstico racial, ações afirmativas e transformação da governança."
    },
    {
      "id": "pot-problema-conflitos-inst-e17",
      "difficulty": "medio",
      "question": "Nos estudos sobre inclusão de pessoas neurodivergentes no trabalho (como profissionais autistas, com TDAH ou dislexia), o conceito de 'mascaramento' (masking) alerta as organizações para qual risco psicossocial?",
      "options": [
        "A recusa dos profissionais neurodivergentes em cumprir metas técnicas mesmo quando há clareza comunicacional.",
        "A necessidade obrigatória de isolar profissionais neurodivergentes em tarefas repetitivas sem interação.",
        "O desgaste emocional intenso e risco de esgotamento quando o trabalhador precisa suprimir constantemente suas características sensoriais e comunicacionais para caber em normas neurotípicas rígidas.",
        "O aumento imediato da produtividade sempre que escritórios adotam ambientes abertos ruidosos e instruções implícitas."
      ],
      "correctIndex": 2,
      "explanation": "O paradigma da neurodiversidade desloca o olhar do 'déficit' para a adequação ambiental e comunicacional. Exigir mascaramento constante (forçar contato visual, tolerar hipersensibilidade sensorial sem ajustes, decifrar subtextos ambíguos) gera exaustão severa; ajustes simples (clareza escrita, fones, pausas, ambientes regulados) ampliam saúde e desempenho."
    },
    {
      "id": "pot-problema-conflitos-inst-e18",
      "difficulty": "medio",
      "question": "Em uma instituição bancária, pesquisas internas indicam que mulheres compõem 58% da força de trabalho geral, mas apenas 16% da diretoria executiva, concentrando-se em áreas de suporte e atendimento enquanto homens predominam em investimentos e cargos decisórios. Na sociologia do trabalho (Helena Hirata; Danièle Kergoat), esse padrão ilustra:",
      "options": [
        "Superação completa da divisão sexual do trabalho pela presença majoritária feminina na base.",
        "A articulação entre segregação horizontal (distribuição desigual por áreas) e segregação vertical (sub-representação no topo) própria da divisão sexual do trabalho.",
        "Ausência de barreiras de gênero, já que o percentual total de mulheres supera a metade do quadro.",
        "Simples escolha vocacional natural e livre de condicionantes históricos ou sociais."
      ],
      "correctIndex": 1,
      "explanation": "Hirata e Kergoat definem a divisão sexual do trabalho por dois princípios organizadores: separação (trabalhos de homens vs. de mulheres — segregação horizontal) e hierarquização (maior valorização material e simbólica dos espaços masculinos — segregação vertical), frequentemente agravados pela penalidade da maternidade."
    },
    {
      "id": "pot-problema-conflitos-inst-e19",
      "difficulty": "dificil",
      "question": "Na crítica contemporânea ao chamado 'compliance burocrático' (ou paper compliance — programas de integridade voltados apenas à blindagem jurídica da marca) em contraste com uma cultura ética viva, qual falha estrutural costuma expor a contradição de tais programas?",
      "options": [
        "A proteção sistemática a executivos de alto faturamento ('estrelas tóxicas') enquanto infrações equivalentes na base recebem punições exemplares.",
        "A existência de código de conduta escrito em linguagem acessível a todos os níveis da empresa.",
        "A autonomia investigativa do comitê de ética em relação à diretoria comercial responsável pelas metas.",
        "A divulgação periódica de estatísticas agregadas e anonimizadas sobre denúncias apuradas no ano."
      ],
      "correctIndex": 0,
      "explanation": "Quando o programa de integridade aplica rigor seletivo — tolerando assédio ou fraude praticados por executivos de alto resultado financeiro —, revela-se um compliance meramente cosmético. Essa seletividade destrói a justiça procedimental, incentiva a omissão das testemunhas e institucionaliza o silenciamento."
    },
    {
      "id": "pot-problema-conflitos-inst-e20",
      "difficulty": "dificil",
      "question": "Ao discutir os limites éticos e políticos do uso da Comunicação Não Violenta (CNV, de Marshall Rosenberg) em programas organizacionais de mediação de conflitos, uma leitura crítica da Psicologia Institucional adverte que a CNV pode ser instrumentalizada de modo conservador quando:",
      "options": [
        "Promove escuta ativa de necessidades legítimas em pactuações coletivas de rotina de trabalho.",
        "É combinada com revisão transparente de regras institucionais, carga de trabalho e canais de responsabilização.",
        "Auxilia equipes com poder equilibrado a distinguir observações concretas de julgamentos apressados.",
        "É usada para policiar o tom emocional ('tone policing') de trabalhadores que denunciam racismo, assédio ou injustiça estrutural, deslocando o conflito político para 'falta de empatia individual'."
      ],
      "correctIndex": 3,
      "explanation": "Ferramentas dialógicas como a CNV são úteis para qualificar conversas interpessoais, mas em contextos de opressão institucional podem ser capturadas para silenciar denúncias legítimas sob o pretexto de 'falta de serenidade' — exigindo do psicólogo análise das assimetrias reais de poder."
    },
    {
      "id": "pot-problema-conflitos-inst-e21",
      "difficulty": "dificil",
      "question": "Na discussão sobre a 'gaiola de ferro' burocrática em Max Weber articulada à Psicologia Institucional contemporânea, o que caracteriza a 'alienação burocrática' em profissionais de linha de frente (como assistentes sociais, psicólogos e médicos de serviços públicos sobrecarregados)?",
      "options": [
        "A ampliação da autonomia profissional e do controle democrático das equipes sobre os indicadores.",
        "O divórcio entre a finalidade ética do cuidado e o cumprimento mecânico de formulários, metas e carimbos, convertendo o usuário em mero número de protocolo.",
        "A criação coletiva de fluxos mais ágeis e acolhedores em diálogo com os usuários do território.",
        "A ausência de registros técnicos formais ou de regulamentação sanitária nos atendimentos."
      ],
      "correctIndex": 1,
      "explanation": "Weber alertou que a racionalidade meio-fim (instrumental), quando hipertrofiada, aprisiona os sujeitos em uma 'gaiola de ferro'. Nas instituições de cuidado, a alienação burocrática substitui o vínculo humano e o propósito social pela obediência ritualística a métricas e papéis, gerando cinismo e violência institucional."
    },
    {
      "id": "pot-problema-conflitos-inst-e22",
      "difficulty": "dificil",
      "question": "Em uma indústria tradicional, a diretoria decide enfrentar o etarismo laboral criando um programa de convivência intergeracional após perceber altos índices de conflito entre técnicos veteranos (55+) e engenheiros recém-formados (24). Qual desenho de intervenção está alinhado às evidências da POT sobre equidade etária?",
      "options": [
        "Rotular todos os jovens como 'Geração Z impaciente' e todos os veteranos como 'Boomers rígidos' em palestras estereotipadas.",
        "Separar rigidamente os turnos por faixa etária para evitar contato cotidiano entre gerações diferentes.",
        "Eliminar vieses etários na seleção e na formação, instituir mentoria bidirecional (técnica e digital) e valorizar complementaridade de saberes sem essencialismo geracional.",
        "Direcionar verbas de capacitação exclusivamente para colaboradores abaixo de 35 anos devido ao suposto retorno mais longo."
      ],
      "correctIndex": 2,
      "explanation": "Pesquisas recentes em POT criticam o 'essencialismo geracional' (caricaturas rígidas de gerações X, Y, Z) porque reforça o etarismo. Intervenções eficazes combatem barreiras etárias na seleção e no acesso a T&D, promovem mentoria mútua/reversa e estruturam projetos colaborativos entre diferentes trajetórias."
    },
    {
      "id": "pot-problema-conflitos-inst-e23",
      "difficulty": "dificil",
      "question": "No estudo do 'whistleblowing' (denúncia ética de irregularidades graves por membros internos da organização), pesquisadores como Janet Near e Marcia Miceli destacam que a principal razão pela qual trabalhadores silenciam mesmo presenciando fraudes ou violência institucional é:",
      "options": [
        "A combinação entre descrença de que alguma mudança real ocorrerá (futilidade percebida) e medo fundado de retaliação profissional, ostracismo ou demissão.",
        "Certeza absoluta de que a organização premiará publicamente quem expuser falhas da alta diretoria.",
        "Falta de interesse pessoal pela integridade do serviço ou pelo bem-estar dos colegas afetados.",
        "Desconhecimento total da diferença moral entre condutas éticas e atos ilícitos no ambiente laboral."
      ],
      "correctIndex": 0,
      "explanation": "A literatura sobre silenciamento organizacional (Morrison & Milliken) e whistleblowing (Near & Miceli) evidencia dois motores decisivos do silêncio: percepção de futilidade ('nada vai mudar') e medo real de represálias. Proteger denunciantes e dar transparência às ações corretivas são condições para romper esse ciclo."
    },
    {
      "id": "pot-problema-conflitos-inst-e24",
      "difficulty": "dificil",
      "question": "Uma universidade privada abre processo seletivo afirmativo exclusivo para docentes negros e indígenas visando corrigir a sub-representação histórica de seu corpo docente (96% branco). Setores internos protestam alegando 'violação da meritocracia'. À luz dos estudos sobre equidade institucional e do STF (ADPF 186 / ADC 41), qual fundamentação técnica e ética sustenta essa política?",
      "options": [
        "Ações afirmativas dispensam critérios acadêmicos de qualificação docente durante o processo seletivo.",
        "Políticas afirmativas aplicam-se apenas a universidades públicas federais, sendo ilegalmente vedadas a instituições privadas.",
        "O conceito de meritocracia pressupõe que todas as pessoas partem historicamente das mesmas condições socioeconômicas e raciais.",
        "A igualdade material exige ações afirmativas temporárias e estruturadas para corrigir desigualdades históricas de acesso, qualificando a diversidade epistêmica e a justiça institucional."
      ],
      "correctIndex": 3,
      "explanation": "A igualdade meramente formal reproduz desigualdades históricas quando os pontos de partida são profundamente desiguais. Ações afirmativas — validadas constitucionalmente e defendidas pela POT crítica — ampliam a igualdade material de oportunidades, rompem o pacto da branquitude e enriquecem a produção de saber."
    },
    {
      "id": "pot-problema-conflitos-inst-e25",
      "difficulty": "dificil",
      "question": "Em uma secretaria municipal de saúde, agentes comunitárias relatam que a 'penalidade da maternidade' (motherhood penalty) bloqueia suas promoções a coordenações de unidade, pois chefias presumem menor disponibilidade após a licença-maternidade, enquanto colegas homens que se tornam pais recebem frequentemente aumento de prestígio ('prêmio da paternidade'). Qual conjunto de ações institucionais enfrenta estruturalmente essa iniquidade?",
      "options": [
        "Realizar apenas homenagens simbólicas no Dia das Mães mantendo inalterados os critérios atuais de ascensão.",
        "Estabelecer critérios objetivos e transparentes de promoção, licença parental ampliada e equitativa, flexibilização responsável e avaliação por resultados — não por disponibilidade ilimitada.",
        "Exigir das mulheres comprometimento voluntário de trabalhar durante a licença-maternidade para provar engajamento.",
        "Substituir todas as lideranças femininas por temporários sem dependentes para reduzir custos operacionais."
      ],
      "correctIndex": 1,
      "explanation": "Pesquisas de Shelley Correll e estudos latino-americanos documentam a penalidade da maternidade (e o contraste do 'fatherhood bonus'). Enfrentá-la exige mudar a estrutura de trabalho: transparência em promoções, corresponsabilidade no cuidado via licença parental equitativa, creches/apoio e desvinculação de mérito de jornadas extensivas presenciais."
    },
    {
      "id": "pot-problema-conflitos-inst-e26",
      "difficulty": "dificil",
      "question": "Ao ser convidado para assessorar a reestruturação do comitê de diversidade, ética e mediação de conflitos de uma grande organização, qual indicador demonstra que a instituição superou o 'diversismo cosmético' (diversity washing) e construiu inclusão substantiva?",
      "options": [
        "Aumento do orçamento publicitário em campanhas externas de datas comemorativas sem metas internas mensuráveis.",
        "Criação de grupos de afinidade voluntários não remunerados responsabilizados sozinhos por resolver todos os problemas de racismo e capacitismo da empresa.",
        "Equidade salarial auditada, presença de grupos historicamente sub-representados em cargos de poder, retenção equitativa, acessibilidade efetiva e queda de impunidade em denúncias.",
        "Presença exclusiva de profissionais de grupos minorizados em cargos operacionais de entrada sem representação decisória."
      ],
      "correctIndex": 2,
      "explanation": "A inclusão substantiva diferencia-se do 'diversity washing' pela redistribuição real de poder, recursos e oportunidades: auditoria salarial e de promoções, liderança diversa, acessibilidade integral, responsabilização efetiva diante de violências e governança financiada pela organização — e não sobrecarregando voluntariamente os próprios grupos minorizados."
    }
  ]);
})();
