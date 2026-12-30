(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. COGNICAO SOCIAL, INFLUENCIA & GRUPOS (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("soc-teoria-cognicao", [
    {
      id: "soc-teoria-cognicao-e01",
      difficulty: "facil",
      question: "Na Cognição Social (Susan Fiske e Shelley Taylor), qual é a função principal dos 'esquemas sociais' no processamento cotidiano de informações sobre pessoas, papéis e eventos?",
      options: [
        "Garantir memória fotográfica fiel de todos os detalhes periféricos de uma interação social nova.",
        "Organizar conhecimentos prévios e orientar atenção e inferências, oferecendo economia cognitiva.",
        "Impedir completamente a influência de experiências passadas sobre o julgamento de estranhos.",
        "Substituir as emoções interpessoais por cálculos probabilísticos conscientes em cada encontro."
      ],
      correctIndex: 1,
      explanation: "Para Fiske e Taylor, esquemas são estruturas mentais organizadas sobre pessoas, papéis, o self e eventos (scripts) que permitem interpretar rapidamente situações sociais complexas. Embora tragam economia cognitiva ao 'miserável cognitivo', também podem induzir distorções e confirmação de expectativas prévias."
    },
    {
      id: "soc-teoria-cognicao-e02",
      difficulty: "facil",
      question: "Após assistir a várias reportagens consecutivas sobre assaltos em um bairro, um morador passa a julgar o risco de violência muito maior do que indicam as estatísticas reais. Segundo Tversky e Kahneman, esse atalho mental exemplifica a:",
      options: [
        "Heurística da disponibilidade, baseada na facilidade com que exemplos vêm à mente.",
        "Heurística da representatividade, guiada pela semelhança com um protótipo ocupacional.",
        "Dissonância cognitiva pós-decisória, gerada pela escolha entre duas opções atraentes.",
        "Facilitação social, provocada pela ativação fisiológica diante de uma plateia avaliadora."
      ],
      correctIndex: 0,
      explanation: "A heurística da disponibilidade (Tversky & Kahneman, 1973) leva as pessoas a estimarem a frequência ou probabilidade de um evento pela facilidade com que recordam exemplos concretos. Coberturas midiáticas vívidas elevam a acessibilidade na memória e distorcem julgamentos sociais de risco."
    },
    {
      id: "soc-teoria-cognicao-e03",
      difficulty: "facil",
      question: "Na formação de impressões sociais, o 'efeito halo' — descrito inicialmente por Edward Thorndike — manifesta-se quando um observador:",
      options: [
        "Atribui os próprios sucessos a capacidades internas e culpa o ambiente pelos próprios fracassos.",
        "Muda sua opinião pessoal apenas quando pressionado por uma maioria unânime em voz alta.",
        "Recorda com mais nitidez informações inconsistentes com a primeira impressão formada sobre alguém.",
        "Infere diversas qualidades positivas não observadas a partir de uma única característica favorável."
      ],
      correctIndex: 3,
      explanation: "O efeito halo ocorre quando uma impressão global positiva (como atratividade física, simpatia ou fluência verbal) irradia sobre avaliações de traços independentes, como competência técnica ou honestidade. Seu correlato negativo é frequentemente denominado efeito chifre (horn effect)."
    },
    {
      id: "soc-teoria-cognicao-e04",
      difficulty: "facil",
      question: "Em uma série clássica de experimentos publicados em 1968, Robert Zajonc demonstrou o 'efeito de mera exposição', segundo o qual:",
      options: [
        "A mudança de atitude só ocorre após argumentação lógica detalhada sobre prós e contras do objeto.",
        "A exposição prolongada a pessoas desconhecidas desperta automaticamente hostilidade competitiva.",
        "O contato repetido com um estímulo inicialmente neutro tende a aumentar a avaliação afetiva favorável.",
        "A observação de modelos punidos reduz a frequência do comportamento imitado em espectadores."
      ],
      correctIndex: 2,
      explanation: "Zajonc (1968) mostrou que a simples exposição repetida a estímulos inicialmente neutros (ideogramas, rostos, melodias) eleva a familiaridade e produz preferência afetiva mesmo sem reconhecimento consciente. O efeito, contudo, não reverte atitudes inicialmente muito negativas e pode saturar sob exposição excessiva."
    },
    {
      id: "soc-teoria-cognicao-e05",
      difficulty: "facil",
      question: "Na Psicologia Social das atitudes, o modelo tripartite (ou modelo ABC) analisa uma atitude em relação a um objeto social a partir de quais três componentes interligados?",
      options: [
        "Afetivo, comportamental e cognitivo.",
        "Normativo, institucional e econômico.",
        "Instintivo, inconsciente e situacional.",
        "Sensorial, motor e metacognitivo."
      ],
      correctIndex: 0,
      explanation: "O modelo tripartite (Rosenberg & Hovland, 1960) decompõe a atitude em componente afetivo (sentimentos e avaliações emocionais), comportamental (predisposição ou histórico de ação) e cognitivo (crenças e atributos associados ao objeto). Esses três eixos costumam buscar coerência, mas podem apresentar tensões."
    },
    {
      id: "soc-teoria-cognicao-e06",
      difficulty: "facil",
      question: "No experimento clássico do 'efeito autocinético' conduzido por Muzafer Sherif (1936), participantes em uma sala escura estimavam o movimento aparente de um ponto luminoso fixo. O estudo demonstrou principalmente:",
      options: [
        "Que participantes obedecem a ordens letais quando vestem uniformes institucionais de autoridade.",
        "Que a recompensa financeira elevada gera maior mudança de atitude após uma mentira induzida.",
        "Que tarefas motoras simples pioram drasticamente quando realizadas na presença de coatores.",
        "Que, diante de uma situação ambígua, indivíduos convergem para uma norma grupal compartilhada."
      ],
      correctIndex: 3,
      explanation: "Usando a ilusão óptica do efeito autocinético (um ponto imóvel no escuro parece mover-se), Sherif (1936) evidenciou a influência social informacional: diante de incerteza real, as pessoas recorrem às estimativas alheias e internalizam uma norma coletiva que persiste mesmo em sessões individuais posteriores."
    },
    {
      id: "soc-teoria-cognicao-e07",
      difficulty: "facil",
      question: "Um voluntário pede que um morador assine uma petição simples sobre segurança no trânsito; uma semana depois, retorna pedindo que instale uma grande placa no jardim. Essa estratégia de aquiescência é conhecida como:",
      options: [
        "Técnica da porta na cara (door-in-the-face).",
        "Técnica da bola baixa (low-ball technique).",
        "Técnica do pé na porta (foot-in-the-door).",
        "Técnica da escassez contingente imediata."
      ],
      correctIndex: 2,
      explanation: "Demonstrada por Freedman e Fraser (1966), a técnica do pé na porta consiste em obter primeiro a concordância com um pedido pequeno e fácil para aumentar a probabilidade de aceitação de um pedido maior subsequente. O mecanismo apoia-se na autopercepção e na busca de coerência com o compromisso inicial."
    },
    {
      id: "soc-teoria-cognicao-e08",
      difficulty: "facil",
      question: "Na psicologia da persuasão e aquiescência sistematizada por Robert Cialdini, qual princípio psicossocial sustenta prioritariamente o funcionamento da técnica da 'porta na cara' (fazer um pedido extremo que é recusado e, logo em seguida, apresentar um pedido menor)?",
      options: [
        "A difusão de responsabilidade provocada pela presença de vários espectadores passivos.",
        "A norma da reciprocidade aplicada a concessões mútuas durante uma negociação.",
        "A facilitação social induzida pela elevação da excitação fisiológica diante de estranhos.",
        "O erro fundamental de atribuição direcionado a comportamentos pró-sociais inesperados."
      ],
      correctIndex: 1,
      explanation: "Cialdini e colaboradores (1975) mostraram que, na técnica da porta na cara (door-in-the-face), quando o solicitante recua de um pedido exagerado para outro mais modesto, o interlocutor percebe o recuo como uma concessão e sente-se socialmente inclinado a retribuir concedendo o segundo pedido."
    },
    {
      id: "soc-teoria-cognicao-e09",
      difficulty: "facil",
      question: "No estudo clássico de Robert Rosenthal e Lenore Jacobson (1968) sobre o 'Efeito Pigmalião' em sala de aula, professores receberam a informação fictícia de que certos alunos teriam grande salto intelectual. Ao final do ano, esses estudantes de fato evoluíram mais, ilustrando:",
      options: [
        "A vadiagem social em atividades escolares avaliadas coletivamente sem identificação individual.",
        "O efeito de mera exposição gerado pela convivência repetida entre alunos da mesma faixa etária.",
        "A dissonância cognitiva produzida pela punição severa aplicada a comportamentos indesejados.",
        "A profecia autorrealizável, em que expectativas sociais moldam interações e confirmam a crença inicial."
      ],
      correctIndex: 3,
      explanation: "A profecia autorrealizável (conceito de Robert Merton testado em sala por Rosenthal & Jacobson) ocorre quando expectativas inicialmente falsas alteram o modo como o percebedor trata o alvo (mais atenção, feedback e desafio), evocando no alvo comportamentos que acabam confirmando a expectativa original."
    },
    {
      id: "soc-teoria-cognicao-e10",
      difficulty: "medio",
      question: "No Modelo de Covariação de Harold Kelley (1967), um supervisor observa que apenas o funcionário Marcos reclamou do novo software (baixo consenso), que Marcos reclama de quase todos os sistemas da empresa (baixa distintividade) e que ele faz essas queixas em todas as semanas (alta consistência). Essa combinação conduz prioritariamente a uma atribuição:",
      options: [
        "À entidade (o novo software é defeituoso e mal projetado).",
        "Às circunstâncias passageiras (um erro pontual naquela manhã).",
        "À pessoa (uma disposição crítica ou insatisfação própria de Marcos).",
        "À influência normativa da equipe de tecnologia sobre os usuários."
      ],
      correctIndex: 2,
      explanation: "No modelo de Kelley, atribuições causais combinam consenso, distintividade e consistência. Baixo consenso (só Marcos reclama), baixa distintividade (reclama de muitos sistemas) e alta consistência (reclama sempre) apontam para uma causa interna/disposicional na pessoa; já alto consenso, alta distintividade e alta consistência apontariam para o estímulo/entidade."
    },
    {
      id: "soc-teoria-cognicao-e11",
      difficulty: "medio",
      question: "De acordo com a Teoria da Inferência Correspondente (Edward Jones e Keith Davis, 1965), em qual situação um observador sente-se mais confiante para inferir que uma ação revela um traço interno genuíno de personalidade do ator?",
      options: [
        "Quando o comportamento é livremente escolhido, socialmente indesejável e foge ao papel esperado.",
        "Quando a ação segue estritamente o protocolo formal exigido pelo cargo sob supervisão direta.",
        "Quando a conduta traz inúmeros benefícios comuns desejados por qualquer pessoa naquela situação.",
        "Quando o comportamento ocorre sob forte coação externa ou ameaça explícita de sanção disciplinar."
      ],
      correctIndex: 0,
      explanation: "Jones e Davis (1965) argumentaram que inferências disposicionais são mais fortes quando a ação resulta de livre escolha, produz poucos efeitos não comuns e possui baixa desejabilidade social ou desvia do papel normativo — pois comportamentos conformes ao papel podem ser explicados apenas pela pressão situacional."
    },
    {
      id: "soc-teoria-cognicao-e12",
      difficulty: "medio",
      question: "No experimento clássico de Higgins, Rholes e Jones (1977) sobre 'priming' (pré-ativação) na cognição social, participantes memorizaram palavras como 'aventureiro' ou 'imprudente' e depois leram a descrição ambígua de Donald, que praticava esportes radicais. O resultado mostrou que:",
      options: [
        "A leitura prévia não teve impacto algum, pois julgamentos de personalidade ignoram tarefas anteriores.",
        "Os traços recentemente ativados guiaram a interpretação da conduta ambígua de Donald na mesma direção.",
        "Participantes expostos a palavras negativas avaliaram Donald sempre de modo compensatoriamente positivo.",
        "O priming só afetou a avaliação quando os participantes foram avisados de que havia ligação entre as tarefas."
      ],
      correctIndex: 1,
      explanation: "O estudo de Higgins, Rholes e Jones (1977) demonstrou a acessibilidade cognitiva na formação de impressões: conceitos ativados recentemente na memória operam como lentes interpretativas para comportamentos ambíguos ('aventureiro' vs. 'imprudente'), especialmente quando aplicáveis ao comportamento e fora da consciência crítica do efeito."
    },
    {
      id: "soc-teoria-cognicao-e13",
      difficulty: "medio",
      question: "Após hesitar muito entre dois apartamentos igualmente atraentes com prós e contras diferentes, uma compradora assina o contrato de um deles. Nas semanas seguintes, passa a elogiar excessivamente o imóvel escolhido e a ressaltar defeitos do apartamento descartado. Esse fenômeno, estudado por Jack Brehm (1956), denomina-se:",
      options: [
        "Reatância psicológica diante de escassez de oferta.",
        "Viés de confirmação induzido por influência informacional.",
        "Apreensão de avaliação em tomada de decisão pública.",
        "Dissonância pós-decisória com espalhamento de alternativas."
      ],
      correctIndex: 3,
      explanation: "No paradigma da livre escolha de Jack Brehm (1956), toda decisão difícil gera dissonância pós-decisória porque retemos os aspectos negativos da opção escolhida e perdemos os positivos da rejeitada. Para aliviar o desconforto, ocorre o 'espalhamento de alternativas' (spreading of alternatives), valorizando a escolha e desvalorizando a descartada."
    },
    {
      id: "soc-teoria-cognicao-e14",
      difficulty: "medio",
      question: "Em 1967, Daryl Bem propôs a Teoria da Autopercepção como explicação alternativa para achados clássicos de mudança de atitude atribuídos à dissonância cognitiva. Segundo Bem, como inferimos muitas de nossas próprias atitudes?",
      options: [
        "Observando nosso próprio comportamento manifesto e o contexto em que ele ocorre, como um observador externo.",
        "Reduzindo um estado de excitação fisiológica aversiva sempre que mentimos sob baixa recompensa.",
        "Consultando exclusivamente memórias emocionais inconscientes formadas na primeira infância.",
        "Comparando nossas opiniões privadas com a média estatística das opiniões expressas pelo exogrupo."
      ],
      correctIndex: 0,
      explanation: "Na Teoria da Autopercepção (Bem, 1967), quando sinais internos são fracos ou ambíguos, inferimos nossas atitudes observando o que fazemos livremente ('se escolhi comer pão integral sem ser forçado, devo gostar'). Pesquisas posteriores mostraram que a dissonância explica melhor ações contra-atitudinais fortes (com excitação aversiva), enquanto a autopercepção explica bem atitudes iniciais fracas."
    },
    {
      id: "soc-teoria-cognicao-e15",
      difficulty: "medio",
      question: "No Modelo de Probabilidade de Elaboração (ELM — Petty e Cacioppo, 1986), uma campanha de saúde utiliza uma celebridade carismática e jingles marcantes para convencer espectadores distraídos e com pouco interesse inicial no tema. Qual rota de persuasão está sendo ativada e qual sua característica típica?",
      options: [
        "Rota central, que gera mudanças de atitude duradouras e resistentes a contra-argumentos.",
        "Rota normativa, que depende de ameaças explícitas de exclusão grupal para funcionar.",
        "Rota periférica, baseada em pistas heurísticas e tendendo a produzir mudanças mais frágeis.",
        "Rota disposicional, baseada exclusivamente na análise detalhada de evidências estatísticas."
      ],
      correctIndex: 2,
      explanation: "No ELM de Petty e Cacioppo, a rota central exige motivação e capacidade cognitiva para examinar a qualidade dos argumentos, gerando atitudes estáveis e preditoras de conduta. Quando a motivação ou capacidade é baixa, opera a rota periférica (atratividade da fonte, número de argumentos, emoção), produzindo persuasão mais rápida porém menos duradoura."
    },
    {
      id: "soc-teoria-cognicao-e16",
      difficulty: "medio",
      question: "Na Psicologia Social da influência, qual alternativa diferencia com maior rigor conceitual os fenômenos de conformidade, aquiescência (complacência) e obediência?",
      options: [
        "Conformidade responde a ordens hierárquicas; aquiescência a normas implícitas; obediência a pedidos sutis.",
        "Conformidade alinha-se a normas grupais implícitas; aquiescência atende a um pedido direto; obediência cumpre ordem de autoridade.",
        "Conformidade altera apenas crenças íntimas; aquiescência e obediência ocorrem somente em multidões.",
        "Todos os três termos são sinônimos operacionais que designam a perda total de agência moral em grupos."
      ],
      correctIndex: 1,
      explanation: "A literatura clássica distingue três modalidades de influência social: conformidade (ajustar-se a normas ou julgamentos do grupo, como em Sherif e Asch), aquiescência/complacência (ceder a uma solicitação explícita de alguém sem poder de comando, como nas técnicas de Cialdini) e obediência (cumprir diretrizes emanadas de uma autoridade legítima, como em Milgram)."
    },
    {
      id: "soc-teoria-cognicao-e17",
      difficulty: "medio",
      question: "Uma empresa impõe uma campanha publicitária agressiva com ordens imperativas ('Você é obrigado a comprar este produto hoje') e nota queda nas vendas acompanhada de rejeição à marca. Segundo Jack Brehm (1966), esse efeito bumerangue ilustra a:",
      options: [
        "Heurística da ancoragem, provocada pela fixação em um preço inicial elevado.",
        "Justificação insuficiente, causada pela ausência de bônus financeiro ao consumidor.",
        "Inibição social, decorrente do excesso de espectadores no ambiente de compra.",
        "Reatância psicológica, motivada pela percepção de ameaça à liberdade de escolha."
      ],
      correctIndex: 3,
      explanation: "A Teoria da Reatância Psicológica (Brehm, 1966) propõe que, quando pessoas percebem que sua liberdade comportamental ou de opinião está sendo restringida ou coagida, experimentam um estado motivacional aversivo que as leva a resistir à persuasão e reafirmar a liberdade ameaçada, inclusive valorizando a opção proibida."
    },
    {
      id: "soc-teoria-cognicao-e18",
      difficulty: "medio",
      question: "Ao revisar a hipótese de Robert Zajonc de que a 'mera presença' física de outros bastaria para gerar facilitação social, Nickolas Cottrell (1972) e Robert Baron (1986) propuseram respectivamente que a excitação decorre também de:",
      options: [
        "Apreensão de avaliação (medo de ser julgado) e distração-conflito (divisão da atenção entre tarefa e plateia).",
        "Dissonância cognitiva aguda e viés ator-observador diante de tarefas avaliadas anonimamente.",
        "Conformidade normativa involuntária e efeito halo provocado pela presença de figuras de autoridade.",
        "Vadiagem social compensatória e desindividualização completa do executante diante do público."
      ],
      correctIndex: 0,
      explanation: "Cottrell (1972) mostrou que a ativação aumenta especialmente quando a plateia pode avaliar o desempenho (apreensão de avaliação), caindo se os observadores estiverem vendados. Baron (1986) acrescentou o modelo de distração-conflito: monitorar simultaneamente a tarefa e os outros cria conflito atencional que eleva a ativação, reforçando respostas dominantes."
    },
    {
      id: "soc-teoria-cognicao-e19",
      difficulty: "dificil",
      question: "Thomas Pettigrew (1979) formulou o conceito de 'erro último de atribuição' (ultimate attribution error) como extensão intergrupal do erro fundamental de atribuição. Qual padrão cognitivo caracteriza esse fenômeno?",
      options: [
        "Explicar condutas positivas e negativas de qualquer grupo exclusivamente por fatores econômicos estruturais.",
        "Julgar membros do próprio grupo com maior rigor disposicional do que membros de grupos rivais.",
        "Atribuir atos negativos do exogrupo a disposições internas e atos positivos do exogrupo a sorte, exceção ou contexto.",
        "Recusar atribuir intenções a qualquer comportamento observado até obter consenso estatístico completo."
      ],
      correctIndex: 2,
      explanation: "No erro último de atribuição (Pettigrew, 1979), o viés atribucional serve à manutenção de estereótipos intergrupais: comportamentos negativos do exogrupo são atribuídos a traços essenciais/genéticos ou culturais estáveis, enquanto seus sucessos são descartados como casos excepcionais, sorte ou facilidade contextual (invertendo-se o padrão para o endogrupo)."
    },
    {
      id: "soc-teoria-cognicao-e20",
      difficulty: "dificil",
      question: "Nas revisões contemporâneas da Teoria da Dissonância Cognitiva, como a 'Teoria da Autoafirmação' (Claude Steele, 1988) reinterpreta o desconforto experimentado após um ato contra-atitudinal em comparação ao modelo original de Festinger?",
      options: [
        "Sustenta que a dissonância não existe fora de experimentos com recompensa monetária explícita.",
        "Propõe que a ameaça central é à integridade global do self, podendo ser aliviada afirmando valores pessoais em outro domínio.",
        "Afirma que apenas indivíduos com baixa autoestima crônica sentem tensão ao perceber contradições cognitivas.",
        "Defende que a mudança de atitude ocorre somente quando o ato não produz consequências aversivas previsíveis."
      ],
      correctIndex: 1,
      explanation: "Enquanto Festinger focava a busca pura por consistência lógica e Cooper & Fazio ('New Look') enfatizavam responsabilidade pessoal por consequências aversivas, Claude Steele (1988) argumentou que a dissonância ameaça a percepção do self como íntegro e competente. Assim, afirmar um valor importante em outra esfera reduz a necessidade de racionalizar a ação específica."
    },
    {
      id: "soc-teoria-cognicao-e21",
      difficulty: "dificil",
      question: "Nos estudos clássicos de Serge Moscovici (1969/1976) sobre influência das minorias (experimento dos slides azuis nomeados como 'verdes' por cúmplices), qual condição mostrou-se decisiva para que uma minoria produzisse mudança perceptiva genuína (conversão privada)?",
      options: [
        "A minoria adotar postura flexível, mudando de resposta aleatoriamente para evitar conflito com a maioria.",
        "A minoria apresentar suas respostas apenas em votações secretas sem expor divergência visível.",
        "A minoria deter poder formal de punição financeira sobre os membros da maioria silenciosa.",
        "A minoria manter um estilo comportamental consistente e firme ao longo do tempo, sem parecer rigidamente dogmática."
      ],
      correctIndex: 3,
      explanation: "Moscovici desafiou o viés conformista da psicologia norte-americana ao demonstrar que minorias ativas geram inovação social quando exibem consistência diacrônica e sincrônica (com certa flexibilidade negociadora). Enquanto maiorias tendem a gerar aquiescência pública, minorias consistentes ativam processo de validação que induz conversão privada e latente."
    },
    {
      id: "soc-teoria-cognicao-e22",
      difficulty: "dificil",
      question: "Para explicar por que participantes obedeciam no laboratório de Yale, Stanley Milgram propôs a transição para o 'estado agêntico' (agentic state). Paralelamente, o que demonstraram as variações de proximidade física em seu programa experimental?",
      options: [
        "No estado agêntico o sujeito se vê como instrumento da autoridade; aproximar a vítima ou afastar o experimentador reduziu fortemente a obediência.",
        "No estado agêntico o sujeito assume plena autonomia moral; dar ordens por telefone elevou a obediência para quase 90%.",
        "A obediência manteve-se invariável em torno de 65% mesmo quando o participante precisou forçar a mão da vítima na placa.",
        "Transferir o laboratório de Yale para um escritório comercial em Bridgeport eliminou por completo qualquer obediência máxima."
      ],
      correctIndex: 0,
      explanation: "Milgram postulou que, no estado agêntico, o indivíduo transfere a responsabilidade moral para a figura de autoridade. Contudo, suas variações provaram forte sensibilidade situacional: a obediência máxima caiu de ~65% para ~40% com a vítima na mesma sala, ~30% no contato físico direto e ~21% quando o experimentador dava ordens por telefone (enquanto em Bridgeport caiu para ~48%, não zero)."
    },
    {
      id: "soc-teoria-cognicao-e23",
      difficulty: "dificil",
      question: "No Modelo do Continuum da Formação de Impressões proposto por Susan Fiske e Steven Neuberg (1990), como se articulam o processamento baseado em categorias (estereótipos) e o processamento individualizado (atributo por atributo)?",
      options: [
        "Pessoas sempre analisam primeiro cada atributo singular e só recorrem a categorias se forem pressionadas.",
        "Os dois modos são mutuamente excludentes e determinadas personalidades usam apenas um deles ao longo da vida.",
        "A categorização inicial é rápida e prioritária; o processamento individualizado exige motivação (ex.: interdependência) e atenção.",
        "Informações inconsistentes com a categoria sempre levam à eliminação imediata do estereótipo sem esforço cognitivo."
      ],
      correctIndex: 2,
      explanation: "Fiske e Neuberg (1990) propõem um continuum: inicialmente categorizamos o alvo de modo automático; se o alvo for irrelevante ou os atributos confirmarem a categoria, paramos ali. Somente quando há motivação de acurácia ou dependência de resultado (e recursos atencionais disponíveis) avançamos para recategorização ou integração individualizada peça por peça."
    },
    {
      id: "soc-teoria-cognicao-e24",
      difficulty: "dificil",
      question: "Na pesquisa em cognição social sobre vieses egocêntricos, qual alternativa define corretamente o 'efeito holofote' (spotlight effect — Gilovich) e o 'viés do falso consenso' (Ross, Greene e House)?",
      options: [
        "O efeito holofote superestima a concordância política do público; o falso consenso refere-se à crença de ser invisível em multidões.",
        "O efeito holofote superestima o quanto os outros notam nossa aparência ou falhas; o falso consenso superestima o quanto partilham nossas opiniões.",
        "Ambos descrevem a tendência de atribuir habilidades técnicas raras apenas a pessoas famosas e subestimar pessoas comuns.",
        "O efeito holofote ocorre apenas em fobias clínicas; o falso consenso manifesta-se exclusivamente quando há votação aberta."
      ],
      correctIndex: 1,
      explanation: "Thomas Gilovich e colegas (2000) mostraram que, ancorados na própria experiência interna, superestimamos o quanto os outros reparam em nossas roupas, erros ou nervosismo (efeito holofote e ilusão de transparência). Já Lee Ross e colegas (1977) evidenciaram o falso consenso: projetar que nossas escolhas e crenças são mais comuns na população do que realmente são."
    },
    {
      id: "soc-teoria-cognicao-e25",
      difficulty: "dificil",
      question: "Para resolver o histórico problema da baixa correlação entre atitudes gerais e condutas específicas (como no clássico estudo de LaPiere, 1934), Icek Ajzen (1991) formulou a Teoria do Comportamento Planejado (TPB). Quais três determinantes antecedem diretamente a intenção comportamental?",
      options: [
        "Dissonância pós-decisória, excitação fisiológica difusa e nível de conformidade informacional.",
        "Traços disposicionais de personalidade, reforçamento primário e proximidade da autoridade.",
        "Heurística da disponibilidade, viés autosservidor e grau de desindividualização situacional.",
        "Atitude específica frente ao comportamento, normas subjetivas percebidas e controle comportamental percebido."
      ],
      correctIndex: 3,
      explanation: "Expandindo a Teoria da Ação Racional (Fishbein & Ajzen), Ajzen (1991) acrescentou o 'controle comportamental percebido' (autoeficácia e barreiras percebidas) à atitude específica e às normas subjetivas. Além disso, o princípio da compatibilidade mostra que atitudes preveem melhor comportamentos quando mensuradas no mesmo nível de especificidade."
    },
    {
      id: "soc-teoria-cognicao-e26",
      difficulty: "dificil",
      question: "No Modelo de Esforço Coletivo (Karau e Williams, 1993), em contraste com a vadiagem social, sob qual condição específica emerge o fenômeno da 'compensação social' (social compensation)?",
      options: [
        "Quando a tarefa é irrelevante para o sujeito e todos os colegas são vistos como altamente competentes.",
        "Quando o resultado coletivo é altamente valorizado pelo indivíduo e ele espera que seus colegas tenham desempenho fraco ou insuficiente.",
        "Quando o tamanho do grupo ultrapassa vinte participantes e não existe nenhum critério de avaliação externa.",
        "Quando um líder autocrático aplica punições aleatórias sem esclarecer as metas da atividade coletiva."
      ],
      correctIndex: 1,
      explanation: "Williams e Karau (1991/1993) identificaram que a atuação em grupo nem sempre gera vadiagem social: quando o produto coletivo é muito importante para a pessoa e ela desconfia da capacidade ou empenho dos colegas, tende a trabalhar ainda mais duro do que sozinha para compensar a provável falha do time."
    }
  ]);

  // =========================================================================
  // 2. PSICOLOGIA SOCIAL CRITICA & REPRESENTACOES (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("soc-teoria-critica", [
    {
      id: "soc-teoria-critica-e01",
      difficulty: "facil",
      question: "Fundada em 1980 sob liderança decisiva de Silvia Lane e outros pesquisadores brasileiros, qual papel histórico cumpriu a ABRAPSO (Associação Brasileira de Psicologia Social) no campo crítico?",
      options: [
        "Padronizar testes psicométricos norte-americanos para seleção militar e empresarial no Brasil.",
        "Substituir integralmente a pesquisa de campo por experimentos laboratoriais com modelos animais.",
        "Articular uma Psicologia Social comprometida com a realidade brasileira e a transformação social.",
        "Restringir a atuação de psicólogos sociais ao atendimento clínico privado em consultórios individuais."
      ],
      correctIndex: 2,
      explanation: "A criação da ABRAPSO em 1980 representou um marco da virada crítica na Psicologia Social brasileira (Lane, 1984; Bock, 2001). Em resposta à crise epistemológica dos anos 1970 e à ditadura civil-militar, impulsionou práticas comunitárias, institucionais e sócio-históricas comprometidas com as maiorias populares."
    },
    {
      id: "soc-teoria-critica-e02",
      difficulty: "facil",
      question: "Na Teoria das Representações Sociais de Serge Moscovici, como se caracteriza especificamente o processo de 'objetivação'?",
      options: [
        "Transformar um conceito abstrato em uma imagem concreta, palpável e naturalizada no cotidiano.",
        "Eliminar quaisquer metáforas culturais para preservar a linguagem matemática pura das ciências.",
        "Rejeitar uma novidade social mantendo-a isolada sem relação com conhecimentos prévios do grupo.",
        "Aplicar questionários objetivos padronizados para mensurar o quociente de inteligência coletivo."
      ],
      correctIndex: 0,
      explanation: "Na formulação de Moscovici (1961/2003), enquanto a ancoragem classifica e nomeia o estranho a partir de categorias já familiares, a objetivação materializa ideias abstratas em imagens e esquemas figurativos que passam a ser tratados como realidades concretas no senso comum."
    },
    {
      id: "soc-teoria-critica-e03",
      difficulty: "facil",
      question: "Em sua obra seminal de 1961 ('La Psychanalyse, son image et son public'), qual fenômeno empírico Serge Moscovici investigou para inaugurar a Teoria das Representações Sociais?",
      options: [
        "O comportamento eleitoral de operários industriais durante crises econômicas na Inglaterra.",
        "A evolução cognitiva de crianças em escolas rurais submetidas a provas piagetianas de conservação.",
        "A obediência de estudantes universitários a ordens de laboratório sobre aprendizagem verbal.",
        "O modo como diferentes grupos sociais franceses se apropriavam e ressignificavam a Psicanálise."
      ],
      correctIndex: 3,
      explanation: "Em sua tese publicada em 1961, Moscovici analisou como a Psicanálise transitava do universo científico para o senso comum francês (na imprensa católica, comunista e liberal), demonstrando que os grupos não apenas deformam a ciência, mas reconstroem saberes práticos com lógica própria."
    },
    {
      id: "soc-teoria-critica-e04",
      difficulty: "facil",
      question: "Referência central para a Psicologia da Libertação latino-americana, Paulo Freire contrapõe a 'educação bancária' à 'educação problematizadora'. O que caracteriza criticamente a educação bancária?",
      options: [
        "O diálogo horizontal no qual educador e educando investigam juntos as contradições da realidade.",
        "A concepção vertical de depositar conteúdos prontos em sujeitos tratados como recipientes passivos.",
        "A priorização da cultura popular local e dos saberes comunitários na construção do currículo.",
        "A formação coletiva voltada à autonomia crítica e à intervenção emancipatória no território."
      ],
      correctIndex: 1,
      explanation: "Em 'Pedagogia do Oprimido' (1970), Paulo Freire denomina 'educação bancária' a prática antidialógica que reduz o educando a depositário passivo de comunicados do opressor, inibindo a criatividade e a leitura crítica do mundo. Em contraposição, a educação problematizadora concebe a conscientização como prática dialógica de liberdade."
    },
    {
      id: "soc-teoria-critica-e05",
      difficulty: "facil",
      question: "Na Psicologia da Libertação de Ignacio Martín-Baró, o que significa a tarefa crítica da 'desideologização' da experiência cotidiana?",
      options: [
        "Adotar uma postura cientificamente neutra, afastando-se de debates sobre poder e desigualdade.",
        "Substituir todas as crenças religiosas populares por protocolos comportamentais padronizados.",
        "Desconstruir discursos que naturalizam a opressão, confrontando o senso comum com a realidade vivida.",
        "Impor uma doutrina partidária fechada às comunidades periféricas por meio de palestras técnicas."
      ],
      correctIndex: 2,
      explanation: "Para Martín-Baró (1985/1986), a ideologia dominante oculta interesses de classe sob a aparência de normalidade natural. Desideologizar consiste em devolver às maiorias populares o conhecimento crítico sobre sua própria experiência concreta, desmascarando mentiras institucionais e visões fatalistas."
    },
    {
      id: "soc-teoria-critica-e06",
      difficulty: "facil",
      question: "Na Psicologia Sócio-Histórica brasileira (Silvia Lane, Ana Mercês Bahia Bock e Wanda Aguiar), por que se rejeita a noção tradicional de uma 'natureza humana' fixa e universal?",
      options: [
        "Porque se considera que o ser humano é determinado exclusivamente pela carga genética individual.",
        "Porque todas as sociedades humanas atravessam estágios evolutivos idênticos e biologicamente programados.",
        "Porque a subjetividade é vista como uma ilusão linguística sem qualquer impacto na vida material.",
        "Porque o psiquismo constitui-se historicamente na atividade social concreta, não havendo essência a-histórica."
      ],
      correctIndex: 3,
      explanation: "Apoiada no materialismo histórico-dialético e em Vigotski, a Psicologia Sócio-Histórica (Bock, 2001; Lane, 1984) critica o naturalismo que transforma características historicamente produzidas em 'natureza humana' imutável — discurso que frequentemente culpabiliza o indivíduo e oculta desigualdades sociais."
    },
    {
      id: "soc-teoria-critica-e07",
      difficulty: "facil",
      question: "Na clássica definição sistematizada por Denise Jodelet, a Representação Social deve ser compreendida como:",
      options: [
        "Um erro de processamento cognitivo individual que deve ser corrigido pela alfabetização científica.",
        "Uma forma de conhecimento socialmente elaborada e partilhada, com objetivo prático e construção de realidade comum.",
        "Um arquétipo biológico herdado filogeneticamente e imutável ao longo das transformações históricas.",
        "Um conjunto de normas jurídicas formais codificadas pelo Estado para regular condutas profissionais."
      ],
      correctIndex: 1,
      explanation: "Denise Jodelet (1989/2001) consolidou a definição mais citada do campo: uma representação social é uma forma de conhecimento socialmente elaborado e partilhado, com orientação prática, que concorre para a construção de uma realidade comum a um conjunto social, articulando o psicológico e o social."
    },
    {
      id: "soc-teoria-critica-e08",
      difficulty: "facil",
      question: "Na obra de Paulo Freire, frequentemente retomada por psicólogos sociais críticos latino-americanos, a expressão 'cultura do silêncio' refere-se:",
      options: [
        "À condição histórica em que grupos oprimidos são privados de voz política e internalizam a submissão.",
        "Ao hábito voluntário de meditação contemplativa cultivado em comunidades rurais tradicionais.",
        "À estratégia ética de sigilo profissional adotada por equipes multidisciplinares em políticas públicas.",
        "À ausência de poluição sonora em territórios periféricos distantes dos centros urbanos industriais."
      ],
      correctIndex: 0,
      explanation: "Para Paulo Freire, a 'cultura do silêncio' não é uma característica natural dos povos latino-americanos, mas produto histórico de estruturas coloniais e autoritárias que negam aos oprimidos o direito de 'dizer a sua palavra'. Superá-la exige diálogo, alfabetização política e protagonismo coletivo."
    },
    {
      id: "soc-teoria-critica-e09",
      difficulty: "facil",
      question: "Na perspectiva sócio-histórica de Silvia Lane, o conceito de 'alienação' no cotidiano social descreve a situação na qual o sujeito:",
      options: [
        "Perde a capacidade neurológica de reconhecer familiares próximos após um evento traumático.",
        "Questiona criticamente os papéis institucionais que lhe foram atribuídos pela família e pelo trabalho.",
        "Escolhe voluntariamente viver em isolamento geográfico para dedicar-se a pesquisas científicas.",
        "Não se reconhece como produtor de sua própria história e reproduz relações sociais como se fossem naturais."
      ],
      correctIndex: 3,
      explanation: "Articulando Marx, Heller e Vigotski, Silvia Lane analisa a alienação como o desconhecimento dos determinantes históricos que constituem a própria atividade e identidade. O sujeito alienado vivencia construções sociais mutáveis como destino natural e inevitável, reproduzindo a ideologia dominante."
    },
    {
      id: "soc-teoria-critica-e10",
      difficulty: "medio",
      question: "Ao analisar empiricamente o conteúdo e a organização das Representações Sociais em 1961, Serge Moscovici propôs três dimensões fundamentais de análise. Quais são elas?",
      options: [
        "Percepção sensorial, condicionamento operante e memória de longo prazo.",
        "Instituído, instituinte e processo de institucionalização.",
        "Informação, campo de representação (ou imagem) e atitude.",
        "Identidade pressuposta, personagem social e metamorfose."
      ],
      correctIndex: 2,
      explanation: "Moscovici (1961) organizou o estudo das representações sociais em três dimensões: informação (organização e volume de conhecimentos de um grupo sobre o objeto), campo de representação (estrutura hierarquizada de imagens e proposições) e atitude (orientação avaliativa global, favorável ou desfavorável, em relação ao objeto)."
    },
    {
      id: "soc-teoria-critica-e11",
      difficulty: "medio",
      question: "Em seu estudo sobre a imprensa francesa, Serge Moscovici relacionou três sistemas de comunicação — difusão, propagação e propaganda — a diferentes modalidades de organização cognitiva das representações. Qual correspondência expressa corretamente sua teoria?",
      options: [
        "Difusão tende a formar opiniões; propagação estrutura atitudes; propaganda cristaliza estereótipos.",
        "Difusão gera estereótipos rígidos; propagação elimina atitudes; propaganda estimula opiniões plurais.",
        "Todos os três sistemas produzem exclusivamente conhecimento científico neutro sem carga valorativa.",
        "Difusão ocorre apenas em mídias digitais; propagação em escolas públicas; propaganda em consultórios."
      ],
      correctIndex: 0,
      explanation: "Moscovici (1961) mostrou que a comunicação não é mero canal neutro: a difusão (imprensa liberal/generalista) adapta-se ao público heterogêneo e favorece opiniões; a propagação (imprensa católica) integra seletivamente o novo a uma doutrina, formando atitudes; e a propaganda (imprensa comunista da época) opera em lógica dicotômica, cristalizando estereótipos."
    },
    {
      id: "soc-teoria-critica-e12",
      difficulty: "medio",
      question: "Analisando os efeitos da guerra civil em El Salvador, Ignacio Martín-Baró propôs o conceito de 'trauma psicossocial'. Em que essa formulação se distingue da concepção biomédica tradicional de trauma psicológico?",
      options: [
        "Rejeita qualquer sofrimento individual, afirmando que conflitos armados só produzem danos econômicos.",
        "Recomenda tratar sobreviventes apenas com farmacoterapia isolada, evitando abordar o contexto político.",
        "Atribui o trauma a vulnerabilidades genéticas prévias que se manifestam independentemente da violência estatal.",
        "Compreende o trauma como ferida produzida socialmente em relações desumanizadas, não como patologia meramente intrapsíquica."
      ],
      correctIndex: 3,
      explanation: "Martín-Baró (1988) formulou o 'trauma psicossocial' para evidenciar que a violência política e a mentira institucional ferem não apenas indivíduos isolados, mas a própria tessitura das relações sociais (polarização, desconfiança, militarização da mente). Seu tratamento exige reparação histórica e reconstrução de laços, além do cuidado clínico."
    },
    {
      id: "soc-teoria-critica-e13",
      difficulty: "medio",
      question: "Ao sistematizar a síndrome do fatalismo na América Latina, Ignacio Martín-Baró identificou três dimensões articuladas que sustentam a resignação das populações oprimidas. Quais são essas três dimensões?",
      options: [
        "Biológica (herança genética), neurológica (déficit frontal) e farmacológica (dependência química).",
        "Ideacional (destino/vontade divina imutável), afetiva (resignação) e comportamental (conformismo/presentismo).",
        "Estética (rejeição da arte), cognitiva (déficit de memória) e linguística (ausência de alfabetização).",
        "Burocrática (excesso de leis), eleitoral (abstenção em pleitos) e midiática (consumo de televisão)."
      ],
      correctIndex: 1,
      explanation: "Em 'El latino indolente' (1987), Martín-Baró decompôs o fatalismo em ideias (vida pré-definida pelo destino ou Deus), sentimentos (resignação diante do sofrimento, aceitação sem revolta) e comportamentos (conformismo, passividade e foco exclusivo no presente). Ele enfatizou que o fatalismo não é traço cultural inato, mas resposta realista e funcional à opressão estrutural."
    },
    {
      id: "soc-teoria-critica-e14",
      difficulty: "medio",
      question: "Na abordagem estrutural das Representações Sociais (Teoria do Núcleo Central, Jean-Claude Abric), qual função específica desempenha o 'sistema periférico' em relação ao núcleo central?",
      options: [
        "Manter-se totalmente imutável e indiferente às experiências concretas e individuais dos sujeitos.",
        "Eliminar as contradições entre grupos sociais por meio da censura explícita de práticas dissonantes.",
        "Concretizar a representação no cotidiano, absorver variações contextuais e proteger o núcleo central contra mudanças bruscas.",
        "Substituir o núcleo central a cada nova notícia divulgada pela imprensa, impedindo estabilidade simbólica."
      ],
      correctIndex: 2,
      explanation: "Para Abric (1994/2001), o sistema periférico constitui a interface entre o núcleo central (estável, consensual e gerador de sentido) e a realidade concreta. Ele exerce três funções: concretização, regulação adaptativa e defesa (para-choque), permitindo modulações individuais sem destruir imediatamente a coerência central da representação."
    },
    {
      id: "soc-teoria-critica-e15",
      difficulty: "medio",
      question: "Em 'Pedagogia do Oprimido', Paulo Freire articula as categorias 'situações-limite', 'atos-limite' e 'inédito viável'. Como essa tríade ilumina o processo psicossocial de conscientização?",
      options: [
        "Situações-limite deixam de ser vistas como muros intransponíveis e tornam-se desafios históricos superáveis por atos-limite rumo ao inédito viável.",
        "Situações-limite são barreiras biológicas intransponíveis que o sujeito deve aprender a aceitar passivamente.",
        "Inédito viável designa utopias abstratas desconectadas das condições concretas de vida da comunidade.",
        "Atos-limite referem-se à adaptação silenciosa do indivíduo às exigências produtivas do mercado de trabalho."
      ],
      correctIndex: 0,
      explanation: "Inspirado em Álvaro Vieira Pinto, Freire descreve as situações-limite não como fronteiras onde terminam as possibilidades, mas onde elas começam. Pela reflexão crítica coletiva, o grupo supera a percepção fatalista e engaja-se em atos-limite transformadores em busca do 'inédito viável' — o projeto histórico ainda não realizado, mas concretamente possível."
    },
    {
      id: "soc-teoria-critica-e16",
      difficulty: "medio",
      question: "No desenvolvimento maduro da Psicologia Sócio-Histórica brasileira (Silvia Lane e Bader Sawaia, a partir dos anos 1990), por que a categoria 'emoção/afetividade' foi incorporada ao lado de atividade, consciência e identidade?",
      options: [
        "Para substituir a análise histórica e política por um modelo puramente neuroquímico das emoções.",
        "Para adequar a teoria crítica brasileira às escalas fatoriais de traços de personalidade do modelo Big Five.",
        "Para reduzir o sofrimento social a desequilíbrios temperamentais herdados na primeira infância.",
        "Para superar o viés racionalista, reconhecendo que afetos e emoções mediam a consciência e mobilizam a ação ético-política."
      ],
      correctIndex: 3,
      explanation: "Silvia Lane reconheceu criticamente que a ênfase inicial na tríade atividade-consciência-identidade deixava em segundo plano a afetividade. Em diálogo com Vigotski e Espinosa (desenvolvido fortemente por Bader Sawaia), demonstrou-se que emoções e afetos não são ruídos irracionais, mas mediações constitutivas do psiquismo e da potência de agir coletiva."
    },
    {
      id: "soc-teoria-critica-e17",
      difficulty: "medio",
      question: "Entre as tarefas prioritárias da Psicologia da Libertação, Ignacio Martín-Baró destacou a 'recuperação da memória histórica'. Qual é o sentido psicossocial dessa prática junto às comunidades latino-americanas?",
      options: [
        "Arquivar documentos estatais oficiais sem envolvimento dos moradores para preservar a imparcialidade.",
        "Resgatar elementos do passado e das lutas populares silenciadas que fortalecem identidade e projetos de libertação.",
        "Estimular a nostalgia idealizada de períodos coloniais para reduzir conflitos políticos no presente.",
        "Aplicar testes neuropsicológicos de memória episódica em idosos residentes em zonas rurais."
      ],
      correctIndex: 1,
      explanation: "Martín-Baró (1986) argumentou que a opressão impõe o 'presentismo' e apaga as tradições de resistência dos povos, fazendo parecer que nada pode mudar. Recuperar a memória histórica — resgatando histórias, saberes e conquistas das maiorias populares — reconstrói a identidade coletiva e alimenta horizontes concretos de emancipação."
    },
    {
      id: "soc-teoria-critica-e18",
      difficulty: "medio",
      question: "Segundo Serge Moscovici e Denise Jodelet, o processo de 'objetivação' nas Representações Sociais desdobra-se em três momentos sucessivos. Qual sequência corresponde exatamente a essas três etapas?",
      options: [
        "Construção seletiva, esquematização estruturante (núcleo figurativo) e naturalização.",
        "Categorização mínima, comparação social e favoritismo endogrupal.",
        "Descongelamento grupal, mudança comportamental e recongelamento normativo.",
        "Codificação sensorial, consolidação hipocampal e evocação livre."
      ],
      correctIndex: 0,
      explanation: "Na sistematização de Moscovici e Jodelet, a objetivação começa pela construção seletiva (descontextualização e filtragem de informações segundo valores do grupo), avança para a esquematização estruturante (formação de um núcleo figurativo visualmente coerente, como 'consciente/inconsciente' como compartimentos) e culmina na naturalização (os conceitos passam a ser percebidos como entidades reais)."
    },
    {
      id: "soc-teoria-critica-e19",
      difficulty: "dificil",
      question: "No âmbito da Teoria das Representações Sociais, o conceito de 'polifasia cognitiva' (formulado por Serge Moscovici e aprofundado por Sandra Jovchelovitch) afirma que:",
      options: [
        "O progresso científico elimina inevitavelmente todas as formas de saber religioso e tradicional do senso comum.",
        "Cada classe social possui uma única representação homogênea e monolítica sobre saúde e doença.",
        "Diferentes modalidades de conhecimento (científico, religioso, tradicional) podem coexistir dinamicamente num mesmo sujeito ou grupo.",
        "A contradição entre crenças distintas sempre indica déficit cognitivo ou fragmentação psicótica."
      ],
      correctIndex: 2,
      explanation: "Moscovici (1961/2003) cunhou o termo 'polifasia cognitiva' — e Jovchelovitch (2008) o ampliou como expressão da pluralidade de saberes — para mostrar que indivíduos e comunidades mobilizam racionalidades diversas conforme o contexto e a necessidade prática (por exemplo, combinar diagnóstico biomédico e explicação espiritual diante de uma enfermidade)."
    },
    {
      id: "soc-teoria-critica-e20",
      difficulty: "dificil",
      question: "Conforme o mapeamento clássico de Celso Pereira de Sá (1998), a grande teoria de Serge Moscovici desdobrou-se em três abordagens complementares. Qual alternativa associa corretamente cada corrente ao seu autor principal e foco analítico?",
      options: [
        "Processual (Doise — testes projetivos); Estrutural (Moscovici — dissonância); Societal (Ciampa — mesmice).",
        "Comportamental (Skinner — reforçadores); Estrutural (Kurt Lewin — espaço vital); Societal (Tajfel — grupos mínimos).",
        "Processual (Abric — matrizes de alocação); Estrutural (Jodelet — psicodrama); Societal (Freire — educação bancária).",
        "Processual/cultural (Denise Jodelet — gênese e conteúdos); Estrutural (Jean-Claude Abric — núcleo central e periferia); Societal (Willem Doise — princípios organizadores e inserções sociais)."
      ],
      correctIndex: 3,
      explanation: "Celso Pereira de Sá (1998) organizou o campo das RS em três vertentes complementares à matriz de Moscovici: a abordagem processual/cultural (Jodelet, em Paris, focada em significados, práticas e etnografia), a estrutural (Abric, Flament e escola de Aix-en-Provence, com a Teoria do Núcleo Central) e a societal (Willem Doise, em Genebra, enfatizando tomadas de posição ancoradas em inserções sociais)."
    },
    {
      id: "soc-teoria-critica-e21",
      difficulty: "dificil",
      question: "Em sua crítica epistemológica aos pressupostos implícitos da Psicologia dominante importada para a América Latina, Ignacio Martín-Baró apontou o 'homeostatismo' (visão homeostática) como um viés ideológico grave. O que essa crítica denuncia?",
      options: [
        "A tendência de estudar processos fisiológicos básicos sem utilizar equipamentos de neuroimagem.",
        "A concepção de que equilíbrio e harmonia são sempre saudáveis, levando a patologizar o conflito social e a resistência política.",
        "A recusa em aplicar princípios éticos universais em intervenções comunitárias de longo prazo.",
        "A valorização excessiva das revoluções populares como único objeto válido de investigação psicológica."
      ],
      correctIndex: 1,
      explanation: "Ao lado do positivismo, individualismo, hedonismo e ahistoricismo, Martín-Baró (1986) denunciou a visão homeostática: ao assumir que tudo que gera desequilíbrio ou tensão é disfuncional, a psicologia tradicional trata a revolta legítima contra injustiças como desajuste ou patologia, servindo à manutenção do status quo."
    },
    {
      id: "soc-teoria-critica-e22",
      difficulty: "dificil",
      question: "Para romper com o que chamou de 'idealismo metodológico' na Psicologia latino-americana, Ignacio Martín-Baró propôs uma epistemologia baseada no 'realismo crítico'. O que essa virada exige na produção de conhecimento?",
      options: [
        "Escolher primeiro um modelo teórico prestigiado nos EUA ou Europa e depois procurar problemas locais que se encaixem nele.",
        "Abandonar completamente qualquer rigor empírico ou sistematização teórica em favor do ativismo espontâneo.",
        "Partir da análise concreta dos problemas vividos pelas maiorias populares para só então definir ou construir teorias e métodos pertinentes.",
        "Adotar apenas medidas quantitativas experimentais de laboratório como critério de verdade social."
      ],
      correctIndex: 2,
      explanation: "Martín-Baró (1986) criticou o 'idealismo metodológico' pelo qual teorias precedem e filtram a realidade. No realismo crítico, não são os conceitos abstratos que convocam a realidade, mas a realidade concreta da opressão que interpela e exige novos conceitos — exigindo ainda uma nova práxis e a tomada de partido ético junto às maiorias oprimidas."
    },
    {
      id: "soc-teoria-critica-e23",
      difficulty: "dificil",
      question: "Na teoria da identidade de Antonio da Costa Ciampa (desenvolvida na escola da PUC-SP com Silvia Lane e aprofundada por Aluísio Lima), como se articulam 'identidade pressuposta', 're-posição' e 'emancipação'?",
      options: [
        "A identidade pressuposta antecipa o sujeito por expectativas sociais; a re-posição reproduz o mesmo personagem como se fosse dado ('mesmice'); a emancipação emerge como metamorfose crítica que rompe a fetichização.",
        "A identidade pressuposta é sempre biológica; a re-posição significa mudança radical imediata; a emancipação é o abandono de todo vínculo social.",
        "A re-posição refere-se exclusivamente a papéis teatrais em psicodrama clínico sem relação com trabalho ou classe social.",
        "A emancipação ocorre quando o indivíduo adapta-se integralmente às políticas de identidade prescritas pelo mercado."
      ],
      correctIndex: 0,
      explanation: "Em Ciampa (1987), a identidade é simultaneamente produto e processo (metamorfose): antes mesmo de agir, o sujeito é atravessado por uma identidade pressuposta; quando suas ações apenas reiteram o personagem esperado (re-posição), instala-se a fetichização da mesmice. A emancipação envolve a superação crítica dessas determinações por meio de projetos autônomos e solidários."
    },
    {
      id: "soc-teoria-critica-e24",
      difficulty: "dificil",
      question: "Nos desenvolvimentos dialógicos posteriores da Teoria das Representações Sociais (Serge Moscovici e Ivana Marková), qual é o papel conceitual dos 'themata' na gênese das representações?",
      options: [
        "São categorias estatísticas extraídas automaticamente por softwares de análise lexical sem base cultural.",
        "São diretrizes legais redigidas por ministérios para padronizar campanhas educativas de saúde.",
        "São traumas individuais reprimidos na infância que explicam fobias específicas no consultório.",
        "São antinomias dialógicas profundamente enraizadas na cultura e na história (ex.: puro/impuro, nós/eles) que, ao se tornarem problemáticas, geram representações sociais."
      ],
      correctIndex: 3,
      explanation: "Inspirados em Gerald Holton, Moscovici e Marková (2000/2003) propuseram que os 'themata' são díades oposicionais implícitas no senso comum (como saúde/doença, limpo/sujo, humano/animal). Quando um evento social ou inovação científica tematiza uma dessas antinomias, ela se torna geradora de novas representações sociais."
    },
    {
      id: "soc-teoria-critica-e25",
      difficulty: "dificil",
      question: "Na leitura crítica de Marilena Chaui e Silvia Lane sobre ideologia e vida cotidiana, por que a ideologia dominante mostra-se tão eficaz na produção de conformismo mesmo sem uso contínuo de coerção física?",
      options: [
        "Porque se apresenta explicitamente como um conjunto de mentiras deliberadas impostas pela polícia.",
        "Porque opera por meio de lacunas, silêncios e inversões que apresentam interesses particulares de classe como ideias universais e naturais.",
        "Porque atua apenas sobre pessoas com baixa escolaridade formal, não atingindo profissionais universitários.",
        "Porque substitui completamente a linguagem cotidiana por códigos técnicos inacessíveis à população."
      ],
      correctIndex: 1,
      explanation: "Em 'O que é Ideologia' (Chaui, 1980) e na Psicologia Sócio-Histórica (Lane, 1984), a ideologia não é simples falsidade consciente, mas um corpus de representações que oculta a divisão social e a gênese histórica das desigualdades, universalizando o ponto de vista dominante. Seu discurso se sustenta justamente pelo 'não dito' que naturaliza a dominação."
    },
    {
      id: "soc-teoria-critica-e26",
      difficulty: "dificil",
      question: "Em 'Pedagogia do Oprimido', Paulo Freire alerta para a 'dualidade existencial' do oprimido — o fenômeno de 'hospedar o opressor em si'. Qual implicação clínica e psicossocial essa análise traz para a Psicologia Social Crítica?",
      options: [
        "Mostra que a opressão internaliza modelos autoritários no próprio oprimido, exigindo práticas dialógicas de desalienação para que a libertação não reproduza novas dominações.",
        "Indica que grupos subalternizados são naturalmente incapazes de exercer liderança democrática em seus territórios.",
        "Comprova que o sofrimento social deve ser tratado exclusivamente por meio de catarse emocional individual.",
        "Recomenda que o psicólogo assuma o papel de salvador paternalista para decidir em nome da comunidade."
      ],
      correctIndex: 0,
      explanation: "Freire (1970) observou que, inicialmente, o oprimido tende a identificar 'ser mais' com o modelo do opressor que internalizou, oscilando entre autodesvalia e reprodução da violência horizontal. Para a Psicologia Social Crítica e da Libertação, isso demonstra que a emancipação não é mera troca de polos de poder, mas reconstrução dialógica de subjetividades e relações solidárias."
    }
  ]);

  // =========================================================================
  // 3. DINAMICA DE GRUPOS, LIDERANCA & IDENTIDADE SOCIAL (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("soc-teoria-grupos-identidade", [
    {
      id: "soc-teoria-grupos-identidade-e01",
      difficulty: "facil",
      question: "No modelo clássico de desenvolvimento de pequenos grupos proposto por Bruce Tuckman (1965) e revisado com Mary Ann Jensen (1977), qual é a sequência correta das cinco etapas evolutivas de um grupo?",
      options: [
        "Categorização, identificação, comparação, competição e recategorização.",
        "Descongelamento, liderança autocrática, consenso, polarização e recongelamento.",
        "Pré-tarefa, ansiedade paranoide, bode expiatório, tarefa implícita e síntese.",
        "Formação (forming), tormenta (storming), normatização (norming), desempenho (performing) e dissolução (adjourning)."
      ],
      correctIndex: 3,
      explanation: "Bruce Tuckman (1965) sistematizou inicialmente quatro fases do ciclo vital grupal — formação, tormenta (conflito), normatização e desempenho — e, em 1977 (com Jensen), acrescentou a quinta etapa: dissolução ou encerramento (adjourning), marcada pela elaboração do término dos vínculos e avaliação das entregas."
    },
    {
      id: "soc-teoria-grupos-identidade-e02",
      difficulty: "facil",
      question: "De acordo com o modelo de Bruce Tuckman, o que caracteriza especificamente o estágio de 'Tormenta' (Storming) na evolução de uma equipe?",
      options: [
        "Emergência de conflitos interpessoais, disputas de influência e resistência às normas iniciais.",
        "Harmonia imediata e cortesia cautelosa enquanto os membros ainda se conhecem superficialmente.",
        "Alta produtividade autônoma com papéis flexíveis totalmente consolidados e pouca tensão.",
        "Despedida ritualizada dos integrantes após a conclusão definitiva do projeto coletivo."
      ],
      correctIndex: 0,
      explanation: "Na fase de Tormenta (Storming), após a cautela inicial da Formação, afloram divergências sobre metas, liderança, divisão de trabalho e estilos pessoais. Embora desconfortável, o manejo construtivo dessa etapa é fundamental para que o grupo negocie normas autênticas na etapa seguinte."
    },
    {
      id: "soc-teoria-grupos-identidade-e03",
      difficulty: "facil",
      question: "Cunhada por Kurt Lewin na década de 1940, como se define metodologicamente a 'Pesquisa-Ação' (Action Research) no estudo e intervenção em grupos?",
      options: [
        "Observação secreta de grupos em laboratório isolado sem jamais devolver resultados aos participantes.",
        "Aplicação exclusiva de escalas psicométricas individuais para classificar perfis de liderança.",
        "Processo cíclico e participativo que integra investigação científica e ação transformadora coletiva.",
        "Treinamento diretivo padronizado cujo objetivo é adaptar trabalhadores sem alterar a estrutura grupal."
      ],
      correctIndex: 2,
      explanation: "Para Kurt Lewin (1946), 'se você quer realmente compreender algo, tente mudá-lo'. A Pesquisa-Ação articula ciclos espirais de diagnóstico, planejamento, ação e avaliação reflexiva junto aos próprios integrantes do grupo, rompendo a separação rígida entre pesquisa teórica e prática social."
    },
    {
      id: "soc-teoria-grupos-identidade-e04",
      difficulty: "facil",
      question: "Na Dinâmica de Grupos, qual função primordial exercem as 'normas grupais' (tanto explícitas quanto implícitas) para o funcionamento coletivo?",
      options: [
        "Garantir que apenas o líder formal possua direito à palavra durante todas as reuniões.",
        "Estabelecer padrões compartilhados de conduta que reduzem incertezas e coordenam a interação.",
        "Eliminar permanentemente qualquer identidade individual prévia dos integrantes do coletivo.",
        "Substituir a necessidade de metas comuns por regras burocráticas desvinculadas da tarefa."
      ],
      correctIndex: 1,
      explanation: "Normas grupais são expectativas compartilhadas sobre modos adequados de pensar, sentir e agir no grupo (Sherif, 1936; Forsyth, 2019). Elas conferem previsibilidade, facilitam a coordenação rumo aos objetivos e delimitam a identidade coletiva, podendo tanto favorecer a cooperação quanto reforçar conformismo excessivo."
    },
    {
      id: "soc-teoria-grupos-identidade-e05",
      difficulty: "facil",
      question: "Na análise clássica dos papéis grupais (Robert Bales; Kenneth Benne e Paul Sheats), como se diferenciam os 'papéis de tarefa' dos 'papéis socioemocionais' (ou de manutenção)?",
      options: [
        "Papéis de tarefa são exercidos apenas fora do grupo; papéis socioemocionais são exclusivos de psicólogos.",
        "Papéis de tarefa buscam conflito constante; papéis socioemocionais impedem qualquer conclusão técnica.",
        "Papéis de tarefa referem-se à hierarquia salarial; papéis socioemocionais descrevem laços de parentesco.",
        "Papéis de tarefa focam metas, ideias e coordenação prática; papéis socioemocionais cuidam do clima, mediação e coesão."
      ],
      correctIndex: 3,
      explanation: "Robert Bales (Análise do Processo de Interação) e Benne & Sheats (1948) mostraram que grupos eficazes equilibram duas dimensões interdependentes: papéis instrumentais/de tarefa (propor, clarificar, coordenar, avaliar) e papéis socioemocionais/de manutenção (encorajar, mediar tensões, escutar e fortalecer o vínculo)."
    },
    {
      id: "soc-teoria-grupos-identidade-e06",
      difficulty: "facil",
      question: "Nos estudos experimentais de Kurt Lewin, Lippitt e White (1939), qual padrão caracterizou os grupos conduzidos sob liderança 'laissez-faire' (permissiva/omissa)?",
      options: [
        "Baixa produtividade, confusão de papéis, retrabalho e maior pedido de orientação sem resposta estruturada.",
        "Maior originalidade artística, cooperação espontânea elevada e máxima satisfação de todos os membros.",
        "Produção quantitativa recorde enquanto o adulto observava, seguida de apatia imediata na sua saída.",
        "Coesão emocional extrema acompanhada de eliminação completa de conflitos e frustrações infantis."
      ],
      correctIndex: 0,
      explanation: "No experimento clássico de 1939, o líder laissez-faire concedia liberdade total sem apoio estruturante nem feedback. Diferentemente da liderança democrática (participativa e estruturada), o clima laissez-faire gerou desorganização, perda de tempo, baixa qualidade do trabalho e insatisfação dos participantes."
    },
    {
      id: "soc-teoria-grupos-identidade-e07",
      difficulty: "facil",
      question: "Meta-análises sobre coesão e desempenho grupal (como Mullen e Copper, 1994; Beal et al., 2003) distinguem 'coesão social/interpessoal' de 'coesão voltada à tarefa'. Qual achado sintetiza essa distinção?",
      options: [
        "A coesão social sempre garante alto rendimento técnico, mesmo quando as metas da equipe são rejeitadas.",
        "Nenhuma forma de coesão possui qualquer relação empírica com o desempenho de equipes de trabalho.",
        "A coesão voltada à tarefa (compromisso compartilhado com o objetivo) correlaciona-se mais fortemente ao desempenho.",
        "A coesão interpessoal impede que o grupo desenvolva pensamento grupal sob pressão de tempo."
      ],
      correctIndex: 2,
      explanation: "Pesquisas empíricas mostram que gostar muito dos colegas (coesão interpessoal) não basta para bom rendimento — e pode até reforçar normas de baixa produtividade ou Groupthink. Já o comprometimento compartilhado com as metas e desafios do grupo (coesão de tarefa) apresenta a associação mais consistente com a eficácia coletiva."
    },
    {
      id: "soc-teoria-grupos-identidade-e08",
      difficulty: "facil",
      question: "No âmbito da Psicologia das Relações Intergrupais, o que descreve o fenômeno conhecido como 'efeito de homogeneidade do exogrupo'?",
      options: [
        "A constatação estatística de que grupos minoritários possuem menos diversidade interna do que maiorias.",
        "A tendência perceptiva de ver membros do outro grupo como muito semelhantes entre si e o próprio grupo como diverso.",
        "O processo pelo qual membros de grupos rivais adotam espontaneamente o mesmo uniforme e vocabulário.",
        "A melhora progressiva na precisão dos julgamentos individuais quando o contato intergrupal diminui."
      ],
      correctIndex: 1,
      explanation: "O efeito de homogeneidade do exogrupo ('eles são todos iguais, nós somos singulares') resulta tanto de menor familiaridade individualizada com membros externos quanto da forma como organizamos informações na memória por categorias abstratas para exogrupos e por exemplares concretos para o endogrupo (Linville et al.; Park & Rothbart)."
    },
    {
      id: "soc-teoria-grupos-identidade-e09",
      difficulty: "facil",
      question: "Na teoria dos Grupos Operativos formulada por Enrique Pichon-Rivière — amplamente utilizada na Psicologia Social latino-americana —, o que significa a sigla 'ECRO'?",
      options: [
        "Escala Clínica de Regulação Organizacional aplicada a recrutamento de executivos.",
        "Estratégia Coletiva de Reestruturação Operacional para controle de conflitos trabalhistas.",
        "Estrutura Comportamental de Reforço Operante baseada em contingências de grupo.",
        "Esquema Conceitual, Referencial e Operativo construído coletivamente para ler e transformar a realidade."
      ],
      correctIndex: 3,
      explanation: "Para Enrique Pichon-Rivière (1988), o Grupo Operativo é um conjunto de pessoas ligadas por constantes de tempo e espaço e articuladas por mútua representação interna que se propõem uma tarefa. O grupo constrói gradualmente um ECRO comum — um marco conceitual, referencial e prático compartilhado para operar sobre a realidade."
    },
    {
      id: "soc-teoria-grupos-identidade-e10",
      difficulty: "medio",
      question: "Uma comissão interdisciplinar viveu semanas de atritos sobre prioridades e liderança. Recentemente, os membros elaboraram acordos claros de fala, dividiram responsabilidades de forma consensual e passaram a confiar mais uns nos outros, embora ainda estejam ajustando o ritmo de entregas. Segundo Tuckman, o grupo transita da fase de:",
      options: [
        "Tormenta (storming) para Normatização (norming).",
        "Formação (forming) para Dissolução (adjourning).",
        "Desempenho (performing) para Tormenta (storming).",
        "Normatização (norming) para Formação (forming)."
      ],
      correctIndex: 0,
      explanation: "Na vinheta, os conflitos abertos sobre liderança e metas caracterizam a fase de Tormenta (storming); a pactuação de regras claras, divisão negociada de papéis e crescimento da confiança marcam a entrada na fase de Normatização (norming), que prepara o terreno para o Desempenho pleno (performing)."
    },
    {
      id: "soc-teoria-grupos-identidade-e11",
      difficulty: "medio",
      question: "Nos clássicos experimentos de campo conduzidos por Kurt Lewin durante a Segunda Guerra Mundial (estudo sobre o consumo doméstico de vísceras e leite), por que o método de discussão grupal seguida de decisão coletiva superou amplamente as palestras informativas individuais?",
      options: [
        "Porque as palestras foram ministradas por pessoas sem autoridade científica nem argumentos lógicos.",
        "Porque os grupos de discussão receberam bônus financeiros imediatos ao assinarem compromissos escritos.",
        "Porque o debate participativo descongelou resistências e substituiu normas antigas por uma nova norma grupal internalizada.",
        "Porque as participantes das discussões já consumiam rotineiramente aqueles alimentos antes do experimento."
      ],
      correctIndex: 2,
      explanation: "Lewin (1943/1947) demonstrou que mudar hábitos ancorados em normas sociais (como padrões alimentares) é muito mais fácil alterando o campo grupal do que persuadindo indivíduos isoladamente: enquanto apenas ~3% mudaram após palestras brilhantes, cerca de ~32% mudaram após discussão grupal com decisão pública — evidenciando o poder das normas grupais no 'descongelamento'."
    },
    {
      id: "soc-teoria-grupos-identidade-e12",
      difficulty: "medio",
      question: "Na Teoria da Identidade Social (Tajfel e Turner, 1979), quando membros de um grupo socialmente estigmatizado percebem as fronteiras intergrupais como impermeáveis e a hierarquia de status como difícil de alterar no curto prazo, podem recorrer à 'criatividade social'. Qual exemplo ilustra essa estratégia?",
      options: [
        "Esconder a própria origem grupal para tentar ingressar individualmente no grupo de maior prestígio.",
        "Organizar uma greve geral e ações judiciais diretas para destituir o grupo dominante de seus privilégios.",
        "Desenvolver um produto artístico inovador sem qualquer relação com o pertencimento identitário.",
        "Valorizar novas dimensões de comparação (como solidariedade e acolhimento) ou ressignificar positivamente traços antes estigmatizados."
      ],
      correctIndex: 3,
      explanation: "Tajfel e Turner descrevem três grandes estratégias diante de uma identidade social ameaçada: mobilidade individual (sair do grupo), competição social (confronto direto pela mudança da hierarquia) e criatividade social (mudar o critério de comparação, alterar o grupo de referência ou reverter o valor simbólico de atributos do endogrupo, como no lema 'Black is Beautiful')."
    },
    {
      id: "soc-teoria-grupos-identidade-e13",
      difficulty: "medio",
      question: "Estudos sobre dinâmica de equipes (como os de Karen Jehn e colaboradores) diferenciam 'conflito de tarefa' de 'conflito de relacionamento'. Qual conclusão empírica orienta o manejo desses dois tipos de conflito?",
      options: [
        "Ambos devem ser suprimidos imediatamente, pois qualquer discordância destrói a eficácia de uma equipe.",
        "O conflito de relacionamento tende a minar confiança e desempenho; o conflito de tarefa moderado pode enriquecer decisões se não escalar para ataques pessoais.",
        "O conflito de relacionamento eleva consistentemente a criatividade, enquanto o conflito de tarefa paralisa o grupo.",
        "Apenas grupos sob liderança autocrática conseguem transformar conflitos de relacionamento em ganhos produtivos."
      ],
      correctIndex: 1,
      explanation: "Karen Jehn (1995/1997) e meta-análises posteriores (De Dreu & Weingart; de Wit et al., 2012) demonstraram que conflitos afetivos/de relacionamento consomem energia emocional e reduzem coesão e desempenho. Já o desacordo sobre ideias e soluções (conflito de tarefa), quando mediado por alta segurança psicológica e sem ataques pessoais, pode prevenir Groupthink e melhorar decisões complexas."
    },
    {
      id: "soc-teoria-grupos-identidade-e14",
      difficulty: "medio",
      question: "Um membro do próprio grupo viola abertamente uma norma valorizada pelo coletivo e recebe críticas muito mais severas dos colegas do que um integrante de um grupo rival que cometeu a mesma falta. Na Psicologia Social (José Marques, Yzerbyt e Leyens, 1988), esse fenômeno denomina-se:",
      options: [
        "Efeito ovelha negra (black sheep effect), voltado a proteger a distintividade positiva do endogrupo.",
        "Erro último de atribuição, que sempre perdoa qualquer desvio cometido por membros do próprio grupo.",
        "Favoritismo exogrupal generalizado, no qual o grupo desvaloriza todos os seus próprios integrantes.",
        "Vadiagem social normativa, em que o grupo pune quem trabalha acima da média coletiva."
      ],
      correctIndex: 0,
      explanation: "No 'efeito ovelha negra' (Marques et al., 1988), membros altamente identificados avaliam mais favoravelmente colegas prototípicos do endogrupo, mas julgam mais duramente membros desviantes do próprio grupo do que desviantes externos. Rejeitar a 'ovelha negra' preserva simbolicamente a imagem positiva e as fronteiras morais do endogrupo."
    },
    {
      id: "soc-teoria-grupos-identidade-e15",
      difficulty: "medio",
      question: "Na Teoria da Distintividade Ótima formulada por Marilynn Brewer (1991), por que as pessoas tendem a se identificar mais fortemente com grupos de tamanho moderado ou bem delimitados do que com categorias excessivamente amplas ou excessivamente restritas?",
      options: [
        "Porque grupos amplos proíbem legalmente qualquer forma de vínculo afetivo entre seus integrantes.",
        "Porque a memória humana só consegue armazenar nomes de grupos compostos por até doze participantes.",
        "Porque o pertencimento grupal depende unicamente de proximidade geográfica diária face a face.",
        "Porque os indivíduos equilibram duas necessidades opostas: inclusão/assimilação no grupo e diferenciação/singularidade."
      ],
      correctIndex: 3,
      explanation: "Marilynn Brewer (1991) propôs que a identidade social resulta da tensão dinâmica entre duas forças motivacionais: o desejo de pertencimento/inclusão e o desejo de distintividade/exclusividade. Categorias amplas demais ('humanidade') frustram a diferenciação, enquanto ser totalmente único frustra o pertencimento; grupos intermediários atingem o ponto de equilíbrio ótimo."
    },
    {
      id: "soc-teoria-grupos-identidade-e16",
      difficulty: "medio",
      question: "Na análise de Irving Janis sobre o Pensamento Grupal (Groupthink), como o sintoma da 'autocensura' interage diretamente com a 'ilusão de unanimidade' para consolidar uma decisão desastrosa?",
      options: [
        "Cada integrante cala suas dúvidas por medo de parecer desleal, e o silêncio coletivo é interpretado por todos como consenso genuíno.",
        "O líder proíbe formalmente atas escritas, fazendo com que os participantes esqueçam o que votaram na semana anterior.",
        "Os membros discordam em voz alta durante horas até desistirem por cansaço físico, registrando unanimidade falsa.",
        "Consultores externos impõem suas opiniões sobre o grupo, levando a equipe a adotar uma postura excessivamente cautelosa."
      ],
      correctIndex: 0,
      explanation: "Janis (1972) destacou o ciclo vicioso entre autocensura e ilusão de unanimidade (semelhante à ignorância pluralista): vários membros nutrem sérias reservas privadas, mas se autocensuram para preservar a harmonia; ao ver ninguém objetar, cada um presume erroneamente que todos os demais concordam plenamente com o plano."
    },
    {
      id: "soc-teoria-grupos-identidade-e17",
      difficulty: "medio",
      question: "Na teoria dos Grupos Operativos de Enrique Pichon-Rivière, o momento denominado 'pré-tarefa' (em que o grupo adia ou evita enfrentar sua tarefa principal) é impulsionado por quais dois medos básicos diante da mudança?",
      options: [
        "Medo da punição salarial e medo da exposição midiática externa.",
        "Ansiedade depressiva (medo da perda de vínculos/referências anteriores) e ansiedade paranoide (medo do ataque diante do novo).",
        "Fobia social situacional e ansiedade de separação exclusivamente infantil.",
        "Medo do conflito ideológico e medo da avaliação psicométrica individual."
      ],
      correctIndex: 1,
      explanation: "Em diálogo com a psicanálise kleiniana e a psicologia social, Pichon-Rivière (1988) formulou que toda aprendizagem e mudança grupal desperta dois medos básicos: medo da perda (das estruturas e certezas já conhecidas — ansiedade depressiva) e medo do ataque (das novas exigências desconhecidas — ansiedade paranoide). Elaborá-los permite sair da pré-tarefa e entrar em tarefa."
    },
    {
      id: "soc-teoria-grupos-identidade-e18",
      difficulty: "medio",
      question: "Na psicologia da liderança (James MacGregor Burns; Bernard Bass), qual característica diferencia centralmente a 'liderança transformacional' da 'liderança transacional'?",
      options: [
        "A transformacional mobiliza por visão inspiradora, propósito e estímulo intelectual; a transacional opera por trocas contingentes de recompensas e monitoramento de metas.",
        "A transformacional substitui qualquer norma grupal por ordens autocráticas; a transacional elimina metas e prazos formais.",
        "A transacional ocorre apenas em movimentos sociais comunitários; a transformacional restringe-se a corporações financeiras.",
        "Ambas correspondem ao estilo laissez-faire de Lewin, variando apenas na frequência das reuniões semanais."
      ],
      correctIndex: 0,
      explanation: "Burns (1978) e Bass (1985) distinguiram a liderança transacional (baseada em contrato de trocas: recompensa contingente ao desempenho e gestão por exceção) da liderança transformacional (caracterizada por influência idealizada, motivação inspiradora, estimulação intelectual e consideração individualizada), que eleva o engajamento intrínseco do coletivo."
    },
    {
      id: "soc-teoria-grupos-identidade-e19",
      difficulty: "dificil",
      question: "No clássico paradigma do 'perfil oculto' (hidden profile), desenvolvido por Garold Stasser e William Titus (1985), cada membro de uma comissão recebe informações comuns a todos e algumas pistas exclusivas cruciais para escolher o melhor candidato. O que esse programa de pesquisa demonstrou?",
      options: [
        "Grupos sempre agregam racionalmente todas as pistas exclusivas e escolhem a alternativa ótima em quase 100% dos casos.",
        "Membros com informações exclusivas dominam imediatamente o debate, silenciando os dados conhecidos pela maioria.",
        "A discussão grupal tende a eliminar vieses individuais automaticamente assim que o número de participantes ultrapassa seis pessoas.",
        "Grupos tendem a discutir desproporcionalmente informações já compartilhadas por todos e negligenciar dados únicos, produzindo decisões subótimas."
      ],
      correctIndex: 3,
      explanation: "Stasser e Titus (1985) revelaram o viés de amostragem de informações compartilhadas: por razões probabilísticas e de validação social (citar o que todos já sabem gera aprovação rápida), grupos repetem informações comuns e deixam subutilizadas pistas críticas detidas por apenas um integrante — a menos que se estruturem papéis de especialidade e normas de investigação."
    },
    {
      id: "soc-teoria-grupos-identidade-e20",
      difficulty: "dificil",
      question: "Na Teoria da Autocategorização de John Turner e colaboradores (1987), qual mecanismo explica por que uma pessoa se autocategoriza ora como 'psicóloga', ora como 'brasileira', ora como indivíduo singular conforme o contexto social?",
      options: [
        "A força fixa de traços de personalidade herdados que impedem qualquer variação situacional da identidade.",
        "A aplicação mecânica de recompensas materiais oferecidas por cada grupo no momento da interação.",
        "A interação entre acessibilidade cognitiva da categoria e ajuste (comparativo pelo princípio do meta-contraste e normativo).",
        "A perda inconsciente da memória autobiográfica sempre que o sujeito entra em ambientes institucionais."
      ],
      correctIndex: 2,
      explanation: "Para Turner (1987) e Oakes (1987), a saliência de uma identidade social depende da acessibilidade (prontidão perceptiva do sujeito) e do ajuste (fit): o ajuste comparativo segue o princípio do meta-contraste (a categoria torna-se saliente quando as diferenças médias intergrupais superam as intragrupais) e o ajuste normativo verifica se as diferenças observadas coincidem com o significado social esperado da categoria."
    },
    {
      id: "soc-teoria-grupos-identidade-e21",
      difficulty: "dificil",
      question: "No Modelo de Socialização Grupal proposto por Richard Moreland e John Levine (1982), como é concebida a relação entre o grupo e o indivíduo ao longo das cinco fases (investigação, socialização, manutenção, ressocialização e rememoração)?",
      options: [
        "Como um processo unilateral no qual o grupo molda passivamente o novato sem jamais sofrer qualquer alteração interna.",
        "Como um processo dinâmico e bidirecional de avaliação, compromisso e transição de papéis, combinando assimilação (do indivíduo) e acomodação (do grupo).",
        "Como uma sequência estritamente linear e irreversível que proíbe a reintegração de membros marginais na fase de ressocialização.",
        "Como uma dinâmica aplicável apenas a equipes corporativas formais com contrato trabalhista assinado."
      ],
      correctIndex: 1,
      explanation: "Moreland e Levine (1982) mostraram que a socialização grupal é mútua: enquanto o grupo tenta assimilar o novo membro às suas normas, o indivíduo também negocia mudanças no grupo (acomodação). A evolução do compromisso bilateral determina transições de papel (membro potencial, novo, pleno, marginal e ex-membro), inclusive a divergência e eventual ressocialização."
    },
    {
      id: "soc-teoria-grupos-identidade-e22",
      difficulty: "dificil",
      question: "Em uma extensa linha experimental sobre dilemas sociais (como o Dilema do Prisioneiro), Chester Insko e John Schopler identificaram o 'efeito de descontinuidade indivíduo-grupo'. O que esse fenômeno evidencia sobre relações intergrupais?",
      options: [
        "Interações entre grupos tendem a ser significativamente mais competitivas e desconfiadas do que interações entre indivíduos isolados, impulsionadas por medo e ganância apoiados socialmente.",
        "Grupos sempre cooperam mais entre si do que indivíduos isolados porque a discussão coletiva dilui a desconfiança mútua.",
        "A competitividade entre grupos desaparece completamente quando as decisões são tomadas por consenso verbal em vez de voto secreto.",
        "Indivíduos isolados exibem maior agressividade estratégica do que equipes porque não sofrem controle normativo."
      ],
      correctIndex: 0,
      explanation: "Wildschut, Pinter, Vevea, Insko e Schopler (2003) confirmaram meta-analiticamente o efeito de descontinuidade: grupos competem mais entre si do que indivíduos entre si devido ao esquema de desconfiança intergrupal (medo de ser explorado), ao apoio social para racionalizar interesses egoístas do endogrupo (ganância) e à maior identificabilidade de lealdade intragrupal."
    },
    {
      id: "soc-teoria-grupos-identidade-e23",
      difficulty: "dificil",
      question: "Revisões empíricas contemporâneas do modelo clássico de Pensamento Grupal de Irving Janis (como as de Roderick Kramer, Philip Tetlock e Robert Baron — 'Modelo da Ubiquidade') apontaram qual refinamento crítico relevante?",
      options: [
        "Confirmaram que a alta coesão interpessoal, isoladamente, causa falhas decisórias em quase todos os estudos laboratoriais.",
        "Demonstraram que o fenômeno nunca ocorre em decisões políticas reais, limitando-se a simulações universitárias.",
        "Provaram que designar um advogado do diabo agrava o conformismo e deve ser abolido de comitês estratégicos.",
        "Mostraram que a coesão por si só tem efeito fraco ou ambíguo, sendo mais decisivos a liderança diretiva, a identidade social saliente, normas rígidas e ameaça à autoeficácia grupal."
      ],
      correctIndex: 3,
      explanation: "Estudos históricos e experimentais posteriores (Aldag & Fuller, 1993; Kramer, 1998; Baron, 2005) revisaram o modelo de Janis: a coesão interpessoal isolada raramente produz Groupthink e até pode facilitar discordância honesta se houver normas críticas. O modelo da ubiquidade (Baron) aponta identidade social forte, normas salientes e baixa autoeficácia/ameaça como gatilhos muito mais disseminados."
    },
    {
      id: "soc-teoria-grupos-identidade-e24",
      difficulty: "dificil",
      question: "Na 'Nova Psicologia da Liderança' baseada na Identidade Social (S. Alexander Haslam, Stephen Reicher e Michael Platow, 2011), o líder eficaz é concebido não apenas como alguém que possui traços fixos, mas como um 'empreendedor de identidade'. Quais quatro dimensões articulam essa atuação?",
      options: [
        "Carisma inato, punição contingente, distanciamento emocional e sigilo decisório.",
        "Controle hierárquico rígido, homogeneização forçada, competição intragrupal e neutralidade política.",
        "Ser prototípico ('um de nós'), agir pelo interesse coletivo ('por nós'), construir o sentido de 'nós' (empreendedorismo) e materializá-lo em estruturas práticas.",
        "Evitar qualquer identificação com o grupo, terceirizar decisões para consultores e manter postura estritamente laissez-faire."
      ],
      correctIndex: 2,
      explanation: "Haslam, Reicher e Platow (2011) reformularam os estudos de liderança a partir de Tajfel e Turner: a influência duradoura nasce da identidade social compartilhada. O líder eficaz é percebido como representante prototípico do grupo, defende o endogrupo com justiça, molda ativamente os significados de quem 'nós' somos e cria dispositivos concretos que tornam essa identidade vivida."
    },
    {
      id: "soc-teoria-grupos-identidade-e25",
      difficulty: "dificil",
      question: "Contra teorias clássicas de multidões (Le Bon; Zimbardo) que associavam o anonimato à perda irracional de normas ('desindividuação'), o Modelo SIDE (Social Identity Model of Deindividuation Effects — Reicher, Spears e Postmes, 1995) demonstrou que o anonimato em grupos ou ambientes digitais:",
      options: [
        "Induz inevitavelmente comportamentos violentos e antissociais independentemente da cultura do grupo.",
        "Desloca o foco da identidade pessoal para a identidade social saliente, intensificando a conformidade às normas específicas daquele grupo (sejam pró-sociais ou hostis).",
        "Aumenta a autonomia individual crítica e reduz qualquer influência das normas coletivas sobre o sujeito.",
        "Elimina a capacidade cognitiva de distinguir endogrupo e exogrupo em interações mediadas por computador."
      ],
      correctIndex: 1,
      explanation: "O Modelo SIDE (Reicher, Spears & Postmes, 1995) revolucionou a compreensão da desindividuação: quando o anonimato visual reduz pistas individuais e há uma identidade grupal saliente, o sujeito não fica 'sem normas' — ao contrário, adere ainda mais fortemente às normas da categoria ativada (como no famoso experimento em que vestes de enfermeira aumentaram condutas de cuidado sob anonimato)."
    },
    {
      id: "soc-teoria-grupos-identidade-e26",
      difficulty: "dificil",
      question: "Formulado por Amy Edmondson (1999) no estudo de equipes de saúde e organizações, o conceito de 'segurança psicológica grupal' refere-se à crença compartilhada de que o grupo é seguro para correr riscos interpessoais. Qual efeito ela produz na dinâmica coletiva?",
      options: [
        "Favorece a admissão de erros, o questionamento construtivo e a aprendizagem grupal, atuando como antídoto ao silêncio defensivo e ao Pensamento Grupal.",
        "Elimina padrões de exigência técnica e substitui a responsabilização coletiva por indulgência permissiva.",
        "É sinônimo exato de ausência total de discordâncias e conflito de tarefa durante as reuniões deliberativas.",
        "Desenvolve-se automaticamente em qualquer grupo que compartilhe alta homogeneidade demográfica e cultural."
      ],
      correctIndex: 0,
      explanation: "Edmondson (1999) descobriu paradoxalmente que equipes hospitalares de melhor desempenho relatavam mais erros — não porque errassem mais, mas porque tinham segurança psicológica para expor falhas, pedir ajuda e debater divergências sem medo de humilhação. Segurança psicológica não significa 'ser bonzinho' ou baixar padrões, mas combinar respeito mútuo com rigor crítico."
    }
  ]);

  // =========================================================================
  // 4. PSICOLOGIA POLITICA, IDEOLOGIA & MOVIMENTOS SOCIAIS (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("soc-teoria-politica", [
    {
      id: "soc-teoria-politica-e01",
      difficulty: "facil",
      question: "No Modelo Analítico de Consciência Política desenvolvido por Salvador Sandoval (1994/2001) no Brasil, além da identidade coletiva, das crenças societais e da predisposição para a ação, qual dimensão é central para explicar a passagem da insatisfação à mobilização política?",
      options: [
        "A mensuração exclusiva do quociente intelectual dos eleitores em zonas urbanas.",
        "A articulação entre sentimento de injustiça, identificação de adversários/interesses antagônicos e eficácia política.",
        "O nível de exposição diária a programas de entretenimento esportivo em emissoras abertas.",
        "A herança genética de traços de extroversão avaliados por inventários de personalidade."
      ],
      correctIndex: 1,
      explanation: "Salvador Sandoval ampliou o modelo de consciência de classe de Touraine e propôs sete dimensões analíticas inter-relacionadas: identidade coletiva, crenças/valores sobre a sociedade, interesses antagônicos e adversários, eficácia política, sentimentos de justiça/injustiça, vontade de agir coletivamente e metas/repertórios de ação."
    },
    {
      id: "soc-teoria-politica-e02",
      difficulty: "facil",
      question: "Na Psicologia Política, qual exemplo distingue adequadamente a 'participação política convencional' da 'participação política não convencional' (ou contenciosa)?",
      options: [
        "Greves e ocupações são convencionais; votar em eleições municipais é não convencional.",
        "Apenas debates parlamentares constituem participação política; protestos de rua são sempre apolíticos.",
        "Participação convencional ocorre somente pela internet; a não convencional ocorre apenas em sindicatos.",
        "Votar, filiar-se a partidos e atuar em campanhas são convencionais; passeatas, boicotes, ocupações e greves são não convencionais."
      ],
      correctIndex: 3,
      explanation: "A literatura em comportamento político (Barnes & Kaase; Sabucedo; Sandoval) diferencia canais institucionalizados/convencionais (voto, filiação partidária, contato com representantes) de formas não convencionais ou contenciosas (manifestações públicas, boicotes, petições, greves, desobediência civil), ambas legítimas em democracias plurais."
    },
    {
      id: "soc-teoria-politica-e03",
      difficulty: "facil",
      question: "Nos estudos clássicos sobre participação democrática (Campbell, Gurin e Miller; Niemi et al.), qual é a diferença entre 'eficácia política interna' e 'eficácia política externa'?",
      options: [
        "A interna é a crença na própria capacidade de compreender e agir na política; a externa é a crença de que as instituições e governantes respondem às demandas cidadãs.",
        "A interna refere-se à atuação dentro de partidos governistas; a externa refere-se à política internacional entre países.",
        "A interna mede a renda mensal do eleitor; a externa mede a distância geográfica até a zona eleitoral.",
        "A interna expressa confiança cega nos tribunais; a externa expressa rejeição absoluta ao sistema eleitoral."
      ],
      correctIndex: 0,
      explanation: "A distinção entre eficácia política interna (confiança subjetiva nas próprias competências cívicas) e externa (percepção de responsividade do sistema político) é fundamental: um cidadão pode ter alta eficácia interna e baixíssima eficácia externa — combinação frequentemente associada à desconfiança institucional e à busca por formas de protesto fora dos canais tradicionais."
    },
    {
      id: "soc-teoria-politica-e04",
      difficulty: "facil",
      question: "Na Teoria da Dominância Social formulada por Jim Sidanius e Felicia Pratto (1999), qual função cumprem os chamados 'mitos legitimadores' (legitimizing myths) nas sociedades estratificadas?",
      options: [
        "São lendas folclóricas antigas sem qualquer impacto nas políticas públicas contemporâneas.",
        "São provas científicas neutras que comprovam a superioridade natural de certos grupos sociais.",
        "São conjuntos de crenças, ideologias e valores que justificam e ampliam hierarquias grupais ou, inversamente, promovem igualdade e as atenuam.",
        "São regras constitucionais que proíbem a existência de partidos políticos de oposição."
      ],
      correctIndex: 2,
      explanation: "Sidanius e Pratto (1999) distinguem mitos legitimadores hierarquizantes (hierarchy-enhancing, como racismo, sexismo e meritocracia radical) e mitos atenuadores de hierarquia (hierarchy-attenuating, como direitos humanos universais, feminismo e multiculturalismo). A estabilidade das desigualdades depende da aceitação consensual desses discursos ideológicos."
    },
    {
      id: "soc-teoria-politica-e05",
      difficulty: "facil",
      question: "Quando um eleitor aceita sem questionar dados que favorecem seu partido preferido, mas escrutina minuciosamente e descarta qualquer evidência que o contradiga, manifesta-se o fenômeno psicopolítico conhecido como:",
      options: [
        "Inoculação cognitiva preventiva.",
        "Raciocínio motivado politicamente (politically motivated reasoning).",
        "Eficácia política externa consolidada.",
        "Privação relativa fraternal."
      ],
      correctIndex: 1,
      explanation: "Estudado por Charles Taber e Milton Lodge (2006) e Dan Kahan, o raciocínio motivado politicamente ocorre quando metas direcionais (proteger a identidade partidária e crenças prévias) prevalecem sobre metas de acurácia, gerando viés de confirmação e desconfirmação seletiva mesmo em pessoas com alto grau de escolaridade."
    },
    {
      id: "soc-teoria-politica-e06",
      difficulty: "facil",
      question: "A famosa 'Escala F' (de Fascismo), criada por Theodor Adorno, Else Frenkel-Brunswik, Daniel Levinson e Nevitt Sanford (1950), marcou a história da Psicologia Política. Contudo, qual crítica metodológica clássica levou à sua reformulação posterior por Bob Altemeyer?",
      options: [
        "A escala continha apenas três perguntas abertas sem qualquer padronização numérica.",
        "A escala foi aplicada exclusivamente em crianças menores de seis anos em creches europeias.",
        "A escala comprovou que o autoritarismo possui origem exclusivamente genética e imutável.",
        "Todos os itens eram redigidos na mesma direção (viés de aquiescência) e misturavam constructos psicodinâmicos com baixa validade discriminante."
      ],
      correctIndex: 3,
      explanation: "Embora pioneira, a Escala F de 1950 sofreu críticas severas por ter todos os itens pontuados positivamente (confundindo autoritarismo com tendência a concordar/aquiescência) e por baixa consistência fatorial de suas nove subdimensões. Bob Altemeyer (1981) superou esses problemas construindo a escala RWA com itens balanceados e três núcleos empíricos claros."
    },
    {
      id: "soc-teoria-politica-e07",
      difficulty: "facil",
      question: "Nos debates sobre comunicação política digital e democracia, qual é a distinção conceitual mais precisa entre 'bolhas de filtro' (Eli Pariser) e 'câmaras de eco' (echo chambers)?",
      options: [
        "Bolhas de filtro decorrem sobretudo da personalização algorítmica de conteúdos; câmaras de eco envolvem comunidades sociais que reforçam crenças internas e desacreditam ativamente fontes externas.",
        "Bolhas de filtro existem apenas em jornais impressos; câmaras de eco ocorrem exclusivamente em transmissões de rádio AM.",
        "Câmaras de eco promovem o diálogo plural entre adversários; bolhas de filtro eliminam completamente a polarização afetiva.",
        "Ambos os conceitos designam leis estatais de regulamentação do horário eleitoral gratuito na televisão."
      ],
      correctIndex: 0,
      explanation: "Enquanto 'bolha de filtro' (Pariser, 2011) foca o isolamento informacional induzido por algoritmos de recomendação, 'câmara de eco' (Sunstein; Nguyen, 2020) descreve uma estrutura epistêmica social na qual vozes internas são amplificadas e vozes externas são previamente desacreditadas — tornando a câmara de eco muito mais resistente mesmo quando o sujeito encontra informações contrárias."
    },
    {
      id: "soc-teoria-politica-e08",
      difficulty: "facil",
      question: "Na psicologia do comportamento eleitoral, o 'efeito bandwagon' (ou efeito de adesão ao vencedor) refere-se à tendência de parte dos eleitores:",
      options: [
        "Anular o voto sempre que há mais de dois candidatos competitivos no primeiro turno.",
        "Votar solidariamente no candidato com pior desempenho nas pesquisas por compaixão.",
        "Inclinar-se a apoiar o candidato percebido como favorito nas pesquisas para alinhar-se à maioria vencedora.",
        "Abandonar completamente a identidade partidária após assistir a um único debate televisivo."
      ],
      correctIndex: 2,
      explanation: "O efeito bandwagon articula heurísticas de consenso e influência social na política: pesquisas eleitorais sinalizam qual candidatura lidera, podendo atrair eleitores indecisos que inferem qualidade a partir da popularidade ou desejam pertencer ao lado vencedor (em contraste com o efeito underdog, de apoio ao azarão)."
    },
    {
      id: "soc-teoria-politica-e09",
      difficulty: "facil",
      question: "Na teoria democrática de Jürgen Habermas, amplamente apropriada pela Psicologia Política crítica, qual papel desempenha a 'esfera pública'?",
      options: [
        "Substituir os direitos civis individuais por decisões técnicas sigilosas tomadas exclusivamente por economistas.",
        "Constituir o espaço social de debate racional, plural e comunicativo no qual cidadãos formam opinião pública e fiscalizam o poder estatal.",
        "Designar apenas os prédios físicos pertencentes ao Poder Executivo onde funcionam secretarias municipais.",
        "Impor um consenso ideológico homogêneo que proíbe a manifestação de movimentos sociais minoritários."
      ],
      correctIndex: 1,
      explanation: "Para Habermas (1962/1992), a esfera pública é a arena intermediária entre sociedade civil e Estado onde problemas coletivos são tematizados e debatidos criticamente. Para a Psicologia Política, sua colonização por desinformação, discursos de ódio e concentração midiática ameaça diretamente a qualidade deliberativa da democracia."
    },
    {
      id: "soc-teoria-politica-e10",
      difficulty: "medio",
      question: "Segundo a Teoria da Justificação do Sistema (John Jost, Mahzarin Banaji e Brian Nosek, 2004; Jost, 2020), quais três grupos de necessidades psicológicas motivam as pessoas a defenderem e racionalizarem o status quo socioeconômico?",
      options: [
        "Necessidades fisiológicas de sono, necessidades lúdicas de lazer e necessidades estéticas individuais.",
        "Necessidades de lucro financeiro imediato, ambição eleitoral e competição territorial armada.",
        "Necessidades de esquecimento traumático, dissociação cognitiva e isolamento social voluntário.",
        "Necessidades epistêmicas (reduzir incerteza), existenciais (manejar ameaça/insegurança) e relacionais (compartilhar realidade com outros)."
      ],
      correctIndex: 3,
      explanation: "John Jost (2019/2020) sistematizou que a justificação do sistema funciona como paliativo psicológico ao atender simultaneamente a necessidades epistêmicas (ordem, previsibilidade e fechamento cognitivo), existenciais (segurança frente ao medo e à instabilidade) e relacionais (harmonia e realidade compartilhada com o entorno social), mesmo ao custo de legitimar desigualdades."
    },
    {
      id: "soc-teoria-politica-e11",
      difficulty: "medio",
      question: "Nos estudos sobre privação relativa (W. G. Runciman, 1966; Walker e Smith, 2002), qual diferença empírica crucial distingue a 'privação relativa egoísta' da 'privação relativa fraternal' na predição da ação política coletiva?",
      options: [
        "A privação fraternal (sentir que o próprio grupo sofre injustiça comparativa) prevê mobilização coletiva, enquanto a privação egoísta (sentir-se pessoalmente em desvantagem) associa-se mais a estresse individual ou estratégias individuais.",
        "A privação egoísta é o único fator capaz de gerar movimentos sociais organizados e sindicatos duradouros.",
        "A privação fraternal ocorre apenas entre irmãos consanguíneos que disputam herança familiar.",
        "A privação relativa demonstra que apenas populações em miséria absoluta participam de protestos políticos."
      ],
      correctIndex: 0,
      explanation: "Runciman (1966) e meta-análises de Smith et al. (2012) mostraram que não é a carência objetiva isolada que dispara protestos, mas a comparação social percebida como injusta. Quando o sujeito percebe que seu grupo inteiro está injustamente privado em relação a outro (privação fraternal/grupal), ativam-se indignação coletiva e ação política — muito mais do que na privação meramente pessoal."
    },
    {
      id: "soc-teoria-politica-e12",
      difficulty: "medio",
      question: "Em pesquisas experimentais sobre desinformação política (Gordon Pennycook, Tyrone Cannon e David Rand, 2018), constatou-se que uma manchete falsa altamente implausível passa a ser julgada mais verdadeira após ser lida apenas uma segunda vez. Esse fenômeno ilustra o:",
      options: [
        "Efeito de inoculação prévia, que imuniza automaticamente o leitor contra notícias repetidas.",
        "Efeito da espiral do silêncio, no qual o leitor esconde sua discordância por medo de rejeição.",
        "Efeito da verdade ilusória (illusory truth effect), mediado pela fluência de processamento gerada pela repetição.",
        "Efeito de reatância política, pelo qual o eleitor rejeita manchetes exibidas mais de uma vez."
      ],
      correctIndex: 2,
      explanation: "No efeito da verdade ilusória (Hasher et al., 1977; Pennycook et al., 2018), a repetição aumenta a facilidade cognitiva com que o cérebro processa uma afirmação (fluência de processamento), e essa fluência é usada heuristicamente como pista de veracidade — operando inclusive sobre fake news partidárias mesmo quando rotuladas como contestadas."
    },
    {
      id: "soc-teoria-politica-e13",
      difficulty: "medio",
      question: "No Modelo Motivacional de Processo Dual da Ideologia e do Preconceito, desenvolvido por John Duckitt (2001), quais duas visões de mundo distintas alimentam respectivamente o Autoritarismo de Direita (RWA) e a Orientação para a Dominância Social (SDO)?",
      options: [
        "RWA deriva de otimismo cosmopolita universal; SDO deriva de confiança irrestrita nas instituições públicas.",
        "RWA é motivado pela visão de um 'mundo perigoso e ameaçador' (busca de ordem e segurança); SDO é motivado pela visão de um 'mundo como selva competitiva' (busca de poder e superioridade).",
        "RWA surge exclusivamente em crises econômicas; SDO manifesta-se apenas em sociedades sem desigualdade de renda.",
        "RWA e SDO possuem exatamente a mesma origem motivacional e correlacionam-se de modo perfeito em todas as culturas."
      ],
      correctIndex: 1,
      explanation: "Duckitt (2001; Duckitt & Sibley, 2010) integrou Altemeyer e Sidanius/Pratto num modelo dual: a socialização punitiva e a crença em um mundo perigoso e caótico elevam o RWA (controle social, segurança e tradição), enquanto a crença num mundo competitivo ('lei da selva') eleva a SDO (dominação intergrupal e rejeição ao igualitarismo)."
    },
    {
      id: "soc-teoria-politica-e14",
      difficulty: "medio",
      question: "Estudos sobre emoções políticas na ação coletiva (van Zomeren; Jasper; Tausch et al.) mostram que nem toda emoção negativa diante de uma injustiça leva à mobilização. Qual emoção funciona como catalisador mais direto de protesto coletivo orientado à mudança?",
      options: [
        "A apatia resignada associada à crença fatalista de imutabilidade.",
        "O medo paralisante focado na vulnerabilidade pessoal diante de retaliações.",
        "A vergonha individualizada acompanhada de autoculpabilização pelo fracasso.",
        "A raiva ou indignação moral direcionada a um agente percebido como responsável pela injustiça."
      ],
      correctIndex: 3,
      explanation: "Segundo a teoria da avaliação cognitiva das emoções aplicada à política (Lazarus; van Zomeren et al., 2004; Jasper, 2011), a raiva/indignação moral combina percepção de ilegitimidade, atribuição externa de responsabilidade e senso de potencial de ação — impulsionando aproximação e protesto, ao passo que tristeza e medo tendem à evitação ou paralisia."
    },
    {
      id: "soc-teoria-politica-e15",
      difficulty: "medio",
      question: "Albert Bandura (1999) aplicou sua Teoria do Desengajamento Moral para explicar como agentes políticos, milícias ou burocracias estatais cometem violações graves de direitos humanos sem experimentar culpa incapacitante. Qual conjunto reúne mecanismos típicos desse desengajamento?",
      options: [
        "Justificação moral, rotulagem eufemística, deslocamento/difusão de responsabilidade e desumanização das vítimas.",
        "Empatia perspectiva, escuta ativa dialógica, reparação simbólica e memória histórica crítica.",
        "Eficácia política externa, inoculação psicológica preventiva e deliberação pública transparente.",
        "Coesão de tarefa, liderança democrática participativa e segurança psicológica institucional."
      ],
      correctIndex: 0,
      explanation: "Para Bandura (1999/2016), indivíduos raramente abandonam seus padrões morais de forma abrupta; antes, desativam seletivamente a autorregulação moral reestruturando a conduta ('limpeza', 'dano colateral', justificação por causa nobre), diluindo a responsabilidade ('apenas cumpri ordens'), minimizando danos e desumanizando ou culpabilizando o alvo."
    },
    {
      id: "soc-teoria-politica-e16",
      difficulty: "medio",
      question: "Na Teoria dos Fundamentos Morais proposta por Jonathan Haidt e Jesse Graham (2007/2012), como são explicadas muitas incompreensões morais recorrentes entre eleitores de perfil progressista/liberal e de perfil conservador?",
      options: [
        "Progressistas baseiam suas decisões apenas em cálculos econômicos, enquanto conservadores decidem apenas por sorteio.",
        "Ambos os campos rejeitam completamente princípios de justiça e cuidado nas decisões sobre políticas públicas.",
        "Progressistas tendem a priorizar sobretudo cuidado e justiça/equidade, enquanto conservadores atribuem peso comparativamente maior também a lealdade grupal, autoridade e santidade/pureza.",
        "Conservadores utilizam exclusivamente raciocínio lógico formal, enquanto progressistas dependem apenas de normas religiosas."
      ],
      correctIndex: 2,
      explanation: "Partindo do modelo sociointuicionista, Haidt e Graham argumentam que juízos políticos nascem de intuições morais rápidas racionalizadas a posteriori. Pesquisas em diversos países mostram que progressistas apoiam-se fortemente nos fundamentos individualizantes (cuidado/dano e justiça/equidade), enquanto conservadores acionam de forma mais equilibrada também os fundamentos vinculantes (lealdade, autoridade e pureza)."
    },
    {
      id: "soc-teoria-politica-e17",
      difficulty: "medio",
      question: "No estudo interdisciplinar dos movimentos sociais (Charles Tilly; Sidney Tarrow; Maria da Glória Gohn), como se articulam os conceitos de 'repertórios de ação coletiva' e 'estrutura de oportunidades políticas'?",
      options: [
        "Repertórios são traços inatos de agressividade; oportunidades políticas referem-se apenas ao clima meteorológico no dia da marcha.",
        "Repertórios são as formas historicamente aprendidas de protesto (greves, marchas, campanhas digitais); oportunidades políticas são aberturas ou restrições no ambiente institucional que facilitam ou dificultam a mobilização.",
        "Oportunidades políticas determinam mecanicamente o surgimento de protestos sem necessidade de identidade ou organização coletiva.",
        "Repertórios de ação coletiva aplicam-se somente a sindicatos industriais do século XIX, tendo desaparecido na era digital."
      ],
      correctIndex: 1,
      explanation: "Tilly (1978) cunhou 'repertórios de confronto' para nomear o conjunto cultural e historicamente situado de táticas conhecidas por um grupo para reivindicar direitos. Tarrow (1998) articulou isso à estrutura de oportunidades políticas (divisões entre elites, aliados institucionais, nível de repressão), mostrando como contexto macro e agência psicossocial interagem."
    },
    {
      id: "soc-teoria-politica-e18",
      difficulty: "medio",
      question: "Nos estudos contemporâneos de Psicologia Política (Lilliana Mason, 2018; Shanto Iyengar et al., 2019), por que o 'alinhamento social-partidário' (social sorting) intensifica dramaticamente a polarização afetiva mesmo quando as posições concretas sobre políticas públicas não mudaram tanto?",
      options: [
        "Porque os eleitores passaram a ler mais programas de governo e a concordar sobre temas econômicos complexos.",
        "Porque a filiação partidária foi legalmente abolida na maioria das democracias contemporâneas.",
        "Porque o aumento da convivência cotidiana com adversários políticos neutraliza rapidamente o viés endogrupal.",
        "Porque identidades religiosas, raciais, culturais e geográficas passam a se alinhar em torno de uma mesma mega-identidade partidária, transformando disputas políticas em conflitos existenciais entre 'nós' e 'eles'."
      ],
      correctIndex: 3,
      explanation: "Lilliana Mason (2018) demonstrou que, quando identidades sociais antes cruzadas (cross-cutting) convergem e se sobrepõem ao partido político (social sorting), a filiação partidária opera como uma mega-identidade social (no sentido de Tajfel). Assim, qualquer derrota eleitoral é vivida como ameaça identitária global, disparando raiva e intolerância afetiva contra o adversário."
    },
    {
      id: "soc-teoria-politica-e19",
      difficulty: "dificil",
      question: "Um postulado central e contra-intuitivo da Teoria da Dominância Social (Sidanius e Pratto, 1999) é a chamada 'assimetria comportamental' (behavioral asymmetry). O que esse conceito sustenta?",
      options: [
        "Membros de grupos dominantes tendem a exibir maior favoritismo endogrupal e coerência ideológica pró-grupo, enquanto membros de grupos subordinados frequentemente atuam de modo menos coordenado ou até reproduzem mitos que os prejudicam.",
        "Grupos subordinados possuem sistematicamente níveis muito mais altos de orientação para a dominância social do que elites econômicas.",
        "O favoritismo endogrupal ocorre com exatamente a mesma intensidade e eficácia institucional em todos os estratos sociais.",
        "A desigualdade social mantém-se exclusivamente por violência policial direta, sem qualquer participação simbólica dos grupos subalternizados."
      ],
      correctIndex: 0,
      explanation: "Para Sidanius e Pratto (1999), hierarquias baseadas em grupos são sustentadas por um ciclo de assimetria comportamental: além da discriminação institucional, mitos legitimadores consensuais fazem com que grupos hegemônicos trabalhem de forma fortemente alinhada aos próprios interesses, ao passo que parte dos grupos subordinados pode exibir menor viés pró-endogrupo ou até favoritismo exogrupal (deferência ideológica)."
    },
    {
      id: "soc-teoria-politica-e20",
      difficulty: "dificil",
      question: "No debate teórico contemporâneo da Psicologia Política, qual é o eixo central da crítica formulada por teóricos da Identidade Social (Owuamalam, Rubin e Spears, 2019 — Modelo SIMSA) à hipótese de 'justificação do sistema' de John Jost em grupos desfavorecidos?",
      options: [
        "Owuamalam e colegas afirmam que grupos desfavorecidos jamais manifestam qualquer apoio ao sistema econômico vigente.",
        "Jost defende que o apoio ao sistema resulta exclusivamente de coerção física militar sem motivação psicológica.",
        "Enquanto Jost propõe um motivo autônomo de defesa do status quo que contraria o interesse grupal, o modelo SIMSA argumenta que o apoio de desfavorecidos pode derivar de esperança instrumental de ascensão social ou busca indireta de interesses do próprio grupo quando o sistema parece estável.",
        "Ambos os modelos concordam que a identidade social não desempenha nenhum papel na legitimação de desigualdades."
      ],
      correctIndex: 2,
      explanation: "A controvérsia entre Jost (SJT) e Owuamalam, Rubin & Spears (Social Identity Model of System Attitudes — SIMSA, 2019) é um dos debates mais fecundos da área: para a SJT, a justificação do sistema é uma motivação própria (paliativa) capaz de se sobrepor aos interesses pessoais e grupais; para o SIMSA, atitudes pró-sistema de desfavorecidos podem ser explicadas dentro da própria TIS (por exemplo, esperança de mobilidade sob um sistema percebido como estável)."
    },
    {
      id: "soc-teoria-politica-e21",
      difficulty: "dificil",
      question: "Ao analisar a ditadura e a guerra civil salvadorenha, Ignacio Martín-Baró descreveu a 'mentira institucionalizada' e a 'guerra psicológica' como instrumentos políticos centrais. Qual efeito psicossocial profundo ele identificou nessas estratégias?",
      options: [
        "Apenas desinformação eleitoral temporária que se dissipa espontaneamente logo após o fim de uma campanha.",
        "A corrosão do sentido de realidade compartilhada, o silenciamento pelo medo e a desconfiança generalizada que fragmentam a solidariedade coletiva.",
        "O fortalecimento imediato da confiança cívica e da coesão democrática entre todos os setores populares.",
        "A eliminação completa de crenças religiosas e tradições comunitárias no campo e nas cidades."
      ],
      correctIndex: 1,
      explanation: "Martín-Baró (1988/1990) analisou como regimes autoritários utilizam mentira sistemática, negação oficial de massacres e propaganda de medo para destruir o referencial comum de verdade: quando o discurso oficial nega sistematicamente o que a população vive na pele, instalam-se cinismo, paranoia social, silenciamento e bloqueio da ação coletiva."
    },
    {
      id: "soc-teoria-politica-e22",
      difficulty: "dificil",
      question: "Pesquisas recentes em Psicologia Política sobre a adesão a discursos populistas autoritários (Agnieszka Golec de Zavala; Marta Marchlewska; Bram Spruyt) destacam o papel do 'narcisismo coletivo'. Como esse constructo se distingue da identificação nacional segura/construtiva?",
      options: [
        "O narcisismo coletivo expressa apreço sereno pela diversidade interna do país e abertura crítica a reformas democráticas.",
        "A identificação nacional segura produz maior hostilidade contra minorias e imigrantes do que o narcisismo coletivo.",
        "O narcisismo coletivo corresponde simplesmente a possuir elevado nível de autoestima pessoal individual.",
        "O narcisismo coletivo combina crença exagerada na grandeza do endogrupo com hipersensibilidade à falta de reconhecimento externo, predizendo ressentimento, teorias conspiratórias e hostilidade a exogrupos."
      ],
      correctIndex: 3,
      explanation: "Golec de Zavala e colaboradores (2009/2019) mostraram que, controlada a identificação grupal segura (patriotismo construtivo), o narcisismo coletivo — um investimento emocional defensivo numa imagem grandiosa do grupo dependente de validação externa — associa-se fortemente a apoio a líderes populistas iliberais, crença em conspirações e agressividade intergrupal."
    },
    {
      id: "soc-teoria-politica-e23",
      difficulty: "dificil",
      question: "No campo da psicologia da desinformação, Gordon Pennycook e David Rand (2021) contrapõem o modelo da 'desatenção à acurácia / preguiça cognitiva' (inattention-based account) ao modelo de 'raciocínio motivado identitário'. Qual evidência e qual intervenção prática ('accuracy nudges') sustentam sua proposta?",
      options: [
        "Pessoas frequentemente distinguem razoavelmente verdade de falsidade quando param para pensar, mas compartilham fake news por distração nas redes; lembretes sutis que deslocam atenção para a precisão reduzem o compartilhamento de desinformação.",
        "Quanto maior o pensamento analítico de um eleitor, mais notícias falsas ele compartilha intencionalmente para enganar adversários.",
        "Apenas a censura prévia de todas as redes sociais consegue alterar em qualquer grau o comportamento de compartilhamento.",
        "Lembretes sobre precisão aumentam o viés partidário porque obrigam o usuário a defender seu grupo político."
      ],
      correctIndex: 0,
      explanation: "Pennycook e Rand (2019/2021) demonstraram em experimentos de laboratório e de campo que a capacidade de raciocínio analítico (CRT) associa-se a melhor discernimento de verdade independentemente da congruência partidária. Como o design das redes sociais premia engajamento social rápido e não precisão, prompts simples pedindo que o usuário avalie a acurácia de uma manchete ('accuracy nudges') aumentam a qualidade das notícias compartilhadas."
    },
    {
      id: "soc-teoria-politica-e24",
      difficulty: "dificil",
      question: "Na Psicologia Política latino-americana (Maritza Montero; Alessandro Soares da Silva; Marcos Emanoel Pereira), qual é a crítica central às práticas de 'clientelismo político' em relação à construção de cidadania?",
      options: [
        "O clientelismo é considerado uma etapa necessária e virtuosa de transição para a democracia participativa.",
        "O clientelismo afeta somente o orçamento federal, sem gerar repercussões sobre a subjetividade ou os vínculos comunitários.",
        "O clientelismo converte direitos sociais universais em favores pessoais assimétricos, fomentando submissão, fragmentação comunitária e bloqueio da autonomia política.",
        "O clientelismo fortalece a eficácia política coletiva ao ensinar moradores a negociarem diretamente com vereadores."
      ],
      correctIndex: 2,
      explanation: "Na leitura crítica latino-americana (Montero, 2004; Silva, 2012), o clientelismo opera psicopoliticamente trocando direitos de cidadania por dádivas personalizadas. Ao gerar dívida moral, dependência de mediadores e competição entre moradores por migalhas estatais, mina a consciência de direitos e obstrui a organização popular autônoma."
    },
    {
      id: "soc-teoria-politica-e25",
      difficulty: "dificil",
      question: "Durante anos, difundiu-se a ideia de que corrigir notícias falsas (fact-checking) causaria frequentemente um 'efeito tiro pela culatra' (backfire effect), fazendo o eleitor acreditar ainda mais na mentira. O que demonstraram grandes replicações e meta-análises posteriores (Wood e Porter, 2019; Walter et al., 2020; Nyhan, 2021)?",
      options: [
        "O backfire effect ocorre na imensa maioria das correções factuais, tornando o fact-checking contraproducente e perigoso.",
        "O backfire effect é raro e difícil de replicar; correções factuais geralmente melhoram a precisão das crenças (mesmo entre partidários), embora seu efeito decaia com o tempo e nem sempre mude atitudes afetivas pelo candidato.",
        "O fact-checking elimina permanentemente todas as crenças falsas e provoca mudança imediata de voto em mais de 80% dos eleitores.",
        "Apenas correções publicadas sem fontes verificáveis conseguem reduzir a aceitação de desinformação política."
      ],
      correctIndex: 1,
      explanation: "Replicações em larga escala (Wood & Porter, 2019; Porter & Wood, 2021; Nyhan, 2021) revisaram o alarme inicial sobre o backfire effect: embora pessoas resistam a mudar sua avaliação global de políticos queridos, elas em geral atualizam crenças factuais específicas diante de correções claras. O grande desafio atual é o alcance assimétrico, o esquecimento e a 'influência continuada da desinformação'."
    },
    {
      id: "soc-teoria-politica-e26",
      difficulty: "dificil",
      question: "Na pesquisa de Nicole Tausch, Julia Becker e colaboradores (2011) diferenciando preditores psicológicos de 'ação coletiva normativa' (protestos pacíficos) versus 'ação coletiva não normativa' (táticas violentas ou radicais), qual contraste emocional e cognitivo mostrou-se decisivo?",
      options: [
        "Ação não normativa é impulsionada por alta eficácia política institucional e forte confiança nos partidos democráticos.",
        "Ação normativa depende de desprezo desumanizador, enquanto ação violenta nasce exclusivamente de tristeza passiva.",
        "Não existe diferença psicológica entre os dois tipos de ação, pois ambos derivam unicamente do nível de renda familiar.",
        "Enquanto ação normativa associa-se a raiva e alta eficácia grupal percebida, ação não normativa associa-se mais a baixa eficácia percebida (descrença na mudança institucional) e à emoção de desprezo pelo adversário."
      ],
      correctIndex: 3,
      explanation: "Tausch et al. (2011) mostraram em estudos transnacionais que a raiva (que ainda busca corrigir o relacionamento ou pressionar o sistema) combinada à eficácia grupal prediz protestos normativos/pacíficos. Já quando se esgota a crença na eficácia dos canais convencionais e a raiva cede lugar ao desprezo (que envolve desvalorização moral e ruptura relacional), cresce o apoio a ações radicais não normativas."
    }
  ]);

  // =========================================================================
  // 5. PRECONCEITO, ESTEREOTIPOS & DISCRIMINACAO (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("soc-problema-preconceito", [
    {
      id: "soc-problema-preconceito-e01",
      difficulty: "facil",
      question: "Em sua obra clássica 'A Natureza do Preconceito' (1954), Gordon Allport propôs uma escala de cinco graus crescentes de expressão comportamental do preconceito. Qual sequência representa corretamente essa escala?",
      options: [
        "Categorização, empatia, contato, cooperação e integração.",
        "Antilocução (fala hostil), evitação, discriminação, ataque físico e extermínio.",
        "Estereótipo, ignorância pluralista, subtipagem, reatância e reconciliação.",
        "Crença no mundo justo, altruísmo, viés implícito, estigma e reparação."
      ],
      correctIndex: 1,
      explanation: "A Escala de Allport (1954) mostra como formas cotidianas e aparentemente 'leves' de preconceito (antilocução — piadas, xingamentos e discursos hostis — e evitação) podem criar terreno normativo para níveis progressivamente mais graves: discriminação institucional, violência física e extermínio."
    },
    {
      id: "soc-problema-preconceito-e02",
      difficulty: "facil",
      question: "Em 'Estigma: notas sobre a manipulação da identidade deteriorada' (1963), Erving Goffman agrupou os estigmas sociais em três grandes categorias. Quais são elas?",
      options: [
        "Estigmas econômicos, estigmas partidários e estigmas puramente geracionais.",
        "Estigmas primários inatos, estigmas secundários escolares e estigmas profissionais.",
        "Estigmas explícitos conscientes, estigmas implícitos automáticos e estigmas neutros.",
        "Abominações do corpo (deformidades/deficiências físicas), culpas de caráter individual (ex.: transtorno mental, prisão) e estigmas tribais (raça, nação, religião)."
      ],
      correctIndex: 3,
      explanation: "Goffman (1963) tipificou três formas de estigma que reduzem o sujeito a um atributo profundamente depreciativo: marcas corporais, manchas atribuídas ao caráter individual (como dependência química, internação psiquiátrica ou condenação penal) e estigmas tribais transmitidos por linhagem (raça, etnia, religião, nacionalidade)."
    },
    {
      id: "soc-problema-preconceito-e03",
      difficulty: "facil",
      question: "Na formulação original da 'Hipótese do Contato' de Gordon Allport (1954), quais quatro condições situacionais ótimas favorecem que o convívio intergrupal reduza efetivamente o preconceito?",
      options: [
        "Status igualitário na situação, objetivos comuns, cooperação intergrupal e apoio institucional ou das autoridades.",
        "Competição intensa por prêmios escassos, segregação espacial, hierarquia rígida e ausência de supervisão.",
        "Exposição breve e anônima em multidões, proibição de conversas pessoais e foco exclusivo em diferenças históricas.",
        "Assimilação forçada da cultura minoritária, silenciamento de conflitos e premiação individual isolada."
      ],
      correctIndex: 0,
      explanation: "Allport (1954) alertou que o simples contato superficial pode até agravar hostilidades; para reduzir preconceitos de modo robusto, o encontro deve envolver igualdade de status na interação, metas compartilhadas, cooperação interdependente (sem competição) e respaldo de normas, leis ou lideranças."
    },
    {
      id: "soc-problema-preconceito-e04",
      difficulty: "facil",
      question: "Em um experimento clássico de David Hamilton e Robert Gifford (1976), participantes leram frases sobre um grupo maior (A) e um grupo menor (B) com a mesma proporção exata de atos negativos. Ainda assim, julgaram o grupo menor mais negativamente. Esse viés cognitivo na formação de estereótipos denomina-se:",
      options: [
        "Ameaça do estereótipo situacional.",
        "Efeito de subtipagem prototípica.",
        "Correlação ilusória baseada na distintividade conjunta de eventos infrequentes.",
        "Hipótese do contato estendido mediado por amizade."
      ],
      correctIndex: 2,
      explanation: "Hamilton e Gifford (1976) demonstraram que a cognição humana superestima a associação entre dois estímulos estatisticamente raros e salientes (um grupo minoritário e um comportamento negativo pouco frequente), gerando correlação ilusória e estereótipos negativos mesmo na ausência de motivação hostil prévia."
    },
    {
      id: "soc-problema-preconceito-e05",
      difficulty: "facil",
      question: "Na explicação psicodinâmica e motivacional clássica do preconceito (Teoria da Frustração-Agressão de Dollard et al.; Hovland e Sears), a 'teoria do bode expiatório' propõe que em períodos de crise econômica e insegurança social:",
      options: [
        "A população canaliza toda sua indignação exclusivamente para reformas econômicas racionais e cooperativas.",
        "A hostilidade gerada por frustrações estruturais difíceis de enfrentar diretamente é deslocada contra grupos minoritários vulneráveis.",
        "O preconceito desaparece automaticamente porque todos os grupos enfrentam privações semelhantes.",
        "Os estereótipos negativos restringem-se apenas a figuras de autoridade governamental de alto poder."
      ],
      correctIndex: 1,
      explanation: "A teoria do bode expiatório (scapegoating) articula frustração social e deslocamento da agressão: quando a fonte real do sofrimento é abstrata, complexa ou poderosa demais para ser enfrentada (como recessões ou crises estruturais), grupos estigmatizados ou menos poderosos tornam-se alvos fáceis de culpa e hostilidade."
    },
    {
      id: "soc-problema-preconceito-e06",
      difficulty: "facil",
      question: "Uma pessoa que mantém forte estereótipo contra determinado grupo social conhece um colega desse grupo que contradiz claramente a imagem negativa. Em vez de rever seu preconceito, ela conclui: 'Ele é uma exceção, totalmente diferente dos outros'. Na cognição social, esse mecanismo de preservação do estereótipo chama-se:",
      options: [
        "Recategorização superordenada integrativa.",
        "Descategorização individualizada plena.",
        "Empatia perspectiva altruísta.",
        "Subtipagem (subtyping), que isola o contraexemplo para proteger a crença geral."
      ],
      correctIndex: 3,
      explanation: "Estudada por Renee Weber, Jennifer Crocker e Myron Rothbart, a subtipagem cria uma subcategoria mental ('exceções') para acomodar membros atípicos sem alterar o estereótipo global sobre o grupo. Por isso, contraexemplos muito extremos às vezes fracassam em mudar estereótipos quando são isolados como 'casos à parte'."
    },
    {
      id: "soc-problema-preconceito-e07",
      difficulty: "facil",
      question: "Na Teoria do Sexismo Ambivalente formulada por Peter Glick e Susan Fiske (1996), como o chamado 'sexismo benevolente' (elogiar mulheres como puras, frágeis e merecedoras de proteção masculina) atua em relação à desigualdade de gênero?",
      options: [
        "Complementa o sexismo hostil ao recompensar mulheres em papéis tradicionais subordinados e minar sua autonomia e acesso a posições de poder.",
        "Elimina o preconceito de gênero por expressar exclusivamente respeito igualitário pela competência profissional feminina.",
        "Ocorre de forma totalmente independente do sexismo hostil, apresentando correlação negativa com ele em estudos transculturais.",
        "Manifesta-se apenas em sociedades pré-industriais, não sendo detectável em ambientes corporativos contemporâneos."
      ],
      correctIndex: 0,
      explanation: "Glick e Fiske (1996/2001) demonstraram em dezenas de países que sexismo hostil e benevolente se correlacionam positivamente: enquanto o hostil pune mulheres que desafiam papéis tradicionais, o benevolente usa afeto paternalista para confinar mulheres a esferas domésticas e de baixa autoridade, dificultando o reconhecimento do próprio preconceito."
    },
    {
      id: "soc-problema-preconceito-e08",
      difficulty: "facil",
      question: "Originalmente cunhado pelo psiquiatra afro-americano Chester Pierce (1970) e sistematizado por Derald Wing Sue (2007), o conceito de 'microagressões' designa:",
      options: [
        "Apenas crimes graves de agressão física tipificados no código penal contra minorias.",
        "Conflitos triviais entre vizinhos que não guardam qualquer relação com marcadores sociais de diferença.",
        "Ofensas cotidianas breves e sutis — verbais, comportamentais ou ambientais — que comunicam depreciação ou exclusão a grupos marginalizados.",
        "Reações de defesa excessiva adotadas por minorias em situações totalmente isentas de viés social."
      ],
      correctIndex: 2,
      explanation: "Pierce (1970) e Sue et al. (2007) definiram microagressões (microassaltos, microinsultos e microinvalidações) como deslizes e mensagens depreciativas rotineiras — muitas vezes proferidas por pessoas bem-intencionadas — cujo acúmulo crônico gera desgaste emocional, hipervigilância e prejuízos reais à saúde mental."
    },
    {
      id: "soc-problema-preconceito-e09",
      difficulty: "facil",
      question: "No famoso experimento da 'sala com fumaça' conduzido por Bibb Latané e John Darley (1968), participantes sozinhos relataram a fumaça rapidamente (75%), mas quando estavam com dois desconhecidos passivos, apenas 10% reagiram. Qual mecanismo central do modelo de emergência explica essa paralisia inicial?",
      options: [
        "Altruísmo recíproco baseado em avaliação racional de custos financeiros.",
        "Ignorância pluralista: cada pessoa observa a calma aparente dos outros e conclui que a situação não é uma emergência real.",
        "Ameaça do estereótipo induzida pela presença de avaliadores acadêmicos na sala.",
        "Correlação ilusória provocada pela associação entre fumaça e ambientes universitários."
      ],
      correctIndex: 1,
      explanation: "No modelo de cinco etapas de Latané e Darley (notar o evento, interpretá-lo como emergência, assumir responsabilidade, saber como agir e intervir), a ignorância pluralista bloqueia a segunda etapa: diante da ambiguidade, todos disfarçam preocupação para manter compostura e interpretam erroneamente a inércia alheia como prova de que nada grave está acontecendo."
    },
    {
      id: "soc-problema-preconceito-e10",
      difficulty: "medio",
      question: "No Modelo do Conteúdo dos Estereótipos (Stereotype Content Model — Susan Fiske, Amy Cuddy, Peter Glick e Jun Xu, 2002), a percepção de grupos sociais organiza-se em torno de duas dimensões fundamentais. Quais são elas e qual emoção típica associam a grupos vistos como de 'alto calor e baixa competência' (ex.: idosos ou pessoas com deficiência)?",
      options: [
        "Autoridade e pureza, produzindo exclusivamente desprezo e indiferença moral.",
        "Status econômico e escolaridade, gerando apenas admiração incondicional.",
        "Extroversão e neuroticismo, resultando sempre em medo e evitação física.",
        "Calor/afabilidade (warmth) e competência (competence), gerando preconceito paternalista marcado por pena/compaixão desempoderadora."
      ],
      correctIndex: 3,
      explanation: "Fiske et al. (2002) mostraram que muitos estereótipos são mistos e não puramente negativos: alto calor + alta competência evoca admiração (endogrupo); baixo calor + baixa competência evoca nojo/desprezo (população em situação de rua); baixo calor + alta competência evoca inveja; e alto calor + baixa competência evoca paternalismo e pena — mantendo exclusão sob aparência gentil."
    },
    {
      id: "soc-problema-preconceito-e11",
      difficulty: "medio",
      question: "Na análise sociopsicológica de Erving Goffman (1963) sobre o manejo da identidade estigmatizada, qual distinção conceitual separa as estratégias de 'encobrimento' (passing) e 'acobertamento' (covering)?",
      options: [
        "No encobrimento, o indivíduo desacreditável oculta totalmente um estigma não visível para passar por 'normal'; no acobertamento, o indivíduo cujo estigma já é conhecido tenta minimizar sua saliência na interação.",
        "No encobrimento, o indivíduo divulga orgulhosamente seu estigma; no acobertamento, ele nega o próprio nome civil.",
        "O encobrimento aplica-se apenas a deficiências físicas visíveis; o acobertamento refere-se exclusivamente a crimes financeiros.",
        "Ambos os conceitos designam políticas estatais de ocultamento estatístico de discriminação racial."
      ],
      correctIndex: 0,
      explanation: "Goffman (1963) descreveu com finura o trabalho emocional constante das pessoas estigmatizadas: no 'passing' (encobrimento), controla-se informação sobre um atributo oculto (com medo contínuo de descoberta); no 'covering' (acobertamento), mesmo sabendo que o estigma é conhecido ou visível, a pessoa se esforça para atenuar a tensão interacional e não 'incomodar' os normais."
    },
    {
      id: "soc-problema-preconceito-e12",
      difficulty: "medio",
      question: "Criada por Elliot Aronson (1971) durante a dessegregação racial de escolas no Texas, a técnica pedagógica 'Sala de Aula Quebra-Cabeça' (Jigsaw Classroom) reduziu drasticamente a hostilidade interétnica entre estudantes. Qual mecanismo da Psicologia Social explica seu sucesso?",
      options: [
        "Premiar individualmente os alunos que terminavam provas mais rápido, estimulando competição saudável.",
        "Separar estudantes em turmas homogêneas por origem étnica para evitar atritos durante o recreio.",
        "Estruturar interdependência cooperativa mútua na qual cada estudante detém uma parte indispensável do conteúdo para que o grupo alcance a meta comum.",
        "Aplicar palestras expositivas obrigatórias sobre a história do preconceito sem alterar a dinâmica competitiva da sala."
      ],
      correctIndex: 2,
      explanation: "Traduzindo para a escola os achados de Sherif (metas superordenadas) e Allport (igualdade de status e cooperação), a Jigsaw Classroom divide o conteúdo em peças exclusivas distribuídas entre alunos de grupos diversos: cada estudante precisa ensinar sua parte e escutar os colegas para ser bem-sucedido, reduzindo estereótipos e elevando empatia e desempenho."
    },
    {
      id: "soc-problema-preconceito-e13",
      difficulty: "medio",
      question: "Na Psicologia Social, a 'Hipótese do Mundo Justo' (Melvin Lerner, 1980) explica um mecanismo frequente de legitimação do preconceito e da exclusão. Como essa crença motiva a 'culpabilização da vítima' (victim blaming)?",
      options: [
        "Leva as pessoas a protestarem imediatamente contra qualquer injustiça por acreditarem que o mundo deve ser transformado.",
        "A necessidade psicológica de acreditar que o mundo é previsível e cada um recebe o que merece leva observadores a desqualificar vítimas inocentes quando não conseguem ajudá-las.",
        "Resulta exclusivamente de treinamento jurídico formal sobre responsabilidade civil e penal.",
        "Ocorre apenas quando a vítima pertence ao mesmo estrato socioeconômico elevado do observador."
      ],
      correctIndex: 1,
      explanation: "Melvin Lerner (1980) demonstrou em experimentos clássicos que testemunhar sofrimento inocente ameaça a ilusão protetora de controle ('se aconteceu com ela sem culpa, pode acontecer comigo'). Quando o observador não pode ou não quer compensar a vítima, restaura a crença no mundo justo inferindo que ela 'fez por merecer' ou possui falhas de caráter."
    },
    {
      id: "soc-problema-preconceito-e14",
      difficulty: "medio",
      question: "No influente Modelo de Dissociação proposto por Patricia Devine (1989) sobre estereótipos e crenças pessoais, qual conclusão diferenciou pessoas com alto preconceito explícito de pessoas com baixo preconceito explícito?",
      options: [
        "Pessoas com baixo preconceito explícito desconhecem totalmente os estereótipos culturais difundidos na sociedade.",
        "O conhecimento de estereótipos culturais converte-se automaticamente em comportamento discriminatório idêntico em todos os indivíduos.",
        "Apenas pessoas com alto preconceito sofrem ativação automática de associações estereotipadas sob priming subliminar.",
        "Ambos os grupos conhecem e podem ativar automaticamente estereótipos culturais, mas pessoas com baixo preconceito engajam processos cognitivos controlados para inibi-los e substituí-los por respostas igualitárias."
      ],
      correctIndex: 3,
      explanation: "Devine (1989) inaugurou uma guinada cognitiva ao mostrar que estereótipos culturais são aprendidos precocemente e ativados quase automaticamente; contudo, crenças pessoais igualitárias podem inibir respostas preconceituosas quando há consciência, motivação interna e recursos atencionais — sendo a redução do preconceito um hábito contínuo de autorregulação."
    },
    {
      id: "soc-problema-preconceito-e15",
      difficulty: "medio",
      question: "Em contextos educacionais e avaliativos, pesquisas de intervenção baseadas na teoria da ameaça do estereótipo (Claude Steele; Geoffrey Cohen; Gregory Walton) mostraram quais estratégias consistentes para mitigar o prejuízo no desempenho de estudantes pertencentes a grupos estigmatizados?",
      options: [
        "Exercícios breves de autoafirmação de valores, feedback exigente combinado com confiança explícita no potencial ('wise feedback') e enquadramento da inteligência como maleável.",
        "Rebaixar artificialmente os critérios de aprovação escolar e evitar dar qualquer feedback corretivo aos estudantes.",
        "Solicitar obrigatoriamente a declaração de raça e gênero no topo da prova antes de iniciar questões matemáticas complexas.",
        "Reforçar continuamente que o exame mede uma aptidão intelectual inata e imutável para estimular competitividade."
      ],
      correctIndex: 0,
      explanation: "Cohen et al. (2006), Yeager et al. (2014) e Aronson et al. (2002) demonstraram intervenções psicossociais 'sábias' que desarmam a ameaça identitária sem baixar o rigor acadêmico: autoafirmação de valores pessoais, feedback que explicita altos padrões aliados à crença na capacidade do aluno ('wise feedback') e promoção da visão maleável da inteligência."
    },
    {
      id: "soc-problema-preconceito-e16",
      difficulty: "medio",
      question: "Quando bairros, escolas ou grupos permanecem altamente segregados e o contato direto intergrupal é escasso, a Psicologia Social contemporânea desenvolveu formas indiretas de contato. O que propõe especificamente a 'Hipótese do Contato Estendido' (Stephen Wright, Arthur Aron e colaboradores, 1997)?",
      options: [
        "Que apenas morar no mesmo país que o exogrupo elimina automaticamente o preconceito sem vínculos afetivos.",
        "Que assistir a debates agressivos entre representantes rivais reduz a ansiedade intergrupal dos telespectadores.",
        "Que saber que um membro do próprio endogrupo mantém uma amizade próxima com alguém do exogrupo já reduz preconceito e ansiedade intergrupal.",
        "Que o contato direto deve ser permanentemente substituído por interação anônima em fóruns digitais."
      ],
      correctIndex: 2,
      explanation: "Wright et al. (1997) mostraram que o contato vicário/estendido (ter um amigo do endogrupo que é amigo de alguém do exogrupo) reduz preconceito com menos ansiedade inicial do que o contato direto, ao transmitir normas positivas tanto do endogrupo quanto do exogrupo e promover inclusão simbólica do outro no self."
    },
    {
      id: "soc-problema-preconceito-e17",
      difficulty: "medio",
      question: "Nos estudos sobre 'estigma internalizado' ou autoestigma (Patrick Corrigan e Amy Watson, 2002 — especialmente pesquisado em saúde mental e HIV), o que descreve o chamado 'efeito por que tentar?' (why try effect)?",
      options: [
        "A recusa de profissionais de saúde em atender pacientes estigmatizados por excesso de carga horária.",
        "A redução da autoestima e da autoeficácia quando o sujeito internaliza estereótipos públicos sobre seu grupo, levando-o a desistir de metas de trabalho, estudo ou convivência.",
        "O aumento da motivação competitiva que ocorre sempre que um paciente sofre discriminação aberta no emprego.",
        "Um viés psicométrico exclusivo de questionários aplicados por telefone em pesquisas epidemiológicas."
      ],
      correctIndex: 1,
      explanation: "Corrigan, Larson e Rüsch (2009) explicam o estigma internalizado em três passos — consciência do estereótipo público, concordância e aplicação ao próprio self — cujo desfecho comportamental é o 'efeito por que tentar?': convencido de que é incapaz ou indigno, o sujeito renuncia a oportunidades de vida, exigindo intervenções de fortalecimento e combate ao estigma estrutural."
    },
    {
      id: "soc-problema-preconceito-e18",
      difficulty: "medio",
      question: "Complementando o modelo cognitivo de Darley e Latané sobre o efeito espectador, Jane Piliavin e colaboradores (1981 — a partir de experimentos de campo no metrô de Nova York) propuseram o 'Modelo Custo-Recompensa da Excitação'. Segundo esse modelo, quando os custos de ajudar são altos e os custos de NÃO ajudar também são altos (ex.: vítima grave em local perigoso), qual resposta tende a ocorrer?",
      options: [
        "O espectador sempre ignora completamente a cena com tranquilidade emocional.",
        "O espectador intervém diretamente de forma impulsiva ignorando qualquer risco pessoal.",
        "O espectador experimenta aumento imediato da simpatia e assume a liderança sem buscar apoio.",
        "O espectador busca reduzir a excitação aversiva por intervenção indireta (chamar socorro) ou reinterpretação cognitiva (minimizar a gravidade ou culpar a vítima)."
      ],
      correctIndex: 3,
      explanation: "No modelo de Piliavin et al. (1981), presenciar uma emergência desperta excitação fisiológica desconfortável que o observador quer aliviar avaliando custos de ajudar (risco físico, tempo, constrangimento) e custos de não ajudar (culpa, empatia, censura). Quando ambos são elevados, há conflito resolvido via ajuda indireta ou estratégias defensivas de reinterpretação da vítima."
    },
    {
      id: "soc-problema-preconceito-e19",
      difficulty: "dificil",
      question: "Na grande meta-análise de Thomas Pettigrew e Linda Tropp (2008) sobre os mediadores da Hipótese do Contato (COMO o contato intergrupal reduz o preconceito), qual conclusão empírica destacou-se ao comparar mecanismos cognitivos e afetivos?",
      options: [
        "Embora o aumento de conhecimento sobre o exogrupo ajude modestamente, os mediadores afetivos — redução da ansiedade intergrupal e aumento da empatia/tomada de perspectiva — explicam parcela muito maior da redução do preconceito.",
        "Apenas o aumento de conhecimento factual e histórico sobre o exogrupo reduziu o preconceito, enquanto empatia e ansiedade não tiveram efeito significativo.",
        "A ansiedade intergrupal aumentou sistematicamente com o contato prolongado, anulando qualquer ganho afetivo.",
        "O contato intergrupal só apresentou efeito significativo sobre estereótipos de idade, falhando em contextos raciais e de orientação sexual."
      ],
      correctIndex: 0,
      explanation: "Pettigrew e Tropp (2008) testaram os três mediadores clássicos em mais de 500 amostras e descobriram que informar sobre o exogrupo tem efeito real porém menor; os motores mais potentes da redução do preconceito são afetivos: diminuir a ansiedade antecipatória diante do encontro com o diferente e ampliar empatia e capacidade de assumir a perspectiva do outro."
    },
    {
      id: "soc-problema-preconceito-e20",
      difficulty: "dificil",
      question: "Em uma linha crítica influente sobre relações intergrupais (Tamar Saguy, Nicole Tausch, John Dovidio e Felicia Pratto, 2009; John Dixon et al., 2012), identificou-se o 'efeito irônico' (ou sedativo) do contato intergrupal harmonioso. O que esse fenômeno revela?",
      options: [
        "Que o contato intergrupal sempre agrava o ódio aberto da maioria contra minorias.",
        "Que membros de grupos majoritários abandonam todos os seus privilégios materiais após uma única conversa amigável.",
        "Que o contato focado apenas em semelhanças e harmonia pode melhorar atitudes da maioria, mas reduzir nos grupos desfavorecidos a percepção de desigualdade e a motivação para ação coletiva por justiça.",
        "Que apenas o isolamento segregado entre grupos garante a superação definitiva da discriminação institucional."
      ],
      correctIndex: 2,
      explanation: "Saguy et al. (2009) e Dixon et al. (2012) demonstraram que há uma tensão entre o modelo de redução do preconceito (harmonia) e o modelo de ação coletiva (mudança estrutural): quando o contato evita falar de desigualdades de poder, pode gerar falsas expectativas de justiça nos desfavorecidos e efeito 'sedativo' — a menos que o contato inclua reconhecimento explícito das injustiças pela maioria."
    },
    {
      id: "soc-problema-preconceito-e21",
      difficulty: "dificil",
      question: "Jacques-Philippe Leyens e colaboradores (2000/2007) propuseram o conceito de 'infrahumanização' como uma forma sutil e cotidiana de viés intergrupal. Como ela se manifesta experimentalmente?",
      options: [
        "Pela comparação explícita de grupos rivais a animais ou pragas exclusivamente em contextos de genocídio.",
        "Pela tendência de atribuir ao exogrupo menos emoções secundárias/unicamente humanas (como saudade, remorso ou orgulho), reservando-as mais ao endogrupo, mesmo sem conflito aberto.",
        "Pela recusa em reconhecer que membros de outros grupos sentem dor física básica ou medo primário.",
        "Pela atribuição excessiva de racionalidade fria e inteligência superior a todos os grupos minoritários."
      ],
      correctIndex: 1,
      explanation: "Diferentemente da desumanização explícita (extrema e associada a violência massiva), a infrahumanização (Leyens et al., 2000) ocorre de modo sutil e automático no cotidiano: reconhecem-se emoções primárias compartilhadas com animais (raiva, medo, prazer) em todos, mas restringe-se sutilmente ao endogrupo a plenitude das emoções secundárias (sentimentos complexos ligados à essência humana), reduzindo empatia e ajuda ao exogrupo."
    },
    {
      id: "soc-problema-preconceito-e22",
      difficulty: "dificil",
      question: "Nos estudos experimentais de C. Neil Macrae, Galen Bodenhausen, Alan Milne e Jolanda Jetten (1994) sobre supressão intencional de estereótipos, participantes instruídos a descrever um indivíduo sem usar estereótipos apresentaram, em uma tarefa posterior sem essa instrução, um 'efeito rebote'. Qual mecanismo cognitivo (inspirado em Daniel Wegner) explica esse resultado?",
      options: [
        "A instrução de supressão elimina imediatamente os estereótipos da memória de longo prazo, impedindo seu retorno.",
        "O efeito rebote ocorre apenas quando os participantes concordam explicitamente com o preconceito contra o alvo.",
        "A supressão consciente funciona como uma vacina definitiva contra vieses implícitos em entrevistas de emprego.",
        "O processo irônico de monitoramento contínuo para evitar o pensamento estereotipado mantém o estereótipo hiperacessível na memória; quando o controle consciente relaxa ou há sobrecarga cognitiva, ele retorna com mais força."
      ],
      correctIndex: 3,
      explanation: "Baseados na teoria dos processos irônicos do controle mental de Wegner, Macrae et al. (1994) mostraram que tentar apenas 'não pensar no estereótipo' exige um monitor automático que verifica o tempo todo se o estereótipo apareceu — mantendo-o ativado. Estratégias mais eficazes envolvem substituição ativa (tomada de perspectiva, individualização e treino contrastereotípico) em vez de mera supressão."
    },
    {
      id: "soc-problema-preconceito-e23",
      difficulty: "dificil",
      question: "No Modelo de Justificação-Supressão do Preconceito (Justification-Suppression Model — Christian Crandall e Amy Eshleman, 2003), como se explica a passagem de um preconceito 'genuíno' para o preconceito efetivamente expresso em condutas discriminatórias?",
      options: [
        "Normas igualitárias e valores pessoais atuam como forças de supressão que inibem a expressão do preconceito, mas crenças justificadoras (ex.: meritocracia rígida, atribuição de culpa) funcionam como 'liberadores' que autorizam discriminá-lo sem culpa.",
        "Todo preconceito genuíno é sempre expresso integralmente de modo aberto, sem qualquer mediação de normas sociais.",
        "Apenas o preconceito implícito existe nas sociedades contemporâneas, tendo desaparecido completamente qualquer afeto negativo genuíno.",
        "Fatores de supressão eliminam permanentemente o preconceito da mente humana, tornando impossível qualquer retorno discriminatório."
      ],
      correctIndex: 0,
      explanation: "Crandall e Eshleman (2003) integraram décadas de pesquisa sobre preconceito moderno/sutil: o preconceito raramente desaparece apenas porque normas sociais o condenam (supressão); ele permanece buscando 'justificativas socialmente aceitáveis' (como alegar 'falta de esforço' ou 'critério cultural neutro') que liberam sua expressão preservando a autoimagem moral do sujeito."
    },
    {
      id: "soc-problema-preconceito-e24",
      difficulty: "dificil",
      question: "Em relação às revisões metodológicas e meta-análises contemporâneas sobre a ameaça do estereótipo (ex.: Flore e Wicherts, 2015; Pennington et al., 2016; Liu et al., 2021), qual síntese crítica reflete com maior rigor o estado atual das evidências?",
      options: [
        "A ameaça do estereótipo foi comprovada como explicação única e absoluta de 100% das desigualdades educacionais mundiais.",
        "Os estudos confirmaram que a ameaça do estereótipo ocorre somente em provas esportivas, jamais em tarefas cognitivas.",
        "Há evidência robusta do fenômeno em condições laboratoriais específicas, mas meta-análises apontam efeitos menores do que se estimava inicialmente, heterogeneidade contextual e provável viés de publicação — exigindo cautela e articulação com fatores estruturais.",
        "Replicações recentes provaram que a ansiedade avaliativa não exerce nenhum impacto sobre a memória de trabalho."
      ],
      correctIndex: 2,
      explanation: "A psicologia social contemporânea valoriza rigor metaciêntifico: Flore e Wicherts (2015) e replicações pré-registradas mostraram que, embora o mecanismo cognitivo de sobrecarga da memória de trabalho sob ameaça identitária seja real em certas condições, a literatura inicial inflou os tamanhos de efeito por viés de publicação. Na prática, intervenções psicossociais devem somar-se — e nunca substituir — reformas estruturais de equidade."
    },
    {
      id: "soc-problema-preconceito-e25",
      difficulty: "dificil",
      question: "Expandindo sociologicamente a formulação interacionista de Erving Goffman, Bruce Link e Jo Phelan (2001) propuseram um influente modelo conceitual do estigma. Qual componente decisivo eles acrescentaram para explicar por que nem toda rotulagem negativa gera estigmatização social efetiva?",
      options: [
        "A exigência de que o estigma seja sempre invisível aos olhos de terceiros.",
        "A dependência de poder social, econômico e político: o estigma só se efetiva plenamente quando há poder para rotular, estereotipar, separar 'nós/eles' e produzir perda de status e discriminação.",
        "A necessidade de que o grupo estigmatizado tenha origem biológica comprovada em laboratório.",
        "A exclusão de qualquer dimensão institucional, restringindo o estigma a interações face a face entre dois estranhos."
      ],
      correctIndex: 1,
      explanation: "Link e Phelan (2001) demonstraram que o estigma converge em cinco elementos — rotulagem, vinculação a estereótipos negativos, separação ('nós vs. eles'), perda de status/discriminação e assimetria de poder. Pacientes podem criar apelidos pejorativos sobre médicos, mas sem poder institucional isso não produz estigmatização estrutural como ocorre no sentido inverso."
    },
    {
      id: "soc-problema-preconceito-e26",
      difficulty: "dificil",
      question: "Pesquisas experimentais de Adam Galinsky e Gordon Moskowitz (2000) e revisões posteriores sobre 'tomada de perspectiva' (perspective taking) no combate ao preconceito revelaram qual mecanismo principal e qual limite situacional importante dessa intervenção?",
      options: [
        "Reduz estereótipos porque obriga o sujeito a suprimir todos os pensamentos sobre o exogrupo sob pena de punição.",
        "Elimina completamente o viés implícito mesmo em contextos de competição intensa por recursos escassos.",
        "Funciona exclusivamente em crianças pré-escolares, perdendo qualquer efeito em jovens e adultos.",
        "Reduz acessibilidade de estereótipos ao aumentar a sobreposição cognitiva entre o self e o outro, mas pode falhar ou gerar defensividade em pessoas muito identificadas com um endogrupo sob ameaça moral."
      ],
      correctIndex: 3,
      explanation: "Galinsky e Moskowitz (2000) demonstraram que imaginar o cotidiano a partir do ponto de vista de um membro do exogrupo reduz estereotipagem sem o efeito rebote da supressão, criando sobreposição self-outro. Contudo, estudos subsequentes (Vorauer et al.; Tarrant et al.) mostraram limites: sob forte competição ou ameaça à imagem moral do endogrupo, a tomada de perspectiva pode despertar reações defensivas."
    }
  ]);

  // =========================================================================
  // 6. PSICOLOGIA COMUNITARIA & SUAS CRAS/CREAS (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("soc-problema-comunitaria", [
    {
      id: "soc-problema-comunitaria-e01",
      difficulty: "facil",
      question: "No marco jurídico-político brasileiro que fundamenta o trabalho psicossocial no SUAS, qual é o estatuto constitucional da Assistência Social definido pela Constituição de 1988 e regulamentado pela LOAS (Lei nº 8.742/1993)?",
      options: [
        "Ação caritativa opcional dependente da arrecadação de doações privadas em cada município.",
        "Benefício previdenciário exclusivo para trabalhadores formais que contribuíram regularmente ao INSS.",
        "Política pública de Seguridade Social, direito do cidadão e dever do Estado, prestada de forma não contributiva a quem dela necessitar.",
        "Serviço complementar de psicoterapia ambulatorial subordinado administrativamente à rede hospitalar privada."
      ],
      correctIndex: 2,
      explanation: "Os arts. 203 e 204 da Constituição Federal de 1988 e a LOAS (Lei nº 8.742/1993, atualizada pela Lei nº 12.435/2011) instituíram a Assistência Social no tripé da Seguridade Social (ao lado da Saúde e da Previdência) como política pública estatal, gratuita e não contributiva, rompendo historicamente com o paradigma da caridade."
    },
    {
      id: "soc-problema-comunitaria-e02",
      difficulty: "facil",
      question: "Na Proteção Social Básica do SUAS, qual é o principal serviço ofertado em grupos organizados por faixas etárias (crianças, adolescentes, jovens, adultos e idosos) de forma complementar ao PAIF, voltado à prevenção de riscos e ao estímulo à convivência comunitária?",
      options: [
        "Serviço de Convivência e Fortalecimento de Vínculos (SCFV).",
        "Serviço de Proteção e Atendimento Especializado a Famílias e Indivíduos (PAEFI).",
        "Serviço de Acolhimento Institucional em Abrigo de Alta Complexidade.",
        "Serviço de Medida Socioeducativa de Internação em Unidade Fechada."
      ],
      correctIndex: 0,
      explanation: "Previsto na Tipificação Nacional de Serviços Socioassistenciais (Resolução CNAS nº 109/2009), o SCFV integra a Proteção Social Básica e atua de modo preventivo e proativo por meio de percursos coletivos culturais, esportivos e reflexivos que fortalecem vínculos familiares e comunitários, sempre referenciado ao CRAS e articulado ao PAIF."
    },
    {
      id: "soc-problema-comunitaria-e03",
      difficulty: "facil",
      question: "Um dos eixos estruturantes da Política Nacional de Assistência Social (PNAS/SUAS) é a 'matricialidade sociofamiliar'. O que esse princípio estabelece corretamente?",
      options: [
        "Que apenas famílias compostas por pai, mãe e filhos biológicos podem acessar os serviços do CRAS.",
        "Que o Estado deve punir judicialmente todas as famílias pobres que não garantam sozinhas a renda mínima.",
        "Que o atendimento psicossocial no SUAS deve restringir-se a sessões de terapia familiar sistêmica tradicional.",
        "Que a família, em sua pluralidade de arranjos contemporâneos, ocupa papel central na proteção social e precisa ser protegida e apoiada pelo Estado."
      ],
      correctIndex: 3,
      explanation: "Na PNAS (2004), a matricialidade sociofamiliar reconhece a família como núcleo afetivo e de referência — independentemente de consanguinidade ou formato nuclear tradicional — afirmando que, para proteger seus membros, a própria família precisa ter garantido o acesso a políticas públicas e condições dignas de reprodução social."
    },
    {
      id: "soc-problema-comunitaria-e04",
      difficulty: "facil",
      question: "Na sistematização teórica de Maritza Montero sobre a Psicologia Social Comunitária latino-americana, como o conceito de 'comunidade' deve ser compreendido?",
      options: [
        "Como um mero perímetro geográfico delimitado pelo CEP, independentemente das interações entre moradores.",
        "Como um grupo social dinâmico, histórico e cultural que constrói identidade, laços e sentido de pertencimento em torno de necessidades e projetos compartilhados.",
        "Como uma massa homogênea e sem conflitos internos que aguarda soluções prontas trazidas por especialistas.",
        "Como o conjunto exclusivo de associações formais registradas em cartório com diretoria remunerada."
      ],
      correctIndex: 1,
      explanation: "Em 'Introducción a la Psicología Comunitaria' (2004), Maritza Montero enfatiza que comunidade não equivale apenas a território físico nem implica harmonia idealizada: trata-se de um processo social dinâmico em constante transformação, tecido por inter-relações, história comum, conflitos, memória e sentido de comunidade."
    },
    {
      id: "soc-problema-comunitaria-e05",
      difficulty: "facil",
      question: "Na arquitetura de gestão do SUAS, qual é a atribuição central da 'Vigilância Socioassistencial' junto aos CRAS, CREAS e à gestão municipal?",
      options: [
        "Realizar policiamento ostensivo e fiscalização punitiva nas residências de beneficiários de programas sociais.",
        "Aplicar testes psicodiagnósticos obrigatórios em toda a população de baixa renda do município.",
        "Produzir, sistematizar e analisar dados territorializados sobre vulnerabilidades, riscos, violações de direitos e oferta de serviços para subsidiar o planejamento.",
        "Substituir os Conselhos Municipais de Assistência Social na aprovação exclusiva do orçamento público."
      ],
      correctIndex: 2,
      explanation: "A Vigilância Socioassistencial (NOB/SUAS 2012; LOAS) é uma das funções da Assistência Social ao lado da proteção social e da defesa de direitos. Ela gera indicadores e mapas socioterritoriais (como incidência de trabalho infantil, violência, demanda reprimida) para orientar a busca ativa e a implantação qualificada de serviços."
    },
    {
      id: "soc-problema-comunitaria-e06",
      difficulty: "facil",
      question: "Previsto na Constituição de 1988 e na LOAS, o Benefício de Prestação Continuada (BPC) constitui um importante direito frequentemente orientado pelas equipes do SUAS. Quem tem direito ao BPC?",
      options: [
        "Pessoas idosas com 65 anos ou mais e pessoas com deficiência de qualquer idade que comprovem baixa renda familiar per capita, independentemente de contribuição previdenciária.",
        "Exclusivamente trabalhadores rurais aposentados que comprovarem ao menos trinta anos de contribuição ao INSS.",
        "Qualquer estudante universitário matriculado em instituição pública com rendimento acadêmico superior à média.",
        "Apenas famílias com filhos matriculados em escolas técnicas federais situadas em capitais brasileiras."
      ],
      correctIndex: 0,
      explanation: "O BPC garante um salário mínimo mensal a idosos (65+ anos) e pessoas com deficiência com impedimentos de longo prazo cuja renda familiar atenda aos critérios legais, sendo benefício assistencial (não previdenciário, sem 13º salário nem pensão por morte). Equipes do CRAS/CREAS apoiam sua divulgação, inscrição no CadÚnico e superação de barreiras de acesso."
    },
    {
      id: "soc-problema-comunitaria-e07",
      difficulty: "facil",
      question: "A Norma Operacional Básica de Recursos Humanos do SUAS (NOB-RH/SUAS) estabeleceu o conceito de 'equipes de referência' para CRAS e CREAS. Qual é o objetivo estratégico dessa diretriz?",
      options: [
        "Terceirizar integralmente o trabalho psicossocial para voluntários eventuais sem vínculo institucional.",
        "Concentrar todas as funções técnicas em um único profissional generalista sem formação de nível superior.",
        "Limitar a contratação de psicólogos apenas aos hospitais psiquiátricos, excluindo-os da assistência social.",
        "Assegurar equipes interdisciplinares concursadas e estáveis (incluindo psicólogos e assistentes sociais) capazes de construir vínculo territorial continuado."
      ],
      correctIndex: 3,
      explanation: "A NOB-RH/SUAS (2006) e a Resolução CNAS nº 17/2011 consolidaram a Psicologia como profissão de nível superior nas equipes de referência do SUAS. A estabilidade dos vínculos trabalhistas (concurso público) e a educação permanente são condições ético-técnicas essenciais para a continuidade do trabalho social e a proteção contra ingerências clientelistas."
    },
    {
      id: "soc-problema-comunitaria-e08",
      difficulty: "facil",
      question: "Na Proteção Social Especial de Média Complexidade do SUAS, qual serviço tem como finalidade realizar busca ativa nos logradouros públicos para identificar e construir vínculos protetivos com pessoas em situação de rua, crianças em trabalho infantil ou vítimas de exploração sexual?",
      options: [
        "Serviço de Convivência e Fortalecimento de Vínculos (SCFV).",
        "Serviço Especializado em Abordagem Social (SEAS).",
        "Serviço de Proteção Social Básica no Domicílio.",
        "Serviço de Acolhimento em Família Acolhedora."
      ],
      correctIndex: 1,
      explanation: "O Serviço Especializado em Abordagem Social (SEAS — Res. CNAS nº 109/2009) atua de forma continuada e programada nos espaços públicos (praças, rodoviárias, semáforos, terrenos), ofertado via CREAS ou Centro POP. Seu trabalho pauta-se na construção gradual de confiança, respeito à autonomia e inserção na rede protetiva — jamais em recolhimento compulsório."
    },
    {
      id: "soc-problema-comunitaria-e09",
      difficulty: "facil",
      question: "Na Psicologia Comunitária brasileira (Maria de Fátima Quintal de Freitas; Cezar Wagner de Lima Góis; Bader Sawaia), qual é o sentido central da 'participação popular' nos processos de intervenção territorial?",
      options: [
        "Convocar moradores apenas para assinar listas de presença que legitimam projetos já decididos pelos gestores.",
        "Transferir toda a responsabilidade financeira das obras públicas para mutirões gratuitos dos moradores pobres.",
        "Promover o protagonismo coletivo dos moradores na definição de problemas, tomada de decisões e controle social das políticas públicas.",
        "Substituir qualquer conhecimento técnico-científico por decisões espontâneas sem planejamento ou avaliação."
      ],
      correctIndex: 2,
      explanation: "Na Psicologia Comunitária latino-americana (Montero, 2004; Freitas, 2015), a participação autêntica não é mera adesão passiva ou mão de obra barata para o Estado, mas processo político, educativo e afetivo no qual os sujeitos compartilham poder decisório, fortalecem sua consciência crítica e disputam democraticamente os rumos de seu território."
    },
    {
      id: "soc-problema-comunitaria-e10",
      difficulty: "medio",
      question: "No trabalho social continuado com famílias no CRAS (PAIF) e no CREAS (PAEFI), a equipe elabora o Plano de Acompanhamento Familiar (PAF). Qual diretriz técnica e ética deve nortear a construção desse instrumento?",
      options: [
        "Construção participativa e pactuada com a família, definindo objetivos realistas, compromissos da rede pública e revisão periódica sem caráter fiscalizador.",
        "Elaboração sigilosa pela equipe técnica sem ciência da família, contendo metas comportamentais obrigatórias sob pena de corte de benefícios.",
        "Aplicação padronizada de um protocolo psicoterapêutico idêntico para todas as famílias residentes no mesmo bairro.",
        "Envio automático do PAF ao juiz da comarca como prova pericial de negligência parental no primeiro atendimento."
      ],
      correctIndex: 0,
      explanation: "Conforme as Orientações Técnicas do PAIF e do PAEFI (MDS) e as Referências Técnicas do CREPOP/CFP (2021), o PAF é um pacto horizontal e flexível construído COM a família — não SOBRE ela. Ele explicita as potencialidades do núcleo familiar, as metas compartilhadas e, sobretudo, as responsabilidades do próprio Estado e da rede intersetorial na garantia de direitos."
    },
    {
      id: "soc-problema-comunitaria-e11",
      difficulty: "medio",
      question: "Na Tipificação Nacional de Serviços Socioassistenciais (Resolução CNAS nº 109/2009), qual serviço da Proteção Social Básica destina-se especificamente à prevenção de agravos, isolamento e institucionalização de pessoas com deficiência e pessoas idosas com limitações de mobilidade que não conseguem deslocar-se ao CRAS?",
      options: [
        "Serviço de Acolhimento Institucional em Residência Inclusiva de Alta Complexidade.",
        "Serviço Especializado para Pessoas em Situação de Rua no Centro POP.",
        "Serviço de Proteção Especial para Pessoas com Deficiência em Centro-Dia.",
        "Serviço de Proteção Social Básica no Domicílio para Pessoas com Deficiência e Idosas."
      ],
      correctIndex: 3,
      explanation: "Referenciado ao CRAS, o Serviço de Proteção Social Básica no Domicílio atua quando ainda não há violação de direitos instalada (ou de modo preventivo), levando ações de fortalecimento de vínculos, autonomia e apoio aos cuidadores familiares diretamente ao lar de idosos e pessoas com deficiência com dificuldade de acesso físico aos equipamentos."
    },
    {
      id: "soc-problema-comunitaria-e12",
      difficulty: "medio",
      question: "Na obra metodológica de Maritza Montero ('Hacer para transformar', 2006), os processos de 'problematização' e 'desnaturalização' são ferramentas cotidianas do psicólogo comunitário. Em que consiste a 'desnaturalização' nesse contexto?",
      options: [
        "Substituir práticas culturais tradicionais da comunidade por hábitos urbanos padronizados.",
        "Questionar criticamente situações de pobreza, violência ou submissão que eram aceitas pelo grupo como fatos naturais e imutáveis, revelando sua origem histórica e social.",
        "Retirar os moradores de áreas rurais para reassentá-los em conjuntos habitacionais verticais.",
        "Diagnosticar sintomas psicossomáticos individuais usando escalas neuropsicológicas padronizadas."
      ],
      correctIndex: 1,
      explanation: "Para Montero (2006), a naturalização é o mecanismo psicossocial pelo qual injustiças históricas passam a ser vistas como 'normais' ('sempre foi assim'). Por meio do diálogo problematizador, o psicólogo comunitário facilita a desnaturalização, abrindo espaço para a consciência crítica e para a ação coletiva transformadora."
    },
    {
      id: "soc-problema-comunitaria-e13",
      difficulty: "medio",
      question: "Em um município brasileiro de Pequeno Porte I (menos de 20 mil habitantes) que não possui unidade própria de CREAS implantada, surge um caso grave de abuso sexual intrafamiliar contra uma criança. Como o SUAS e as Referências Técnicas do CREPOP/CFP orientam a resposta institucional?",
      options: [
        "A equipe do CRAS deve realizar perícias criminais e assumir permanentemente todas as funções do CREAS sem suporte externo.",
        "O município deve encerrar o atendimento socioassistencial, limitando o caso exclusivamente ao inquérito policial.",
        "O atendimento especializado deve ser garantido via regionalização (CREAS Regional) ou equipe de referência específica da PSE vinculada ao órgão gestor municipal, articulada ao CRAS sem descaracterizar a Proteção Básica.",
        "A criança deve ser encaminhada imediatamente para acolhimento institucional definitivo em outro estado antes de qualquer avaliação."
      ],
      correctIndex: 2,
      explanation: "A PNAS e as Orientações Técnicas do CREAS reconhecem que municípios de pequeno porte podem não justificar um CREAS exclusivo; por isso preveem o cofinanciamento de CREAS Regionais ou equipes técnicas municipais de referência da PSE. O CRAS realiza acolhida inicial e articulação protetiva, mas não deve ter sua natureza preventiva absorvida por demandas periciais ou de PSE."
    },
    {
      id: "soc-problema-comunitaria-e14",
      difficulty: "medio",
      question: "Na gestão democrática do SUAS, qual é a composição e o papel dos Conselhos de Assistência Social (Municipal — CMAS, Estadual — CEAS e Nacional — CNAS) no exercício do controle social?",
      options: [
        "São instâncias colegiadas, permanentes e deliberativas, com composição paritária entre poder público e sociedade civil (usuários, trabalhadores e entidades), responsáveis por aprovar planos, fiscalizar recursos e defender direitos.",
        "São comissões consultivas provisórias compostas exclusivamente por secretários municipais nomeados pelo prefeito.",
        "São órgãos policiais encarregados de investigar fraudes individuais no Cadastro Único e aplicar multas.",
        "São associações privadas de caridade que definem livremente quais grupos religiosos receberão verbas públicas."
      ],
      correctIndex: 0,
      explanation: "Previstos no art. 204 da Constituição Federal e na LOAS, os Conselhos de Assistência Social (junto às Conferências) materializam o controle social democrático no SUAS. A paridade entre governo e sociedade civil — com estímulo ativo à participação dos próprios usuários — é também um espaço legítimo de atuação ético-política de psicólogas e psicólogos."
    },
    {
      id: "soc-problema-comunitaria-e15",
      difficulty: "medio",
      question: "No âmbito do CREAS, o Serviço de Proteção Social a Adolescentes em Cumprimento de Medida Socioeducativa em Meio Aberto acompanha jovens em Liberdade Assistida (LA) e Prestação de Serviços à Comunidade (PSC). Segundo o ECA, o SINASE (Lei nº 12.594/2012) e o CREPOP/CFP, qual deve ser a postura da psicóloga nessa atuação?",
      options: [
        "Atuar como fiscal punitiva do Judiciário, priorizando relatórios de delação para provocar a internação do adolescente.",
        "Realizar exclusivamente avaliação psicológica pericial de periculosidade para prever reincidência criminal futura.",
        "Encaminhar todos os adolescentes para internação compulsória em comunidades terapêuticas religiosas.",
        "Acompanhar a construção do Plano Individual de Atendimento (PIA) com foco protetivo, educativo e de inserção em rede (escola, cultura, saúde, família), promovendo responsabilização sem estigmatização."
      ],
      correctIndex: 3,
      explanation: "O SINASE e as Referências Técnicas do CREPOP/CFP para medidas socioeducativas em meio aberto enfatizam que LA e PSC têm natureza pedagógica e protetiva (proteção integral). O psicólogo constrói com o adolescente e a família o PIA, articula acesso a direitos frequentemente violados antes mesmo do ato infracional e recusa práticas policialescas ou estigmatizantes."
    },
    {
      id: "soc-problema-comunitaria-e16",
      difficulty: "medio",
      question: "Na análise crítica das políticas públicas brasileiras (Aldaíza Sposati; Berenice Rojas Couto; Referências Técnicas do CREPOP/CFP), o processo de 'desassistencialização' da Assistência Social significa:",
      options: [
        "Extinguir os benefícios de transferência de renda para forçar a inserção imediata no mercado informal.",
        "Romper com a cultura histórica do favor, da filantropia moralizante e do primeiro-damismo, consolidando serviços públicos contínuos baseados na cidadania e na justiça social.",
        "Substituir integralmente a política de assistência social por atendimento clínico individual em consultórios particulares.",
        "Restringir o acesso ao CRAS apenas às famílias que comprovem mérito moral e frequência religiosa regular."
      ],
      correctIndex: 1,
      explanation: "Superar o assistencialismo ('desassistencializar' as práticas) não significa negar provisões materiais urgentes — que são direitos de sobrevivência —, mas transformar a lógica da relação: sair da dádiva subalternizante, descontínua e clientelista (favor) para o reconhecimento de sujeitos de direitos com acesso universal, transparente e emancipatório."
    },
    {
      id: "soc-problema-comunitaria-e17",
      difficulty: "medio",
      question: "Durante um grupo reflexivo do PAIF no CRAS, várias mães beneficiárias do Programa Bolsa Família demonstram receio de falar sobre sobrecarga emocional e dificuldades escolares dos filhos, temendo que a equipe 'corte o benefício ou chame o juiz'. À luz das Referências Técnicas do CREPOP/CFP (2021), qual conduta psicológica é mais adequada?",
      options: [
        "Anotar secretamente os relatos de dificuldade escolar para enviar denúncia imediata por negligência ao Ministério Público.",
        "Encerrar o grupo reflexivo e substituir os encontros por palestras individuais sobre punições legais pelo descumprimento de condicionalidades.",
        "Clarificar o caráter protetivo, sigiloso e não fiscalizador do PAIF, acolher a sobrecarga sem culpabilização e trabalhar as condicionalidades como porta de acesso à rede de direitos.",
        "Garantir verbalmente que as crianças não precisam mais frequentar a escola para evitar qualquer estresse materno."
      ],
      correctIndex: 2,
      explanation: "O CREPOP/CFP (2021) alerta que o medo da perda de benefícios ou da destituição familiar afasta usuários do CRAS quando o serviço é percebido como vigilante. O acompanhamento das condicionalidades de saúde e educação no SUAS tem sentido protetivo — identificar barreiras estruturais que impedem a família de acessar escola ou UBS — e jamais punitivo."
    },
    {
      id: "soc-problema-comunitaria-e18",
      difficulty: "medio",
      question: "No debate teórico da Psicologia Comunitária (Julian Rappaport; Maritza Montero), por que Maritza Montero propõe privilegiar o conceito de 'fortalecimento' (ou potencialização) em lugar de usos acríticos do termo 'empoderamento' (empowerment)?",
      options: [
        "Porque 'empoderar' pode sugerir erroneamente que o poder é entregue de fora por um especialista a pessoas passivas, enquanto 'fortalecimento' destaca o desenvolvimento coletivo de capacidades, controle e agência pela própria comunidade.",
        "Porque o conceito de fortalecimento restringe-se exclusivamente ao aumento da autoestima individual sem dimensão política.",
        "Porque Montero rejeita qualquer forma de organização política ou reivindicação de poder por comunidades populares.",
        "Porque o termo 'empoderamento' só pode ser utilizado em projetos financiados por bancos privados internacionais."
      ],
      correctIndex: 0,
      explanation: "Em 'Teoría y práctica de la Psicología Comunitaria' (2003), Montero analisa o risco de apropriação neoliberal ou paternalista do termo 'empowerment' (como se um agente externo 'concedesse poder'). O 'fortalecimento' enfatiza o processo dialógico pelo qual membros de uma comunidade desenvolvem conjuntamente capacidades, consciência crítica e recursos para transformar seu entorno."
    },
    {
      id: "soc-problema-comunitaria-e19",
      difficulty: "dificil",
      question: "A revisão das Referências Técnicas do CREPOP/CFP para atuação de psicólogas(os) no CRAS/SUAS (2021), em diálogo com a produção feminista e crítica brasileira (Mioto; Carloto), problematiza o risco do 'familismo' na operacionalização da matricialidade sociofamiliar. O que essa crítica evidencia?",
      options: [
        "A ausência total de programas de transferência de renda na história da seguridade social brasileira.",
        "A proibição legal de que homens adultos participem das atividades coletivas ofertadas nos CRAS.",
        "O excesso de oferta pública de creches em tempo integral, que enfraqueceria os vínculos afetivos familiares.",
        "A tendência estatal de sobrecarregar a família — sobretudo as mulheres pobres e negras — como principal responsável pela proteção social diante da retração de serviços públicos universais, frequentemente culpabilizando-as pela pobreza."
      ],
      correctIndex: 3,
      explanation: "A crítica ao familismo (Mioto, 2010; CREPOP/CFP, 2021) mostra uma armadilha cotidiana no SUAS: sob o discurso da centralidade da família, o Estado pode transferir obrigações públicas (cuidado infantil, idosos, renda) para o trabalho não remunerado das mulheres periféricas, responsabilizando moralmente as mães por vulnerabilidades estruturais."
    },
    {
      id: "soc-problema-comunitaria-e20",
      difficulty: "dificil",
      question: "Na prática da Psicologia Comunitária latino-americana (Maritza Montero, 2003/2004), é frequente que uma liderança comunitária histórica passe a centralizar decisões, falar sozinha em nome de todos e barrar novos participantes (fenômeno do 'caudilhismo' ou liderança autocrática comunitária). Qual intervenção do psicólogo comunitário é eticamente mais consistente?",
      options: [
        "Confrontar publicamente e destituir a liderança de forma unilateral, assumindo o psicólogo a presidência da associação.",
        "Reconhecer a contribuição histórica da liderança enquanto facilita espaços participativos que distribuam tarefas, estimulem lideranças rotativas/altruístas e fortaleçam a tomada de decisão coletiva.",
        "Abandonar imediatamente o território porque a existência de conflitos internos invalida o trabalho comunitário.",
        "Alinhar-se exclusivamente à liderança centralizadora para acelerar o cumprimento burocrático das metas do projeto."
      ],
      correctIndex: 1,
      explanation: "Montero (2003) analisa a complexidade das lideranças comunitárias: lideranças carismáticas podem inicialmente mobilizar o bairro, mas se cristalizam em centralismo autoritário quando o grupo depende de um único porta-voz. O psicólogo comunitário atua como catalisador democrático, valorizando saberes existentes sem romper vínculos abruptamente, promovendo corresponsabilidade e rotatividade."
    },
    {
      id: "soc-problema-comunitaria-e21",
      difficulty: "dificil",
      question: "Durante uma atividade em grupo do SCFV referenciada ao CRAS, um menino de 10 anos relata em conversa reservada à psicóloga que sofre agressões físicas severas e recorrentes em casa. Qual encaminhamento articula com precisão o ECA (Lei nº 8.069/1990), o fluxo do SUAS e o Código de Ética Profissional do Psicólogo?",
      options: [
        "Manter sigilo absoluto e não acionar nenhum órgão protetivo para preservar o vínculo terapêutico com a criança.",
        "Chamar imediatamente os pais na sala de grupo diante dos colegas para confrontá-los e exigir retratação pública.",
        "Realizar acolhimento protetivo sem revitimização, comunicar formalmente o Conselho Tutelar (Art. 13 do ECA) restringindo informações ao estritamente necessário, e articular referência ao CREAS (PAEFI) e à rede de saúde.",
        "Aplicar entrevista forense detalhada gravada em vídeo no próprio CRAS para produzir prova criminal para a delegacia."
      ],
      correctIndex: 2,
      explanation: "Diante de suspeita ou confirmação de maus-tratos contra criança/adolescente, o Art. 13 do ECA torna obrigatória a comunicação ao Conselho Tutelar (o que se harmoniza com o Art. 10 do Código de Ética visando menor prejuízo e proteção integral). No SUAS, a violação de direitos demanda articulação com o CREAS (PAEFI) — evitando tanto a omissão quanto a inquirição policialesca/revitimizadora (Lei nº 13.431/2017)."
    },
    {
      id: "soc-problema-comunitaria-e22",
      difficulty: "dificil",
      question: "Na Pesquisa-Ação Participativa (Orlando Fals Borda; Maritza Montero), o princípio metodológico e ético da 'devolução sistemática' opõe-se diretamente ao 'extrativismo acadêmico'. O que exige essa prática?",
      options: [
        "Retornar continuamente aos moradores, em linguagem acessível e dialógica, os dados e análises produzidos coletivamente para validação crítica, apropriação política e redirecionamento das ações.",
        "Publicar artigos exclusivamente em periódicos internacionais em inglês antes de informar à comunidade o término da pesquisa.",
        "Devolver integralmente ao órgão financiador toda a verba não utilizada ao final de um ano de projeto.",
        "Entregar questionários individuais preenchidos de volta aos participantes sem realizar nenhuma discussão grupal."
      ],
      correctIndex: 0,
      explanation: "Fals Borda e Montero definem a devolução sistemática como compromisso epistemológico e ético da Pesquisa-Ação Participativa: o conhecimento produzido no território pertence prioritariamente à própria comunidade e deve retornar em formatos compreensíveis (rodas, cartilhas, mapas, teatro), servindo de instrumento vivo de fortalecimento e decisão coletiva."
    },
    {
      id: "soc-problema-comunitaria-e23",
      difficulty: "dificil",
      question: "Uma psicóloga atua em um Serviço de Acolhimento Institucional para Crianças e Adolescentes (Proteção Social Especial de Alta Complexidade) e participa da elaboração do PIA e da reavaliação semestral em audiência concentrada. Segundo o ECA (Arts. 19, 23 e 101) e as Orientações Técnicas do SUAS/CREPOP, qual diretriz é inegociável?",
      options: [
        "Manter o acolhimento institucional até os 18 anos sempre que a família de origem permanecer em situação de baixa renda.",
        "Proibir visitas da família extensa durante o primeiro ano para acelerar a adaptação da criança à rotina do abrigo.",
        "Priorizar a adoção imediata sem esgotar a busca pela família extensa nem articular apoio do CRAS/CREAS à família de origem.",
        "Assegurar a excepcionalidade e a provisoriedade do acolhimento, investir na reintegração familiar (de origem ou extensa) articulada à rede e jamais justificar perda de guarda por carência material."
      ],
      correctIndex: 3,
      explanation: "O Art. 23 do ECA proíbe expressamente a perda ou suspensão do poder familiar apenas por falta ou carência de recursos materiais, determinando a inclusão da família em políticas públicas. A atuação psicológica na Alta Complexidade (CREPOP/CFP) zela pela provisoriedade da medida, preservação de vínculos afetivos (inclusive entre irmãos), escuta qualificada da criança e trabalho em rede para reintegração segura."
    },
    {
      id: "soc-problema-comunitaria-e24",
      difficulty: "dificil",
      question: "Na análise histórica e epistemológica de Maria de Fátima Quintal de Freitas (1998/2015) sobre a Psicologia Social Comunitária no Brasil, qual tensão recorrente ameaça descaracterizar a prática psicossocial nos territórios e políticas públicas?",
      options: [
        "O excesso de investimento público em moradia popular e saneamento básico nas periferias urbanas.",
        "A transposição acrítica do modelo clínico individualizante e adaptativo para a comunidade ('clínica na favela'), reduzindo problemas estruturais a desajustes intrapsíquicos.",
        "A impossibilidade teórica de utilizar grupos operativos ou rodas de conversa em equipamentos estatais.",
        "A recusa histórica da Psicologia Comunitária brasileira em dialogar com a educação popular de Paulo Freire."
      ],
      correctIndex: 1,
      explanation: "Maria de Fátima Quintal de Freitas demonstrou que, desde os anos 1970-1980 até a entrada maciça no SUAS, persiste a tensão entre levar o consultório tradicional para a periferia (psicologizando a pobreza sob roupagem comunitária) e construir uma práxis psicossocial crítica que articule subjetividade, condições materiais, coletividade e transformação social."
    },
    {
      id: "soc-problema-comunitaria-e25",
      difficulty: "dificil",
      question: "Previstos no Art. 22 da LOAS e regulamentados pelo CNAS, os 'Benefícios Eventuais' (como auxílio-natalidade, auxílio-funeral e benefícios por vulnerabilidade temporária ou calamidade pública) são frequentemente acionados no CRAS e no CREAS. Como a equipe psicossocial atua para que sua oferta não retroceda ao assistencialismo?",
      options: [
        "Recusando conceder cestas básicas ou auxílios emergenciais sob o argumento de que a psicologia trabalha apenas com fala.",
        "Exigindo que o usuário assine termo de gratidão política ao gestor municipal antes de retirar o benefício.",
        "Garantindo concessão baseada em critérios públicos objetivos de direito (sem juízo moral de mérito) e integrando a provisão emergencial ao acompanhamento socioassistencial e à rede intersetorial.",
        "Substituindo o acompanhamento familiar continuado exclusivamente pela entrega isolada de donativos sem escuta nem registro."
      ],
      correctIndex: 2,
      explanation: "A superação do assistencialismo no SUAS não implica negar o direito à segurança de sobrevivência em situações agudas (fome, calamidade, luto), mas assegurar que os Benefícios Eventuais sejam regulamentados em lei municipal, ofertados com dignidade, transparência e sem estigmatização, funcionando como porta de entrada para a proteção integral continuada."
    },
    {
      id: "soc-problema-comunitaria-e26",
      difficulty: "dificil",
      question: "Ao aplicar o conceito de 'território usado' de Milton Santos à gestão territorial do CRAS e à Psicologia Comunitária (Montero; Sawaia; CREPOP), por que o diagnóstico socioterritorial participativo supera o mero levantamento estatístico censitário?",
      options: [
        "Porque integra aos indicadores objetivos a vivência cotidiana dos moradores, suas redes de solidariedade, memórias, potências culturais, conflitos invisíveis e barreiras simbólicas de acesso.",
        "Porque dispensa totalmente dados epidemiológicos, censitários e registros da Vigilância Socioassistencial.",
        "Porque restringe o diagnóstico apenas às percepções subjetivas dos gestores da secretaria municipal.",
        "Porque trata o bairro como um espaço físico neutro e estático cujas fronteiras independem das relações de poder."
      ],
      correctIndex: 0,
      explanation: "Para Milton Santos, o território usado é o chão mais a identidade, tecido por relações de poder, trabalho, afeto e resistência. No trabalho comunitário e no CRAS, cruzar dados quantitativos da Vigilância Socioassistencial com mapeamento participativo dos moradores revela tanto vulnerabilidades ocultas quanto potências locais indispensáveis para planejar ações realmente situadas."
    }
  ]);

  // =========================================================================
  // 7. RELACOES RACIAIS, GENERO & INTERSECCIONALIDADE (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("soc-problema-genero-raca", [
    {
      id: "soc-problema-genero-raca-e01",
      difficulty: "facil",
      question: "Em 'Racismo Estrutural' (2019), Silvio Almeida distingue conceitualmente preconceito racial, discriminação racial e racismo. Qual elemento fundamental define o racismo para além do preconceito interpessoal?",
      options: [
        "Apenas o uso consciente de ofensas verbais diretas em conflitos entre dois vizinhos.",
        "Um traço biológico evolutivo universal inevitável em qualquer sociedade humana.",
        "O exercício sistemático de poder político, econômico e institucional que produz privilégios para uns e desvantagens históricas para outros conforme a raça.",
        "Um equívoco passageiro de informação facilmente resolvido por palestras de etiqueta corporativa."
      ],
      correctIndex: 2,
      explanation: "Silvio Almeida (2019) demonstra que preconceito é o juízo baseado em estereótipos e discriminação é o tratamento diferenciado; já o racismo é uma forma sistemática de discriminação fundada na raça que pressupõe relações de poder, estruturando a economia, o direito, a política e a subjetividade."
    },
    {
      id: "soc-problema-genero-raca-e02",
      difficulty: "facil",
      question: "Cunhado pela escritora Alice Walker e amplamente analisado no contexto brasileiro por autoras negras como Alessandra Devulsky, o que designa o conceito de 'colorismo' (ou pigmentocracia)?",
      options: [
        "A gradação discriminatória segundo a qual quanto mais escura a tonalidade da pele e mais marcados os traços fenotípicos negros, maior tende a ser a exclusão e a violência racial sofrida.",
        "Uma teoria estética sobre harmonização de cores utilizada em projetos arquitetônicos escolares.",
        "A comprovação sociológica de que pessoas pardas não sofrem nenhum tipo de racismo no Brasil.",
        "O movimento político que defende substituir o critério de autodeclaração racial por exames genéticos obrigatórios."
      ],
      correctIndex: 0,
      explanation: "O colorismo (Devulsky, 2021) revela como o racismo de marca no Brasil opera em um gradiente fenotípico que hierarquiza pessoas negras segundo a proximidade ou distância do padrão branco, modulando acesso a oportunidades, afetividade e exposição à letalidade policial — sem, contudo, apagar a pertença racial comum da população negra (pretos e pardos)."
    },
    {
      id: "soc-problema-genero-raca-e03",
      difficulty: "facil",
      question: "Nos estudos críticos sobre relações raciais desenvolvidos por Maria Aparecida Bento (Cida Bento, 'O Pacto da Branquitude', 2022), como se caracteriza a 'branquitude' enquanto construção psicossocial?",
      options: [
        "Uma característica estritamente dermatológica neutra sem implicações históricas ou econômicas.",
        "Um movimento cultural recente surgido apenas nas redes sociais digitais do século XXI.",
        "Uma patologia clínica individual diagnosticável exclusivamente em grupos extremistas declarados.",
        "Um lugar estrutural de privilégio simbólico e material frequentemente naturalizado como norma universal neutra e invisível para quem o ocupa."
      ],
      correctIndex: 3,
      explanation: "Cida Bento (2002/2022) e os estudos críticos da branquitude evidenciam que o debate racial não diz respeito apenas a pessoas negras ou indígenas: a branquitude funciona como identidade racial que se coloca como 'humano universal' não marcado, protegendo vantagens herdadas por meio de silêncios e acordos tácitos institucionais."
    },
    {
      id: "soc-problema-genero-raca-e04",
      difficulty: "facil",
      question: "Na Psicologia contemporânea e nos estudos de gênero (em consonância com a Resolução CFP nº 01/2018), qual alternativa distingue corretamente 'cisgeneridade' de 'transgeneridade'?",
      options: [
        "Cisgeneridade refere-se à atração por pessoas do mesmo sexo; transgeneridade refere-se à atração por ambos os sexos.",
        "Pessoas cisgênero identificam-se com o gênero que lhes foi designado ao nascimento; pessoas transgênero (travestis, mulheres trans, homens trans, não binárias) não se identificam total ou parcialmente com essa designação.",
        "Cisgeneridade é uma condição médica rara; transgeneridade é um transtorno de personalidade especificado na CID-11.",
        "Ambos os conceitos descrevem apenas escolhas transitórias de vestuário sem relação com a identidade subjetiva."
      ],
      correctIndex: 1,
      explanation: "Nomear a cisgeneridade rompe a naturalização que tratava identidades cis como 'normais' e identidades trans como 'desvios'. Identidade de gênero diz respeito à vivência interna e individual do gênero de cada pessoa — independente de sua orientação afetivo-sexual ou da realização de intervenções corporais."
    },
    {
      id: "soc-problema-genero-raca-e05",
      difficulty: "facil",
      question: "Em sua obra seminal 'Tornar-se Negro' (1983), após analisar o sofrimento imposto pelo Ideal de Ego branco, qual movimento psíquico e político Neusa Santos Souza afirma constituir o 'tornar-se negro'?",
      options: [
        "Aceitar resignadamente os estereótipos coloniais atribuídos à população negra como destino imutável.",
        "Afastar-se de qualquer memória familiar africana para buscar assimilação plena aos padrões europeus.",
        "Construir ativamente uma identidade negra consciente, resgatando a própria história e elaborando um discurso próprio contra a desumanização.",
        "Restringir a compreensão da negritude apenas à herança biológica hereditária sem dimensão subjetiva."
      ],
      correctIndex: 2,
      explanation: "Para Neusa Santos Souza (1983), 'ser negro não é uma condição dada, a priori, mas um vir a ser': tornar-se negro significa superar a alienação do Ideal de Ego branco, elaborar o sofrimento imposto pelo racismo e afirmar um novo projeto identificatório autônomo e histórico."
    },
    {
      id: "soc-problema-genero-raca-e06",
      difficulty: "facil",
      question: "Acerca do uso de técnicas e instrumentos psicológicos no enfrentamento ao racismo, o que veda expressamente o Art. 4º da Resolução CFP nº 18/2002?",
      options: [
        "Utilizar instrumentos ou técnicas psicológicas para criar, manter ou reforçar preconceitos, estigmas, estereótipos ou discriminação racial.",
        "Realizar pesquisas acadêmicas sobre os impactos subjetivos do racismo institucional no Brasil.",
        "Acolher demandas clínicas relacionadas ao sofrimento racial em consultórios particulares ou no SUS.",
        "Registrar o quesito raça/cor em levantamentos epidemiológicos destinados a políticas públicas de saúde."
      ],
      correctIndex: 0,
      explanation: "A Resolução CFP nº 18/2002 estabelece normas éticas claras: além de exigir que psicólogas(os) atuem conforme os princípios éticos para eliminar o racismo e não sejam coniventes com discriminações (Arts. 1º a 3º), o Art. 4º proíbe expressamente empregar saberes ou testes psicológicos para legitimar hierarquias ou estereótipos raciais."
    },
    {
      id: "soc-problema-genero-raca-e07",
      difficulty: "facil",
      question: "Em relação às chamadas terapias de 'conversão', 'reversão' ou 'reorientação' de identidade de gênero voltadas a pessoas transexuais e travestis, o que estabelece a Resolução CFP nº 01/2018?",
      options: [
        "Autoriza essas práticas livremente sempre que houver autorização assinada pelos responsáveis legais.",
        "Recomenda sua aplicação exclusiva em adolescentes menores de dezoito anos antes de qualquer escuta afirmativa.",
        "Deixa a decisão a critério pessoal do profissional desde que realizada fora do Sistema Único de Saúde.",
        "Proíbe expressamente qualquer ação voltada à patologização ou a terapias de conversão/reversão das identidades trans e travestis."
      ],
      correctIndex: 3,
      explanation: "A Resolução CFP nº 01/2018 reafirma que transexualidades e travestilidades não constituem patologias nem desvios (em sintonia com a CID-11/OMS) e veda de forma categórica a psicólogas e psicólogos colaborar com propostas de conversão, reversão, readequação ou reorientação compulsória de identidade de gênero."
    },
    {
      id: "soc-problema-genero-raca-e08",
      difficulty: "facil",
      question: "Qual marco histórico da saúde mental internacional consolidou a despatologização das homossexualidades e das transgeneridades nos sistemas classificatórios da Organização Mundial da Saúde (OMS)?",
      options: [
        "A inclusão definitiva da homossexualidade como transtorno de personalidade na CID-10 em 1990.",
        "A retirada da homossexualidade da lista de doenças da OMS em 17 de maio de 1990 e o deslocamento da incongruência de gênero para fora dos transtornos mentais na CID-11.",
        "A manutenção do diagnóstico de 'transexualismo' no capítulo de transtornos psicóticos na CID-11.",
        "A transferência do cuidado integral de pessoas LGBTQIA+ exclusivamente para instituições religiosas privadas."
      ],
      correctIndex: 1,
      explanation: "Em 17 de maio de 1990 (hoje Dia Internacional contra a LGBTfobia), a Assembleia Mundial da Saúde aprovou a CID-10 removendo a homossexualidade dos transtornos mentais. Em 2018/2022, a CID-11 avançou ao retirar o antigo 'transexualismo' dos transtornos mentais, reposicionando a 'incongruência de gênero' no capítulo de condições relativas à saúde sexual para assegurar acesso à saúde sem patologização psiquiátrica."
    },
    {
      id: "soc-problema-genero-raca-e09",
      difficulty: "facil",
      question: "Ao cunhar o termo 'interseccionalidade' em 1989 a partir da análise do processo trabalhista 'DeGraffenreid vs. General Motors' (no qual mulheres negras tiveram sua denúncia rejeitada porque a empresa contratava mulheres brancas e homens negros), qual metáfora espacial Kimberlé Crenshaw utilizou?",
      options: [
        "Uma escada vertical na qual cada opressão ocorre em um andar isolado sem jamais se encontrar.",
        "Uma balança mecânica em que o aumento do sexismo anula automaticamente os efeitos do racismo.",
        "Um cruzamento de avenidas no qual diferentes eixos de subordinação (como raça, gênero e classe) se sobrepõem e produzem vulnerabilidades específicas.",
        "Um círculo fechado que impede qualquer diálogo político entre diferentes movimentos sociais."
      ],
      correctIndex: 2,
      explanation: "Crenshaw (1989/2002) usou a imagem do entrecruzamento de avenidas para demonstrar que análises baseadas em um único eixo (só gênero ou só raça) tornam invisíveis as discriminações singulares vividas por mulheres negras — que podem ser atingidas simultaneamente pelo trânsito das duas vias no ponto de intersecção."
    },
    {
      id: "soc-problema-genero-raca-e10",
      difficulty: "medio",
      question: "Articulando a formulação original de Kwame Ture (Stokely Carmichael) e Charles Hamilton (1967) à obra de Silvio Almeida (2019), como opera concretamente o 'racismo institucional' em hospitais, escolas, empresas e delegacias?",
      options: [
        "Por meio de regras, rotinas, critérios supostamente neutros e distribuição desigual de recursos que produzem desvantagens sistemáticas a grupos racializados, mesmo sem intenção racista declarada de cada funcionário.",
        "Exclusivamente quando o estatuto escrito de uma organização proíbe formalmente a entrada de pessoas negras ou indígenas.",
        "Somente quando um diretor confessa em público nutrir ódio pessoal contra determinado grupo étnico.",
        "Apenas em instituições privadas sem fins lucrativos, não podendo ocorrer em órgãos do Estado democrático."
      ],
      correctIndex: 0,
      explanation: "No racismo institucional (Carmichael & Hamilton, 1967; Almeida, 2019), as instituições reproduzem a hegemonia de um grupo racial por meio de padrões cotidianos de funcionamento (como menor tempo de consulta médica, menor analgesia obstétrica para mulheres negras ou seletividade penal), operando de forma impessoal e contínua mesmo quando seus agentes se declaram não racistas."
    },
    {
      id: "soc-problema-genero-raca-e11",
      difficulty: "medio",
      question: "Em sua pesquisa de referência 'Entre o encardido, o branco e o branquíssimo: branquitude, hierarquia e poder na cidade de São Paulo' (2012), o que demonstrou a psicóloga social Lia Vainer Schucman sobre a identidade racial de pessoas brancas no Brasil?",
      options: [
        "Que pessoas brancas brasileiras não possuem identidade racial nem usufruem de vantagens simbólicas no mercado de trabalho.",
        "Que a branquitude no Brasil é homogênea e idêntica em status independentemente de classe social ou origem europeia.",
        "Que apenas pessoas brancas de alta renda mantêm representações racistas sobre a população negra.",
        "Que a branquitude constitui um construto relacional com hierarquias internas, mas no qual mesmo sujeitos brancos pobres reconhecem e mobilizam privilégios raciais simbólicos e materiais frente a pessoas negras."
      ],
      correctIndex: 3,
      explanation: "Lia Vainer Schucman (2012/2014) demonstrou empiricamente na Psicologia Social brasileira que a branquitude não é monolítica ('encardido, branco e branquíssimo'), mas funciona como lugar de poder relacional que confere vantagens concretas (em abordagens policiais, crédito, emprego e estética) inclusive quando interseccionada com a classe trabalhadora."
    },
    {
      id: "soc-problema-genero-raca-e12",
      difficulty: "medio",
      question: "Em 'Pele Negra, Máscaras Brancas' (1952), referência fundante para a Psicologia das Relações Raciais e para Neusa Santos Souza, o psiquiatra martinicano Frantz Fanon propôs o conceito de 'sociogenia' ao lado da filogenia e da ontogenia freudianas. O que Fanon buscou evidenciar com essa categoria?",
      options: [
        "Que o sofrimento psíquico da população negra decorre de um complexo de inferioridade inato e hereditário.",
        "Que a alienação e o sofrimento subjetivo do sujeito colonizado são produzidos historicamente pela estrutura colonial-racista, exigindo transformação simultaneamente psíquica e social.",
        "Que a psicanálise é plenamente suficiente para curar o racismo sem alterar as estruturas econômicas coloniais.",
        "Que os processos psicológicos independem totalmente da linguagem e do olhar racializante do outro."
      ],
      correctIndex: 1,
      explanation: "Fanon (1952) formulou a 'sociogenia' para mostrar que a subjetividade racializada não nasce apenas da biologia (filogenia) nem do romance familiar isolado (ontogenia), mas das estruturas econômicas, simbólicas e coloniais que criam a 'epidermização' da inferioridade — exigindo uma desalienação clínica e política."
    },
    {
      id: "soc-problema-genero-raca-e13",
      difficulty: "medio",
      question: "No célebre ensaio 'Gênero: uma categoria útil de análise histórica' (1986), amplamente adotado na Psicologia Social e nas Ciências Humanas, como Joan Scott define conceitualmente 'gênero'?",
      options: [
        "Como sinônimo estrito de anatomia reprodutiva feminina aplicada exclusivamente a estudos sobre maternidade.",
        "Como um papel social fixo determinado pelos hormônios sexuais durante a adolescência.",
        "Como elemento constitutivo das relações sociais baseado nas diferenças percebidas entre os sexos e como forma primária de dar significado às relações de poder.",
        "Como uma preferência individual de consumo sem relação com instituições políticas, trabalho ou subjetividade."
      ],
      correctIndex: 2,
      explanation: "Joan Scott (1986) rompeu tanto com o determinismo biológico quanto com estudos descritivos isolados sobre 'mulheres', propondo gênero como categoria relacional articulada em símbolos culturais, conceitos normativos, instituições sociais e identidade subjetiva — funcionando como um eixo estruturante das relações de poder."
    },
    {
      id: "soc-problema-genero-raca-e14",
      difficulty: "medio",
      question: "Além de vetar terapias de reversão da orientação sexual, quais obrigações éticas específicas estabelecem os Arts. 3º e 4º da Resolução CFP nº 01/1999 quanto à prática clínica e aos pronunciamentos públicos de psicólogas e psicólogos?",
      options: [
        "Não colaborar com serviços que proponham tratamento e cura das homossexualidades, não adotar ações coercitivas e não se pronunciar publicamente de modo a reforçar preconceitos sociais existentes.",
        "Abster-se de atender pessoas homossexuais em consultório privado, encaminhando-as obrigatoriamente ao SUS.",
        "Exigir laudo psiquiátrico prévio antes de iniciar qualquer acompanhamento psicoterapêutico de adultos gays ou lésbicas.",
        "Manter neutralidade absoluta em debates públicos mesmo quando colegas divulgam promessas de 'cura gay' na mídia."
      ],
      correctIndex: 0,
      explanation: "A Resolução CFP nº 01/1999 (validada pelo STF na ADPF/Rcl 31.818) é incisiva: veda ações patologizantes ou coercitivas de 'cura' (Art. 3º) e proíbe que profissionais se pronunciem em meios de comunicação ou espaços públicos de modo a reforçar estigmas e preconceitos sobre homossexualidades (Art. 4º)."
    },
    {
      id: "soc-problema-genero-raca-e15",
      difficulty: "medio",
      question: "No ensaio clássico 'Racismo e Sexismo na Cultura Brasileira' (1984), como Lélia Gonzalez desconstrói a 'neurose cultural brasileira' expressa na dupla figuração da mulher negra como 'mulata' (no carnaval) e 'doméstica' (no cotidiano)?",
      options: [
        "Defende que essas duas imagens comprovam a harmonia afetiva e a ausência de discriminação racial no Brasil.",
        "Argumenta que o machismo brasileiro afeta igualmente mulheres brancas e negras, dispensando a análise racial.",
        "Propõe que a figura da 'mãe preta' representou apenas submissão passiva sem nenhuma influência linguística ou cultural no país.",
        "Demonstra que ambas as figuras derivam da figura colonial da mucama — alternando hipersexualização espetacularizada e servidão invisibilizada — enquanto resgata o protagonismo cultural da 'mãe preta' na formação do 'pretuguês'."
      ],
      correctIndex: 3,
      explanation: "Articulando psicanálise, sociologia e feminismo negro, Lélia Gonzalez (1984) desmascarou o mito da democracia racial mostrando como o racismo-sexismo confina a mulher negra entre a objetificação festiva ('mulata') e a subalternidade laboral ('doméstica'). Simultaneamente, subverteu a leitura passiva da 'mãe preta', evidenciando sua função materna simbólica na africanização da cultura e da língua brasileira ('pretuguês')."
    },
    {
      id: "soc-problema-genero-raca-e16",
      difficulty: "medio",
      question: "Formulado pelo jurista e pesquisador Adilson Moreira (2019) e amplamente discutido na Psicologia Social das relações raciais, qual mecanismo define o 'racismo recreativo'?",
      options: [
        "A prática de esportes coletivos em clubes segregados exclusivamente no século XIX.",
        "O uso do humor, de apelidos e de 'piadas' racistas para expressar hostilidade e manter hierarquias raciais sob o disfarce de descontração benigna, desqualificando a dor da vítima como 'falta de senso de humor'.",
        "Um programa educacional lúdico voltado à valorização da cultura afro-brasileira em escolas públicas.",
        "A expressão aberta de violência física em estádios sem qualquer tentativa de justificativa humorística."
      ],
      correctIndex: 1,
      explanation: "Adilson Moreira (2019) mostra que, no Brasil da suposta cordialidade, o humor racista opera como política cultural de manutenção de privilégios: permite humilhar sujeitos negros em público enquanto protege a autoimagem 'não racista' do agressor e inverte a culpa, rotulando quem denuncia a violência como 'vitimista' ou 'exagerado'."
    },
    {
      id: "soc-problema-genero-raca-e17",
      difficulty: "medio",
      question: "À luz da Resolução CFP nº 08/2022 e das diretrizes contemporâneas de direitos humanos sobre pessoas intersexo (pessoas nascidas com variações congênitas nas características sexuais cromossômicas, gonadais ou anatômicas), qual posicionamento ético orienta a atuação psicológica?",
      options: [
        "Pressionar famílias para realizarem cirurgias precoces de 'normalização' estética em bebês intersexo para evitar constrangimentos sociais.",
        "Classificar a intersexualidade como transtorno psiquiátrico grave que demanda sigilo total frente à própria criança.",
        "Combater a patologização, defender a autonomia corporal contra intervenções irreversíveis não consentidas sem urgência médica e oferecer escuta acolhedora às pessoas intersexo e suas famílias.",
        "Orientar a escola a manter registros separados e impedir a participação de estudantes intersexo em atividades esportivas."
      ],
      correctIndex: 2,
      explanation: "A Resolução CFP nº 08/2022 ampliou a proteção ética não apenas às orientações não monossexuais (bissexualidades, pansexualidades), mas também às pessoas intersexo e assexuais, alinhando a Psicologia à defesa da integridade corporal, do consentimento informado e da superação do binarismo biomédico patologizante."
    },
    {
      id: "soc-problema-genero-raca-e18",
      difficulty: "medio",
      question: "Na sociologia e psicologia do trabalho de gênero (Danièle Kergoat; Helena Hirata) articuladas à interseccionalidade racial no Brasil, a 'divisão sexual do trabalho' opera segundo quais dois princípios organizadores que impactam a saúde mental feminina?",
      options: [
        "Princípio da separação (trabalhos de homens vs. trabalhos de mulheres) e princípio da hierarquização (maior valor social e salarial ao trabalho masculino), agravados pela concentração de mulheres negras no trabalho doméstico e de cuidados precarizado.",
        "Princípio da igualdade salarial plena e princípio da rotatividade compulsória no trabalho doméstico não remunerado.",
        "Princípio da vocação biológica inata e princípio da escolha individual livre de constrangimentos históricos.",
        "Princípio da neutralidade tecnológica e princípio da irrelevância da raça na distribuição das jornadas de cuidado."
      ],
      correctIndex: 0,
      explanation: "Kergoat e Hirata mostram que a divisão sexual do trabalho separa tarefas 'masculinas' (esfera produtiva valorizada) e 'femininas' (esfera reprodutiva/cuidados frequentemente invisibilizada) e as hierarquiza. No Brasil, essa divisão é indissociável da herança escravocrata: recai desproporcionalmente sobre mulheres negras em duplas e triplas jornadas de desgaste psíquico."
    },
    {
      id: "soc-problema-genero-raca-e19",
      difficulty: "dificil",
      question: "Em sua tese 'Dispositivo de Racialidade: a construção do outro como não ser como fundamento do ser' (2005/2023), a filósofa brasileira Sueli Carneiro dialoga com Michel Foucault e Charles Mills para analisar o racismo brasileiro. Como ela articula 'biopoder' e 'epistemicídio' nesse dispositivo?",
      options: [
        "Afirma que o racismo restringe-se ao campo literário, sem efeitos sobre expectativa de vida ou acesso à universidade.",
        "Propõe que apenas a desigualdade de classe econômica explica a exclusão universitária no Brasil.",
        "Sustenta que o conceito de biopoder de Foucault aplica-se exclusivamente à Europa medieval e não ao Brasil contemporâneo.",
        "Demonstra que o dispositivo de racialidade articula o controle sobre quem vive ou morre (biopoder/letalidade e precarização vital) ao epistemicídio — desqualificação, silenciamento e destruição dos saberes e da condição de sujeito de conhecimento das populações negras e indígenas."
      ],
      correctIndex: 3,
      explanation: "Sueli Carneiro (2005/2023) formula uma contribuição epistemológica de alto rigor: o dispositivo de racialidade produz o 'Outro' negro como 'não ser' que funda por contraste o 'ser' branco universal. Ele atua simultaneamente sobre os corpos (biopoder, violência, adoecimento desigual) e sobre a razão (epistemicídio, exclusão educacional e apagamento intelectual)."
    },
    {
      id: "soc-problema-genero-raca-e20",
      difficulty: "dificil",
      question: "Nas Referências Técnicas do CREPOP/CFP para atuação em Relações Raciais (2017) e na clínica racializada brasileira (Isildinha Baptista Nogueira; Maria Lúcia da Silva — Instituto AMMA Psique e Negritude), qual crítica incisiva é dirigida à postura profissional chamada 'cegueira racial' (colorblindness — 'eu trato todos iguais, não vejo cor')?",
      options: [
        "É elogiada como o padrão-ouro ético que garante neutralidade científica absoluta no consultório.",
        "Ao recusar enxergar a raça, o profissional invisibiliza o racismo vivido pelo usuário, invalida seu sofrimento concreto, nega sua história identitária e perpetua o pacto de silêncio da branquitude.",
        "É considerada inadequada apenas em serviços do SUAS, mas altamente recomendada na psicoterapia individual privada.",
        "Prejudica exclusivamente usuários brancos ao enfatizar demais suas origens familiares europeias."
      ],
      correctIndex: 1,
      explanation: "A clínica das relações raciais (Nogueira, 1998/2021; Silva, 2017; CREPOP/CFP, 2017) e pesquisas em psicologia social (Apfelbaum et al.) demonstram que a ideologia 'colorblind' funciona como defesa que silencia o racismo: 'não ver a cor' numa sociedade estruturalmente racista equivale a não ver a violência sofrida pelo sujeito racializado, bloqueando o vínculo e a elaboração psíquica."
    },
    {
      id: "soc-problema-genero-raca-e21",
      difficulty: "dificil",
      question: "Em 'Problemas de Gênero' (1990), Judith Butler formulou a teoria da 'performatividade de gênero', frequentemente distorcida por leituras superficiais. Qual formulação expressa com rigor teórico a concepção butleriana?",
      options: [
        "O gênero é uma escolha voluntária instantânea, semelhante a trocar de roupa no guarda-roupa a cada manhã sem constrangimentos sociais.",
        "O gênero decorre diretamente de uma essência biológica pré-discursiva que a cultura apenas expressa externamente.",
        "O gênero não é uma substância prévia, mas o efeito produzido pela reiteração estilizada e compulsória de normas corporais e discursivas ao longo do tempo (matriz heterossexual), cuja repetição também abre margem para subversões.",
        "A performatividade significa que o sofrimento causado pela transfobia é meramente imaginário e linguístico."
      ],
      correctIndex: 2,
      explanation: "Inspirada em Austin, Derrida e Foucault, Butler (1990/1993) diferencia 'performance' (ato teatral voluntário de um sujeito prévio) de 'performatividade': não existe um sujeito generificado anterior aos atos reiterados; é a repetição regulada e sancionada das normas de gênero que cria a ilusão de uma essência natural, tornando o desvio inteligível — e politicamente transformável."
    },
    {
      id: "soc-problema-genero-raca-e22",
      difficulty: "dificil",
      question: "Pesquisas brasileiras sobre desenvolvimento infantil e socialização racial na Psicologia Social (Eliane Cavalleiro, 2000; Dalila Xavier de França e Marcus Eugênio Oliveira Lima, 2011) investigaram o efeito do 'silêncio sobre o racismo' nas escolas e famílias. O que esses estudos comprovam?",
      options: [
        "Crianças percebem categorias e hierarquias raciais desde os primeiros anos de vida; o silêncio adulto não impede a aprendizagem do racismo, mas naturaliza a discriminação e deixa crianças negras sem suporte protetivo e afirmativo.",
        "Crianças menores de dez anos são cognitivamente incapazes de notar diferenças de cor de pele ou reproduzir estigmas raciais.",
        "Falar sobre história africana e identidade negra na educação infantil cria preconceito onde antes não existia.",
        "O racismo escolar desaparece espontaneamente sem mediação pedagógica assim que as crianças chegam ao ensino fundamental II."
      ],
      correctIndex: 0,
      explanation: "Eliane Cavalleiro ('Do silêncio do lar ao silêncio escolar', 2000) e estudos experimentais de França & Lima demonstraram que já por volta dos 4 a 6 anos crianças brasileiras internalizam hierarquias raciais e favoritismo pró-branco. Quando escola e família silenciam diante de apelidos e exclusões racistas, legitimam a dor da criança negra e violam a Lei nº 10.639/2003."
    },
    {
      id: "soc-problema-genero-raca-e23",
      difficulty: "dificil",
      question: "Na pesquisa em psicologia da saúde mental e interseccionalidade (Lisa Bowleg, 2012; Ilan Meyer; Kimberlé Crenshaw), por que uma abordagem meramente 'aditiva' (somar estresse de ser mulher + estresse de ser negra + estresse de ser lésbica como variáveis independentes) é metodologicamente insuficiente?",
      options: [
        "Porque modelos estatísticos nunca permitem analisar mais de uma variável sociodemográfica por pesquisa.",
        "Porque a orientação sexual anula completamente os efeitos psicológicos da classe social e da racialização.",
        "Porque pessoas pertencentes a múltiplos grupos minoritários sempre desenvolvem imunidade automática ao estresse de minoria.",
        "Porque os sistemas de opressão são mutuamente constitutivos e produzem experiências qualitativamente singulares (incluindo exclusões intracomunitárias e estigmas específicos) que não se reduzem à soma aritmética de eixos isolados."
      ],
      correctIndex: 3,
      explanation: "Bowleg (2008/2012) demonstrou o dilema 'Preta + Lésbica + Mulher ≠ Preta Lésbica Mulher': opressões se entrelaçam modificando umas às outras (por exemplo, uma mulher negra lésbica pode sofrer racismo em espaços LGBTQIA+ majoritariamente brancos e lesbofobia em espaços comunitários, além de mobilizar formas específicas de resistência e cuidado coletivo)."
    },
    {
      id: "soc-problema-genero-raca-e24",
      difficulty: "dificil",
      question: "Em 'Memórias da Plantação: episódios de racismo cotidiano' (2008/2019), a psicóloga e escritora portuguesa Grada Kilomba analisa psicanaliticamente o racismo cotidiano e os estágios defensivos pelos quais sujeitos brancos frequentemente passam ao serem confrontados com seu próprio racismo. Qual sequência de cinco mecanismos defensivos/elaborativos ela descreve?",
      options: [
        "Euforia, indiferença, esquecimento, isolamento e celebração imediata.",
        "Negação, culpa, vergonha, reconhecimento e reparação.",
        "Condicionamento, extinção, generalização, discriminação e modelagem.",
        "Formação, tormenta, normatização, desempenho e dissolução."
      ],
      correctIndex: 1,
      explanation: "Em diálogo com Fanon e Freud, Grada Kilomba descreve como o sujeito branco projeta no sujeito negro tudo o que a sociedade branca rejeita em si, transformando o negro no 'Outro'. Quando confrontado com a realidade do racismo, o ego branco tende a atravessar negação ('eu não sou racista'), culpa paralisante e vergonha — precisando avançar até o reconhecimento responsável e a reparação concreta."
    },
    {
      id: "soc-problema-genero-raca-e25",
      difficulty: "dificil",
      question: "Uma adolescente travesti de 16 anos, matriculada em uma escola pública estadual, procura a psicóloga escolar relatando sofrimento intenso porque a direção recusa incluir seu nome social na chamada diária e colegas a hostilizam nos corredores. Considerando a Res. CFP nº 01/2018, a Res. CNE/CP nº 01/2018 e o ECA, qual atuação é eticamente correta?",
      options: [
        "Orientar a adolescente a ocultar sua identidade de gênero na escola até completar 18 anos para evitar conflitos.",
        "Encaminhar a estudante para avaliação psiquiátrica compulsória visando confirmar se há transtorno delirante.",
        "Acolher a estudante sem patologização, atuar junto à gestão escolar para efetivar o direito ao nome social (conforme normas educacionais e diálogo ético com a família quando seguro) e promover ações institucionais de enfrentamento à transfobia.",
        "Solicitar a transferência imediata da estudante para ensino noturno isolado como medida protetiva disciplinar."
      ],
      correctIndex: 2,
      explanation: "À luz da Res. CFP nº 01/2018, da Res. CNE/CP nº 01/2018 (que regulamenta o uso do nome social na educação básica) e do ECA (direito à dignidade e educação livre de discriminação), a psicóloga escolar não individualiza o problema na vítima nem a segrega; atua no enfrentamento institucional da transfobia, garantindo acolhimento afirmativo e articulação cuidadosa de direitos."
    },
    {
      id: "soc-problema-genero-raca-e26",
      difficulty: "dificil",
      question: "Articulando a Política Nacional de Saúde Integral da População Negra (PNSIPN — Portaria MS nº 992/2009), a Portaria GM/MS nº 344/2017 e a Resolução CFP nº 18/2002, qual prática cotidiana nos serviços do SUS e da RAPS é indispensável para enfrentar o racismo institucional na saúde mental?",
      options: [
        "Garantir a coleta qualificada por autodeclaração do quesito raça/cor nos prontuários e sistemas de informação, utilizar esses dados no planejamento equitativo do cuidado e reconhecer o racismo como determinante social de saúde.",
        "Deixar o campo raça/cor em branco nos prontuários do CAPS como demonstração de que a equipe não faz distinções entre usuários.",
        "Preencher o campo raça/cor exclusivamente pela percepção visual silenciosa da recepcionista sem perguntar ao usuário.",
        "Restringir o debate sobre saúde da população negra às doenças exclusivamente genéticas, desconsiderando a saúde mental."
      ],
      correctIndex: 0,
      explanation: "A Portaria GM/MS nº 344/2017 tornou obrigatório o preenchimento do quesito raça/cor por autodeclaração em todos os sistemas de informação do SUS, justamente porque o apagamento estatístico impede dimensionar iniquidades raciais em morbimortalidade e saúde mental. Combinada à PNSIPN e à Res. CFP nº 18/2002, essa prática sustenta o princípio constitucional da equidade."
    }
  ]);

  // =========================================================================
  // 8. POPULACAO DE RUA, MIGRACAO & DIREITOS HUMANOS (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("soc-problema-vulnerabilidade", [
    {
      id: "soc-problema-vulnerabilidade-e01",
      difficulty: "facil",
      question: "Instituída pelo Decreto nº 7.053/2009, como a Política Nacional para a População em Situação de Rua (PNPSR) define esse grupo populacional no Brasil?",
      options: [
        "Grupo homogêneo composto exclusivamente por pessoas com dependência química grave que escolheram viver em praças.",
        "Grupo populacional heterogêneo que tem em comum pobreza extrema, vínculos familiares interrompidos ou fragilizados e inexistência de moradia convencional regular, utilizando logradouros públicos ou acolhimento temporário.",
        "Conjunto exclusivo de migrantes internacionais sem passaporte residente em cidades fronteiriças.",
        "Categoria transitória formada somente por egressos de hospitais psiquiátricos fechados após a Reforma Psiquiátrica."
      ],
      correctIndex: 1,
      explanation: "O Art. 1º, parágrafo único, do Decreto nº 7.053/2009 destaca a heterogeneidade da população em situação de rua — rompendo estereótipos homogeneizantes — e define seus traços comuns: pobreza extrema, fragilização ou ruptura de vínculos familiares e ausência de moradia regular, pernoitando em áreas degradadas/logradouros ou abrigos temporários."
    },
    {
      id: "soc-problema-vulnerabilidade-e02",
      difficulty: "facil",
      question: "No Sistema Único de Saúde (SUS), qual diretriz clínica e ética orienta o trabalho das Equipes de Consultório na Rua (eCR) junto a pessoas em situação de rua que fazem uso prejudicial de álcool e outras drogas?",
      options: [
        "Exigência prévia de abstinência total comprovada por exames laboratoriais antes de iniciar qualquer atendimento médico ou psicológico.",
        "Encaminhamento automático para internação compulsória prolongada em instituições fechadas no primeiro contato.",
        "Suspensão de cuidados de saúde geral (como pré-natal ou curativos) até que o usuário interrompa o consumo de substâncias.",
        "Estratégia de Redução de Danos, pautada no cuidado de baixa exigência, respeito à autonomia, construção de vínculo e proteção integral à vida."
      ],
      correctIndex: 3,
      explanation: "Previstas na Política Nacional de Atenção Básica (PNAB — Portaria nº 2.488/2011 e atualizações), as eCR operam sob a lógica da Redução de Danos: acolhem o sujeito onde ele está, sem exigir abstinência como porta de entrada, reduzindo riscos clínicos e sociais enquanto constroem projetos singulares de cuidado e cidadania."
    },
    {
      id: "soc-problema-vulnerabilidade-e03",
      difficulty: "facil",
      question: "Nos estudos clássicos de Joseba Achotegui sobre o 'luto migratório' na Psicologia das Migrações, quais grandes dimensões da vida costumam compor os chamados 'sete lutos' vivenciados por migrantes?",
      options: [
        "Família e entes queridos, língua, cultura, terra/paisagem, status social, contato com o grupo étnico/pertencimento e riscos físicos à integridade.",
        "Apenas perda de emprego formal e desconhecimento das leis de trânsito locais.",
        "Somente a saudade da culinária típica e das festividades esportivas nacionais.",
        "Exclusivamente sintomas neurológicos de desorientação espacial provocados pela mudança de fuso horário."
      ],
      correctIndex: 0,
      explanation: "Achotegui (2002/2012) sistematizou sete lutos interligados na experiência migratória — família/amigos, língua materna, cultura (valores, costumes), terra (paisagens, cheiros, luz), status social (frequentemente rebaixado na chegada), pertença grupal e segurança física — mostrando que migrar implica reorganização profunda da identidade."
    },
    {
      id: "soc-problema-vulnerabilidade-e04",
      difficulty: "facil",
      question: "A Lei de Migração brasileira (Lei nº 13.445/2017) revogou o antigo Estatuto do Estrangeiro herdado da ditadura civil-militar. Qual mudança de paradigma em Direitos Humanos essa lei consagrou?",
      options: [
        "Passou a tratar todo migrante sem visto prévio como ameaça militar à segurança nacional sujeita a prisão imediata.",
        "Proibiu migrantes não naturalizados de utilizarem hospitais públicos do SUS e escolas municipais.",
        "Reconheceu o migrante como sujeito de direitos, garantindo igualdade de acesso a saúde, assistência social e educação, repúdio à xenofobia e não criminalização da migração.",
        "Restringiu o acolhimento humanitário brasileiro exclusivamente a cidadãos nascidos na União Europeia."
      ],
      correctIndex: 2,
      explanation: "A Lei nº 13.445/2017 alinhou o Brasil aos tratados internacionais de Direitos Humanos: substituiu a doutrina de segurança nacional pelo acolhimento humanitário, garantindo acesso universal e gratuito ao SUS, ao SUAS e à educação pública independentemente de regularização documental, e proibindo a criminalização por razões migratórias."
    },
    {
      id: "soc-problema-vulnerabilidade-e05",
      difficulty: "facil",
      question: "No vocabulário da Psicologia Social crítica e dos Direitos Humanos urbanos, o termo 'higienização social' (higienismo urbano) refere-se a:",
      options: [
        "Campanhas comunitárias voluntárias de vacinação e acesso a água potável organizadas com moradores de rua.",
        "Políticas ou ações repressivas voltadas a remover, varrer e invisibilizar populações pobres e em situação de rua dos espaços públicos centrais sob pretexto de ordem estética ou limpeza.",
        "Protocolos hospitalares de esterilização de instrumentos cirúrgicos em unidades básicas de saúde.",
        "Programas habitacionais permanentes que oferecem moradia digna nos centros urbanos sem condicionalidades punitivas."
      ],
      correctIndex: 1,
      explanation: "A higienização social retoma matrizes higienistas históricas do século XIX/XX atualizadas na gentrificação contemporânea: em vez de enfrentar a desigualdade com moradia, renda e cuidado, busca 'limpar' a paisagem urbana removendo à força pessoas indesejadas — prática repudiada pelo CFP e pela PNPSR."
    },
    {
      id: "soc-problema-vulnerabilidade-e06",
      difficulty: "facil",
      question: "No clássico modelo bidimensional de aculturação desenvolvido por John Berry (1997/2005) na Psicologia Intercultural, quais são as quatro estratégias de aculturação que resultam do cruzamento entre manter a cultura de origem e participar da sociedade de acolhimento?",
      options: [
        "Negação, raiva, barganha e aceitação.",
        "Conformidade, aquiescência, obediência e reatância.",
        "Formação, conflito, normatização e dissolução.",
        "Integração, assimilação, separação e marginalização."
      ],
      correctIndex: 3,
      explanation: "John Berry formulou o modelo mais influente de aculturação a partir de duas questões: valoriza-se manter a identidade cultural de origem? E busca-se participar ativamente da sociedade receptora? As combinações geram Integração (sim/sim), Assimilação (não/sim), Separação (sim/não) e Marginalização (não/não)."
    },
    {
      id: "soc-problema-vulnerabilidade-e07",
      difficulty: "facil",
      question: "Além de prover espaços para higiene pessoal, alimentação e guarda de pertences, qual é a finalidade psicossocial central do Centro POP (Centro de Referência Especializado para População em Situação de Rua) no SUAS?",
      options: [
        "Ofertar acompanhamento técnico continuado que fortaleça a autonomia, viabilize documentação civil e construa novos projetos de vida em articulação com a rede de direitos.",
        "Atuar como unidade de triagem policial para identificar mandados de prisão e remover usuários para fora do município.",
        "Substituir definitivamente a necessidade de moradia popular mantendo os usuários em pernoite permanente no equipamento.",
        "Fornecer apenas refeições diárias sem qualquer escuta qualificada, acompanhamento social ou articulação intersetorial."
      ],
      correctIndex: 0,
      explanation: "Previsto na Tipificação Nacional (Res. CNAS nº 109/2009), o Centro POP integra a Proteção Social Especial de Média Complexidade (não é abrigo de pernoite). As provisões básicas de higiene, endereço de referência e guarda de pertences compõem o cuidado digno, articuladas ao acompanhamento psicossocial voltado à cidadania e saída qualificada das ruas."
    },
    {
      id: "soc-problema-vulnerabilidade-e08",
      difficulty: "facil",
      question: "Na abordagem das capacidades (Capabilities Approach) formulada por Amartya Sen e Martha Nussbaum, qual é a principal limitação de definir pobreza unicamente por critérios monetários de renda mensal?",
      options: [
        "A renda mensal não pode ser calculada matematicamente em censos populacionais modernos.",
        "Pessoas em situação de vulnerabilidade extrema não necessitam de renda monetária para viver nas cidades.",
        "A renda é apenas um meio, não um fim: medir só dinheiro ignora privações em saúde, moradia, educação, segurança, participação política e dignidade que limitam as liberdades reais de vida.",
        "A abordagem das capacidades propõe abolir todas as políticas de transferência de renda em favor de voluntariado."
      ],
      correctIndex: 2,
      explanation: "Amartya Sen ('Desenvolvimento como Liberdade', 1999) redefiniu a pobreza como privação de capacidades básicas — a falta de liberdades substantivas para levar a vida que se tem razão para valorizar. Duas pessoas com a mesma renda baixa podem ter vulnerabilidades muito distintas conforme acesso a saúde, moradia, proteção contra racismo e redes de apoio."
    },
    {
      id: "soc-problema-vulnerabilidade-e09",
      difficulty: "facil",
      question: "Consagrado pela Convenção de Genebra de 1951 e pela Lei Brasileira de Refúgio (Lei nº 9.474/1997), qual princípio fundamental de Direitos Humanos impede que um país devolva um solicitante de refúgio para fronteira onde sua vida ou liberdade corra ameaça por perseguição?",
      options: [
        "Princípio da reciprocidade comercial bilateral.",
        "Princípio da não devolução (non-refoulement).",
        "Princípio da assimilação cultural obrigatória.",
        "Princípio da seletividade meritocrática migratória."
      ],
      correctIndex: 1,
      explanation: "O princípio de 'non-refoulement' (não devolução) é a pedra angular do Direito Internacional dos Refugiados: proíbe expulsar, deportar ou repatriar à força qualquer pessoa para territórios onde enfrente risco fundado de perseguição, tortura ou grave violação de direitos humanos — fundamento ético essencial no trabalho psicossocial em fronteiras e centros de acolhida."
    },
    {
      id: "soc-problema-vulnerabilidade-e10",
      difficulty: "medio",
      question: "Em meta-análises internacionais baseadas no modelo de aculturação de John Berry (como Nguyen e Benet-Martínez, 2013), qual estratégia de aculturação associa-se mais consistentemente a melhores índices de saúde mental — e qual condição estrutural ela exige da sociedade receptora?",
      options: [
        "A assimilação forçada, que elimina rapidamente o estresse aculturativo ao apagar a língua materna do migrante.",
        "A marginalização, pois permite ao migrante viver livre de quaisquer vínculos culturais ou comunitários.",
        "A separação absoluta, visto que evita qualquer contato cotidiano com instituições do país de destino.",
        "A integração (manter a identidade cultural de origem enquanto participa da sociedade de acolhimento), que depende de um ambiente receptor multicultural, inclusivo e não discriminatório."
      ],
      correctIndex: 3,
      explanation: "Berry (1997/2005) e revisões empíricas mostram que a integração (biculturalismo) correlaciona-se a menor estresse aculturativo e maior bem-estar psicológico, enquanto a marginalização apresenta os piores indicadores. Crucialmente, Berry destaca que a integração não é escolha unilateral do migrante: só se realiza quando a sociedade receptora pratica pluralismo e combate a xenofobia."
    },
    {
      id: "soc-problema-vulnerabilidade-e11",
      difficulty: "medio",
      question: "Ao aprofundar clinicamente o conceito de 'luto migratório', Joseba Achotegui destaca características que o diferenciam substancialmente do luto pela morte de um familiar. Quais propriedades definem essa singularidade?",
      options: [
        "É um luto parcial (o país e os entes queridos continuam existindo à distância, mantendo viva a ambivalência do retorno), recorrente (reativado em crises, datas e notícias) e múltiplo (envolve sete esferas simultâneas).",
        "É um luto breve e único que se encerra definitivamente após os primeiros noventa dias de residência no novo país.",
        "É um luto puramente financeiro que desaparece integralmente assim que o migrante conquista um salário mínimo.",
        "É um luto patológico por definição, devendo ser diagnosticado automaticamente como episódio depressivo maior."
      ],
      correctIndex: 0,
      explanation: "Achotegui (2012) evidencia a complexidade psicodinâmica do luto migratório: diferentemente da perda definitiva por morte, o objeto perdido segue vivo e acessível na imaginação (luto parcial), é reativado ciclicamente por ligações, festas e frustrações (luto recorrente) e incide simultaneamente sobre múltiplos vínculos e identidades (luto múltiplo)."
    },
    {
      id: "soc-problema-vulnerabilidade-e12",
      difficulty: "medio",
      question: "Em julgamento histórico de 2023 (ADPF 976), o Supremo Tribunal Federal (STF) reconheceu o estado de coisas inconstitucional em relação à população em situação de rua e impôs obrigações vinculantes ao poder público em todo o Brasil. Qual proibição central essa decisão consolidou em sintonia com os Direitos Humanos?",
      options: [
        "Proibiu municípios de ofertarem equipes de Consultório na Rua sem autorização judicial individual.",
        "Proibiu o repasse de benefícios eventuais do SUAS a pessoas que não comprovem endereço residencial fixo.",
        "Proibiu a remoção e o transporte compulsório de pessoas em situação de rua, o confisco de seus pertences e documentos pessoais, e o uso de técnicas de arquitetura hostil.",
        "Proibiu organizações da sociedade civil e movimentos sociais de participarem dos comitês intersetoriais da PNPSR."
      ],
      correctIndex: 2,
      explanation: "Na ADPF 976 (2023), o STF determinou que União, Estados e Municípios cumpram efetivamente o Decreto nº 7.053/2009, vedando remoções forçadas, recolhimento arbitrário de pertences (como cobertores, barracas e documentos) e arquitetura hostil (em convergência com a Lei nº 14.489/2022 — Lei Padre Júlio Lancellotti), exigindo planos concretos de habitação, higiene e cuidado em rede."
    },
    {
      id: "soc-problema-vulnerabilidade-e13",
      difficulty: "medio",
      question: "Na organização das Equipes de Consultório na Rua (eCR — Atenção Primária do SUS), qual contribuição específica caracteriza o trabalho da psicóloga ou do psicólogo integrado à equipe multiprofissional itinerante?",
      options: [
        "Conduzir sessões semanais rígidas de cinquenta minutos em consultório fechado exigindo pontualidade estrita dos usuários.",
        "Realizar escuta territorial qualificada in loco, construir vínculo longitudinal, mediar o acesso sem estigma aos serviços do SUS/RAPS/SUAS e manejar crises psicossociais sob a ética da redução de danos.",
        "Aplicar baterias psicométricas obrigatórias nas praças para classificar quem merece encaminhamento para abrigos.",
        "Atuar exclusivamente na emissão de laudos para internação involuntária de usuários em situação de vulnerabilidade."
      ],
      correctIndex: 1,
      explanation: "No Consultório na Rua (Portaria MS nº 122/2012; Manual sobre o Cuidado à Saúde junto à População em Situação de Rua), a psicologia expande seu setting para o território vivo: a escuta acontece na calçada, na praça ou na unidade móvel, articulando cuidado subjetivo, combate às barreiras institucionais nas UBS/CAPS e construção compartilhada de projetos terapêuticos singulares."
    },
    {
      id: "soc-problema-vulnerabilidade-e14",
      difficulty: "medio",
      question: "Desenvolvida por Tobie Nathan e consolidada clinicamente por Marie Rose Moro no acolhimento a famílias migrantes e refugiadas, a 'Clínica Transcultural' orienta a prática psicológica a partir de qual princípio metodológico?",
      options: [
        "Padronizar o atendimento ignorando o idioma materno e as crenças culturais para acelerar a adaptação ao país receptor.",
        "Substituir totalmente os conhecimentos clínicos da Psicologia por rituais religiosos tradicionais sem mediação técnica.",
        "Atribuir todo sofrimento de migrantes exclusivamente a choques culturais, descartando traumas de guerra ou violência estrutural.",
        "Promover o descentramento cultural do terapeuta e a complementaridade entre referenciais clínicos e universos simbólicos/linguísticos de origem do paciente, frequentemente com mediação intercultural."
      ],
      correctIndex: 3,
      explanation: "Marie Rose Moro (2004/2015) mostra que trabalhar na clínica transcultural exige 'descentramento' — o psicólogo reconhece que suas próprias categorias também são culturalmente situadas — e utiliza a língua materna, tradutores/mediadores culturais e as teorias etiológicas tradicionais da família como recursos terapêuticos de vínculo e elaboração."
    },
    {
      id: "soc-problema-vulnerabilidade-e15",
      difficulty: "medio",
      question: "Na rede socioassistencial do SUAS voltada à população em situação de rua, qual fluxo articulado integra adequadamente a Proteção Social Especial de Média Complexidade (SEAS e Centro POP) e a Proteção Social Especial de Alta Complexidade (Abrigo Institucional, Casa de Passagem e República)?",
      options: [
        "A busca ativa pelo SEAS e o acompanhamento no Centro POP constroem vínculos e projetos de autonomia que se articulam a unidades de acolhimento flexíveis e repúblicas voltadas à saída qualificada das ruas, sempre com respeito à adesão voluntária.",
        "O SEAS realiza condução obrigatória para abrigos fechados de longa permanência sem passar pelo acompanhamento do Centro POP.",
        "O Centro POP substitui todos os serviços de Alta Complexidade, não havendo necessidade de políticas de acolhimento ou habitação.",
        "As Repúblicas do SUAS destinam-se apenas a turistas de baixa renda em trânsito interestadual temporário."
      ],
      correctIndex: 0,
      explanation: "A Tipificação Nacional (Res. CNAS nº 109/2009) desenha uma rede integrada e não linear: o SEAS e o Centro POP (Média Complexidade) articulam-se aos serviços de acolhimento (Alta Complexidade) — incluindo Repúblicas em sistema de cogestão voltadas à autonomia — e às políticas de habitação de interesse social, sem coercitividade nem institucionalização crônica."
    },
    {
      id: "soc-problema-vulnerabilidade-e16",
      difficulty: "medio",
      question: "Nos debates contemporâneos da Psicologia das Migrações, das Emergências e dos Direitos Humanos (ACNUR; OIM), qual desafio jurídico e psicossocial específico envolve os chamados 'deslocados ambientais' ou 'migrantes climáticos'?",
      options: [
        "Eles já recebem automaticamente estatuto jurídico pleno de refugiados em todos os países pela Convenção de 1951.",
        "Não experimentam luto territorial nem ruptura de vínculos comunitários porque seus deslocamentos são planejados com antecedência.",
        "Expulsos por secas extremas, enchentes ou desastres socioambientais, frequentemente ficam fora da definição estrita de refúgio de 1951, enfrentando lacunas de proteção legal somadas ao luto pela perda do território e dos modos de vida.",
        "Ocorrem exclusivamente em ilhas do Pacífico, inexistindo deslocamentos climáticos ou socioambientais internos no Brasil."
      ],
      correctIndex: 2,
      explanation: "A Convenção de 1951 vincula o refúgio a perseguição por raça, religião, nacionalidade, grupo social ou opinião política, deixando uma grave lacuna protetiva para migrantes climáticos (embora instrumentos regionais como a Declaração de Cartagena e vistos humanitários busquem ampliar a proteção). Psicossocialmente, enfrentam perda abrupta de lar, sustento, memória coletiva e pertencimento."
    },
    {
      id: "soc-problema-vulnerabilidade-e17",
      difficulty: "medio",
      question: "No acolhimento psicossocial a refugiados e solicitantes de refúgio sobreviventes de tortura, perseguição política ou violência estatal (em sintonia com o Protocolo de Istambul da ONU e com experiências brasileiras como as Clínicas do Testemunho), qual é a função clínica e ética da escuta testemunhal?",
      options: [
        "Interrogar repetidamente a vítima com ceticismo policial para testar contradições de memória antes de ofertar apoio.",
        "Criar um espaço seguro de elaboração psíquica do trauma que também reconhece a veracidade histórica da violência sofrida, rompendo o silenciamento imposto pelo terror e articulando documentação/reparação quando desejado.",
        "Evitar mencionar qualquer aspecto político ou histórico do país de origem, reduzindo o sofrimento apenas a treino de respiração.",
        "Divulgar publicamente o nome e o relato detalhado do refugiado na imprensa para gerar comoção social imediata."
      ],
      correctIndex: 1,
      explanation: "Inspirado no Protocolo de Istambul (ONU) e nas Clínicas do Testemunho latino-americanas, o trabalho psicossocial com sobreviventes de tortura reconhece que o trauma político destrói a confiança básica no laço humano. A escuta cuidadosa, sigilosa e não revitimizadora valida a experiência, reconstitui narrativas fragmentadas e articula cuidado em saúde mental com direitos de proteção e reparação."
    },
    {
      id: "soc-problema-vulnerabilidade-e18",
      difficulty: "medio",
      question: "Um homem de 42 anos em situação de rua apresenta tuberculose pulmonar em abandono de tratamento, sofrimento psíquico intenso e uso prejudicial de álcool, mantendo bom vínculo com uma educadora do Centro POP. Em reunião intersetorial com UBS, Consultório na Rua e CAPS AD, qual dispositivo de gestão do cuidado preconizado pelo SUS/RAPS organiza a ação integrada?",
      options: [
        "Encerramento do acompanhamento na UBS até que o CAPS AD ateste alta definitiva do uso de álcool.",
        "Elaboração unilateral de um laudo de internação compulsória sem consultar o usuário nem o Centro POP.",
        "Transferência exclusiva da responsabilidade para o Centro POP, desobrigando os serviços de saúde do cuidado clínico.",
        "Construção compartilhada de um Projeto Terapêutico Singular (PTS) intersetorial, pactuado com o próprio usuário a partir de seus vínculos de confiança, integrando tratamento da tuberculose, redução de danos e proteção social."
      ],
      correctIndex: 3,
      explanation: "O Projeto Terapêutico Singular (PTS — Política Nacional de Humanização/SUS) é a ferramenta central para casos complexos em rede: reúne equipes interdisciplinares (eCR, UBS, CAPS, Centro POP) e o próprio sujeito na definição de hipóteses, metas de curto/médio prazo, divisão de tarefas e profissional de referência, superando a fragmentação ('jogo de empurra') entre serviços."
    },
    {
      id: "soc-problema-vulnerabilidade-e19",
      difficulty: "dificil",
      question: "Na formulação rigorosa de Joseba Achotegui (2002/2019), qual distinção diagnóstica e ética fundamental sustenta a conceituação da 'Síndrome de Ulisses' (Síndrome do Imigrante com Estresse Crônico e Múltiplo)?",
      options: [
        "Ela não constitui um transtorno psiquiátrico clássico (como depressão maior ou psicose), mas um quadro reativo extremo de saúde mental diante de estressores migratórios crônicos e intensos — evitando patologização individualizante e medicalização iatrogênica.",
        "Ela corresponde a uma forma hereditária de esquizofrenia desencadeada exclusivamente pela travessia marítima.",
        "Ela deve ser tratada prioritariamente com antipsicóticos de alta potência e internação hospitalar imediata.",
        "Ela prova que imigrantes possuem menor resiliência emocional inata do que populações não migrantes."
      ],
      correctIndex: 0,
      explanation: "Achotegui insiste enfaticamente em situar a Síndrome de Ulisses no campo da saúde mental reativa (estresse extremo por solidão forçada, fracasso do projeto migratório, luta pela sobrevivência e medo/indocumentação), e não como doença mental endógena. Confundi-la com depressão ou psicose induz diagnósticos estigmatizantes e prescrição indevida de psicofármacos em vez de apoio psicossocial, vínculo comunitário e garantia de direitos."
    },
    {
      id: "soc-problema-vulnerabilidade-e20",
      difficulty: "dificil",
      question: "Ao cruzar os levantamentos nacionais sobre população em situação de rua no Brasil (IPEA; CadÚnico; MDHC) com as análises interseccionais do CREPOP/CFP e do Movimento Nacional da População de Rua (MNPR), qual padrão estrutural refuta explicações individualizantes baseadas em 'escolha pessoal' ou 'desvio moral'?",
      options: [
        "A constatação de que mais de 80% das pessoas em situação de rua possuem ensino superior completo e renda familiar elevada.",
        "A distribuição perfeitamente igualitária entre todos os grupos raciais e identidades de gênero em todo o território nacional.",
        "A expressiva sobrerrepresentação de pessoas negras (pretas e pardas — cerca de 65% a 70%), a presença significativa de jovens LGBTQIA+ expulsos de casa, egressos prisionais e trabalhadores informalizados pelo déficit habitacional e desemprego.",
        "A evidência de que a ida para as ruas ocorre exclusivamente por transtornos psiquiátricos graves prévios sem fator econômico."
      ],
      correctIndex: 2,
      explanation: "Os dados do CadÚnico e do IPEA demonstram de modo contundente que a situação de rua no Brasil tem cor, classe e gênero marcados pela história colonial e urbana: quase sete em cada dez pessoas em situação de rua são negras, somando-se rupturas familiares atravessadas por pobreza, violência doméstica e LGBTfobia — confirmando sua natureza estrutural e exigindo respostas intersetoriais antirracistas e de moradia."
    },
    {
      id: "soc-problema-vulnerabilidade-e21",
      difficulty: "dificil",
      question: "Na crítica psicossocial e criminológica contemporânea (Loïc Wacquant; Vera Malaguti Batista; posicionamentos do CFP), o conceito de 'Estado Penal' articulado à 'criminalização da pobreza' descreve qual transformação institucional que impacta populações vulnerabilizadas?",
      options: [
        "A substituição completa das prisões por centros culturais comunitários e programas de moradia popular.",
        "A retração do Estado social (proteção trabalhista, habitação, assistência) acompanhada pela hipertrofia do aparato policial, penal e de institucionalização forçada para conter e punir os efeitos da miséria urbana.",
        "A ampliação do financiamento do SUAS e do SUS acompanhada da redução drástica do encarceramento em massa.",
        "A adoção universal da justiça restaurativa comunitária como única resposta a conflitos urbanos."
      ],
      correctIndex: 1,
      explanation: "Loïc Wacquant ('Punir os Pobres', 2001) e autores críticos brasileiros demonstram que o desmonte de direitos sociais não gera um 'Estado mínimo', mas desloca o investimento público da proteção social para a gestão penal da pobreza — manifestada em recolhimentos compulsórios, seletividade penal racializada e encarceramento em massa, confrontados diretamente pela ética dos Direitos Humanos da Psicologia."
    },
    {
      id: "soc-problema-vulnerabilidade-e22",
      difficulty: "dificil",
      question: "Uma adolescente venezuelana de 14 anos chega desacompanhada à fronteira brasileira buscando proteção. À luz do Estatuto da Criança e do Adolescente (ECA) e da Resolução Conjunta CONANDA/CONARE/CNIg/DPU nº 01/2017, qual conjunto de garantias deve orientar imediatamente a atuação da rede psicossocial?",
      options: [
        "Devolução sumária ao país de origem em 24 horas para evitar sobrecarga nos serviços municipais de acolhimento.",
        "Detenção administrativa em delegacia de polícia federal até que familiares adultos compareçam presencialmente.",
        "Entrega informal da adolescente a famílias voluntárias da cidade sem avaliação técnica nem acompanhamento judicial.",
        "Prevalência absoluta da proteção integral e do melhor interesse da adolescente: proibição de detenção migratória, acompanhamento pela Defensoria Pública, acolhimento protetivo especializado, escuta qualificada com tradutor e regularização documental."
      ],
      correctIndex: 3,
      explanation: "A Resolução Conjunta nº 01/2017 (CONANDA/CONARE/CNIg/DPU) harmoniza o direito migratório ao ECA: crianças e adolescentes migrantes desacompanhados ou separados são sujeitos prioritários de proteção integral, jamais podendo ser detidos ou devolvidos sumariamente. A Psicologia atua na escuta protegida (sem revitimização), garantia de tradução qualificada, cuidado à saúde mental e articulação de acolhimento e busca familiar segura."
    },
    {
      id: "soc-problema-vulnerabilidade-e23",
      difficulty: "dificil",
      question: "Cunhado pela filósofa Adela Cortina (2017) e amplamente incorporado aos debates brasileiros de Psicologia Social e Direitos Humanos, o conceito de 'aporofobia' ilumina qual mecanismo específico de discriminação contra pessoas em situação de rua e migrantes pobres?",
      options: [
        "A rejeição, aversão e hostilidade dirigidas especificamente às pessoas pobres percebidas como incapazes de oferecer retorno econômico — explicando por que estrangeiros ricos são celebrados enquanto migrantes pobres e moradores de rua são repudiados.",
        "O medo clínico irracional de lugares abertos e multidões urbanas classificado como transtorno de ansiedade.",
        "A xenofobia indiscriminada que trata com exatamente a mesma hostilidade turistas milionários e refugiados indocumentados.",
        "Uma política pública espanhola de concessão de crédito habitacional sem juros a cooperativas populares."
      ],
      correctIndex: 0,
      explanation: "Adela Cortina ('Aporofobia, a aversão ao pobre', 2017/2020) mostrou que grande parte do que chamamos apenas de xenofobia ou rejeição urbana é, na verdade, aporofobia (do grego 'áporos', sem recursos): sociedades regidas pela lógica de troca mercantil rejeitam quem parece 'não ter nada a oferecer', alimentando ataques violentos, arquitetura hostil e negligência estatal contra pessoas em situação de rua e migrantes vulnerabilizados."
    },
    {
      id: "soc-problema-vulnerabilidade-e24",
      difficulty: "dificil",
      question: "Com base na Lei da Reforma Psiquiátrica (Lei nº 10.216/2001) e nos relatórios da Inspeção Nacional em Comunidades Terapêuticas (CFP, MPF e Mecanismo Nacional de Prevenção e Combate à Tortura — MNPCT, 2018), por que o Conselho Federal de Psicologia defende o cuidado em liberdade na RAPS/Consultório na Rua em contraposição ao modelo asilar de internações em comunidades terapêuticas fechadas?",
      options: [
        "Porque a Lei nº 10.216/2001 proíbe qualquer tipo de atendimento em saúde mental para pessoas em situação de rua.",
        "Porque a RAPS não possui equipes multiprofissionais habilitadas para atuar com uso prejudicial de álcool e outras drogas.",
        "Porque as inspeções documentaram graves violações recorrentes em muitas instituições fechadas (privação de liberdade, imposição religiosa, trabalho forçado sem remuneração, castigos e ausência de PTS), contrariando a autonomia, a laicidade e o cuidado territorial.",
        "Porque o cuidado em liberdade dispensa completamente a oferta de unidades de acolhimento transitório ou leitos em hospitais gerais."
      ],
      correctIndex: 2,
      explanation: "A Inspeção Nacional de 2018 (CFP/MPF/MNPCT) em 28 instituições de 11 estados constatou práticas típicas de instituições totais (Goffman) com violações de direitos humanos. Em consonância com a Lei nº 10.216/2001, a Psicologia defende a ampliação da RAPS (CAPS AD III, Unidades de Acolhimento, Consultório na Rua, leitos em hospital geral) com cuidado laico, voluntário e territorial."
    },
    {
      id: "soc-problema-vulnerabilidade-e25",
      difficulty: "dificil",
      question: "Na Psicologia Social e Institucional crítica brasileira (Cecília Coimbra; Estela Scheinvar; Maria Lívia do Nascimento), como o processo de 'judicialização da vida' opera de forma ambivalente ou prejudicial diante da vulnerabilidade social extrema?",
      options: [
        "Garante automaticamente a resolução coletiva do déficit habitacional sem necessidade de movimentos sociais.",
        "Desloca conflitos sociais e omissões estatais em habitação, saúde e renda para decisões judiciais individualizadas e frequentemente punitivas (como internações compulsórias e destituições familiares), esvaziando a política pública universal e a autonomia dos sujeitos.",
        "Refere-se exclusivamente à atuação gratuita da Defensoria Pública na emissão de certidões de nascimento.",
        "Elimina o risco de criminalização da pobreza ao transferir o orçamento do SUAS diretamente para o sistema prisional."
      ],
      correctIndex: 1,
      explanation: "Embora o acionamento judicial possa ser ferramenta pontual de garantia de direitos (como na ADPF 976), a crítica à judicialização da vida (Scheinvar; Coimbra; CFP) alerta que submeter cotidianamente famílias pobres e pessoas em situação de rua à tutela judicial transforma problemas estruturais em casos individuais de desajuste moral, enfraquecendo a participação democrática e o trabalho territorial."
    },
    {
      id: "soc-problema-vulnerabilidade-e26",
      difficulty: "dificil",
      question: "Na literatura internacional sobre saúde mental de refugiados e deslocados forçados (Kenneth Miller e Andrew Rasmussen, 2010/2017; Diretrizes SMAPS/IASC da OMS), qual evidência empírica sobre os 'estressores cotidianos pós-migratórios' reformulou profundamente o modelo de cuidado psicossocial?",
      options: [
        "Comprovou-se que apenas o trauma de guerra ocorrido no país de origem explica o sofrimento atual, sendo irrelevantes as condições de vida no país receptor.",
        "Demonstrou-se que psicoterapia individual focada exclusivamente na exposição ao trauma de guerra resolve a fome, a xenofobia e a falta de documentação.",
        "Verificou-se que o tempo de espera burocrática por asilo reduz progressivamente a ansiedade e melhora a saúde mental sem intervenção.",
        "Demonstrou-se que estressores diários no país de acolhimento (pobreza, insegurança habitacional, espera burocrática por refúgio, isolamento social e discriminação) explicam parcela igual ou superior do sofrimento psíquico atual em relação aos traumas pré-migratórios, exigindo intervenções integradas de direitos sociais e cuidado clínico."
      ],
      correctIndex: 3,
      explanation: "O modelo ecológico de Miller e Rasmussen (2010/2017) e a pirâmide SMAPS da OMS superaram o viés estritamente focado em TEPT: sem enfrentar os estressores diários pós-migratórios (regularização documental, trabalho digno, moradia, escola, redes comunitárias e proteção contra xenofobia), intervenções clínicas isoladas têm alcance limitado. Por isso, a atuação psicossocial intersetorial é parte indissociável do cuidado em saúde mental."
    }
  ]);
})();
