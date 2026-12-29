(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.MINIGAMES = window.PsicoQuest.MINIGAMES || {};
  window.PsicoQuest.MINIGAMES.whoSaidIt = window.PsicoQuest.MINIGAMES.whoSaidIt || [];
  window.PsicoQuest.MINIGAMES.matchSets = window.PsicoQuest.MINIGAMES.matchSets || [];
  window.PsicoQuest.MINIGAMES.trueOrMyth = window.PsicoQuest.MINIGAMES.trueOrMyth || [];

  var extraWhoSaidIt = [
    {
      id: "wsi-31",
      difficulty: "facil",
      quote: "Não foi a crítica do seu chefe que provocou esse desespero, mas a exigência absolutista de que você 'DEVE ser aprovado por todos o tempo todo'. Vamos disputar essa crença rígida e transformá-la em uma preferência flexível?",
      context: "Sessão clínica trabalhando perfeccionismo e exigências absolutistas no modelo ABCDE",
      approachId: "tcc",
      correctApproachId: "tcc",
      options: [
        "TREC (Terapia Racional Emotiva)",
        "Psicanálise Lacaniana",
        "Terapia Narrativa",
        "Daseinsanalyse"
      ],
      correctIndex: 0,
      explanation: "A identificação de exigências absolutistas ('devo', 'tenho que'), a distinção entre crenças irracionais e preferências flexíveis e o debate ativo (modelo ABCDE) são marcas da TREC de Albert Ellis."
    },
    {
      id: "wsi-32",
      difficulty: "medio",
      quote: "Quando o seu parceiro demora a responder, parece que entra em cena o modo Criança Vulnerável e uma ferida emocional antiga de abandono formada na infância. Quero oferecer uma reparentalização limitada para fortalecer o seu Adulto Saudável.",
      context: "Atendimento focado em padrões relacionais repetitivos e modos emocionais",
      approachId: "tcc",
      correctApproachId: "tcc",
      options: [
        "DBT (Comportamental Dialética)",
        "Terapia dos Esquemas",
        "Psicologia Arquetípica (Hillman)",
        "FAP (Analítica Funcional)"
      ],
      correctIndex: 1,
      explanation: "Modos (Criança Vulnerável, Adulto Saudável), padrões precoces desadaptativos (como abandono) e reparentalização limitada são conceitos nucleares da Terapia dos Esquemas de Jeffrey Young."
    },
    {
      id: "wsi-33",
      difficulty: "facil",
      quote: "Em vez de gastar toda a sua energia lutando para controlar ou eliminar a ansiedade antes de viver, que tal cultivarmos flexibilidade psicológica: abrir espaço para esse desconforto e dar passos concretos na direção do que realmente importa para você?",
      context: "Intervenção contextual voltada a valores e aceitação de eventos privados",
      approachId: "tcc",
      correctApproachId: "tcc",
      options: [
        "TREC (Terapia Racional Emotiva)",
        "Winnicott (Relações Objetais)",
        "ACT (Aceitação e Compromisso)",
        "Terapia Experiencial (Satir)"
      ],
      correctIndex: 2,
      explanation: "Abandonar a agenda de controle/esquiva experiencial para promover flexibilidade psicológica, aceitação e ação comprometida com valores define a ACT (Steven Hayes)."
    },
    {
      id: "wsi-34",
      difficulty: "medio",
      quote: "Vamos caminhar no equilíbrio entre dois polos: validar profundamente o quanto sua dor faz sentido neste momento e, ao mesmo tempo, treinar habilidades concretas de tolerância ao mal-estar e regulação emocional para atravessar a crise sem se ferir.",
      context: "Manejo de desregulação emocional intensa e impulsividade em crise",
      approachId: "tcc",
      correctApproachId: "tcc",
      options: [
        "CFT (Focada na Compaixão)",
        "Psicanálise Lacaniana",
        "Terapia dos Esquemas",
        "DBT (Comportamental Dialética)"
      ],
      correctIndex: 3,
      explanation: "A síntese dialética entre validação radical e mudança comportamental, somada ao treino estruturado de habilidades (tolerância ao mal-estar, regulação emocional, mindfulness e efetividade interpessoal), caracteriza a DBT de Marsha Linehan."
    },
    {
      id: "wsi-35",
      difficulty: "dificil",
      quote: "O inconsciente está estruturado como uma linguagem: escutemos esse significante que insiste na sua fala e o modo como o seu desejo se entrelaça ao desejo do Outro, para além das capturas do registro imaginário.",
      context: "Escuta clínica atenta aos significantes e aos registros da experiência subjetiva",
      approachId: "psicanalise",
      correctApproachId: "psicanalise",
      options: [
        "Psicanálise Lacaniana",
        "Daseinsanalyse",
        "Psicologia Arquetípica (Hillman)",
        "Terapia Narrativa"
      ],
      correctIndex: 0,
      explanation: "A tese do inconsciente estruturado como linguagem, a primazia do significante, o grande Outro e a articulação entre Real, Simbólico e Imaginário pertencem ao ensino de Jacques Lacan."
    },
    {
      id: "wsi-36",
      difficulty: "medio",
      quote: "Desde muito cedo você precisou se adaptar tão perfeitamente às falhas do ambiente que ergueu um falso self submisso para se proteger. Aqui na sessão, o brincar e uma sustentação confiável podem abrir um espaço potencial para seu gesto espontâneo.",
      context: "Sessão com paciente que relata sensação crônica de vazio e submissão",
      approachId: "psicanalise",
      correctApproachId: "psicanalise",
      options: [
        "Terapia dos Esquemas",
        "Winnicott (Relações Objetais)",
        "ACT (Aceitação e Compromisso)",
        "Terapia Experiencial (Satir)"
      ],
      correctIndex: 1,
      explanation: "Falso self defensivo, espaço potencial, gesto espontâneo, brincar e sustentação confiável (holding) são formulações clássicas de Donald Winnicott na psicanálise das relações objetais."
    },
    {
      id: "wsi-37",
      difficulty: "medio",
      quote: "Quando a tensão sobe em casa, você assume a postura de apaziguador, escondendo suas necessidades para evitar briga, enquanto ele assume a postura de acusador. Vamos experimentar uma comunicação congruente, alinhando autoestima, corpo e fala?",
      context: "Sessão familiar trabalhando posturas defensivas sob estresse",
      approachId: "sistemica",
      correctApproachId: "sistemica",
      options: [
        "FAP (Analítica Funcional)",
        "DBT (Comportamental Dialética)",
        "Terapia Experiencial (Satir)",
        "CFT (Focada na Compaixão)"
      ],
      correctIndex: 2,
      explanation: "As posturas comunicacionais sob estresse (apaziguador, acusador, computador, distrator), o foco na autoestima e a busca pela comunicação congruente são marcas da terapia familiar experiencial de Virginia Satir."
    },
    {
      id: "wsi-38",
      difficulty: "facil",
      quote: "Você não é o problema — o problema é o problema. Quando foi a última vez em que a Culpa tentou ditar suas decisões, mas você conseguiu resistir e abrir um desfecho único para reescrever sua própria história?",
      context: "Conversa terapêutica para romper com histórias dominantes saturadas de problema",
      approachId: "sistemica",
      correctApproachId: "sistemica",
      options: [
        "TREC (Terapia Racional Emotiva)",
        "Psicanálise Lacaniana",
        "Winnicott (Relações Objetais)",
        "Terapia Narrativa"
      ],
      correctIndex: 3,
      explanation: "A externalização do problema ('a pessoa não é o problema'), a busca por acontecimentos extraordinários (desfechos únicos) e a re-autoria de histórias definem a Terapia Narrativa de Michael White e David Epston."
    },
    {
      id: "wsi-39",
      difficulty: "medio",
      quote: "Seu sistema de ameaça e autoproteção ficou hiperativado por anos de vergonha e autocrítica severa. Vamos cultivar deliberadamente o sistema de calma e afiliação, desenvolvendo um tom interno acolhedor, sábio e corajoso diante da dor.",
      context: "Intervenção voltada à vergonha crônica e autocrítica punitiva",
      approachId: "tcc",
      correctApproachId: "tcc",
      options: [
        "CFT (Focada na Compaixão)",
        "ACT (Aceitação e Compromisso)",
        "Terapia dos Esquemas",
        "Terapia Experiencial (Satir)"
      ],
      correctIndex: 0,
      explanation: "O modelo dos três sistemas de regulação emocional (ameaça, busca/incentivo e calma/afiliação) aplicado ao manejo da vergonha e da autocrítica é a base da CFT (Terapia Focada na Compaixão) de Paul Gilbert."
    },
    {
      id: "wsi-40",
      difficulty: "dificil",
      quote: "Isso que você acabou de fazer comigo aqui — mudar de assunto no instante em que ficou vulnerável — é um comportamento clinicamente relevante acontecendo ao vivo na nossa relação. Se você arriscar expressar o que sente agora, quero responder naturalmente reforçando esse passo.",
      context: "Uso da relação terapêutica ao vivo como contexto de mudança comportamental",
      approachId: "behaviorismo",
      correctApproachId: "behaviorismo",
      options: [
        "DBT (Comportamental Dialética)",
        "FAP (Analítica Funcional)",
        "Terapia Narrativa",
        "Daseinsanalyse"
      ],
      correctIndex: 1,
      explanation: "Observar comportamentos clinicamente relevantes (CRBs) ocorrendo ao vivo na sessão e responder com reforçamento natural contingente na relação terapêutica é o coração da FAP (Kohlenberg e Tsai)."
    },
    {
      id: "wsi-41",
      difficulty: "dificil",
      quote: "Em vez de reduzir seu sofrimento a uma engrenagem interna defeituosa, vamos compreendê-lo fenomenologicamente como um modo de ser-no-mundo: de que maneira o seu horizonte de possibilidades e sua abertura existencial se estreitaram nesse momento da vida?",
      context: "Escuta fenomenológico-existencial inspirada na analítica de Heidegger",
      approachId: "humanismo",
      correctApproachId: "humanismo",
      options: [
        "Psicologia Arquetípica (Hillman)",
        "Winnicott (Relações Objetais)",
        "Daseinsanalyse",
        "Psicanálise Lacaniana"
      ],
      correctIndex: 2,
      explanation: "Compreender o sofrimento psíquico como restrição dos modos de ser-no-mundo e abertura existencial, articulando fenomenologia e Heidegger, caracteriza a Daseinsanalyse (Medard Boss e Ludwig Binswanger)."
    },
    {
      id: "wsi-42",
      difficulty: "dificil",
      quote: "Não tenha pressa de traduzir o pássaro negro do seu sonho em um conceito abstrato ou de 'consertar' o sintoma logo; permaneça fiel à imagem, observe suas nuances míticas e deixe que o fazer-alma revele a poética própria dessa experiência.",
      context: "Trabalho aprofundado com imagens oníricas e imaginação mítica na clínica pós-junguiana",
      approachId: "jung",
      correctApproachId: "jung",
      options: [
        "Daseinsanalyse",
        "CFT (Focada na Compaixão)",
        "FAP (Analítica Funcional)",
        "Psicologia Arquetípica (Hillman)"
      ],
      correctIndex: 3,
      explanation: "O lema 'permanecer fiel à imagem' (stick to the image), o conceito de fazer-alma (soul-making) e a leitura imaginal/mítica dos sintomas sem reduzi-los a explicações literais são marcas da Psicologia Arquetípica de James Hillman."
    }
  ];

  var extraMatchSets = [
    {
      id: "match-09",
      title: "Processos Psicológicos Básicos",
      subtitle: "Conecte conceitos de memória, atenção e vieses cognitivos às suas definições precisas.",
      difficulty: "facil",
      pairs: [
        { left: "Memória de Trabalho", right: "Sistema de capacidade limitada que mantém e manipula informações ativamente em tempo real" },
        { left: "Cegueira por Desatenção", right: "Falha em perceber estímulo visível inesperado quando a atenção está focada em outra tarefa" },
        { left: "Efeito de Desinformação", right: "Incorporação de dados falsos pós-evento que distorcem a lembrança original (Elizabeth Loftus)" },
        { left: "Heurística da Disponibilidade", right: "Julgar a probabilidade de um evento pela facilidade com que exemplos vívidos vêm à mente" },
        { left: "Viés de Confirmação", right: "Tendência a buscar e valorizar evidências que apoiam crenças prévias e ignorar refutações" }
      ]
    },
    {
      id: "match-10",
      title: "Neuropsicologia & Transtornos",
      subtitle: "Associe afasias, lobos cerebrais e síndromes neuropsicológicas às suas características clínicas.",
      difficulty: "medio",
      pairs: [
        { left: "Afasia de Broca", right: "Fala não fluente, esforçada e telegráfica com compreensão relativamente preservada" },
        { left: "Afasia de Wernicke", right: "Fala fluente porém sem sentido ou com parafasias, acompanhada de grave déficit de compreensão" },
        { left: "Heminegligência Espacial", right: "Desatenção ao hemiespaço contralateral (geralmente esquerdo após lesão parietal direita)" },
        { left: "Síndrome Pré-Frontal", right: "Alterações em funções executivas, planejamento, controle inibitório e regulação social" },
        { left: "Amnésia Anterógrada", right: "Incapacidade de consolidar novas memórias declarativas após lesão hipocampal (caso H.M.)" }
      ]
    },
    {
      id: "match-11",
      title: "Psicologia Escolar & Educação Crítica",
      subtitle: "Relacione conceitos, referenciais críticos e legislações da Psicologia Escolar às suas funções.",
      difficulty: "medio",
      pairs: [
        { left: "Maria Helena Souza Patto", right: "Crítica histórica à produção institucional do fracasso escolar e à culpabilização do aluno" },
        { left: "Aprendizagem Significativa", right: "Proposta de David Ausubel em que novos saberes se ancoram em conhecimentos prévios (subsunçores)" },
        { left: "Lei nº 13.935/2019", right: "Prevê a atuação de equipes de Psicologia e Serviço Social nas redes públicas de educação básica" },
        { left: "Medicalização da Educação", right: "Redução de impasses pedagógicos e sociais a supostos transtornos biomédicos individuais" },
        { left: "AEE (Educação Inclusiva)", right: "Atendimento complementar ou suplementar que elimina barreiras sem substituir a sala comum" }
      ]
    },
    {
      id: "match-12",
      title: "Psicologia Social & Comunitária",
      subtitle: "Conecte conceitos clássicos da Psicologia Social e equipamentos do SUAS às suas definições.",
      difficulty: "medio",
      pairs: [
        { left: "Dissonância Cognitiva", right: "Desconforto diante de incoerência entre crenças e ações, motivando ajuste psíquico (Festinger)" },
        { left: "Representações Sociais", right: "Saberes compartilhados no senso comum que orientam sentidos e práticas coletivas (Moscovici)" },
        { left: "Silvia Lane", right: "Referência da Psicologia Social Crítica latino-americana centrada em consciência, atividade e identidade" },
        { left: "CRAS (Proteção Básica)", right: "Unidade do SUAS voltada à prevenção de riscos e ao fortalecimento de vínculos comunitários" },
        { left: "CREAS (Proteção Especial)", right: "Serviço do SUAS que acompanha pessoas e famílias em situação de violação de direitos" }
      ]
    },
    {
      id: "match-13",
      title: "Psicologia Organizacional e do Trabalho (POT)",
      subtitle: "Associe conceitos centrais de saúde do trabalhador, cultura e comportamento organizacional.",
      difficulty: "dificil",
      pairs: [
        { left: "Psicodinâmica do Trabalho", right: "Abordagem de Dejours sobre prazer, sofrimento, trabalho real vs. prescrito e defesas coletivas" },
        { left: "Síndrome de Burnout", right: "Fenômeno ocupacional (CID-11) de exaustão, distanciamento mental e queda de eficácia no trabalho" },
        { left: "Cultura Organizacional", right: "Camada profunda de valores, pressupostos básicos, ritos e crenças compartilhados na empresa (Schein)" },
        { left: "Clima Organizacional", right: "Percepção coletiva e mais conjuntural dos trabalhadores sobre o ambiente de trabalho atual" },
        { left: "Segurança Psicológica", right: "Crença compartilhada na equipe de que é seguro expor dúvidas e erros sem retaliação (Edmondson)" }
      ]
    },
    {
      id: "match-14",
      title: "Metodologia de Pesquisa, Ética CFP & SUS",
      subtitle: "Conecte fundamentos científicos, princípios éticos do CFP e dispositivos da saúde pública.",
      difficulty: "dificil",
      pairs: [
        { left: "Ensaio Clínico Randomizado", right: "Delineamento experimental com alocação aleatória para avaliar eficácia causal de intervenções" },
        { left: "Validade Interna", right: "Grau de confiança de que o efeito observado decorreu da variável estudada, sem confundidores" },
        { left: "Sigilo Profissional (CFP)", right: "Dever ético que protege a intimidade do atendido, com quebra excepcional pelo menor prejuízo" },
        { left: "RAPS e CAPS", right: "Rede de Atenção Psicossocial e serviços territoriais substitutivos da Reforma Psiquiátrica no SUS" },
        { left: "Projeto Terapêutico Singular", right: "Plano de cuidado interdisciplinar construído com o usuário e família, respeitando sua singularidade" }
      ]
    }
  ];

  var extraTrueOrMyth = [
    {
      id: "tom-31",
      statement: "A memória humana funciona como uma filmadora fiel: quanto maior a confiança de uma testemunha na própria lembrança, maior a garantia de que o evento aconteceu exatamente daquele jeito.",
      isTrue: false,
      difficulty: "facil",
      tag: "Processos Básicos",
      explanation: "Mito! Como demonstraram Elizabeth Loftus e a psicologia cognitiva, a memória é reconstrutiva e suscetível a sugestões pós-evento; pessoas podem sustentar falsas memórias com 100% de confiança."
    },
    {
      id: "tom-32",
      statement: "Praticar a recuperação ativa (testar a si mesmo sem consultar o texto) e distribuir o estudo ao longo dos dias geram retenção de longo prazo muito superior à releitura passiva repetida.",
      isTrue: true,
      difficulty: "medio",
      tag: "Processos Básicos",
      explanation: "Verdade! O efeito de testagem (Roediger & Karpicke) e o efeito de espaçamento (Ebbinghaus) figuram entre as estratégias de aprendizagem com evidência científica mais sólida."
    },
    {
      id: "tom-33",
      statement: "O cérebro humano consegue realizar duas tarefas cognitivas complexas que exigem atenção consciente ao mesmo tempo com a mesma precisão de quando faz uma de cada vez.",
      isTrue: false,
      difficulty: "medio",
      tag: "Processos Básicos",
      explanation: "Mito! A chamada 'multitarefa' consciente na verdade envolve alternância rápida de foco com custo de troca atencional, aumentando erros e tempo total de execução."
    },
    {
      id: "tom-34",
      statement: "O papel principal do psicólogo escolar na rede pública é realizar psicoterapia clínica individual dentro da escola e emitir diagnósticos médicos para encaminhar alunos agitados.",
      isTrue: false,
      difficulty: "facil",
      tag: "Escolar & Educação",
      explanation: "Mito! Conforme as Referências Técnicas do CFP/CREPOP e a Lei nº 13.935/2019, a Psicologia Escolar atua de forma institucional, preventiva e coletiva no Projeto Político-Pedagógico, combatendo a medicalização."
    },
    {
      id: "tom-35",
      statement: "Na teoria de David Ausubel, a aprendizagem significativa ocorre quando o novo conteúdo se relaciona de modo substantivo e não arbitrário aos conhecimentos prévios (subsunçores) do estudante.",
      isTrue: true,
      difficulty: "medio",
      tag: "Escolar & Educação",
      explanation: "Verdade! Diferente da aprendizagem mecânica (decorar informações isoladas), a aprendizagem significativa ancora novos conceitos na estrutura cognitiva prévia do aprendiz."
    },
    {
      id: "tom-36",
      statement: "De acordo com a Lei Brasileira de Inclusão (LBI nº 13.146/2015), escolas públicas e privadas devem assegurar adaptações razoáveis e inclusão escolar sem cobrar valores adicionais das famílias.",
      isTrue: true,
      difficulty: "dificil",
      tag: "Escolar & Educação",
      explanation: "Verdade! A LBI garante o direito à educação inclusiva em todos os níveis e proíbe expressamente a cobrança de taxas extras por parte de instituições privadas para oferecer acessibilidade ou apoio."
    },
    {
      id: "tom-37",
      statement: "O 'efeito espectador' (bystander effect) mostra que, quando muitas pessoas presenciam uma emergência, a probabilidade individual de alguém intervir pode diminuir devido à difusão de responsabilidade.",
      isTrue: true,
      difficulty: "facil",
      tag: "Social & Comunitária",
      explanation: "Verdade! Pesquisado por John Darley e Bibb Latané, o efeito espectador decorre tanto da difusão de responsabilidade quanto da ignorância pluralista (olhar a calma dos outros e concluir que não há perigo)."
    },
    {
      id: "tom-38",
      statement: "O erro fundamental de atribuição consiste em explicar os erros de outras pessoas quase exclusivamente pelo contexto e pelas pressões da situação, ignorando traços de personalidade.",
      isTrue: false,
      difficulty: "medio",
      tag: "Social & Comunitária",
      explanation: "Mito — a definição está invertida! O erro fundamental de atribuição é justamente superestimar causas internas/disposicionais ('ele é egoísta') e subestimar fatores situacionais ao julgar o comportamento alheio."
    },
    {
      id: "tom-39",
      statement: "Na Psicologia Comunitária latino-americana influenciada por Paulo Freire e Ignacio Martín-Baró, a comunidade é compreendida como sujeito ativo na construção de consciência crítica e autonomia, não como objeto passivo de assistencialismo.",
      isTrue: true,
      difficulty: "dificil",
      tag: "Social & Comunitária",
      explanation: "Verdade! A Psicologia Comunitária crítica aposta em práticas dialógicas, participação coletiva e fortalecimento do protagonismo popular frente às desigualdades sociais."
    },
    {
      id: "tom-40",
      statement: "A Síndrome de Burnout é causada exclusivamente por fragilidade emocional individual do trabalhador, sem ligação direta com a organização ou as condições de trabalho.",
      isTrue: false,
      difficulty: "facil",
      tag: "Organizacional (POT)",
      explanation: "Mito! Classificada na CID-11 como fenômeno ocupacional, a Síndrome de Burnout decorre do estresse crônico no ambiente de trabalho mal gerenciado (sobrecarga, falta de autonomia, metas abusivas e ausência de reconhecimento)."
    },
    {
      id: "tom-41",
      statement: "Na Psicodinâmica do Trabalho de Christophe Dejours, existe sempre uma distância entre o 'trabalho prescrito' (normas e manuais) e o 'trabalho real' (imprevistos do cotidiano que mobilizam inteligência prática).",
      isTrue: true,
      difficulty: "medio",
      tag: "Organizacional (POT)",
      explanation: "Verdade! É exatamente no enfrentamento da lacuna entre o prescrito e o real que emergem tanto o engajamento criativo e a cooperação quanto o sofrimento psíquico quando o esforço não é reconhecido."
    },
    {
      id: "tom-42",
      statement: "Em recrutamento e seleção, entrevistas totalmente livres baseadas apenas na intuição espontânea do entrevistador têm maior validade preditiva de desempenho do que entrevistas estruturadas.",
      isTrue: false,
      difficulty: "dificil",
      tag: "Organizacional (POT)",
      explanation: "Mito! Décadas de meta-análises em POT (como Schmidt & Hunter) mostram que entrevistas estruturadas com critérios claros e escalas comportamentais apresentam validade preditiva muito superior e reduzem vieses subjetivos."
    },
    {
      id: "tom-43",
      statement: "Encontrar uma correlação estatística forte entre duas variáveis em um estudo observacional prova automaticamente que a primeira variável é a causa direta da segunda.",
      isTrue: false,
      difficulty: "facil",
      tag: "Pesquisa & Evidências",
      explanation: "Mito fundamental de metodologia! Correlação não implica causalidade — a associação pode resultar de causalidade reversa, coincidência ou de uma terceira variável confundidora não controlada."
    },
    {
      id: "tom-44",
      statement: "A Prática Baseada em Evidências em Psicologia (PBEP) integra a melhor evidência de pesquisa disponível, a expertise clínica do profissional e as características, cultura e preferências do paciente.",
      isTrue: true,
      difficulty: "medio",
      tag: "Pesquisa & Evidências",
      explanation: "Verdade! A PBEP (definida pela APA) não é aplicação engessada de manuais: ela articula ciência rigorosa, julgamento clínico qualificado e singularidade do sujeito atendido."
    },
    {
      id: "tom-45",
      statement: "Pelo Código de Ética Profissional do Psicólogo no Brasil, o sigilo é absoluto em 100% dos casos e jamais pode ser quebrado, mesmo diante de risco concreto de morte ou violência grave contra crianças.",
      isTrue: false,
      difficulty: "medio",
      tag: "História, Ética & SUS",
      explanation: "Mito! O Código de Ética (Resolução CFP nº 10/2005, arts. 9º e 10) protege o sigilo como regra, mas admite quebra excepcional em situações previstas em lei ou para buscar o menor prejuízo diante de risco grave, limitando-se ao estritamente necessário."
    },
    {
      id: "tom-46",
      statement: "A Lei nº 10.216/2001 (Lei da Reforma Psiquiátrica no Brasil) redirecionou o modelo de cuidado em saúde mental para serviços comunitários e territoriais, definindo a internação hospitalar como último recurso.",
      isTrue: true,
      difficulty: "dificil",
      tag: "História, Ética & SUS",
      explanation: "Verdade! A Lei Paulo Delgado assegura os direitos das pessoas com sofrimento psíquico e sustenta a Rede de Atenção Psicossocial (RAPS) e os CAPS em substituição à lógica manicomial."
    },
    {
      id: "tom-47",
      statement: "Pessoas racionais e analíticas usam quase exclusivamente o hemisfério esquerdo do cérebro, enquanto pessoas criativas e artísticas funcionam quase inteiramente com o hemisfério direito.",
      isTrue: false,
      difficulty: "facil",
      tag: "Neuropsicologia",
      explanation: "Mito famoso ('neuromito')! Embora existam especializações laterais (como áreas da linguagem em grande parte da população), lógica e criatividade dependem de redes distribuídas que integram ambos os hemisférios continuamente."
    },
    {
      id: "tom-48",
      statement: "Na heminegligência espacial unilateral após um AVC no lobo parietal direito, o paciente pode deixar de comer a metade esquerda do prato ou ignorar palavras à esquerda da página mesmo tendo visão ocular saudável.",
      isTrue: true,
      difficulty: "dificil",
      tag: "Neuropsicologia",
      explanation: "Verdade! A heminegligência é um déficit na orientação cortical da atenção espacial para o lado contralateral à lesão, distinto de cegueira oftalmológica primária."
    },
    {
      id: "tom-49",
      statement: "No Transtorno Bipolar Tipo II (DSM-5-TR), o quadro clínico exige a ocorrência de pelo menos um episódio depressivo maior e pelo menos um episódio de hipomania, sem história prévia de episódio maníaco completo.",
      isTrue: true,
      difficulty: "medio",
      tag: "Psicopatologia",
      explanation: "Verdade! A presença de qualquer episódio maníaco completo ao longo da vida caracteriza o Transtorno Bipolar Tipo I, diferenciando-o do Tipo II."
    },
    {
      id: "tom-50",
      statement: "Segundo o DSM-5-TR, os sintomas do Transtorno de Estresse Pós-Traumático (TEPT) duram no máximo duas semanas após o trauma; se passarem de um mês, o diagnóstico deixa de ser TEPT.",
      isTrue: false,
      difficulty: "dificil",
      tag: "Psicopatologia",
      explanation: "Mito — é exatamente o contrário! Para o diagnóstico de TEPT no DSM-5-TR, os sintomas precisam persistir por MAIS de 1 mês; quando duram de 3 dias a 1 mês após o trauma, classifica-se como Transtorno de Estresse Agudo."
    }
  ];

  var i;
  for (i = 0; i < extraWhoSaidIt.length; i++) {
    window.PsicoQuest.MINIGAMES.whoSaidIt.push(extraWhoSaidIt[i]);
  }
  for (i = 0; i < extraMatchSets.length; i++) {
    window.PsicoQuest.MINIGAMES.matchSets.push(extraMatchSets[i]);
  }
  for (i = 0; i < extraTrueOrMyth.length; i++) {
    window.PsicoQuest.MINIGAMES.trueOrMyth.push(extraTrueOrMyth[i]);
  }
})();
