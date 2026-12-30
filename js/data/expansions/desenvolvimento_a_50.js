(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  add("des-teoria-piaget", [
    {
      id: "des-teoria-piaget-e01",
      difficulty: "facil",
      question: "Segundo Jean Piaget, quatro grandes fatores interagem na evolução das estruturas cognitivas: maturação orgânica, experiência ativa com objetos, interações sociais e um fator coordenador central. Qual é esse quarto fator?",
      options: [
        "A equilibração, mecanismo autorregulador que coordena os demais fatores diante de conflitos cognitivos.",
        "A imitação passiva, processo pelo qual a criança reproduz fielmente respostas corretas ensinadas por adultos.",
        "A maturação linguística, responsável exclusiva por gerar operações lógicas antes da ação sobre o meio.",
        "O reforçamento externo, encarregado de fixar hábitos sensório-motores por associação entre estímulos."
      ],
      correctIndex: 0,
      explanation: "Em A Psicologia da Criança (Piaget & Inhelder, 1966), maturação, experiência e transmissão social são necessários, mas insuficientes isoladamente. A equilibração atua como fator coordenador interno que integra e autorregula os avanços estruturais."
    },
    {
      id: "des-teoria-piaget-e02",
      difficulty: "facil",
      question: "Embora os esquemas cognitivos mudem profundamente ao longo da infância, Piaget descreve dois processos constantes presentes em todos os estágios, chamados 'invariantes funcionais'. Quais são eles?",
      options: [
        "Centração perceptiva e reversibilidade operatória, presentes desde o período neonatal.",
        "Conservação de substância e classificação hierárquica, ativos desde o nascimento.",
        "Organização interna dos esquemas e adaptação ao meio via assimilação e acomodação.",
        "Animismo infantil e raciocínio hipotético-dedutivo, operantes em toda faixa etária."
      ],
      correctIndex: 2,
      explanation: "Em O Nascimento da Inteligência na Criança (1936), Piaget define organização (tendência a sistematizar esquemas em totalidades coerentes) e adaptação (equilíbrio entre assimilação e acomodação) como invariantes funcionais que regem todo o desenvolvimento intelectual."
    },
    {
      id: "des-teoria-piaget-e03",
      difficulty: "facil",
      question: "Ao observar um lago durante um passeio, uma criança de 5 anos pergunta quem cavou aquele buraco enorme e encheu tudo com mangueiras. Na teoria piagetiana, essa explicação ilustra o:",
      options: [
        "Animismo, pois atribui sentimentos humanos e consciência própria às águas do lago.",
        "Artificialismo, pois concebe fenômenos naturais como produtos fabricados pela ação humana.",
        "Realismo nominal, pois confunde a palavra escrita com o objeto físico que ela representa.",
        "Pensamento combinatório, pois formula hipóteses experimentais sobre a origem geológica."
      ],
      correctIndex: 1,
      explanation: "Piaget (1926), em A Representação do Mundo na Criança, distingue o artificialismo (crer que montanhas, lagos ou nuvens foram fabricados por pessoas) do animismo (atribuir vida e intenção a objetos inanimados). Ambos são expressões típicas do estágio pré-operatório."
    },
    {
      id: "des-teoria-piaget-e04",
      difficulty: "facil",
      question: "Uma criança de 20 meses assiste a um primo bater o pé no chão durante uma birra e, no dia seguinte, na ausência do primo, reproduz exatamente o mesmo gesto. Em Piaget, essa conduta marca o surgimento da:",
      options: [
        "Reação circular primária, baseada na repetição reflexa de movimentos centrados no próprio corpo.",
        "Conservação prática, baseada na manutenção da quantidade física de objetos após deslocamentos.",
        "Reversibilidade por inversão, baseada na anulação mental de uma ação motora recém-observada.",
        "Imitação diferida, evidência inaugural de representação mental e da função simbólica."
      ],
      correctIndex: 3,
      explanation: "Em A Formação do Símbolo na Criança (1945), Piaget aponta a imitação diferida — reproduzir um modelo na ausência deste — como indicador decisivo de que a criança formou uma imagem mental interna na passagem do período sensório-motor ao pré-operatório."
    },
    {
      id: "des-teoria-piaget-e05",
      difficulty: "facil",
      question: "Em A Formação do Símbolo na Criança (1945), Jean Piaget relacionou a evolução das estruturas cognitivas a três grandes formas sucessivas de brincadeira infantil. Qual sequência está correta?",
      options: [
        "Jogo simbólico (0–2 anos), jogo de regras (2–7 anos) e jogo de exercício motor (7–11 anos).",
        "Jogo de exercício (sensório-motor), jogo simbólico (pré-operatório) e jogo de regras (operatório).",
        "Jogo de regras (sensório-motor), jogo de exercício (pré-operatório) e jogo simbólico (formal).",
        "Jogo associativo (0–2 anos), jogo cooperativo (2–7 anos) e jogo solitário (7–11 anos)."
      ],
      correctIndex: 1,
      explanation: "Piaget correlacionou o lúdico aos estágios cognitivos: o jogo de exercício predomina no sensório-motor (prazer funcional motor), o jogo simbólico no pré-operatório (faz de conta e assimilação deformante) e o jogo de regras consolida-se no operatório concreto com a socialização."
    },
    {
      id: "des-teoria-piaget-e06",
      difficulty: "facil",
      question: "Uma menina de 4 anos afirma: 'Eu não tirei minha soneca hoje à tarde, então ainda não é de noite'. Na teoria de Piaget, essa ligação direta entre dois eventos particulares sem lógica indutiva ou dedutiva chama-se:",
      options: [
        "Raciocínio transdutivo, característico do pensamento pré-operatório infantil.",
        "Inferência transitiva, típica das operações concretas sobre grandezas seriadas.",
        "Raciocínio hipotético-dedutivo, próprio do estágio operatório formal juvenil.",
        "Inclusão hierárquica de classes, conquistada ao coordenar partes e totalidades."
      ],
      correctIndex: 0,
      explanation: "Piaget descreveu a transdução como um raciocínio pré-operatório que vai do particular ao particular por simples justaposição temporal ou espacial, gerando conexões causais ilusórias. Indução sistemática e dedução lógica só se estruturam nos estágios operatórios."
    },
    {
      id: "des-teoria-piaget-e07",
      difficulty: "facil",
      question: "Nos subestágios sensório-motores de Piaget, qual exemplo contrasta corretamente uma reação circular primária (1–4 meses) e uma reação circular secundária (4–8 meses)?",
      options: [
        "Variar a altura ao soltar blocos (primária) versus sugar reflexamente o seio ao nascer (secundária).",
        "Empilhar copos por ensaio mental (primária) versus procurar um objeto oculto sob três panos (secundária).",
        "Repetir o chupar do próprio polegar (primária) versus sacudir um chocalho para ouvir o som (secundária).",
        "Imitar uma ação vista no dia anterior (primária) versus balbuciar em diálogo com adultos (secundária)."
      ],
      correctIndex: 2,
      explanation: "Para Piaget (1936), reações circulares primárias reproduzem ações prazerosas centradas no próprio corpo do bebê (como sugar o dedo), enquanto reações circulares secundárias voltam-se a repetir efeitos interessantes produzidos em objetos externos (como agitar um chocalho)."
    },
    {
      id: "des-teoria-piaget-e08",
      difficulty: "facil",
      question: "Na prova piagetiana de conservação de número, o examinador alinha duas fileiras de 8 fichas e depois espaça uma delas, deixando-a mais comprida. Como reage tipicamente uma criança pré-operatória de 5 anos?",
      options: [
        "Afirma que há a mesma quantidade, explicando que nenhuma ficha foi acrescentada nem retirada.",
        "Reconta mentalmente por correspondência biunívoca e conclui que o espaço vazio compensa o tamanho.",
        "Declara que a fileira mais curta tem mais fichas porque estão mais concentradas e pesadas.",
        "Declara que a fileira mais comprida tem mais fichas, guiando-se apenas pelo comprimento visual."
      ],
      correctIndex: 3,
      explanation: "Na prova de conservação de número (Piaget & Szeminska, 1941), a criança pré-operatória sofre centração perceptiva no comprimento espacial da fileira, perdendo a correspondência termo a termo. A invariância numérica consolida-se no estágio operatório concreto."
    },
    {
      id: "des-teoria-piaget-e09",
      difficulty: "facil",
      question: "Ao ouvir a pergunta 'Se os seres humanos tivessem um terceiro olho, onde seria melhor colocá-lo e por quê?', um adolescente propõe a palma da mão para espiar por cima de muros e justifica vantagens e riscos. Isso exemplifica o estágio:",
      options: [
        "Operatório formal, capaz de operar logicamente sobre premissas hipotéticas e contrafactuais.",
        "Operatório concreto, restrito à manipulação direta de objetos presentes no campo perceptivo.",
        "Pré-operatório intuitivo, marcado pela confusão animista entre fantasia lúdica e realidade.",
        "Sensório-motor avançado, fundado na combinação prática de esquemas motores imediatos."
      ],
      correctIndex: 0,
      explanation: "Piaget e Inhelder (1966) ressaltam que o estágio operatório formal liberta o pensamento do real concreto, permitindo raciocinar sobre premissas contrafactuais e possíveis. Crianças no operatório concreto tendem a responder de modo literal (por exemplo, 'na testa, entre os outros dois')."
    },
    {
      id: "des-teoria-piaget-e10",
      difficulty: "medio",
      question: "Na dinâmica piagetiana do desenvolvimento, por que uma discrepância moderada — e não extrema — entre um problema novo e os esquemas da criança é a mais produtiva para a aprendizagem?",
      options: [
        "Porque o conflito moderado elimina completamente a assimilação e permite acomodação imediata e definitiva.",
        "Porque sem novidade não há desequilíbrio, e com novidade excessiva a criança não consegue assimilar nem acomodar.",
        "Porque problemas fáceis demais geram decalagem vertical imediata, enquanto problemas extremos bloqueiam os reflexos.",
        "Porque a equilibração majorante ocorre somente quando o adulto resolve o conflito antes de a criança tentar."
      ],
      correctIndex: 1,
      explanation: "Na teoria da equilibração (Piaget, 1975), situações totalmente familiares são assimiladas sem exigir transformação dos esquemas, enquanto desafios excessivamente distantes não encontram esquemas prévios para assimilação. O conflito cognitivo ótimo mobiliza acomodação construtiva."
    },
    {
      id: "des-teoria-piaget-e11",
      difficulty: "medio",
      question: "Aos 10 meses, um bebê afasta propositalmente uma almofada que bloqueia o caminho para alcançar o brinquedo atrás dela. Na sequência dos seis subestágios sensório-motores de Piaget, esse marco revela:",
      options: [
        "O subestágio 1 (exercício dos reflexos), no qual o movimento resulta de automatismos inatos sem meta.",
        "O subestágio 2 (reações circulares primárias), voltado apenas à repetição de sensações corporais isoladas.",
        "O subestágio 4 (coordenação de esquemas secundários), com intencionalidade clara entre meio e fim.",
        "O subestágio 6 (combinação mental), no qual a criança planeja simbolicamente sem manipular o objeto."
      ],
      correctIndex: 2,
      explanation: "Segundo Piaget (1936), no subestágio 4 (cerca de 8 a 12 meses), o bebê coordena dois esquemas secundários distintos — empurrar o obstáculo (meio) para agarrar o brinquedo (fim) — inaugurando condutas genuinamente intencionais."
    },
    {
      id: "des-teoria-piaget-e12",
      difficulty: "medio",
      question: "Na famosa observação de Piaget sobre sua filha Lucienne (18 meses), ao tentar retirar uma corrente de uma caixa de fósforos entreaberta, ela abre e fecha a própria boca cada vez mais antes de alargar a fenda com o dedo. Isso ilustra o:",
      options: [
        "Subestágio 3 sensório-motor, pois repete acidentalmente um gesto vocal sem compreender a caixa.",
        "Subestágio 5 sensório-motor, pois descobre a abertura apenas por tentativas motoras aleatórias sucessivas.",
        "Estágio operatório concreto, pois aplica reversibilidade lógica sobre volumes geométricos simples.",
        "Subestágio 6 sensório-motor, com invenção de meios novos por combinação mental e insight representacional."
      ],
      correctIndex: 3,
      explanation: "Em O Nascimento da Inteligência na Criança (1936), o episódio da caixa de fósforos evidencia o subestágio 6 (18–24 meses): o gesto bucal funciona como suporte simbólico de uma combinação mental interna, superando a mera tentativa e erro motora do subestágio 5."
    },
    {
      id: "des-teoria-piaget-e13",
      difficulty: "medio",
      question: "Em A Psicologia da Criança (1966), Piaget e Inhelder enumeram cinco condutas que emergem quase simultaneamente por volta dos 18–24 meses e atestam a função semiótica (simbólica). Qual opção lista corretamente essas manifestações?",
      options: [
        "Imitação diferida, jogo simbólico, desenho, imagem mental e linguagem evocativa de eventos ausentes.",
        "Reflexo de sucção, reação circular primária, erro A-não-B, conservação de peso e seriação transitiva.",
        "Conservação numérica, inclusão de classes, lógica proposicional, grupo INRC e controle de variáveis.",
        "Moral autônoma, sanção por reciprocidade, justiça imanente, abstração empírica e decalagem horizontal."
      ],
      correctIndex: 0,
      explanation: "Piaget e Inhelder (1966) mostram que a função semiótica não se reduz à linguagem: ela engloba imitação diferida, jogo simbólico, desenho (imagem gráfica), imagem mental interiorizada e linguagem evocativa — todas baseadas na diferenciação entre significante e significado."
    },
    {
      id: "des-teoria-piaget-e14",
      difficulty: "medio",
      question: "Ao receber dez varetas de comprimentos levemente diferentes para ordenar da menor à maior, uma criança de 8 anos escolhe sempre a menor dentre as restantes e insere uma nova vareta no ponto exato. O que essa estratégia operatória demonstra?",
      options: [
        "Tentativa e erro intuitiva, na qual a criança alinha apenas as pontas superiores ignorando a base.",
        "Seriação operatória reversível, compreendendo que um elemento é simultaneamente maior que um e menor que outro.",
        "Centração perceptiva, pois ela compara apenas pares isolados de varetas sem coordenar o conjunto total.",
        "Raciocínio combinatório formal, pois constrói todas as permutações matemáticas possíveis das dez peças."
      ],
      correctIndex: 1,
      explanation: "Na prova de seriação (Piaget & Szeminska, 1941), crianças pré-operatórias formam pares ou séries empíricas por tentativa e erro. No operatório concreto, a reversibilidade permite conceber cada bastão como maior que os anteriores e menor que os seguintes ao mesmo tempo."
    },
    {
      id: "des-teoria-piaget-e15",
      difficulty: "medio",
      question: "Em A Linguagem e o Pensamento da Criança (1923), como Jean Piaget interpretou o 'monólogo coletivo' observado quando crianças de 4 anos falam em voz alta lado a lado sem responder realmente umas às outras?",
      options: [
        "Como um recurso planejador que se interiorizará integralmente para formar o pensamento verbal adulto.",
        "Como uma falha auditiva temporária típica da transição entre o estágio sensório-motor e o escolar.",
        "Como expressão do egocentrismo pré-operatório, que tende a declinar conforme avança a descentração social.",
        "Como prova de que a linguagem social precede e determina estruturalmente todas as operações lógicas."
      ],
      correctIndex: 2,
      explanation: "Na formulação clássica de Piaget (1923), a fala egocêntrica (repetição, monólogo e monólogo coletivo) reflete a dificuldade pré-operatória de adotar a perspectiva do interlocutor, diminuindo progressivamente à medida que a cooperação entre pares promove a descentração."
    },
    {
      id: "des-teoria-piaget-e16",
      difficulty: "medio",
      question: "Retomando os estágios do desenho infantil de Georges-Henri Luquet, Piaget observa que crianças de cerca de 5 a 7 anos desenham um bebê visível dentro da barriga da mãe ou os dois olhos de um rosto visto de perfil. Essa etapa denomina-se:",
      options: [
        "Realismo fortuito, em que a criança só reconhece alguma semelhança depois de rabiscar ao acaso.",
        "Realismo visual, em que a criança respeita rigorosamente a perspectiva óptica e as proporções reais.",
        "Realismo falhado, em que a intenção existe, mas falta coordenação motora para unir as partes do corpo.",
        "Realismo intelectual, em que a criança desenha o que sabe existir no objeto, e não apenas o que vê."
      ],
      correctIndex: 3,
      explanation: "Piaget e Inhelder (1966) incorporam a tipologia de Luquet destacando o realismo intelectual (cerca de 5–8 anos): mediante transparências e rebatimentos, a criança representa todos os atributos conceituais conhecidos do objeto, evoluindo só depois ao realismo visual."
    },
    {
      id: "des-teoria-piaget-e17",
      difficulty: "medio",
      question: "Na prova dos líquidos incolores (Piaget & Inhelder, 1955), quatro frascos contêm substâncias que, em certa combinação, produzem cor amarela ao reagir com um indicador. O que caracteriza o desempenho operatório formal nessa tarefa?",
      options: [
        "Construir sistematicamente todas as combinações de dois, três e quatro frascos até isolar os reagentes exatos.",
        "Misturar aleatoriamente pares isolados de frascos e desistir quando a primeira tentativa não muda de cor.",
        "Concluir por intuição visual que o frasco mais cheio contém o elemento responsável pela coloração amarela.",
        "Despejar todos os frascos juntos de uma só vez e considerar a tarefa resolvida sem testar subconjuntos."
      ],
      correctIndex: 0,
      explanation: "Em Da Lógica da Criança à Lógica do Adolescente (1955), Inhelder e Piaget demonstram que crianças no operatório concreto testam combinações incompletas ou ao acaso, enquanto adolescentes no operatório formal organizam uma matriz combinatória exaustiva."
    },
    {
      id: "des-teoria-piaget-e18",
      difficulty: "medio",
      question: "Em O Juízo Moral na Criança (1932), Piaget narra duas histórias: João quebra 15 xícaras sem querer ao abrir uma porta; Henrique quebra 1 xícara tentando pegar geleia escondido. Como julga tipicamente uma criança em moral heterônoma?",
      options: [
        "Julga Henrique mais culpado, pois agiu com má intenção e desobediência deliberada.",
        "Julga João mais culpado, pois avalia pela gravidade material do dano (responsabilidade objetiva).",
        "Julga ambos igualmente inocentes, pois considera que acidentes domésticos não envolvem regras.",
        "Propõe que ambos trabalhem juntos para consertar as xícaras por meio de sanção por reciprocidade."
      ],
      correctIndex: 1,
      explanation: "Na fase de realismo moral (heteronomia), prevalece a responsabilidade objetiva: a criança mede a culpa pelo volume visível do prejuízo material (15 xícaras > 1 xícara). Somente na moral autônoma a intencionalidade (responsabilidade subjetiva) passa a predominar."
    },
    {
      id: "des-teoria-piaget-e19",
      difficulty: "dificil",
      question: "Na prova da balança de braços (Inhelder & Piaget, 1955), o adolescente descobre que aumentar o peso em um lado pode ser anulado retirando o mesmo peso ou compensado afastando o peso menor no braço oposto. Qual estrutura formal integra essas operações?",
      options: [
        "O agrupamento aditivo simples de classes hierárquicas, próprio do estágio operatório concreto.",
        "O grupo prático de deslocamentos sensório-motores, restrito a trajetórias físicas no espaço próximo.",
        "O grupo INRC (Identidade, Negação, Reciprocidade e Correlatividade), que unifica inversão e reciprocidade.",
        "A abstração empírica proporcional, obtida pela memorização direta das marcações numéricas da régua."
      ],
      correctIndex: 2,
      explanation: "Para Piaget e Inhelder (1955), o estágio operatório formal sintetiza num único sistema — o grupo quaternário INRC — as duas reversibilidades que operavam separadas no concreto (inversão/negação e reciprocidade/compensação), viabilizando a noção de proporcionalidade."
    },
    {
      id: "des-teoria-piaget-e20",
      difficulty: "dificil",
      question: "Em A Equilibração das Estruturas Cognitivas (1975), Piaget descreve três níveis de compensação frente a perturbações (condutas alfa, beta e gama). O que caracteriza respectivamente uma conduta alfa e uma conduta gama?",
      options: [
        "Alfa antecipa variações possíveis no sistema; gama ignora ou deforma o fato perturbador para manter o esquema.",
        "Alfa aplica sempre o raciocínio combinatório; gama reduz a perturbação a reflexos sensório-motores automáticos.",
        "Alfa modifica o esquema integrando o conflito parcialmente; gama nega a existência de qualquer contradição.",
        "Alfa ignora ou neutraliza a perturbação sem mudar o esquema; gama antecipa transformações como variações internas."
      ],
      correctIndex: 3,
      explanation: "Em Piaget (1975), reações alfa evitam ou deformam a perturbação para proteger o esquema; reações beta incorporam a perturbação reformulando localmente o sistema; reações gama representam o nível mais elevado, antecipando possíveis perturbações dentro de um sistema reversível."
    },
    {
      id: "des-teoria-piaget-e21",
      difficulty: "dificil",
      question: "Na epistemologia genética piagetiana (e em desdobramentos de Constance Kamii), como se distinguem as fontes do conhecimento físico, do conhecimento lógico-matemático e do conhecimento social?",
      options: [
        "Físico vem das propriedades dos objetos; lógico-matemático das relações criadas pelo sujeito; social das convenções.",
        "Físico vem da transmissão verbal escolar; lógico-matemático da percepção visual; social da maturação genética.",
        "Todos os três derivam igualmente da cópia sensorial direta do ambiente externo registrada pela memória.",
        "Físico e lógico-matemático são convenções culturais arbitrárias, enquanto apenas o social nasce da ação."
      ],
      correctIndex: 0,
      explanation: "Piaget distingue três tipos de conhecimento segundo sua fonte principal: o conhecimento físico provém da observação das reações dos objetos (abstração empírica), o lógico-matemático constrói-se internamente pelas coordenações de ações (abstração reflexionante) e o social depende de convenções culturais."
    },
    {
      id: "des-teoria-piaget-e22",
      difficulty: "dificil",
      question: "Por que Jean Piaget define sua Epistemologia Genética como um interacionismo construtivista que supera simultaneamente o empirismo e o apriorismo (inatismo)?",
      options: [
        "Porque afirma que as categorias lógicas já nascem prontas no genoma, precisando apenas de estímulos para disparar.",
        "Porque rejeita tanto a cópia passiva do real quanto estruturas inatas prontas, situando a gênese na ação sujeito-objeto.",
        "Porque defende que o sujeito constrói o conhecimento apenas por transmissão verbal independente da experiência prática.",
        "Porque substitui o papel da biologia pelo condicionamento operante na explicação de todos os estágios lógicos."
      ],
      correctIndex: 1,
      explanation: "Em A Epistemologia Genética (1970), Piaget critica o empirismo (conhecimento como cópia passiva dos objetos) e o apriorismo/inatismo (estruturas pré-formadas), defendendo que sujeito e objeto se constroem mutuamente pela ação transformadora e pela equilibração."
    },
    {
      id: "des-teoria-piaget-e23",
      difficulty: "dificil",
      question: "Em Da Lógica da Criança à Lógica do Adolescente (1955), como Inhelder e Piaget caracterizam o 'egocentrismo metafísico' próprio do início do estágio operatório formal e o que favorece sua descentração?",
      options: [
        "Incapacidade de distinguir pontos de vista espaciais em maquetes, superada pela conservação de comprimento.",
        "Atribuição de vida a astros e fenômenos climáticos, superada pela escolarização formal no ensino fundamental.",
        "Crença na onipotência das próprias teorias abstratas para reformar o mundo, descentrada pelo trabalho e vida social.",
        "Recusa afetiva de conviver com pares da mesma idade, superada exclusivamente pela maturação hormonal tardia."
      ],
      correctIndex: 2,
      explanation: "Piaget e Inhelder (1955) apontam que cada grande aquisição inaugura uma forma nova de egocentrismo: no operatório formal, o adolescente superestima o poder transformador de suas construções ideológicas até descentrar-se pelo confronto com a realidade profissional e a cooperação adulta."
    },
    {
      id: "des-teoria-piaget-e24",
      difficulty: "dificil",
      question: "Em A Tomada de Consciência (1974), Piaget observou que crianças conseguem acertar um alvo com uma funda giratória muito antes de explicar corretamente em que ponto soltam o barbante. O que esse achado demonstra?",
      options: [
        "Que a explicação verbal teórica sempre antecede e comanda a coordenação motora bem-sucedida.",
        "Que o êxito prático ('fazer') precede a conceituação consciente ('compreender'), reconstruída da periferia ao centro.",
        "Que a tomada de consciência ocorre automaticamente como simples iluminação perceptiva do gesto motor.",
        "Que crianças abaixo de 12 anos não conseguem aprender tarefas motoras sem instrução formal explícita."
      ],
      correctIndex: 1,
      explanation: "Em A Tomada de Consciência (1974) e Fazer e Compreender (1974), Piaget demonstra que a ação eficaz precede a compreensão conceitual: a tomada de consciência não é mera iluminação, mas uma reconstrução ativa que parte da periferia (metas e resultados) rumo aos mecanismos internos."
    },
    {
      id: "des-teoria-piaget-e25",
      difficulty: "dificil",
      question: "Na distinção piagetiana entre decalagem horizontal e decalagem vertical, qual exemplo ilustra com precisão uma 'decalagem vertical'?",
      options: [
        "Dominar a conservação de massa aos 7 anos e a conservação de peso apenas aos 9 anos no operatório concreto.",
        "Classificar flores por cor antes de classificar animais domésticos dentro do mesmo nível operatório.",
        "Diferenciar o ritmo de aquisição da leitura entre duas crianças da mesma idade em escolas distintas.",
        "Reconstruir no plano representacional/operatório o grupo de deslocamentos espaciais já dominado em ação no sensório-motor."
      ],
      correctIndex: 3,
      explanation: "Enquanto o décalage horizontal refere-se à aplicação defasada de uma mesma operação a conteúdos diferentes dentro de um mesmo estágio (massa, peso, volume), o décalage vertical designa a reconstrução de uma estrutura análoga em um nível superior (da ação prática à representação mental)."
    },
    {
      id: "des-teoria-piaget-e26",
      difficulty: "dificil",
      question: "Em seu curso Inteligência e Afetividade (1954), como Jean Piaget concebe a relação funcional entre a dimensão afetiva e a dimensão cognitiva nas condutas humanas?",
      options: [
        "São indissociáveis: a afetividade fornece a energética (interesse e valor), enquanto a cognição fornece a estrutura.",
        "A afetividade atua como causa estrutural exclusiva das operações lógicas, determinando a sequência dos estágios.",
        "A inteligência opera de forma completamente isolada dos afetos após o desaparecimento do egocentrismo infantil.",
        "Os sentimentos criam novas operações matemáticas diretamente, dispensando a equilibração cognitiva."
      ],
      correctIndex: 0,
      explanation: "Para Piaget (1954), não existe conduta puramente cognitiva nem puramente afetiva: a afetividade funciona como a 'energética' (fornecendo motivação, aceleração ou bloqueio e escalas de valores), enquanto a inteligência constitui a 'estrutura' das ações, sem que uma crie diretamente a outra."
    }
  ]);

  add("des-teoria-vygotsky", [
    {
      id: "des-teoria-vygotsky-e01",
      difficulty: "facil",
      question: "Uma aluna de 7 anos resolve sozinha adições simples com dezenas, mas só consegue resolver problemas de subtração com reserva quando a professora oferece perguntas norteadoras e material dourado. Na teoria de Vygotsky, esses dois desempenhos correspondem, respectivamente, aos níveis de desenvolvimento:",
      options: [
        "Potencial (o que faz sozinha) e real (o que realiza apenas com auxílio externo).",
        "Real (o que já domina de forma autônoma) e potencial (o que realiza com mediação).",
        "Elementar (funções biológicas inatas) e superior (reflexos condicionados escolares).",
        "Sensório-motor (ação prática imediata) e formal (abstração proposicional pura)."
      ],
      correctIndex: 1,
      explanation: "Em A Formação Social da Mente (1978), Vygotsky define o nível de desenvolvimento real como o conjunto de ciclos já completados (execução independente) e o nível potencial como aquilo que o sujeito realiza com assistência. A distância entre ambos define a ZDP."
    },
    {
      id: "des-teoria-vygotsky-e02",
      difficulty: "facil",
      question: "Dar um nó no lenço, fazer um entalhe em um bastão ou anotar compromissos em uma agenda para não esquecê-los ilustra qual conceito fundamental da teoria histórico-cultural de Lev Vygotsky?",
      options: [
        "Memória natural imediata, de caráter exclusivamente biológico e compartilhada com outros animais.",
        "Condicionamento clássico de segunda ordem, produzido por pareamento mecânico de estímulos.",
        "Acomodação sensório-motora, voltada a restaurar o equilíbrio orgânico sem recursos culturais.",
        "Memória mediada por signos externos, forma culturalmente organizada de função psicológica superior."
      ],
      correctIndex: 3,
      explanation: "Vygotsky (1978) utilizou o exemplo clássico do nó no lenço e das marcas em madeira para mostrar como o ser humano cria estímulos artificiais (signos) para controlar ativamente sua própria memória, superando os limites biológicos da memória natural imediata."
    },
    {
      id: "des-teoria-vygotsky-e03",
      difficulty: "facil",
      question: "Segundo Lev Vygotsky, qual é o destino evolutivo da 'fala egocêntrica' (fala privada em voz alta) que a criança pequena utiliza enquanto brinca ou enfrenta um desafio?",
      options: [
        "Ela desaparece definitivamente por volta dos 7 anos, sem deixar função psicológica relevante.",
        "Ela regressa ao balbucio pré-linguístico sempre que a criança ingressa no ambiente escolar.",
        "Ela não se extingue, mas se interioriza progressivamente para constituir a fala interior autorreguladora.",
        "Ela transforma-se em monólogo coletivo permanente, bloqueando a comunicação social na idade adulta."
      ],
      correctIndex: 2,
      explanation: "Em Pensamento e Linguagem (1934), Vygotsky contrapôs-se à hipótese inicial de Piaget ao demonstrar que a fala egocêntrica não morre com a socialização: ela 'mergulha no subterrâneo', tornando-se fala interior voltada ao planejamento e à autorregulação do pensamento."
    },
    {
      id: "des-teoria-vygotsky-e04",
      difficulty: "facil",
      question: "Por que Lev Vygotsky afirmou que o 'único bom ensino é aquele que se adianta ao desenvolvimento'?",
      options: [
        "Porque o ensino eficaz deve operar na Zona de Desenvolvimento Proximal, despertando funções ainda em maturação.",
        "Porque o professor deve restringir as atividades apenas ao nível real que a criança já domina sem esforço.",
        "Porque a escola deve aguardar o término completo da maturação biológica antes de apresentar conteúdos novos.",
        "Porque acelerar mecanicamente a memorização de fórmulas substitui a necessidade de mediação interpessoal."
      ],
      correctIndex: 0,
      explanation: "Em A Formação Social da Mente (1978), Vygotsky sustenta que orientar a instrução para o nível já consolidado é ineficaz do ponto de vista desenvolvimental. O bom ensino atua na ZDP, impulsionando processos internos que amadurecem justamente graças à aprendizagem mediada."
    },
    {
      id: "des-teoria-vygotsky-e05",
      difficulty: "facil",
      question: "Na concepção vygotskiana de Zona de Desenvolvimento Proximal (ZDP), quem pode exercer legitimamente o papel de mediador capaz de impulsionar o nível potencial de uma criança?",
      options: [
        "Exclusivamente professores licenciados atuando dentro de salas de aula formais e padronizadas.",
        "Apenas os genitores biológicos durante os primeiros vinte e quatro meses de vida do bebê.",
        "Somente a própria criança em isolamento, evitando qualquer interferência social em suas descobertas.",
        "Tanto adultos quanto pares (colegas) mais experientes na tarefa específica, por meio de colaboração."
      ],
      correctIndex: 3,
      explanation: "Vygotsky (1978) definiu explicitamente o nível potencial como a solução de problemas 'sob a orientação de um adulto ou em colaboração com companheiros mais capazes'. Assim, interações cooperativas entre pares com diferentes domínios também criam ZDPs férteis."
    },
    {
      id: "des-teoria-vygotsky-e06",
      difficulty: "facil",
      question: "Um carpinteiro utiliza um serrote para cortar uma tábua e consulta uma planta desenhada com medidas para orientar onde fazer cada corte. Na tipologia mediacional de Vygotsky, o serrote e a planta são, respectivamente:",
      options: [
        "Um signo (orientado para transformar a matéria física) e um instrumento (orientado para regular a mente).",
        "Um instrumento técnico (voltado à ação sobre o objeto) e um signo (voltado à regulação da atividade mental).",
        "Dois estímulos naturais incondicionados pertencentes às funções psicológicas elementares humanas.",
        "Dois esquemas sensório-motores inatos independentes da transmissão histórico-cultural do trabalho."
      ],
      correctIndex: 1,
      explanation: "Em A Formação Social da Mente (1978), Vygotsky ressalta que instrumentos (ferramentas) são orientados externamente para modificar objetos da natureza, enquanto signos (linguagem, diagramas, números) são orientados internamente para guiar a própria conduta e o pensamento."
    },
    {
      id: "des-teoria-vygotsky-e07",
      difficulty: "facil",
      question: "Ao afirmar que, no brincar de faz de conta, a criança comporta-se 'uma cabeça acima de si mesma', o que Lev Vygotsky quis destacar sobre a atividade lúdica?",
      options: [
        "Que o brincar cria uma ZDP na qual a criança atua acima de sua idade média e controla impulsos por regras.",
        "Que o brincar serve apenas para extravasar excesso de energia motora sem impacto sobre o pensamento.",
        "Que a criança no faz de conta abandona toda regra social e age sob satisfação impulsiva irrestrita.",
        "Que a brincadeira simbólica retarda o ingresso escolar por afastar a criança da realidade concreta."
      ],
      correctIndex: 0,
      explanation: "Para Vygotsky (1978), o brincar é fonte primordial de desenvolvimento pré-escolar: ao assumir papéis imaginários ('ser a médica' ou 'o bombeiro'), a criança submete seus desejos imediatos às regras do papel, criando uma Zona de Desenvolvimento Proximal."
    },
    {
      id: "des-teoria-vygotsky-e08",
      difficulty: "facil",
      question: "Um bebê vira imediatamente a cabeça ao ouvir uma porta bater forte; anos depois, na escola, decide ignorar o barulho do pátio e sublinha frases para manter o foco na leitura. Em Vygotsky, essa transição ilustra a passagem da:",
      options: [
        "Atenção voluntária inata para a atenção reflexa culturalmente condicionada.",
        "Atenção involuntária (função elementar) para a atenção voluntária mediada (função superior).",
        "Memória mediada por signos para a percepção sincrética puramente biológica.",
        "Fala interior predicativa para a fala pré-intelectual baseada em reflexos auditivos."
      ],
      correctIndex: 1,
      explanation: "Na psicologia histórico-cultural, a atenção involuntária responde automaticamente a estímulos salientes do ambiente (função elementar). Mediante signos externos e instruções sociais internalizadas, emerge a atenção voluntária, intencional e autorregulada (função superior)."
    },
    {
      id: "des-teoria-vygotsky-e09",
      difficulty: "facil",
      question: "Inicialmente, um pai orienta em voz alta o passo a passo para a filha de 4 anos amarrar os sapatos; meses depois, ela própria sussurra as instruções para si mesma e consegue fazê-lo sozinha. Esse percurso exemplifica:",
      options: [
        "A extinção do comportamento verbal por ausência de reforçamento contínuo externo.",
        "A passagem do nível potencial para o nível sensório-motor por maturação reflexa.",
        "A Lei Genética Geral do Desenvolvimento Cultural: do plano interpsicológico ao intrapsicológico.",
        "O predomínio definitivo da assimilação deformante sobre a acomodação lógica infantil."
      ],
      correctIndex: 2,
      explanation: "Segundo a Lei Genética Geral de Vygotsky (1978), toda função psicológica superior aparece duas vezes: primeiro no plano social, entre pessoas (interpsicológico), e depois no interior da própria criança (intrapsicológico), mediante internalização ativa."
    },
    {
      id: "des-teoria-vygotsky-e10",
      difficulty: "medio",
      question: "Em sua metáfora botânica sobre a avaliação do desenvolvimento infantil, Lev Vygotsky contrastou os 'frutos' com os 'botões ou flores' do desenvolvimento. O que representam esses dois termos, respectivamente?",
      options: [
        "Os frutos são as funções em maturação na ZDP; os botões são as habilidades já consolidadas no nível real.",
        "Os frutos são os reflexos biológicos neonatais; os botões são os conhecimentos transmitidos só na adolescência.",
        "Os frutos são os conceitos científicos escolares; os botões são os erros perceptivos da idade pré-escolar.",
        "Os frutos são ciclos já completados (nível real); os botões são funções em amadurecimento (ZDP)."
      ],
      correctIndex: 3,
      explanation: "Vygotsky (1978) argumentou que testes psicométricos tradicionais medem apenas os 'frutos' (o que a criança já faz sozinha). A ZDP permite identificar os 'botões' e 'flores' — funções em estado embrionário que amadurecerão amanhã, oferecendo valor prospectivo ao ensino."
    },
    {
      id: "des-teoria-vygotsky-e11",
      difficulty: "medio",
      question: "Duas crianças de 8 anos obtêm exatamente a mesma pontuação (idade mental de 8 anos) em um teste estático. Porém, ao receberem pistas padronizadas, a primeira resolve itens de 9 anos e a segunda resolve itens de 12 anos. Segundo Vygotsky, o que essa diferença revela?",
      options: [
        "Que ambas possuem exatamente o mesmo potencial educacional e devem receber o mesmo ritmo didático.",
        "Que a segunda criança apresenta uma ZDP mais ampla no domínio avaliado, indicando dinâmicas distintas de aprendizagem.",
        "Que o teste estático foi mal corrigido, pois o auxílio do examinador invalida qualquer inferência psicológica.",
        "Que a primeira criança sofre de deficiência primária irreversível nas funções psicológicas elementares."
      ],
      correctIndex: 1,
      explanation: "Este é o exemplo clássico utilizado por Vygotsky (1978) para fundamentar a avaliação dinâmica: níveis reais idênticos podem ocultar ZDPs muito diferentes. Avaliar a resposta à mediação revela o curso dinâmico do desenvolvimento iminente, não apenas o passado consolidado."
    },
    {
      id: "des-teoria-vygotsky-e12",
      difficulty: "medio",
      question: "Como Lev Vygotsky reinterpreta o papel da 'imitação' na aprendizagem infantil, distanciando-se da visão de cópia mecânica?",
      options: [
        "A criança consegue imitar com sentido apenas ações situadas dentro de sua Zona de Desenvolvimento Proximal.",
        "A criança é capaz de imitar qualquer operação lógica de adultos, independentemente de seu nível atual.",
        "A imitação limita-se aos reflexos motores do primeiro ano e perde utilidade após a aquisição da fala.",
        "A imitação bloqueia a formação de conceitos científicos ao substituir a criatividade pela repetição cega."
      ],
      correctIndex: 0,
      explanation: "Em Pensamento e Linguagem (1934), Vygotsky enfatiza que a imitação humana não é adestramento mecânico: uma criança não imita cálculo diferencial se não possui pré-requisitos próximos. Ela só imita compreensivamente o que jaz em sua ZDP, sendo a imitação motor da aprendizagem."
    },
    {
      id: "des-teoria-vygotsky-e13",
      difficulty: "medio",
      question: "No conceito de andaime (scaffolding), formulado por Wood, Bruner e Ross (1976) em sintonia com a ZDP de Vygotsky, qual característica é indispensável para que o apoio do mediador promova autonomia genuína?",
      options: [
        "Manter o mesmo nível máximo de instrução passo a passo durante todo o ano letivo para evitar erros.",
        "Abandonar a criança à própria sorte desde o início para que descubra o procedimento sem pistas.",
        "Ajustar dinamicamente o suporte à resposta do aprendiz e retirá-lo gradualmente conforme cresce a competência.",
        "Executar integralmente as partes difíceis da tarefa no lugar da criança para garantir um produto perfeito."
      ],
      correctIndex: 2,
      explanation: "Wood, Bruner e Ross (1976) definem o scaffolding como um suporte contingente e temporário: o mediador oferece estrutura quando a criança precisa e realiza a retirada gradual (fading) à medida que ela assume o controle, transferindo progressivamente a responsabilidade."
    },
    {
      id: "des-teoria-vygotsky-e14",
      difficulty: "medio",
      question: "Em seus estudos sobre a pré-história da linguagem escrita, por que Lev Vygotsky considera a escrita uma função psicológica superior muito mais abstrata do que a fala oral cotidiana?",
      options: [
        "Porque a escrita deriva diretamente de reflexos inatos de preensão, dispensando mediação cultural.",
        "Porque a escrita reproduz fielmente a entonação vocal e exige sempre a presença física do interlocutor.",
        "Porque a criança aprende a escrever antes de desenvolver gestos, desenhos ou brincadeiras simbólicas.",
        "Porque exige simbolismo de segunda ordem, interlocutor ausente e tomada de consciência deliberada da língua."
      ],
      correctIndex: 3,
      explanation: "Em A Formação Social da Mente (1978) e Pensamento e Linguagem (1934), Vygotsky destaca que a escrita prescinde do interlocutor presente e da entonação imediata, nasce inicialmente como simbolismo de segunda ordem (signos escritos representando palavras faladas) e demanda alto grau de abstração e intencionalidade."
    },
    {
      id: "des-teoria-vygotsky-e15",
      difficulty: "medio",
      question: "Ao revisar teorias sobre a relação entre desenvolvimento e aprendizagem, Vygotsky criticou três concepções predominantes de sua época. Qual contraste caracteriza a posição original vygotskiana frente a elas?",
      options: [
        "Diferente de ver o desenvolvimento como pré-requisito isolado ou idêntico ao treino, propõe que a aprendizagem impulsiona o desenvolvimento.",
        "Diferente dos behavioristas, defende que o desenvolvimento biológico antecede e limita estritamente qualquer aprendizagem escolar.",
        "Assim como Thorndike, reduz integralmente o desenvolvimento cognitivo à soma acumulativa de hábitos aprendidos.",
        "Propõe que desenvolvimento e aprendizagem correm em trilhos paralelos independentes, sem influência mútua real."
      ],
      correctIndex: 0,
      explanation: "Em A Formação Social da Mente (1978), Vygotsky discute três teses clássicas (independência/precedência maturacional, identidade entre ambos e dualismo de Koffka) e formula sua tese própria: aprendizagem e desenvolvimento não coincidem, mas a aprendizagem bem organizada precede e puxa o desenvolvimento."
    },
    {
      id: "des-teoria-vygotsky-e16",
      difficulty: "medio",
      question: "Em Pensamento e Linguagem (1934), como se articulam as direções evolutivas dos 'conceitos espontâneos' (cotidianos) e dos 'conceitos científicos' (escolares)?",
      options: [
        "Os conceitos científicos substituem e apagam os conceitos espontâneos, pois ambos são logicamente incompatíveis.",
        "Os espontâneos crescem 'de baixo para cima' (do vivido à generalização) e os científicos 'de cima para baixo' (do sistema ao concreto).",
        "Os espontâneos nascem de definições verbais formais, enquanto os científicos emergem sem mediação sistemática.",
        "Ambos progridem isoladamente até o final da adolescência, quando finalmente passam a interagir no trabalho."
      ],
      correctIndex: 1,
      explanation: "Vygotsky (1934) mostrou que os conceitos espontâneos são ricos em experiência concreta mas pouco conscientes e assistemáticos ('de baixo para cima'), enquanto os científicos partem de sistemas verbais hierárquicos ('de cima para baixo') e ganham carne ao encontrar os cotidianos."
    },
    {
      id: "des-teoria-vygotsky-e17",
      difficulty: "medio",
      question: "Nos estudos empíricos de Vygotsky e colaboradores sobre a evolução funcional da fala privada na resolução de tarefas (como desenhar), qual mudança temporal crucial ocorre entre os 3 e os 6 anos?",
      options: [
        "A fala privada deixa de existir completamente assim que a criança aprende a segurar o lápis com firmeza.",
        "A fala privada passa de uma função planejadora antecipatória para uma simples narração posterior ao erro.",
        "A fala privada desloca-se do final ou curso da ação (descritiva) para o início da atividade (função planejadora).",
        "A fala privada transforma-se em leitura silenciosa automática sem passar por qualquer fase intermediária."
      ],
      correctIndex: 2,
      explanation: "Em A Formação Social da Mente (1978), Vygotsky relata que inicialmente a fala acompanha ou comenta o que a criança já desenhou; em seguida, migra para o ponto de partida da ação, assumindo função planejadora que guia e organiza antecipadamente o comportamento."
    },
    {
      id: "des-teoria-vygotsky-e18",
      difficulty: "medio",
      question: "Em sua teoria da periodização do desenvolvimento infantil (estudos tardios), como Lev Vygotsky caracteriza o papel das 'crises de desenvolvimento' (por exemplo, a crise dos 3 anos ou dos 7 anos)?",
      options: [
        "Como desvios patológicos causados por falhas educativas que devem ser suprimidos por disciplina rígida.",
        "Como pausas evolutivas nas quais nenhuma mudança psicológica ocorre até o retorno da calmaria afetiva.",
        "Como simples reflexos hormonais pré-programados que independem da relação social da criança com o meio.",
        "Como pontos de virada normativos em que muda a situação social de desenvolvimento e emergem neoformações."
      ],
      correctIndex: 3,
      explanation: "Na periodização vygotskiana (Obras Escolhidas, Tomo IV), períodos estáveis alternam-se com períodos críticos (crise do nascimento, 1, 3, 7 e 13 anos). Tais crises expressam contradições entre novas capacidades da criança e sua antiga posição social, gerando neoformações psicológicas."
    },
    {
      id: "des-teoria-vygotsky-e19",
      difficulty: "dificil",
      question: "Na metodologia histórico-cultural formulada por Vygotsky (e sistematizada por Wertsch, 1985), o psiquismo humano é compreendido na interseção de quatro planos genéticos. Quais são eles?",
      options: [
        "Filogênese (espécie), sociogênese (história cultural), ontogênese (indivíduo) e microgênese (processos locais).",
        "Microssistema, mesossistema, exossistema e macrossistema, organizados em círculos ecológicos concêntricos.",
        "Sensório-motor, pré-operatório, operatório concreto e operatório formal, em sequência invariante universal.",
        "Impulsivo-emocional, projetivo, personalismo e categorial, regidos pela alternância tônico-postural."
      ],
      correctIndex: 0,
      explanation: "A análise genética vygotskiana integra quatro domínios temporais: filogênese (evolução da espécie), sociogênese/história cultural (criação de signos e ferramentas), ontogênese (trajetória do indivíduo) e microgênese (construção de um ato psicológico específico em tempo curto)."
    },
    {
      id: "des-teoria-vygotsky-e20",
      difficulty: "dificil",
      question: "No capítulo inicial de Pensamento e Linguagem (1934), Vygotsky usa a metáfora química da água (H2O) para defender a 'análise por unidades' contra a 'análise por elementos'. Qual é a unidade mínima do pensamento verbal por ele proposta?",
      options: [
        "O fonema isolado, por ser a menor partícula sonora mensurável na acústica da fala infantil.",
        "O significado da palavra, pois preserva simultaneamente as propriedades do pensamento (generalização) e da fala.",
        "O arco reflexo condicionado, por unificar estímulo ambiental e resposta motora sem apelo à consciência.",
        "O esquema sensório-motor individual, por anteceder historicamente toda interação linguística humana."
      ],
      correctIndex: 1,
      explanation: "Vygotsky (1934) critica decompor o pensamento verbal em pensamento puro e som isolado — tal como decompor água em hidrogênio (que queima) e oxigênio (que alimenta fogo) perde a propriedade de apagar incêndios. O significado da palavra é a unidade mínima que conserva o todo."
    },
    {
      id: "des-teoria-vygotsky-e21",
      difficulty: "dificil",
      question: "No experimento dos blocos de madeira (método de dupla estimulação de Sakharov-Vygotsky), quais são as três grandes etapas da formação de conceitos descritas em Pensamento e Linguagem (1934)?",
      options: [
        "Animismo perceptivo, artificialismo verbal e lógica proposicional combinatória.",
        "Assimilação deformante, inclusão de classes concreta e abstração reflexionante.",
        "Agrupamentos sincréticos, pensamento por complexos (incluindo pseudoconceitos) e conceitos verdadeiros.",
        "Memória natural imediata, atenção voluntária escolar e internalização inconsciente."
      ],
      correctIndex: 2,
      explanation: "Vygotsky (1934) identificou três grandes fases: (1) amontoados sincréticos (laços subjetivos instáveis), (2) pensamento por complexos (ligações concretas e factuais, culminando nos pseudoconceitos que parecem conceitos adultos na aparência) e (3) conceitos verdadeiros (abstração sistemática na adolescência)."
    },
    {
      id: "des-teoria-vygotsky-e22",
      difficulty: "dificil",
      question: "Ao analisar a estrutura singular da fala interior no último capítulo de Pensamento e Linguagem (1934), qual conjunto de características sintáticas e semânticas Lev Vygotsky identificou?",
      options: [
        "Sintaxe gramaticalmente completa, vocabulário expandido e subordinação estrita do sentido ao dicionário.",
        "Repetição fonética literal da fala externa sem abreviações, mantendo sujeito e predicado explícitos.",
        "Ausência total de palavras, operando apenas por imagens sensório-motoras desconectadas da linguagem.",
        "Predicatividade abreviada (omissão do sujeito já conhecido), aglutinação e predomínio do sentido sobre o significado."
      ],
      correctIndex: 3,
      explanation: "Para Vygotsky (1934), a fala interior não é simples 'fala menos som': ela possui organização própria, altamente abreviada e predicativa (pois o sujeito já é sabido por quem pensa), aglutinada e dominada pelo sentido contextual (smysl) sobre o significado dicionarizado (znachenie)."
    },
    {
      id: "des-teoria-vygotsky-e23",
      difficulty: "dificil",
      question: "Na análise vygotskiana do brincar, por que o surgimento da situação imaginária representa uma revolução na relação entre percepção visual e significado na primeira para a segunda infância?",
      options: [
        "Porque o significado se separa do objeto real: a criança passa a agir conforme a ideia (sentido), não presa ao campo visual.",
        "Porque a criança perde a capacidade de reconhecer as propriedades físicas reais dos objetos do ambiente.",
        "Porque a percepção visual torna-se soberana e determina rigidamente qualquer ação motora até a puberdade.",
        "Porque o objeto deixa de ser necessário como pivô desde os doze meses, permitindo abstração verbal pura."
      ],
      correctIndex: 0,
      explanation: "Vygotsky (1978) mostra que, no bebê pequeno, percepção e ação são fundidas (ver uma porta convida a abri-la). Na brincadeira pré-escolar, a relação 'objeto/significado' inverte-se para 'significado/objeto': a ideia de cavalo comanda a ação sobre o cabo de vassoura, libertando o pensamento do campo imediato."
    },
    {
      id: "des-teoria-vygotsky-e24",
      difficulty: "dificil",
      question: "Nos Fundamentos de Defectologia, qual princípio orienta a noção vygotskiana de 'compensação social' (ou supercompensação) no desenvolvimento de crianças surdas, cegas ou com deficiência intelectual?",
      options: [
        "A perda de um órgão sensorial produz automaticamente compensação biológica espontânea sem intervenção cultural.",
        "A cultura pode criar caminhos indiretos e signos alternativos (como Braille ou língua de sinais) para desenvolver funções superiores.",
        "Crianças com deficiência devem permanecer em escolas isoladas e empobrecidas para evitar frustrações cognitivas.",
        "A limitação orgânica primária fixa um teto biológico imutável que torna irrelevante a mediação pedagógica."
      ],
      correctIndex: 1,
      explanation: "Vygotsky rejeitou tanto o fatalismo organicista quanto a ideia mística de compensação sensorial automática. Para ele, a compensação é sobretudo sociocultural: mediante sistemas simbólicos alternativos e participação social rica, alcançam-se as mesmas funções psicológicas superiores por vias distintas."
    },
    {
      id: "des-teoria-vygotsky-e25",
      difficulty: "dificil",
      question: "Em sua conferência sobre sistemas psicológicos (1930), Vygotsky afirmou que 'para a criança pequena, pensar significa recordar; para o adolescente, recordar significa pensar'. Qual tese teórica essa célebre formulação expressa?",
      options: [
        "Que a memória biológica se deteriora drasticamente na adolescência, sendo substituída por raciocínio abstrato.",
        "Que cada função psicológica (memória, atenção, pensamento) evolui de forma estanque e independente das demais.",
        "Que o desenvolvimento reorganiza as relações interfuncionais entre os processos psíquicos ao longo das idades.",
        "Que crianças pequenas não conseguem formar lembranças episódicas até a consolidação da fala escrita escolar."
      ],
      correctIndex: 2,
      explanation: "Para Vygotsky (1930), o cerne do desenvolvimento cultural não é o crescimento isolado de funções separadas, mas a mudança nas conexões interfuncionais: na infância pequena a memória domina o pensamento concreto; na adolescência o pensamento conceitual reestrutura e comanda a memória lógica."
    },
    {
      id: "des-teoria-vygotsky-e26",
      difficulty: "dificil",
      question: "Ao dialogar com a ZDP de Vygotsky a partir de pesquisas transculturais, como o conceito de 'participação guiada' proposto por Barbara Rogoff (1990) amplia a noção de mediação além do modelo escolar tradicional?",
      options: [
        "Restringe a aprendizagem mediada exclusivamente à instrução verbal explícita em sala de aula ocidental.",
        "Rejeita o papel da cultura e atribui a aquisição de habilidades cotidianas apenas à maturação individual.",
        "Substitui a colaboração interpessoal pelo reforçamento individualizado em ambientes laboratoriais controlados.",
        "Inclui formas tácitas e cotidianas de aprendizagem pela observação, engajamento e arranjo cultural das atividades."
      ],
      correctIndex: 3,
      explanation: "Barbara Rogoff (1990), em Apprenticeship in Thinking, expandiu o legado vygotskiano ao mostrar que, em muitas culturas, a mediação não depende só de aulas ou diálogos didáticos explícitos: crianças aprendem por participação guiada em atividades comunitárias, observação atenta e ajustes sutis de rotina."
    }
  ]);

  add("des-teoria-erikson", [
    {
      id: "des-teoria-erikson-e01",
      difficulty: "facil",
      question: "Qual alternativa apresenta, na ordem cronológica exata, as quatro primeiras virtudes básicas do ego propostas por Erik Erikson do 1º ao 4º estágio psicossocial?",
      options: [
        "Esperança, Vontade, Propósito e Competência.",
        "Vontade, Esperança, Competência e Propósito.",
        "Fidelidade, Amor, Cuidado e Sabedoria.",
        "Esperança, Propósito, Fidelidade e Competência."
      ],
      correctIndex: 0,
      explanation: "Na teoria psicossocial de Erikson (1964/1982), cada resolução equilibrada gera uma força do ego: Confiança (Esperança), Autonomia (Vontade), Iniciativa (Propósito) e Produtividade/Diligência (Competência). As quatro virtudes seguintes pertencem da adolescência à velhice."
    },
    {
      id: "des-teoria-erikson-e02",
      difficulty: "facil",
      question: "Nos primeiros meses de vida, um bebê chora quando sente fome ou desconforto e recebe consistentemente acolhimento, alimento e regulação previsível de seus cuidadores. Na teoria de Erik Erikson, essa experiência sustenta:",
      options: [
        "A consolidação precoce da produtividade escolar e da virtude da Competência.",
        "O predomínio da Confiança Básica sobre a Desconfiança, originando a virtude da Esperança.",
        "A resolução imediata da crise de Autonomia versus Vergonha, gerando a virtude da Vontade.",
        "O ingresso antecipado na moratória psicossocial, produzindo a virtude da Fidelidade."
      ],
      correctIndex: 1,
      explanation: "Em Infância e Sociedade (1950), Erikson mostra que a qualidade e a constância do cuidado no 1º estágio (0–18 meses) constroem a confiança básica — tanto no mundo quanto na própria confiabilidade — fazendo emergir a Esperança, base de todas as virtudes futuras."
    },
    {
      id: "des-teoria-erikson-e03",
      difficulty: "facil",
      question: "Uma menina de 5 anos inventa brincadeiras, organiza um 'teatro' com os primos e faz inúmeras perguntas sobre o mundo, mas passa a se retrair e pedir desculpas por tudo após ser ridicularizada pelos adultos sempre que toma a frente. Segundo Erikson, qual crise está em jogo?",
      options: [
        "Autonomia versus Vergonha e Dúvida, típica da transição para o controle esfincteriano.",
        "Produtividade versus Inferioridade, vinculada às exigências formais de alfabetização.",
        "Iniciativa versus Culpa, cuja resolução equilibrada promove a virtude do Propósito.",
        "Identidade versus Confusão de Papéis, centrada na integração ideológica e vocacional."
      ],
      correctIndex: 2,
      explanation: "No 3º estágio de Erikson (cerca de 3 a 6 anos), a criança expande sua capacidade de planejar e empreender metas. Quando suas iniciativas são acolhidas com limites seguros, surge o Propósito; quando são duramente punidas ou ridicularizadas, instala-se culpa paralisante."
    },
    {
      id: "des-teoria-erikson-e04",
      difficulty: "facil",
      question: "Durante o ensino fundamental, um menino de 9 anos compara constantemente suas notas e habilidades esportivas às dos colegas e, após críticas repetidas, conclui que 'não serve para nada' e desiste de aprender coisas novas. Em Erikson, essa vivência retrata:",
      options: [
        "A crise de Iniciativa versus Culpa, marcada pelo medo de punição frente a fantasias infantis.",
        "A estagnação psicossocial, marcada pelo desinteresse em orientar gerações futuras.",
        "O desespero do ego, decorrente da percepção de que já não há tempo para refazer escolhas.",
        "O polo distônico de Inferioridade no 4º estágio (Produtividade versus Inferioridade)."
      ],
      correctIndex: 3,
      explanation: "Na idade escolar (6–12 anos), o 4º estágio de Erikson envolve dominar as ferramentas e competências valorizadas pela cultura. Fracassos crônicos sem apoio pedagógico e afetivo favorecem o sentimento de Inferioridade, prejudicando a virtude da Competência."
    },
    {
      id: "des-teoria-erikson-e05",
      difficulty: "facil",
      question: "Um adolescente de 17 anos participa de um grêmio estudantil, experimenta diferentes estilos culturais e reflete criticamente sobre os valores familiares para construir um projeto de vida próprio. Qual tarefa central de Erikson esse processo expressa?",
      options: [
        "A busca de coerência no 5º estágio (Identidade versus Confusão de Papéis), visando à virtude da Fidelidade.",
        "A superação do isolamento no 6º estágio (Intimidade versus Isolamento), visando à virtude do Amor.",
        "A conquista da autonomia motora no 2º estágio (Autonomia versus Vergonha), visando à virtude da Vontade.",
        "A revisão integrativa da biografia no 8º estágio (Integridade versus Desespero), visando à Sabedoria."
      ],
      correctIndex: 0,
      explanation: "Em Identidade, Juventude e Crise (1968), Erikson situa na adolescência o esforço de sintetizar identificações infantis, habilidades e valores culturais em um senso coerente de quem se é. Da resolução favorável emerge a virtude da Fidelidade."
    },
    {
      id: "des-teoria-erikson-e06",
      difficulty: "facil",
      question: "Uma adulta jovem de 27 anos possui carreira estável, mas encerra abruptamente qualquer relação amorosa ou amizade assim que surge maior proximidade afetiva, temendo 'perder sua individualidade'. Na teoria de Erikson, predomina:",
      options: [
        "A confusão de papéis, própria da adolescência inicial sem definição vocacional.",
        "O polo de Isolamento no 6º estágio (Intimidade versus Isolamento), dificultando a virtude do Amor.",
        "O polo de Desconfiança básica do 1º estágio, independente das tarefas da adultez jovem.",
        "A culpa excessiva do 3º estágio, originada apenas por restrições na idade pré-escolar."
      ],
      correctIndex: 1,
      explanation: "No 6º estágio de Erikson (adultez jovem), intimidade significa a capacidade de fundir a própria identidade com a de outro sem temer perder-se a si mesmo. O medo da entrega mútua leva ao afastamento defensivo (Isolamento), enfraquecendo a virtude do Amor."
    },
    {
      id: "des-teoria-erikson-e07",
      difficulty: "facil",
      question: "Em relação ao 7º estágio psicossocial de Erik Erikson ('Generatividade versus Estagnação', típico da meia-idade), qual afirmação traduz corretamente a amplitude do conceito de generatividade?",
      options: [
        "Restringe-se estritamente à procriação biológica, excluindo pessoas sem filhos de alcançar a virtude do Cuidado.",
        "Define-se pela busca de sucesso financeiro individual e acumulação de bens para conforto próprio na velhice.",
        "Abrange o cuidado e a orientação das próximas gerações pela parentalidade, ensino, mentoria, arte ou serviço social.",
        "Corresponde à retirada serena das atividades produtivas para contemplar exclusivamente as memórias da infância."
      ],
      correctIndex: 2,
      explanation: "Erikson (1950/1982) enfatiza que ter filhos não garante generatividade, assim como não tê-los não impede alcançá-la: a generatividade manifesta-se em toda criação produtiva, transmissão cultural, mentoria e compromisso ético com a continuidade das novas gerações."
    },
    {
      id: "des-teoria-erikson-e08",
      difficulty: "facil",
      question: "Aos 79 anos, um aposentado revisita suas conquistas, erros e perdas com serenidade, aceitando sua trajetória como única e significativa, sem se paralisar pelo arrependimento nem pelo pavor da finitude. Em Erikson, essa postura expressa:",
      options: [
        "Estagnação tardia, pela ausência de novos projetos profissionais voltados à juventude.",
        "Desespero mascarado, pois a aceitação das perdas impede a avaliação crítica da biografia.",
        "Moratória tardia, por adiar indefinidamente um balanço coerente da própria história de vida.",
        "Integridade do Ego, acompanhada pela virtude da Sabedoria no 8º estágio psicossocial."
      ],
      correctIndex: 3,
      explanation: "No 8º estágio de Erikson (Integridade do Ego versus Desespero), a integridade implica aceitar o próprio ciclo de vida como algo que teve de ser, integrando alegrias e falhas. Dela brota a Sabedoria: interesse desapegado pela vida mesmo diante da morte."
    },
    {
      id: "des-teoria-erikson-e09",
      difficulty: "facil",
      question: "Por que Erik Erikson é reconhecido como um dos grandes representantes da Psicologia do Ego pós-freudiana no campo do desenvolvimento humano?",
      options: [
        "Por atribuir ao ego funções ativas de adaptação, síntese identitária e crescimento ao longo de todo o ciclo vital.",
        "Por eliminar completamente a noção de ego da psicanálise, concentrando-se apenas no condicionamento ambiental.",
        "Por limitar o papel do ego a um mediador passivo e fraco atuante somente até a resolução do Complexo de Édipo.",
        "Por substituir o estudo das relações sociais pela análise exclusiva de estágios lógico-matemáticos universais."
      ],
      correctIndex: 0,
      explanation: "Diferentemente da ênfase freudiana clássica nas pulsões do id e no encerramento estrutural na infância/adolescência, Erikson valorizou a força sintética e adaptativa do ego em constante diálogo com a cultura, estendendo o desenvolvimento até a velhice."
    },
    {
      id: "des-teoria-erikson-e10",
      difficulty: "medio",
      question: "Segundo a teoria epigenética de Erik Erikson, o que acontece com uma crise psicossocial anterior — como Confiança Básica ou Identidade — depois que o indivíduo avança para estágios posteriores da vida adulta?",
      options: [
        "Ela permanece definitivamente selada e imutável, não podendo jamais ser reativada nem reparada no futuro.",
        "Ela continua presente em novas formas, podendo ser reativada por eventos vitais e reelaborada posteriormente.",
        "Ela é apagada da estrutura psíquica assim que o estágio seguinte entra em seu período crítico normativo.",
        "Ela regride automaticamente ao primeiro estágio sempre que a pessoa enfrenta um estressor cotidiano leve."
      ],
      correctIndex: 1,
      explanation: "Para Erikson (1950/1982), os oito temas coexistem de algum modo em toda a vida, embora cada um tenha seu momento de ascendência crítica. Uma traição grave ou mudança profissional na adultez pode reabrir questões de confiança ou identidade, oferecendo também chances de reelaboração."
    },
    {
      id: "des-teoria-erikson-e11",
      difficulty: "medio",
      question: "Em sua matriz epigenética, Erikson descreveu a expansão progressiva do 'raio de relações significativas' ao longo dos oito estágios. Qual sequência ilustra corretamente essa ampliação do 1º ao 5º estágio?",
      options: [
        "Escola e vizinhança → cuidador materno → pares adolescentes → família básica → humanidade.",
        "Grupo de pares → parceiro íntimo → figura materna → professores → colegas de trabalho.",
        "Figura materna/cuidador → figuras parentais → família básica → vizinhança e escola → pares e modelos externos.",
        "Humanidade em geral → colegas de trabalho → figuras parentais → escola → cuidador primário."
      ],
      correctIndex: 2,
      explanation: "Em O Ciclo de Vida Completo (1982), Erikson mostra que o horizonte relacional amplia-se gradualmente: cuidador primário (1º), pais (2º), família nuclear/básica (3º), escola e vizinhança (4º), pares e lideranças (5º), parceiros íntimos (6º), trabalho/lar (7º) e humanidade (8º)."
    },
    {
      id: "des-teoria-erikson-e12",
      difficulty: "medio",
      question: "No modelo dos quatro status de identidade de James Marcia (1966), baseado em Erikson, uma jovem de 19 anos decide cursar Medicina exclusivamente para cumprir o sonho dos pais, sem jamais ter explorado outras áreas ou questionado essa escolha. Outro jovem da mesma idade testa cursos, conversa com profissionais e ainda busca sua decisão. Eles ilustram, respectivamente:",
      options: [
        "Moratória (alta exploração, sem compromisso) e Realização de Identidade (alta exploração e compromisso).",
        "Difusão de Identidade (baixa exploração, sem compromisso) e Execução/Outorga (compromisso sem exploração).",
        "Realização de Identidade (compromisso autônomo) e Difusão de Identidade (ausência de metas).",
        "Execução/Outorga ou Foreclosure (compromisso sem exploração) e Moratória (exploração ativa sem compromisso final)."
      ],
      correctIndex: 3,
      explanation: "James Marcia (1966) operacionalizou a teoria eriksoniana cruzando exploração (crise) e compromisso: na Outorga/Foreclosure há compromisso precoce herdado sem exploração pessoal; na Moratória há exploração ativa em andamento sem compromisso consolidado ainda."
    },
    {
      id: "des-teoria-erikson-e13",
      difficulty: "medio",
      question: "Ainda segundo o paradigma de James Marcia (1966) derivado de Erikson, qual contraste diferencia rigorosamente a 'Difusão de Identidade' da 'Realização (Conquista) de Identidade'?",
      options: [
        "Na difusão há ausência tanto de exploração ativa quanto de compromisso; na realização há compromisso após exploração pessoal.",
        "Na difusão o jovem explora intensamente sem se decidir; na realização ele assume o projeto familiar sem questioná-lo.",
        "Na difusão existe compromisso rígido com um único papel; na realização o jovem evita qualquer compromisso duradouro.",
        "Ambas apresentam baixa exploração vocacional, diferindo apenas pelo grau de escolaridade atingido na adolescência."
      ],
      correctIndex: 0,
      explanation: "No modelo de Marcia (1966), a Difusão combina baixa exploração e baixo compromisso (frequentemente acompanhada de apatia ou derivação à deriva), enquanto a Realização/Conquista resulta de um período genuíno de exploração seguido de compromissos pessoais conscientes."
    },
    {
      id: "des-teoria-erikson-e14",
      difficulty: "medio",
      question: "Em Identidade, Juventude e Crise (1968), qual é o significado preciso da virtude da 'Fidelidade', força básica do ego que emerge da resolução favorável do 5º estágio?",
      options: [
        "A obediência inquestionável às tradições familiares sem espaço para crítica pessoal ou autonomia.",
        "A capacidade de sustentar lealdades livremente assumidas a valores, ideais e pessoas apesar de contradições.",
        "A exclusividade afetiva e sexual dentro do casamento, característica exclusiva do 6º estágio psicossocial.",
        "A reprodução exata dos comportamentos do grupo de pares para evitar qualquer conflito interpessoal."
      ],
      correctIndex: 1,
      explanation: "Para Erikson (1964/1968), Fidelidade é a pedra angular da identidade: trata-se da aptidão para manter compromissos e lealdades autênticas com crenças, vocações e pessoas, mesmo reconhecendo as inevitáveis contradições dos sistemas de valores."
    },
    {
      id: "des-teoria-erikson-e15",
      difficulty: "medio",
      question: "Ao descrever o polo distônico de 'Estagnação' no 7º estágio psicossocial, Erik Erikson utiliza a imagem de adultos que passam a 'tratar a si mesmos como se fossem seu único filho'. O que essa metáfora clínica sintetiza?",
      options: [
        "A necessidade saudável de autocuidado e descanso antes de assumir responsabilidades familiares.",
        "O retorno inevitável à dependência física típica da primeira infância após os cinquenta anos.",
        "A autoabsorção empobrecedora e o senso de estagnação quando se bloqueia o investimento nas novas gerações.",
        "A superação criativa da crise de intimidade por meio da autossuficiência emocional absoluta."
      ],
      correctIndex: 2,
      explanation: "Em Infância e Sociedade (1950), Erikson aponta que, quando o enriquecimento generativo falha, instala-se uma regressão à pseudo-intimidade e à autoindulgência (autoabsorção), na qual o indivíduo cuida obsessivamente de si mesmo com sensação difusa de estagnação e vazio."
    },
    {
      id: "des-teoria-erikson-e16",
      difficulty: "medio",
      question: "No 2º estágio de Erikson ('Autonomia versus Vergonha e Dúvida', 18 meses–3 anos), como o autor distingue psicodinamicamente os sentimentos de 'vergonha' e 'dúvida'?",
      options: [
        "Vergonha refere-se ao medo de punição física no futuro; dúvida refere-se à culpa por fantasias agressivas edípicas.",
        "Ambos são sinônimos perfeitos de ansiedade de separação diante do afastamento temporário do cuidador primário.",
        "Vergonha surge apenas na adolescência diante dos pares; dúvida manifesta-se somente na revisão da velhice.",
        "Vergonha liga-se à sensação de exposição e pequenez frente ao olhar alheio; dúvida, à incerteza sobre o próprio autocontrole."
      ],
      correctIndex: 3,
      explanation: "Em Infância e Sociedade (1950), Erikson diferencia vergonha (desejo de esconder o rosto diante da exposição prematura e humilhante) e dúvida (irmã da vergonha, voltada para 'o que está atrás' e para a desconfiança quanto à própria capacidade de controlar-se e decidir)."
    },
    {
      id: "des-teoria-erikson-e17",
      difficulty: "medio",
      question: "Em Infância e Sociedade (1950), qual função psicológica Erik Erikson atribui ao brincar infantil — especialmente no 3º estágio (Iniciativa versus Culpa)?",
      options: [
        "Um laboratório seguro do ego para elaborar angústias, dominar experiências passivas e ensaiar papéis sociais futuros.",
        "Uma fuga regressiva da realidade que retarda a entrada no 4º estágio e deve ser substituída cedo por tarefas formais.",
        "Um mecanismo puramente motor desprovido de significado simbólico ou conexão com conflitos psicossociais.",
        "Uma repetição compulsiva de reflexos inatos sem relação com a cultura ou com a construção do propósito."
      ],
      correctIndex: 0,
      explanation: "Para Erikson (1950/1977), o brincar é a forma infantil da capacidade humana de lidar com a experiência criando situações-modelo: ao brincar, a criança transforma em ativo o que viveu passivamente e testa iniciativas em uma esfera protegida, fortalecendo o Propósito."
    },
    {
      id: "des-teoria-erikson-e18",
      difficulty: "medio",
      question: "Na concepção de Erik Erikson, por que a virtude do 'Cuidado' (Care), emergente no 7º estágio, envolve um compromisso ético mais amplo do que um sentimento afetivo momentâneo?",
      options: [
        "Porque se limita ao cumprimento burocrático de deveres legais sem qualquer envolvimento emocional genuíno.",
        "Porque traduz a preocupação crescente com o que foi gerado por amor, necessidade ou acaso, superando a ambivalência.",
        "Porque exige anular integralmente a própria identidade para atender de forma submissa às demandas de terceiros.",
        "Porque se manifesta somente em profissões da área da saúde, não se aplicando às relações familiares ou cívicas."
      ],
      correctIndex: 1,
      explanation: "Em Insight and Responsibility (1964) e O Ciclo de Vida Completo (1982), Erikson define Cuidado como o compromisso ampliado de zelar pelas pessoas, produtos e ideias que nos importam, integrando responsabilidade contínua frente às obrigações irreversíveis da vida adulta."
    },
    {
      id: "des-teoria-erikson-e19",
      difficulty: "dificil",
      question: "Em sua obra tardia (Toys and Reasons, 1977; O Ciclo de Vida Completo, 1982), Erikson distingue 'ritualizações' culturais saudáveis de 'ritualismos' rígidos em cada estágio. Qual par exemplifica corretamente essa passagem patológica?",
      options: [
        "No 1º estágio, a ritualização numinosa (reconhecimento mútuo) degenera em totalismo; na adolescência, em idolismo.",
        "No 5º estágio, a ritualização judiciosa degenera em formalismo; no 2º estágio, a ideológica degenera em dogmatismo.",
        "No 1º estágio, a ritualização numinosa degenera em idolismo; no 5º estágio, a ideológica degenera em totalismo.",
        "Ritualizações existem somente em sociedades tradicionais, enquanto ritualismos ocorrem apenas na velhice avançada."
      ],
      correctIndex: 2,
      explanation: "Erikson (1977/1982) mapeou rituais cotidianos vinculativos para cada fase: no 1º estágio, a interação numinosa mãe-bebê pode distorcer-se em idolismo (veneração cega); na adolescência (5º), a ritualização ideológica pode degenerar em totalismo (adesão fanática e excludente)."
    },
    {
      id: "des-teoria-erikson-e20",
      difficulty: "dificil",
      question: "Ao detalhar desvios extremos — 'maladaptações' (excesso do polo sintônico) e 'malignidades' (excesso do polo distônico) — nos estágios 3, 4 e 5, qual associação corresponde rigorosamente ao esquema de Erik Erikson?",
      options: [
        "3º estágio: inibição (maladaptação) e crueldade (malignidade); 5º estágio: repúdio (maladaptação) e fanatismo (malignidade).",
        "4º estágio: virtuosismo unilateral (malignidade) e inércia (maladaptação); 3º estágio: desajuste sensorial e retraimento.",
        "5º estágio: promiscuidade (maladaptação) e exclusividade (malignidade); 4º estágio: presunção e desdém.",
        "3º estágio: crueldade/impulsividade sem freio (maladaptação) e inibição (malignidade); 5º estágio: fanatismo e repúdio."
      ],
      correctIndex: 3,
      explanation: "Para Erikson (1982), o excesso sintônico produz maladaptações e o excesso distônico produz malignidades (patologias nucleares): no 3º estágio, crueldade (ruthlessness) vs. inibição; no 4º, virtuosismo estreito vs. inércia; no 5º, fanatismo vs. repúdio (rejeição do próprio papel no mundo adulto)."
    },
    {
      id: "des-teoria-erikson-e21",
      difficulty: "dificil",
      question: "Qual fenômeno psicossocial e histórico Erik Erikson denominou 'pseudoespeciação' (pseudospeciation) ao analisar identidade de grupo e conflitos humanos?",
      options: [
        "A tendência de grupos culturais se conceberem como uma 'espécie superior', desumanizando outros grupos.",
        "A evolução biológica de novas subespécies humanas produzida pela adaptação a diferentes climas geográficos.",
        "A crise normativa da adolescência em que o jovem imita temporariamente ídolos culturais antes de se definir.",
        "O processo de transmissão intergeracional da sabedoria entre idosos e bebês dentro de uma mesma comunidade."
      ],
      correctIndex: 0,
      explanation: "Erikson cunhou o termo pseudoespeciação para explicar como identidades coletivas — étnicas, nacionais ou religiosas — levam grupos humanos a agir como se fossem a única espécie verdadeiramente humana, alimentando preconceitos, fanatismos e violências intergrupais."
    },
    {
      id: "des-teoria-erikson-e22",
      difficulty: "dificil",
      question: "Com obras como Jovem Lutero (1958) e A Verdade de Gandhi (1969), Erik Erikson consolidou o método da 'psico-história'. Qual é o objetivo analítico central dessa abordagem?",
      options: [
        "Reduzir grandes movimentos sociais e religiosos a diagnósticos patológicos individuais baseados só na infância.",
        "Investigar a interseção entre a crise biográfica de identidade de um sujeito e a crise histórico-cultural de sua época.",
        "Substituir a psicologia do desenvolvimento por análises puramente econômicas desvinculadas da subjetividade.",
        "Demonstrar que líderes históricos atravessam os oito estágios psicossociais em ordem inversa à da população comum."
      ],
      correctIndex: 1,
      explanation: "Na psico-história eriksoniana, não se patologiza o personagem histórico de modo reducionista: analisa-se como a tentativa de um indivíduo (como Lutero ou Gandhi) de resolver sua própria crise de identidade ou generatividade ressoa e oferece saída simbólica para crises coletivas de seu tempo."
    },
    {
      id: "des-teoria-erikson-e23",
      difficulty: "dificil",
      question: "Em O Ciclo de Vida Completo (1982), quais são as duas 'antipatias nucleares' (core pathologies / excessos distônicos) que Erikson associou respectivamente ao 7º estágio (Generatividade vs. Estagnação) e ao 8º estágio (Integridade vs. Desespero)?",
      options: [
        "Retraimento no 7º estágio e compulsão no 8º estágio.",
        "Repúdio no 7º estágio e exclusividade no 8º estágio.",
        "Rejeitatividade (recusa em incluir certos grupos no cuidado) no 7º estágio e desdém (desprezo pela vida/fragilidade) no 8º.",
        "Inibição no 7º estágio e inércia no 8º estágio."
      ],
      correctIndex: 2,
      explanation: "Erikson (1982) apontou a rejeitatividade (rejectivity — relutância em incluir determinadas pessoas ou grupos na esfera do cuidado generativo) como patologia central do 7º estágio, e o desdém (disdain — reação de desprezo diante da vulnerabilidade e do envelhecimento) como patologia central do 8º."
    },
    {
      id: "des-teoria-erikson-e24",
      difficulty: "dificil",
      question: "Em Identidade, Juventude e Crise (1968), o que diferencia o conceito eriksoniano de 'identidade do ego' de um simples somatório de papéis sociais ou traços autodescritivos?",
      options: [
        "A identidade do ego é uma máscara externa trocada livremente conforme as pressões imediatas do ambiente.",
        "A identidade do ego corresponde estritamente ao temperamento genético inato que não sofre influência histórica.",
        "A identidade do ego depende apenas do reconhecimento jurídico-profissional, sem envolver continuidade subjetiva.",
        "Envolve simultaneamente o senso interno de mesmidade/continuidade no tempo e o reconhecimento mútuo dessa continuidade pelos outros."
      ],
      correctIndex: 3,
      explanation: "Erikson (1968) define identidade do ego como um processo localizado tanto no núcleo do indivíduo quanto no núcleo de sua cultura comunitária: articula a percepção íntima de continuidade histórica do eu com a confirmação social significativa de quem se é."
    },
    {
      id: "des-teoria-erikson-e25",
      difficulty: "dificil",
      question: "Na arquitetura teórica de Infância e Sociedade (1950), Erikson sustenta que todo fenômeno humano do desenvolvimento deve ser analisado na convergência de três processos organizadores interdependentes. Quais são eles?",
      options: [
        "O processo somático (organismo biológico), o processo do ego (síntese psíquica) e o processo societal (ordem cultural-histórica).",
        "O processo reflexo (inatos), o processo operante (reforços) e o processo vicário (imitação observacional).",
        "O processo assimilativo (incorporação), o processo acomodativo (mudança) e o processo combinatório (lógica).",
        "O processo germinal (implantação), o processo embrionário (organogênese) e o processo fetal (maturação)."
      ],
      correctIndex: 0,
      explanation: "Antecipando modelos biopsicossociais contemporâneos, Erikson (1950/1982) argumenta que nenhum estágio se explica apenas pelo corpo, apenas pelo psiquismo ou apenas pela sociedade: o desenvolvimento emerge da interdependência contínua entre soma, ego e ethos/sociedade."
    },
    {
      id: "des-teoria-erikson-e26",
      difficulty: "dificil",
      question: "Ao expandir empiricamente o 7º estágio de Erikson, como o modelo multifacetado de Dan McAdams e Ed de St. Aubin (1992) reformulou a compreensão da Generatividade na vida adulta?",
      options: [
        "Reduziu a generatividade a um estágio etário rígido que começa exatamente aos 40 anos e termina aos 60.",
        "Descreveu-a como um conjunto articulado de motivação interna, demanda cultural, preocupação, compromisso, ação e narrativa de redenção.",
        "Comprovou que a generatividade é determinada exclusivamente por hormônios reprodutivos, sem relação com narrativas pessoais.",
        "Substituiu o conceito de cuidado intergeracional pelo modelo de desengajamento social progressivo na meia-idade."
      ],
      correctIndex: 1,
      explanation: "McAdams e de St. Aubin (1992) mostraram que a generatividade não é uma 'caixa etária' fixa, mas uma configuração psicossocial dinâmica que integra desejo interior, demanda normativa, preocupação, crença na humanidade, compromisso, ações generativas e narrativas autobiográficas (frequentemente marcadas por sequências de redenção)."
    }
  ]);

  add("des-teoria-bowlby", [
    {
      id: "des-teoria-bowlby-e01",
      difficulty: "facil",
      question: "Na trilogia clássica Apego, Separação e Perda (1969–1980), qual concepção tradicional sobre o vínculo bebê-cuidador John Bowlby refutou de modo decisivo?",
      options: [
        "A hipótese de que a proteção frente a predadores e perigos teria papel adaptativo na evolução humana.",
        "A hipótese do 'impulso secundário', segundo a qual o bebê se apega à mãe apenas porque ela fornece alimento.",
        "A hipótese de que o recém-nascido possui repertório inato de sinais sociais como choro e sorriso.",
        "A hipótese de que a separação precoce prolongada pode afetar o bem-estar emocional da criança pequena."
      ],
      correctIndex: 1,
      explanation: "Bowlby (1969) apoiou-se na etologia e nos estudos de Harlow para refutar a teoria do impulso secundário (presente no behaviorismo clássico e em leituras freudianas iniciais), demonstrando que a busca de proximidade afetiva e proteção é uma necessidade motivacional primária."
    },
    {
      id: "des-teoria-bowlby-e02",
      difficulty: "facil",
      question: "Na Teoria do Apego de John Bowlby, qual é a função evolutiva primordial dos chamados 'comportamentos de apego' do bebê — como chorar, sorrir, vocalizar, agarrar-se e seguir o cuidador?",
      options: [
        "Acelerar a aquisição precoce da fala telegráfica independentemente da presença de adultos.",
        "Impedir que o bebê desenvolva qualquer interesse exploratório por objetos físicos do ambiente.",
        "Promover e manter a proximidade com a figura protetora, aumentando as chances de sobrevivência.",
        "Manipular intencionalmente os adultos desde o primeiro mês de vida por meio de cálculos estratégicos."
      ],
      correctIndex: 2,
      explanation: "Para Bowlby (1969), os comportamentos de apego integram um sistema comportamental biologicamente enraizado cuja meta previsível é manter proximidade com um cuidador mais forte e sábio, protegendo o filhote vulnerável de ameaças e regulando seu estado emocional."
    },
    {
      id: "des-teoria-bowlby-e03",
      difficulty: "facil",
      question: "No modelo cibernético de John Bowlby e Mary Ainsworth, como se relacionam o 'sistema comportamental de apego' e o 'sistema comportamental exploratório' no cotidiano de uma criança segura?",
      options: [
        "Em equilíbrio dinâmico: diante de ameaça ou fadiga ativa-se o apego; acalmada a angústia, reativa-se a exploração.",
        "Em oposição permanente: crianças com apego seguro exploram pouco o ambiente porque precisam ficar sempre no colo.",
        "De forma idêntica: quanto maior o medo do bebê diante de um estranho, maior sua distância física do cuidador.",
        "De modo independente: o sistema de apego atua somente à noite e o sistema exploratório atua somente durante o dia."
      ],
      correctIndex: 0,
      explanation: "Bowlby (1969) e Ainsworth (1978) descreveram a gangorra funcional entre apego e exploração: quando o ambiente parece seguro, o sistema de apego fica em repouso e a criança explora; diante de susto, dor ou separação, o apego dispara e a exploração suspende-se até o reasseguramento."
    },
    {
      id: "des-teoria-bowlby-e04",
      difficulty: "facil",
      question: "Aos 8 meses, um bebê que antes sorria para qualquer pessoa passa a chorar e esconder o rosto no ombro da mãe quando um visitante desconhecido tenta pegá-lo no colo. À luz da Teoria do Apego, essa reação indica:",
      options: [
        "Um sinal precoce de fobia social patológica que exige separação abrupta da mãe para dessensibilização.",
        "Um atraso no desenvolvimento cognitivo porque o bebê perdeu a capacidade de reconhecer rostos humanos.",
        "Um indicador de apego inseguro evitativo, pois bebês seguros aceitam igualmente qualquer adulto desconhecido.",
        "O 'estranhamento' normativo, sinal de que o bebê discrimina suas figuras preferenciais e consolida o apego."
      ],
      correctIndex: 3,
      explanation: "Na Teoria do Apego, a cautela ou medo de estranhos que emerge por volta dos 7 a 9 meses acompanha a consolidação da fase de apego bem definido e o avanço da memória de reconhecimento. Longe de ser patológica, reflete discriminação protetora entre figuras familiares e desconhecidas."
    },
    {
      id: "des-teoria-bowlby-e05",
      difficulty: "facil",
      question: "Na sequência de quatro fases do desenvolvimento do apego proposta por John Bowlby (1969), o que caracteriza respectivamente a 1ª fase (pré-apego, 0–2 meses) e a 2ª fase (apego em formação, 2–7 meses)?",
      options: [
        "Na 1ª fase há protesto intenso na separação; na 2ª fase o bebê negocia verbalmente planos com a mãe.",
        "Na 1ª fase os sinais sociais são indiscriminados; na 2ª fase há preferência emergente sem ansiedade intensa de separação.",
        "Na 1ª fase o bebê não emite qualquer sinal social; na 2ª fase consolida-se o apego definitivo a um único adulto.",
        "Ambas as fases já apresentam medo intenso de estranhos e busca locomotora ativa atrás do cuidador."
      ],
      correctIndex: 1,
      explanation: "Segundo Bowlby (1969), na fase de pré-apego (0–2 meses) o neonato orienta sinais como choro e sorriso de modo amplo a qualquer humano; na fase de apego em formação (2–7 meses) já reconhece e prefere cuidadores familiares, mas ainda não exibe ansiedade de separação forte como na 3ª fase."
    },
    {
      id: "des-teoria-bowlby-e06",
      difficulty: "facil",
      question: "Na Situação Estranha de Mary Ainsworth, qual diferença comportamental no episódio de reencontro distingue prontamente um bebê com apego seguro (B) de um bebê com apego ambivalente/resistente (C)?",
      options: [
        "O seguro ignora totalmente o cuidador e segue brincando; o ambivalente corre ao colo e acalma-se em segundos.",
        "O seguro paralisa e gira em círculos no chão; o ambivalente sorri tranquilamente e oferece um brinquedo.",
        "O seguro busca conforto, acalma-se e volta a brincar; o ambivalente busca contato mas resiste com raiva e custa a acalmar-se.",
        "Ambos choram sem cessar durante todos os episódios, distinguindo-se apenas pela presença ou ausência de fala."
      ],
      correctIndex: 2,
      explanation: "Em Patterns of Attachment (Ainsworth et al., 1978), o bebê seguro (B) utiliza o cuidador eficazmente para regular a angústia e retomar a exploração. Já o bebê resistente/ambivalente (C) exibe mistura intensa de busca por proximidade e resistência raivosa (empurrar, arquear o corpo), permanecendo inconsolável."
    },
    {
      id: "des-teoria-bowlby-e07",
      difficulty: "facil",
      question: "Durante o reencontro na Situação Estranha, um bebê de 14 meses corre na direção do cuidador, estaca subitamente no meio da sala, olha fixamente para o vazio com expressão atordoada e depois se aproxima caminhando de costas. Segundo Main e Solomon (1986), essas condutas tipificam:",
      options: [
        "O apego seguro com autonomia exploratória avançada.",
        "O apego inseguro evitativo organizado (grupo A).",
        "O apego inseguro ambivalente/resistente (grupo C).",
        "O apego desorganizado/desorientado (grupo D)."
      ],
      correctIndex: 3,
      explanation: "Mary Main e Judith Solomon (1986) identificaram o padrão desorganizado (D) justamente por manifestações contraditórias, desorientadas ou apreensivas na presença do cuidador — como congelamento (freezing), estereotipias, aproximação de costas ou desvio brusco — revelando ausência de estratégia coerente."
    },
    {
      id: "des-teoria-bowlby-e08",
      difficulty: "facil",
      question: "Ao definir 'sensibilidade materna' em seus estudos longitudinais de Baltimore, quais quatro elementos essenciais Mary Ainsworth identificou na resposta do cuidador aos sinais do bebê?",
      options: [
        "Perceber os sinais do bebê, interpretá-los com precisão, responder de forma apropriada e responder prontamente.",
        "Antecipar todas as frustrações antes de o bebê chorar, evitar limites firmes e manter contato físico ininterrupto.",
        "Seguir horários rígidos de alimentação determinados por relógio, ignorando sinais individuais de fome ou desconforto.",
        "Oferecer grande quantidade de brinquedos educativos sofisticados, independentemente da sintonia emocional."
      ],
      correctIndex: 0,
      explanation: "Na escala de sensibilidade de Mary Ainsworth (1969/1978), ser sensível não significa superproteção nem permissividade, mas a combinação de quatro passos: atenção perceptiva aos sinais infantis, interpretação sem distorções egocêntricas, resposta adequada à necessidade real e prontidão contingente."
    },
    {
      id: "des-teoria-bowlby-e09",
      difficulty: "facil",
      question: "O que a pesquisa em Teoria do Apego (Bowlby, Ainsworth e estudos posteriores sobre redes de cuidado) demonstra sobre a formação de vínculos com pais, avós e educadores de creche?",
      options: [
        "Bebês só conseguem formar apego genuíno com a mãe biológica, sendo impossível apegar-se ao pai ou outros cuidadores.",
        "Bebês formam múltiplos vínculos organizados hierarquicamente e podem apresentar padrões de apego distintos com cada cuidador.",
        "O padrão de apego construído com a mãe replica-se automaticamente e de modo idêntico com todos os adultos da família.",
        "A participação ativa do pai nos cuidados diários enfraquece a base segura construída com a figura materna."
      ],
      correctIndex: 1,
      explanation: "A evidência empírica consolidada (Cassidy & Shaver, 2016) demonstra que crianças constroem uma rede hierárquica de figuras de apego (mãe, pai, avós, cuidadores regulares) e que a qualidade de cada vínculo reflete a história específica de sensibilidade naquela díade."
    },
    {
      id: "des-teoria-bowlby-e10",
      difficulty: "medio",
      question: "Antes de publicar sua trilogia, John Bowlby conduziu o estudo 'Quarenta e Quatro Ladrões Juvenis' (1944) e redigiu o relatório Cuidados Maternos e Saúde Mental para a OMS (1951). Que achado empírico central desses trabalhos impulsionou a Teoria do Apego?",
      options: [
        "A comprovação de que a delinquência juvenil decorre exclusivamente de traços genéticos imutáveis sem peso relacional.",
        "A constatação de que orfanatos higienizados e nutricionalmente completos garantem desenvolvimento socioemocional pleno.",
        "A associação entre privação afetiva precoce prolongada (ausência de figura estável) e dificuldades emocionais severas.",
        "A descoberta de que crianças institucionalizadas desenvolvem autonomia emocional superior às criadas em família."
      ],
      correctIndex: 2,
      explanation: "No estudo de 1944, Bowlby identificou forte correlação entre 'caráter sem afeto' em jovens infratores e separações precoces prolongadas na infância; no relatório da OMS (1951), documentou os efeitos devastadores da institucionalização impessoal, mesmo quando alimentação e higiene eram adequadas."
    },
    {
      id: "des-teoria-bowlby-e11",
      difficulty: "medio",
      question: "Nos estudos observacionais de Mary Ainsworth em Baltimore (1978), qual correspondência empírica foi encontrada entre os estilos predominantes de cuidado doméstico no primeiro ano e os padrões organizados de apego na Situação Estranha?",
      options: [
        "Cuidado inconsistente associa-se ao evitativo (A); cuidado frio e rejeitador associa-se ao ambivalente (C).",
        "Cuidado sensível e previsível associa-se ao seguro (B); cuidado rejeitador ou intrusivo ao evitativo (A); cuidado inconsistente ao ambivalente (C).",
        "Cuidado superprotetor associa-se ao evitativo (A); cuidado sensível associa-se ao ambivalente (C); cuidado ausente ao seguro (B).",
        "Não houve correlação observável entre as interações em casa e a classificação obtida no laboratório aos 12 meses."
      ],
      correctIndex: 1,
      explanation: "Ainsworth e colegas (1978) observaram díades em casa por dezenas de horas antes da Situação Estranha: cuidadores consistentemente sensíveis predisseram apego seguro (B); cuidadores que rejeitavam pedidos de colo ou eram intrusivos predisseram apego evitativo (A); cuidadores inconsistentes e imprevisíveis predisseram apego ambivalente (C)."
    },
    {
      id: "des-teoria-bowlby-e12",
      difficulty: "medio",
      question: "Segundo Erik Hesse e Mary Main (2000), qual paradoxo biológico e psicológico — denominado 'medo sem solução' (fright without solution) — explica a gênese do apego desorganizado (D)?",
      options: [
        "A criança sente medo de brinquedos novos e decide explorá-los sozinha para provar sua independência precoce.",
        "A criança teme estranhos desconhecidos, mas corre imediatamente para os braços acolhedores de seu cuidador primário.",
        "O bebê recusa qualquer contato físico porque o cuidador oferece conforto rápido e previsível demais.",
        "A figura que deveria servir como porto seguro frente ao perigo torna-se ela própria fonte de ameaça ou terror."
      ],
      correctIndex: 3,
      explanation: "Hesse e Main (2000) mostraram que, diante de um cuidador assustador (abusivo/agressivo) ou assustado/dissociado (por trauma não resolvido), o sistema de apego do bebê exige aproximação justamente da fonte de medo, criando um impasse insolúvel que desorganiza o comportamento."
    },
    {
      id: "des-teoria-bowlby-e13",
      difficulty: "medio",
      question: "Em 1952, o documentário A Two-Year-Old Goes to Hospital, produzido por James Robertson em colaboração com John Bowlby, registrou o sofrimento da pequena Laura internada sem a mãe. Qual impacto histórico prático essa obra desencadeou?",
      options: [
        "A revisão das normas hospitalares pediátricas no mundo, garantindo visitas livres e alojamento conjunto para pais.",
        "A proibição definitiva de visitas familiares em enfermarias infantis para evitar o choro durante as despedidas.",
        "A comprovação de que crianças de dois anos esquecem os pais após vinte e quatro horas sem sequelas emocionais.",
        "A substituição dos hospitais pediátricos por protocolos de avaliação laboratorial baseados na Situação Estranha."
      ],
      correctIndex: 0,
      explanation: "Na década de 1950, hospitais restringiam visitas parentais acreditando que 'crianças quietas estavam adaptadas'. O filme de Robertson e Bowlby expôs as fases de protesto, desespero e desapego defensivo, revolucionando a pediatria mundial em favor da permanência dos cuidadores junto à criança internada."
    },
    {
      id: "des-teoria-bowlby-e14",
      difficulty: "medio",
      question: "Em Separação (1973), John Bowlby detalha que os Modelos Operacionais Internos (Internal Working Models) estruturam-se em torno de dois modelos complementares. Quais são eles?",
      options: [
        "Um modelo puramente genético de reflexos motores e um modelo escolar de competências lógico-matemáticas.",
        "Um modelo dos outros (figuras de apego como disponíveis e responsivas ou não) e um modelo de si (digno de cuidado ou não).",
        "Um modelo consciente de regras morais heterônomas e um modelo inconsciente de pulsões agressivas inatas.",
        "Um modelo de desempenho profissional adulto e um modelo de adaptação socioeconômica ao macrossistema."
      ],
      correctIndex: 1,
      explanation: "Para Bowlby (1973), os MIFs integram duas representações interdependentes construídas a partir da experiência real: o modelo da figura de apego (é alguém confiável e acessível?) e o modelo do self (sou alguém amável e capaz de despertar cuidado?), orientando percepções e expectativas relacionais."
    },
    {
      id: "des-teoria-bowlby-e15",
      difficulty: "medio",
      question: "Na sistematização de Mario Mikulincer e Phillip Shaver (2007) sobre regulação emocional no apego, quais estratégias secundárias caracterizam respectivamente o apego evitativo e o apego ansioso/ambivalente?",
      options: [
        "Hiperativação (busca intensa e vigilante por proximidade) no evitativo; desativação (supressão da necessidade afetiva) no ansioso.",
        "Desorganização dissociativa contínua no evitativo; indiferença afetiva constante sem angústia no ansioso.",
        "Desativação (minimizar ameaças e suprimir pedidos de apoio) no evitativo; hiperativação (amplificar angústia e vigilância) no ansioso.",
        "Ambos os padrões inseguros recorrem à mesma estratégia de busca equilibrada por base segura e autonomia."
      ],
      correctIndex: 2,
      explanation: "Mikulincer e Shaver (2007) mostram que, quando a estratégia primária (busca segura de proximidade) falha, o apego evitativo aciona estratégias desativadoras (autossuficiência compulsiva e contenção emocional), enquanto o apego ansioso aciona estratégias hiperativadoras (protesto intenso e medo constante de abandono)."
    },
    {
      id: "des-teoria-bowlby-e16",
      difficulty: "medio",
      question: "No modelo tetracategórico do apego adulto proposto por Kim Bartholomew e Leonard Horowitz (1991) a partir dos MIFs de Bowlby, qual perfil combina modelo NEGATIVO de si (alta ansiedade) com modelo POSITIVO dos outros (baixa evitação)?",
      options: [
        "Estilo Seguro (modelo positivo de si e modelo positivo dos outros).",
        "Estilo Despreocupado/Dismissing (modelo positivo de si e modelo negativo dos outros).",
        "Estilo Temeroso/Fearful (modelo negativo de si e modelo negativo dos outros).",
        "Estilo Preocupado/Preoccupied (busca intensa de validação alheia com medo de rejeição)."
      ],
      correctIndex: 3,
      explanation: "Bartholomew e Horowitz (1991) cruzaram os modelos de self e do outro de Bowlby em quatro protótipos: Seguro (+self, +outro), Preocupado (-self, +outro: desvaloriza-se e idealiza/busca validação do parceiro), Despreocupado/Dismissing (+self, -outro) e Temeroso/Fearful (-self, -outro)."
    },
    {
      id: "des-teoria-bowlby-e17",
      difficulty: "medio",
      question: "Na Entrevista de Apego Adulto (AAI — George, Kaplan & Main, 1985), as quatro classificações do estado da mente parental — Seguro/Autônomo (F), Despreocupado/Dismissing (Ds), Preocupado/Enredado (E) e Não Resolvido (U/d) — correspondem de modo expressivo a quais padrões infantis na Situação Estranha?",
      options: [
        "Respectivamente aos padrões infantis Seguro (B), Evitativo (A), Ambivalente/Resistente (C) e Desorganizado (D).",
        "Respectivamente aos padrões infantis Evitativo (A), Seguro (B), Desorganizado (D) e Ambivalente (C).",
        "Exclusivamente ao grau de renda familiar e nível educacional dos pais, sem associação com a Situação Estranha.",
        "Apenas ao número de eventos traumáticos objetivos relatados, sem relação com a coerência da narrativa parental."
      ],
      correctIndex: 0,
      explanation: "Meta-análises (van IJzendoorn, 1995; Verhage et al., 2016) confirmam robusta correspondência intergeracional entre a coerência discursiva na AAI dos pais e o apego do bebê na Situação Estranha: Autônomo (F) ↔ Seguro (B), Dismissing (Ds) ↔ Evitativo (A), Preocupado (E) ↔ Resistente (C) e Não Resolvido (U/d) ↔ Desorganizado (D)."
    },
    {
      id: "des-teoria-bowlby-e18",
      difficulty: "medio",
      question: "Qual foi a contribuição histórica decisiva do estudo pioneiro de Mary Ainsworth em Uganda (publicado em Infancy in Uganda, 1967), realizado antes mesmo de sua pesquisa em Baltimore?",
      options: [
        "Demonstrar que o vínculo de apego ocorre somente em famílias nucleares ocidentais de classe média.",
        "Documentar em contexto naturalístico o fenômeno da 'base segura' e o papel da sensibilidade materna na formação do apego.",
        "Criar pela primeira vez a Entrevista de Apego Adulto (AAI) aplicada a mães idosas da comunidade.",
        "Comprovar que o desmame precoce impede definitivamente a formação de apego seguro na primeira infância."
      ],
      correctIndex: 1,
      explanation: "Entre 1954 e 1955, Mary Ainsworth realizou observações naturalísticas longitudinais com 28 díades mãe-bebê Ganda em Uganda. Esse estudo etológico-cultural forneceu as primeiras evidências empíricas da 'base segura' e das diferenças individuais na qualidade do apego antes do protocolo de Baltimore."
    },
    {
      id: "des-teoria-bowlby-e19",
      difficulty: "dificil",
      question: "Em Perda: Tristeza e Depressão (Vol. 3 da trilogia, 1980), como John Bowlby descreve o processo normativo de luto após o rompimento definitivo de um vínculo de apego — e qual tese clínica ele defendeu sobre crianças pequenas?",
      options: [
        "Propôs três estágios fixos (negação, barganha e aceitação) e afirmou que crianças abaixo de 6 anos não sofrem luto.",
        "Reduziu o luto à ausência de reforçadores externos, propondo que a busca pela pessoa perdida é sinal patológico.",
        "Descreveu quatro fases fluidas (entorpecimento, anseio/busca, desorganização/desespero e reorganização) e afirmou que crianças também enlutam.",
        "Sustentou que apenas vínculos adultos geram dor de separação real, sendo a reação infantil restrita a choro fisiológico."
      ],
      correctIndex: 2,
      explanation: "Em Loss (1980), em diálogo com Colin Murray Parkes, Bowlby concebeu o luto como extensão da resposta de separação do sistema de apego em quatro fases não rígidas (choque/entorpecimento, anseio e busca, desorganização/desespero e reorganização), contrariando psicanalistas que negavam a capacidade de luto na infância."
    },
    {
      id: "des-teoria-bowlby-e20",
      difficulty: "dificil",
      question: "Na pesquisa contemporânea sobre apego adulto, qual diferença metodológica e conceitual separa a tradição desenvolvimental (AAI de Main) da tradição da psicologia social (escalas de autorrelato como o ECR)?",
      options: [
        "Ambas medem exatamente o mesmo constructo com correlação próxima de 1,0, diferindo apenas no tempo de aplicação.",
        "A AAI avalia apenas relacionamentos amorosos atuais; as escalas de autorrelato avaliam exclusivamente a infância.",
        "A AAI utiliza perguntas de múltipla escolha padronizadas; as escalas sociais exigem análise qualitativa de transcrições.",
        "A AAI avalia a coerência discursiva e processos implícitos sobre a infância; escalas avaliam avaliações conscientes sobre relações românticas."
      ],
      correctIndex: 3,
      explanation: "Revisões como Roisman et al. (2007) demonstram que a correlação entre AAI e escalas de autorrelato (como o Experiences in Close Relationships — ECR) é modesta porque captam níveis distintos: a AAI acessa a coerência inconsciente/narrativa de memórias de apego precoces, enquanto questionários medem percepções conscientes em vínculos românticos."
    },
    {
      id: "des-teoria-bowlby-e21",
      difficulty: "dificil",
      question: "Nas pesquisas com a Entrevista de Apego Adulto (AAI — Pearson et al., 1994; Roisman et al., 2002), o que define o conceito de 'segurança conquistada' (earned security)?",
      options: [
        "Adultos com infâncias adversas que constroem narrativa coerente e reflexiva, alcançando apego seguro e quebrando ciclos intergeracionais.",
        "Adultos com infância segura que passam a exibir postura evitativa após um rompimento conjugal na meia-idade.",
        "Crianças classificadas como evitativas aos 12 meses que obtêm notas escolares altas graças a treino cognitivo intensivo.",
        "Pais que negam qualquer sofrimento vivido na infância, idealizando os genitores de modo vago e sem memórias concretas."
      ],
      correctIndex: 0,
      explanation: "A 'segurança conquistada' (earned security) evidencia a plasticidade dos Modelos Operacionais Internos defendida por Bowlby: mesmo tendo vivido cuidado insensível ou adverso na infância, o adulto que elabora essas experiências com coerência (via relações reparadoras ou terapia) consegue oferecer cuidado sensível aos próprios filhos."
    },
    {
      id: "des-teoria-bowlby-e22",
      difficulty: "dificil",
      question: "Na clássica meta-análise de Marinus van IJzendoorn (1995) sobre a transmissão intergeracional do apego, o que ficou conhecido na literatura como a 'lacuna de transmissão' (transmission gap)?",
      options: [
        "A completa ausência de relação estatística entre o estado da mente parental na AAI e o apego do bebê aos 12 meses.",
        "O fato de a sensibilidade comportamental observada explicar parte relevante, mas não toda a concordância entre apego parental e infantil.",
        "A impossibilidade teórica de transmitir padrões de apego seguro em famílias de baixa renda ou contextos não ocidentais.",
        "O intervalo cronológico de dez anos entre a realização da Situação Estranha e o aparecimento dos modelos internos."
      ],
      correctIndex: 1,
      explanation: "Van IJzendoorn (1995) confirmou forte concordância entre AAI parental e apego do bebê, mas notou que medidas globais de sensibilidade explicavam apenas parte dessa mediação ('transmission gap'). Essa descoberta impulsionou pesquisas sobre mentalização/função reflexiva (Fonagy) e mind-mindedness (Meins) como mediadores adicionais."
    },
    {
      id: "des-teoria-bowlby-e23",
      difficulty: "dificil",
      question: "Proposto por Elizabeth Meins (1997) em diálogo direto com Mary Ainsworth e a Teoria do Apego, o que caracteriza o constructo de 'mind-mindedness' (orientação para a mente) parental?",
      options: [
        "A capacidade do cuidador de ensinar conceitos escolares abstratos ao bebê desde o primeiro semestre de vida.",
        "A vigilância ansiosa constante sobre os riscos físicos do ambiente, restringindo a exploração locomotora infantil.",
        "A propensão do cuidador a tratar o bebê como agente dotado de mente própria, comentando com precisão seus estados mentais.",
        "A preferência do cuidador por manter silêncio emocional durante as trocas diárias para favorecer a independência precoce."
      ],
      correctIndex: 2,
      explanation: "Elizabeth Meins (1997/2001) ampliou a noção de sensibilidade de Ainsworth ao demonstrar que cuidadores 'mind-minded' — que fazem comentários sintonizados sobre desejos, pensamentos e sentimentos do bebê ('você ficou frustrado porque o bloco caiu') — preveem tanto apego seguro quanto desenvolvimento avançado da Teoria da Mente."
    },
    {
      id: "des-teoria-bowlby-e24",
      difficulty: "dificil",
      question: "Na intervenção clínica preventiva 'Círculo de Segurança' (Circle of Security — Powell, Cooper, Hoffman & Marvin), baseada em Bowlby e Ainsworth, como se traduzem as necessidades complementares da criança nas 'mãos no círculo'?",
      options: [
        "Impedir que a criança saia do colo na metade superior do círculo e desencorajar o choro na metade inferior.",
        "Deixar a criança gerir sozinha a exploração e o consolo para que construa autossuficiência emocional desde cedo.",
        "Aplicar reforçadores tangíveis no topo do círculo e isolamento temporário (time-out) quando a criança retorna chorando.",
        "Apoiar a exploração no topo (base segura) e acolher, proteger e organizar emoções na base (porto seguro), sendo maior, mais forte, sábio e gentil."
      ],
      correctIndex: 3,
      explanation: "O protocolo Círculo de Segurança operacionaliza clinicamente os conceitos de Ainsworth e Bowlby: o cuidador oferece 'mãos seguras' que sustentam a saída exploratória (vigiar, deliciar-se com, ajudar quando preciso) e recebem de volta no porto seguro (proteger, consolar, ajudar a organizar sentimentos), guiado pelo lema 'sempre que possível siga a necessidade da criança; sempre que necessário assuma o comando'."
    },
    {
      id: "des-teoria-bowlby-e25",
      difficulty: "dificil",
      question: "No histórico debate entre teóricos do temperamento (como Jerome Kagan) e pesquisadores do apego (como Alan Sroufe e Mary Ainsworth) sobre a Situação Estranha, qual conclusão empírica prevalece na literatura contemporânea?",
      options: [
        "O temperamento modula a intensidade da reatividade/choro, mas a organização do padrão de apego depende primariamente da história relacional com cada cuidador.",
        "O padrão de apego é determinado integralmente pela genética do temperamento, sendo imune à qualidade do cuidado recebido.",
        "O temperamento infantil não exerce nenhuma influência sobre o choro ou a expressão emocional do bebê durante a separação.",
        "Bebês de temperamento difícil desenvolvem invariavelmente apego desorganizado (D), independentemente da sensibilidade parental."
      ],
      correctIndex: 0,
      explanation: "Sroufe (1985) e meta-análises posteriores (Groh et al., 2017) resolveram a controvérsia: embora o temperamento influencie quanto o bebê chora (por exemplo, subtipos B1–B2 vs. B3–B4 dentro do seguro), a mesma criança pode ter apego seguro com um cuidador e inseguro com outro, provando o papel primordial da relação."
    },
    {
      id: "des-teoria-bowlby-e26",
      difficulty: "dificil",
      question: "Em Perda (1980), recorrendo à psicologia cognitiva do processamento de informação, John Bowlby propôs o conceito de 'exclusão defensiva' (defensive exclusion). Como esse mecanismo opera nos Modelos Operacionais Internos?",
      options: [
        "Bloqueia exclusivamente memórias escolares neutras para liberar espaço na memória de trabalho do adolescente.",
        "Filtra seletivamente informações dolorosas sobre rejeição ou perda, podendo gerar modelos múltiplos e segregados que se reativam sob estresse.",
        "Elimina definitivamente os modelos operacionais inseguros da mente, garantindo adaptação emocional estável na vida adulta.",
        "Substitui integralmente os modelos de si e do outro por instintos etológicos imutáveis semelhantes ao imprinting das aves."
      ],
      correctIndex: 1,
      explanation: "Em Loss (1980), Bowlby reformulou defesas psicanalíticas em termos cognitivos: pela exclusão defensiva, o sujeito desconecta da consciência sinais ou lembranças de rejeição insuportáveis. Embora proteja no curto prazo, impede a atualização dos MIFs e produz sistemas representacionais segregados (ex.: idealização consciente vs. memórias dolorosas excluídas)."
    }
  ]);

  add("des-teoria-wallon-bronf", [
    {
      id: "des-teoria-wallon-bronf-e01",
      difficulty: "facil",
      question: "Qual alternativa apresenta, na ordem cronológica correta, os cinco estágios do desenvolvimento formulados por Henri Wallon em sua teoria psicogenética?",
      options: [
        "Impulsivo-emocional, sensório-motor e projetivo, personalismo, categorial e puberdade/adolescência.",
        "Sensório-motor, impulsivo-emocional, categorial, personalismo e puberdade/adolescência.",
        "Impulsivo-emocional, personalismo, sensório-motor e projetivo, puberdade e categorial.",
        "Germinativo, impulsivo-emocional, pré-operatório, categorial e personalismo tardio."
      ],
      correctIndex: 0,
      explanation: "Henri Wallon estruturou a psicogênese da pessoa em cinco estágios descontínuos e marcados por crises: impulsivo-emocional (0–1 ano), sensório-motor e projetivo (1–3 anos), personalismo (3–6 anos), categorial (6–11 anos) e puberdade/adolescência (a partir dos 11 anos)."
    },
    {
      id: "des-teoria-wallon-bronf-e02",
      difficulty: "facil",
      question: "Na psicogenética de Henri Wallon, os estágios alternam duas direções predominantes: centrípeta (voltada à construção do eu) e centrífuga (voltada ao conhecimento do mundo exterior). Quais estágios apresentam direção centrífuga?",
      options: [
        "Impulsivo-emocional e personalismo, centrados na exploração objetiva do espaço físico.",
        "Sensório-motor e projetivo (1–3 anos) e categorial (6–11 anos), voltados ao mundo externo.",
        "Personalismo e puberdade/adolescência, voltados à sistematização lógica de categorias científicas.",
        "Apenas o estágio impulsivo-emocional, pois todos os demais são estritamente centrípetos."
      ],
      correctIndex: 1,
      explanation: "Pela Lei da Alternância Funcional de Wallon, os estágios impulsivo-emocional, personalismo e puberdade têm direção centrípeta (predomínio afetivo e construção do eu), enquanto sensório-motor/projetivo e categorial têm direção centrífuga (predomínio cognitivo e exploração do real)."
    },
    {
      id: "des-teoria-wallon-bronf-e03",
      difficulty: "facil",
      question: "Aos 4 anos, após uma fase intensa de dizer 'não' para tudo, uma menina passa a fazer gestos graciosos, exibir desenhos e buscar constantemente o olhar admirado e os aplausos dos adultos. Em Henri Wallon, essa subfase do personalismo chama-se:",
      options: [
        "Crise de oposição, voltada exclusivamente ao enfrentamento sistemático das ordens parentais.",
        "Estágio categorial precoce, voltado à classificação abstrata de propriedades físicas.",
        "Idade da graça (sedução), na qual a criança busca afirmação do eu por meio da admiração do outro.",
        "Fase impulsiva pura, caracterizada por descargas motoras descoordenadas sem intenção social."
      ],
      correctIndex: 2,
      explanation: "No estágio do personalismo (3–6 anos), Wallon descreve a transição da fase de oposição (~3 anos) para a fase da sedução ou 'idade da graça' (~4 anos), na qual a criança busca ser admirada para sustentar a valorização de si, seguida pela fase da imitação (~5 anos)."
    },
    {
      id: "des-teoria-wallon-bronf-e04",
      difficulty: "facil",
      question: "Como Henri Wallon caracteriza o estágio da puberdade e adolescência (a partir de cerca de 11 anos) em contraste com o estágio categorial anterior?",
      options: [
        "Como uma continuação serena do predomínio cognitivo centrífugo, sem abalos corporais ou afetivos.",
        "Como o desaparecimento definitivo das emoções em favor de uma racionalidade puramente objetiva.",
        "Como um retorno literal ao estágio sensório-motor, marcado pela perda das categorias intelectuais.",
        "Como o rompimento do equilíbrio categorial pelas mudanças corporais, retornando ao predomínio afetivo e centrípeto."
      ],
      correctIndex: 3,
      explanation: "Para Wallon, a puberdade promove nova crise que desestabiliza o equilíbrio do período categorial: as rápidas transformações corporais e hormonais recolocam o sujeito em movimento centrípeto, com intensa vida afetiva, oposição, ambivalência e busca de valores e identidade autônoma."
    },
    {
      id: "des-teoria-wallon-bronf-e05",
      difficulty: "facil",
      question: "Na visão de Henri Wallon sobre a socialização no estágio categorial (cerca de 6 a 11 anos), qual transformação ocorre na relação da criança com os grupos sociais?",
      options: [
        "A criança diferencia melhor o eu do outro, participa de grupos variados e assume papéis distintos conforme o contexto.",
        "A criança mantém-se fundida ao ambiente familiar imediato, incapaz de cooperar com pares fora de casa.",
        "A criança recusa qualquer atividade coletiva organizada devido à intensificação da crise de oposição dos 3 anos.",
        "A criança abandona completamente o aprendizado escolar para concentrar-se apenas na sedução dos adultos."
      ],
      correctIndex: 0,
      explanation: "Wallon destaca que, no estágio categorial (idade escolar), a redução do sincretismo permite à criança reconhecer-se como membro de diferentes grupos (família, turma, time), assumindo papéis intercambiáveis e desenvolvendo cooperação e pensamento categorial."
    },
    {
      id: "des-teoria-wallon-bronf-e06",
      difficulty: "facil",
      question: "No modelo ecológico de Urie Bronfenbrenner (1979), as interações cotidianas face a face de um menino com sua professora na sala de aula e a reunião periódica entre essa professora e os pais do menino exemplificam, respectivamente:",
      options: [
        "Exossistema (interação direta em sala) e macrossistema (reunião escola-família).",
        "Microssistema (ambiente imediato em sala) e mesossistema (articulação entre família e escola).",
        "Mesossistema (relação com a professora) e cronossistema (diálogo entre adultos responsáveis).",
        "Macrossistema (rotina da escola) e microssistema (políticas públicas educacionais vigentes)."
      ],
      correctIndex: 1,
      explanation: "Em A Ecologia do Desenvolvimento Humano (1979), Bronfenbrenner define o microssistema como o contexto imediato em que a pessoa interage diretamente (sala de aula) e o mesossistema como o sistema de interconexões entre dois ou mais microssistemas da criança (família–escola)."
    },
    {
      id: "des-teoria-wallon-bronf-e07",
      difficulty: "facil",
      question: "Qual situação ilustra com exatidão o conceito de 'exossistema' na Teoria Bioecológica de Urie Bronfenbrenner?",
      options: [
        "A leitura diária de histórias feita pelo pai com o filho pequeno antes de dormir no quarto.",
        "A conversa de avaliação realizada entre a mãe e a pedagoga da creche na saída da aula.",
        "Uma decisão da secretaria municipal de saúde que fecha o posto de pediatria do bairro onde a criança mora.",
        "A transição histórica de uma geração inteira que cresceu conectada a redes sociais digitais."
      ],
      correctIndex: 2,
      explanation: "O exossistema (Bronfenbrenner, 1979) engloba contextos dos quais a criança não participa diretamente como agente ativo, mas nos quais ocorrem decisões ou eventos que repercutem sobre seus microssistemas — como a gestão de serviços públicos ou o local de trabalho dos pais."
    },
    {
      id: "des-teoria-wallon-bronf-e08",
      difficulty: "facil",
      question: "Crenças culturais amplamente compartilhadas sobre o valor da infância, normas jurídicas nacionais contra o castigo físico e desigualdades estruturais de classe compõem qual nível do modelo de Urie Bronfenbrenner?",
      options: [
        "Microssistema, por se manifestarem apenas no diálogo direto entre irmãos dentro de casa.",
        "Mesossistema, por representarem apenas a soma de dois ambientes imediatos frequentados pela criança.",
        "Exossistema, por se restringirem ao ambiente profissional específico dos cuidadores imediatos.",
        "Macrossistema, que funciona como matriz cultural, ideológica, econômica e institucional abrangente."
      ],
      correctIndex: 3,
      explanation: "Para Bronfenbrenner (1979/2005), o macrossistema consiste no padrão global de ideologias, valores culturais, sistemas econômicos, leis e costumes de uma sociedade ou subcultura, funcionando como o 'projeto arquitetônico' que permeia micro, meso e exossistemas."
    },
    {
      id: "des-teoria-wallon-bronf-e09",
      difficulty: "facil",
      question: "Pesquisadores acompanham famílias após o divórcio parental e notam que o estresse infantil é mais agudo no primeiro ano após a separação e tende a reorganizar-se dois a três anos depois, variando também conforme a época histórica em que o divórcio deixou de ser tabu. Em Bronfenbrenner, essa dimensão temporal corresponde ao:",
      options: [
        "Cronossistema, que integra mudanças biográficas individuais e transformações sócio-históricas ao longo do tempo.",
        "Microssistema, que mede exclusivamente a frequência de contato físico diário dentro da mesma residência.",
        "Exossistema, que se limita às decisões judiciais tomadas no fórum sem relação com a passagem dos anos.",
        "Mesossistema, que representa a sobreposição espacial fixa entre a casa materna e a casa paterna."
      ],
      correctIndex: 0,
      explanation: "O cronossistema (Bronfenbrenner, 1986/2005) acrescenta a dimensão temporal ao modelo ecológico, captando tanto a consistência e a mudança nas transições de vida do indivíduo quanto o momento sócio-histórico em que esses eventos acontecem."
    },
    {
      id: "des-teoria-wallon-bronf-e10",
      difficulty: "medio",
      question: "Por que Henri Wallon afirmou que o ser humano é 'geneticamente social' já ao nascer, relacionando essa tese à imaturidade motora do recém-nascido?",
      options: [
        "Porque o neonato nasce com vocabulário verbal pré-programado que dispensa interação afetiva com adultos.",
        "Porque sua imperícia motora torna a sobrevivência impossível sem o outro, sendo a emoção o primeiro elo social.",
        "Porque a biologia determina completamente o caráter social do bebê, dispensando cultura e aprendizagem.",
        "Porque o bebê humano consegue locomover-se e alimentar-se sozinho logo nas primeiras semanas de vida."
      ],
      correctIndex: 1,
      explanation: "Em A Evolução Psicológica da Criança (1941), Wallon destaca a 'imperícia' fisiológica inicial do recém-nascido: incapaz de sobreviver sozinho, seus espasmos e choros ganham sentido ao mobilizar o adulto. Assim, a emoção opera como ponte biológica-social constitutiva da espécie."
    },
    {
      id: "des-teoria-wallon-bronf-e11",
      difficulty: "medio",
      question: "Na terceira subfase do estágio do personalismo (~5 anos) descrita por Henri Wallon — a fase da imitação — qual dinâmica psicológica peculiar caracteriza a relação da criança com modelos admirados?",
      options: [
        "A criança copia mecanicamente qualquer movimento aleatório sem selecionar modelos nem envolver afetividade.",
        "A criança recusa imitar adultos ou personagens, mantendo o negativismo puro típico dos 3 anos.",
        "A criança apropria-se de gestos e papéis de pessoas admiradas em relação ambivalente de encanto e rivalidade.",
        "A criança substitui a imitação corporal pela abstração científica pura típica do estágio categorial."
      ],
      correctIndex: 2,
      explanation: "Para Wallon (1941/1945), a imitação inteligente aos 5 anos não é cópia vazia: motivada por admiração (e certa rivalidade), a criança 'incorpora' traços de modelos valorizados para enriquecer e diferenciar a própria personalidade, preparando o salto para o pensamento categorial."
    },
    {
      id: "des-teoria-wallon-bronf-e12",
      difficulty: "medio",
      question: "Derivado diretamente dos estudos de Henri Wallon sobre tônus muscular e emoção (e sistematizado por Julián de Ajuriaguerra), o que designa o conceito de 'diálogo tônico' na primeira infância?",
      options: [
        "A conversa verbal estruturada entre mãe e bebê baseada na repetição de sílabas canônicas aos 10 meses.",
        "O treinamento físico sistemático dos membros inferiores do bebê para antecipar a marcha independente.",
        "A alternância entre aulas expositivas e atividades recreativas motoras no ensino fundamental.",
        "A comunicação corporal-afetiva entre as variações tônicas do bebê (tensão/relaxamento) e o ajuste postural do cuidador."
      ],
      correctIndex: 3,
      explanation: "Wallon demonstrou que o tônus muscular é a base fisiológica da emoção e da postura. No diálogo tônico, a hipertonia de angústia ou fome do bebê encontra o aconchego e o ajuste muscular do cuidador, instaurando a primeira forma de reciprocidade comunicativa antes da fala."
    },
    {
      id: "des-teoria-wallon-bronf-e13",
      difficulty: "medio",
      question: "No conjunto funcional do 'ato motor', Henri Wallon distingue duas funções complementares da motricidade humana. Quais são elas e qual seu papel respectivo?",
      options: [
        "Função cinética (deslocamento e ação instrumental sobre o mundo físico) e função tônica/postural (expressão emocional e sustentação corporal).",
        "Função reflexa involuntária (ativa só até 3 meses) e função proposicional verbal (ativa apenas na adolescência).",
        "Função centrípeta (corrida e salto em espaços amplos) e função centrífuga (imobilidade absoluta durante o sono).",
        "Função hereditária fixa (controle dos membros superiores) e função cultural (controle exclusivo dos membros inferiores)."
      ],
      correctIndex: 0,
      explanation: "Wallon rejeitou reduzir o movimento humano à mecânica de deslocamento: além da função cinética/clônica (agir sobre objetos e deslocar-se no espaço), a motricidade exerce função tônica/postural, indispensável tanto para sustentar a atenção quanto para expressar afetos."
    },
    {
      id: "des-teoria-wallon-bronf-e14",
      difficulty: "medio",
      question: "Em A Ecologia do Desenvolvimento Humano (1979), como Urie Bronfenbrenner define uma 'transição ecológica' — apontando-a simultaneamente como consequência e motor do desenvolvimento?",
      options: [
        "Uma mudança climática ou geográfica extrema que obriga uma comunidade inteira a migrar de continente.",
        "Uma alteração na posição da pessoa no ambiente ecológico devido a mudança de papel, de contexto ou de ambos.",
        "A passagem biológica obrigatória de um estágio cognitivo universal para outro na mesma idade exata.",
        "A retirada definitiva do pesquisador do ambiente naturalístico para conduzir testes em laboratório."
      ],
      correctIndex: 1,
      explanation: "Para Bronfenbrenner (1979), transições ecológicas — como o nascimento de um irmão, a entrada na creche, a mudança de escola, o primeiro emprego ou a aposentadoria — alteram papéis, expectativas e relações, servindo como experimentos naturais privilegiados para o desenvolvimento."
    },
    {
      id: "des-teoria-wallon-bronf-e15",
      difficulty: "medio",
      question: "Ao propor o critério de 'validade ecológica' na pesquisa em psicologia do desenvolvimento, qual preocupação metodológica central Urie Bronfenbrenner (1979) formulou?",
      options: [
        "Proibir qualquer uso de métodos experimentais ou análises quantitativas no estudo do comportamento infantil.",
        "Garantir que toda pesquisa psicológica seja conduzida exclusivamente em florestas ou áreas rurais abertas.",
        "Verificar se o ambiente vivido pelo participante na pesquisa possui de fato as propriedades psicológicas supostas pelo investigador.",
        "Substituir a observação de famílias reais por simulações padronizadas idênticas para todas as culturas."
      ],
      correctIndex: 2,
      explanation: "Bronfenbrenner (1979) esclareceu que validade ecológica não significa banir experimentos nem se reduz a 'estar fora do laboratório': exige assegurar que o significado percebido do contexto pelo participante corresponda às condições que o pesquisador assume estar investigando."
    },
    {
      id: "des-teoria-wallon-bronf-e16",
      difficulty: "medio",
      question: "No modelo bioecológico PPCT (Bronfenbrenner & Morris, 2006), para que uma interação cotidiana funcione efetivamente como 'processo proximal' promotor de desenvolvimento, quais características ela precisa reunir?",
      options: [
        "Ser um evento extraordinário e pontual, unilateralmente conduzido pelo adulto e mantido sempre no mesmo nível simples.",
        "Ocorrer exclusivamente em instituições escolares formais, dispensando a participação ativa da criança.",
        "Acontecer de modo esporádico ao longo de poucos dias, independentemente da reciprocidade emocional entre os envolvidos.",
        "Ocorrer com regularidade por períodos prolongados, de forma recíproca e tornando-se progressivamente mais complexa."
      ],
      correctIndex: 3,
      explanation: "Segundo a Proposição I de Bronfenbrenner e Morris (2006), processos proximais (como brincar junto, ler com a criança, resolver problemas ou aprender novas habilidades) só atuam como motores eficazes quando são regulares, duradouros, bidirecionais e crescentemente complexos."
    },
    {
      id: "des-teoria-wallon-bronf-e17",
      difficulty: "medio",
      question: "No componente 'Pessoa' do modelo PPCT (Bronfenbrenner & Morris, 2006), considere três traços de uma criança: (I) curiosidade e persistência diante de tarefas; (II) domínio linguístico e boa saúde; (III) aparência alegre e idade aparente que despertam sorrisos imediatos. Eles exemplificam, respectivamente, características de:",
      options: [
        "Força (disposições), Recurso e Demanda.",
        "Demanda, Força (disposições) e Recurso.",
        "Recurso, Demanda e Força (disposições).",
        "Microssistema, Mesossistema e Exossistema."
      ],
      correctIndex: 0,
      explanation: "Bronfenbrenner e Morris (2006) classificam as características biopsicológicas da Pessoa em: Força/Disposição (que ativam ou inibem processos proximais, como curiosidade ou apatia), Recurso (competências, habilidades, saúde ou déficits) e Demanda (traços visíveis como idade, sexo ou temperamento aparente que evocam reações imediatas no meio)."
    },
    {
      id: "des-teoria-wallon-bronf-e18",
      difficulty: "medio",
      question: "Por que a noção de 'bidirecionalidade' é central na compreensão do microssistema proposta por Urie Bronfenbrenner?",
      options: [
        "Porque apenas os fatores biológicos da criança determinam a cultura familiar, sem influência dos pais.",
        "Porque a pessoa em desenvolvimento e seu ambiente imediato se influenciam mutuamente numa causalidade recíproca.",
        "Porque o desenvolvimento só ocorre quando dois sistemas externos (exossistema e macrossistema) atuam sem o microssistema.",
        "Porque a criança aprende apenas observando passivamente as condutas dos adultos, sem alterar o comportamento deles."
      ],
      correctIndex: 1,
      explanation: "Em Bronfenbrenner (1979/2005), a criança não é moldada unilateralmente pelo meio: suas características, choro, sorrisos e iniciativas transformam o comportamento dos cuidadores e professores, que por sua vez transformam a criança em ciclos contínuos de influência mútua."
    },
    {
      id: "des-teoria-wallon-bronf-e19",
      difficulty: "dificil",
      question: "Em As Origens do Pensamento na Criança (1945), Henri Wallon descreveu o 'pensamento por pares' (ou estrutura binária) como marca da inteligência pré-categorial sincrética. Como opera esse modo de raciocínio?",
      options: [
        "A criança articula três ou mais variáveis abstratas simultaneamente para estabelecer proporções matemáticas.",
        "A criança classifica objetos por inclusão hierárquica rigorosa, diferenciando gênero e espécie com precisão.",
        "A criança associa duas ideias ou palavras por assonância, contraste ou contiguidade imediata, sem mediação lógica estável.",
        "A criança recusa associar qualquer palavra a outra até adquirir o domínio completo da escrita ortográfica."
      ],
      correctIndex: 2,
      explanation: "Wallon (1945) observou que, antes do estágio categorial, a molécula básica do pensamento verbal é o 'par' (ex.: 'vento–árvore', 'noite–medo' ou rimas sonoras): a criança oscila entre dois termos colados sem conseguir introduzir critérios objetivos ou sistemas de relações mais amplos."
    },
    {
      id: "des-teoria-wallon-bronf-e20",
      difficulty: "dificil",
      question: "Inspirado no materialismo dialético, qual estatuto teórico Henri Wallon confere ao 'conflito' (como a crise de oposição dos 3 anos ou a tensão entre emoção e atividade intelectual) no percurso do desenvolvimento?",
      options: [
        "O conflito é sempre sinal de falha pedagógica ou psicopatologia que deve ser eliminado para preservar a harmonia.",
        "O conflito ocorre apenas na adolescência, sendo os cinco primeiros anos de vida caracterizados por linearidade contínua.",
        "O conflito explica-se unicamente por pulsões sexuais inconscientes reprimidas, sem relação com o meio social.",
        "O conflito é constitutivo e propulsor: as contradições internas e relacionais geram rupturas que promovem novas sínteses."
      ],
      correctIndex: 3,
      explanation: "A psicogenética de Wallon é profundamente dialética e descontínua: o desenvolvimento não avança em linha reta cumulativa, mas por crises, oposições e conflitos (endógenos e exógenos) cuja superação reorganiza a pessoa em patamares superiores de diferenciação."
    },
    {
      id: "des-teoria-wallon-bronf-e21",
      difficulty: "dificil",
      question: "Ao aplicar a teoria das emoções de Henri Wallon à psicologia escolar (como destacam Heloysa Dantas e Laurinda Ramalho de Almeida), o que caracteriza o chamado 'circuito perverso' da emoção diante de uma criança em crise emocional?",
      options: [
        "Quando o adulto se contagia pela emoção da criança e reage com igual descontrole, alimentando a crise e bloqueando a razão.",
        "Quando o professor acolhe a criança com serenidade e nomeia o conflito, reduzindo a tensão muscular e emocional.",
        "Quando a criança usa a linguagem escrita para refletir calmamente sobre uma frustração ocorrida no recreio.",
        "Quando o grupo de colegas estabelece regras cooperativas para resolver uma disputa durante o estágio categorial."
      ],
      correctIndex: 0,
      explanation: "Wallon mostrou que a emoção é altamente contagiosa e tende a obnubilar a atividade racional quando intensa. Se o educador entra no mesmo registro emocional explosivo, instaura-se o 'circuito perverso' que amplifica o descontrole; manter regulação e objetivar a situação ajuda a restabelecer a atividade intelectual."
    },
    {
      id: "des-teoria-wallon-bronf-e22",
      difficulty: "dificil",
      question: "Em As Origens do Pensamento na Criança (1945), Henri Wallon analisa fenômenos como tautologia, fabulação e perseveração nas explicações de crianças pré-categoriais. Que conquista do estágio categorial (6–11 anos) permite superar esse sincretismo?",
      options: [
        "A extinção completa da afetividade na vida escolar, tornando a criança insensível às relações com colegas.",
        "O progresso da disciplina mental e da diferenciação, que separa o eu do objeto, a causa do efeito e organiza categorias estáveis.",
        "O retorno à fusão emocional primária do primeiro ano de vida, reforçada pela coordenação motora reflexa.",
        "A substituição imediata do raciocínio concreto pela lógica proposicional combinatória logo aos seis anos."
      ],
      correctIndex: 1,
      explanation: "Para Wallon (1945), no sincretismo pré-categorial misturam-se sujeito e objeto, fantasia e fato, gerando tautologias ('chove porque chove') e fabulações. No estágio categorial, o ganho de controle tônico-atencional ('disciplina mental') e diferenciação intelectual possibilita classificar o real por atributos objetivos."
    },
    {
      id: "des-teoria-wallon-bronf-e23",
      difficulty: "dificil",
      question: "Ao acompanhar a evolução histórica da obra de Urie Bronfenbrenner entre 1979 e 2006, qual autocrítica decisiva levou o autor a reformular seu 'Modelo Ecológico' inicial no 'Modelo Bioecológico (PPCT)'?",
      options: [
        "Reconheceu que o contexto cultural não tem peso real e passou a defender explicações puramente genéticas.",
        "Abandonou os conceitos de microssistema, mesossistema e macrossistema por considerá-los empiricamente inválidos.",
        "Notou excessiva ênfase nos contextos ambientais e pouco foco nos processos proximais, no tempo e nas características da pessoa.",
        "Concluiu que apenas estudos realizados em laboratórios fechados garantem compreensão rigorosa da infância."
      ],
      correctIndex: 2,
      explanation: "Bronfenbrenner (1995/2005; Bronfenbrenner & Morris, 2006) fez autocrítica explícita ao 'excesso de contexto sem desenvolvimento' nos estudos inspirados em seu livro de 1979: a virada bioecológica (PPCT) recolocou os processos proximais no centro, integrando biopsicologia da Pessoa, Contexto e Tempo."
    },
    {
      id: "des-teoria-wallon-bronf-e24",
      difficulty: "dificil",
      question: "Na Proposição II do modelo bioecológico de Bronfenbrenner e Morris (2006), como se diferencia o papel primário dos processos proximais quanto aos desfechos de 'competência' e 'disfunção' em ambientes desiguais?",
      options: [
        "Processos proximais produzem exatamente o mesmo efeito sobre competência em ambientes caóticos e estáveis.",
        "Em ambientes favoráveis os processos proximais são irrelevantes, atuando apenas em contextos de pobreza extrema.",
        "Em ambientes desfavorecidos e instáveis, processos proximais fortes eliminam completamente qualquer efeito do macrossistema.",
        "Em ambientes estáveis e ricos eles têm maior impacto para promover competência; em ambientes desfavorecidos, para amortecer disfunções."
      ],
      correctIndex: 3,
      explanation: "Bronfenbrenner e Morris (2006) formularam a interação Processo × Contexto: em contextos estáveis e com recursos, processos proximais efetivos maximizam a atualização de competências; já em contextos instáveis ou desfavorecidos, seu impacto proporcionalmente maior consiste em proteger a criança contra disfunções desenvolvimentais."
    },
    {
      id: "des-teoria-wallon-bronf-e25",
      difficulty: "dificil",
      question: "Influenciado pela psicologia de campo de Kurt Lewin, qual papel Urie Bronfenbrenner atribuiu à 'experiência subjetiva' (propriedades fenomenológicas do ambiente) na formulação madura da Teoria Bioecológica (2005)?",
      options: [
        "As características objetivas do ambiente e o modo subjetivo como a pessoa as vivencia e significa atuam conjuntamente.",
        "Apenas indicadores objetivos de renda e espaço físico influenciam o desenvolvimento, sendo irrelevante a vivência subjetiva.",
        "Apenas a percepção subjetiva importa, podendo-se ignorar condições materiais reais de pobreza ou violência estrutural.",
        "A experiência subjetiva entra em cena somente na velhice, não operando durante a infância ou a adolescência."
      ],
      correctIndex: 0,
      explanation: "Em Making Human Beings Human (2005), Bronfenbrenner destacou que o termo 'experiência' é central na Teoria Bioecológica: os ambientes operam tanto por suas condições materiais objetivas quanto pelos significados emocionais e perceptivos construídos pela pessoa — retomando a tradição fenomenológica de Kurt Lewin."
    },
    {
      id: "des-teoria-wallon-bronf-e26",
      difficulty: "dificil",
      question: "Como cofundador do programa norte-americano Head Start (1965), Urie Bronfenbrenner defendeu uma lógica sistêmica para políticas públicas voltadas à infância em vulnerabilidade. Qual diretriz reflete fielmente essa aplicação bioecológica?",
      options: [
        "Focar exclusivamente no treino cognitivo isolado da criança na pré-escola, afastando a família das decisões educativas.",
        "Articular ações simultâneas na criança, na família (mesossistema), nos serviços comunitários/trabalho (exossistema) e na legislação (macrossistema).",
        "Aguardar a adolescência para iniciar intervenções sociais, pois a primeira infância é pouco sensível ao contexto.",
        "Substituir políticas públicas estruturais de saúde e renda por orientações individuais desconectadas das condições de vida."
      ],
      correctIndex: 1,
      explanation: "Bronfenbrenner argumentou que programas compensatórios centrados só na criança perdem força se o restante de sua ecologia permanece precário. Por isso, o Head Start integrou educação infantil, envolvimento ativo dos pais, assistência médica/nutricional e suporte comunitário em múltiplos níveis ecológicos."
    }
  ]);

  add("des-fase-prenatal-primeira", [
    {
      id: "des-fase-prenatal-primeira-e01",
      difficulty: "facil",
      question: "Entre os sete princípios do desenvolvimento do ciclo vital formulados por Paul Baltes (1987) e adotados por Papalia e Martorell, o que enuncia o princípio da 'plasticidade'?",
      options: [
        "Que as capacidades cognitivas e físicas ficam definitivamente fixadas ao término da primeira infância.",
        "Que muitas habilidades podem ser aprimoradas por treino e experiência em várias idades, embora com limites.",
        "Que todo traço humano é moldado exclusivamente pelo ambiente cultural, sem qualquer restrição biológica.",
        "Que o desenvolvimento segue uma trajetória estritamente ascendente de ganhos contínuos até a velhice."
      ],
      correctIndex: 1,
      explanation: "Paul Baltes (1987) define plasticidade como a modificabilidade intraindividual do desempenho — memória, força e habilidades podem melhorar com prática e intervenções ao longo da vida —, ressaltando contudo que a plasticidade não é ilimitada e varia conforme a idade e o domínio."
    },
    {
      id: "des-fase-prenatal-primeira-e02",
      difficulty: "facil",
      question: "Durante o estágio germinativo do desenvolvimento pré-natal (da concepção até cerca de 2 semanas), qual evento biológico crucial precisa concluir-se com sucesso para a continuidade da gestação?",
      options: [
        "A formação completa dos pulmões e o acúmulo de gordura subcutânea sob a pele do feto.",
        "O início dos movimentos respiratórios fetais e da audição da voz materna no útero.",
        "A divisão celular rápida do zigoto em blastocisto e sua implantação na parede uterina.",
        "A diferenciação dos membros superiores e o fechamento definitivo do tubo neural embrionário."
      ],
      correctIndex: 2,
      explanation: "Segundo Papalia e Martorell, no estágio germinativo (0–2 semanas) o zigoto divide-se rapidamente, forma o blastocisto e migra pela tuba uterina até implantar-se no endométrio; simultaneamente iniciam-se as estruturas de suporte (placenta, cordão umbilical e saco amniótico)."
    },
    {
      id: "des-fase-prenatal-primeira-e03",
      difficulty: "facil",
      question: "Em contraste com o estágio embrionário, qual conjunto de processos caracteriza principalmente o estágio fetal (da 8ª semana de gestação até o nascimento) segundo Papalia e Martorell?",
      options: [
        "Rápido crescimento corporal, refinamento funcional dos órgãos já formados e respostas sensoriais como audição.",
        "Implantação inicial do blastocisto na mucosa uterina com vulnerabilidade regida pela lei do tudo ou nada.",
        "Formação inaugural e rudimentar do coração, cérebro e membros a partir das três camadas germinativas.",
        "Ausência total de atividade motora, sensorial ou de aprendizagem auditiva até o momento exato do parto."
      ],
      correctIndex: 0,
      explanation: "No estágio fetal (8ª semana ao parto), marcado pelo aparecimento das primeiras células ósseas, os órgãos estruturados na organogênese crescem aceleradamente e amadurecem funcionalmente; o feto movimenta-se, engole líquido amniótico e já ouve e reconhece padrões da voz materna."
    },
    {
      id: "des-fase-prenatal-primeira-e04",
      difficulty: "facil",
      question: "Durante o exame pediátrico, um recém-nascido ouve um som súbito intenso e, instantaneamente, abre os braços e as pernas estendendo os dedos, para logo em seguida recolhê-los em direção ao tronco como em um abraço. Qual reflexo neonatal se manifestou?",
      options: [
        "Reflexo de busca (enraizamento), ligado à localização tátil da fonte de alimentação.",
        "Reflexo de Babinski, caracterizado pela abertura em leque dos dedos do pé ao estímulo plantar.",
        "Reflexo de preensão palmar, disparado pela pressão firme de um objeto sobre a palma da mão.",
        "Reflexo de Moro (sobressalto), reação protetora primitiva que tende a desaparecer nos primeiros meses."
      ],
      correctIndex: 3,
      explanation: "O reflexo de Moro é disparado por ruído forte ou sensação súbita de perda de apoio da cabeça, provocando abdução seguida de adução dos braços; sua presença simétrica ao nascer e desaparecimento entre 3 e 6 meses são indicadores importantes de maturação neurológica."
    },
    {
      id: "des-fase-prenatal-primeira-e05",
      difficulty: "facil",
      question: "Na aplicação clínica da Escala de Apgar (pontuação total de 0 a 10 no 1º e no 5º minuto de vida), o que indicam respectivamente um escore entre 7 e 10 e um escore abaixo de 4?",
      options: [
        "Boa condição física inicial (7–10) versus necessidade de reanimação e assistência médica de emergência (< 4).",
        "Alto quociente intelectual futuro (7–10) versus diagnóstico fechado de deficiência intelectual (< 4).",
        "Necessidade de UTI neonatal imediata (7–10) versus adaptação cardiorrespiratória excelente (< 4).",
        "Temperamento infantil fácil (7–10) versus temperamento infantil difícil segundo Thomas e Chess (< 4)."
      ],
      correctIndex: 0,
      explanation: "Conforme Papalia e Martorell, cada um dos cinco critérios do Apgar (aparência, pulso, irritabilidade reflexa, tônus muscular e respiração) recebe de 0 a 2 pontos: escores de 7 a 10 indicam boa condição imediata; de 4 a 6 requerem suporte; de 0 a 3 exigem intervenção de emergência imediata."
    },
    {
      id: "des-fase-prenatal-primeira-e06",
      difficulty: "facil",
      question: "Qual sequência representa a ordem típica dos marcos motores grossos durante o primeiro ano de vida descrita por Papalia e Martorell?",
      options: [
        "Andar sem apoio → engatinhar → sentar sem apoio → rolar → sustentar a cabeça.",
        "Sustentar a cabeça → rolar → sentar sem apoio → engatinhar/ficar em pé com apoio → andar sem apoio.",
        "Sentar sem apoio → sustentar a cabeça → andar com apoio → rolar → correr com equilíbrio.",
        "Rolar → ficar em pé sem apoio → sustentar a cabeça → saltar com os dois pés → engatinhar."
      ],
      correctIndex: 1,
      explanation: "Obedecendo ao princípio cefalocaudal, o bebê primeiro controla a cabeça (2–4 meses), rola (4–5 meses), senta sem apoio (~6–7 meses), engatinha ou fica de pé apoiado (~8–10 meses) e caminha sem apoio em torno de 12 meses — sempre respeitando ampla faixa de variabilidade normal."
    },
    {
      id: "des-fase-prenatal-primeira-e07",
      difficulty: "facil",
      question: "De acordo com as pesquisas sobre capacidades sensoriais neonatais apresentadas por Papalia e Martorell, qual sentido é o MENOS desenvolvido no momento do nascimento?",
      options: [
        "O tato, pois o recém-nascido ainda não responde à pressão na bochecha nem a variações térmicas.",
        "A audição, pois o sistema auditivo só começa a captar sons humanos a partir do sexto mês pós-natal.",
        "A visão, que apresenta baixa acuidade inicial (~20/200 a 20/400) e melhor foco entre 20 e 30 cm.",
        "O paladar e o olfato, pois o neonato não distingue o sabor doce do amargo nem o cheiro do leite materno."
      ],
      correctIndex: 2,
      explanation: "Ao nascer, tato, audição, olfato e paladar já estão bastante funcionais (o bebê prefere doces e reconhece o cheiro e a voz da mãe). A visão é o sentido menos maduro ao nascimento, mas evolui rapidamente nos primeiros 6 meses até atingir visão binocular e acuidade próxima à adulta."
    },
    {
      id: "des-fase-prenatal-primeira-e08",
      difficulty: "facil",
      question: "Na evolução da comunicação durante o primeiro ano de vida (Papalia & Martorell), qual sequência cronológica descreve corretamente a transição das vocalizações pré-linguísticas até a primeira palavra com sentido de frase (holófrase)?",
      options: [
        "Fala telegráfica → balbucio canônico → choro → holófrase.",
        "Balbucio canônico → arrulho/gorjeio → holófrase → choro reflexo.",
        "Holófrase → sobrerregularização → arrulho/gorjeio → balbucio.",
        "Choro → arrulho/gorjeio (~2–3 meses) → balbucio (~6–10 meses) → holófrase (~10–14 meses)."
      ],
      correctIndex: 3,
      explanation: "Os bebês progridem do choro neonatal para sons vocálicos prazerosos (arrulho/gorjeio entre 2 e 3 meses), depois combinam consoantes e vogais repetidas ('mamama', balbucio entre 6 e 10 meses) e, por volta dos 12 meses, emitem a primeira palavra isolada com valor de frase inteira (holófrase)."
    },
    {
      id: "des-fase-prenatal-primeira-e09",
      difficulty: "facil",
      question: "Por volta dos 8 a 11 meses, o bebê deixa de apanhar pequenas migalhas raspando-as com toda a palma da mão e passa a segurá-las com precisão entre a ponta do polegar e a do indicador. Esse marco da motricidade fina é a:",
      options: [
        "Preensão em pinça, conquista que ilustra o princípio proximodistal de controle progressivo das extremidades.",
        "Reação circular terciária, conquista que marca o domínio definitivo da fala telegráfica aos 12 meses.",
        "Preensão palmar reflexa involuntária, presente exclusivamente nas primeiras quatro semanas após o parto.",
        "Lateralidade manual consolidada, que define definitivamente o hemisfério dominante antes do primeiro ano."
      ],
      correctIndex: 0,
      explanation: "A evolução da preensão palmar grossa para a preensão em pinça fina (polegar + indicador) exemplifica perfeitamente o princípio proximodistal (do centro do corpo e braços em direção às pontas dos dedos), ampliando drasticamente a exploração manual na primeira infância."
    },
    {
      id: "des-fase-prenatal-primeira-e10",
      difficulty: "medio",
      question: "Além do álcool, Papalia e Martorell destacam outros fatores pré-natais críticos para a saúde embrionária e fetal. Qual associação entre fator ambiental materno e risco gestacional está cientificamente correta?",
      options: [
        "Tabagismo materno protege contra baixo peso ao nascer; deficiência de ácido fólico eleva a acuidade visual neonatal.",
        "Deficiência de ácido fólico eleva o risco de defeitos do tubo neural; tabagismo associa-se a baixo peso e prematuridade.",
        "Infecções virais como rubéola e Zika afetam o feto apenas durante o trabalho de parto, nunca no primeiro trimestre.",
        "Apenas drogas ilícitas atravessam a barreira placentária, sendo nicotina e fármacos prescritos totalmente bloqueados."
      ],
      correctIndex: 1,
      explanation: "Papalia e Martorell ressaltam que a suplementação de ácido fólico antes e no início da gestação previne defeitos do tubo neural (como espinha bífida e anencefalia), enquanto o tabagismo materno é o maior fator evitável associado a baixo peso ao nascer, prematuridade e Síndrome da Morte Súbita."
    },
    {
      id: "des-fase-prenatal-primeira-e11",
      difficulty: "medio",
      question: "Na neonatologia revisada por Papalia e Martorell, como se define um recém-nascido de 'baixo peso ao nascer' e por que o Método Canguru (contato pele a pele precoce) é amplamente recomendado para bebês prematuros?",
      options: [
        "Peso abaixo de 3.500 g; o Método Canguru serve exclusivamente para substituir a amamentação materna.",
        "Peso abaixo de 1.000 g; o Método Canguru é indicado apenas após o bebê completar seis meses de idade.",
        "Peso abaixo de 2.500 g; o contato pele a pele estabiliza temperatura, respiração, ganho de peso e vínculo afetivo.",
        "Qualquer bebê nascido após 40 semanas; o Método Canguru reduz o sono profundo e acelera o desmame precoce."
      ],
      correctIndex: 2,
      explanation: "Baixo peso ao nascer define-se por peso inferior a 2.500 g (podendo resultar de prematuridade — < 37 semanas — ou restrição de crescimento intrauterino/PIG). O Método Canguru comprovadamente auxilia na termorregulação, estabilidade cardiorrespiratória, aleitamento, ganho ponderal e vinculação parental."
    },
    {
      id: "des-fase-prenatal-primeira-e12",
      difficulty: "medio",
      question: "Qual diferença fundamental distingue a Escala de Avaliação Comportamental Neonatal de Brazelton (NBAS) da Escala de Apgar na avaliação do recém-nascido?",
      options: [
        "O Apgar avalia o bebê aos 2 anos de idade; a NBAS é aplicada exclusivamente no 1º minuto na sala de parto.",
        "A NBAS mensura apenas o peso e o perímetro cefálico; o Apgar avalia a qualidade do apego com os pais.",
        "Ambas aplicam exatamente os mesmos cinco sinais vitais, variando apenas a nota máxima de corte clínico.",
        "O Apgar rastreia rapidamente sinais vitais imediatos ao nascer; a NBAS avalia organização neurocomportamental e responsividade social até 2 meses."
      ],
      correctIndex: 3,
      explanation: "Enquanto o Apgar (1º e 5º minutos) foca sobrevivência e estabilidade física imediata, a Escala de Brazelton (NBAS) examina em profundidade, até o segundo mês, a organização motora, reflexos, regulação de estados (sono/vigília/choro) e respostas a estímulos físicos e sociais do neonato."
    },
    {
      id: "des-fase-prenatal-primeira-e13",
      difficulty: "medio",
      question: "No experimento clássico do 'abismo visual' (visual cliff — Gibson & Walk, 1960; aprofundado por Joseph Campos e colegas), o que pesquisas posteriores revelaram sobre a relação entre percepção de profundidade e o medo de alturas em bebês?",
      options: [
        "Bebês detectam profundidade cedo, mas a cautela diante da borda fortalece-se com a experiência de engatinhar e pistas emocionais parentais.",
        "Bebês nascem com pavor inato de alturas desde a primeira semana de vida, recusando olhar sobre superfícies transparentes.",
        "Bebês só desenvolvem qualquer percepção visual de profundidade após completarem dois anos de idade e dominarem a fala.",
        "A experiência de engatinhar elimina completamente a cautela diante de degraus, fazendo bebês experientes caírem mais vezes."
      ],
      correctIndex: 0,
      explanation: "Embora bebês de poucos meses já percebam profundidade (alterações cardíacas sobre o lado fundo), Campos et al. mostraram que a cautela protetora no abismo visual emerge ligada à experiência de locomoção autônoma (engatinhar) e é fortemente modulada pela referenciação social (rosto alegre vs. assustado da mãe)."
    },
    {
      id: "des-fase-prenatal-primeira-e14",
      difficulty: "medio",
      question: "Um bebê de 11 meses vê um robô de brinquedo ruidoso se aproximar; antes de decidir se o toca ou recua chorando, ele olha atentamente para o rosto da mãe para ler sua reação emocional. Em psicologia do desenvolvimento, essa conduta chama-se:",
      options: [
        "Imitação diferida, baseada na reprodução de ações observadas dias antes na ausência do modelo.",
        "Referenciação social, busca ativa de informação emocional em um adulto confiável para guiar a ação diante de ambiguidade.",
        "Animismo infantil, atribuição pré-operatória de intenções e vida consciente ao robô mecânico.",
        "Sobrerregularização emocional, aplicação rígida de regras sociais aprendidas no ambiente escolar."
      ],
      correctIndex: 1,
      explanation: "A referenciação social (social referencing) consolida-se entre 8 e 12 meses: diante de situações novas ou incertas, o bebê monitora a expressão facial e a entonação do cuidador para avaliar segurança ou perigo, demonstrando compreensão emergente das emoções e intenções alheias."
    },
    {
      id: "des-fase-prenatal-primeira-e15",
      difficulty: "medio",
      question: "O que indicam as pesquisas psicolinguísticas revisadas por Papalia e Martorell sobre a 'fala dirigida à criança' (manhês / infant-directed speech), caracterizada por tom mais agudo, ritmo lento, vogais exageradas e frases curtas?",
      options: [
        "Prejudica a aquisição gramatical e deve ser evitada desde o nascimento em favor de discurso adulto formal.",
        "Ocorre apenas em países de língua inglesa, sendo ausente em línguas tonais ou culturas não ocidentais.",
        "Atraí a atenção do bebê, realça fronteiras entre palavras e fonemas e favorece o engajamento afetivo e a aprendizagem da língua.",
        "Retarda o aparecimento do balbucio canônico porque confunde o bebê com excesso de variações prosódicas."
      ],
      correctIndex: 2,
      explanation: "Ao contrário do mito popular de que falar de modo melodioso 'atrasa' o bebê, pesquisas transculturais (incluindo Kuhl e Fernald) comprovam que o manhês (IDS) captura a preferência auditiva infantil, facilita a segmentação de sons e palavras e fortalece a reciprocidade comunicativa."
    },
    {
      id: "des-fase-prenatal-primeira-e16",
      difficulty: "medio",
      question: "Aos 16 meses, uma criança usa a palavra 'sapatinho' apenas para o seu próprio par azul — recusando chamar os sapatos dos pais assim — e, ao mesmo tempo, chama cães, gatos e ovelhas de 'au-au'. Esses dois fenômenos linguísticos iniciais são, respectivamente:",
      options: [
        "Sobrerregularização gramatical e mapeamento rápido semântico.",
        "Superextensão semântica e subextensão semântica.",
        "Fala telegráfica e holófrase comunicativa.",
        "Subextensão (restringir demais a categoria) e superextensão (ampliar demais a categoria)."
      ],
      correctIndex: 3,
      explanation: "Na primeira infância, enquanto constroem fronteiras conceituais, crianças frequentemente cometem subextensão (aplicar um rótulo apenas a um exemplar específico, como só seu sapato) e superextensão (aplicar um rótulo amplamente demais com base em traços compartilhados, como 'au-au' para vários quadrúpedes)."
    },
    {
      id: "des-fase-prenatal-primeira-e17",
      difficulty: "medio",
      question: "Por que os paradigmas de 'habituação' e 'desabituação' (junto à técnica de preferência visual de Robert Fantz) revolucionaram o estudo da cognição de bebês que ainda não falam?",
      options: [
        "Porque a queda do tempo de olhar diante de um estímulo repetido e sua recuperação frente a um estímulo novo permitem inferir memória e discriminação.",
        "Porque permitem medir o quociente intelectual definitivo do recém-nascido com precisão idêntica às escalas Wechsler adultas.",
        "Porque demonstram que bebês preferem olhar indefinidamente para estímulos monótonos e idênticos sem jamais perder interesse.",
        "Porque dispensam qualquer inferência comportamental ao registrar diretamente o vocabulário compreendido pelo neonato."
      ],
      correctIndex: 0,
      explanation: "Papalia e Martorell destacam a habituação (diminuição da resposta visual quando um estímulo se torna familiar) e a desabituação (recuperação da atenção diante de um estímulo novo) como ferramentas decisivas: se o bebê volta a olhar mais para o novo estímulo, ele recordou o anterior e discriminou a diferença."
    },
    {
      id: "des-fase-prenatal-primeira-e18",
      difficulty: "medio",
      question: "Além dos três perfis clássicos de Thomas e Chess, Jerome Kagan investigou uma dimensão específica de temperamento de base biológica observável já aos 4 meses — a 'inibição comportamental' (timidez frente ao desconhecido). Como ela se caracteriza?",
      options: [
        "Alta busca impulsiva por riscos físicos e ausência completa de cautela diante de pessoas ou objetos desconhecidos.",
        "Alta reatividade motora e fisiológica (choro, agitação, amígdala mais reativa) diante de estímulos novos, tendendo a cautela social.",
        "Atraso global irreversível da linguagem expressiva causado exclusivamente por falta de escolarização precoce.",
        "Estabilidade absoluta de 100% até a vida adulta, totalmente imune a práticas parentais sensíveis e encorajadoras."
      ],
      correctIndex: 1,
      explanation: "Jerome Kagan mostrou que bebês 'altamente reativos' a novidades (luzes, sons, objetos) tendem com mais frequência a tornar-se crianças comportamentalmente inibidas (cautelosas/tímidas frente a estranhos), com marcadores fisiológicos associados; contudo, cuidados parentais sensíveis — sem superproteção nem pressão brusca — promovem flexibilidade."
    },
    {
      id: "des-fase-prenatal-primeira-e19",
      difficulty: "dificil",
      question: "Na genética do comportamento revisada por Papalia e Martorell, como se articulam os conceitos de 'canalização' e as três formas de correlação genótipo-ambiente descritas por Sandra Scarr e Kathleen McCartney (1983)?",
      options: [
        "Traços altamente canalizados dependem só do ambiente; correlações passiva, evocativa e ativa diminuem todas igualmente na adolescência.",
        "A inteligência é mais fortemente canalizada que a marcha; a correlação ativa predomina nos primeiros seis meses de vida.",
        "Traços fortemente canalizados (como andar) resistem a variações leves do meio; correlações passam de passiva (infância) a evocativa e ativa (nicho).",
        "A correlação genótipo-ambiente comprova que genes e experiências atuam como parcelas somadas independentes sem interação mútua."
      ],
      correctIndex: 2,
      explanation: "Habilidades como engatinhar e andar são altamente canalizadas (emergem sob ampla gama de ambientes típicos), enquanto cognição e personalidade admitem maior faixa de reação. Scarr e McCartney (1983) mostram que, na primeira infância, predomina a correlação passiva (pais fornecem genes e ambiente), crescendo depois a evocativa e a ativa (escolha de nicho)."
    },
    {
      id: "des-fase-prenatal-primeira-e20",
      difficulty: "dificil",
      question: "Estudos clássicos de Janet Werker e Patricia Kuhl revelaram que bebês de 6 meses discriminam contrastes fonêmicos de línguas que nunca ouviram, mas aos 10–12 meses perdem essa discriminação para sons não nativos enquanto afinam os da língua materna. Esse fenômeno denomina-se:",
      options: [
        "Amnésia infantil fonológica, provocada pela imaturidade transitória do hipocampo no final do primeiro ano.",
        "Período crítico irreversível da fala, provando que seres humanos não conseguem aprender idiomas estrangeiros após 1 ano.",
        "Déficit auditivo transitório do balbucio, causado pelo excesso de exposição à fala dirigida à criança (manhês).",
        "Estreitamento perceptual (perceptual narrowing), ilustrando ganho por especialização e perda simultânea (multidirecionalidade)."
      ],
      correctIndex: 3,
      explanation: "O estreitamento perceptual (Werker & Tees, 1984; Kuhl, 2004) mostra a plasticidade guiada pela experiência: o bebê 'cidadão do mundo' aos 6 meses torna-se especialista nos fonemas de seu idioma nativo aos 10–12 meses — exemplo emblemático da multidirecionalidade de Baltes (perde-se amplitude para ganhar eficiência)."
    },
    {
      id: "des-fase-prenatal-primeira-e21",
      difficulty: "dificil",
      question: "Na neurociência do desenvolvimento inicial (Greenough, Black & Wallace, 1987; Nelson et al., Bucharest Early Intervention Project), qual distinção separa o desenvolvimento cerebral 'expectante da experiência' do 'dependente da experiência'?",
      options: [
        "Expectante aguarda estímulos universais da espécie (luz, som, afeto) em janelas sensíveis; dependente ocorre por aprendizagens únicas toda a vida.",
        "Expectante refere-se apenas ao aprendizado de leitura e música; dependente refere-se à formação de reflexos neonatais no útero.",
        "Ambos cessam completamente aos 3 anos de idade, impedindo qualquer recuperação de crianças retiradas de institucionalização precoce.",
        "Dependente da experiência é vulnerável apenas a teratógenos químicos pré-natais, enquanto expectante atua somente na velhice."
      ],
      correctIndex: 0,
      explanation: "Circuitos expectantes da experiência (experience-expectant) evoluíram contando com estímulos universais básicos (visão, linguagem, cuidado afetivo responsivo) — por isso privação extrema em orfanatos prejudica gravemente o cérebro; já processos dependentes da experiência (experience-dependent) criam novas sinapses com aprendizagens individuais ao longo de toda a vida."
    },
    {
      id: "des-fase-prenatal-primeira-e22",
      difficulty: "dificil",
      question: "No experimento clássico do móbile atado ao tornozelo de bebês de 2 a 6 meses conduzido por Carolyn Rovee-Collier, e nos estudos de transferência intermodal (chupeta lisa vs. com saliências) de Meltzoff e Borton, o que ficou empiricamente demonstrado sobre bebês?",
      options: [
        "Bebês abaixo de 1 ano não possuem nenhuma forma de memória de longo prazo nem conseguem integrar tato e visão.",
        "Bebês possuem memória operante precoce dependente de contexto/pistas e conseguem integrar informações entre diferentes modalidades sensoriais.",
        "Bebês só aprendem a chutar o móbile após desenvolverem fala telegráfica e representações simbólicas verbais.",
        "A memória implícita motora surge somente após a consolidação da memória autobiográfica verbal na segunda infância."
      ],
      correctIndex: 1,
      explanation: "Carolyn Rovee-Collier provou que bebês de poucos meses retêm memórias procedurais por dias ou semanas (e as reativam com breves lembretes visuais), sendo essas memórias muito sensíveis ao contexto; já Meltzoff e Borton demonstraram percepção intermodal (transferência tato → visão) já nas primeiras semanas de vida."
    },
    {
      id: "des-fase-prenatal-primeira-e23",
      difficulty: "dificil",
      question: "No debate clássico sobre a aquisição da linguagem na primeira infância (Papalia & Martorell), como a perspectiva interacionista contemporânea integra as contribuições de B. F. Skinner e Noam Chomsky?",
      options: [
        "Adota exclusivamente a explicação de Skinner, atribuindo toda criatividade sintática infantil à imitação e reforço parental.",
        "Adota exclusivamente um inatismo rígido sem papel para a entrada linguística ou para a interação social cotidiana.",
        "Reconhece predisposições biológicas e aprendizagem estatística integradas à interação social responsiva e à motivação comunicativa.",
        "Rejeita tanto fatores biológicos quanto ambientais, atribuindo o surgimento da fala apenas à maturação dentária."
      ],
      correctIndex: 2,
      explanation: "Enquanto Skinner enfatizou reforço/imitação (insuficientes para explicar frases inéditas e sobrerregularizações) e Chomsky propôs um Dispositivo de Aquisição da Linguagem (DAL) inato, o consenso interacionista atual combina predisposições neurobiológicas e detecção estatística de padrões com trocas comunicativas ricas com cuidadores."
    },
    {
      id: "des-fase-prenatal-primeira-e24",
      difficulty: "dificil",
      question: "No clássico 'teste do espelho' (rouge test — Lewis & Brooks-Gunn, 1979), aplica-se discretamente uma mancha vermelha no nariz da criança sem que ela perceba e coloca-se a criança diante de um espelho. O que revela o fato de crianças entre 15 e 24 meses tocarem o próprio nariz em vez do reflexo?",
      options: [
        "Apenas o desaparecimento do reflexo de Moro e o amadurecimento da acuidade visual para a cor vermelha.",
        "A conquista definitiva da conservação de substância e da reversibilidade lógica operatória concreta.",
        "A consolidação completa da Teoria da Mente de segunda ordem e da compreensão de crenças falsas complexas.",
        "A emergência do autorreconhecimento conceitual (autoconceito objetivo), base para o surgimento de emoções autoconscientes."
      ],
      correctIndex: 3,
      explanation: "Antes de ~15 meses, bebês sorriem ou tocam o espelho como se houvesse outro bebê ali. Tocar o próprio nariz entre 15 e 24 meses indica autorreconhecimento conceitual ('aquele sou eu'), marco cognitivo-emocional que coincide com o uso de pronomes ('eu/meu') e o despontar de emoções autoconscientes como embaraço."
    },
    {
      id: "des-fase-prenatal-primeira-e25",
      difficulty: "dificil",
      question: "Em relação à Síndrome da Morte Súbita do Lactente (SMSL / SIDS) discutida em Papalia e Martorell, qual conjunto sintetiza o modelo etiológico de 'triplo risco' e a principal recomendação preventiva de saúde pública?",
      options: [
        "Convergência de vulnerabilidade biológica, janela crítica (pico 2–4 meses) e estressor ambiental; prevenir colocando o bebê para dormir de barriga para cima em superfície firme.",
        "Causada exclusivamente por vacinação neonatal de rotina; prevenir colocando o bebê para dormir de bruços sobre travesseiros macios.",
        "Ocorre apenas em bebês nascidos a termo após o primeiro ano; prevenir mantendo o quarto fortemente aquecido e com múltiplos cobertores.",
        "Determinada unicamente por falha genética mendeliana simples sem qualquer redução epidemiológica com mudanças na posição de dormir."
      ],
      correctIndex: 0,
      explanation: "O modelo de triplo risco (Filiano & Kinney) explica a SMSL pela interseção de vulnerabilidade subjacente (ex.: controle cardiorrespiratório no tronco encefálico), período crítico de desenvolvimento (pico entre 2 e 4 meses) e estressores externos. A campanha 'Dormir de Barriga para Cima' (decúbito dorsal), em colchão firme sem objetos soltos e sem fumaça de cigarro, reduziu drasticamente a mortalidade."
    },
    {
      id: "des-fase-prenatal-primeira-e26",
      difficulty: "dificil",
      question: "Estudos transculturais revisados por Papalia e Martorell mostram que bebês em certas comunidades da África Oriental e do Caribe sentam e andam mais cedo que a média norte-americana, enquanto bebês Ache (Paraguai), carregados quase continuamente no colo por segurança na floresta, andam mais tarde — sem qualquer prejuízo posterior. O que esse contraste evidencia?",
      options: [
        "Que existem hierarquias genéticas rígidas de inteligência motora entre diferentes grupos étnicos humanos.",
        "Que práticas culturais de cuidado e oportunidade motora modulam o ritmo dos marcos motores dentro de uma matriz maturacional flexível.",
        "Que o atraso cultural na marcha impede definitivamente o desenvolvimento motor fino e cognitivo na idade escolar.",
        "Que a maturação neurológica infantil independe totalmente de estímulos físicos, gravidade ou práticas cotidianas de cuidado."
      ],
      correctIndex: 1,
      explanation: "Esses achados clássicos (Super; Adolph & Robinson; Papalia & Martorell) ilustram o princípio de que o desenvolvimento motor resulta da interação entre maturação biológica e contexto cultural: práticas deliberadas de exercício aceleram sentar/andar, enquanto carregar no colo por proteção ecológica adia a marcha sem comprometer a competência motora futura."
    }
  ]);

  add("des-fase-segunda-infancia", [
    {
      id: "des-fase-segunda-infancia-e01",
      difficulty: "facil",
      question: "Na tipologia clássica de Diana Baumrind (1967/1971) aplicada à segunda infância, qual contraste diferencia exatamente o estilo parental 'autoritário' do estilo parental 'permissivo'?",
      options: [
        "O autoritário combina alta exigência e baixa responsividade afetiva; o permissivo combina alta responsividade e baixa exigência.",
        "O autoritário combina alta exigência e diálogo acolhedor; o permissivo combina baixa exigência e total indiferença afetiva.",
        "O autoritário evita qualquer punição ou controle de regras; o permissivo impõe obediência absoluta sem negociação verbal.",
        "Ambos apresentam alta responsividade afetiva, diferindo apenas pelo nível socioeconômico ou escolaridade dos responsáveis."
      ],
      correctIndex: 0,
      explanation: "Diana Baumrind diferenciou os estilos segundo exigência (controle/limites) e responsividade (afeto/aceitação): pais autoritários valorizam obediência rígida e punição com pouco acolhimento; pais permissivos são calorosos, mas exercem pouquíssimo controle ou exigência de maturidade."
    },
    {
      id: "des-fase-segunda-infancia-e02",
      difficulty: "facil",
      question: "No parque, um menino de 4 anos empurra um colega apenas para pegar o caminhão de plástico com o qual o outro brincava, sem intuito principal de magoá-lo. Em outro momento, após perder uma corrida, um colega de 6 anos chuta propositalmente o vencedor para machucá-lo. Segundo Papalia e Martorell, esses episódios exemplificam, respectivamente:",
      options: [
        "Agressão relacional (exclusão do grupo) e agressão instrumental (busca de um objeto).",
        "Agressão instrumental (meio para atingir um objetivo) e agressão hostil/aberta (intenção de ferir).",
        "Brincar turbulento cooperativo (luta simulada) e comportamento pró-social defensivo.",
        "Agressão hostil premeditada (comum aos 3 anos) e agressão instrumental (típica apenas dos 6 anos)."
      ],
      correctIndex: 1,
      explanation: "Na segunda infância predomina inicialmente a agressão instrumental — usada como ferramenta para obter um objeto, espaço ou privilégio (mais comum entre 2 e 5 anos). Com o aumento da compreensão social, surge também a agressão hostil, direcionada deliberadamente a causar dano ou revidar."
    },
    {
      id: "des-fase-segunda-infancia-e03",
      difficulty: "facil",
      question: "Ao ver um colega chorando após rasgar o próprio desenho na pré-escola, uma menina de 5 anos aproxima-se espontaneamente, abraça o amigo e oferece metade de sua folha para que ele faça outro. Em psicologia do desenvolvimento, essa conduta voluntária ilustra:",
      options: [
        "Egocentrismo afetivo pré-operatório, incapaz de reconhecer emoções alheias antes dos 7 anos.",
        "Conformidade heterônoma motivada exclusivamente pelo medo de receber castigo físico da professora.",
        "Comportamento pró-social baseado em empatia, que se expande visivelmente ao longo da segunda infância.",
        "Agressão relacional sutil disfarçada de cooperação para controlar a hierarquia social do grupo."
      ],
      correctIndex: 2,
      explanation: "Segundo Papalia e Martorell, o comportamento pró-social (ações voluntárias destinadas a ajudar, consolar ou compartilhar sem esperar recompensa externa) cresce na segunda infância impulsionado pela empatia, pela tomada de perspectiva emergente e por modelos parentais afetivos e indutivos."
    },
    {
      id: "des-fase-segunda-infancia-e04",
      difficulty: "facil",
      question: "Na classificação social do brincar de Mildred Parten (1932), qual diferença distingue o 'brincar associativo' do 'brincar cooperativo' na segunda infância?",
      options: [
        "No associativo a criança apenas observa os colegas de longe; no cooperativo cada criança brinca sozinha com peças iguais.",
        "No associativo as crianças brincam lado a lado sem conversar; no cooperativo não há qualquer divisão de papéis.",
        "Ambos ocorrem apenas antes dos 2 anos, desaparecendo completamente quando a criança entra na pré-escola.",
        "No associativo há interação e troca de brinquedos sem meta comum organizada; no cooperativo há objetivo compartilhado e divisão de papéis."
      ],
      correctIndex: 3,
      explanation: "Mildred Parten descreveu seis níveis de participação social no brincar: no brincar associativo (comum entre 3 e 4 anos), as crianças conversam e emprestam materiais, mas cada uma segue seu próprio enredo; no brincar cooperativo (mais frequente aos 4–6 anos), coordenam papéis complementares em torno de uma meta comum."
    },
    {
      id: "des-fase-segunda-infancia-e05",
      difficulty: "facil",
      question: "Uma criança de 4 anos que antes dizia corretamente 'eu fiz' e 'eu pus' passa subitamente a dizer 'eu fazi' e 'eu poni'. Como a psicolinguística apresentada em Papalia e Martorell interpreta essa mudança?",
      options: [
        "Sobrerregularização gramatical: indica avanço linguístico, pois a criança abstraiu regras morfológicas gerais e ainda aprende exceções.",
        "Regressão linguística patológica causada por perda da memória de trabalho e excesso de exposição a adultos.",
        "Fala telegráfica persistente que demonstra incapacidade de empregar verbos flexionados na segunda infância.",
        "Mapeamento rápido defeituoso que exige correção punitiva imediata para impedir atraso escolar irreversível."
      ],
      correctIndex: 0,
      explanation: "A sobrerregularização ocorre tipicamente entre 3 e 5 anos quando a criança generaliza regras gramaticais regulares (como conjugações padrão) a verbos irregulares. Longe de ser retrocesso, comprova domínio ativo da gramática produtiva da língua, ajustando-se espontaneamente com o uso."
    },
    {
      id: "des-fase-segunda-infancia-e06",
      difficulty: "facil",
      question: "Sobre os distúrbios transitórios do sono na segunda infância (Papalia & Martorell), qual contraste distingue corretamente 'pesadelos' de 'terrores noturnos'?",
      options: [
        "Pesadelos ocorrem na primeira hora de sono profundo sem lembrança posterior; terrores noturnos ocorrem de manhã com relato vívido.",
        "Pesadelos ocorrem no sono REM com despertar e lembrança do sonho; terrores noturnos ocorrem no sono profundo não-REM sem lembrança matinal.",
        "Terrores noturnos indicam invariavelmente transtorno psicótico infantil; pesadelos são raros em crianças de 3 a 6 anos.",
        "Ambos ocorrem exclusivamente durante sonecas diurnas e exigem despertar brusco imediato da criança para interromper o episódio."
      ],
      correctIndex: 1,
      explanation: "Papalia e Martorell diferenciam claramente ambos: pesadelos acontecem no sono REM (geralmente na segunda metade da noite), a criança acorda assustada, lembra-se do sonho e acalma-se com consolo; terrores noturnos surgem no sono profundo inicial (não-REM), com agitação intensa, despertar difícil e amnésia no dia seguinte."
    },
    {
      id: "des-fase-segunda-infancia-e07",
      difficulty: "facil",
      question: "Quanto à evolução da motricidade grossa e fina durante a segunda infância (3 a 6 anos), qual conquista reflete adequadamente a maturação típica entre os 3 e os 5 anos segundo Papalia e Martorell?",
      options: [
        "Apenas aos 6 anos a criança consegue caminhar sem apoio ou segurar um copo com as duas mãos.",
        "Entre 3 e 5 anos as habilidades motoras estagnam porque o cérebro concentra energia apenas na fala.",
        "A criança avança de saltar com ambos os pés e copiar formas simples aos 3 anos para equilibrar-se em um pé, usar tesoura e vestir-se aos 5.",
        "Aos 3 anos a criança já amarra cadarços com precisão e escreve frases cursivas completas com lateralidade madura."
      ],
      correctIndex: 2,
      explanation: "Com o fortalecimento muscular, mielinização e descida do centro de gravidade, a segunda infância traz rápidos progressos motores: dos 3 aos 5 anos a criança passa de correr desajeitado e rabiscos para pular em um pé só, subir escadas alternando os pés, recortar com tesoura e abotoar roupas."
    },
    {
      id: "des-fase-segunda-infancia-e08",
      difficulty: "facil",
      question: "Nos experimentos clássicos de John Flavell sobre aparência versus realidade, apresenta-se uma esponja pintada para parecer exatamente uma pedra. Após apalpá-la e descobrir que é macia, crianças de 3 anos ainda respondem que 'é uma pedra' (ou 'parece esponja'), enquanto crianças de 5–6 anos dizem que 'parece pedra, mas na verdade é esponja'. Esse avanço integra:",
      options: [
        "A consolidação definitiva do pensamento hipotético-dedutivo formal antes do ensino fundamental.",
        "O aumento da centração perceptiva, que impede distinguir forma visual e textura tátil aos 5 anos.",
        "O desaparecimento da função simbólica e da capacidade de participar de brincadeiras de faz de conta.",
        "A diferenciação entre aparência e realidade, ligada ao amadurecimento da Teoria da Mente na segunda infância."
      ],
      correctIndex: 3,
      explanation: "John Flavell demonstrou que, por volta dos 5 a 6 anos, as crianças superam a confusão pré-operatória entre como um objeto parece e o que ele realmente é, refletindo maior flexibilidade representacional e fortalecimento da Teoria da Mente (entender que a percepção pode divergir da realidade)."
    },
    {
      id: "des-fase-segunda-infancia-e09",
      difficulty: "facil",
      question: "Observa-se que uma menina de 4 anos usa frases curtas, simples e tom melodioso ao explicar um brinquedo ao irmão de 2 anos, mas usa sentenças mais longas e vocabulário detalhado ao falar com a mãe. Em Papalia e Martorell, essa habilidade exemplifica o avanço da:",
      options: [
        "Pragmática da linguagem, uso socialmente ajustado da fala conforme o ouvinte e o contexto comunicativo.",
        "Sobrerregularização sintática, aplicação indiscriminada de sufixos verbais a palavras irregulares.",
        "Fala privada egocêntrica, voltada exclusivamente ao planejamento silencioso sem intenção comunicativa.",
        "Amnésia infantil linguística, incapacidade de adaptar o vocabulário a diferentes interlocutores."
      ],
      correctIndex: 0,
      explanation: "A pragmática diz respeito ao conhecimento prático de como usar a linguagem para comunicar-se eficazmente em situações sociais (ajustar registro, esperar turnos, esclarecer mal-entendidos). Pesquisas de Shatz e Gelman mostraram que já aos 4 anos crianças adaptam sua fala à idade do ouvinte."
    },
    {
      id: "des-fase-segunda-infancia-e10",
      difficulty: "medio",
      question: "Enquanto Mildred Parten classificou o brincar pela dimensão social, Sara Smilansky (1968, citada em Papalia & Martorell) classificou-o segundo níveis de complexidade cognitiva. Qual sequência ordena corretamente os quatro tipos cognitivos do brincar de Smilansky?",
      options: [
        "Brincar dramático → brincar funcional → jogos formais com regras → brincar construtivo.",
        "Brincar funcional (movimentos repetitivos) → construtivo (criar objetos) → dramático (faz de conta) → jogos formais com regras.",
        "Brincar paralelo → brincar associativo → brincar cooperativo → brincar solitário independente.",
        "Jogos formais com regras → brincar construtivo → brincar funcional → brincar dramático simbólico."
      ],
      correctIndex: 1,
      explanation: "Sara Smilansky (1968) estruturou a dimensão cognitiva do brincar em quatro categorias progressivas: funcional (prática motora simples), construtivo (manipular materiais para criar algo, como torres de blocos), dramático/simbólico (papéis imaginários, ápice na segunda infância) e jogos formais com regras."
    },
    {
      id: "des-fase-segunda-infancia-e11",
      difficulty: "medio",
      question: "Ao reexaminar as seis categorias do brincar social de Mildred Parten (1932), que revisão importante pesquisadores contemporâneos (como Kenneth Rubin e Carollee Howes, citados em Papalia & Martorell) introduziram sobre o brincar solitário aos 4–5 anos?",
      options: [
        "Confirmaram que qualquer criança de 5 anos que brinque sozinha apresenta necessariamente imaturidade social ou transtorno.",
        "Demonstraram que o brincar cooperativo desaparece aos 4 anos e só retorna na adolescência.",
        "Mostraram que o brincar solitário construtivo (como montar quebra-cabeças ou desenhar) pode ser maduro e criativo, não imaturo.",
        "Provaram que crianças pré-escolares nunca engajam em brincar associativo ou paralelo quando estão em grupo."
      ],
      correctIndex: 2,
      explanation: "Parten inicialmente supôs uma progressão linear na qual o brincar solitário seria sempre menos maduro. Estudos posteriores (Rubin et al.) mostraram que crianças bem ajustadas de 4–5 anos alternam brincar social com brincar solitário construtivo/educativo; apenas o retraimento ansioso ou comportamento desocupado constante sugere risco."
    },
    {
      id: "des-fase-segunda-infancia-e12",
      difficulty: "medio",
      question: "Na abordagem do processamento de informação aplicada à segunda infância (Papalia & Martorell), por que crianças de 4 anos costumam acertar quase todos os itens ao apontar figuras já vistas em uma prancha, mas recordam poucos nomes quando precisam citá-los de cabeça sem pistas?",
      options: [
        "Porque a capacidade de evocação livre amadurece antes da capacidade de reconhecimento visual em pré-escolares.",
        "Porque crianças pré-escolares ainda não conseguem codificar nenhuma informação visual na memória de longo prazo.",
        "Porque a memória de trabalho na segunda infância bloqueia o reconhecimento de estímulos familiares repetidos.",
        "Porque o reconhecimento (identificar algo já visto) desenvolve-se bem mais cedo e exige menos estratégias deliberadas do que a evocação livre."
      ],
      correctIndex: 3,
      explanation: "No processamento de informação (codificação, armazenamento e recuperação), pré-escolares já apresentam excelente reconhecimento, mas desempenho limitado na evocação livre (recall), pois ainda não empregam espontaneamente estratégias mnemônicas sofisticadas como ensaio repetitivo ou organização categórica."
    },
    {
      id: "des-fase-segunda-infancia-e13",
      difficulty: "medio",
      question: "Segundo o modelo de interação social da memória autobiográfica (Katherine Nelson & Robyn Fivush, revisado em Papalia & Martorell), como o 'estilo elaborativo' dos pais ao conversar sobre eventos passados diferencia-se do 'estilo repetitivo'?",
      options: [
        "O estilo elaborativo faz perguntas abertas e expande os detalhes trazidos pela criança, gerando lembranças autobiográficas mais ricas e coerentes.",
        "O estilo repetitivo estimula a criatividade narrativa infantil ao repetir a mesma pergunta fechada até a criança adivinhar a resposta.",
        "O estilo elaborativo evita mencionar emoções ou conexões causais para não sobrecarregar a memória de trabalho pré-escolar.",
        "Ambos os estilos produzem exatamente a mesma extensão e riqueza nas narrativas autobiográficas aos 5 e 6 anos."
      ],
      correctIndex: 0,
      explanation: "Fivush e Nelson demonstraram que cuidadores elaborativos seguem o foco da criança, acrescentam informações novas e exploram causas e sentimentos ('o que você achou mais legal no zoológico?'), co-construindo narrativas que fortalecem tanto a memória autobiográfica quanto a compreensão emocional."
    },
    {
      id: "des-fase-segunda-infancia-e14",
      difficulty: "medio",
      question: "No famoso experimento da maquete conduzido por Judy DeLoache (1987), crianças veem um bonequinho escondido atrás de um sofá em miniatura e precisam encontrar um boneco maior no mesmo lugar da sala real. Por que crianças de 2,5 anos falham enquanto as de 3 anos acertam?",
      options: [
        "Porque aos 2,5 anos falta memória de curto prazo para lembrar onde o boneco foi colocado poucos segundos antes.",
        "Porque aos 3 anos consolida-se a 'dupla representação': conceber a maquete simultaneamente como objeto concreto e símbolo de outro espaço.",
        "Porque aos 2,5 anos a acuidade visual ainda é insuficiente para distinguir o tamanho de móveis em miniatura.",
        "Porque somente aos 3 anos a criança adquire permanência do objeto suficiente para procurar brinquedos ocultos."
      ],
      correctIndex: 1,
      explanation: "Judy DeLoache (1987) propôs a hipótese da dupla representação: aos 2,5 anos, a saliência física da maquete como brinquedo impede vê-la ao mesmo tempo como símbolo da sala real (tanto que, se convencem a criança de que uma 'máquina encolheu' a sala, ela acerta!). Aos 3 anos essa barreira simbólica é vencida."
    },
    {
      id: "des-fase-segunda-infancia-e15",
      difficulty: "medio",
      question: "Conforme pesquisas de Susan Harter e colaboradores revisadas por Papalia e Martorell, como se caracteriza a compreensão de 'emoções simultâneas ou contraditórias' na segunda infância (3 a 6 anos)?",
      options: [
        "Crianças de 4 anos já compreendem plenamente que uma mesma situação pode provocar alegria e tristeza ao mesmo tempo.",
        "Crianças pré-escolares ainda não distinguem emoções básicas simples como alegria, medo ou raiva em outras pessoas.",
        "Crianças de 3 a 5 anos entendem emoções básicas, mas tendem a negar que duas emoções opostas possam coexistir simultaneamente no mesmo evento.",
        "A compreensão de emoções simultâneas surge apenas na adolescência junto ao estágio operatório formal."
      ],
      correctIndex: 2,
      explanation: "Segundo Susan Harter (Papalia & Martorell), na segunda infância a criança reconhece bem emoções isoladas e suas causas externas, mas tende a enxergar emoções em termos de 'uma por vez' ('ou estou feliz ou estou triste'). A integração de sentimentos ambivalentes frente ao mesmo alvo consolida-se na terceira infância."
    },
    {
      id: "des-fase-segunda-infancia-e16",
      difficulty: "medio",
      question: "Na evolução neopiagetiana do autoconceito descrita por Susan Harter (Papalia & Martorell), o que marca a transição de 'representações únicas' (~4 anos) para 'mapeamentos representacionais' (~5–6 anos)?",
      options: [
        "A substituição imediata do autoconceito positivo por uma visão pessimista e autocrítica da própria identidade.",
        "A integração equilibrada entre defeitos e qualidades no mesmo traço ('sou bom em leitura, mas preciso melhorar em matemática').",
        "A passagem do autorreconhecimento corporal no espelho para a perda temporária da distinção entre eu real e eu ideal.",
        "A capacidade de estabelecer conexões lógicas entre atributos próprios ('corro rápido e pulo alto'), mantendo visão ainda fortemente positiva."
      ],
      correctIndex: 3,
      explanation: "No modelo de Susan Harter, aos 4 anos o autoconceito consiste em representações únicas e desconectadas; por volta dos 5–6 anos surgem mapeamentos representacionais (a criança liga habilidades entre si), mas ainda expressos em termos positivos absolutos, sem conciliar opostos como fará na terceira infância."
    },
    {
      id: "des-fase-segunda-infancia-e17",
      difficulty: "medio",
      question: "O que indicam as pesquisas empíricas (como as de Marjorie Taylor, revisadas por Papalia & Martorell) sobre crianças pré-escolares de 3 a 6 anos que criam 'amigos imaginários'?",
      options: [
        "É um fenômeno normativo frequente, frequentemente associado a criatividade, bom vocabulário e habilidades sociais ou Teoria da Mente preservadas.",
        "Constitui sinal precoce confiável de psicose infantil ou incapacidade grave de distinguir fantasia de realidade.",
        "Ocorre apenas em crianças severamente negligenciadas que não possuem irmãos nem acesso à escola infantil.",
        "Deve ser reprimido imediatamente pelos cuidadores para evitar atraso na aquisição do pensamento operatório concreto."
      ],
      correctIndex: 0,
      explanation: "Pesquisas de Marjorie Taylor e colegas mostram que entre 25% e 65% das crianças criam companheiros imaginários na segunda infância. Elas sabem claramente que o amigo é 'de mentirinha', utilizam-no para ensaiar papéis e regular emoções e frequentemente exibem boa empatia e Teoria da Mente."
    },
    {
      id: "des-fase-segunda-infancia-e18",
      difficulty: "medio",
      question: "Qual conclusão consistente emergiu das amplas meta-análises de Elizabeth Gershoff (2002; 2016), citadas em Papalia e Martorell, sobre o uso de castigo corporal (como palmadas) na disciplina de crianças pequenas?",
      options: [
        "O castigo corporal moderado promove internalização moral superior às técnicas indutivas e reduz a agressividade futura.",
        "Apesar de poder gerar obediência imediata pontual, associa-se a maior agressividade, pior internalização moral e piores desfechos emocionais.",
        "O castigo corporal não apresenta qualquer correlação estatística com comportamento antissocial ou qualidade do vínculo parental.",
        "A punição física é eficaz para ensinar empatia quando aplicada com raiva intensa logo após a transgressão infantil."
      ],
      correctIndex: 1,
      explanation: "As meta-análises de Gershoff (reunindo dezenas de estudos e mais de 160 mil crianças) mostraram que, embora palmadas possam cessar momentaneamente um comportamento, associam-se consistentemente a efeitos adversos: aumento da agressão (modelagem), menor internalização moral, piora na relação pais-filhos e maior risco de sofrimento psíquico."
    },
    {
      id: "des-fase-segunda-infancia-e19",
      difficulty: "dificil",
      question: "Nas pesquisas escalonadas de Henry Wellman e David Liu (2004) sobre o desenvolvimento da Teoria da Mente entre 2 e 6 anos, qual sequência descreve a ordem típica de aquisição das compreensões mentalistas infantis?",
      options: [
        "Emoções ocultas → crença falsa de conteúdo inesperado → desejos diversos → acesso ao conhecimento.",
        "Crença falsa explícita → desejos diversos → crenças diversas → distinção entre aparência e realidade.",
        "Desejos diversos → crenças diversas e acesso ao conhecimento → crença falsa (conteúdo/localização) → emoções ocultas.",
        "Todas as dimensões da Teoria da Mente emergem simultaneamente de modo abrupto exatamente aos 4 anos de idade."
      ],
      correctIndex: 2,
      explanation: "A escala de Teoria da Mente de Wellman e Liu (2004) demonstrou uma progressão desenvolvimental consistente: primeiro a criança entende que pessoas têm desejos diferentes (~2–3 anos), depois crenças diferentes e relação ver-saber (~3–4 anos), em seguida crenças falsas (~4–5 anos) e, por fim, emoções reais versus aparentes/ocultas (~5–6 anos)."
    },
    {
      id: "des-fase-segunda-infancia-e20",
      difficulty: "dificil",
      question: "Na Tarefa de Classificação de Cartas com Mudança Dimensional (DCCS — Philip Zelazo), crianças ordenam cartas primeiro por cor (barco vermelho com coelho vermelho) e depois recebem a nova regra de ordenar por forma. Crianças de 3 anos continuam ordenando por cor mesmo sabendo repetir verbalmente a nova regra, enquanto as de 4–5 anos alternam corretamente. Esse salto reflete o avanço de:",
      options: [
        "Apenas da acuidade visual cromática e da nomeação correta de formas geométricas básicas.",
        "Da conservação de substância e da seriação transitiva típicas do final da terceira infância.",
        "Da lateralidade manual consolidada, sem envolvimento do córtex pré-frontal ou do controle atencional.",
        "Das funções executivas na segunda infância — especialmente flexibilidade cognitiva, controle inibitório e memória de trabalho."
      ],
      correctIndex: 3,
      explanation: "Adele Diamond e Philip Zelazo destacam a segunda infância (3–6 anos) como período de aceleração crítica das funções executivas (maturação pré-frontal). O erro perseverativo na DCCS aos 3 anos ilustra a dificuldade de inibir a regra anterior e alternar o foco atencional, habilidade que amadurece rapidamente entre 4 e 5 anos."
    },
    {
      id: "des-fase-segunda-infancia-e21",
      difficulty: "dificil",
      question: "Ao comparar abordagens de educação infantil (como Montessori, Reggio Emilia e projetos longitudinais como Perry Preschool e Abecedarian), que evidência central Papalia e Martorell destacam sobre pré-escolas de alta qualidade?",
      options: [
        "Programas centrados na criança, com brincar ativo, interação calorosa e apoio familiar, produzem ganhos duradouros cognitivos e socioemocionais.",
        "A escolarização precoce baseada exclusivamente em treino repetitivo e provas formais aos 3 anos elimina o estresse e maximiza a criatividade.",
        "Os benefícios da educação infantil compensatória desaparecem completamente em termos sociais, não afetando escolaridade ou vida adulta.",
        "Os métodos Montessori e Reggio Emilia proíbem o brincar exploratório em favor de memorização passiva conduzida pelo professor."
      ],
      correctIndex: 0,
      explanation: "Papalia e Martorell mostram que currículos desenvolvimentalmente apropriados (como Montessori e Reggio Emilia) privilegiam autonomia, exploração ativa e interação responsiva; estudos longitudinais de programas compensatórios de alta qualidade (Perry Preschool, Abecedarian) comprovaram benefícios duradouros até a vida adulta em escolarização, saúde e inserção social."
    },
    {
      id: "des-fase-segunda-infancia-e22",
      difficulty: "dificil",
      question: "Na teoria cognitivo-desenvolvimental de Lawrence Kohlberg (1966) sobre 'constância de gênero', quais são os três estágios sequenciais propostos — e qual achado empírico posterior levou pesquisadores a matizar essa teoria?",
      options: [
        "Estabilidade → consistência → identidade; pesquisas mostraram que crianças só mostram preferências por brinquedos após os 9 anos.",
        "Identidade (~2–3a) → estabilidade (~3–4a) → consistência (~5–7a); pesquisas mostraram que a tipificação comportamental já ocorre bem antes da consistência.",
        "Consistência → identidade → estabilidade; pesquisas confirmaram que nenhum estereótipo de gênero existe antes dos 6 anos.",
        "Identidade → androginia → constância biológica; pesquisas comprovaram que o gênero é definido exclusivamente por reforçamento direto."
      ],
      correctIndex: 1,
      explanation: "Kohlberg propôs três etapas até a constância de gênero: identidade (saber o próprio gênero), estabilidade (saber que não muda com o tempo) e consistência (saber que não muda com roupas ou cabelos). Contudo, estudos empíricos mostraram que crianças adotam preferências tipificadas muito antes dos 6–7 anos, apoiando a teoria do esquema de gênero (Bem; Martin & Halverson)."
    },
    {
      id: "des-fase-segunda-infancia-e23",
      difficulty: "dificil",
      question: "Estudado por Anthony Pellegrini e revisado em Papalia e Martorell, o 'brincar turbulento' (rough-and-tumble play — perseguições, rolamentos e lutas simuladas) é frequente na segunda infância. Qual critério permite diferenciá-lo da agressão real e qual função adaptativa ele desempenha?",
      options: [
        "Não há critérios observáveis de distinção, pois toda brincadeira física vigorosa evolui invariavelmente para violência grave.",
        "Distingue-se pelo choro contínuo e afastamento dos colegas, tendo como única função o gasto calórico sem impacto social.",
        "Distingue-se por risos, autolimitação de força, troca de papéis e continuidade da amizade; auxilia na regulação de impulsos e leitura social.",
        "Ocorre apenas em crianças criadas em estilos parentais negligentes que não aprenderam regras básicas de convivência."
      ],
      correctIndex: 2,
      explanation: "Pellegrini demonstrou que o brincar turbulento é facilmente distinguível da briga real por expressões faciais alegres ('play face'), contenção deliberada da força, reversão de papéis (quem persegue depois foge) e permanência juntos ao final — funcionando como treino seguro de autorregulação emocional e competência social."
    },
    {
      id: "des-fase-segunda-infancia-e24",
      difficulty: "dificil",
      question: "Como a Teoria Cognitiva Social do Desenvolvimento de Gênero, formulada por Kay Bussey e Albert Bandura (1999) e apresentada em Papalia e Martorell, amplia a teoria clássica da aprendizagem social na segunda infância?",
      options: [
        "Atribui os papéis de gênero exclusivamente a níveis pré-natais de andrógenos, negando a influência de pares e mídia.",
        "Retoma a noção psicanalítica de identificação edípica inconsciente como único motor da identidade de gênero aos 5 anos.",
        "Propõe que a criança copia passivamente modelos adultos sem nenhum filtro cognitivo, autoavaliação ou escolha ativa.",
        "Integra observação de modelos, feedback social (família, pares, mídia) e autorregulação progressiva por padrões internos autoavaliados."
      ],
      correctIndex: 3,
      explanation: "Bussey e Bandura (1999) superaram o modelo passivo de imitação ao articular três forças em causalidade triádica recíproca: fatores pessoais/cognitivos (autoeficácia e padrões internos), comportamentais e ambientais (pais, pares — grandes fiscais de gênero na pré-escola — e mídia), explicando como o controle externo se torna autorregulação."
    },
    {
      id: "des-fase-segunda-infancia-e25",
      difficulty: "dificil",
      question: "Com base nas pesquisas longitudinais de Judy Dunn sobre relações fraternas e nos estudos comparativos sobre filhos únicos revisados por Papalia e Martorell na segunda infância, qual síntese possui respaldo empírico sólido?",
      options: [
        "Conflitos entre irmãos mediados construtivamente impulsionam negociação e Teoria da Mente; filhos únicos não são mais egoístas nem menos ajustados.",
        "Conflitos entre irmãos causam invariavelmente rivalidade patológica crônica; filhos únicos apresentam déficit social permanente.",
        "Ter irmãos garante automaticamente apego seguro; filhos únicos desenvolvem atraso na linguagem expressiva aos 4 anos.",
        "Relações fraternas só exercem influência relevante a partir da adolescência, sendo neutras durante a segunda infância."
      ],
      correctIndex: 0,
      explanation: "Judy Dunn mostrou que o convívio cotidiano com irmãos (incluindo disputas resolvidas com mediação indutiva parental) oferece um laboratório precoce de leitura de intenções, negociação e resolução de conflitos. Paralelamente, meta-análises (Toni Falbo) refutam o estereótipo do 'filho único mimado', apontando ajuste social equivalente e leve vantagem motivacional/acadêmica."
    },
    {
      id: "des-fase-segunda-infancia-e26",
      difficulty: "dificil",
      question: "No estudo da 'alfabetização emergente' (emergent literacy — Whitehurst & Lonigan; Papalia & Martorell) durante a segunda infância (3–6 anos), quais práticas e competências precursoras predizem mais consistentemente o sucesso posterior na leitura?",
      options: [
        "Cópia silenciosa repetitiva de listas de palavras isoladas aos 3 anos, evitando conversas abertas sobre histórias.",
        "Leitura dialógica compartilhada com adultos, vocabulário oral rico, consciência fonológica (rimas/sons) e familiaridade com funções da escrita.",
        "Exposição passiva prolongada a vídeos educativos sem interação verbal com cuidadores durante toda a idade pré-escolar.",
        "Espera passiva até os 7 anos sem contato com livros ou histórias, pois a consciência fonológica independe de exposição prévia."
      ],
      correctIndex: 1,
      explanation: "Whitehurst e Lonigan diferenciaram habilidades pré-leitoras de dentro para fora (consciência fonológica, conhecimento de letras/sons) e de fora para dentro (vocabulário, narrativa, compreensão de histórias). A leitura dialógica — em que o adulto faz perguntas abertas e dialoga sobre o livro — potencializa fortemente ambos os domínios na segunda infância."
    }
  ]);
})();
