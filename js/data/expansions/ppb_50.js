(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. SENSAÇÃO & PERCEPÇÃO (26 novas perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("ppb-teoria-sensopercepcao-atencao", [
    {
      id: "ppb-teoria-sensopercepcao-atencao-e01",
      difficulty: "facil",
      question: "Na psicofísica clássica, como se define a diferença apenas perceptível (DAP), também chamada de limiar diferencial?",
      options: [
        "A menor intensidade física capaz de provocar desconforto imediato nos receptores periféricos.",
        "O intervalo temporal mínimo exigido para que os fotorreceptores se adaptem à escuridão total.",
        "A menor variação de magnitude entre dois estímulos detectável pelo observador em 50% das vezes.",
        "A proporção de falsos alarmes produzida quando o sujeito julga estímulos em ambiente silencioso."
      ],
      correctIndex: 2,
      explanation: "Na psicofísica formulada por Ernst Weber e sistematizada por Gustav Fechner (1860), o limiar diferencial (DAP ou JND) corresponde à menor diferença física entre um estímulo padrão e um estímulo de comparação percebida em metade das tentativas. Ele varia proporcionalmente à intensidade inicial do estímulo, segundo a Lei de Weber."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e02",
      difficulty: "facil",
      question: "Ao entrar em uma sala de cinema escura sob o sol forte da tarde, inicialmente quase nada é visível, mas após cerca de 20 a 30 minutos distinguem-se detalhes no escuro. Esse ajuste fisiológico envolve:",
      options: [
        "Adaptação ao escuro, mediada sobretudo pela regeneração gradual da rodopsina nos bastonetes.",
        "Constância de luminosidade, na qual o córtex occipital amplifica artificialmente sinais ausentes.",
        "Acomodação do cristalino, alterando a curvatura da lente para captar comprimentos de onda longos.",
        "Processamento descendente puro, substituindo a entrada retiniana por memórias espaciais da sala."
      ],
      correctIndex: 0,
      explanation: "A adaptação ao escuro ocorre em duas fases: os cones ajustam-se rapidamente nos primeiros minutos, enquanto os bastonetes — altamente sensíveis à baixa luminosidade — levam cerca de 20 a 30 minutos para regenerar totalmente a rodopsina. Trata-se de um mecanismo periférico clássico da sensibilidade visual descrito em Goldstein e Brockmole."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e03",
      difficulty: "facil",
      question: "Qual distinção funcional separa os cones dos bastonetes na retina humana?",
      options: [
        "Cones concentram-se na periferia para visão noturna; bastonetes concentram-se na fóvea para cores.",
        "Cones respondem apenas a variações de movimento lento; bastonetes codificam detalhes finos cromáticos.",
        "Cones operam somente em ambientes sem luz artificial; bastonetes exigem alta intensidade luminosa.",
        "Cones concentram-se na fóvea para cor e acuidade diurna; bastonetes atuam na visão periférica noturna."
      ],
      correctIndex: 3,
      explanation: "A retina humana apresenta dualidade fotorreceptora: os cones concentram-se na fóvea, exigem maior luminosidade e sustentam alta acuidade visual e percepção de cores; os bastonetes predominam na periferia, exibem alta convergência sináptica e garantem grande sensibilidade em ambientes escuros, embora sem distinção cromática."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e04",
      difficulty: "facil",
      question: "Em um gráfico com dezenas de círculos e triângulos misturados em espaçamento uniforme, tendemos a agrupar visualmente todos os círculos entre si e os triângulos entre si. Qual lei da Gestalt explica esse fenômeno?",
      options: [
        "Lei da proximidade, pois elementos com formas diferentes afastam-se no campo perceptual.",
        "Lei da semelhança, pois estímulos que compartilham atributos visuais são agrupados como unidade.",
        "Lei do fechamento, pois o observador completa lacunas ocultas entre os vértices dos triângulos.",
        "Lei da constância de forma, pois figuras geométricas preservam área independentemente do ângulo."
      ],
      correctIndex: 1,
      explanation: "Na Psicologia da Gestalt (Max Wertheimer, 1923; Kurt Koffka), a lei da semelhança estabelece que elementos que compartilham características como forma, cor, brilho ou tamanho tendem a ser percebidos como pertencentes ao mesmo grupo. Esse princípio opera em conjunto com a pregnância para organizar cenas complexas."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e05",
      difficulty: "facil",
      question: "Ao observar um bando de pássaros voando sincronizadamente para o norte contra um céu cheio de nuvens dispersas, percebemos as aves como um grupo unificado. Qual princípio gestaltista descreve esse agrupamento?",
      options: [
        "Lei do destino comum, que agrupa elementos que se deslocam na mesma direção e velocidade.",
        "Lei do fechamento, que preenche espaços vazios entre as asas para formar uma silhueta única.",
        "Lei da boa continuidade, que impede a percepção de trajetórias curvas em objetos animados.",
        "Lei da simetria espacial, que organiza figuras apenas quando imóveis no centro do campo visual."
      ],
      correctIndex: 0,
      explanation: "A lei do destino comum (Wertheimer, 1923) indica que elementos que se movem simultaneamente na mesma direção e com velocidade coerente são percebidos como parte de uma única totalidade organizada. Essa regra é essencial também para quebrar camuflagens quando um animal imóvel começa a se deslocar."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e06",
      difficulty: "facil",
      question: "Quando um amigo se afasta caminhando pela calçada, sua imagem na nossa retina encolhe drasticamente, mas continuamos a percebê-lo com a mesma estatura real. Esse mecanismo perceptual denomina-se:",
      options: [
        "Adaptação retiniana, compensando a perda de nitidez nos bastonetes da periferia ocular.",
        "Disparidade binocular, igualando automaticamente o ângulo visual de objetos a qualquer distância.",
        "Constância de tamanho, integrando o tamanho retiniano à estimativa de distância percebida.",
        "Segregação figura-fundo, impedindo que a silhueta humana se misture às linhas da calçada."
      ],
      correctIndex: 2,
      explanation: "A constância de tamanho estabiliza nossa percepção das dimensões reais dos objetos apesar das variações no tamanho projetado sobre a retina (lei de Emmert). Ela resulta do acoplamento entre tamanho retiniano e pistas de distância disponíveis na cena, mecanismo cuja manipulação deliberada produz ilusões como a de Ponzo."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e07",
      difficulty: "facil",
      question: "Em uma fotografia de paisagem, uma árvore mais próxima bloqueia parcialmente o contorno de uma montanha atrás dela, fazendo-nos perceber imediatamente a árvore à frente. Essa pista monocular de profundidade é:",
      options: [
        "Perspectiva atmosférica, que reduz a nitidez de objetos situados a longas distâncias.",
        "Interposição (ou oclusão), na qual o objeto que oculta outro é percebido como mais próximo.",
        "Convergência ocular, baseada na rotação interna coordenada dos músculos dos dois olhos.",
        "Gradiente de textura, caracterizado pelo adensamento progressivo dos detalhes no horizonte."
      ],
      correctIndex: 1,
      explanation: "A interposição (ou oclusão) é uma das pistas monoculares pictóricas mais robustas: quando o contorno de um objeto interrompe o contorno de outro, o sistema visual infere que o objeto intacto está à frente. Por exigir apenas um olho, é amplamente explorada em pinturas, fotografias e interfaces gráficas."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e08",
      difficulty: "facil",
      question: "Na percepção auditiva, quais propriedades físicas da onda sonora correspondem primordialmente às experiências subjetivas de altura tonal (grave/agudo) e intensidade (volume)?",
      options: [
        "Amplitude determina a altura tonal; complexidade harmônica determina exclusivamente o volume.",
        "Frequência determina o volume percebido; fase acústica determina se o som é grave ou agudo.",
        "Comprimento da cóclea determina o timbre; amplitude determina a altura das notas musicais.",
        "Frequência (Hz) determina sobretudo a altura tonal; amplitude (dB) determina a intensidade percebida."
      ],
      correctIndex: 3,
      explanation: "Na psicoacústica, a frequência de oscilação da onda sonora (medida em hertz) relaciona-se primariamente à altura percebida (sons graves têm baixa frequência e agudos têm alta frequência), enquanto a amplitude (medida em decibéis) relaciona-se à intensidade ou volume. Já o padrão de harmônicos define o timbre."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e09",
      difficulty: "facil",
      question: "Na psicologia da percepção, o que caracteriza o sentido cinestésico (propriocepção) em comparação ao sentido vestibular?",
      options: [
        "A propriocepção informa posição e movimento de articulações e músculos; o vestibular informa equilíbrio e aceleração da cabeça.",
        "A propriocepção depende dos canais semicirculares da orelha interna; o vestibular depende de fusos musculares.",
        "A propriocepção processa dor aguda e temperatura cutânea; o vestibular regula o olfato retronasal.",
        "Ambos os termos designam exclusivamente a sensibilidade tátil discriminativa das pontas dos dedos."
      ],
      correctIndex: 0,
      explanation: "A propriocepção (cinestesia) utiliza receptores nos músculos, tendões e articulações para informar a posição relativa dos segmentos corporais, mesmo de olhos fechados. O sistema vestibular, situado na orelha interna (canais semicirculares e órgãos otolíticos), detecta gravidade, aceleração linear e rotação da cabeça para estabilizar postura e olhar."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e10",
      difficulty: "medio",
      question: "Um fotógrafo observa que duas linhas sinuosas que se cruzam em 'X' são percebidas como dois traços contínuos se interceptando, e não como dois ângulos em 'V' que se tocam pelas pontas. Qual lei da Gestalt fundamenta essa leitura?",
      options: [
        "Lei do destino comum, por atribuir velocidade vetorial idêntica às duas curvas estáticas.",
        "Lei da boa continuidade, priorizando trajetórias suaves e contínuas em vez de quebras abruptas.",
        "Lei da proximidade relativa, agrupando segmentos somente pela distância entre suas extremidades.",
        "Lei da constância de brilho, preservando o contraste uniforme no ponto exato do cruzamento."
      ],
      correctIndex: 1,
      explanation: "A lei da boa continuidade (Wertheimer, 1923) prevê que elementos alinhados em linhas retas ou curvas suaves tendem a ser percebidos como contínuos, evitando interpretações com mudanças bruscas de direção. Esse princípio deriva da lei geral da pregnância (Prägnanz), segundo a qual o sistema visual favorece a organização mais simples e estável."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e11",
      difficulty: "medio",
      question: "Qual contraste central opõe a Teoria Tricromática (Young-Helmholtz) e a Teoria do Processo Oponente (Ewald Hering) na percepção de cores, e como a neurociência visual as integrou?",
      options: [
        "A teoria tricromática explicou o daltonismo total, enquanto Hering descartou a existência de cones retinianos.",
        "Ambas competem como modelos mutuamente excludentes, tendo a teoria de Hering refutado os três tipos de cones.",
        "A teoria tricromática opera no córtex occipital V4, enquanto o processo oponente ocorre diretamente nos fotorreceptores.",
        "A teoria tricromática descreve três tipos de cones (S, M, L), enquanto o processo oponente atua em canais pós-receptoriais."
      ],
      correctIndex: 3,
      explanation: "As duas teorias são complementares em estágios sucessivos do sistema visual: na retina periférica há três classes de cones sensíveis a comprimentos de onda curtos, médios e longos (Young-Helmholtz), cujos sinais são recombinados em células ganglionares e no núcleo geniculado lateral em pares antagônicos (vermelho-verde, azul-amarelo e claro-escuro, Hering), explicando pós-imagens cromáticas."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e12",
      difficulty: "medio",
      question: "Após fixar o olhar por 30 segundos em uma bandeira desenhada em verde, preto e amarelo e desviar o olhar para uma parede branca, o observador vê uma pós-imagem em vermelho, branco e azul. Esse fenômeno fornece evidência direta para:",
      options: [
        "A constância cromática adaptativa sob iluminação artificial fluorescente.",
        "A teoria tricromática isolada, sem participação de células ganglionares antagônicas.",
        "A teoria do processo oponente de Hering, pela fadiga seletiva de um polo do canal cromático.",
        "A segregação figura-fundo induzida pela adaptação dos bastonetes periféricos."
      ],
      correctIndex: 2,
      explanation: "Pós-imagens negativas complementares constituem demonstração clássica da teoria do processo oponente (Hering; Hurvich & Jameson). A estimulação prolongada fatiga um componente do par oponente (ex.: verde), de modo que ao olhar para uma superfície neutra branca a atividade rebote do polo oposto (vermelho) domina temporariamente a percepção."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e13",
      difficulty: "medio",
      question: "Ao examinar um paciente com dor lombar crônica, explica-se por que esfregar a região dolorida ou aplicar estimulação tátil leve pode atenuar temporariamente a dor percebida. Qual modelo perceptivo clássico fundamenta esse alívio?",
      options: [
        "A Teoria do Portão de Controle da Dor (Melzack & Wall, 1965), por inibição espinhal via fibras táteis calibrosas.",
        "A Lei de Weber-Fechner aplicada a termorreceptores, anulando o limiar diferencial da dor aguda.",
        "O modelo ecológico de James Gibson, atribuindo a dor exclusivamente a affordances do ambiente físico.",
        "A teoria tricromática somatossensorial, combinando sinais térmicos e mecânicos no córtex occipital."
      ],
      correctIndex: 0,
      explanation: "Ronald Melzack e Patrick Wall (1965) propuseram a Teoria do Portão (Gate Control Theory): no corno dorsal da medula espinal, sinais conduzidos por fibras mielinizadas calibrosas (tato/pressão) ativam interneurônios inibitórios que 'fecham o portão' para sinais nociceptivos de fibras finas, além de o portão sofrer modulação descendente de emoções, atenção e expectativas."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e14",
      difficulty: "medio",
      question: "Na abordagem da percepção direta (Psicologia Ecológica) proposta por James J. Gibson (1979), o conceito de 'affordance' refere-se a:",
      options: [
        "Inferências inconscientes aprendidas por associação para reconstruir objetos a partir de pontos isolados.",
        "Possibilidades de ação oferecidas diretamente pelo ambiente em relação às capacidades corporais do organismo.",
        "Constantes psicofísicas específicas de cada modalidade sensorial medidas em câmaras escuras.",
        "Erros sistemáticos de julgamento causados por esquemas semânticos durante a leitura rápida."
      ],
      correctIndex: 1,
      explanation: "Contra teorias construtivistas tradicionais, James Gibson propôs que o arranjo óptico ambiente contém invariantes ricos captados diretamente pelo organismo em movimento. Uma affordance é uma propriedade relacional entre ambiente e agente — como uma cadeira oferecer 'sentabilidade' a um adulto ou um degrau baixo oferecer 'subida' conforme a altura das pernas."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e15",
      difficulty: "medio",
      question: "Na Teoria da Detecção de Sinais (Green & Swets, 1966), quais são os quatro desfechos possíveis numa tarefa em que o observador decide se um sinal fraco está presente ou ausente em meio ao ruído?",
      options: [
        "Limiar absoluto, limiar diferencial, adaptação periférica e constância perceptual.",
        "Codificação rasa, codificação profunda, interferência proativa e recuperação por pistas.",
        "Seleção precoce, atenuação graduada, seleção tardia e carga perceptiva residual.",
        "Acerto (hit), omissão (miss), falso alarme (false alarm) e rejeição correta (correct rejection)."
      ],
      correctIndex: 3,
      explanation: "A matriz 2×2 da Teoria da Detecção de Sinais cruza o estado real do mundo (sinal presente vs. ausente) com a resposta do observador ('sim' vs. 'não'), gerando quatro resultados: acerto, omissão, falso alarme e rejeição correta. A proporção entre acertos e falsos alarmes permite estimar separadamente a sensibilidade (d') e o viés de resposta (beta)."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e16",
      difficulty: "medio",
      question: "No cinema tradicional e em letreiros luminosos de neon, uma sequência rápida de quadros estáticos ou lâmpadas acendendo em posições vizinhas cria a impressão vívida de movimento contínuo. Esse fenômeno, marco fundador da Gestalt em 1912, é o:",
      options: [
        "Movimento aparente (fenômeno phi), descrito por Max Wertheimer ao investigar luzes alternadas.",
        "Paralaxe de movimento, produzida pela rotação ativa da cabeça do observador diante do letreiro.",
        "Constância de velocidade, responsável por corrigir a distorção causada por lentes ópticas curvas.",
        "Disparidade retiniana dinâmica, dependente do deslocamento oposto entre o olho direito e o esquerdo."
      ],
      correctIndex: 0,
      explanation: "Em 1912, Max Wertheimer publicou seu estudo seminal sobre o movimento aparente (fenômeno phi), demonstrando que duas luzes estacionárias piscando em intervalo ótimo geram percepção genuína de movimento que não existe nos elementos isolados — argumento fundacional da Psicologia da Gestalt de que o todo difere da soma das partes."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e17",
      difficulty: "medio",
      question: "Por que a perda temporária do olfato durante um resfriado intenso torna quase todos os alimentos 'sem gosto', mesmo quando a língua continua íntegra?",
      options: [
        "Porque as papilas gustativas desligam-se completamente quando há inflamação na mucosa nasal.",
        "Porque a percepção de sabor depende apenas de sinais térmicos e mecânicos enviados pelo nervo trigêmeo.",
        "Porque o sabor é multimodal, integrando o paladar básico ao olfato retronasal captado ao mastigar.",
        "Porque a constância gustativa bloqueia sinais de doce e salgado na ausência de pistas visuais."
      ],
      correctIndex: 2,
      explanation: "O que chamamos cotidianamente de 'sabor' (flavor) é uma experiência perceptiva multimodal (integração cruzada): combina os cinco gostos básicos transduzidos pelas papilas (doce, salgado, azedo, amargo, umami), textura/temperatura e sobretudo compostos aromáticos que sobem pela via retronasal até o epitélio olfatório durante a mastigação."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e18",
      difficulty: "medio",
      question: "Como o sistema auditivo humano localiza com precisão se um som vem da esquerda ou da direita no plano horizontal (azimute)?",
      options: [
        "Exclusivamente pela diferença de curvatura do pavilhão auricular, sem comparação entre os dois ouvidos.",
        "Por pistas binaurais: diferença interaural de tempo (para graves) e de intensidade (para agudos).",
        "Por adaptação seletiva das células ciliadas da cóclea que silencia sempre o ouvido mais próximo da fonte.",
        "Por rastreamento visual prévio obrigatório, sendo impossível localizar fontes sonoras no escuro."
      ],
      correctIndex: 1,
      explanation: "A localização sonora horizontal apoia-se em duas pistas binaurais complementares (teoria dúplex de Lord Rayleigh): diferenças interaurais de tempo de chegada (mais eficazes para frequências baixas) e diferenças interaurais de intensidade causadas pela sombra acústica da cabeça (mais eficazes para frequências altas). Já a elevação depende sobretudo de pistas espectrais da orelha externa."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e19",
      difficulty: "dificil",
      question: "Na Lei de Potência de S. S. Stevens (1957), expressa por P = k · I^n, o que significa um expoente n > 1 (como em choques elétricos, n ≈ 3,5) em comparação a n < 1 (como no brilho luminoso, n ≈ 0,33)?",
      options: [
        "Expoente n > 1 indica compressão da resposta subjetiva; n < 1 indica crescimento explosivo da dor.",
        "Ambos os expoentes reproduzem exatamente a curva logarítmica de Fechner em qualquer modalidade.",
        "Expoente n > 1 significa que o estímulo é subliminar; n < 1 indica que ultrapassou o limiar diferencial.",
        "Expoente n > 1 indica expansão de resposta (pequeno aumento físico gera grande aumento subjetivo); n < 1 indica compressão."
      ],
      correctIndex: 3,
      explanation: "Por meio do método de estimação de magnitude, S. S. Stevens mostrou que a lei logarítmica de Fechner não vale universalmente: modalidades como brilho (n ≈ 0,33) exibem compressão de resposta (permitindo operar em vastas faixas de luz), enquanto choque elétrico (n ≈ 3,5) exibe expansão acelerada de resposta, cumprindo função protetora contra lesão tecidual."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e20",
      difficulty: "dificil",
      question: "No modelo das duas vias corticais da visão formulado por David Milner e Melvyn Goodale (1992, 1995), como se diferenciam a via ventral ('o quê') e a via dorsal ('onde / como')?",
      options: [
        "A via ventral (occipitotemporal) sustenta reconhecimento perceptual de objetos; a dorsal (occipitoparietal) guia ações visuomotoras.",
        "A via ventral processa somente visão noturna periférica; a via dorsal processa exclusivamente cores na fóvea.",
        "A via ventral atua apenas em reflexos subcorticais pupilares; a via dorsal concentra toda a percepção consciente de rostos.",
        "A via ventral projeta-se para o cerebelo para regular equilíbrio; a via dorsal projeta-se para o bulbo olfatório."
      ],
      correctIndex: 0,
      explanation: "Ampliando a proposta original de Ungerleider e Mishkin, Milner e Goodale mostraram dissociações duplas (como a paciente D.F. com agnosia visual de forma, incapaz de relatar a orientação de uma fenda mas capaz de inserir um cartão nela com precisão): a via ventral serve à percepção e identificação consciente, enquanto a via dorsal computa coordenadas egocêntricas para guiar ações motoras em tempo real."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e21",
      difficulty: "dificil",
      question: "Um paciente sofre lesão bilateral na região occipitotemporal inferior; preserva acuidade visual normal, consegue descrever cores e traços geométricos e até copiar um desenho complexo, mas não reconhece o objeto desenhado como 'bicicleta' até tocá-lo. Esse quadro caracteriza:",
      options: [
        "Agnosia visual aperceptiva, marcada por incapacidade primária de integrar contornos básicos e copiar formas.",
        "Cegueira cortical completa, produzida por destruição bilateral do córtex visual primário V1.",
        "Agnosia visual associativa, em que a estrutura perceptiva é preservada mas desconectada do sentido semântico.",
        "Ataxia óptica pura, caracterizada por dificuldade exclusiva de alcançar objetos sob orientação visual."
      ],
      correctIndex: 2,
      explanation: "Na distinção clássica de Heinrich Lissauer (1890), a agnosia visual aperceptiva compromete a própria integração estrutural da forma (o paciente falha ao copiar ou emparelhar figuras), enquanto a agnosia associativa preserva a construção perceptiva (permitindo cópias fiéis), mas interrompe o acesso ao significado conceitual pela modalidade visual — permanecendo íntegro o reconhecimento pelo tato."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e22",
      difficulty: "dificil",
      question: "Na psicofísica experimental, quais são os três métodos clássicos sistematizados por Gustav Fechner para medir limiares sensoriais, e qual vulnerabilidade específica afeta o método dos limites?",
      options: [
        "Escuta dicótica, sombreamento e busca visual; vulnerável exclusivamente à fadiga auditiva periférica.",
        "Limites, estímulos constantes e ajuste; o método dos limites sofre erros de habituação e antecipação.",
        "Estimação de magnitude, curva ROC e priming; todos eliminam completamente o viés de resposta.",
        "Relato parcial, relato total e reconhecimento forçado; vulneráveis apenas à constância de brilho."
      ],
      correctIndex: 1,
      explanation: "Fechner codificou três métodos psicofísicos clássicos: método dos limites (séries ascendentes e descendentes), método dos estímulos constantes (apresentação aleatória de intensidades fixas, o mais preciso porém demorado) e método de ajuste. No método dos limites, a apresentação ordenada induz erros de habituação (continuar dando a mesma resposta) e antecipação (mudar de resposta prematuramente), controlados pela média entre séries ascendentes e descendentes."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e23",
      difficulty: "dificil",
      question: "Na análise de curvas ROC (Receiver Operating Characteristic) da Teoria da Detecção de Sinais, o que indica uma curva deslocada mais próxima ao canto superior esquerdo em comparação à diagonal principal?",
      options: [
        "Adoção de um critério decisório extremamente conservador sem nenhuma mudança na capacidade discriminativa.",
        "Desempenho equivalente ao acaso puro, no qual a taxa de acertos iguala exatamente a taxa de falsos alarmes.",
        "Aumento simultâneo da taxa de falsos alarmes acima da taxa de acertos por inversão das instruções.",
        "Maior sensibilidade perceptiva real (d'), pois eleva acertos mantendo baixos os falsos alarmes."
      ],
      correctIndex: 3,
      explanation: "A curva ROC plota a taxa de acertos (eixo Y) contra a taxa de falsos alarmes (eixo X) ao longo de diferentes critérios decisórios (beta). A diagonal principal representa d' = 0 (discriminação ao acaso), enquanto o arqueamento em direção ao canto superior esquerdo (maior área sob a curva) expressa maior d', isto é, melhor separação entre sinal e ruído."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e24",
      difficulty: "dificil",
      question: "Na teoria computacional do reconhecimento de objetos por componentes (Recognition-by-Components) de Irving Biederman (1987), como o sistema visual identifica objetos cotidianos mesmo sob rotações ou oclusão parcial?",
      options: [
        "Extraindo primitivas volumétricas invariantes (geons) e suas relações espaciais estruturais (propriedades não acidentais).",
        "Comparando pixel a pixel a imagem retiniana contra milhões de gabaritos bidimensionais rígidos armazenados.",
        "Recorrendo exclusivamente à memória verbal para adivinhar o objeto somente pela cor predominante na cena.",
        "Depende da visualização prévia exata daquele ângulo específico, falhando sempre diante de novas rotações."
      ],
      correctIndex: 0,
      explanation: "Biederman (1987) propôs que objetos complexos são decompostos em cerca de 36 primitivas geométricas tridimensionais chamadas geons (cilindros, cones, blocos, cunhas), identificadas a partir de propriedades não acidentais das bordas (paralelismo, simetria, coterminação) que permanecem relativamente invariantes sob diferentes pontos de vista e oclusões parciais."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e25",
      difficulty: "dificil",
      question: "Como as teorias modernas da percepção auditiva de altura tonal reconciliam a Teoria do Lugar (Hermann von Helmholtz / Georg von Békésy) e a Teoria Temporal (frequência / princípio da salva de Wever)?",
      options: [
        "A teoria do lugar explica apenas sons graves abaixo de 200 Hz, e a temporal explica apenas ultrassons agudos.",
        "Ambas foram abandonadas após descobrir-se que a altura tonal é calculada apenas na membrana timpânica.",
        "A codificação temporal com trava de fase atua em frequências baixas/médias, e o mapa tonotópico (lugar) domina nas altas.",
        "A teoria temporal aplica-se somente à percepção de volume sonoro, enquanto a do lugar codifica localização espacial."
      ],
      correctIndex: 2,
      explanation: "A cóclea utiliza dois mecanismos complementares: para sons de alta frequência (acima de ~4.000–5.000 Hz), o pico de vibração na membrana basilar codifica a altura tonal espacialmente (teoria do lugar / tonotopia de Békésy); para frequências baixas e médias, grupos de fibras do nervo auditivo sincronizam disparos com a fase da onda sonora (trava de fase e princípio da salva)."
    },
    {
      id: "ppb-teoria-sensopercepcao-atencao-e26",
      difficulty: "dificil",
      question: "Nos modelos contemporâneos de percepção como inferência bayesiana e processamento preditivo (Hermann von Helmholtz; Karl Friston; Andy Clark), como se integra o fluxo top-down ao sinal sensorial bottom-up?",
      options: [
        "O cérebro ignora os erros sensoriais ascendentes sempre que possui expectativas prévias aprendidas na infância.",
        "O cérebro gera previsões probabilísticas descendentes e atualiza hipóteses perceptuais pelos erros de predição ascendentes.",
        "O processamento bottom-up constrói a percepção completa de modo passivo, sem qualquer contribuição de probabilidades prévias.",
        "A inferência bayesiana elimina completamente ilusões ópticas ao substituir heurísticas por cálculo consciente lento."
      ],
      correctIndex: 1,
      explanation: "Inspirado na 'inferência inconsciente' de Helmholtz, o modelo de processamento preditivo concebe a percepção como atualização bayesiana contínua: níveis corticais superiores enviam previsões top-down ponderadas pela precisão esperada, enquanto o fluxo bottom-up transmite sobretudo erros de predição (discrepâncias), explicando tanto a rapidez perceptual quanto ilusões geradas por priors muito fortes."
    }
  ]);

  // =========================================================================
  // 2. ATENÇÃO & CONTROLE COGNITIVO (32 novas perguntas: 11F / 11M / 10D)
  // =========================================================================
  add("ppb-teoria-atencao", [
    {
      id: "ppb-teoria-atencao-e01",
      difficulty: "facil",
      question: "Na psicologia cognitiva, qual função fundamental caracteriza a atenção seletiva no processamento da informação?",
      options: [
        "Armazenar de forma ilimitada todas as memórias autobiográficas antigas sem interferência.",
        "Converter ondas luminosas e sonoras em potenciais de ação nos órgãos sensoriais periféricos.",
        "Distribuir a atenção de modo perfeitamente igual entre cinco conversas complexas ao mesmo tempo.",
        "Priorizar estímulos relevantes para a meta atual enquanto filtra ou reduz o impacto de distratores."
      ],
      correctIndex: 3,
      explanation: "Como os recursos de processamento central são limitados, a atenção seletiva (William James, 1890; Broadbent, 1958) permite focalizar um subconjunto relevante de informações ambientais ou internas enquanto atenua ou suprime concorrentes irrelevantes. Essa seleção pode operar tanto por pistas sensoriais quanto por metas cognitivas."
    },
    {
      id: "ppb-teoria-atencao-e02",
      difficulty: "facil",
      question: "Um operador de segurança observa monitores de câmeras por três horas ininterruptas e, após os primeiros 30 minutos, começa a deixar passar sinais raros e sutis. Como se denomina essa queda típica da atenção sustentada?",
      options: [
        "Decremento de vigilância, declínio progressivo na detecção de sinais raros ao longo do tempo.",
        "Custo de alternância de tarefa, gerado pela troca rápida entre dois conjuntos de regras opostas.",
        "Inibição de retorno, responsável por afastar o foco visual de posições examinadas há milissegundos.",
        "Efeito de facilidade automática, que acelera a leitura de palavras incongruentes na tarefa de Stroop."
      ],
      correctIndex: 0,
      explanation: "Descrito originalmente por Norman Mackworth (1948) em operadores de radar ('teste do relógio'), o decremento de vigilância corresponde à queda progressiva na taxa de detecção — ou aumento no tempo de reação — durante tarefas monótonas de atenção sustentada. Pausas breves, variedade de estímulos e descanso adequado reduzem esse declínio."
    },
    {
      id: "ppb-teoria-atencao-e03",
      difficulty: "facil",
      question: "Na clássica metáfora do 'holofote atencional' (spotlight — Michael Posner), como se comporta a atenção espacial visual?",
      options: [
        "Processa com máxima nitidez todas as bordas da cena simultaneamente, sem precisar se deslocar.",
        "Opera exclusivamente quando os olhos realizam movimentos sacádicos abertos em direção ao objeto.",
        "Focaliza uma região restrita do campo visual, facilitando o processamento dentro do feixe iluminado.",
        "Depende unicamente de estímulos auditivos para alternar o foco entre o lado esquerdo e o direito."
      ],
      correctIndex: 2,
      explanation: "Na metáfora do holofote (Posner, Snyder & Davidson, 1980), a atenção espacial age como um feixe que aprimora a detecção e reduz tempos de reação na região selecionada — podendo inclusive deslocar-se de forma encoberta (covert attention), sem mover os olhos. Posteriormente, Eriksen refinou a metáfora para uma 'lente de zoom' de abertura ajustável."
    },
    {
      id: "ppb-teoria-atencao-e04",
      difficulty: "facil",
      question: "Um leitor mantém os olhos fixos na página do livro, mas redireciona discretamente o foco mental para acompanhar a movimentação suspeita de alguém à sua direita, sem girar a cabeça nem os olhos. Esse deslocamento é chamado de:",
      options: [
        "Atenção aberta (overt), marcada pela alinhamento obrigatório da fóvea com o estímulo-alvo.",
        "Atenção encoberta (covert), deslocando o foco atencional espacial sem movimentação ocular.",
        "Atenção dividida perfeita, realizando leitura profunda e monitoramento periférico sem perda alguma.",
        "Atenção reflexa auditiva, guiada exclusivamente por pistas binaurais de diferença temporal."
      ],
      correctIndex: 1,
      explanation: "Michael Posner demonstrou experimentalmente a dissociação entre orientação aberta (acompanhada de movimentos oculares/cabeça) e orientação encoberta (covert attention), na qual o foco atencional desloca-se para regiões periféricas do campo visual enquanto a fixação ocular permanece imóvel em um ponto central."
    },
    {
      id: "ppb-teoria-atencao-e05",
      difficulty: "facil",
      question: "Em um experimento de busca visual, encontrar uma única barra inclinada em meio a 40 barras verticais leva quase o mesmo tempo que encontrá-la em meio a 5 barras verticais. Esse fenômeno imediato denomina-se:",
      options: [
        "Efeito pop-out (salto perceptivo), característico da busca paralela de característica única.",
        "Busca serial exaustiva, exigindo inspeção item por item com aumento linear do tempo de reação.",
        "Piscar atencional, provocado pelo bloqueio da consciência diante de muitos estímulos seguidos.",
        "Efeito de interferência Stroop, causado pela competição entre forma geométrica e nome da cor."
      ],
      correctIndex: 0,
      explanation: "Na Teoria da Integração de Características (Treisman & Gelade, 1980), quando o alvo difere dos distratores por um único atributo básico (cor, orientação, tamanho), ele 'salta' aos olhos (pop-out) em processamento paralelo pré-atencional, fazendo com que a inclinação do tempo de busca em função do tamanho do conjunto seja próxima de zero."
    },
    {
      id: "ppb-teoria-atencao-e06",
      difficulty: "facil",
      question: "Por que conversar ao celular no modo viva-voz enquanto dirige ainda compromete significativamente a segurança no trânsito, mesmo mantendo as duas mãos no volante e os olhos na pista?",
      options: [
        "Porque o som do alto-falante bloqueia fisicamente a transdução de luz nos cones da retina.",
        "Porque o filtro precoce de Broadbent impede a execução simultânea de qualquer gesto motor aprendido.",
        "Porque o modo viva-voz aumenta exclusivamente a fadiga muscular cervical, sem afetar a cognição.",
        "Porque a conversa consome recursos centrais limitados da atenção dividida e favorece cegueira por desatenção."
      ],
      correctIndex: 3,
      explanation: "Estudos clássicos de David Strayer e colegas (2003, 2006) demonstraram que o prejuízo do celular ao dirigir não é apenas manual ou visual, mas central: manter uma conversa telefônica desvia recursos executivos limitados, aumenta o tempo de frenagem e provoca 'cegueira por desatenção' mesmo quando o motorista olha diretamente para placas ou pedestres."
    },
    {
      id: "ppb-teoria-atencao-e07",
      difficulty: "facil",
      question: "Na psicologia cognitiva, o controle inibitório (ou inibição de resposta prepotente) cumpre qual papel central no controle atencional?",
      options: [
        "Ampliar a captura exógena por notificações sonoras para aumentar o estado de vigília geral.",
        "Automatizar completamente todas as decisões novas para dispensar o uso da memória de trabalho.",
        "Suprimir impulsos, hábitos automáticos ou distratores salientes incompatíveis com a meta atual.",
        "Substituir a atenção sustentada por ciclos rápidos de sono leve durante tarefas prolongadas."
      ],
      correctIndex: 2,
      explanation: "Conforme o modelo de funções executivas de Akira Miyake et al. (2000) e Adele Diamond (2013), o controle inibitório permite frear respostas dominantes ou automáticas (como ler a palavra no Stroop ou ceder a um distrator saliente), protegendo a atenção focada e o comportamento dirigido a objetivos."
    },
    {
      id: "ppb-teoria-atencao-e08",
      difficulty: "facil",
      question: "Ao digitar em um computador pela primeira vez, uma pessoa precisa olhar atentamente para cada tecla; anos depois, digita fluentemente pensando apenas nas ideias do texto. Essa transição ilustra:",
      options: [
        "Transferência de controle cognitivo para adaptação sensorial periférica nos receptores táteis.",
        "Automatização progressiva pela prática consistente, liberando recursos atencionais controlados.",
        "Passagem da atenção endógena para o decremento de vigilância por monotonia da digitação.",
        "Substituição da atenção seletiva auditiva pelo modelo de filtro tardio de Deutsch e Deutsch."
      ],
      correctIndex: 1,
      explanation: "Segundo Shiffrin e Schneider (1977) e a teoria das instâncias de Logan (1988), a prática extensiva e consistente transforma operações inicialmente lentas e controladas em rotinas automatizadas de baixo custo atencional, liberando a capacidade limitada do controle executivo para demandas superiores (como redigir argumentos)."
    },
    {
      id: "ppb-teoria-atencao-e09",
      difficulty: "facil",
      question: "Nos testes de desempenho contínuo (como o CPT — Continuous Performance Test), muito utilizados na avaliação da atenção, o que representam os erros de omissão em contraste com os erros de comissão?",
      options: [
        "Omissões indicam deixar de responder ao alvo (desatenção); comissões indicam responder a não-alvos (impulsividade).",
        "Omissões indicam excesso de velocidade motora; comissões indicam incapacidade visual periférica.",
        "Omissões medem apenas memória semântica remota; comissões medem exclusivamente inteligência fluida.",
        "Ambos os índices medem a mesma variável de fluência verbal sem distinção entre foco e inibição."
      ],
      correctIndex: 0,
      explanation: "Nos paradigmas go/no-go e CPT, erros de omissão (deixar passar estímulos-alvo sem responder) sinalizam lapsos de vigilância ou desatenção sustentada, enquanto erros de comissão (pressionar a tecla diante de distratores proibidos) sinalizam falha no controle inibitório e impulsividade motora."
    },
    {
      id: "ppb-teoria-atencao-e10",
      difficulty: "facil",
      question: "Na tarefa de sombreamento auditivo (escuta dicótica), qual é a instrução dada ao participante para assegurar que sua atenção permaneça concentrada em apenas um dos ouvidos?",
      options: [
        "Permanecer em silêncio absoluto e anotar ao final tudo o que ouviu nos dois ouvidos.",
        "Alternar voluntariamente a atenção a cada três segundos entre a voz masculina e a feminina.",
        "Tapar manualmente o ouvido ignorado com um protetor acústico durante toda a gravação.",
        "Repetir em voz alta, em tempo real, cada palavra da mensagem apresentada no ouvido atendido."
      ],
      correctIndex: 3,
      explanation: "O procedimento de sombreamento (shadowing), popularizado por Colin Cherry (1953) e Donald Broadbent (1958), exige que o sujeito verbalize continuamente a mensagem do canal atendido. Isso mantém a carga atencional ancorada nesse canal, permitindo testar com precisão que tipos de informações vazam pelo canal não atendido."
    },
    {
      id: "ppb-teoria-atencao-e11",
      difficulty: "facil",
      question: "Qual distinção conceitual explica por que, na literatura de atenção, o modelo da 'lente de zoom' (Eriksen & St. James, 1986) ampliou a metáfora inicial do holofote fixo?",
      options: [
        "Porque propôs que o foco atencional só pode iluminar o centro da fóvea sem se mover no espaço.",
        "Porque descartou qualquer limite de capacidade, permitindo alta resolução em todo o campo visual.",
        "Porque prevê que o foco pode expandir-se (menor resolução) ou estreitar-se (maior resolução).",
        "Porque restringiu a seleção espacial exclusivamente a pistas sonoras e vestibulares periféricas."
      ],
      correctIndex: 2,
      explanation: "No modelo de lente de zoom (zoom-lens model, Eriksen & St. James, 1986), há uma relação inversa entre amplitude e poder de resolução do foco atencional: ao abrir o campo para monitorar uma área vasta, os recursos se diluem; ao estreitar o zoom em um pequeno alvo, a eficiência de processamento local cresce drasticamente."
    },
    {
      id: "ppb-teoria-atencao-e12",
      difficulty: "medio",
      question: "Na tarefa de flanqueadores de Eriksen (Eriksen Flanker Task), o participante deve indicar a direção da seta central em '>><>>' (incongruente) versus '<<<<<' (congruente). O que o atraso nas tentativas incongruentes mede diretamente?",
      options: [
        "A capacidade de armazenamento fonológico imediato na alça articulatória de Baddeley.",
        "A interferência de distratores espaciais adjacentes e a eficácia da atenção executiva na resolução de conflito.",
        "O limiar diferencial psicofísico para distinguir ângulos geométricos sob baixa iluminação.",
        "A força do condicionamento operante entre teclas direitas e esquerdas após treino massificado."
      ],
      correctIndex: 1,
      explanation: "A tarefa de flanqueadores (Barbara & Charles Eriksen, 1974) — inclusive integrada à Attention Network Test (ANT) de Fan e Posner — avalia o controle executivo e o estreitamento seletivo: setas vizinhas incompatíveis ativam a resposta motora rival, exigindo controle inibitório para responder apenas ao alvo central."
    },
    {
      id: "ppb-teoria-atencao-e13",
      difficulty: "medio",
      question: "No modelo de recursos de capacidade limitada de Daniel Kahneman ('Attention and Effort', 1973), o que determina se duas tarefas podem ser executadas simultaneamente sem colapso no desempenho?",
      options: [
        "A relação entre a demanda total das tarefas e o reservatório flexível de esforço modulado pelo arousal.",
        "Um único filtro estrutural rígido que sempre bloqueia a segunda tarefa antes de qualquer análise.",
        "Exclusivamente a semelhança semântica das palavras lidas, independentemente da dificuldade das tarefas.",
        "A idade do participante, uma vez que adultos jovens possuem atenção dividida completamente ilimitada."
      ],
      correctIndex: 0,
      explanation: "Diferente dos modelos rígidos de gargalo fixo, Kahneman (1973) propôs um modelo de capacidade flexível: a atenção funciona como um recurso energético/esforço cujo reservatório varia conforme o nível de ativação fisiológica (arousal) e as políticas de alocação (intenções e disposições). Se a soma das demandas excede a capacidade disponível, surgem interferências."
    },
    {
      id: "ppb-teoria-atencao-e14",
      difficulty: "medio",
      question: "Por que a Teoria dos Recursos Múltiplos de Christopher Wickens (1984, 2002) explica melhor do que um modelo de recurso único o fato de ser mais fácil ouvir música instrumental enquanto lê um mapa do que ler dois textos diferentes ao mesmo tempo?",
      options: [
        "Porque música instrumental não passa pela transdução auditiva cortical durante a vigília ativa.",
        "Porque mapas espaciais são processados exclusivamente pela medula espinal sem envolver atenção.",
        "Porque a teoria de Wickens afirma que o cérebro não possui nenhum tipo de interferência entre tarefas.",
        "Porque tarefas que usam modalidades e códigos distintos (auditivo vs. visuoespacial) competem menos por recursos."
      ],
      correctIndex: 3,
      explanation: "Wickens ampliou o modelo unitário de Kahneman ao mostrar que a interferência na atenção dividida depende da sobreposição de reservatórios específicos: modalidade sensorial (visual vs. auditiva), código de processamento (espacial vs. verbal), estágio (percepção vs. resposta) e canal de resposta (manual vs. vocal). Duas tarefas verbais visuais disputam o mesmo pool e interferem fortemente."
    },
    {
      id: "ppb-teoria-atencao-e15",
      difficulty: "medio",
      question: "No experimento de pistas espaciais de Michael Posner (Posner Cueing Paradigm), quando uma seta central aponta para a direita e o alvo surge realmente à direita (ensaio válido) versus à esquerda (ensaio inválido), qual padrão clássico emerge?",
      options: [
        "Tempos de reação idênticos em ensaios válidos, neutros e inválidos, pois setas centrais são ignoradas.",
        "Melhora de desempenho nos ensaios inválidos porque a surpresa espacial acelera a resposta motora.",
        "Benefício (menor latência) nos ensaios válidos e custo (maior latência) nos inválidos pela realocação do foco.",
        "Impossibilidade absoluta de detectar o alvo nos ensaios inválidos por fechamento do filtro precoce."
      ],
      correctIndex: 2,
      explanation: "O paradigma de Posner (1980) quantificou custos e benefícios da orientação atencional: pistas válidas aceleram a detecção (benefício), enquanto pistas inválidas atrasam a resposta (custo), pois o sistema precisa desengajar o foco do local errado, movê-lo e engajá-lo no local correto (operações de desengajamento, deslocamento e engajamento)."
    },
    {
      id: "ppb-teoria-atencao-e16",
      difficulty: "medio",
      question: "No efeito Simon (J. R. Simon, 1969), um participante deve apertar a tecla esquerda quando vê um círculo azul e a direita quando vê um círculo vermelho. Mesmo a posição sendo irrelevante, ele demora mais quando o círculo azul aparece no lado direito da tela. Esse resultado demonstra:",
      options: [
        "Déficit de discriminação cromática nos cones retinianos periféricos do campo visual direito.",
        "Compatibilidade estímulo-resposta espacial automática gerando conflito de seleção motora.",
        "Inibição de retorno auditiva bloqueando o movimento dos dedos da mão dominante esquerda.",
        "Falha do modelo de atenuação de Treisman em reconhecer cores primárias em telas digitais."
      ],
      correctIndex: 1,
      explanation: "No Efeito Simon, a localização espacial do estímulo — embora irrelevante para a regra da tarefa — ativa automaticamente uma tendência de resposta ipsilateral (mesmo lado). Quando o lado do estímulo conflita com o lado da tecla correta, a rede de controle executivo precisa resolver o conflito estímulo-resposta, elevando o tempo de reação."
    },
    {
      id: "ppb-teoria-atencao-e17",
      difficulty: "medio",
      question: "Em tarefas de escuta dicótica, quando uma frase coerente ('Os ratos comem...') começa no ouvido atendido e abruptamente continua ('...queijo fresco') no ouvido ignorado, muitos participantes acompanham o sentido trocando momentaneamente de ouvido (efeito de corte de Treisman, 1960). O que isso provou?",
      options: [
        "Que o significado contextual pode furar a atenuação do canal ignorado, refutando o bloqueio total de Broadbent.",
        "Que os participantes sempre ouvem 100% de ambos os canais sem qualquer perda de atenção seletiva.",
        "Que o filtro atencional opera apenas com base no timbre da voz e nunca é sensível a expectativas linguísticas.",
        "Que a escuta dicótica avalia exclusivamente a memória de longo prazo episódica dos participantes."
      ],
      correctIndex: 0,
      explanation: "Esse experimento clássico de Anne Treisman (1960) demonstrou que o contexto semântico rebaixa temporariamente o limiar de ativação de palavras prováveis no 'dicionário mental' (unidades de dicionário). Assim, mesmo atenuado no canal ignorado, o trecho contextualmente previsível ultrapassa o limiar e captura brevemente o sombreamento."
    },
    {
      id: "ppb-teoria-atencao-e18",
      difficulty: "medio",
      question: "O que descreve o fenômeno do 'priming negativo' (Tipper, 1985) observado em tarefas de atenção seletiva?",
      options: [
        "O aumento imediato da velocidade de leitura quando uma palavra distratora vira alvo na tentativa seguinte.",
        "A perda definitiva de memória para estímulos que foram atendidos com esforço durante uma tarefa longa.",
        "A distorção visual de cores complementares após observar um distrator brilhante por alguns segundos.",
        "A lentificação para responder a um alvo que, na tentativa imediatamente anterior, havia sido ativamente ignorado."
      ],
      correctIndex: 3,
      explanation: "Descoberto por Steven Tipper (1985), o priming negativo mostra que a atenção seletiva não consiste apenas em amplificar o alvo, mas também em inibir ativamente o distrator (ou associá-lo a uma etiqueta 'não responder'): quando o antigo distrator se torna alvo logo em seguida, superar essa inibição prévia desacelera a resposta."
    },
    {
      id: "ppb-teoria-atencao-e19",
      difficulty: "medio",
      question: "No estudo de atenção visual, qual é a diferença fundamental entre pistas exógenas periféricas (ex.: um flash súbito à esquerda) e pistas endógenas centrais (ex.: uma seta no centro apontando à esquerda)?",
      options: [
        "Pistas endógenas são automáticas e instantâneas (~50 ms); pistas exógenas são lentas e totalmente voluntárias.",
        "Ambas produzem exatamente a mesma curva temporal e o mesmo grau de inibição de retorno em 300 ms.",
        "Pistas exógenas capturam o foco de forma rápida e reflexa; pistas endógenas são mais lentas, voluntárias e sustentáveis.",
        "Pistas exógenas atuam apenas na audição, enquanto pistas endógenas atuam exclusivamente no tato discriminativo."
      ],
      correctIndex: 2,
      explanation: "A orientação exógena (periférica) atinge pico rápido (~100 ms), ocorre mesmo quando a pista não é preditiva e tende a ser seguida por inibição de retorno após ~300 ms. Já a orientação endógena (simbólica central) exige interpretação voluntária, demora mais para se estabelecer (~300 ms), depende da validade da pista e pode ser mantida de modo sustentado."
    },
    {
      id: "ppb-teoria-atencao-e20",
      difficulty: "medio",
      question: "Em contextos clínicos ou ergonômicos, qual padrão de comportamento exemplifica o fenômeno da 'captura atencional contingente' (Folk, Remington & Johnston, 1992)?",
      options: [
        "Qualquer objeto colorido no ambiente captura inevitavelmente o olhar, independentemente da meta da pessoa.",
        "Um distrator saliente captura mais fortemente a atenção quando compartilha uma característica com a meta atual.",
        "Estímulos inesperados deixam de ser notados sempre que coincidem com a cor que o sujeito estava procurando.",
        "A atenção exógena só pode ser disparada quando a pessoa está em repouso absoluto sem nenhuma tarefa ativa."
      ],
      correctIndex: 1,
      explanation: "Folk, Remington e Johnston (1992) demonstraram que a captura involuntária não é puramente cega às metas: quando o sujeito busca um alvo vermelho (configurando um attentional control setting para vermelho), um distrator vermelho súbito captura fortemente a atenção, enquanto um distrator de outra característica relevante apenas em outro contexto é muito melhor ignorado."
    },
    {
      id: "ppb-teoria-atencao-e21",
      difficulty: "medio",
      question: "Na investigação da atenção visual voltada a objetos (object-based attention — Duncan, 1984; Egly, Driver & Rafal, 1994), qual evidência mostra que a atenção não seleciona apenas 'coordenadas vazias' do espaço?",
      options: [
        "Julgar dois atributos pertencentes ao mesmo objeto é mais rápido e preciso do que julgá-los em dois objetos distintos.",
        "Objetos sobrepostos no mesmo local espacial nunca interferem um no outro durante a identificação visual.",
        "A atenção visual só consegue selecionar objetos quando eles estão separados por mais de cinco metros.",
        "Mudar a atenção de um canto para outro do mesmo retângulo gera custo maior do que saltar para outro objeto à mesma distância."
      ],
      correctIndex: 0,
      explanation: "John Duncan (1984) e Egly, Driver e Rafal (1994) demonstraram a atenção baseada em objetos: mantendo-se constante a distância espacial, deslocar a atenção dentro dos limites de um mesmo objeto é mais rápido (ou julgar dois traços do mesmo objeto tem menor custo) do que alternar para um segundo objeto, indicando interação entre agrupamento gestaltista e atenção."
    },
    {
      id: "ppb-teoria-atencao-e22",
      difficulty: "medio",
      question: "Na prática clínica com indivíduos que relatam 'fazer tudo ao mesmo tempo' no trabalho digital, qual evidência experimental sobre alternância de tarefas (multitarefa midiática — Ophir, Nass & Wagner, 2009; Monsell) deve orientar a psicoeducação?",
      options: [
        "Pessoas que praticam multitarefa midiática intensa desenvolvem maior resistência automática a distratores.",
        "Alternar entre e-mail, mensagens e relatório elimina o custo de reconfiguração mental após dez minutos.",
        "A multitarefa midiática frequente amplia linearmente a capacidade da memória de trabalho executiva.",
        "Altos níveis de multitarefa midiática associam-se a maior suscetibilidade a distratores e custos de alternância."
      ],
      correctIndex: 3,
      explanation: "O estudo seminal de Ophir, Nass e Wagner (2009, PNAS) — e pesquisas subsequentes sobre media multitasking — mostrou que praticantes intensivos de multitarefa midiática não superam os demais em tarefas de alternância; pelo contrário, tendem a filtrar pior estímulos irrelevantes e sofrer maior fragmentação atencional e custos cumulativos de troca."
    },
    {
      id: "ppb-teoria-atencao-e23",
      difficulty: "dificil",
      question: "No paradigma do Período Refratário Psicológico (PRP — Telford, 1931; Pashler, 1994), dois estímulos (S1 e S2) exigindo respostas distintas são apresentados com intervalo muito curto (SOA curto). Qual é o padrão clássico e sua explicação dominante?",
      options: [
        "A resposta R1 atrasa drasticamente enquanto R2 acelera, indicando vantagem competitiva do segundo estímulo.",
        "Ambas as respostas ocorrem em perfeito paralelo sem atraso, refutando a existência de gargalo central.",
        "A resposta R2 sofre atraso crescente quanto menor o SOA, revelando gargalo serial na seleção de resposta.",
        "O estímulo S2 nunca chega a ser percebido sensorialmente porque a retina entra em período refratário absoluto."
      ],
      correctIndex: 2,
      explanation: "Harold Pashler (1994) sistematizou o modelo de gargalo central de seleção de resposta para o PRP: enquanto a percepção inicial de S2 pode correr em paralelo com S1, a etapa central de seleção de resposta funciona em fila serial; assim, quanto menor o SOA entre S1 e S2, mais tempo S2 precisa 'esperar na fila' até a seleção de R1 terminar, elevando TR2."
    },
    {
      id: "ppb-teoria-atencao-e24",
      difficulty: "dificil",
      question: "Na Teoria da Integração de Características de Anne Treisman (FIT), o que são 'conjunções ilusórias' (Treisman & Schmidt, 1982) e por que constituem evidência crucial para o papel da atenção focal?",
      options: [
        "São erros de memória de longo prazo nos quais o participante inventa objetos que nunca estiveram na tela.",
        "São recombinações incorretas de atributos reais presentes (ex.: ver 'X verde' diante de 'X azul' e 'O verde') sob atenção sobrecarregada.",
        "São pós-imagens cromáticas geradas nos cones da retina após fixação prolongada em figuras vermelhas.",
        "São falhas exclusivas de pacientes com lesão no córtex visual primário, nunca ocorrendo em adultos saudáveis."
      ],
      correctIndex: 1,
      explanation: "Treisman e Schmidt (1982) mostraram que, em exposições muito breves com atenção desviada, adultos saudáveis frequentemente combinam de modo equivocado características flutuantes realmente apresentadas (ex.: cor de uma letra + forma de outra). Isso confirma a tese da FIT de que características são extraídas separadamente no estágio pré-atencional e exigem atenção focal para serem ligadas corretamente (binding)."
    },
    {
      id: "ppb-teoria-atencao-e25",
      difficulty: "dificil",
      question: "Como a teoria do Monitoramento de Conflito (Botvinick, Braver, Barch, Carter & Cohen, 2001) divide o trabalho entre o córtex cingulado anterior dorsal (CCAd) e o córtex pré-frontal dorsolateral (CPFDL) no controle cognitivo?",
      options: [
        "O CCAd detecta conflito entre respostas concorrentes e sinaliza ao CPFDL para recrutar maior controle top-down.",
        "O CPFDL gera respostas automáticas impulsivas, enquanto o CCAd executa diretamente a contração motora fina.",
        "O CCAd atua exclusivamente na orientação espacial visual, e o CPFDL regula apenas a vigília noturna.",
        "Ambos reduzem sua ativação durante ensaios incongruentes do Stroop para economizar glicose cortical."
      ],
      correctIndex: 0,
      explanation: "No modelo influente de Botvinick et al. (2001), o córtex cingulado anterior dorsal funciona como detector de conflito (ativando-se em ensaios incongruentes de Stroop/Flanker e erros), enviando um sinal avaliativo que recruta o córtex pré-frontal dorsolateral para reforçar a representação da meta e aumentar o controle seletivo nos ensaios subsequentes (efeito Gratton / adaptação ao conflito)."
    },
    {
      id: "ppb-teoria-atencao-e26",
      difficulty: "dificil",
      question: "Na adaptação sequencial ao conflito (efeito Gratton, 1992), como o desempenho em um ensaio incongruente da tarefa de Flankers ou Stroop muda quando ele é imediatamente precedido por outro ensaio incongruente em comparação a um ensaio congruente?",
      options: [
        "O tempo de reação piora drasticamente porque a fadiga executiva impede resolver dois conflitos seguidos.",
        "Não há qualquer diferença mensurável, pois cada ensaio é processado de modo totalmente independente do anterior.",
        "Apenas o primeiro ensaio do experimento produz interferência; os demais tornam-se totalmente automáticos.",
        "O efeito de interferência diminui após um ensaio incongruente, refletindo ajuste dinâmico ascendente do controle cognitivo."
      ],
      correctIndex: 3,
      explanation: "Descoberto por Gabriele Gratton et al. (1992) e modelado por Botvinick et al. (2001), o efeito de adaptação ao conflito mostra que enfrentar conflito no ensaio n-1 induz um ajuste estratégico do controle cognitivo (estreitamento da atenção para o alvo relevante), reduzindo a suscetibilidade aos distratores no ensaio n."
    },
    {
      id: "ppb-teoria-atencao-e27",
      difficulty: "dificil",
      question: "No modelo das duas redes frontoparietais de atenção de Maurizio Corbetta e Gordon Shulman (2002), qual função distinta exercem a rede atencional dorsal e a rede atencional ventral?",
      options: [
        "A rede dorsal media a captura exógena reflexa; a rede ventral mantém metas voluntárias estáveis no tempo.",
        "A rede dorsal (bilateral) sustenta orientação top-down dirigida a metas; a ventral (lateralizada à direita) atua como 'disjuntor' para estímulos salientes relevantes.",
        "A rede dorsal processa somente estímulos auditivos verbais; a rede ventral processa somente estímulos táteis.",
        "Ambas operam apenas durante o sono REM, desligando-se completamente durante tarefas de busca visual."
      ],
      correctIndex: 1,
      explanation: "Corbetta e Shulman (2002) descreveram duas redes complementares: a rede dorsal (sulco intraparietal e campos oculares frontais, bilateral) direciona o foco voluntariamente conforme metas; a rede ventral (junção temporoparietal e córtex frontal ventral, fortemente lateralizada ao hemisfério direito) detecta eventos inesperados e comportamentalmente relevantes, interrompendo e redirecionando a rede dorsal."
    },
    {
      id: "ppb-teoria-atencao-e28",
      difficulty: "dificil",
      question: "Um paciente sofre AVC na junção temporoparietal direita e passa a comer apenas o lado direito do prato e barbear só o lado direito do rosto, embora mantenha acuidade visual primária intacta. Qual mecanismo atencional explica a negligência hemiespacial (heminegligência) e sua forte associação ao hemisfério direito?",
      options: [
        "Cegueira retiniana periférica completa do olho esquerdo sem qualquer comprometimento de redes corticais.",
        "Afasia motora expressiva que impede o paciente de verbalizar objetos posicionados no campo visual esquerdo.",
        "Assimetria hemisférica atencional: o hemisfério direito orienta para ambos os hemicampos, enquanto o esquerdo orienta sobretudo para o direito.",
        "Lesão exclusiva da alça fonológica verbal, impedindo a recapitulação subvocal de coordenadas espaciais."
      ],
      correctIndex: 2,
      explanation: "Na heminegligência (Mesulam; Heilman; Corbetta), não há déficit sensorial primário que explique a omissão, mas falha na orientação e representação atencional do espaço contralesional. Como o hemisfério direito monitora ambos os hemicampos enquanto o esquerdo foca predominantemente o lado direito, lesões direitas produzem negligência muito mais severa e duradoura do lado esquerdo."
    },
    {
      id: "ppb-teoria-atencao-e29",
      difficulty: "dificil",
      question: "Na pesquisa sobre o piscar atencional (attentional blink), por que ocorre o paradoxal efeito 'lag-1 sparing' (poupança no intervalo 1), quando o segundo alvo (T2) aparece imediatamente após o primeiro alvo (T1, em ~100 ms)?",
      options: [
        "Porque a 'porta atencional' aberta para codificar T1 ainda não se fechou, permitindo que T2 entre no mesmo episódio de consolidação.",
        "Porque T1 é completamente ignorado pelo cérebro sempre que T2 surge imediatamente após ele na sequência.",
        "Porque o piscar atencional só existe para estímulos auditivos e nunca ocorre em séries visuais rápidas.",
        "Porque o tempo de 100 ms já é suficiente para finalizar toda a consolidação de T1 na memória de longo prazo."
      ],
      correctIndex: 0,
      explanation: "Modelos de dois estágios (Chun & Potter, 1995) e de controle temporário explicam a poupança no lag-1: ao detectar T1, abre-se brevemente um episódio/porta atencional para consolidar o alvo na memória de trabalho; se T2 surge imediatamente (~100 ms), aproveita a janela ainda aberta (embora frequentemente com inversão da ordem percebida entre T1 e T2), ao passo que nos lags 2–5 (200–500 ms) a porta fechou-se enquanto T1 está em consolidação."
    },
    {
      id: "ppb-teoria-atencao-e30",
      difficulty: "dificil",
      question: "No modelo de Busca Guiada (Guided Search — Jeremy Wolfe, 1994, 2021), qual aprimoramento foi proposto em relação à divisão estrita 'paralelo vs. serial' da Teoria da Integração de Características original de Treisman?",
      options: [
        "Aboliu completamente a atenção focal, propondo que todas as buscas de conjunção ocorrem em tempo constante.",
        "Demonstrou que a busca visual nunca sofre influência de características simples como cor ou orientação.",
        "Restringiu a busca visual humana exclusivamente à leitura de palavras em ordem da esquerda para a direita.",
        "Propôs que mapas paralelos de características e metas top-down geram um mapa de prioridade que guia a seleção serial."
      ],
      correctIndex: 3,
      explanation: "Jeremy Wolfe mostrou que muitas buscas de conjunção são muito mais rápidas do que uma busca serial aleatória: o processamento paralelo inicial combina saliência bottom-up e pesos top-down das características do alvo num 'mapa de prioridade' (priority map), guiando a atenção focal prioritariamente para os candidatos mais prováveis."
    },
    {
      id: "ppb-teoria-atencao-e31",
      difficulty: "dificil",
      question: "No debate sobre custos de alternância de tarefas (task-switching), mesmo dando ao participante mais de um segundo de aviso prévio antes da mudança de regra (longo intervalo de preparação), persiste uma fração irredutível do custo. Como se denomina essa fração e qual sua causa principal?",
      options: [
        "Decremento de vigilância basal, causado exclusivamente por sonolência acumulada durante o experimento.",
        "Efeito pop-out reverso, originado pela saturação dos receptores visuais da retina diante de pistas coloridas.",
        "Custo residual de alternância, atribuído à inércia do conjunto mental anterior e à reativação evocada pelo estímulo.",
        "Período refratário periférico, provocado pela lentidão mecânica dos dedos ao mudar de tecla no teclado."
      ],
      correctIndex: 2,
      explanation: "Rogers e Monsell (1995) e Allport, Styles e Hsieh (1994) mostraram que a preparação antecipada reduz, mas não elimina, o custo de troca: resta um 'custo residual' explicado tanto pela persistência inercial da configuração anterior (task-set inertia) quanto pela necessidade de o estímulo concreto disparar o término da reconfiguração exógena."
    },
    {
      id: "ppb-teoria-atencao-e32",
      difficulty: "dificil",
      question: "Segundo a distinção de Todd Braver (2012) no arcabouço dos Mecanismos Duais de Controle Cognitivo (DMC), o que diferencia o controle proativo do controle reativo?",
      options: [
        "O controle proativo atua só após o erro ocorrer; o reativo mantém metas ativas antes mesmo de o estímulo chegar.",
        "O controle proativo mantém metas ativamente de modo antecipatório no CPF lateral; o reativo é recrutado pontualmente apenas quando o conflito surge.",
        "O controle proativo é automático e livre de custo metabólico; o reativo exige vigilância constante ininterrupta.",
        "O controle proativo ocorre apenas em crianças pequenas; o controle reativo desenvolve-se apenas na velhice."
      ],
      correctIndex: 1,
      explanation: "O modelo DMC (Dual Mechanisms of Control, Braver, 2012) descreve dois modos flexíveis de controle cognitivo: o controle proativo sustenta ativamente informações de contexto e meta de modo antecipado (prevenindo interferência, mas exigindo esforço sustentado), enquanto o controle reativo funciona como 'correção tardia sob demanda' (mais econômico em repouso, porém mais vulnerável a conflitos súbitos)."
    }
  ]);

  // =========================================================================
  // 3. SISTEMAS DE MEMÓRIA & ESQUECIMENTO (26 novas perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("ppb-teoria-memoria-aprendizagem", [
    {
      id: "ppb-teoria-memoria-aprendizagem-e01",
      difficulty: "facil",
      question: "Mesmo quando você não estava prestando atenção ao que um amigo acabou de dizer e pergunta 'O quê?', muitas vezes consegue 'ouvir mentalmente' as últimas palavras antes que ele repita. Qual registro sensorial explica esse eco breve de ~2 a 4 segundos?",
      options: [
        "Memória icônica, registro sensorial visual de altíssima capacidade e duração inferior a 500 ms.",
        "Memória ecoica, registro sensorial auditivo de curta duração que retém traços acústicos literais.",
        "Memória semântica, armazenador de longo prazo responsável por significados abstratos de palavras.",
        "Memória prospectiva, responsável por recordar intenções de ações futuras em momentos oportunos."
      ],
      correctIndex: 1,
      explanation: "A memória ecoica (investigada por Ulric Neisser e Nelson Cowan) é o subsistema auditivo da memória sensorial no modelo de Atkinson e Shiffrin. Ela retém uma cópia acústica literal por cerca de 2 a 4 segundos — mais tempo do que a memória icônica visual (~250–500 ms) — permitindo integrar sílabas e frases mesmo quando a atenção foi recrutada com leve atraso."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e02",
      difficulty: "facil",
      question: "Na distinção entre ensaio de manutenção e ensaio elaborativo proposta por Fergus Craik e Robert Lockhart (1972), qual estratégia promove retenção duradoura na memória de longo prazo?",
      options: [
        "Repetir mecanicamente uma definição em voz baixa dezenas de vezes sem pensar em seu sentido.",
        "Observar apenas o formato das letras maiúsculas e o número de vogais presentes na palavra-alvo.",
        "Anotar a lista em ordem alfabética rigorosa enquanto se ouve música com letra em volume alto.",
        "Conectar a nova informação a conhecimentos prévios, imagens vívidas e exemplos pessoais significativos."
      ],
      correctIndex: 3,
      explanation: "Craik e Lockhart (1972) demonstraram que o ensaio de manutenção (repetição mecânica superficial) mantém o item ativo temporariamente, mas produz fraca consolidação; já o ensaio elaborativo (processamento semântico profundo) cria múltiplas associações e rotas de recuperação na memória de longo prazo."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e03",
      difficulty: "facil",
      question: "Ao tentar lembrar de ligar o forno às 19h ou enviar um relatório amanhã depois do almoço, qual modalidade específica de memória está em operação?",
      options: [
        "Memória prospectiva, voltada a lembrar-se de executar uma intenção planejada no futuro.",
        "Memória retrógrada, voltada a resgatar episódios autobiográficos vividos durante a infância.",
        "Memória procedural, responsável pela execução motora automática sem intenção consciente.",
        "Memória icônica, encarregada de preservar uma imagem retiniana por frações de segundo."
      ],
      correctIndex: 0,
      explanation: "A memória prospectiva ('lembrar-se de lembrar', Einstein & McDaniel, 1990) envolve codificar uma intenção futura e recuperá-la no momento adequado — podendo ser baseada em evento (ex.: 'entregar o livro quando encontrar Ana') ou baseada em tempo (ex.: 'tomar o remédio às 20h', que exige maior monitoramento executivo)."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e04",
      difficulty: "facil",
      question: "Um arquiteto imagina mentalmente a planta baixa de um apartamento e rotaciona mentalmente um sofá para verificar se ele passará pela porta da sala. No modelo de Baddeley e Hitch, qual subsistema da memória de trabalho é recrutado diretamente?",
      options: [
        "Alça fonológica, encarregada da recapitulação subvocal de sequências numéricas e fonemas.",
        "Memória ecoica, dedicada exclusivamente ao registro passivo de estímulos sonoros literais.",
        "Esboço visuoespacial, especializado em manter e manipular imagens visuais e relações espaciais.",
        "Priming semântico, sistema implícito que facilita o reconhecimento de palavras relacionadas."
      ],
      correctIndex: 2,
      explanation: "No modelo multicomponente de Alan Baddeley e Graham Hitch (1974), o esboço visuoespacial (visuospatial sketchpad) armazena e manipula temporariamente propriedades visuais (cor, forma) e espaciais (localização, rotação mental e navegação), operando sob supervisão do executivo central."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e05",
      difficulty: "facil",
      question: "Qual diferença operacional separa uma prova de recordação livre (ex.: 'liste os 15 conceitos estudados') de uma prova de reconhecimento (ex.: questão de múltipla escolha)?",
      options: [
        "A recordação livre exige apenas memória procedural; o reconhecimento recruta exclusivamente a memória icônica.",
        "O reconhecimento é sempre mais difícil porque não oferece pistas externas para ativar o traço mnêmico.",
        "Ambos exigem exatamente o mesmo esforço de busca, não havendo diferença empírica entre os escores.",
        "Na recordação livre o sujeito gera a resposta com pistas mínimas; no reconhecimento identifica itens já apresentados."
      ],
      correctIndex: 3,
      explanation: "Na psicologia da memória, a recordação livre demanda busca autoiniciada sem pistas específicas, a recordação com pistas (cued recall) fornece indícios associados, e o reconhecimento apresenta o próprio item para julgamento de familiaridade ou recordação — motivo pelo qual escores de reconhecimento costumam superar amplamente os de recordação livre."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e06",
      difficulty: "facil",
      question: "Um paciente sofre lesão cerebral após trauma e não consegue mais formar novas memórias declarativas a partir daquele dia, embora ainda recorde claramente sua infância e juventude. Esse padrão caracteriza:",
      options: [
        "Amnésia anterógrada, comprometendo a consolidação de novas memórias explícitas após o evento.",
        "Amnésia retrógrada pura, apagando apenas lembranças remotas anteriores ao trauma craniano.",
        "Interferência proativa fisiológica, impedindo apenas recordar senhas bancárias semelhantes.",
        "Efeito ponta da língua, bloqueio passageiro e benigno do acesso fonológico a um nome conhecido."
      ],
      correctIndex: 0,
      explanation: "A amnésia anterógrada refere-se à incapacidade de consolidar novas memórias declarativas (episódicas e semânticas) após o início da lesão — como ocorreu dramaticamente no caso clássico H.M. (Henry Molaison), estudado por Brenda Milner. Já a amnésia retrógrada afeta a evocação de eventos ocorridos antes da lesão."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e07",
      difficulty: "facil",
      question: "Você reconhece imediatamente o rosto de um ator famoso e sabe que conhece seu nome, consegue até lembrar que começa com a letra 'R' e tem três sílabas, mas o nome não vem à mente naquele instante. Esse fenômeno clássico estudado por Roger Brown e David McNeill (1966) é o:",
      options: [
        "Efeito de posição serial, que reduz a recordação dos itens situados no meio de uma lista longa.",
        "Decaimento sensorial ecoico, quando o traço acústico evapora em menos de três segundos.",
        "Fenômeno da ponta da língua (tip-of-the-tongue), falha transitória de recuperação fonológica.",
        "Amnésia infantil, incapacidade universal de recordar episódios ocorridos antes dos três anos."
      ],
      correctIndex: 2,
      explanation: "Brown e McNeill (1966) demonstraram que no fenômeno da ponta da língua (TOT) o traço está armazenado na memória de longo prazo (tanto que o sujeito frequentemente acerta letra inicial, número de sílabas e significado), tratando-se de um bloqueio temporário na rota de recuperação fonológica — classificado por Daniel Schacter como o pecado do 'bloqueio'."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e08",
      difficulty: "facil",
      question: "Quais dois grandes subsistemas compõem a memória de longo prazo segundo a taxonomia neuropsicológica de Larry Squire (1992, 2004)?",
      options: [
        "Memória icônica visual e memória ecoica auditiva, ambas limitadas a poucos segundos.",
        "Memória declarativa (explícita: episódica e semântica) e memória não declarativa (implícita: procedural, priming).",
        "Alça fonológica verbal e esboço visuoespacial, ambos restritos ao armazenamento de curto prazo.",
        "Memória de primazia inicial e memória de recência final, definidas apenas pela posição em listas."
      ],
      correctIndex: 1,
      explanation: "A taxonomia de Larry Squire organiza a memória de longo prazo em dois grandes ramos com bases neurais distintas: memória declarativa/explícita (episódica e semântica, dependentes do lobo temporal medial/hipocampo na consolidação) e memória não declarativa/implícita (habilidades procedurais nos gânglios da base/cerebelo, priming neocortical e condicionamentos)."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e09",
      difficulty: "facil",
      question: "Nos estudos sobre esquecimento em listas verbais, qual evidência empírica desafia a 'Teoria do Decaimento Passivo' (segundo a qual o esquecimento dependeria apenas da passagem do tempo)?",
      options: [
        "A constatação de que dormir logo após estudar faz esquecer mais rápido do que ficar acordado estudando listas parecidas.",
        "A demonstração de que memórias semânticas desaparecem por completo exatamente 48 horas após a leitura.",
        "A prova de que nenhum tipo de interferência entre conteúdos semelhantes altera o ritmo de esquecimento.",
        "A descoberta de que o que acontece no intervalo (atividades semelhantes e interferência) pesa muito mais do que o tempo puro."
      ],
      correctIndex: 3,
      explanation: "Desde os experimentos clássicos de Jenkins e Dallenbach (1924) e Underwood (1957), demonstrou-se que o tempo por si só não apaga memórias: participantes que dormem no intervalo retêm muito mais do que os que permanecem acordados expostos a novas informações semelhantes, evidenciando o papel decisivo da interferência e da falha de pistas de recuperação."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e10",
      difficulty: "medio",
      question: "No modelo da alça fonológica de Alan Baddeley, por que é significativamente mais difícil recordar imediatamente em ordem exata uma sequência de letras como 'B, C, D, G, P, T, V' do que 'F, K, L, M, R, X, Z'?",
      options: [
        "Porque letras mais raras no idioma português ocupam menos espaço no esboço visuoespacial.",
        "Porque o primeiro conjunto tem nomes maiores em número de sílabas do que o segundo conjunto.",
        "Pelo efeito de similaridade fonológica, pois itens com sons parecidos confundem-se no armazenador fonológico.",
        "Pela interferência proativa da memória episódica autobiográfica sobre letras consoantes iniciais."
      ],
      correctIndex: 2,
      explanation: "O efeito de similaridade fonológica (Conrad, 1964; Baddeley, 1966) revela que a memória de curto prazo verbal codifica informação primariamente em código acústico/fonológico — mesmo quando as letras são apresentadas visualmente. Letras com sons semelhantes geram traços sobrepostos e maior taxa de erro serial do que letras acusticamente distintas."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e11",
      difficulty: "medio",
      question: "Em outro achado clássico que sustentou a arquitetura da alça fonológica de Baddeley, participantes recordam imediatamente mais palavras curtas ('sol, pão, luz, mar, flor') do que palavras longas ('universidade, responsabilidade, eletricidade'). Como se denomina esse efeito e o que ele mede?",
      options: [
        "Efeito do comprimento da palavra, indicando que a capacidade da alça corresponde ao que pode ser falado em ~2 segundos.",
        "Efeito de autorreferência, mostrando que palavras curtas possuem maior carga emocional autobiográfica.",
        "Efeito de posição serial invertido, no qual palavras longas eliminam seletivamente o efeito de primazia.",
        "Efeito de geração, demonstrando que palavras inventadas pelo próprio sujeito são sempre mais breves."
      ],
      correctIndex: 0,
      explanation: "O efeito do comprimento da palavra (Baddeley, Thomson & Buchanan, 1975) demonstrou que o limite da alça fonológica não é um número fixo de palavras, mas um limite temporal: a quantidade de itens retidos equivale aproximadamente ao que o sujeito consegue articular subvocalmente em cerca de 2 segundos antes que o traço decaia — efeito que desaparece sob supressão articulatória."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e12",
      difficulty: "medio",
      question: "Ao pedir que um participante repita continuamente em voz alta 'lá-lá-lá-lá' enquanto tenta memorizar uma lista visual de palavras, o desempenho cai acentuadamente e o efeito de similaridade fonológica desaparece. Esse procedimento experimental denomina-se:",
      options: [
        "Prática de recuperação espaçada, impedindo a interferência retroativa de palavras anteriores.",
        "Supressão articulatória, bloqueando a recodificação fonológica e a recapitulação subvocal na alça.",
        "Sombreamento dicótico seletivo, deslocando o filtro precoce de Broadbent para o ouvido esquerdo.",
        "Liberação de interferência proativa, renovando a capacidade da memória de longo prazo semântica."
      ],
      correctIndex: 1,
      explanation: "Na supressão articulatória (Baddeley, Lewis & Vallar, 1984), ocupar o sistema articulatório com fala irrelevante ('lá-lá-lá') impede tanto a recapitulação subvocal quanto a tradução de estímulos visuais em código fonológico. Esse paradigma forneceu evidência direta para separar o armazenador fonológico passivo do processo de controle articulatório."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e13",
      difficulty: "medio",
      question: "Nos estudos sobre o 'efeito de autorreferência' (Rogers, Kuiper & Kirker, 1977), julgar se um adjetivo descreve a si mesmo ('sou perseverante?') gera recordação muito superior até mesmo ao julgamento semântico comum ('sinônimo de persistente?'). Por quê?",
      options: [
        "Porque palavras ligadas ao próprio eu são retidas indefinidamente na memória sensorial icônica.",
        "Porque o self elimina completamente qualquer necessidade de pistas durante a fase de recuperação.",
        "Porque o autoconceito bloqueia o acesso à memória episódica e grava o item na memória procedural.",
        "Porque o esquema do eu constitui uma rede rica, bem organizada e altamente elaborada para ancorar novos traços."
      ],
      correctIndex: 3,
      explanation: "Rogers, Kuiper e Kirker (1977) ampliaram os níveis de processamento de Craik e Lockhart mostrando que relacionar informações novas ao próprio self produz codificação excepcionalmente profunda e distintiva, aproveitando a densidade organizacional e afetiva do autoconceito como potente estrutura de pistas de recuperação."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e14",
      difficulty: "medio",
      question: "No estudo de memórias vívidas de eventos públicos chocantes — chamadas por Roger Brown e James Kulik (1977) de 'memórias flashbulb' (memórias-relâmpago) —, o que estudos longitudinais posteriores (como Neisser & Harsch, 1992; Talarico & Rubin, 2003) revelaram?",
      options: [
        "Elas funcionam como fotografias cerebrais literais que nunca sofrem distorção nem esquecimento ao longo das décadas.",
        "Elas apagam-se completamente em menos de uma semana devido à interferência retroativa do estresse agudo.",
        "Elas sofrem erosão e distorção comparáveis às de memórias comuns, mas mantêm vividez e confiança subjetiva muito elevadas.",
        "Elas dependem exclusivamente da memória procedural cerebelar, sendo inacessíveis ao relato verbal consciente."
      ],
      correctIndex: 2,
      explanation: "Embora Brown e Kulik (1977) tenham inicialmente sugerido um mecanismo especial de 'impressão fotográfica', estudos longitudinais (como o de Ulric Neisser sobre a explosão do Challenger e o de Talarico & Rubin sobre o 11 de Setembro) mostraram que a acurácia das memórias flashbulb declina como a de memórias cotidianas — o que permanece extraordinariamente alto é a sensação subjetiva de nitidez e certeza."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e15",
      difficulty: "medio",
      question: "Um estudante aprende uma lista de palavras sob efeito de humor triste (ou leve ingestão de cafeína) e apresenta melhor evocação quando testado novamente sob o mesmo estado interno do que em estado diferente. Esse achado exemplifica:",
      options: [
        "Memória dependente de estado, derivada do princípio da especificidade da codificação de Endel Tulving.",
        "Efeito de geração semântica, quando o sujeito cria pistas próprias sem depender do estado fisiológico.",
        "Amnésia retrógrada seletiva, produzida pela alteração química momentânea das sinapses hipocampais.",
        "Efeito de comprimento da palavra, reduzindo a velocidade articulatória durante estados de tristeza."
      ],
      correctIndex: 0,
      explanation: "Análoga à memória dependente de contexto ambiental (Godden & Baddeley, 1975), a memória dependente de estado (Eich, 1980; Bower, 1981) mostra que estados fisiológicos ou afetivos internos presentes na codificação funcionam como pistas contextuais: a correspondência entre o estado na codificação e na recuperação facilita o acesso ao traço."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e16",
      difficulty: "medio",
      question: "Na tarefa de Brown-Peterson (1958/1959), participantes leem um trigrama de consoantes ('K-X-M') e contam regressivamente de 3 em 3 a partir de 509 por até 18 segundos, apresentando queda drástica na recordação. O que essa curva demonstrou sobre a memória de curto prazo sem ensaio?",
      options: [
        "Que informações retidas na memória de curto prazo permanecem intactas por até 15 minutos sem ensaio.",
        "Que, impedido o ensaio articulatório, itens na MCP perdem-se rapidamente em cerca de 15 a 30 segundos.",
        "Que contar números em voz alta facilita a consolidação imediata de consoantes na memória semântica.",
        "Que a memória de curto prazo possui capacidade infinita para trigramas desde que lidos visualmente."
      ],
      correctIndex: 1,
      explanation: "John Brown (1958) e Lloyd e Margaret Peterson (1959) mostraram que, ao bloquear o ensaio subvocal com uma tarefa aritmética distratora, a recordação de apenas três consoantes cai para menos de 10% após 18 segundos — evidência clássica da breve duração da MCP, posteriormente complementada por estudos de Keppel e Underwood (1962) sobre interferência proativa acumulada entre tentativas."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e17",
      difficulty: "medio",
      question: "Em experimentos de interferência proativa com listas sucessivas (Wickens, Born & Allen, 1963), o desempenho cai progressivamente da 1ª à 3ª lista de 'frutas', mas volta a subir abruptamente na 4ª lista quando a categoria muda para 'profissões'. Como se chama esse fenômeno?",
      options: [
        "Consolidação de sistemas acelerada pela troca súbita do contexto físico do laboratório.",
        "Efeito de recência prolongada, atribuído à preservação exclusiva da última palavra lida.",
        "Esquecimento induzido por recuperação, suprimindo todas as profissões associadas às frutas.",
        "Liberação da interferência proativa, mostrando que a competição mnêmica depende da similaridade semântica."
      ],
      correctIndex: 3,
      explanation: "A liberação da interferência proativa (release from proactive interference, Wickens et al., 1963) demonstra que a interferência proativa não é meramente fadiga geral: ela se acumula quando itens sucessivos compartilham a mesma dimensão categórica/semântica e dissipa-se imediatamente quando há mudança de categoria."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e18",
      difficulty: "medio",
      question: "No modelo de revisão da capacidade da memória de trabalho proposto por Nelson Cowan (2001, 2010), por que o autor substituiu o clássico '7 ± 2' de George Miller (1956) pelo limite de aproximadamente '4 ± 1' unidades?",
      options: [
        "Porque Cowan mediu apenas crianças pré-escolares que ainda não sabiam realizar ensaio verbal.",
        "Porque Cowan concluiu que o agrupamento (chunking) não funciona na memória operacional adulta.",
        "Porque, ao impedir ensaio subvocal e chunking, o foco puro da atenção retém cerca de 3 a 5 chunks.",
        "Porque Cowan limitou sua estimativa exclusivamente ao registro icônico visual de 250 milissegundos."
      ],
      correctIndex: 2,
      explanation: "Nelson Cowan (2001, 'The magical number 4 in short-term memory') demonstrou que o clássico '7 ± 2' de Miller inflava a estimativa pura porque permitia estratégias auxiliares como recitação na alça fonológica e agrupamento (chunking). Quando essas estratégias são bloqueadas, a capacidade central do foco atencional na memória de trabalho situa-se em torno de 4 unidades."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e19",
      difficulty: "dificil",
      question: "No estudo clássico do paciente H.M. (Henry Molaison), submetido à ressecção bilateral dos lobos temporais mediais (incluindo hipocampos) para epilepsia refratária, qual dissociação neuropsicológica documentada por Brenda Milner e Suzanne Corkin redefiniu a ciência da memória?",
      options: [
        "Amnésia anterógrada declarativa severa com preservação da memória de curto prazo e da aprendizagem procedural (ex.: desenho no espelho).",
        "Perda completa da linguagem, do QI geral e de todas as habilidades motoras, mantendo intacta apenas a memória episódica recente.",
        "Incapacidade de manter um número de telefone por 10 segundos na MCP, mas consolidação normal de fatos novos após 24 horas.",
        "Amnésia retrógrada absoluta de toda a infância com capacidade plenamente normal de formar novas memórias autobiográficas."
      ],
      correctIndex: 0,
      explanation: "O estudo longitudinal de H.M. (Scoville & Milner, 1957; Corkin, 2002) comprovou que a memória não é um sistema unitário: a remoção hipocampal aboliu a consolidação de novas memórias declarativas, mas manteve preservados o QI, a memória de trabalho imediata (enquanto não distraído), memórias remotas da infância e a aprendizagem procedural implícita (ele melhorava dia após dia na tarefa do desenho da estrela no espelho sem lembrar de já tê-la feito)."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e20",
      difficulty: "dificil",
      question: "Qual distinção teórica central separa a consolidação sináptica da consolidação de sistemas na neurociência da memória declarativa (Squire & Alvarez, 1995; Dudai)?",
      options: [
        "A consolidação sináptica dura décadas no neocórtex; a de sistemas ocorre em poucos minutos na retina.",
        "A consolidação de sistemas aplica-se exclusivamente à memória icônica e à memória ecoica periféricas.",
        "Ambas descrevem o mesmo processo imediato de recapitulação subvocal na alça fonológica de Baddeley.",
        "A consolidação sináptica estabiliza conexões locais em horas via síntese proteica; a de sistemas reorganiza gradualmente traços do hipocampo para redes neocorticais."
      ],
      correctIndex: 3,
      explanation: "A consolidação opera em duas escalas complementares: a consolidação sináptica (ou celular) ocorre em minutos a horas mediante cascatas moleculares, expressão gênica e síntese proteica nas sinapses ativadas; já a consolidação de sistemas estende-se por semanas a anos (apoiada pelo sono), integrando progressivamente o traço em redes neocorticais menos vulneráveis a lesões hipocampais (o que explica o gradiente temporal de Ribot na amnésia retrógrada)."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e21",
      difficulty: "dificil",
      question: "Na literatura sobre 'reconsolidação da memória' (Karim Nader, Glenn Schafe & Joseph LeDoux, 2000), o que acontece quando uma memória já consolidada é reativada por pistas relevantes?",
      options: [
        "Ela torna-se definitivamente imutável, ficando protegida contra qualquer atualização ou interferência externa.",
        "Ela entra temporariamente em estado lábil, exigindo nova síntese proteica para se reestabilizar e abrindo janela para atualização ou atenuação.",
        "Ela é transferida imediatamente de volta para a memória sensorial icônica e apagada após 500 milissegundos.",
        "Ela perde todo o conteúdo semântico e converte-se obrigatoriamente em reflexo motor procedural cerebelar."
      ],
      correctIndex: 1,
      explanation: "Nader, Schafe e LeDoux (2000, Nature) revolucionaram a visão estática de consolidação única: ao ser evocada em condições de erro de predição/atualização, uma memória consolidada volta a um estado plástico/lábil (reconsolidação), permitindo incorporar novas informações (ou ter sua carga emocional atenuada em protocolos experimentais e clínicos) antes de reestabilizar-se."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e22",
      difficulty: "dificil",
      question: "Como a Teoria dos Traços Múltiplos (Multiple Trace Theory — Lynn Nadel & Morris Moscovitch, 1997) desafia o Modelo Padrão de Consolidação de Sistemas (Squire) quanto ao destino das memórias episódicas remotas?",
      options: [
        "Afirma que nenhuma memória semântica depende do neocórtex, ficando todo o vocabulário retido só no hipocampo.",
        "Defende que lesões hipocampais jamais produzem amnésia anterógrada, afetando apenas o sono profundo.",
        "Propõe que memórias semânticas tornam-se independentes do hipocampo, mas memórias episódicas ricas em contexto continuam dependendo dele.",
        "Sustenta que todas as memórias autobiográficas são apagadas automaticamente após sete anos de consolidação."
      ],
      correctIndex: 2,
      explanation: "Enquanto o Modelo Padrão prevê que tanto memórias semânticas quanto episódicas tornam-se totalmente independentes do hipocampo com o tempo, Nadel e Moscovitch (1997) argumentam que cada evocação cria novos traços hipocampo-neocorticais: conhecimentos semânticos descontextualizados independem do hipocampo, mas a revivência detalhada de episódios autobiográficos continua recrutando o complexo hipocampal."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e23",
      difficulty: "dificil",
      question: "No paradigma de 'esquecimento induzido por recuperação' (Retrieval-Induced Forgetting — Michael Anderson, Robert Bjork & Elizabeth Bjork, 1994), praticar repetidamente a recordação de 'Fruta — Laranja' e 'Fruta — Banana' de uma lista estudada causa qual efeito colateral sobre 'Fruta — Manga' (não praticada da mesma categoria)?",
      options: [
        "Reduz a recordação de 'Manga' abaixo até mesmo de categorias não praticadas, por inibição ativa de competidores.",
        "Aumenta automaticamente a recordação de 'Manga' acima de todos os itens praticados pelo efeito de priming.",
        "Não altera em nada a lembrança de 'Manga', pois cada item de uma lista é armazenado em módulo isolado.",
        "Apaga seletivamente a definição semântica geral do conceito 'Fruta' na memória declarativa de longo prazo."
      ],
      correctIndex: 0,
      explanation: "Anderson, Bjork e Bjork (1994) demonstraram um mecanismo adaptativo de esquecimento ativo: ao tentar recuperar alvos específicos diante de uma pista compartilhada ('Fruta'), o controle executivo inibe itens competidores da mesma categoria ('Manga') para resolver a interferência, tornando temporariamente mais difícil evocá-los depois (esquecimento induzido por recuperação)."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e24",
      difficulty: "dificil",
      question: "Segundo o princípio do Processamento Apropriado à Transferência (Transfer-Appropriate Processing — Morris, Bransford & Franks, 1977), qual refinamento crucial foi introduzido sobre a Teoria dos Níveis de Processamento de Craik e Lockhart?",
      options: [
        "Provou-se que a codificação superficial de rimas supera sempre a codificação semântica em qualquer tipo de prova.",
        "Mostrou-se que o desempenho depende da compatibilidade entre o tipo de processamento na codificação e o exigido no teste.",
        "Demonstrou-se que a memória de trabalho dispensa qualquer participação do executivo central em testes de rima.",
        "Concluiu-se que apenas testes de múltipla escolha conseguem medir a profundidade semântica da codificação."
      ],
      correctIndex: 1,
      explanation: "Morris, Bransford e Franks (1977) mostraram que embora a codificação semântica vença em testes padrão de significado, a codificação fonológica ('rima com águia?') supera a semântica quando o teste final é um teste de reconhecimento de rimas. Assim, a eficácia mnêmica depende não apenas da 'profundidade' absoluta, mas do alinhamento entre operações de codificação e de recuperação."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e25",
      difficulty: "dificil",
      question: "No fenômeno do 'efeito de geração' (Slamecka & Graf, 1978), participantes lembram significativamente mais pares de palavras quando precisam gerar a segunda palavra a partir de uma pista ('quente — f___') do que quando apenas leem o par pronto ('quente — frio'). Qual mecanismo cognitivo sustenta essa vantagem?",
      options: [
        "A leitura passiva satura a memória icônica, enquanto gerar a palavra reduz o tempo de exposição ao estímulo.",
        "Gerar a resposta ativa exclusivamente a memória procedural motora dos dedos ao escrever a palavra.",
        "O efeito ocorre somente quando o participante erra a palavra gerada, não havendo ganho em acertos.",
        "O esforço ativo de produzir a resposta aprofunda a elaboração semântica e fortalece rotas de recuperação."
      ],
      correctIndex: 3,
      explanation: "Descoberto por Norman Slamecka e Peter Graf (1978), o efeito de geração demonstra que produzir ativamente uma resposta com base em conhecimento próprio cria codificação mais distintiva, maior ativação de redes semânticas e melhor calibração das rotas de acesso do que a recepção passiva — princípio estreitamente alinhado ao efeito de testagem de Roediger e Karpicke."
    },
    {
      id: "ppb-teoria-memoria-aprendizagem-e26",
      difficulty: "dificil",
      question: "Na investigação da amnésia infantil (escassez de memórias episódicas anteriores aos ~2–4 anos de idade), qual explicação integrativa é melhor respaldada pela psicologia cognitiva e do desenvolvimento contemporânea?",
      options: [
        "Resulta exclusivamente de repressão emocional inconsciente de traumas universais ocorridos nos dois primeiros anos.",
        "Resulta da completa incapacidade de bebês formarem qualquer memória procedural ou condicionada antes dos 4 anos.",
        "Envolve maturação gradual do hipocampo e córtex pré-frontal, neurogênese hipocampal, emergência do self cognitivo e narrativa verbal.",
        "Ocorre apenas porque bebês ainda não desenvolveram receptores visuais e auditivos capazes de transdução."
      ],
      correctIndex: 2,
      explanation: "A ciência cognitiva contemporânea (Bauer, 2007; Josselyn & Frankland, 2012; Nelson & Fivush) explica a amnésia infantil de forma multifatorial: bebês já possuem memórias implícitas e lembranças breves, mas a consolidação episódica duradoura exige maturação dos circuitos hipocampo-pré-frontais, desaceleração da intensa neurogênese infantil (que remodela sinapses antigas), consolidação do autoconceito e estruturação linguística narrativa."
    }
  ]);

  // =========================================================================
  // 4. PROCESSOS DE APRENDIZAGEM (32 novas perguntas: 11F / 11M / 10D)
  // =========================================================================
  add("ppb-teoria-aprendizagem", [
    {
      id: "ppb-teoria-aprendizagem-e01",
      difficulty: "facil",
      question: "Na psicologia dos processos básicos, como se define amplamente a aprendizagem de modo a diferenciá-la da maturação biológica ou da fadiga temporária?",
      options: [
        "Qualquer modificação reflexa passageira provocada exclusivamente por cansaço muscular ou efeito agudo de fármacos.",
        "O desdobramento genético automático de habilidades motoras que independe de interação com o ambiente.",
        "Uma mudança relativamente duradoura no comportamento ou no potencial comportamental resultante da experiência.",
        "O armazenamento fotográfico de todas as sensações físicas que atingem os órgãos dos sentidos por segundo."
      ],
      correctIndex: 2,
      explanation: "Na definição consensual (Domjan; Kimble; Mazur), a aprendizagem envolve mudança relativamente permanente no potencial comportamental ou conhecimento decorrente da experiência/prática — excluindo alterações passageiras (fadiga, embriaguez), lesões e mudanças devidas puramente à maturação biológica. O termo 'potencial' contempla inclusive a aprendizagem latente de Tolman."
    },
    {
      id: "ppb-teoria-aprendizagem-e02",
      difficulty: "facil",
      question: "Um morador já estava totalmente habituado ao tique-taque regular de um relógio antigo na sala; repentinamente ouve um trovão muito forte do lado de fora e, nos minutos seguintes, volta a notar com vigor o tique-taque do relógio. Esse retorno da resposta denomina-se:",
      options: [
        "Desabituação, restauração rápida de uma resposta habituada após a apresentação de um estímulo novo ou intenso.",
        "Extinção respondente, eliminação definitiva do reflexo auditivo por ausência de reforçador primário.",
        "Transferência negativa, interferência de um hábito motor aprendido anteriormente sobre o som do relógio.",
        "Aprendizagem por insight, reestruturação súbita das relações espaciais entre o relógio e a janela."
      ],
      correctIndex: 0,
      explanation: "A desabituação (Rankin et al., 2009; Thompson & Spencer, 1966) ocorre quando um estímulo diferente ou intenso restaura rapidamente a resposta frente ao estímulo ao qual o organismo havia se habituado. Ela constitui critério experimental decisivo para diferenciar habituação (processo central plástico) de fadiga muscular ou adaptação periférica."
    },
    {
      id: "ppb-teoria-aprendizagem-e03",
      difficulty: "facil",
      question: "Segundo a Teoria Social Cognitiva de Albert Bandura (1977, 1986), quais quatro processos psicológicos medeiam o sucesso da aprendizagem observacional (modelagem)?",
      options: [
        "Transdução sensorial, adaptação periférica, constância de tamanho e fechamento gestaltista.",
        "Habituação sináptica, sensibilização reflexa, extinção respondente e recuperação espontânea.",
        "Codificação icônica, supressão articulatória, interferência proativa e efeito de recência.",
        "Atenção ao modelo, retenção simbólica, reprodução motora e motivação/incentivo."
      ],
      correctIndex: 3,
      explanation: "Bandura (1977, 1986) demonstrou que observar um modelo não produz imitação automática: o aprendiz precisa (1) prestar atenção aos aspectos relevantes do modelo, (2) reter a representação simbólica na memória, (3) possuir capacidade motora para reproduzir a ação e (4) ter motivação ou expectativa de consequências favoráveis (incluindo reforço vicário)."
    },
    {
      id: "ppb-teoria-aprendizagem-e04",
      difficulty: "facil",
      question: "Ao comparar duas estratégias de estudo para uma prova que ocorrerá em duas semanas, qual vantagem fundamental caracteriza a prática distribuída (espaçada) em relação à prática maciça (concentrada em uma única véspera)?",
      options: [
        "A prática maciça produz retenção duradoura superior, embora gere mais desconforto subjetivo durante a leitura.",
        "A prática distribuída promove consolidação entre sessões e retenção em longo prazo muito superior com o mesmo tempo total.",
        "A prática distribuída só funciona para habilidades motoras simples e não traz benefícios para conteúdos conceituais.",
        "Ambas resultam em curvas de esquecimento idênticas desde que o estudante totalize exatamente seis horas de estudo."
      ],
      correctIndex: 1,
      explanation: "Descoberto pioneiramente por Hermann Ebbinghaus (1885) e confirmado em centenas de estudos revisados por Cepeda et al. (2006) e Dunlosky et al. (2013), o efeito de espaçamento mostra que distribuir sessões no tempo favorece consolidação (inclusive durante o sono), recuperação esforçada após leve esquecimento e variabilidade contextual."
    },
    {
      id: "ppb-teoria-aprendizagem-e05",
      difficulty: "facil",
      question: "No experimento clássico de Edward Tolman (1948) sobre mapas cognitivos, um rato aprende a percorrer um labirinto em cruz e depois encontra bloqueado o caminho habitual que levava à comida. Como o animal reage ao demonstrar posse de um mapa cognitivo?",
      options: [
        "Repete cegamente a mesma sequência muscular de curvas à direita até bater repetidamente na barreira.",
        "Permanece imóvel no ponto de partida até que a barreira física seja removida pelo experimentador.",
        "Escolhe de modo flexível uma rota alternativa nova que conduz diretamente à localização espacial do alimento.",
        "Esquece completamente onde estava a comida e passa a evitar qualquer corredor iluminado do laboratório."
      ],
      correctIndex: 2,
      explanation: "Tolman (1948, 'Cognitive maps in rats and men') mostrou que ratos não aprendem meras cadeias rígidas de respostas musculares (estímulo-resposta), mas representações espaciais integradas do ambiente: diante do bloqueio de um corredor (ou de uma nova pista em 'explosão solar'), selecionam atalhos e rotas inéditas em direção à meta espacial."
    },
    {
      id: "ppb-teoria-aprendizagem-e06",
      difficulty: "facil",
      question: "Na psicologia cognitiva da aprendizagem, como se denomina a estratégia de alternar diferentes tipos de problemas ou tópicos dentro de uma mesma sessão de estudo em vez de resolver 20 exercícios idênticos do mesmo tipo em bloco?",
      options: [
        "Prática intercalada (interleaving), que melhora a discriminação de quando aplicar cada estratégia.",
        "Prática massificada em bloco, que maximiza a velocidade imediata e a transferência para problemas novos.",
        "Habituação procedimental, que reduz o esforço cognitivo ao repetir a mesma fórmula sem variação.",
        "Condicionamento de segunda ordem, que vincula dois exercícios neutros sem feedback de correção."
      ],
      correctIndex: 0,
      explanation: "A prática intercalada (Rohrer & Taylor, 2007; Bjork & Bjork) obriga o aprendiz a identificar qual método corresponde a cada problema antes de resolvê-lo — habilidade crucial em provas e na prática clínica. Embora pareça mais difícil durante o treino do que a prática em bloco, gera ganhos expressivos em testes tardios e transferência."
    },
    {
      id: "ppb-teoria-aprendizagem-e07",
      difficulty: "facil",
      question: "Ao observar que um colega de turma foi duramente repreendido pelo professor por usar o celular durante a aula, outros alunos guardam imediatamente seus aparelhos sem jamais terem sido repreendidos pessoalmente. No modelo de Bandura, esse efeito exemplifica:",
      options: [
        "Habituação observacional, reduzindo a atenção dos estudantes diante de avisos verbais repetidos.",
        "Aprendizagem por insight, descobrindo de repente o funcionamento interno das regras escolares.",
        "Desamparo aprendido imediato, gerando paralisia motora frente a qualquer demanda acadêmica.",
        "Punição vicária, alterando o desempenho do observador pelas consequências sofridas pelo modelo."
      ],
      correctIndex: 3,
      explanation: "Albert Bandura (1965, 1977) demonstrou em experimentos clássicos com filmes do boneco Bobo que observar o modelo ser recompensado (reforço vicário) ou punido (punição vicária) não altera tanto a aquisição latente da conduta, mas regula fortemente a motivação para executá-la em público."
    },
    {
      id: "ppb-teoria-aprendizagem-e08",
      difficulty: "facil",
      question: "Um aprendiz de tênis transfere com facilidade a coordenação visual-motora para jogar pingue-pongue (habilidades semelhantes), mas tem muita dificuldade para aplicar raciocínio probabilístico aprendido em aulas de estatística a decisões financeiras do cotidiano. Que distinção da psicologia da aprendizagem esse contraste ilustra?",
      options: [
        "Diferença entre habituação de curto prazo e sensibilização de longo prazo no sistema motor.",
        "Diferença entre transferência próxima (contextos muito semelhantes) e transferência distante (domínios distintos).",
        "Diferença entre condicionamento respondente simples e aprendizagem latente em mapas espaciais.",
        "Diferença entre efeito de testagem imediato e esquecimento passivo por decaimento temporal."
      ],
      correctIndex: 1,
      explanation: "Na pesquisa sobre transferência de aprendizagem (Barnett & Ceci, 2002; Thorndike & Woodworth), a transferência próxima (near transfer) ocorre com relativa facilidade entre tarefas estrutural e superficialmente parecidas; já a transferência distante (far transfer) — aplicar princípios abstratos a contextos inéditos — é bem mais rara e exige abstração de regras e exemplos variados."
    },
    {
      id: "ppb-teoria-aprendizagem-e09",
      difficulty: "facil",
      question: "Qual mecanismo de feedback torna o 'efeito de testagem' (prática de recuperação — Roediger & Karpicke, 2006) ainda mais eficaz na aprendizagem acadêmica?",
      options: [
        "Receber feedback corretivo após tentar responder ativamente, evitando a consolidação de erros e fortalecendo acertos.",
        "Consultar o gabarito antes de tentar responder, eliminando qualquer esforço de recuperação da memória.",
        "Substituir integralmente os testes práticos por releituras grifadas com marcadores de três cores diferentes.",
        "Realizar os testes apenas quando o estudante já tem 100% de certeza de que não cometerá nenhum erro."
      ],
      correctIndex: 0,
      explanation: "Pesquisas de Henry Roediger, Andrew Butler e Jeffrey Karpicke comprovam que tentar recuperar ativamente a resposta mesmo quando há risco de errar potencializa a aprendizagem subsequente, especialmente quando seguido de feedback corretivo imediato ou breve (efeito pré-teste / errorful learning com feedback)."
    },
    {
      id: "ppb-teoria-aprendizagem-e10",
      difficulty: "facil",
      question: "No estudo da aprendizagem em psicologia experimental, o que indica o termo 'curva de aprendizagem' negativamente acelerada (rápida melhora inicial seguida de platô gradual)?",
      options: [
        "Que o indivíduo está esquecendo progressivamente tudo o que treinou nas primeiras sessões práticas.",
        "Que a aprendizagem humana ocorre sempre em saltos aleatórios sem relação com o número de tentativas.",
        "Que os maiores ganhos de desempenho surgem nas primeiras práticas, tornando-se incrementais próximo ao domínio.",
        "Que o organismo entrou em estado irreversível de desamparo aprendido logo após a segunda sessão."
      ],
      correctIndex: 2,
      explanation: "Na maioria das tarefas cognitivas e motoras (Lei de Potência da Prática — Newell & Rosenbloom, 1981), o tempo de execução e a taxa de erros caem rapidamente nas primeiras tentativas e depois exibem ganhos progressivamente menores à medida que se aproxima dos limites fisiológicos ou estruturais da tarefa."
    },
    {
      id: "ppb-teoria-aprendizagem-e11",
      difficulty: "facil",
      question: "Por que a 'preparação biológica' (biological preparedness — Martin Seligman, 1971) ajuda a explicar por que fobias de cobras, aranhas e alturas instalam-se muito mais facilmente do que fobias de tomadas elétricas ou flores?",
      options: [
        "Porque tomadas elétricas não produzem dor intensa suficiente para atuar como estímulo incondicionado.",
        "Porque todas as fobias humanas são totalmente herdadas sem qualquer papel de experiências ambientais.",
        "Porque a habituação elimina instantaneamente o medo diante de qualquer objeto fabricado industrialmente.",
        "Porque a evolução predispôs o sistema nervoso a associar mais depressa perigos ancestrais a respostas defensivas."
      ],
      correctIndex: 3,
      explanation: "Seligman (1971) e os experimentos posteriores de Arne Öhman e Susan Mineka (2001) com humanos e primatas mostraram que não há equipotencialidade associativa: estímulos historicamente ameaçadores à sobrevivência (cobras, aranhas, rostos irados) adquirem condicionamento de medo mais rapidamente e resistem mais à extinção do que estímulos neutros ou modernos."
    },
    {
      id: "ppb-teoria-aprendizagem-e12",
      difficulty: "medio",
      question: "No modelo clássico de aquisição de habilidades motoras e cognitivas de Paul Fitts e Michael Posner (1967), quais são os três estágios sequenciais percorridos desde o iniciante até o especialista?",
      options: [
        "Estágio sensorial periférico, estágio de bloqueio associativo e estágio de extinção espontânea.",
        "Estágio cognitivo (regras explícitas e alto esforço), estágio associativo (refinamento) e estágio autônomo (fluência automática).",
        "Estágio de habituação inicial, estágio de sensibilização aguda e estágio de desamparo crônico.",
        "Estágio de ensaio mecânico, estágio de interferência proativa e estágio de recência tardia."
      ],
      correctIndex: 1,
      explanation: "Fitts e Posner (1967) descreveram a evolução das habilidades em três fases: (1) cognitiva — compreensão verbal das regras, muitos erros e alta demanda atencional; (2) associativa — correção de erros, encadeamento fluido e menor carga verbal; e (3) autônoma — execução rápida, precisa e com baixo custo atencional, liberando foco para estratégia."
    },
    {
      id: "ppb-teoria-aprendizagem-e13",
      difficulty: "medio",
      question: "Os treinadores Keller e Marian Breland (1961), ex-alunos de B. F. Skinner, tentaram ensinar guaxinins e porcos a depositar moedas em um cofrinho por comida, mas os animais passaram a esfregar ou fuçar as moedas no chão atrasando a recompensa. Esse limite biológico à modelagem operante foi chamado de:",
      options: [
        "Deriva instintiva (instinctive drift), quando padrões típicos da espécie ligados à alimentação invadem a resposta treinada.",
        "Aprendizagem latente espacial, quando o animal cria um mapa mental que o impede de segurar objetos metálicos.",
        "Inibição latente, quando a familiaridade prévia com moedas elimina a capacidade de condicionamento operante.",
        "Transferência positiva cruzada, quando hábitos naturais aceleram o depósito das moedas no cofrinho."
      ],
      correctIndex: 0,
      explanation: "No célebre artigo 'The Misbehavior of Organisms' (1961), Breland e Breland documentaram a deriva instintiva: mesmo diante de reforçamento operante consistente, tendências comportamentais espécie-específicas associadas ao forrageamento (como 'lavar' itens nos guaxinins ou fuçar nos porcos) interferem e deslocam o comportamento arbitrariamente modelado."
    },
    {
      id: "ppb-teoria-aprendizagem-e14",
      difficulty: "medio",
      question: "No fenômeno da 'inibição latente' (ou efeito de pré-exposição ao EC — Robert Lubow & Moore, 1959), se um estímulo sonoro neutro for apresentado repetidamente sozinho antes de começar a ser pareado com um choque ou alimento, o que acontece na fase de condicionamento?",
      options: [
        "O condicionamento ocorre em metade do tempo habitual porque o animal já está familiarizado com o som.",
        "O som torna-se um reforçador secundário automático antes mesmo de ser associado ao estímulo incondicionado.",
        "A aquisição da associação futura fica mais lenta porque o organismo aprendeu previamente que o som não prediz nada.",
        "O animal desenvolve sensibilização generalizada a todos os estímulos acústicos presentes no ambiente."
      ],
      correctIndex: 2,
      explanation: "A inibição latente (Lubow, 1959, 1973) mostra que a pré-exposição não reforçada a um estímulo reduz a atenção alocada a ele (ou a sua associabilidade), retardando posteriormente seu condicionamento quando ele passa a sinalizar um EI — demonstrando que o organismo aprende ativamente a ignorar estímulos irrelevantes (mecanismo inclusive alterado em certos modelos de psicose)."
    },
    {
      id: "ppb-teoria-aprendizagem-e15",
      difficulty: "medio",
      question: "Na aprendizagem associativa, se um estímulo composto formado por uma luz fraca e uma sirene estridente (luz + sirene) for pareado repetidamente com alimento, o organismo condiciona-se fortemente à sirene e quase nada à luz. Esse fenômeno denomina-se:",
      options: [
        "Recuperação espontânea, quando a resposta extinta reaparece após um período de descanso fora da caixa.",
        "Generalização de estímulos, quando a resposta se estende igualmente a luzes de todas as cores.",
        "Contracondicionamento, quando um estímulo aversivo passa a ser pareado com alimento prazeroso.",
        "Ensombrecimento (overshadowing), no qual o estímulo mais saliente monopoliza a força associativa."
      ],
      correctIndex: 3,
      explanation: "Descrito inicialmente por Pavlov e formalizado no modelo de Rescorla-Wagner (1972), o ensombrecimento ocorre quando dois estímulos são apresentados juntos como composto (AB -> EI) e o componente de maior saliência física captura a maior parte do valor associativo disponível, 'ofuscando' a aprendizagem do componente menos saliente."
    },
    {
      id: "ppb-teoria-aprendizagem-e16",
      difficulty: "medio",
      question: "Nos estudos sobre expertise humana de K. Anders Ericsson (1993, 2006), por que anos acumulados de experiência rotineira em uma profissão não produzem automaticamente desempenho de alto nível, ao contrário da 'prática deliberada'?",
      options: [
        "Porque a prática rotineira impede a mielinização neural, enquanto a prática deliberada depende apenas de talento inato.",
        "Porque a experiência rotineira estabiliza-se em automação confortável, enquanto a prática deliberada foca metas específicas, desafio na borda da competência e feedback corretivo.",
        "Porque a prática deliberada consiste em repetir tarefas já totalmente dominadas sem alterar o nível de dificuldade.",
        "Porque o tempo total de prática é irrelevante, bastando assistir passivamente a especialistas durante a infância."
      ],
      correctIndex: 1,
      explanation: "Ericsson mostrou que após atingir desempenho 'aceitável' (estágio autônomo de Fitts e Posner), a repetição mecânica tende a estagnar (platô). A prática deliberada rompe essa estagnação exigindo esforço focado em pontos fracos específicos, desafios logo acima do nível atual, representações mentais refinadas e feedback informativo contínuo."
    },
    {
      id: "ppb-teoria-aprendizagem-e17",
      difficulty: "medio",
      question: "Na psicologia da aprendizagem contemporânea (Mark Bouton, 1993, 2004), por que a extinção de um medo condicionado não representa o 'apagamento' definitivo da associação original?",
      options: [
        "Porque a resposta extinta pode retornar por recuperação espontânea (tempo), renovação (mudança de contexto) e reinstalação (reexposição ao EI).",
        "Porque o cérebro humano é biologicamente incapaz de aprender qualquer nova associação inibitória sobre estímulos antigos.",
        "Porque a extinção atua apenas sobre respostas motoras voluntárias e nunca sobre respostas emocionais ou autonômicas.",
        "Porque a extinção apaga somente a memória semântica verbal, deixando intacta a memória icônica visual."
      ],
      correctIndex: 0,
      explanation: "Mark Bouton demonstrou extensivamente que a extinção é uma nova aprendizagem inibitória fortemente dependente de contexto ('neste contexto, o EC não prediz o EI'), que coexiste com o traço excitatório original. Por isso ocorrem recaídas via renovação contextual (efeito ABA), recuperação espontânea e reinstalação — achado fundamental para planejar terapias de exposição em múltiplos contextos."
    },
    {
      id: "ppb-teoria-aprendizagem-e18",
      difficulty: "medio",
      question: "Nos estudos sobre 'aprendizagem implícita' inaugurados por Arthur Reber (1967) com gramáticas artificiais (e depois com a tarefa de tempo de reação serial de Nissen & Bullemer, 1987), qual fenômeno surpreendente foi demonstrado?",
      options: [
        "Adultos saudáveis não conseguem aprender padrões sequenciais complexos sem receber primeiro a regra explícita.",
        "Pacientes com amnésia anterógrada grave falham completamente em acelerar respostas em sequências motoras repetidas.",
        "A aprendizagem implícita ocorre exclusivamente quando o sujeito verbaliza em voz alta cada regra estrutural.",
        "Pessoas extraem regularidades estatísticas complexas e melhoram o desempenho sem conseguir verbalizar conscientemente as regras."
      ],
      correctIndex: 3,
      explanation: "Reber (1967) mostrou que participantes expostos a cadeias de letras geradas por uma gramática artificial passam a classificar novas cadeias como 'gramaticais' acima do acaso sem saber formular as regras. Analogamente, na tarefa SRT (Nissen & Bullemer), mesmo pacientes amnésicos reduzem o tempo de reação diante de sequências ocultas, evidenciando aprendizagem estatística/implícita."
    },
    {
      id: "ppb-teoria-aprendizagem-e19",
      difficulty: "medio",
      question: "Na investigação de Wolfgang Köhler e de pesquisadores contemporâneos da aprendizagem por insight (como Ohlsson; Bowden & Jung-Beeman), por que o insight costuma gerar transferência mais robusta do que a memorização cega de passos?",
      options: [
        "Porque o insight elimina completamente o papel da memória de trabalho e da experiência prévia do solucionador.",
        "Porque o insight dispensa qualquer compreensão relacional, funcionando como reflexo pavloviano imediato.",
        "Porque a reestruturação apreende o princípio relacional subjacente (estrutura profunda), permitindo aplicá-lo a variantes novas.",
        "Porque soluções obtidas por insight nunca sofrem interferência de fixidez funcional nem de hábitos prévios."
      ],
      correctIndex: 2,
      explanation: "Na psicologia da Gestalt (Köhler; Wertheimer, 'Pensamento Produtivo'), aprender por reestruturação estrutural (insight) difere do treino mecânico por apreender a lógica relacional entre meios e fins. Quando os detalhes superficiais mudam, o aprendiz que captou a estrutura profunda transfere a solução muito melhor do que quem decorou apenas uma sequência motora rígida."
    },
    {
      id: "ppb-teoria-aprendizagem-e20",
      difficulty: "medio",
      question: "Em um experimento de condicionamento de aversão gustativa (Efeito Garcia), qual fator temporal diferencia dramaticamente essa aprendizagem do condicionamento palpebral ou de medo clássico?",
      options: [
        "A aversão gustativa exige que a náusea ocorra em no máximo 500 milissegundos após o primeiro gole do líquido.",
        "A aversão gustativa instala-se de forma robusta mesmo com intervalos de várias horas entre o sabor novo e o mal-estar.",
        "O condicionamento palpebral tolera intervalos de até seis horas, enquanto a aversão gustativa exige simultaneidade estrita.",
        "A aversão gustativa só ocorre se o alimento já for consumido diariamente pelo animal há muitos meses."
      ],
      correctIndex: 1,
      explanation: "Diferente do condicionamento palpebral (que exige intervalos de frações de segundo), a aversão gustativa condicionada (Garcia, Ervin & Koelling, 1966) resiste a atrasos de horas — adaptação evolutiva evidente, pois toxinas ingeridas levam tempo para ser digeridas e provocar mal-estar gastrointestinal. Além disso, ocorre mais fortemente para sabores novos (menos sujeitos à inibição latente)."
    },
    {
      id: "ppb-teoria-aprendizagem-e21",
      difficulty: "medio",
      question: "No modelo de aprendizagem por observação de Bandura, uma criança aprende novos passos de dança observando vídeos, mas só passa a executá-los quando os amigos elogiam quem dança na festa. Qual distinção teórica clássica (compartilhada com Tolman) esse caso exemplifica?",
      options: [
        "A distinção entre aquisição (aprendizagem interna) e desempenho (execução manifesta modulada por incentivos).",
        "A distinção entre memória icônica sensorial e memória ecoica auditiva durante a exibição do vídeo.",
        "A distinção entre habituação periférica e adaptação dos receptores proprioceptivos das pernas.",
        "A distinção entre condicionamento retrógrado e bloqueio associativo em tarefas motoras simples."
      ],
      correctIndex: 0,
      explanation: "Tanto Edward Tolman (na aprendizagem latente) quanto Albert Bandura (na aprendizagem observacional) destacaram que aprendizagem e desempenho não são sinônimos: um repertório pode ser plenamente adquirido e armazenado sem manifestar-se até que surjam condições contextuais e motivacionais (como expectativas de reforço) favoráveis à sua execução."
    },
    {
      id: "ppb-teoria-aprendizagem-e22",
      difficulty: "medio",
      question: "Em um protocolo comportamental de contracondicionamento clássico (inspirado em Mary Cover Jones, 1924, e Joseph Wolpe), qual mecanismo central é empregado para modificar uma resposta emocional aprendida?",
      options: [
        "Repetir a exposição ao estímulo temido em intensidade máxima sem permitir qualquer estratégia regulatória.",
        "Impedir o organismo de ter qualquer contato futuro com estímulos parecidos para favorecer o esquecimento passivo.",
        "Parear gradualmente o estímulo antes temido a um estímulo ou resposta incompatível (relaxamento ou prazer).",
        "Punir imediatamente qualquer expressão verbal de medo até que o sujeito deixe de relatar desconforto."
      ],
      correctIndex: 2,
      explanation: "No trabalho pioneiro de Mary Cover Jones (1924, caso do pequeno Peter) e na dessensibilização sistemática de Wolpe (1958), o contracondicionamento associa o estímulo condicionado temido a um estímulo incondicionado agradável ou a uma resposta fisiológica incompatível com a ansiedade (como relaxamento profundo), construindo uma nova associação concorrente."
    },
    {
      id: "ppb-teoria-aprendizagem-e23",
      difficulty: "dificil",
      question: "Na neurobiologia da aprendizagem associativa, qual descoberta de Terje Lømo e Timothy Bliss (1973) concretizou fisiologicamente o postulado de Donald Hebb (1949) de que 'neurônios que disparam juntos fortalecem suas conexões'?",
      options: [
        "A adaptação fotorreceptora da rodopsina nos bastonetes durante a transição do claro para o escuro.",
        "A depressão homossináptica transitória de canais de cálcio observada na habituação rápida de Aplysia.",
        "A inibição lateral na retina responsável pelo realce de bordas e contrastes luminosos em V1.",
        "A Potenciação de Longo Prazo (LTP), fortalecimento duradouro da transmissão sináptica mediado por receptores NMDA/AMPA."
      ],
      correctIndex: 3,
      explanation: "Bliss e Lømo (1973) descobriram a Potenciação de Longo Prazo (LTP) no hipocampo de coelhos: estimulação de alta frequência aumenta duradouramente a eficácia sináptica. O receptor glutamatérgico NMDA atua como 'detector de coincidência' hebbiano — exige simultaneamente ligação de glutamato pré-sináptico e despolarização pós-sináptica para expulsar Mg²⁺, permitir entrada de Ca²⁺ e inserir mais receptores AMPA."
    },
    {
      id: "ppb-teoria-aprendizagem-e24",
      difficulty: "dificil",
      question: "Na equação formal do modelo de Rescorla-Wagner (ΔV = α · β · (λ - ΣV)), o termo (λ - ΣV) representa o erro de predição. O que prevê exatamente o modelo quando ocorre o fenômeno da 'superexpectativa' (overexpectation), no qual dois ECs (A e B) já plenamente condicionados em separado passam a ser apresentados juntos (AB) com o mesmo EI único?",
      options: [
        "Tanto A quanto B aumentam ainda mais sua força associativa até dobrar a intensidade da resposta condicionada.",
        "Como ΣV excede λ (erro de predição negativo), a força associativa de A e B sofre redução parcial competitiva.",
        "A força associativa de A permanece imutável e apenas B sofre extinção completa em uma única tentativa.",
        "O modelo não consegue calcular compostos de dois estímulos, exigindo que ambos sejam substituídos por um novo EC."
      ],
      correctIndex: 1,
      explanation: "Uma das previsões mais elegantes e contraintuitivas do modelo de Rescorla-Wagner (1972) é a superexpectativa: se A já prediz λ (digamos 1,0) e B também prediz 1,0, apresentar o composto AB gera expectativa combinada ΣV = 2,0 diante de um único EI (λ = 1,0). O erro de predição negativo (1,0 - 2,0 = -1,0) reduz a força associativa de ambos os estímulos — efeito empiricamente confirmado."
    },
    {
      id: "ppb-teoria-aprendizagem-e25",
      difficulty: "dificil",
      question: "No modelo de aprendizagem por erro de predição dopaminérgico (Wolfram Schultz, Dayan & Montague, 1997), como os neurônios dopaminérgicos da área tegmental ventral (ATV) disparam quando uma recompensa esperada após uma pista condicionada NÃO ocorre?",
      options: [
        "Apresentam uma queda abrupta abaixo da taxa basal de disparo (erro de predição negativo) no momento em que a recompensa deveria chegar.",
        "Aumentam intensamente o disparo fásico acima do basal para compensar a falta do alimento previsto.",
        "Mantêm a taxa de disparo exatamente inalterada tanto diante da pista quanto da omissão da recompensa.",
        "Interrompem permanentemente a síntese de dopamina até que o animal passe por nova fase de habituação."
      ],
      correctIndex: 0,
      explanation: "Schultz, Dayan e Montague (1997, Science) conectaram o modelo de Rescorla-Wagner e a aprendizagem por reforço (diferença temporal) à neurofisiologia: recompensas inesperadas causam pico dopaminérgico (erro positivo); após o condicionamento, o pico migra para a pista preditiva e a recompensa esperada não gera disparo extra; se a recompensa esperada é omitida, ocorre depressão fásica abaixo da linha de base (erro negativo)."
    },
    {
      id: "ppb-teoria-aprendizagem-e26",
      difficulty: "dificil",
      question: "Qual distinção teórica importante levou Nicholas Mackintosh (1975) e Pearce & Hall (1980) a proporem teorias atencionais da aprendizagem associativa para suprir lacunas do modelo de Rescorla-Wagner?",
      options: [
        "O modelo de Rescorla-Wagner negava a existência do bloqueio de Kamin e defendia exclusivamente a contiguidade temporal simples.",
        "Mackintosh e Pearce-Hall concluíram que erros de predição nunca influenciam a aprendizagem em mamíferos adultos.",
        "O modelo de Rescorla-Wagner mantinha fixa a associabilidade (α) do EC, não explicando bem a inibição latente nem ajustes atencionais ao estímulo.",
        "Ambos os modelos atencionais reduziram toda a aprendizagem associativa a reflexos periféricos da medula espinal."
      ],
      correctIndex: 2,
      explanation: "Embora poderoso para explicar bloqueio e ensombrecimento, o modelo de Rescorla-Wagner mantém constante o parâmetro α (associabilidade) do estímulo condicionado, dificultando explicar a inibição latente. Mackintosh (1975) propôs que a atenção/associabilidade aumenta para bons preditores, enquanto Pearce e Hall (1980) propuseram que ela aumenta para estímulos incertos ou surpreendentes — ambos integrados em modelos híbridos modernos."
    },
    {
      id: "ppb-teoria-aprendizagem-e27",
      difficulty: "dificil",
      question: "Na pesquisa sobre o efeito de espaçamento na aprendizagem (Cepeda et al., 2006, Psychological Bulletin), qual relação ótima foi descoberta entre o intervalo entre sessões de estudo (lag) e o intervalo até a prova final (retention interval)?",
      options: [
        "Um intervalo fixo de exatamente 24 horas entre sessões é sempre ótimo, seja a prova em dois dias ou em um ano.",
        "Quanto menor o intervalo entre duas sessões, melhor a retenção para provas marcadas para seis meses depois.",
        "O intervalo entre sessões não interfere no desempenho final, importando apenas o número total de releituras.",
        "O intervalo ótimo entre sessões cresce proporcionalmente ao intervalo de retenção desejado (tipicamente ~10% a 20% dele)."
      ],
      correctIndex: 3,
      explanation: "A revisão e os experimentos em larga escala de Nicholas Cepeda, Harold Pashler e colaboradores (2006, 2008) mostraram que não existe um único espaçamento universal: para reter por 1 semana, espaçar por ~1–2 dias é ideal; para reter por 1 ano, espaçamentos de semanas superam revisões diárias — coerente com a teoria da recuperação em fase de esquecimento parcial."
    },
    {
      id: "ppb-teoria-aprendizagem-e28",
      difficulty: "dificil",
      question: "Na neurociência espacial que deu base fisiológica aos 'mapas cognitivos' de Edward Tolman (Prêmio Nobel de 2014 a John O'Keefe, May-Britt Moser e Edvard Moser), quais duas classes neuronais do sistema hipocampal-entorrinal codificam a posição e a métrica espacial do organismo?",
      options: [
        "Neurônios-espelho pré-motores e células bipolares da retina responsáveis pela visão de contraste.",
        "Células de lugar (place cells) no hipocampo e células de grade (grid cells) no córtex entorrinal medial.",
        "Células ciliadas internas da cóclea e fusos neuromusculares proprioceptivos dos membros inferiores.",
        "Neurônios orexinérgicos hipotalâmicos e células ganglionares intrinsecamente fotossensíveis."
      ],
      correctIndex: 1,
      explanation: "Décadas após Tolman propor mapas cognitivos comportamentais (1948), John O'Keefe (1971) descobriu as células de lugar no hipocampo (que disparam em posições específicas do ambiente) e o casal Moser (2005) descobriu as células de grade hexagonais no córtex entorrinal medial, formando um sistema interno de coordenadas métricas e navegação espacial."
    },
    {
      id: "ppb-teoria-aprendizagem-e29",
      difficulty: "dificil",
      question: "No modelo de aprendizagem por reforço e tomada de decisão (Daw, Niv & Dayan, 2005), qual distinção separa o controle comportamental 'baseado em modelo' (model-based / dirigido a metas) do controle 'livre de modelo' (model-free / habitual)?",
      options: [
        "O baseado em modelo usa representações internas das consequências e adapta-se logo à desvalorização do reforço; o habitual repete valores passados e resiste à desvalorização.",
        "O livre de modelo exige planejamento prospectivo custoso no córtex pré-frontal; o baseado em modelo é puramente reflexo e rígido.",
        "O controle habitual depende exclusivamente do hipocampo; o controle dirigido a metas ocorre somente na medula espinal.",
        "Ambos respondem exatamente da mesma forma após um alimento reforçador ser pareado com mal-estar (desvalorização)."
      ],
      correctIndex: 0,
      explanation: "Articulando a tradição de Tolman (mapas/metas) e a tradição de Thorndike/Hull (hábitos S-R), Anthony Dickinson e a neurociência computacional (Daw et al., 2005) mostraram dois sistemas concorrentes: ações dirigidas a metas (model-based, flexíveis diante da desvalorização da recompensa, circuitos pré-frontais/estriado dorsomedial) e hábitos (model-free, rápidos, rígidos e insensíveis à desvalorização imediata, estriado dorsolateral)."
    },
    {
      id: "ppb-teoria-aprendizagem-e30",
      difficulty: "dificil",
      question: "Na psicologia da aprendizagem e educação, o que diferencia o 'efeito de testagem direto' do 'efeito de testagem indireto' segundo Henry Roediger e colaboradores (2011)?",
      options: [
        "O efeito direto ocorre apenas em provas orais presenciais; o efeito indireto ocorre somente em questionários online.",
        "O efeito indireto prejudica a retenção por gerar ansiedade; o efeito direto ocorre apenas sem nenhum feedback.",
        "O efeito direto fortalece o traço pelo próprio ato de recuperar; o indireto atua via metacognição, identificando lacunas e guiando o reestudo.",
        "Ambos referem-se apenas à melhora de nota obtida quando o professor repete literalmente as mesmas questões do simulado."
      ],
      correctIndex: 2,
      explanation: "Roediger, Putnam e Smith (2011) distinguiram dois caminhos pelos quais testar-se melhora a aprendizagem: o efeito direto (recuperar ativamente modifica e consolida o próprio traço mnêmico e melhora a organização) e o efeito indireto (testes quebram a ilusão de competência, calibram o julgamento metacognitivo e potencializam o reestudo subsequente)."
    },
    {
      id: "ppb-teoria-aprendizagem-e31",
      difficulty: "dificil",
      question: "No fenômeno do 'efeito de interferência contextual' na aprendizagem motora (Shea & Morgan, 1979; Battig), praticar três movimentos em ordem aleatória (alta interferência contextual) em comparação à ordem em bloco (baixa interferência contextual) produz qual padrão clássico?",
      options: [
        "Desempenho muito superior durante a fase de treino e retenção idêntica no teste final uma semana depois.",
        "Desempenho superior tanto no treino imediato quanto no teste de retenção e transferência tardios.",
        "Pior desempenho no treino e também pior retenção na semana seguinte por sobrecarga da memória motora.",
        "Desempenho inicial mais lento durante o treino, mas retenção e transferência superiores no teste tardio."
      ],
      correctIndex: 3,
      explanation: "O efeito de interferência contextual (William Battig; John Shea & Robyn Morgan, 1979) é um exemplo clássico das 'dificuldades desejáveis' de Robert Bjork: a prática aleatória/intercalada obriga a reconstruir repetidamente o plano motor na memória de trabalho (gerando mais erros no treino), mas produz traços mais elaborados, melhor retenção tardia e maior transferência."
    },
    {
      id: "ppb-teoria-aprendizagem-e32",
      difficulty: "dificil",
      question: "Nos estudos neurobiológicos sobre a 'imunização comportamental' contra o desamparo aprendido (Steven Maier & Martin Seligman, 2016), o que ocorre quando um organismo tem uma experiência prévia de controle sobre choques escapáveis antes de enfrentar um estressor incontrolável dias depois?",
      options: [
        "O organismo desenvolve sensibilização ainda mais intensa e entra em passividade mais rapidamente do que sem experiência prévia.",
        "O circuito do córtex pré-frontal ventromedial é plasticamente sensibilizado e inibe o núcleo dorsal da rafe, bloqueando o desamparo mesmo diante do estressor incontrolável.",
        "A experiência prévia de controle só protege o animal se o novo estressor incontrolável ocorrer na mesma caixa física.",
        "O efeito protetor desaparece integralmente em menos de duas horas, exigindo reforço contínuo para se manter."
      ],
      correctIndex: 1,
      explanation: "Maier e Seligman (2016) mostraram que vivenciar controle prévio gera 'imunização comportamental' duradoura e generalizável para outros contextos: o córtex pré-frontal ventromedial (CPFvm) passa a ativar-se mesmo diante de novos estressores objetivamente incontroláveis, enviando sinais inibitórios ao núcleo dorsal da rafe e prevenindo a cascata de passividade e ansiedade."
    }
  ]);

  // =========================================================================
  // 5. PENSAMENTO, LINGUAGEM & INTELIGÊNCIA (26 novas perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("ppb-teoria-pensamento-linguagem", [
    {
      id: "ppb-teoria-pensamento-linguagem-e01",
      difficulty: "facil",
      question: "Na psicologia da categorização, qual é a diferença fundamental entre a 'teoria do protótipo' (Eleanor Rosch) e a 'teoria dos exemplares' (Douglas Medin & Marguerite Schaffer)?",
      options: [
        "A teoria do protótipo postula uma representação média abstrata da categoria; a dos exemplares compara o item novo a casos específicos já memorizados.",
        "A teoria do protótipo aplica-se apenas a formas geométricas puras; a dos exemplares aplica-se apenas a fonemas verbais.",
        "A teoria dos exemplares exige definições rígidas de condições necessárias e suficientes; a do protótipo rejeita tipicidade.",
        "Ambas negam que a semelhança perceptiva ou funcional influencie a rapidez com que classificamos objetos cotidianos."
      ],
      correctIndex: 0,
      explanation: "Na categorização natural, modelos de protótipo propõem que abstraímos uma tendência central ('ave média') e medimos a distância até ela, enquanto modelos de exemplares propõem que comparamos o estímulo atual com múltiplos exemplos concretos armazenados na memória (todos os cães ou aves já vistos). Evidências sugerem que humanos usam ambos conforme o domínio."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e02",
      difficulty: "facil",
      question: "Na resolução de problemas estudada por Allen Newell e Herbert Simon (1972), em que consiste a heurística clássica denominada 'análise meios-fins' (means-ends analysis)?",
      options: [
        "Testar aleatoriamente todas as combinações possíveis de movimentos até encontrar a saída por tentativa e erro.",
        "Aguardar passivamente que uma solução súbita surja durante o sono sem planejar etapas intermediárias.",
        "Comparar o estado atual ao estado-meta e criar submetas sucessivas para reduzir progressivamente a diferença entre eles.",
        "Substituir o objetivo principal por uma estimativa baseada exclusivamente na facilidade de recordar casos parecidos."
      ],
      correctIndex: 2,
      explanation: "Formulada por Newell e Simon em seu programa pioneiro General Problem Solver (GPS), a análise meios-fins decompõe problemas complexos (como a Torre de Hanói ou planejar uma viagem) identificando a discrepância entre estado atual e meta final e selecionando operadores e submetas que encurtam passo a passo essa distância."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e03",
      difficulty: "facil",
      question: "Ao ouvir que um desconhecido é reservado, metódico, gosta de livros raros e usa óculos, uma pessoa aposta imediatamente que ele é bibliotecário e não vendedor, ignorando que existem muito mais vendedores do que bibliotecários na população. Esse atalho mental é a:",
      options: [
        "Heurística da ancoragem, influenciada por um valor numérico arbitrário mencionado antes do julgamento.",
        "Heurística da representatividade, julgando probabilidade pela semelhança com um estereótipo e ignorando a taxa-base.",
        "Heurística da disponibilidade, guiada apenas pela lembrança recente de um filme sobre bibliotecas públicas.",
        "Análise meios-fins, decompondo a biografia do indivíduo em submetas probabilísticas rigorosas."
      ],
      correctIndex: 1,
      explanation: "Tversky e Kahneman (1974) mostraram que a heurística da representatividade avalia a probabilidade de um objeto pertencer a uma classe pelo grau em que se parece com o estereótipo dela — frequentemente provocando a 'negligência da taxa-base' (desconsiderar a prevalência populacional muito maior de vendedores)."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e04",
      difficulty: "facil",
      question: "Na arquitetura da linguagem humana, qual componente regula especificamente a ordem e a combinação estrutural de palavras em sintagmas e orações gramaticalmente válidas?",
      options: [
        "Fonologia, encarregada exclusivamente dos sons mínimos distintivos produzidos pelo trato vocal.",
        "Morfologia lexical, restrita à formação de radicais e prefixos dentro de palavras isoladas.",
        "Pragmática discursiva, responsável unicamente pela leitura de ironias e turnos de conversação.",
        "Sintaxe, conjunto de regras combinatórias que define relações estruturais e hierárquicas nas frases."
      ],
      correctIndex: 3,
      explanation: "A sintaxe governa a estrutura gramatical das sentenças ('O cão mordeu o carteiro' difere radicalmente de 'O carteiro mordeu o cão', embora contenha exatamente as mesmas palavras e morfemas). Na linguística gerativa de Chomsky, a sintaxe sustenta a produtividade infinita da linguagem humana."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e05",
      difficulty: "facil",
      question: "No modelo de processamento dual de Daniel Kahneman ('Rápido e Devagar', 2011), por que o Sistema 2 é descrito como um 'controlador preguiçoso'?",
      options: [
        "Porque mobilizar esforço analítico é custoso, levando o Sistema 2 a endossar frequentemente intuições rápidas do Sistema 1.",
        "Porque o Sistema 2 só entra em operação durante o sono REM e permanece inativo na vigília diurna.",
        "Porque o Sistema 2 não possui acesso à memória de trabalho nem a regras formais de aritmética.",
        "Porque o Sistema 1 é sempre logicamente superior ao Sistema 2, tornando desnecessária qualquer verificação."
      ],
      correctIndex: 0,
      explanation: "Kahneman destaca a 'lei do menor esforço' cognitivo: como o Sistema 2 demanda atenção focada e capacidade limitada da memória de trabalho, ele monitora o Sistema 1 em modo econômico e tende a ratificar respostas intuitivas plausíveis — como no famoso problema do taco e da bola ($1,10 total, taco custa $1,00 a mais que a bola; a intuição responde 10 centavos em vez de 5)."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e06",
      difficulty: "facil",
      question: "Em contraposição ao fator geral único (g) de Charles Spearman, Louis Thurstone (1938) utilizou análise fatorial com rotação oblíqua para propor que a inteligência organiza-se em sete 'habilidades mentais primárias', entre as quais se incluem:",
      options: [
        "Inteligência musical, corporal-cinestésica, naturalista, existencial e interpessoal.",
        "Compreensão verbal, fluência verbal, habilidade numérica, visualização espacial, memória, raciocínio e velocidade perceptiva.",
        "Inteligência analítica acadêmica, inteligência criativa experiencial e inteligência prática contextual.",
        "Ativação autonômica, reavaliação cognitiva, controle inibitório motor e memória icônica."
      ],
      correctIndex: 1,
      explanation: "Louis Thurstone (1938) propôs sete habilidades mentais primárias relativamente distintas para questionar a hegemonia absoluta do fator g de Spearman. Curiosamente, análises fatoriais de segunda ordem sobre os próprios dados de Thurstone revelaram correlações positivas entre os sete fatores, reintroduzindo um fator geral no topo — síntese que posteriormente culminou no modelo hierárquico CHC."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e07",
      difficulty: "facil",
      question: "Quando uma criança de três anos em aquisição do português diz espontaneamente 'eu sabi' ou 'ele fazeu', mesmo nunca tendo ouvido os adultos falarem assim, qual fenômeno psicolinguístico ela manifesta?",
      options: [
        "Afasia de desenvolvimento, indicando atraso severo na maturação do hemisfério esquerdo.",
        "Ecolalia mecânica, repetição literal sem compreensão das frases ouvidas no ambiente familiar.",
        "Relatividade linguística forte, refletindo limitação cultural imposta pelo vocabulário escolar.",
        "Superregularização morfológica, aplicando produtivamente regras gramaticais regulares a verbos irregulares."
      ],
      correctIndex: 3,
      explanation: "A superregularização (estudada por Roger Brown, Steven Pinker e citada por Chomsky) mostra que crianças não se limitam a imitar formas ouvidas: elas extraem regras morfológicas produtivas (como o sufixo regular do pretérito) e as aplicam até a verbos irregulares já usados corretamente antes (curva em U da aquisição)."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e08",
      difficulty: "facil",
      question: "Um engenheiro empaca por duas horas em um problema de projeto, decide dar uma caminhada e descansar do problema, e ao retomar no dia seguinte percebe uma solução elegante. Na psicologia da resolução de problemas, esse benefício da pausa chama-se:",
      options: [
        "Efeito de disposição mental (Einstellung), reforçando a fórmula rígida usada antes da pausa.",
        "Fixidez funcional ampliada, prendendo o engenheiro aos usos convencionais das peças.",
        "Efeito de incubação, facilitando o enfraquecimento de pistas enganosas e a reestruturação do problema.",
        "Heurística da ancoragem temporal, vinculando a solução ao horário exato da caminhada."
      ],
      correctIndex: 2,
      explanation: "Metanálises (Sio & Ormerod, 2009) confirmam um efeito real de incubação especialmente em problemas criativos e de insight: afastar-se temporariamente (sobretudo em atividades de baixa demanda cognitiva que permitem divagação leve) favorece o esquecimento de pressupostos bloqueadores ('esquecimento da fixação', Smith & Blankenship) e a ativação de novas associações."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e09",
      difficulty: "facil",
      question: "Na psicologia da inteligência, o modelo científico de Inteligência Emocional formulado por Peter Salovey e John Mayer (1990; Mayer, Salovey & Caruso, 2004) define esse construto como um conjunto de quatro ramos de habilidades:",
      options: [
        "Perceber emoções, usar emoções para facilitar o pensamento, compreender emoções e gerir/regular emoções.",
        "Ter traços estáveis de extroversão, otimismo inabalável, simpatia comercial e ausência total de raiva.",
        "Substituir completamente o fator g e o raciocínio lógico por intuições rápidas do Sistema 1.",
        "Medir exclusivamente expressões faciais básicas de Ekman sem relação com regulação ou tomada de decisão."
      ],
      correctIndex: 0,
      explanation: "Diferente de modelos populares 'mistos' (que misturam personalidade, motivação e autoestima), o modelo de habilidade de Mayer e Salovey define inteligência emocional com rigor psicométrico em quatro ramos hierárquicos — percepção, facilitação, compreensão e manejo emocional — avaliados por testes de desempenho máximo como o MSCEIT."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e10",
      difficulty: "medio",
      question: "Na clássica Tarefa de Seleção de Cartas de Peter Wason (1966), apresentam-se quatro cartas mostrando 'E', 'K', '4' e '7' sob a regra condicional 'Se há uma vogal de um lado, há um número par do outro'. Quais duas cartas devem ser viradas para testar rigorosamente a regra, e qual erro a maioria comete?",
      options: [
        "Deve-se virar 'K' e '4'; a maioria acerta virando 'E' e '7' por aplicar intuitivamente o modus tollens.",
        "Deve-se virar 'E' e '7' (buscar falsificação); a maioria vira 'E' e '4' (viés de emparelhamento/confirmação).",
        "Deve-se virar apenas 'E' e 'K'; números jamais conseguem violar uma regra condicional de 'se P, então Q'.",
        "Deve-se virar somente '4' e '7'; a maioria falha apenas quando a regra envolve contratos sociais cotidianos."
      ],
      correctIndex: 1,
      explanation: "Na lógica formal (P -> Q), a regra só é falsificada por um caso (P e não-Q): logo, é obrigatório testar 'E' (se atrás houver ímpar, viola) e '7' (se atrás houver vogal, viola). Menos de 10% dos adultos acertam na versão abstrata (virando 'E' e '4' por viés confirmatório/emparelhamento), mas o acerto salta para >70% quando a mesma lógica é posta em regras sociais de permissão (Griggs & Cox, 1982; Cosmides)."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e11",
      difficulty: "medio",
      question: "Na teoria gerativa de Noam Chomsky (1957, 1965), qual é a diferença entre 'estrutura profunda' e 'estrutura superficial' de uma sentença?",
      options: [
        "A estrutura profunda corresponde à pronúncia acústica dos fonemas; a superficial corresponde ao alfabeto escrito.",
        "A estrutura superficial contém o significado subjacente da frase; a profunda equivale apenas à pontuação gráfica.",
        "Ambas são sempre idênticas um-para-um, tornando impossível existir ambiguidade sintática ou paráfrases.",
        "A estrutura profunda representa o significado e as relações gramaticais subjacentes; a superficial é a forma concreta falada ou escrita."
      ],
      correctIndex: 3,
      explanation: "Chomsky mostrou que duas estruturas superficiais distintas ('O médico examinou o paciente' e 'O paciente foi examinado pelo médico') podem compartilhar a mesma estrutura profunda, enquanto uma única estrutura superficial ambígua ('Vi o homem com o binóculo') pode derivar de duas estruturas profundas distintas."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e12",
      difficulty: "medio",
      question: "No modelo de Propagação da Ativação (Spreading Activation) de Allan Collins e Elizabeth Loftus (1975) sobre organização do pensamento e da rede semântica, por que respondemos 'sim' mais depressa para 'Canário é uma ave' do que para 'Pinguim é uma ave'?",
      options: [
        "Porque a palavra 'pinguim' possui mais sílabas e sobrecarrega o registro icônico visual inicial.",
        "Porque pinguins pertencem a uma rede exclusivamente procedural sem ligação com o nó 'ave'.",
        "Porque nós altamente típicos possuem conexões semânticas mais curtas e fortes com a categoria, propagando ativação mais rápido.",
        "Porque todas as categorias humanas seguem hierarquia rígida em árvore sem diferenças de distância associativa."
      ],
      correctIndex: 2,
      explanation: "Collins e Loftus (1975) aprimoraram o modelo hierárquico rígido de Collins e Quillian (1969) propondo uma rede semântica flexível em que o comprimento/força dos elos varia conforme tipicidade e frequência de uso. Quando um conceito é ativado, a ativação espalha-se pelos elos vizinhos, explicando tanto o efeito de tipicidade quanto o priming semântico."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e13",
      difficulty: "medio",
      question: "Na psicologia da decisão, Paul Slovic e colaboradores (2002, 2007) propuseram a 'heurística do afeto' (affect heuristic). Como esse atalho influencia julgamentos sobre riscos e benefícios de tecnologias (ex.: energia nuclear ou vacinas)?",
      options: [
        "O sentimento rápido ('bom' ou 'ruim') guia o julgamento, fazendo com que algo sentido como benéfico pareça automaticamente de baixo risco.",
        "As pessoas separam rigorosamente o afeto das estimativas numéricas, julgando riscos e benefícios como positivamente correlacionados.",
        "A heurística do afeto atua somente no Sistema 2 deliberado após extensa consulta a dados epidemiológicos.",
        "Quanto maior o benefício percebido de uma tecnologia, maior o risco que as pessoas intuitivamente lhe atribuem."
      ],
      correctIndex: 0,
      explanation: "Embora no mundo real risco e benefício frequentemente sejam positivamente correlacionados (atividades de alto retorno costumam envolver maior risco), Slovic e Finucane mostraram que na mente humana eles correlacionam-se negativamente via heurística do afeto: se gostamos de algo, nossa intuição eleva seus benefícios e minimiza seus riscos (e vice-versa)."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e14",
      difficulty: "medio",
      question: "Na resolução de problemas por analogia (Mary Gick & Keith Holyoak, 1980, 1983 — problema da radiação de Duncker e história do general atacando uma fortaleza), qual achado surpreendente revelou o principal gargalo do raciocínio analógico?",
      options: [
        "Quase 100% dos participantes transferem espontaneamente a solução do general para o tumor sem precisar de nenhuma dica.",
        "Poucos transferem espontaneamente a analogia quando o contexto superficial difere, mas a maioria acerta ao receber uma dica ou comparar duas histórias.",
        "Os participantes jamais conseguem compreender a correspondência estrutural entre o exército e os raios mesmo após explicação.",
        "O raciocínio analógico funciona apenas em crianças pequenas e desaparece completamente em estudantes universitários."
      ],
      correctIndex: 1,
      explanation: "Gick e Holyoak (1980) mostraram que apenas ~10% resolviam o problema da radiação de Duncker sozinhos, e ~30% o faziam após ler a analogia do general sem aviso; porém, ao sugerir usar a história (ou ao comparar dois análogos para abstrair o esquema de 'convergência de forças fracas'), o acerto ultrapassou 75%. Isso revela o peso das características superficiais no acesso à memória analógica."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e15",
      difficulty: "medio",
      question: "Na hipótese do período crítico (ou sensível) para aquisição da linguagem formulada por Eric Lenneberg (1967) e investigada em estudos de casos extremos (como Genie) e de aquisição tardia de línguas de sinais por adultos surdos (Elissa Newport), qual domínio linguístico mostra maior vulnerabilidade à aquisição tardia?",
      options: [
        "O vocabulário semântico básico, que se torna totalmente impossível de aprender após os 12 anos de idade.",
        "A comunicação gestual pragmática cotidiana, que desaparece irreversivelmente na adolescência.",
        "A sintaxe complexa e a fonologia nativa, enquanto o aprendizado de vocabulário segue relativamente preservado ao longo da vida.",
        "Nenhum aspecto da linguagem sofre efeito de idade, pois adultos atingem fluência sintática e fonológica idêntica à de bebês."
      ],
      correctIndex: 2,
      explanation: "Estudos sobre privação linguística severa (Curtiss sobre Genie), surdos expostos tardiamente à língua de sinais (Newport, 1990) e imigrantes aprendizes de segunda língua (Johnson & Newport, 1989) mostram um período sensível graduado: vocabulário e semântica continuam sendo aprendidos na vida adulta, enquanto o domínio pleno de sintaxe fina e fonologia nativa declina após a infância/puberdade."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e16",
      difficulty: "medio",
      question: "Segundo a Teoria Triárquica (posteriormente Inteligência Bem-Sucedida) de Robert Sternberg, um gestor que aprende regras implícitas não ensinadas em manuais para navegar a cultura política de uma organização — chamado por Sternberg de 'conhecimento tácito' — destaca-se principalmente em qual dimensão?",
      options: [
        "Inteligência analítica componencial, medida exclusivamente por silogismos abstratos em provas cronometradas.",
        "Inteligência cristalizada escolar, restrita ao domínio formal de gramática e cálculos algébricos.",
        "Inteligência criativa experiencial, dedicada apenas à invenção artística sem fins de adaptação cotidiana.",
        "Inteligência prática contextual, voltada a adaptar-se, moldar ou selecionar ambientes reais eficazmente."
      ],
      correctIndex: 3,
      explanation: "Para Sternberg (1985, 2003), a inteligência prática manifesta-se na aquisição e uso de conhecimento tácito (procedural, contextual e raramente explicitado em sala de aula) para alcançar metas no mundo real — adaptando-se ao ambiente, moldando-o ou escolhendo um novo ambiente quando necessário."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e17",
      difficulty: "medio",
      question: "No estudo da arquitetura cognitiva da linguagem, por que o bilinguismo precoce ou fluente tem sido intensamente investigado em relação ao controle executivo (Ellen Bialystok; debate replicacional recente)?",
      options: [
        "Porque ambas as línguas permanecem coativadas no cérebro bilíngue, exigindo seleção lexical e controle inibitório contínuo, embora o tamanho da vantagem executiva geral seja debatido.",
        "Porque aprender duas línguas na infância provoca atraso intelectual permanente e redução do fator g na vida adulta.",
        "Porque o cérebro bilíngue armazena cada língua em um hemisfério separado sem qualquer interação entre elas.",
        "Porque bilíngues apresentam vocabulário idêntico em cada língua isolada ao de monolíngues desde os dois anos, sem troca de código."
      ],
      correctIndex: 0,
      explanation: "A psicolinguística comprovou que as duas línguas de um bilíngue ficam simultaneamente ativas, exigindo mecanismos de seleção e alternância linguística. Embora Ellen Bialystok tenha proposto vantagens executivas amplas e metanálises mais recentes (Paap; Lehtonen et al., 2018) apontem efeitos nulos ou bem menores após controle de viés de publicação, está consensualmente refutado o antigo mito de que o bilinguismo prejudica o desenvolvimento cognitivo."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e18",
      difficulty: "medio",
      question: "Nas pesquisas sobre a relação entre hereditariedade e ambiente na inteligência (ex.: estudos de gêmeos e adoção; Turkheimer et al., 2003), o que significa afirmar que a herdabilidade (h²) do QI em uma população adulta é de ~0,50 a 0,70?",
      options: [
        "Significa que 50% a 70% da inteligência de um indivíduo específico é geneticamente fixa e imutável por educação.",
        "Significa que 50% a 70% da variância observada entre indivíduos naquela população específica associa-se a diferenças genéticas, podendo variar conforme o ambiente socioeconômico.",
        "Significa que fatores ambientais como nutrição, escolaridade e estimulação precoce não podem elevar escores médios de QI.",
        "Significa que diferenças médias entre grupos culturais distintos são automaticamente explicadas por genética."
      ],
      correctIndex: 1,
      explanation: "Herdabilidade (h²) é uma estatística populacional de variância — não determina o percentual genético de uma pessoa isolada nem implica imutabilidade (como prova o Efeito Flynn). Além disso, Turkheimer et al. (2003) mostraram interação gene-ambiente: em contextos de pobreza severa, fatores ambientais explicam grande parte da variância, enquanto em ambientes uniformemente favorecidos a herdabilidade estimada sobe."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e19",
      difficulty: "dificil",
      question: "No modelo de Linguagem e Pensamento de Lev Vygotsky em contraste com Jean Piaget, qual papel distinto Vygotsky atribui à 'fala privada' (fala egocêntrica) das crianças pré-escolares?",
      options: [
        "Vygotsky a considerou sintoma transitório de egocentrismo imaturo que desaparece sem deixar função cognitiva.",
        "Piaget defendeu que a fala privada nasce da interação social e se internaliza como ferramenta de autorregulação.",
        "Ambos defenderam que o pensamento adulto é 100% idêntico à fala externa articulada nas cordas vocais.",
        "Para Vygotsky, a fala privada não desaparece: funciona como reguladora da ação e internaliza-se como fala interna (pensamento verbal)."
      ],
      correctIndex: 3,
      explanation: "Enquanto Piaget via a fala egocêntrica infantil como reflexo passageiro da incapacidade de adotar a perspectiva alheia que simplesmente se extingue, Vygotsky (1934, 'Pensamento e Linguagem') demonstrou experimentalmente que ela aumenta sob maior dificuldade da tarefa, servindo ao planejamento e autorregulação antes de se abreviar e internalizar como fala interna — achado amplamente corroborado por pesquisas modernas (Berk; Winsler)."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e20",
      difficulty: "dificil",
      question: "No estudo de raciocínio probabilístico de Gerd Gigerenzer e Ulrich Hoffrage (1995), como a reformulação de problemas bayesianos (como inferir a chance real de doença após um teste positivo com baixa prevalência) de probabilidades percentuais para 'frequências naturais' (ex.: '10 em cada 1.000 pessoas') altera o desempenho humano?",
      options: [
        "Eleva dramaticamente a taxa de acertos bayesianos (mesmo em médicos), pois frequências naturais preservam a informação de taxa-base no formato computacionalmente mais transparente.",
        "Aumenta ainda mais a negligência da taxa-base porque números inteiros ativam automaticamente a heurística da ancoragem.",
        "Não produz nenhuma melhora em médicos nem leigos, confirmando que humanos são incapazes de raciocínio bayesiano.",
        "Funciona apenas quando a prevalência da doença é exatamente 50%, falhando em doenças raras."
      ],
      correctIndex: 0,
      explanation: "Gigerenzer e Hoffrage (1995) mostraram no programa da 'racionalidade ecológica' que grande parte da dificuldade com o Teorema de Bayes decorre do formato opaco de probabilidades condicionais normalizadas. Quando os mesmos dados são apresentados como frequências naturais ('de 1.000 mulheres, 10 têm a doença e 9 testam positivo; das 990 saudáveis, 89 dão falso positivo -> 9 em 98'), o raciocínio bayesiano correto salta drasticamente."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e21",
      difficulty: "dificil",
      question: "Na psicologia do julgamento, qual é o debate conceitual central entre o programa 'Heurísticas e Vieses' (Kahneman & Tversky) e o programa 'Heurísticas Rápidas e Frugais' (Gerd Gigerenzer)?",
      options: [
        "Kahneman defende que heurísticas sempre levam à perfeição racional; Gigerenzer afirma que heurísticas são sempre irracionais.",
        "Gigerenzer rejeita a existência de limites de tempo e informação na mente humana; Kahneman ignora a teoria da probabilidade.",
        "Kahneman enfatiza desvios sistemáticos face a normas lógicas/estatísticas; Gigerenzer destaca quando heurísticas simples superam modelos complexos sob incerteza real (racionalidade ecológica).",
        "O debate restringe-se à aquisição fonológica na infância, sem relação com tomada de decisão sob incerteza."
      ],
      correctIndex: 2,
      explanation: "Enquanto Tversky e Kahneman mapearam erros sistemáticos gerados por heurísticas frente a axiomas normativos de probabilidade e utilidade, Gigerenzer demonstrou efeitos 'menos é mais' (como a heurística do reconhecimento e 'pegue o melhor'): em ambientes reais incertos e ruidosos, heurísticas frugais evitam sobreajuste (overfitting) e podem igualar ou superar regressões complexas."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e22",
      difficulty: "dificil",
      question: "No modelo de processamento de sentenças ('efeito via-jardim' / garden-path sentences, como 'O cavalo que correu pelo celeiro caiu'), como os modelos seriais sintáticos (Lyn Frazier — princípio da ligação mínima) diferem dos modelos baseados em restrições interativas (MacDonald, Pearlmutter & Seidenberg)?",
      options: [
        "Modelos seriais afirmam que o contexto semântico bloqueia a sintaxe desde o início; modelos interativos negam qualquer papel da semântica.",
        "Modelos seriais propõem análise sintática inicial modular guiada por simplicidade estrutural (com reanálise posterior se falhar); modelos baseados em restrições integram pistas sintáticas, lexicais e contextuais em paralelo desde o início.",
        "Ambos os modelos afirmam que humanos não conseguem reinterpretar sentenças ambíguas após ler a última palavra.",
        "O efeito via-jardim prova que a compreensão de frases ocorre apenas após toda a oração ser arquivada na memória episódica."
      ],
      correctIndex: 1,
      explanation: "Frases garden-path induzem inicialmente uma análise sintática que se revela inviável no final, obrigando reanálise. O modelo serial (Frazier, 1979) defende que um analisador sintático autônomo escolhe primeiro a árvore mais simples (minimal attachment / late closure); já modelos interativos baseados em restrições (constraint-based) propõem competição paralela imediata entre frequência lexical, plausibilidade semântica e contexto."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e23",
      difficulty: "dificil",
      question: "Nos estudos clássicos de Jonathan Winawer et al. (2007, PNAS) sobre a versão moderada da hipótese Sapir-Whorf comparando falantes de russo (que obrigatoriamente distinguem 'goluboy' para azul-claro e 'siniy' para azul-escuro) e de inglês ('blue'), qual resultado preciso demonstrou o papel da linguagem na percepção?",
      options: [
        "Falantes de inglês mostraram-se fisicamente incapazes de distinguir azul-claro de azul-escuro mesmo sem interferência verbal.",
        "Falantes de russo continuaram mais rápidos na fronteira entre azul-claro e azul-escuro mesmo sob forte interferência verbal simultânea.",
        "Não houve qualquer diferença entre falantes de russo e inglês em nenhuma condição experimental.",
        "Falantes de russo discriminaram mais depressa pares que cruzavam a fronteira lexical ('goluboy'/'siniy'), mas a vantagem desapareceu sob interferência verbal."
      ],
      correctIndex: 3,
      explanation: "Winawer et al. (2007) ofereceram evidência elegante para a versão moderada (e não determinista) da relatividade linguística: falantes de russo tiveram vantagem perceptual exatamente na fronteira entre suas duas categorias obrigatórias de azul — e o desaparecimento dessa vantagem sob interferência verbal (mas não espacial) provou que o sistema linguístico atua online modulando a discriminação perceptual."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e24",
      difficulty: "dificil",
      question: "No modelo psicométrico contemporâneo da inteligência, qual relação empírica robusta liga a capacidade da memória de trabalho (WMC) e a velocidade de processamento ao fator geral (g) e à inteligência fluida (Gf) (Randall Engle; Colom; Ackerman)?",
      options: [
        "A capacidade de memória de trabalho (especialmente o controle executivo da atenção) correlaciona-se fortemente com Gf e g, embora não seja totalmente idêntica a eles.",
        "A memória de trabalho correlaciona-se apenas com inteligência cristalizada (vocabulário), tendo correlação nula com Gf.",
        "A velocidade de processamento explica 100% da variância de g, tornando redundante avaliar raciocínio abstrato.",
        "Não existe correlação significativa entre funções executivas de controle atencional e testes de matrizes progressivas."
      ],
      correctIndex: 0,
      explanation: "Pesquisas de Randall Engle, Andrew Conway e colegas (1999, 2002; Shipstead, Harrison & Engle, 2016) demonstraram fortes correlações (frequentemente r ≈ 0,60–0,85 em variáveis latentes) entre capacidade de memória de trabalho — sobretudo a manutenção ativa de metas e o desengajamento de informações irrelevantes — e inteligência fluida (Gf), como nas Matrizes Progressivas de Raven."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e25",
      difficulty: "dificil",
      question: "Sobre as causas e a dinâmica recente do Efeito Flynn, o que estudos demográficos do século XXI (ex.: Teasdale & Owen; Bratsberg & Rogeberg, 2018; Pietschnig & Voracek) revelaram em países de alta renda?",
      options: [
        "Os ganhos médios de QI continuaram acelerando exponencialmente em todos os países ricos até superar 150 pontos médios.",
        "Descobriu-se que o Efeito Flynn do século XX foi inteiramente explicado por mutações genéticas favoráveis em duas gerações.",
        "Em diversos países nórdicos e desenvolvidos observou-se desaceleração ou leve reversão ('efeito Flynn negativo'), explicada sobretudo por fatores ambientais intra-familiares.",
        "Apenas os escores de inteligência cristalizada subiram no século XX, enquanto os de inteligência fluida caíram desde 1930."
      ],
      correctIndex: 2,
      explanation: "Enquanto o século XX registrou fortes ganhos liderados pela inteligência fluida (Gf), estudos em países desenvolvidos (como a análise de irmãos na Noruega por Bratsberg & Rogeberg, 2018, PNAS) documentaram estagnação ou leve reversão recente — ocorrendo inclusive dentro das mesmas famílias, o que reforça que tanto o avanço quanto a reversão respondem fortemente a mudanças ambientais (educação, hábitos de leitura, nutrição, exposição a telas)."
    },
    {
      id: "ppb-teoria-pensamento-linguagem-e26",
      difficulty: "dificil",
      question: "Na psicologia do raciocínio dedutivo, como a 'Teoria dos Modelos Mentais' de Philip Johnson-Laird (1983, 2006) explica os erros sistemáticos em silogismos e condicionais sem pressupor que humanos operem apenas por tabelas de regras sintáticas formais?",
      options: [
        "Propõe que humanos executam exclusivamente regras de lógica proposicional perfeita na alça fonológica, errando só por desatenção.",
        "Propõe que construímos representações icônicas/semânticas das possibilidades compatíveis com as premissas e erramos ao omitir modelos alternativos por limite da memória de trabalho.",
        "Defende que o raciocínio dedutivo independe da memória de trabalho e é realizado apenas por respostas emocionais rápidas.",
        "Sustenta que silogismos com múltiplos modelos mentais são resolvidos mais depressa e com menos erros do que os de modelo único."
      ],
      correctIndex: 1,
      explanation: "Philip Johnson-Laird demonstrou que o raciocínio dedutivo humano apoia-se na simulação semântica de possibilidades ('modelos mentais'): tendemos a representar inicialmente apenas o que é verdadeiro (princípio da verdade) e quanto maior o número de modelos mentais exigidos para testar uma conclusão (excedendo a memória de trabalho), mais lento e sujeito a erros fica o raciocínio."
    }
  ]);

  // =========================================================================
  // 6. MOTIVAÇÃO & EMOÇÃO (26 novas perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("ppb-teoria-motivacao-emocao", [
    {
      id: "ppb-teoria-motivacao-emocao-e01",
      difficulty: "facil",
      question: "Na psicologia da motivação, qual distinção básica separa as 'teorias do impulso' (drive — puxar/empurrar de dentro) das 'teorias do incentivo' (Bolles; Bindra)?",
      options: [
        "Teorias do impulso focam recompensas financeiras externas; teorias do incentivo focam apenas sede e sono.",
        "Teorias do incentivo descartam qualquer aprendizagem prévia; teorias do impulso explicam apenas curiosidade.",
        "Teorias do impulso enfatizam estados internos de déficit que 'empurram' a ação; teorias do incentivo destacam estímulos externos atraentes que 'puxam' o comportamento.",
        "Ambas as teorias afirmam que nenhum organismo age na ausência de dor física imediata ou privação severa."
      ],
      correctIndex: 2,
      explanation: "Enquanto a teoria da redução do impulso (Hull, 1943) explica a ação como um 'empurrão' interno para corrigir déficits fisiológicos (fome, sede), as teorias do incentivo explicam por que comemos sobremesa mesmo já satisfeitos: o valor atrativo antecipado do estímulo ambiental 'puxa' a conduta motivada."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e02",
      difficulty: "facil",
      question: "Na Teoria das Necessidades Adquiridas formulada por David McClelland (1961, 1985), quais três motivos sociais aprendidos estruturam grandes diferenças individuais na motivação humana?",
      options: [
        "Necessidade de realização (conquista), necessidade de afiliação (vínculo) e necessidade de poder (influência).",
        "Necessidade homeostática de glicose, necessidade de sono profundo N3 e necessidade de abrigo térmico.",
        "Necessidade de autonomia inata, necessidade de supressão expressiva e necessidade de conformidade rígida.",
        "Necessidade de busca de sensações extremas, necessidade de evitação de dor e necessidade de silêncio."
      ],
      correctIndex: 0,
      explanation: "David McClelland (apoiado na tradição de Henry Murray e inicialmente medido pelo TAT) destacou três motivos sociais centrais: realização (nAch — buscar padrões de excelência e desafios moderados), afiliação (nAff — construir e preservar relações calorosas) e poder (nPow — exercer impacto e influência sobre pessoas ou grupos)."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e03",
      difficulty: "facil",
      question: "Um músico mergulha tão profundamente na execução de uma peça desafiadora — mas compatível com sua habilidade — que perde a noção do tempo e da autoconsciência crítica, sentindo absorção plena. Na psicologia de Mihaly Csikszentmihalyi (1990), esse estado motivacional ótimo é o:",
      options: [
        "Efeito de superjustificação, caracterizado pela substituição do prazer interno por prêmios externos.",
        "Regulação introjetada, movida pela tentativa ansiosa de evitar críticas do público ouvinte.",
        "Transferência de excitação, causada por sobra de adrenalina acumulada antes da apresentação.",
        "Estado de fluxo (flow), resultante do equilíbrio dinâmico entre alto desafio e alta habilidade."
      ],
      correctIndex: 3,
      explanation: "Mihaly Csikszentmihalyi (1990) definiu o fluxo (flow) como uma experiência autotélica de imersão total, metas claras, feedback imediato e senso de controle, alcançada no canal de equilíbrio entre desafio e habilidade: desafio muito acima da habilidade gera ansiedade; desafio muito abaixo gera tédio."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e04",
      difficulty: "facil",
      question: "Na psicologia das emoções (Jessica Tracy & Richard Robins; Michael Lewis), o que diferencia as 'emoções autoconscientes' (como culpa, vergonha e orgulho) das emoções básicas clássicas de Paul Ekman?",
      options: [
        "As emoções autoconscientes aparecem já nas primeiras semanas de vida, antes de qualquer noção de si mesmo.",
        "Elas exigem autorreflexão, senso de identidade (self) e comparação da própria conduta com padrões ou regras sociais.",
        "Elas não envolvem nenhuma ativação fisiológica nem repercussão comportamental nas interações humanas.",
        "Elas possuem exatamente as mesmas expressões faciais universais inatas desde o nascimento que o nojo e a surpresa."
      ],
      correctIndex: 1,
      explanation: "Emoções autoconscientes (vergonha, culpa, constrangimento, orgulho) emergem mais tarde no desenvolvimento (por volta dos 18–36 meses) porque pressupõem consciência de si e internalização de normas sociais. Clinicamente, destaca-se ainda a distinção de Tangney entre culpa (foco na ação específica reparável) e vergonha (avaliação global negativa do próprio eu)."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e05",
      difficulty: "facil",
      question: "Qual diferença funcional distingue emoções, estados de humor (moods) e afeto geral na psicologia afetiva (Paul Ekman; Klaus Scherer; Johnmarshall Reeve)?",
      options: [
        "Estados de humor são sempre breves (segundos) e ligados a um evento exato; emoções duram semanas sem causa clara.",
        "Emoções não alteram o corpo, enquanto humores produzem sempre paralisia motora aguda e gritos reflexos.",
        "Emoções tendem a ser episódios mais breves, intensos e dirigidos a um objeto/evento específico; humores são mais difusos e duradouros.",
        "Não há qualquer diferença temporal nem funcional entre emoção e humor na literatura científica contemporânea."
      ],
      correctIndex: 2,
      explanation: "Na taxonomia afetiva consensual, emoções são respostas fásicas e relativamente breves (segundos a minutos) desencadeadas por um evento específico relevante às metas; humores (moods) são estados afetivos de fundo mais prolongados (horas a dias), de menor intensidade aguda e frequentemente sem objeto focal único, influenciando o limiar para emoções congruentes."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e06",
      difficulty: "facil",
      question: "Na psicologia da motivação organizacional e educacional, o que demonstra a Teoria do Estabelecimento de Metas (Goal-Setting Theory) de Edwin Locke e Gary Latham (1990, 2002)?",
      options: [
        "Orientar pessoas com a instrução vaga 'faça o seu melhor' produz desempenho superior a metas claras e desafiadoras.",
        "Metas extremamente fáceis geram maior persistência e esforço do que metas desafiadoras acompanhadas de feedback.",
        "Metas funcionam igualmente bem mesmo quando o indivíduo não aceita a meta nem recebe qualquer retorno sobre o progresso.",
        "Metas específicas e desafiadoras (desde que aceitas e acompanhadas de feedback) elevam consistentemente o desempenho."
      ],
      correctIndex: 3,
      explanation: "Em décadas de pesquisa empírica, Locke e Latham (2002) comprovaram que metas específicas e difíceis direcionam a atenção, mobilizam esforço, aumentam a persistência e estimulam estratégias eficazes — superando consistentemente metas fáceis ou vagas ('dê o seu melhor'), desde que haja comprometimento, autoeficácia e feedback regular."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e07",
      difficulty: "facil",
      question: "Nos estudos clássicos de Abraham Maslow (1943, 1954) sobre a hierarquia de necessidades, qual é a principal crítica empírica apontada pela psicologia motivacional contemporânea (Wahba & Bridwell, 1976; Kenrick et al., 2010)?",
      options: [
        "A escassa evidência empírica de uma progressão linear rígida de cinco degraus: pessoas buscam vínculos, sentido e criação mesmo sob privações básicas.",
        "A ausência completa de qualquer menção a necessidades fisiológicas ou de segurança no modelo original de Maslow.",
        "A comprovação de que seres humanos só precisam de necessidades fisiológicas, inexistindo motivação por pertencimento.",
        "O fato de Maslow ter baseado sua pirâmide exclusivamente em experimentos com ratos em labirintos sem recompensa."
      ],
      correctIndex: 0,
      explanation: "Embora historicamente influente por destacar necessidades de crescimento além dos impulsos biológicos, revisões rigorosas (Wahba & Bridwell, 1976) mostraram pouco suporte para uma hierarquia rígida em degraus fixos: necessidades coexistem e operam em paralelo, razão pela qual teorias modernas empiricamente validadas como a Autodeterminação (Deci & Ryan) predominam na pesquisa atual."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e08",
      difficulty: "facil",
      question: "Na psicologia da motivação, o conceito de 'autoeficácia' proposto por Albert Bandura (1977, 1997) refere-se especificamente a:",
      options: [
        "Um sentimento global e genérico de valor pessoal independente das tarefas concretas enfrentadas.",
        "A crença específica na própria capacidade de organizar e executar as ações necessárias para alcançar determinado resultado.",
        "A necessidade fisiológica inata de reduzir qualquer nível de ativação autonômica durante provas.",
        "O desejo inconsciente de receber recompensas materiais superiores às dos colegas do mesmo grupo."
      ],
      correctIndex: 1,
      explanation: "Bandura distinguiu autoeficácia de autoestima geral: autoeficácia é domínio-específica ('acredito que consigo conduzir esta entrevista clínica'), predizendo escolha de desafios, esforço e resiliência. Suas quatro fontes principais são experiências de domínio pessoal (a mais potente), experiências vicárias, persuasão social e interpretação dos estados fisiológicos/emocionais."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e09",
      difficulty: "facil",
      question: "Qual distinção motivacional fundamenta os conceitos de 'motivação de aproximação' (approach) e 'motivação de evitação' (avoidance — Jeffrey Gray; Andrew Elliot)?",
      options: [
        "Aproximação ocorre apenas diante de ameaças físicas; evitação ocorre apenas diante de recompensas sociais.",
        "Aproximação caracteriza-se exclusivamente pela inibição comportamental; evitação pela busca ativa de novidade.",
        "Ambas ativam o mesmo circuito afetivo e geram exatamente os mesmos níveis de ansiedade e bem-estar.",
        "Aproximação direciona a conduta para alcançar eventos positivos/recompensas; evitação direciona-a para afastar ou prevenir eventos aversivos."
      ],
      correctIndex: 3,
      explanation: "A distinção aproximação–evitação é um eixo organizador central da motivação (Gray: BAS vs. BIS; Elliot: metas de aproximação vs. evitação). Enquanto metas de aproximação (buscar maestria ou ganho) associam-se a emoções positivas e flexibilidade, metas crônicas de evitação ('não passar vergonha', 'não falhar') elevam vigilância ansiosa, esgotamento e menor bem-estar."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e10",
      difficulty: "medio",
      question: "Na Teoria Atribucional da Motivação e Emoção de Bernard Weiner (1985, 2010), quais três dimensões causais classificam as explicações que damos aos nossos sucessos e fracassos?",
      options: [
        "Locus de causalidade (interno/externo), estabilidade (estável/instável) e controlabilidade (controlável/incontrolável).",
        "Valência (prazer/desprazer), ativação (alta/baixa) e dominância (submissão/controle social).",
        "Autonomia (escolha/pressão), competência (domínio/falha) e pertencimento (vínculo/isolamento).",
        "Avaliação primária (ameaça/desafio), avaliação secundária (recursos) e supressão expressiva tardia."
      ],
      correctIndex: 0,
      explanation: "Weiner (1985) mostrou como cada dimensão atribucional molda expectativas futuras e emoções específicas: o locus afeta autoestima/orgulho; a estabilidade determina a expectativa de sucesso futuro (fracasso atribuído a causa estável gera desesperança); e a controlabilidade modula culpa, vergonha e compaixão/raiva diante do outro."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e11",
      difficulty: "medio",
      question: "De acordo com a Teoria da Transferência de Excitação de Dolf Zillmann (1971, 1983), um motorista que acabou de fazer uma corrida física intensa (ainda com frequência cardíaca elevada) reage com fúria desproporcional a uma pequena fechada no trânsito 2 minutos depois. Qual mecanismo explica essa amplificação emocional?",
      options: [
        "A prática de corrida física destruiu temporariamente os circuitos pré-frontais de avaliação cognitiva.",
        "A teoria de Cannon-Bard prevê que exercício aeróbico gera automaticamente raiva no tálamo subcortical.",
        "A excitação fisiológica residual de um evento anterior soma-se à excitação do novo estímulo provocador e é atribuída a ele.",
        "O efeito de superjustificação converteu o prazer intrínseco da corrida em frustração externa imediata."
      ],
      correctIndex: 2,
      explanation: "Expandindo a teoria dos dois fatores de Schachter-Singer, Dolf Zillmann demonstrou a transferência de excitação: como o arousal simpático decai mais lentamente do que nossa consciência cognitiva de sua causa, a ativação residual de uma fonte (exercício, susto) 'transborda' e intensifica uma emoção subsequente (raiva, entusiasmo ou atração) quando o indivíduo já esqueceu o primeiro evento."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e12",
      difficulty: "medio",
      question: "Na Teoria do Alargamento e Construção (Broaden-and-Build Theory) de Barbara Fredrickson (1998, 2001), qual função evolutiva específica cumprem as emoções positivas (alegria, interesse, gratidão, admiração) em contraste com emoções negativas como medo ou raiva?",
      options: [
        "Estreitam o foco atencional para respostas imediatas de luta ou fuga diante de ameaças súbitas.",
        "São meros subprodutos hedônicos sem qualquer função adaptativa sobre cognição ou recursos pessoais.",
        "Eliminam completamente a necessidade de emoções negativas, tornando o medo evolutivamente inútil.",
        "Ampliam momentaneamente o repertório de pensamentos e ações (criatividade, exploração), construindo recursos duradouros."
      ],
      correctIndex: 3,
      explanation: "Fredrickson (2001) propôs que enquanto emoções negativas estreitam o foco para ações urgentes de sobrevivência (fugir, atacar), emoções positivas alargam o escopo atencional e comportamental (brincar, explorar, criar, vincular-se), o que ao longo do tempo constrói recursos físicos, intelectuais, sociais e psicológicos duradouros — além de acelerar a recuperação cardiovascular após estresse ('efeito desfazer')."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e13",
      difficulty: "medio",
      question: "No modelo de duas vias neurais do medo descrito por Joseph LeDoux (1996, 'O Cérebro Emocional'), qual vantagem evolutiva justifica a coexistência da 'via baixa' (tálamo -> amígdala) ao lado da 'via alta' (tálamo -> córtex sensorial -> amígdala)?",
      options: [
        "A via baixa fornece análise semântica detalhada e lenta; a via alta produz apenas reflexos medulares conscientes.",
        "A via baixa dispara alerta rápido e grosseiro diante de possível perigo (ex.: galho que parece cobra), enquanto a via alta realiza análise detalhada para confirmar ou frear o alarme.",
        "A via alta funciona apenas durante o sono REM; a via baixa responde exclusivamente a estímulos verbais lidos.",
        "As duas vias operam exatamente na mesma velocidade, diferenciando-se apenas pelo hemisfério cerebral ativado."
      ],
      correctIndex: 1,
      explanation: "LeDoux mapeou dois caminhos sensoriais até a amígdala: a via subcortical rápida ('quick and dirty' — tálamo direto à amígdala) prepara instantaneamente o organismo para defesa (melhor um falso alarme diante de um galho do que morrer picado por uma cobra), enquanto a via cortical mais lenta analisa detalhes finos e, via conexões pré-frontais, modula ou inibe o alarme caso não haja perigo real."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e14",
      difficulty: "medio",
      question: "Segundo a Teoria da Avaliação Cognitiva de Edward Deci e Richard Ryan (subteoria da SDT), por que uma recompensa financeira ou elogio pode às vezes minar e outras vezes fortalecer a motivação intrínseca?",
      options: [
        "Toda e qualquer forma de elogio verbal destrói inevitavelmente a motivação intrínseca em crianças e adultos.",
        "Recompensas tangíveis esperadas sempre aumentam a autonomia percebida independentemente do contexto.",
        "O efeito depende de seu significado funcional: se percebida como controladora, mina autonomia e interesse; se percebida como informativa de competência, preserva ou eleva o interesse.",
        "Apenas o valor monetário absoluto define o impacto, sem relação com autonomia ou competência percebida."
      ],
      correctIndex: 2,
      explanation: "Na Cognitive Evaluation Theory (Deci, Koestner & Ryan, 1999, metanálise de 128 estudos), o impacto de eventos externos sobre a motivação intrínseca depende do seu aspecto controlador vs. informativo: recompensas tangíveis contingentes à tarefa tendem a ser vividas como controle externo (efeito de superjustificação), enquanto feedback positivo sincero que valida competência sem coerção nutre a motivação intrínseca."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e15",
      difficulty: "medio",
      question: "Na psicologia da motivação, o construto de 'busca de sensações' (sensation seeking) estudado por Marvin Zuckerman (1979, 1994) relaciona-se a qual princípio clássico sobre excitação fisiológica (arousal)?",
      options: [
        "A teoria do nível ótimo de excitação (Hebb; Berlyne): indivíduos diferem no nível basal preferido de estimulação, buscando novidade e intensidade para atingir seu ponto ótimo.",
        "A teoria da redução absoluta do impulso: quanto menor o nível de estímulos ambientais, maior o bem-estar de todos.",
        "O modelo periférico de James-Lange: pessoas que buscam esportes radicais não possuem respostas autonômicas de medo.",
        "A hierarquia rígida de Maslow: apenas quem já concluiu a autorrealização busca experiências sensoriais novas."
      ],
      correctIndex: 0,
      explanation: "Diferente do modelo de Hull (que previa busca constante de excitação mínima), Hebb e Berlyne propuseram que organismos buscam um nível ótimo intermediário de estimulação. Zuckerman demonstrou diferenças individuais estáveis nesse ponto ótimo: altos buscadores de sensações toleram pior a monotonia e procuram experiências novas, complexas e intensas."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e16",
      difficulty: "medio",
      question: "Nas pesquisas de Carol Dweck sobre teorias implícitas da inteligência ('mindset' fixo vs. de crescimento), qual padrão motivacional caracteriza estudantes com mentalidade fixa diante de um erro difícil — e qual cautela empírica metanálises recentes recomendam sobre intervenções?",
      options: [
        "Estudantes com mentalidade fixa encaram erros como oportunidade de expandir habilidades e pedem tarefas mais difíceis.",
        "Intervenções breves de mindset produzem ganhos gigantescos e garantidos em 100% dos estudantes sem contexto escolar.",
        "A teoria de Dweck defende que habilidades cognitivas não possuem qualquer componente genético nem variação individual.",
        "A mentalidade fixa associa erros à prova de incapacidade (gerando evitação/desamparo); metanálises recentes mostram efeitos reais porém modestos e dependentes de contexto apoiador."
      ],
      correctIndex: 3,
      explanation: "Carol Dweck (2000, 2006) mostrou como crenças sobre a maleabilidade da habilidade orientam metas de domínio vs. desempenho e reações ao fracasso. Estudos em larga escala e metanálises recentes (Sisk et al., 2018; Yeager et al., 2019, Nature) refinam a literatura indicando efeitos médios modestos que se concentram sobretudo em alunos de maior vulnerabilidade acadêmica quando a cultura escolar apoia o esforço."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e17",
      difficulty: "medio",
      question: "Para codificar expressões faciais de forma objetiva e anatômica na pesquisa científica sobre emoções (evitando julgamentos subjetivos impressionistas), Paul Ekman e Wallace Friesen (1978) desenvolveram qual sistema padronizado?",
      options: [
        "O modelo circumplexo bidimensional de valência e excitação baseado apenas em autorrelatos verbais.",
        "O FACS (Facial Action Coding System), que mapeia unidades de ação muscular específicas (Action Units) independentes de interpretação prévia.",
        "O Índice de Reavaliação Expressiva, destinado exclusivamente a medir batimentos cardíacos durante entrevistas.",
        "A Escala de Necessidades Psicológicas Básicas voltada à avaliação de autonomia e pertencimento."
      ],
      correctIndex: 1,
      explanation: "O FACS (Ekman & Friesen, 1978) decompõe movimentos faciais observáveis em cerca de 44 Unidades de Ação (AUs) correspondentes a grupos musculares concretos — permitindo, por exemplo, diferenciar objetivamente um sorriso genuíno de Duchenne (AU6 orbicular do olho + AU12 zigomático maior) de um sorriso social voluntário (apenas AU12)."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e18",
      difficulty: "medio",
      question: "Na psicologia biológica da motivação alimentar e do estresse (Peter Sterling & Joseph Eyer; Bruce McEwen), por que o conceito de 'alostase' complementa o conceito clássico de 'homeostase' de Walter Cannon?",
      options: [
        "Porque a alostase afirma que o corpo humano mantém pontos de ajuste fixos e imutáveis independentemente do ambiente.",
        "Porque a homeostase regula apenas emoções sociais complexas, enquanto a alostase regula só a sede imediata.",
        "Porque a alostase descreve a estabilidade através da mudança antecipatória (ajustando parâmetros conforme demandas previstas), cujo custo crônico gera carga alostática.",
        "Porque a alostase elimina completamente qualquer desgaste fisiológico mesmo sob estresse psicossocial contínuo."
      ],
      correctIndex: 2,
      explanation: "Enquanto a homeostase corrige desvios reativamente em torno de um ponto de ajuste rígido, a alostase ('estabilidade através da mudança', Sterling & Eyer, 1988; McEwen, 1998) explica ajustes fisiológicos preditivos e dinâmicos (ex.: elevar pressão e cortisol antes de um desafio). Quando acionada cronicamente sem recuperação, acumula 'carga alostática', associada a adoecimento físico e mental."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e19",
      difficulty: "dificil",
      question: "Na Hipótese do Marcador Somático proposta por António Damásio (1994, 'O Erro de Descartes') a partir de pacientes com lesão no córtex pré-frontal ventromedial (como Elliot e a tarefa Iowa Gambling Task de Bechara et al.), qual papel funcional as emoções exercem na racionalidade decisória?",
      options: [
        "As emoções são sempre inimigas da razão, de modo que pacientes sem emoção tomam decisões financeiras e sociais perfeitas.",
        "Sinais corporais/viscerais associados a experiências passadas ('marcadores somáticos') guiam rapidamente a escolha sob incerteza, estreitando opções desastrosas antes mesmo do cálculo consciente.",
        "O marcador somático atua exclusivamente no cerebelo para corrigir movimentos motores finos durante a escrita.",
        "Pacientes com lesão pré-frontal ventromedial apresentam queda grave no QI lógico verbal, mas escolhem perfeitamente nos baralhos vantajosos da Iowa Gambling Task."
      ],
      correctIndex: 1,
      explanation: "Bechara, Damásio, Tranel e Damásio (1994, 1997) mostraram que pacientes com lesão no CPF ventromedial preservam QI lógico intacto, mas tomam decisões desastrosas na vida real e na Iowa Gambling Task: falta-lhes a resposta antecipatória de condutância da pele ('marcador somático') que sinaliza risco nos baralhos ruins antes que a regra seja verbalizada conscientemente."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e20",
      difficulty: "dificil",
      question: "Como a Teoria da Emoção Construída de Lisa Feldman Barrett (2017) desafia frontalmente a visão clássica das emoções básicas de Paul Ekman e Jaak Panksepp?",
      options: [
        "Defende que existem exatamente doze circuitos neurais inatos fixos e universais no tronco encefálico para cada emoção.",
        "Afirma que a interocepção corporal não tem nenhuma relação com a experiência afetiva humana.",
        "Sustenta que animais mamíferos e humanos compartilham expressões faciais estereotipadas imutáveis entre todas as culturas.",
        "Propõe que não há 'impressões digitais' neurais ou faciais fixas para cada emoção; o cérebro preditivo constrói categorias emocionais integrando afeto central interoceptivo, contexto e conceitos aprendidos."
      ],
      correctIndex: 3,
      explanation: "Barrett (2017) argumenta a partir de metanálises de neuroimagem e psicofisiologia que categorias como 'medo' ou 'raiva' apresentam grande variabilidade fisiológica e facial intra e intercultural ('populações de instâncias', não essências fixas): o cérebro usa conceitos emocionais culturais e processamento preditivo para dar sentido ao afeto central interoceptivo (valência e arousal) em cada contexto."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e21",
      difficulty: "dificil",
      question: "Na distinção neurocomportamental da motivação proposta por Kent Berridge e Terry Robinson (1998, 2016 — Teoria da Saliência de Incentivo), qual dissociação crítica separa 'querer' (wanting) de 'gostar' (liking)?",
      options: [
        "'Querer' (saliência de incentivo / impulso motivacional) é mediado sobretudo por dopamina mesolímbica; 'gostar' (impacto hedônico) depende de hotspots opioides e endocanabinoides — podendo dissociar-se na dependência.",
        "A dopamina mesolímbica é o único neurotransmissor responsável pelo prazer hedônico puro ('gostar'), sem qualquer relação com busca motivada.",
        "'Querer' e 'gostar' são neurologicamente inseparáveis, de modo que quanto maior a fissura na dependência química, maior é sempre o prazer experimentado.",
        "'Gostar' depende exclusivamente do córtex motor primário, enquanto 'querer' ocorre apenas na glândula pineal."
      ],
      correctIndex: 0,
      explanation: "Berridge e Robinson desmontaram o mito popular da dopamina como simples 'molécula do prazer': manipular a dopamina altera dramaticamente o querer/busca motivada (wanting) sem alterar as reações hedônicas faciais de prazer (liking), mediadas por pequenos circuitos opioides/endocanabinoides. Na dependência, a sensibilização dopaminérgica amplifica o querer intenso mesmo quando o gostar despenca."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e22",
      difficulty: "dificil",
      question: "No modelo processual ampliado de regulação emocional de James Gross (2015), quais são as cinco famílias de estratégias ordenadas ao longo da linha temporal de geração da emoção?",
      options: [
        "Homeostase, redução de impulso, incentivo externo, superjustificação e estado de fluxo.",
        "Avaliação primária, avaliação secundária, catarse expressiva, supressão somática e extinção.",
        "Seleção da situação, modificação da situação, direcionamento da atenção, mudança cognitiva (reavaliação) e modulação da resposta.",
        "Transdução periférica, seleção precoce, atenuação, seleção tardia e monitoramento de conflito."
      ],
      correctIndex: 2,
      explanation: "Gross (1998, 2015) estruturou a regulação emocional em cinco pontos de intervenção sequenciais: quatro focados nos antecedentes (selecionar a situação, modificar a situação, deslocar a atenção — ex.: distração — e mudar o significado cognitivo — reavaliação) e um focado na resposta já ativada (modulação da resposta — ex.: supressão expressiva ou respiração lenta)."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e23",
      difficulty: "dificil",
      question: "No debate empírico sobre a hipótese do feedback facial após a falha de replicação registrada do clássico experimento da 'caneta nos dentes' (Strack, Martin & Stepper, 1988; Wagenmakers et al., 2016) e o megaprojeto subsequente da Many Smiles Collaboration (Coles et al., 2022, Nature Human Behaviour), qual conclusão científica equilibrada prevalece?",
      options: [
        "Ficou comprovado que a expressão facial determina 100% das emoções humanas sem qualquer participação de avaliação cognitiva.",
        "Ficou comprovado que o feedback facial é completamente inexistente em todas as condições experimentais testadas.",
        "A Many Smiles Collaboration repetiu apenas o protocolo da caneta na boca e encontrou efeitos gigantescos acima de d = 1,5.",
        "A manipulação da caneta mostrou efeito nulo/muito frágil, mas poses faciais mimetizadas e ação muscular voluntária produziram efeitos reais, porém pequenos, sobre a felicidade relatada."
      ],
      correctIndex: 3,
      explanation: "O debate do feedback facial é um marco da ciência psicológica aberta: após o fracasso de replicação do paradigma da caneta (Wagenmakers et al., 2016), um consórcio adversarial (Coles et al., 2022, quase 4.000 participantes em 19 países) mostrou que o paradigma da caneta falha, mas mimetizar rostos sorridentes ou contrair voluntariamente os músculos do sorriso produz efeito estatisticamente confiável, embora pequeno — modulando, mas não substituindo, o afeto."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e24",
      difficulty: "dificil",
      question: "Na Teoria da Autodeterminação (Deci & Ryan, 2000, 2017), qual diferença qualitativa sutil — porém clinicamente decisiva — separa a 'regulação introjetada' da 'regulação integrada' dentro do espectro da motivação extrínseca?",
      options: [
        "Na regulação introjetada o indivíduo age por recompensas financeiras; na integrada age por medo de punição física.",
        "Na introjetada a regra foi internalizada só parcialmente e opera por pressão interna (culpa, vergonha, ego contingente); na integrada o valor foi plenamente assimilado em harmonia com a identidade e outros valores pessoais.",
        "Na integrada há ausência total de intencionalidade (amotivação); na introjetada ocorre o mais alto grau de bem-estar psicológico.",
        "Ambas correspondem à motivação intrínseca pura, diferenciando-se apenas pela idade em que o comportamento começou."
      ],
      correctIndex: 1,
      explanation: "No contínuo de autodeterminação (Deci & Ryan), a introjeção ainda é motivação controlada ('faço para não me sentir culpado ou provar meu valor'), associando-se a maior ansiedade e instabilidade; já a regulação integrada (topo da motivação extrínseca autônoma) alinha plenamente o valor da atividade ao self e aos projetos de vida, gerando bem-estar e persistência próximos aos da motivação intrínseca."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e25",
      difficulty: "dificil",
      question: "Na pesquisa de 'previsão afetiva' (affective forecasting — Daniel Gilbert & Timothy Wilson, 2000, 2007), por que pessoas frequentemente superestimam tanto a duração quanto a intensidade da tristeza após um fracasso ou da euforia após uma grande conquista?",
      options: [
        "Pelo viés de impacto, alimentado por focalismo (focar só no evento e ignorar o resto da vida) e negligência do 'sistema imunológico psicológico' (adaptação e racionalização).",
        "Porque o cérebro humano é biologicamente incapaz de se adaptar emocionalmente a eventos positivos ou negativos ao longo do tempo.",
        "Porque emoções intensas nunca diminuem após um trauma ou ganho financeiro, confirmando a acurácia das previsões iniciais.",
        "Porque as pessoas sistematicamente subestimam o impacto emocional futuro, prevendo sempre indiferença total diante de perdas."
      ],
      correctIndex: 0,
      explanation: "Gilbert e Wilson demonstraram o 'viés de impacto' na previsão afetiva: ao simular um evento futuro, concentramos toda a atenção nele (focalismo / ilusão de foco) e esquecemos tanto as rotinas cotidianas que diluem seu efeito quanto nossos processos ativos de ressignificação e adaptação hedônica ('sistema imunológico psicológico')."
    },
    {
      id: "ppb-teoria-motivacao-emocao-e26",
      difficulty: "dificil",
      question: "Na neurociência afetiva evolutiva de Jaak Panksepp (1998, 2011), qual distinção teórica o autor estabeleceu ao mapear sete sistemas emocionais de processo primário subcorticais em mamíferos (SEEKING, RAGE, FEAR, LUST, CARE, PANIC/GRIEF e PLAY)?",
      options: [
        "Afirmou que emoções existem exclusivamente no neocórtex humano graças à aquisição da linguagem simbólica.",
        "Reduziu todos os sete sistemas afetivos a um único eixo passivo de redução de tensão homeostática.",
        "Propôs circuitos afetivos ancestrais subcorticais conservados (como SEEKING dopaminérgico e CARE/PLAY), que interagem com aprendizagem secundária e processos cognitivos terciários neocorticais.",
        "Sustentou que apenas medo e raiva possuem base neural subcortical, sendo o brincar (PLAY) e o cuidado (CARE) puras invenções culturais."
      ],
      correctIndex: 2,
      explanation: "Panksepp fundou a Neurociência Afetiva demonstrando por estimulação elétrica e farmacológica subcortical sete sistemas afetivos primários compartilhados por mamíferos — com destaque para o sistema SEEKING (exploração e curiosidade movida por dopamina) e sistemas sociais como CARE, PANIC/GRIEF e PLAY — operando em arquitetura aninhada com processos secundários (aprendizagem) e terciários (cognição neocortical)."
    }
  ]);

  // =========================================================================
  // 7. VIESES COGNITIVOS & FALSAS MEMÓRIAS (26 novas perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("ppb-problema-vieses-esquecimento", [
    {
      id: "ppb-problema-vieses-esquecimento-e01",
      difficulty: "facil",
      question: "Um jogador de roleta observa sair a cor preta cinco vezes consecutivas e aposta todo o dinheiro no vermelho convencido de que 'agora o vermelho está atrasado e precisa sair'. Qual viés de raciocínio probabilístico ele comete?",
      options: [
        "Falácia do custo irrecuperável, insistindo em apostar apenas para recuperar fichas já perdidas.",
        "Efeito de enquadramento, reagindo diferente ao mesmo jogo quando anunciado em percentual.",
        "Viés retrospectivo, afirmando após o giro que já sabia qual número sairia na roleta.",
        "Falácia do apostador, acreditando que eventos aleatórios independentes se 'autocompensam' em curto prazo."
      ],
      correctIndex: 3,
      explanation: "Na falácia do apostador (gambler's fallacy — vinculada por Tversky e Kahneman à 'lei dos pequenos números' da heurística da representatividade), o sujeito espera que uma pequena sequência de sorteios independentes reflita a proporção 50/50, ignorando que a roleta não tem memória do giro anterior."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e02",
      difficulty: "facil",
      question: "Estudantes leem uma descrição astrológica vaga e lisonjeira ('Você tem necessidade de ser apreciado, mas tende a ser crítico consigo mesmo...') e avaliam o texto como extraordinariamente preciso para sua personalidade, sem saber que todos receberam o mesmo parágrafo. Esse fenômeno clássico (Bertram Forer, 1949) é o:",
      options: [
        "Efeito Dunning-Kruger, superestimando a própria capacidade de interpretar mapas astrais.",
        "Efeito Barnum (ou efeito Forer), aceitando descrições genéricas e ambíguas como retratos personalizados.",
        "Efeito de atribuição errônea da fonte, esquecendo qual revista publicou o texto original.",
        "Cegueira por desatenção, deixando de notar palavras contraditórias inseridas no parágrafo."
      ],
      correctIndex: 1,
      explanation: "Bertram Forer (1949) demonstrou o efeito Barnum/Forer entregando a estudantes o mesmo texto genérico extraído de um horóscopo e obtendo média 4,3/5 de 'acurácia pessoal'. O fenômeno explica o apelo persuasivo de testes pseudocientíficos, horóscopos e leituras frias, reforçando a necessidade de validação psicométrica rigorosa."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e03",
      difficulty: "facil",
      question: "Mesmo conhecendo atrasos históricos recorrentes em projetos semelhantes, uma equipe de engenharia prevê otimisticamente concluir uma obra complexa em três meses e com metade do orçamento médio real. Daniel Kahneman e Amos Tversky (1979) chamaram essa tendência sistemática de:",
      options: [
        "Falácia do planejamento, subestimando prazos, custos e riscos ao focar cenários ideais ('visão interna').",
        "Viés de status quo, recusando-se a iniciar a obra para manter as condições atuais inalteradas.",
        "Efeito dotação, exigindo um preço exagerado pela obra apenas depois de ela estar concluída.",
        "Transferência inconsciente, atribuindo prazos de outra obra familiar ao cronograma atual."
      ],
      correctIndex: 0,
      explanation: "Na falácia do planejamento (Kahneman & Tversky, 1979; Buehler, Griffin & Ross, 1994), adotamos uma 'visão interna' otimista centrada no cenário livre de imprevistos e ignoramos a 'visão externa' (estatísticas de projetos anteriores semelhantes). Adotar a previsão por classe de referência é uma das principais técnicas de debiasing."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e04",
      difficulty: "facil",
      question: "No famoso caso da Segunda Guerra Mundial analisado pelo estatístico Abraham Wald, oficiais queriam reforçar a blindagem apenas nos locais onde os aviões que retornavam à base tinham mais furos de bala, ignorando as áreas intactas (como motor e cabine) dos sobreviventes. Essa distorção amostral ilustra o:",
      options: [
        "Viés de confirmação, selecionando aviões apenas da cor preferida pela equipe de engenharia.",
        "Efeito halo, presumindo que aviões bem pintados tinham estrutura metálica superior.",
        "Viés de sobrevivência, tirando conclusões apenas dos casos visíveis que passaram por um filtro e ignorando os ausentes.",
        "Falácia da conjunção, calculando erroneamente a probabilidade conjunta de dois tiros na mesma asa."
      ],
      correctIndex: 2,
      explanation: "O viés de sobrevivência (survivorship bias) ocorre quando analisamos somente os elementos que 'sobreviveram' a um processo de seleção (aviões que voltaram, fundadores que ficaram bilionários após largar a faculdade, terapias só de pacientes que não abandonaram o tratamento) e ignoramos o cemitério silencioso dos fracassos."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e05",
      difficulty: "facil",
      question: "No estudo clássico de Frederic Bartlett ('Remembering', 1932), universitários britânicos leram e recontaram sucessivamente a lenda indígena 'A Guerra dos Fantasmas'. O que ocorreu com o relato ao longo das reproduções repetidas?",
      options: [
        "Os participantes preservaram cada detalhe estranho intacto, perdendo apenas o tema central da narrativa.",
        "O relato tornou-se progressivamente mais longo, fiel à cultura indígena original e livre de distorções.",
        "Os participantes esqueceram apenas a última frase da história por perda do efeito de recência.",
        "O relato encurtou-se e foi assimilado aos esquemas culturais britânicos (ex.: 'canoa' virou 'barco'), revelando a natureza reconstrutiva da memória."
      ],
      correctIndex: 3,
      explanation: "Bartlett (1932) inaugurou a visão construtiva da memória: em vez de reproduzir uma gravação literal, lembramos reconstruindo eventos a partir de esquemas mentais culturais e conhecimentos prévios — omitindo detalhes incompreensíveis, racionalizando lacunas e adaptando termos aos padrões familiares."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e06",
      difficulty: "facil",
      question: "Participantes que ganham aleatoriamente uma caneca simples passam a exigir, minutos depois, quase o dobro do preço para vendê-la em comparação ao valor que outros participantes sem a caneca aceitam pagar para comprá-la (Kahneman, Knetsch & Thaler, 1990). Esse viés decisório é o:",
      options: [
        "Efeito dotação (endowment effect), valorizando mais um bem pelo simples fato de já possuí-lo (ligado à aversão à perda).",
        "Viés de otimismo irrealista, acreditando que a caneca terá valorização financeira extraordinária no futuro.",
        "Ilusão de controle, julgando que segurar a caneca altera a probabilidade de ganhar um sorteio subsequente.",
        "Efeito de falso consenso, presumindo que todas as pessoas da sala atribuem o mesmo preço à caneca."
      ],
      correctIndex: 0,
      explanation: "O efeito dotação (Richard Thaler; Kahneman, Knetsch & Thaler, 1990) deriva diretamente da aversão à perda na Teoria da Perspectiva: abrir mão de algo já incorporado ao nosso ponto de referência é sentido como perda, doendo mais do que o prazer equivalente de adquirir o mesmo objeto — o que também alimenta o viés de status quo."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e07",
      difficulty: "facil",
      question: "Na ilusão óptica de Ebbinghaus (círculos de Titchener), dois círculos centrais têm diâmetro idêntico, mas o círculo rodeado por círculos pequenos parece claramente maior do que o rodeado por círculos grandes. O que essa ilusão perceptiva ilustra?",
      options: [
        "A constância cromática compensando diferentes iluminantes sobre fundos escuros.",
        "A cegueira à mudança provocada por uma pausa breve entre a visualização das duas figuras.",
        "O julgamento relativo de tamanho guiado pelo contraste contextual dos elementos adjacentes.",
        "A falha exclusiva dos bastonetes periféricos em calcular distâncias em ambientes pouco iluminados."
      ],
      correctIndex: 2,
      explanation: "A ilusão de Ebbinghaus demonstra que a percepção consciente de tamanho não é absoluta, mas calibrada pelo contexto visual imediato (contraste de tamanho relativo). Curiosamente, estudos clássicos de Aglioti, DeSouza e Goodale (1995) mostraram que a abertura dos dedos ao agarrar o disco central (via dorsal) é menos suscetível à ilusão do que o julgamento perceptual consciente (via ventral)."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e08",
      difficulty: "facil",
      question: "Ao jogar dados em um jogo de tabuleiro, um jogador lança o dado com força quando precisa de um número alto e suavemente quando precisa de um número baixo, sentindo que influencia o resultado aleatório. Ellen Langer (1975) denominou essa crença enviesada de:",
      options: [
        "Viés de correspondência, atribuindo o número obtido nos dados a traços de personalidade do adversário.",
        "Ilusão de controle, superestimando a própria capacidade de influenciar desfechos puramente aleatórios.",
        "Falácia do planejamento, subestimando quantas rodadas faltam para encerrar a partida.",
        "Efeito Mandela, compartilhando falsas lembranças coletivas sobre as regras oficiais do jogo."
      ],
      correctIndex: 1,
      explanation: "Ellen Langer (1975) demonstrou a ilusão de controle em vários experimentos (como participantes cobrando mais por um bilhete de loteria que eles próprios escolheram do que por um bilhete entregue aleatoriamente): pistas típicas de situações de habilidade (escolha, envolvimento ativo, familiaridade) levam as pessoas a tratar o puro acaso como controlável."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e09",
      difficulty: "facil",
      question: "No estudo de falsas memórias, qual é o papel dos 'pecados de omissão' na taxonomia de Daniel Schacter (1999, 2001)?",
      options: [
        "Incluem transitoriedade (perda com o tempo), distração (falha de atenção na codificação/recuperação) e bloqueio (como ponta da língua).",
        "Incluem apenas atribuição errônea da fonte, sugestionabilidade externa e persistência de traumas invasivos.",
        "Referem-se exclusivamente a mentiras deliberadas contadas por testemunhas sob pressão judicial.",
        "Ocorrem somente em pacientes com demência avançada, nunca em adultos jovens com cognição saudável."
      ],
      correctIndex: 0,
      explanation: "Daniel Schacter ('Os Sete Pecados da Memória', 2001) classificou três falhas de omissão (esquecimento): transitoriedade (decaimento/acessibilidade menor ao longo do tempo), distração (lapsos atencionais que impedem codificar ou lembrar intenções, ex.: esquecer onde pôs a chave) e bloqueio (informação armazenada, porém temporariamente inacessível, como na ponta da língua)."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e10",
      difficulty: "medio",
      question: "No experimento clássico 'Perdido no Shopping' (Elizabeth Loftus & Jacqueline Pickrell, 1995), parentes forneceram três eventos reais da infância e um evento falso plausível (ter se perdido num shopping aos 5 anos) para entrevistas repetidas. Qual resultado marcante foi observado?",
      options: [
        "Nenhum participante aceitou o evento falso porque memórias autobiográficas infantis são imunes à sugestão familiar.",
        "100% dos participantes passaram a acreditar imediatamente no evento falso já na primeira leitura sem hesitar.",
        "Cerca de 25% dos participantes passaram a recordar o episódio fictício, frequentemente acrescentando detalhes vívidos inventados.",
        "Apenas participantes que nunca tinham ido a um shopping na vida desenvolveram a falsa memória do episódio."
      ],
      correctIndex: 2,
      explanation: "Loftus e Pickrell (1995) provaram que não apenas detalhes periféricos (como vidros quebrados), mas episódios autobiográficos inteiros que nunca aconteceram podem ser implantados em uma parcela substancial de adultos saudáveis (~25%, e ainda mais em paradigmas posteriores com fotos adulteradas) mediante autoridade familiar, imaginação e entrevistas repetidas."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e11",
      difficulty: "medio",
      question: "Nos estudos de Maryanne Garry, Charles Manning, Elizabeth Loftus e Steven Sherman (1996), pedir a adultos que imaginassem vividamente um evento raro da infância que antes afirmavam não ter vivido ('quebrar uma janela com a mão') aumentou significativamente sua crença posterior de que o evento realmente ocorrera. Esse fenômeno é a:",
      options: [
        "Inflação pela imaginação (imagination inflation), causada por falha no monitoramento da realidade entre o imaginado e o vivido.",
        "Transferência inconsciente forense, confundindo um rosto visto na rua com o autor de um crime.",
        "Criptomnésia musical, acreditando ter composto originalmente uma melodia ouvida anos antes.",
        "Cegueira por mudança, deixando de perceber uma troca abrupta de interlocutor atrás de uma porta."
      ],
      correctIndex: 0,
      explanation: "Garry et al. (1996) descreveram a inflação pela imaginação: imaginar repetidamente uma cena enriquece a representação com detalhes sensoriais e fluência de processamento. Depois, ao aplicar heurísticas de monitoramento da realidade (Marcia Johnson), o cérebro confunde essa riqueza perceptual imaginada com evidência de um evento realmente vivenciado."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e12",
      difficulty: "medio",
      question: "Em um país onde a doação de órgãos é padrão por adesão automática (opt-out), a taxa de doadores ultrapassa 85%; em países vizinhos culturalmente semelhantes onde é preciso preencher formulário para aderir (opt-in), fica abaixo de 20% (Johnson & Goldstein, 2003). Qual viés decisório explica essa disparidade gigantesca?",
      options: [
        "Falácia do apostador, supondo que a necessidade de transplantes depende de sorteios independentes.",
        "Viés de sobrevivência, considerando apenas doadores que sobreviveram a cirurgias de alta complexidade.",
        "Efeito Barnum, reagindo positivamente a campanhas vagas e lisonjeiras sobre solidariedade cidadã.",
        "Viés de status quo (e efeito padrão/default), tendendo a manter a opção pré-selecionada para evitar esforço e arrependimento."
      ],
      correctIndex: 3,
      explanation: "Samuelson e Zeckhauser (1988) documentaram o viés de status quo — preferência desproporcional por manter o estado atual ou a opção padrão (default), alimentada por aversão à perda, esforço decisório e recomendação implícita. Eric Johnson e Daniel Goldstein (2003, Science) demonstraram seu impacto dramático em políticas públicas (arquitetura de escolha / nudges de Thaler e Sunstein)."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e13",
      difficulty: "medio",
      question: "No famoso efeito McGurk (Harry McGurk & John MacDonald, 1976), quando um espectador ouve repetidamente a sílaba acústica 'ba' sincronizada com um vídeo de lábios articulando 'ga', o que a maioria das pessoas percebe conscientemente ouvir?",
      options: [
        "O som puro 'ba', provando que a audição opera de modo completamente isolado da visão facial.",
        "Uma sílaba fundida intermediária ('da'), revelando integração audiovisual automática na percepção da fala.",
        "Silêncio completo, devido à cegueira por desatenção gerada pela contradição entre ouvido e olho.",
        "Apenas a sílaba 'ga' após fechar os olhos, confirmando que a leitura labial altera fisicamente a cóclea."
      ],
      correctIndex: 1,
      explanation: "O efeito McGurk é uma ilusão perceptiva multimodal clássica: mesmo sabendo exatamente o truque, ao abrir os olhos ouvimos 'da' (ou 'ta'), e ao fechá-los voltamos imediatamente a ouvir 'ba'. Demonstra que o sistema perceptual integra pistas visuais e auditivas de forma automática e cognitivamente impenetrável para resolver a fala."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e14",
      difficulty: "medio",
      question: "Na 'ilusão da mão de borracha' (Botvinick & Cohen, 1998, Nature), a mão real oculta do participante e uma mão de borracha visível à sua frente são pinceladas em sincronia exata. O que esse experimento revela sobre a percepção corporal e o senso de propriedade (body ownership)?",
      options: [
        "Que o esquema corporal humano é rigidamente fixo desde o nascimento e imune a conflitos visuo-táteis.",
        "Que apenas pacientes com lesões parietais graves conseguem experimentar deslocamento proprioceptivo.",
        "Que a congruência temporal visuo-tátil faz o cérebro incorporar temporariamente o objeto externo ao esquema corporal, com resposta autonômica real diante de ameaça à mão de borracha.",
        "Que o tato predomina absolutamente sobre a visão, impedindo qualquer alteração na posição sentida da mão real."
      ],
      correctIndex: 2,
      explanation: "Matthew Botvinick e Jonathan Cohen (1998) provaram a plasticidade multissensorial do senso de corpo próprio: a estimulação visuo-tátil sincrônica (mas não assincrônica) gera deriva proprioceptiva em direção à mão de borracha e sensação vívida de que o toque ocorre nela — demonstrando inferência bayesiana contínua na construção do self corporal."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e15",
      difficulty: "medio",
      question: "Uma entrevistadora policial adota a Entrevista Cognitiva desenvolvida por Ronald Fisher e Edward Geiselman (1992) para colher relatos de testemunhas oculares sem induzir o efeito de desinformação de Loftus. Qual conjunto de princípios fundamenta essa técnica baseada em evidências?",
      options: [
        "Relato livre sem interrupções, perguntas abertas não sugestivas, reinstauração mental do contexto e recuperação em múltiplas perspectivas/ordens.",
        "Perguntas fechadas sugestivas repetidas, feedback elogioso a cada reconhecimento e imaginação guiada de detalhes ausentes.",
        "Hipnose forense obrigatória associada a confrontação direta com a hipótese inicial dos investigadores.",
        "Exibição simultânea de um único suspeito algemado acompanhada da informação de que há provas contra ele."
      ],
      correctIndex: 0,
      explanation: "A Entrevista Cognitiva (Fisher & Geiselman, 1992) traduz diretamente princípios da psicologia da memória (especificidade da codificação de Tulving, múltiplas rotas de recuperação e prevenção de sugestionabilidade de Loftus): aumenta significativamente o volume de detalhes corretos sem elevar a taxa de erros ou falsas memórias."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e16",
      difficulty: "medio",
      question: "Na ilusão da lua (moon illusion), a lua cheia parece drasticamente maior quando surge próxima ao horizonte do que quando está alta no céu (zênite), embora o ângulo visual projetado na retina seja rigorosamente o mesmo. Qual explicação perceptual contemporânea (Kaufman & Rock) tem maior suporte empírico?",
      options: [
        "A atmosfera terrestre age como lente de aumento física que dobra o tamanho real da imagem lunar na retina.",
        "Pistas de profundidade do terreno no horizonte fazem o cérebro estimar a lua do horizonte como mais distante, acionando a constância de tamanho (hipótese da distância aparente).",
        "A fadiga dos músculos oculares ao olhar para cima reduz fisicamente o diâmetro da pupila em mais de 50%.",
        "A ilusão desaparece completamente em ambientes abertos com montanhas e árvores no horizonte."
      ],
      correctIndex: 1,
      explanation: "Medições fotográficas comprovam que o diâmetro angular da lua é idêntico no horizonte e no zênite (e olhar a lua do horizonte através de um tubo de papel, removendo o terreno, reduz drasticamente a ilusão). Pela hipótese da distância aparente (Kaufman & Rock), o terreno cheio de pistas de profundidade faz o horizonte parecer mais distante que o céu vazio, levando a constância de tamanho a escalar a lua como maior."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e17",
      difficulty: "medio",
      question: "Quando pessoas que apreciam determinado estilo musical ou opinião política superestimam a proporção da população geral que compartilha exatamente suas preferências e crenças, qual viés sociocognitivo (Lee Ross, Greene & House, 1977) está atuando?",
      options: [
        "Efeito halo, transferindo qualidades estéticas positivas para a moralidade de quem gosta da mesma música.",
        "Viés de sobrevivência, avaliando apenas artistas que permaneceram famosos após décadas de carreira.",
        "Assimetria ator-observador, culpando o trânsito pelo próprio atraso e o caráter pelo atraso dos amigos.",
        "Efeito do falso consenso, projetando as próprias escolhas como mais comuns e normativas do que realmente são."
      ],
      correctIndex: 3,
      explanation: "Ross, Greene e House (1977) demonstraram o efeito do falso consenso (alimentado por exposição seletiva a círculos sociais parecidos e pela heurística da disponibilidade): tendemos a ver nossas próprias opiniões e hábitos como típicos e racionais, enquanto vemos escolhas divergentes como excêntricas ou minoritárias."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e18",
      difficulty: "medio",
      question: "Qual distinção conceitual Marcia Johnson e Carol Raye (1981; Johnson, Hashtroudi & Lindsay, 1993) estabeleceram entre 'monitoramento de fonte externo', 'monitoramento de fonte interno' e 'monitoramento da realidade'?",
      options: [
        "Todos os três termos designam unicamente a capacidade de recordar datas exatas de eventos históricos escolares.",
        "O monitoramento da realidade avalia apenas alucinações sensoriais em quadros psicóticos graves, nunca em pessoas saudáveis.",
        "Externo distingue duas fontes externas (li no jornal vs. ouvi de Ana); interno distingue dois eventos mentais (pensei vs. falei); monitoramento da realidade distingue percepção externa de imaginação interna.",
        "O monitoramento externo depende somente da visão, enquanto o monitoramento interno depende apenas da audição."
      ],
      correctIndex: 2,
      explanation: "No arcabouço de Source Monitoring (Johnson, Hashtroudi & Lindsay, 1993), nossa memória não vem com uma 'etiqueta' infalível de origem; inferimos a fonte avaliando pistas perceptuais, espaciais, semânticas e esforço cognitivo. Distinguir o que foi realmente percebido do que foi apenas imaginado ou sonhado constitui o monitoramento da realidade."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e19",
      difficulty: "dificil",
      question: "Como a Teoria do Traço Difuso (Fuzzy-Trace Theory — Charles Brainerd & Valerie Reyna, 1990, 2002) explica simultaneamente o surgimento de falsas memórias no paradigma DRM e o achado paradoxal de que adultos frequentemente produzem MAIS falsas memórias associativas DRM do que crianças pequenas?",
      options: [
        "Codificamos em paralelo traços literais (verbatim) e de essência semântica (gist); adultos têm redes semânticas mais densas que amplificam a extração de gist (elevando falsas memórias DRM quando o verbatim decai).",
        "Crianças pequenas possuem memória literal infinitamente inferior e, portanto, inventam sempre três vezes mais palavras DRM do que adultos.",
        "Adultos esquecem completamente o significado das palavras ouvidas, lembrando apenas o som físico exato de cada sílaba.",
        "A teoria propõe que traços literais duram décadas sem decair, enquanto traços de essência apagam-se em poucos minutos."
      ],
      correctIndex: 0,
      explanation: "Brainerd e Reyna (Fuzzy-Trace Theory) propõem dois traços independentes: verbatim (detalhes literais de superfície, que decaem depressa) e gist (essência/significado relacional, mais duradouro). No paradigma DRM, como crianças menores conectam menos densamente listas associativas em torno de um tema semântico, exibem uma 'reversão desenvolvimental' — produzindo menos falsas memórias espontâneas baseadas em gist do que adultos!"
    },
    {
      id: "ppb-problema-vieses-esquecimento-e20",
      difficulty: "dificil",
      question: "Nos célebres experimentos de 'cegueira de escolha' (choice blindness — Petter Johansson, Lars Hall et al., 2005, Science), participantes escolheram qual de dois rostos achavam mais atraente; em alguns ensaios, o experimentador trocava sorrateiramente a foto por meio de um truque de cartas e pedia que justificassem a escolha. O que ocorreu?",
      options: [
        "Mais de 95% dos participantes detectaram imediatamente a troca fraudulenta e recusaram-se a justificar o rosto rejeitado.",
        "A grande maioria não notou a troca e confabulou prontamente razões detalhadas e sinceras explicando por que 'preferira' o rosto que havia acabado de rejeitar.",
        "Os participantes detectaram a troca apenas quando não precisavam falar em voz alta sobre os motivos da escolha.",
        "O efeito ocorreu apenas para escolhas de rostos, desaparecendo totalmente em escolhas morais, políticas ou de sabores."
      ],
      correctIndex: 1,
      explanation: "Johansson, Hall, Sikström e Olsson (2005, Science) revelaram a cegueira de escolha (depois replicada em sabores de geleia, opiniões morais e intenções de voto): em >70% das trocas manipuladas, pessoas não percebem o descompasso e constroem racionalizações introspectivas fluentes post hoc — mostrando quão reconstrutivo e falível é o acesso introspectivo às razões das nossas próprias decisões (convergindo com Nisbett & Wilson, 1977)."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e21",
      difficulty: "dificil",
      question: "Na psicologia cognitiva da desinformação ('efeito de influência contínua da desinformação' — Johnson & Seifert, 1994; Stephan Lewandowsky et al., 2012), por que uma retratação simples ('a notícia anterior sobre o incêndio era falsa') frequentemente falha em eliminar o uso da informação falsa no raciocínio posterior?",
      options: [
        "Porque o cérebro humano é literalmente incapaz de aprender qualquer correção factual após os 18 anos.",
        "Porque repetir a informação falsa várias vezes antes de negá-la apaga completamente o traço da memória semântica.",
        "Porque a retratação aumenta a carga perceptiva visual e produz cegueira à mudança imediata no leitor.",
        "Porque a informação inicial já se integrou ao modelo mental causal do evento; sem uma explicação causal alternativa que preencha a lacuna, a falsidade segue sendo recuperada (e a mera repetição pode aumentar familiaridade)."
      ],
      correctIndex: 3,
      explanation: "Pesquisas de Hollyn Johnson, Colleen Seifert (1994) e Stephan Lewandowsky (2012, 2020) mostram que retirar um elo causal deixa uma lacuna desconfortável no modelo mental. Correções eficazes evitam reforçar a familiaridade do mito, oferecem uma explicação causal alternativa clara que preenche o modelo mental e sinalizam explicitamente por que a fonte original errou."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e22",
      difficulty: "dificil",
      question: "Nos estudos sobre 'efeito da verdade ilusória' (illusory truth effect — Hasher, Goldstein & Toppino, 1977; Fazio et al., 2015), o que acontece com o julgamento de veracidade de uma afirmação falsa quando ela é lida repetidamente — mesmo quando o indivíduo já possui o conhecimento correto armazenado na memória?",
      options: [
        "A repetição torna imediatamente evidente que a afirmação é falsa, reduzindo a chance de erro a zero.",
        "O efeito ocorre exclusivamente para afirmações totalmente desconhecidas, nunca afetando fatos já sabidos.",
        "A fluência de processamento gerada pela repetição eleva sistematicamente a percepção de verdade, podendo superar até conhecimentos prévios se o sujeito não ativar checagem deliberada.",
        "Apenas fontes oficiais confiáveis geram efeito da verdade ilusória; repetições vindas de fontes não confiáveis não exercem nenhum efeito."
      ],
      correctIndex: 2,
      explanation: "Hasher, Goldstein e Toppino (1977) descobriram o efeito da verdade ilusória, e Lisa Fazio et al. (2015) demonstraram que ele atua até sobre afirmações que contradizem conhecimento já possuído ('Um sári é uma saia curta escocesa'): a repetição aumenta a fluência de processamento, que o Sistema 1 usa como pista heurística de veracidade quando o Sistema 2 não interrompe para checar a memória."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e23",
      difficulty: "dificil",
      question: "Na psicologia do testemunho forense (Gary Wells, 1978; Wells et al., 2020), qual distinção operacional fundamental separa 'variáveis estimadoras' (estimator variables) de 'variáveis de sistema' (system variables) na prevenção de falsas identificações?",
      options: [
        "Variáveis estimadoras pertencem ao evento criminal e não podem ser controladas pela justiça (iluminação, estresse, efeito foco na arma); variáveis de sistema estão sob controle policial/judicial (alinhamento duplo-cego, instruções neutras, escolha de figurantes).",
        "Variáveis de sistema referem-se à genética da testemunha; variáveis estimadoras referem-se aos procedimentos adotados na delegacia.",
        "Variáveis estimadoras podem ser corrigidas perfeitamente por interrogatórios repetidos; variáveis de sistema não influenciam falsas memórias.",
        "Ambos os termos designam apenas o tempo de duração do julgamento no tribunal do júri."
      ],
      correctIndex: 0,
      explanation: "A distinção criada por Gary Wells (1978) revolucionou as diretrizes forenses internacionais: embora a justiça não possa alterar as condições do crime (variáveis estimadoras como escuridão, distância ou efeito 'foco na arma' / weapon focus), pode reduzir drasticamente erros controlando variáveis de sistema — reconhecimento duplo-cego, avisar que o autor pode não estar presente, figurantes compatíveis e registro imediato da confiança."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e24",
      difficulty: "dificil",
      question: "Em um estudo sobre cegueira por desatenção em especialistas altamente treinados (Trafton Drew, Melissa Võ & Jeremy Wolfe, 2013, Psychological Science), radiologistas experientes analisaram tomografias pulmonares à procura de nódulos onde os pesquisadores haviam inserido uma imagem de um gorila 48 vezes maior que um nódulo médio. Qual foi o resultado e sua lição cognitiva?",
      options: [
        "A experiência clínica conferiu imunidade total: 100% dos radiologistas detectaram o gorila em menos de dois segundos.",
        "83% dos radiologistas não notaram o gorila — embora o rastreamento ocular mostrasse que a maioria olhou diretamente para o local dele — provando que expertise não elimina cegueira por desatenção fora do modelo mental de busca.",
        "Apenas residentes iniciantes deixaram passar o gorila, enquanto médicos seniores perceberam-no imediatamente por visão periférica.",
        "O gorila foi invisível porque o formato da imagem estava abaixo do limiar absoluto de contraste da retina humana."
      ],
      correctIndex: 1,
      explanation: "Drew, Võ e Wolfe (2013) ofereceram uma demonstração impactante na interface entre cognição básica e prática clínica: a expertise afina extraordinariamente o 'template' de busca para padrões esperados (nódulos), mas justamente esse filtro top-down rigoroso mantém especialistas vulneráveis a achados incidentais totalmente inesperados, mesmo fixando a fóvea sobre eles."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e25",
      difficulty: "dificil",
      question: "Na ciência cognitiva do 'debiasing' (mitigação de vieses — Fischhoff, 1982; Larrick, 2004; Kahneman, Sibony & Sunstein, 2021), qual estratégia mostra consistentemente maior eficácia prática contra o excesso de confiança e o viés de confirmação em decisões clínicas ou organizacionais?",
      options: [
        "Apenas ler uma lista com o nome de 50 vieses cognitivos antes da reunião, o que neutraliza automaticamente o Sistema 1.",
        "Confiar exclusivamente na intuição de especialistas experientes sem checklists nem segunda opinião independente.",
        "Aumentar a pressão de tempo e recompensas financeiras para forçar decisões intuitivas ainda mais rápidas.",
        "Estruturar o processo decisório com 'considere o oposto' (consider-the-opposite), análise pré-mortem (Gary Klein), avaliações independentes prévias e critérios padronizados."
      ],
      correctIndex: 3,
      explanation: "Simplesmente conhecer o nome de um viés tem efeito muito fraco devido ao ponto cego do viés (Pronin). Revisões de Larrick (2004), Soll, Milkman e Payne (2015) e Kahneman, Sibony e Sunstein ('Ruído', 2021) mostram que intervenções estruturais — buscar ativamente razões contrárias ('considere o oposto'), exercício pré-mortem de Gary Klein, julgamentos independentes antes da discussão e listas de verificação — produzem redução real de vieses e ruído."
    },
    {
      id: "ppb-problema-vieses-esquecimento-e26",
      difficulty: "dificil",
      question: "Na psicologia experimental das falsas memórias, qual distinção funcional explica o 'efeito de conformidade mnêmica' (memory conformity ou contágio social da memória — Henry Roediger, Michelle Meade & Bergman, 2001; Fiona Gabbert et al., 2003)?",
      options: [
        "Testemunhas apenas fingem concordar socialmente por educação, mas nunca incorporam detalhes falsos à própria memória real.",
        "Discutir um evento entre duas testemunhas elimina sempre os erros de ambas, gerando um relato combinado 100% preciso.",
        "Ouvir o relato incorreto de um co-observador pode contaminar genuinamente a lembrança da testemunha por erro de monitoramento da fonte, gerando relatos falsos confiantes mesmo quando testada sozinha depois.",
        "O contágio social da memória ocorre somente quando o co-observador é um entrevistador policial desconhecido, nunca entre amigos ou familiares."
      ],
      correctIndex: 2,
      explanation: "Roediger, Meade e Bergman (2001) e Gabbert, Memon e Allan (2003) provaram que co-testemunhas que conversam entre si frequentemente incorporam detalhes errôneos relatados pelo parceiro como se tivessem presenciado pessoalmente (contágio social da memória — mais de 70% em certos paradigmas de Gabbert). Por isso protocolos forenses recomendam separar testemunhas antes da tomada de depoimento."
    }
  ]);

  // =========================================================================
  // 8. SONO, RITMOS CIRCADIANOS & CONSCIÊNCIA (32 novas perguntas: 11F / 11M / 10D)
  // =========================================================================
  add("ppb-problema-sono-consciencia", [
    {
      id: "ppb-problema-sono-consciencia-e01",
      difficulty: "facil",
      question: "Na cronobiologia, como se classificam corretamente os ritmos biológicos de acordo com a duração aproximada de seu período?",
      options: [
        "Circadianos (~24h, como o ciclo sono-vigília), ultradianos (<24h, como ciclos de ~90 min) e infradianos (>24h, como o menstrual).",
        "Infradianos (~24h, como a temperatura corporal), circadianos (<24h, como a frequência cardíaca) e ultradianos (>24h, como a migração sazonal).",
        "Ultradianos (~24h, regulados pela pineal), infradianos (<24h, regulados pelo tronco encefálico) e circadianos (anuais ou plurianuais).",
        "Circadianos (apenas noturnos), ultradianos (exclusivos da infância) e infradianos (presentes somente em espécies que hibernam)."
      ],
      correctIndex: 0,
      explanation: "A cronobiologia (Franz Halberg; Jürgen Aschoff) classifica ritmos biológicos em circadianos ('cerca de um dia', ~24h), ultradianos (mais de um ciclo por dia, como os ciclos de sono de ~90 minutos e a secreção pulsátil hormonal) e infradianos (período superior a 24h, como ciclos menstruais e ritmos circanuais)."
    },
    {
      id: "ppb-problema-sono-consciencia-e02",
      difficulty: "facil",
      question: "Na terminologia cunhada pelo cronobiólogo alemão Jürgen Aschoff, qual é a definição e qual é o exemplo mais potente de um 'zeitgeber' (doador de tempo)?",
      options: [
        "Um neurotransmissor inibitório endógeno acumulado no encéfalo durante a vigília, cujo exemplo principal é a adenosina.",
        "Uma pista ambiental que sincroniza o relógio biológico ao ciclo de 24h, sendo a luz solar o principal exemplo.",
        "Um estágio breve de sono superficial que impede despertares precoces, exemplificado pelos fusos do estágio N2.",
        "Um dispositivo de polissonografia portátil empregado para medir ondas delta em laboratório, exemplificado pelo actígrafo."
      ],
      correctIndex: 1,
      explanation: "Como o relógio circadiano endógeno humano tem período livre ligeiramente diferente de 24h (~24,2h), ele depende diariamente de zeitgebers — pistas externas de sincronização (entrainment). A exposição à luz natural (especialmente pela manhã) é o zeitgeber primário, complementado por horários regulares de refeições, atividade física e rotina social."
    },
    {
      id: "ppb-problema-sono-consciencia-e03",
      difficulty: "facil",
      question: "Em um registro eletroencefalográfico (EEG) de um adulto acordado, qual diferença distingue as ondas beta das ondas alfa?",
      options: [
        "Ondas beta são lentas de altíssima amplitude durante o sono profundo; ondas alfa surgem apenas durante pesadelos REM.",
        "Ondas beta ocorrem exclusivamente de olhos fechados no córtex occipital; ondas alfa predominam em cálculos mentais intensos.",
        "Ondas beta (13–30 Hz) marcam a vigília alerta ativa; ondas alfa (8–12 Hz) marcam a vigília calma de olhos fechados.",
        "Ondas beta indicam comprometimento metabólico severo em coma; ondas alfa indicam ausência completa de atividade cortical."
      ],
      correctIndex: 2,
      explanation: "No EEG clássico (descrito pioneiramente por Hans Berger), a vigília atenta e engajada apresenta atividade dessincronizada de baixa voltagem e alta frequência (ritmo beta, 13–30 Hz). Quando a pessoa fecha os olhos em repouso relaxado, emerge um ritmo regular e mais sincronizado nas regiões occipitoparietais: as ondas alfa (8–12 Hz)."
    },
    {
      id: "ppb-problema-sono-consciencia-e04",
      difficulty: "facil",
      question: "Logo ao adormecer, muitas pessoas experimentam breves imagens vívidas fragmentadas (alucinações hipnagógicas) e um sobressalto muscular súbito acompanhado da sensação de cair (espasmos hípnicos). Em qual estágio esses fenômenos tipicamente ocorrem?",
      options: [
        "No estágio N3 de ondas lentas, quando o limiar auditivo para despertar encontra-se no nível mais alto da noite.",
        "No sono REM avançado da madrugada, logo após o desaparecimento completo da atonia dos membros inferiores.",
        "Na vigília plena sob ritmo beta contínuo, antes mesmo da redução do ritmo alfa occipital ao fechar os olhos.",
        "No estágio N1 do sono NREM, transição breve (~5% da noite) marcada por ondas teta lentas e fácil despertar."
      ],
      correctIndex: 3,
      explanation: "O estágio N1 é a porta de entrada leve do sono (substituição do ritmo alfa por ondas teta de 4–7 Hz e movimentos oculares lentos). Nessa transição, são comuns e benignos os abalos mioclônicos do adormecimento (espasmos hípnicos) e as percepções sensoriais breves chamadas fenômenos hipnagógicos."
    },
    {
      id: "ppb-problema-sono-consciencia-e05",
      difficulty: "facil",
      question: "O que a psicologia biológica e a cronobiologia demonstram sobre os cronotipos humanos (matutino/'cotovia', intermediário e vespertino/'coruja')?",
      options: [
        "Refletem variações biológicas reais de base genética e etária nos horários ideais de sono, não mera falta de disciplina.",
        "Resultam exclusivamente de maus hábitos de lazer adquiridos na vida adulta, podendo ser apagados em 48 horas por força de vontade.",
        "Indicam necessariamente transtorno de insônia crônica em qualquer indivíduo com preferência natural por dormir após as 23 horas.",
        "Permanecem rigorosamente imutáveis do nascimento até a velhice, sem sofrer deslocamento na adolescência ou no envelhecimento."
      ],
      correctIndex: 0,
      explanation: "Estudos genéticos e populacionais (Till Roenneberg; Horne & Östberg) mostram que o cronotipo tem herdabilidade significativa (~40–50%) e muda previsivelmente ao longo da vida (mais matutino na infância, deslocamento vespertino na adolescência/início da vida adulta e retorno progressivo à matutinidade no envelhecimento)."
    },
    {
      id: "ppb-problema-sono-consciencia-e06",
      difficulty: "facil",
      question: "Entre as recomendações de higiene do sono respaldadas pela medicina comportamental do sono, qual prática contribui de forma mais consistente para estabilizar o ciclo sono-vigília?",
      options: [
        "Variar o horário de acordar em mais de quatro horas nos fins de semana e realizar exercícios extenuantes minutos antes de deitar.",
        "Manter horário regular ao acordar, tomar luz natural pela manhã, evitar telas à noite e dormir em quarto escuro e fresco.",
        "Permanecer acordado na cama olhando o relógio por horas até sentir sono e consumir doses moderadas de álcool para adormecer rápido.",
        "Tirar cochilos longos de duas horas no fim da tarde e manter iluminação branca intensa no quarto até o instante de dormir."
      ],
      correctIndex: 1,
      explanation: "A regularidade do horário de acordar combinada à luz natural matinal ancora o relógio circadiano, enquanto ambiente escuro, silencioso e ameno (~18–20 °C), redução da luz azul noturna e limitação de estimulantes tardios protegem tanto a secreção de melatonina quanto o Processo S."
    },
    {
      id: "ppb-problema-sono-consciencia-e07",
      difficulty: "facil",
      question: "Muitas pessoas usam bebidas alcoólicas à noite acreditando que 'melhoram o sono'. O que registros polissonográficos demonstram sobre o efeito real do álcool na arquitetura noturna?",
      options: [
        "O álcool aumenta substancialmente a proporção de sono REM e elimina os microdespertares durante toda a madrugada.",
        "O álcool prolonga o sono profundo N3 contínuo até o amanhecer, potencializando a consolidação de memórias declarativas.",
        "Age como sedativo inicial que acelera o adormecer, mas fragmenta a segunda metade da noite e suprime o sono REM.",
        "O álcool não exerce nenhum efeito mensurável sobre os estágios do EEG, alterando apenas o relato subjetivo de cansaço."
      ],
      correctIndex: 2,
      explanation: "Estudos polissonográficos (Ebrahim et al., 2013) mostram que o álcool age inicialmente via GABA encurtando o tempo para adormecer, mas à medida que é metabolizado gera efeito rebote simpático: despertares frequentes na segunda metade da noite, piora do ronco/apneia e marcada supressão do sono REM, prejudicando memória e recuperação."
    },
    {
      id: "ppb-problema-sono-consciencia-e08",
      difficulty: "facil",
      question: "Um motorista privado de sono segue em uma rodovia reta à noite e, por 4 segundos, fecha os olhos e perde toda resposta a estímulos externos sem sequer perceber depois que adormeceu. Como se denomina esse fenômeno?",
      options: [
        "Paralisia do sono isolada, causada pela invasão súbita da atonia muscular sobre a vigília preservada.",
        "Sonho lúcido breve, no qual o indivíduo controla voluntariamente a trajetória visual mantendo consciência plena.",
        "Inércia do sono prolongada, provocada pela transição lenta entre o despertar matinal e o alerta vespertino.",
        "Microssono, intrusão involuntária de sono por segundos durante a vigília sob alta pressão homeostática."
      ],
      correctIndex: 3,
      explanation: "Os microssonos são episódios breves (de frações de segundo a ~15 segundos) em que o cérebro sob privação severa de sono desliga momentaneamente a responsividade sensorial e entra em atividade teta/delta — muitas vezes sem consciência do sujeito, representando uma das principais causas de acidentes graves de trânsito e trabalho."
    },
    {
      id: "ppb-problema-sono-consciencia-e09",
      difficulty: "facil",
      question: "Ao ser acordada abruptamente pelo despertador durante o sono profundo N3, uma pessoa apresenta confusão transitória, raciocínio lento e coordenação reduzida nos primeiros 15 a 30 minutos. Esse estado fisiológico é chamado de:",
      options: [
        "Inércia do sono, fase breve de baixo desempenho cognitivo e motor logo após despertar abruptamente.",
        "Débito crônico de REM, caracterizado pela ausência definitiva de ondas alfa durante todo o dia seguinte.",
        "Cataplexia matinal, provocada pela perda súbita de tônus postural desencadeada por emoções positivas.",
        "Jet lag social agudo, decorrente exclusivamente de viagens aéreas que cruzam múltiplos fusos horários."
      ],
      correctIndex: 0,
      explanation: "A inércia do sono é a transição fisiológica entre sono e vigília plena — mais intensa quando o despertar ocorre durante o sono de ondas lentas (N3) ou em situação de privação prévia. Estudos de neuroimagem mostram que o córtex pré-frontal demora vários minutos após o despertar para retomar níveis basais de fluxo sanguíneo e conectividade."
    },
    {
      id: "ppb-problema-sono-consciencia-e10",
      difficulty: "facil",
      question: "Qual distinção clínica fundamental separa os terrores noturnos e o sonambulismo dos pesadelos comuns?",
      options: [
        "Terrores noturnos ocorrem no sono REM com lembrança minuciosa do enredo; pesadelos ocorrem no N3 com amnésia total.",
        "Terrores noturnos e sonambulismo ocorrem no sono N3 (início da noite, com amnésia); pesadelos ocorrem no REM (lembrança vívida).",
        "Ambos os fenômenos ocorrem exclusivamente no estágio N1 do adormecimento e indicam necessariamente epilepsia do lobo temporal.",
        "Pesadelos envolvem caminhar pela casa com ativação motora completa, enquanto no sonambulismo há atonia muscular total."
      ],
      correctIndex: 1,
      explanation: "Sonambulismo e terror noturno são distúrbios parciais do despertar do sono N3 (primeira metade da noite): a criança ou adulto exibe intensa ativação autonômica/motora, difícil consolo e amnésia pela manhã. Já os pesadelos ocorrem no sono REM (segunda metade da noite), com preservação da atonia muscular, despertar lúcido e memória detalhada do conteúdo angustiante."
    },
    {
      id: "ppb-problema-sono-consciencia-e11",
      difficulty: "facil",
      question: "No estudo influente de Drew Dawson e Kathryn Reid (1997, Nature) comparando privação aguda de sono e intoxicação alcoólica sobre o desempenho psicomotor, qual equivalência empírica foi encontrada?",
      options: [
        "Permanecer 24 horas acordado não gera queda mensurável de tempo de reação em adultos jovens saudáveis.",
        "Apenas após 72 horas sem dormir o desempenho motor iguala os efeitos leves de uma única taça de vinho.",
        "Ficar 17 a 19 horas acordado gera déficit psicomotor semelhante a ~0,05% de álcool no sangue (~24h aproxima-se de 0,10%).",
        "O álcool prejudica somente a memória verbal, enquanto a privação de sono afeta exclusivamente a visão de cores."
      ],
      correctIndex: 2,
      explanation: "Dawson e Reid (1997) quantificaram o risco ocupacional e viário da vigília prolongada: após 17–19 horas contínuas acordado, a queda na coordenação visomotora e na velocidade de reação equivale a uma concentração alcoólica sanguínea de 0,05% (limite legal de embriaguez em vários países), agravando-se ainda mais após 24 horas (~0,10%)."
    },
    {
      id: "ppb-problema-sono-consciencia-e12",
      difficulty: "medio",
      question: "Qual mecanismo fotorreceptor explica por que a exposição noturna a telas ricas em luz azul (~460–480 nm) suprime a melatonina de maneira desproporcional e por que certas pessoas totalmente cegas ainda mantêm sincronização circadiana?",
      options: [
        "Os bastonetes periféricos captam apenas infravermelho noturno e enviam sinais diretos para a glândula pineal via nervo vago.",
        "Os cones vermelhos da fóvea transformam diretamente a luz azul em cortisol circulante na corrente sanguínea retiniana.",
        "O cristalino humano filtra toda a luz amarela e transmite exclusivamente frequências sonoras ao hipotálamo posterior.",
        "Células ganglionares com melanopsina (ipRGCs) respondem à luz azul e enviam sinais ao NSQ via trato retino-hipotalâmico."
      ],
      correctIndex: 3,
      explanation: "Descobertas no início dos anos 2000 (Berson, Hattar, Provencio), as ipRGCs expressam o fotopigmento melanopsina (pico em ~480 nm) e constituem uma via não formadora de imagem diretamente ligada ao NSQ. Mesmo quando cones e bastonetes degeneram (cegueira visual), se as ipRGCs estiverem intactas, o sujeito ainda sincroniza seu ritmo circadiano à luz."
    },
    {
      id: "ppb-problema-sono-consciencia-e13",
      difficulty: "medio",
      question: "De acordo com a Curva de Resposta de Fase (Phase Response Curve — PRC) à luz humana em relação ao ponto mínimo de temperatura corporal central (nadir térmico, ~2h antes do despertar habitual), qual é o efeito direcional da luz forte?",
      options: [
        "Luz intensa antes do nadir térmico atrasa a fase circadiana; luz logo após o nadir (pela manhã) adianta a fase.",
        "Luz intensa antes do nadir térmico adianta drasticamente o relógio biológico; luz matinal após o nadir atrasa o início do sono.",
        "A luz exerce exatamente o mesmo efeito de avanço de fase em qualquer hora das 24 horas, independentemente do nadir térmico.",
        "Apenas luz aplicada exatamente ao meio-dia solar é capaz de deslocar a fase do núcleo supraquiasmático em seres humanos."
      ],
      correctIndex: 0,
      explanation: "A Curva de Resposta de Fase (Czeisler; Khalsa et al., 2003) é a base da cronoterapia: luz brilhante à noite/início da madrugada (antes do nadir de temperatura) empurra o relógio para mais tarde (atraso de fase — útil no avanço excessivo), enquanto luz matinal (após o nadir) puxa o relógio para mais cedo (avanço de fase — essencial no atraso de fase de vespertinos extremos)."
    },
    {
      id: "ppb-problema-sono-consciencia-e14",
      difficulty: "medio",
      question: "Em viagens aéreas transmeridianas que cruzam múltiplos fusos horários, por que o jet lag costuma ser fisiologicamente mais severo e demorado ao voar para LESTE do que para OESTE?",
      options: [
        "Porque o campo magnético terrestre inverte o potencial de membrana dos neurônios hipotalâmicos apenas na direção leste.",
        "Voar para leste exige adiantar a fase circadiana, o que contraria o período endógeno humano médio maior que 24h (~24,2h).",
        "Porque voos para oeste nunca alteram o horário da secreção de melatonina nem da temperatura corporal central.",
        "Porque voar para oeste elimina o estágio N3 na primeira noite e acelera artificialmente o acúmulo de cortisol diurno."
      ],
      correctIndex: 1,
      explanation: "Como o relógio endógeno humano possui tendência natural a correr ligeiramente mais lento que 24 horas (~24,2h), atrasar a fase (dormir mais tarde ao voar para oeste) acompanha a inclinação natural do oscilador (~1,5h de ajuste/dia), enquanto adiantar a fase (voar para leste) vai contra essa deriva (~1h/dia), prolongando a dessincronização interna."
    },
    {
      id: "ppb-problema-sono-consciencia-e15",
      difficulty: "medio",
      question: "Como se transforma normativamente a arquitetura do sono humano ao longo do desenvolvimento, do recém-nascido ao envelhecimento saudável (Ohayon et al., 2004)?",
      options: [
        "Recém-nascidos não apresentam sono REM; o percentual de sono profundo N3 cresce continuamente dos 20 aos 80 anos de idade.",
        "A proporção de N3 e REM permanece estritamente constante desde o primeiro mês de vida até a nona década, mudando apenas o horário de deitar.",
        "Bebês têm ~50% de REM; adolescentes atrasam a fase; idosos têm menos N3, maior fragmentação e avanço de fase.",
        "Idosos saudáveis deixam de precisar de sono restaurador e apresentam sono contínuo mais profundo e consolidado que jovens adultos."
      ],
      correctIndex: 2,
      explanation: "A metanálise clássica de Ohayon et al. (2004) mapeou a ontogênese do sono: alta proporção de sono ativo/REM em bebês (crucial à maturação sináptica), atraso de fase puberal na adolescência e, com o envelhecimento, redução gradual das ondas lentas (N3), menor eficiência do sono, despertares mais frequentes e tendência ao avanço de fase — sem significar que idosos não precisem dormir bem."
    },
    {
      id: "ppb-problema-sono-consciencia-e16",
      difficulty: "medio",
      question: "Em protocolos experimentais de privação seletiva de sono REM (acordando o participante toda vez que inicia o estágio REM), o que se observa na primeira noite livre de recuperação?",
      options: [
        "Desaparecimento prolongado do sono REM por vários dias, demonstrando que o estágio não possui regulação homeostática.",
        "Substituição permanente do sono REM pelo estágio N1, sem alteração na latência ou na duração dos sonhos.",
        "Melhora imediata da memória emocional e da criatividade devido ao descanso contínuo exclusivo em estágio N2.",
        "Efeito rebote de REM (REM rebound): entrada mais rápida e aumento expressivo na duração e densidade do sono REM."
      ],
      correctIndex: 3,
      explanation: "Descrito desde os experimentos pioneiros de William Dement (1960), o rebote de REM comprova que o sono REM também está sob controle homeostático rigoroso: após privação seletiva (ou retirada de fármacos/álcool supressores de REM), o cérebro compensa entrando mais cedo em REM e ampliando sua proporção, com sonhos frequentemente mais intensos."
    },
    {
      id: "ppb-problema-sono-consciencia-e17",
      difficulty: "medio",
      question: "Qual intervenção é recomendada por diretrizes internacionais (AASM e American College of Physicians) como tratamento de primeira linha para o transtorno de insônia crônica em adultos, e quais componentes centrais ela integra?",
      options: [
        "Terapia Cognitivo-Comportamental para Insônia (TCC-I), unindo controle de estímulos, restrição de cama e reestruturação.",
        "Uso contínuo e isolado de benzodiazepínicos por prazo indeterminado, evitando qualquer mudança nos horários de permanecer acordado na cama.",
        "Suplementação em altas doses de cafeína vespertina associada à extensão forçada do tempo deitado na cama para 11 horas diárias.",
        "Psicanálise clássica focada exclusivamente na interpretação simbólica de sonhos sem manejo comportamental do ciclo sono-vigília."
      ],
      correctIndex: 0,
      explanation: "A TCC-I (CBT-I) apresenta eficácia igual no curto prazo e superior no longo prazo aos hipnóticos, sem dependência ou tolerância. Seus pilares baseados em evidências incluem controle de estímulos (Richard Bootzin — reassociar cama a sono, não a vigília frustrada), restrição de sono (Arthur Spielman — consolidar eficiência elevando o Processo S) e manejo de crenças disfuncionais sobre o sono."
    },
    {
      id: "ppb-problema-sono-consciencia-e18",
      difficulty: "medio",
      question: "No Transtorno Comportamental do Sono REM (RBD — descrito por Carlos Schenck e Mark Mahowald), um adulto mais velho grita, gesticula e desfere socos durante sonhos vívidos. Qual é o mecanismo fisiopatológico e a relevância neurológica desse quadro?",
      options: [
        "Decorre de excesso de ondas delta no estágio N3 e constitui sempre um fenômeno infantil benigno sem significado neurológico.",
        "Falha da atonia muscular do REM no tronco encefálico, atuando como marcador prodrômico de sinucleinopatias (ex.: Parkinson).",
        "Origina-se de consumo excessivo de melatonina exógena e desaparece definitivamente após uma única sessão de higiene do sono.",
        "Representa uma forma leve de paralisia do sono na qual o paciente permanece completamente imóvel enquanto sonha acordado."
      ],
      correctIndex: 1,
      explanation: "No RBD, núcleos pontinos/bulbares que normalmente inibem motoneurônios durante o REM falham, permitindo que o paciente 'atue' fisicamente seus sonhos (risco de lesões em si e no parceiro). Estudos longitudinais mostram que a maioria dos casos idiopáticos em adultos mais velhos converte-se, anos depois, em alfa-sinucleinopatias (Parkinson, Demência por Corpos de Lewy ou Atrofia de Múltiplos Sistemas)."
    },
    {
      id: "ppb-problema-sono-consciencia-e19",
      difficulty: "medio",
      question: "Qual combinação clínica e neurobiológica caracteriza a narcolepsia tipo 1 (narcolepsia com cataplexia)?",
      options: [
        "Hiperprodução hipotalâmica de melatonina causando insônia total por semanas sem episódios diurnos de sono.",
        "Degeneração isolada do córtex occipital gerando cegueira noturna e ausência permanente de ondas alfa.",
        "Perda de neurônios de orexina/hipocretina, gerando sonolência diurna extrema, cataplexia emocional e intrusões de REM.",
        "Obstrução mecânica intermitente das vias aéreas superiores provocando despertares repetidos exclusivamente na posição supina."
      ],
      correctIndex: 2,
      explanation: "Na narcolepsia tipo 1, ocorre perda seletiva (provavelmente autoimune) dos neurônios produtores de orexina/hipocretina no hipotálamo lateral. Como esse neuropeptídeo estabiliza a fronteira sono-vigília, o paciente sofre invasões súbitas de sono REM na vigília (SOREMPs, alucinações hipnagógicas, paralisia do sono) e cataplexia (perda súbita de tônus muscular com consciência preservada, tipicamente ao rir)."
    },
    {
      id: "ppb-problema-sono-consciencia-e20",
      difficulty: "medio",
      question: "Como Stephen LaBerge e colaboradores (anos 1980) comprovaram objetivamente em laboratório de polissonografia a existência do 'sonho lúcido', e qual padrão neurofuncional o diferencia do sono REM comum?",
      options: [
        "Demonstraram que o sonho lúcido ocorre na verdade em vigília plena de olhos fechados, com ritmo beta e tônus muscular preservado.",
        "Provaram que durante o sonho lúcido o EEG exibe apenas ondas delta contínuas e silenciamento total do córtex frontal.",
        "Basearam-se unicamente em relatos escritos semanas depois do sono, pois nenhum sinal fisiológico pôde ser medido durante o REM.",
        "Sinais oculares pré-combinados no EOG durante sono REM inequívoco, ligados à reativação do córtex pré-frontal dorsolateral."
      ],
      correctIndex: 3,
      explanation: "Como os músculos oculares escapam à atonia do REM, LaBerge (1981) — e Keith Hearne independentemente — validou o sonho lúcido por sequências voluntárias de movimentos oculares combinadas antes de dormir e registradas no EOG durante sono REM inequívoco. Estudos posteriores (Voss; Dresler et al., 2012) ligaram essa metacognição onírica à reativação de redes frontoparietais (como o DLPFC), geralmente suprimidas no REM comum."
    },
    {
      id: "ppb-problema-sono-consciencia-e21",
      difficulty: "medio",
      question: "Ao comparar a Hipótese de Ativação-Síntese (Allan Hobson & Robert McCarley, 1977) com a Teoria Neurocognitiva/da Continuidade dos Sonhos (G. William Domhoff), qual contraste conceitual resume suas ênfases?",
      options: [
        "Ativação-Síntese foca sinais ascendentes do tronco sintetizados pelo córtex; Domhoff foca redes corticais (DMN) e continuidade.",
        "Ambas concordam integralmente com a hipótese psicanalítica de que todo sonho é obrigatoriamente censura disfarçada de desejos sexuais infantis.",
        "Ativação-Síntese defende que sonhos ocorrem apenas no estágio N3; Domhoff afirma que sonhos são sempre previsões literais de eventos futuros.",
        "Domhoff nega qualquer participação cerebral nos sonhos, enquanto Hobson nega que o tronco encefálico esteja ativo durante o sono REM."
      ],
      correctIndex: 0,
      explanation: "Hobson e McCarley (1977) propuseram que ondas ponto-genículo-occipitais e disparos colinérgicos pontinos no REM ativam o córtex de baixo para cima, que então 'costura' memórias numa narrativa frequentemente bizarra. Já G. William Domhoff e Mark Solms destacam que lesões prosencefálicas (não só pontinas) abolem sonhos e que o conteúdo onírico reflete de forma contínua esquemas, emoções e preocupações cotidianas mediadas pela rede de modo padrão."
    },
    {
      id: "ppb-problema-sono-consciencia-e22",
      difficulty: "medio",
      question: "Por que especialistas em cronobiologia costumam recomendar que um cochilo estratégico vespertino ('power nap') dure cerca de 15 a 20 minutos — evitando durações intermediárias como 45 minutos — e ocorra no início da tarde?",
      options: [
        "Porque 20 minutos garantem completar dois ciclos integrais de sono REM, eliminando a necessidade de dormir naquela noite.",
        "Ficar em N1/N2 evita a inércia do sono típica de despertar em N3, e o horário precoce preserva o Processo S noturno.",
        "Porque cochilos de 45 minutos bloqueiam permanentemente a secreção de melatonina pineal pelas 72 horas seguintes.",
        "Porque o núcleo supraquiasmático impede qualquer entrada em estágio N2 antes das 18 horas em adultos saudáveis."
      ],
      correctIndex: 1,
      explanation: "Um cochilo curto (15–20 min) limita-se aos estágios leves N1 e N2, melhorando vigilância e desempenho sem disparar a intensa inércia do sono típica de despertar no meio de N3 (comum em cochilos de ~40–60 min). Realizá-lo no início da tarde (aproveitando a queda circadiana pós-almoço) evita dissipar excessivamente o Processo S perto da hora de dormir."
    },
    {
      id: "ppb-problema-sono-consciencia-e23",
      difficulty: "dificil",
      question: "O Prêmio Nobel de Fisiologia ou Medicina de 2017 (Jeffrey Hall, Michael Rosbash e Michael Young) premiou a descoberta do mecanismo molecular do relógio circadiano. Como opera essa engrenagem intracelular em mamíferos?",
      options: [
        "Por um único hormônio circulante produzido pelo fígado que liga e desliga passivamente os neurônios apenas quando há luz solar direta sobre a pele.",
        "Por mutações aleatórias diárias no DNA mitocondrial que são reparadas exclusivamente durante os ciclos de sono REM.",
        "Uma alça transcricional-traducional (TTFL) onde CLOCK/BMAL1 ativam PER e CRY, cujas proteínas inibem a própria transcrição em ~24h.",
        "Por contrações mecânicas rítmicas das paredes dos ventrículos cerebrais sincronizadas apenas pela frequência cardíaca de repouso."
      ],
      correctIndex: 2,
      explanation: "A engrenagem molecular circadiana consiste em uma alça autoregulatória de ~24 horas (TTFL): heterodímeros CLOCK:BMAL1 promovem a transcrição dos genes Period (PER) e Cryptochrome (CRY); as proteínas PER e CRY acumulam-se no citoplasma, translocam-se ao núcleo e inibem CLOCK:BMAL1 até serem degradadas, reiniciando o ciclo — presente tanto no NSQ quanto em relógios periféricos por todo o corpo."
    },
    {
      id: "ppb-problema-sono-consciencia-e24",
      difficulty: "dificil",
      question: "Na Hipótese da Homeostase Sináptica (SHY — Giulio Tononi & Chiara Cirelli, 2003, 2014), qual função celular fundamental do sono de ondas lentas explica por que aprender continuamente sem dormir acaba saturando a plasticidade cerebral?",
      options: [
        "A vigília destrói quase todas as sinapses corticais, exigindo que o sono crie milhões de novas conexões aleatórias a cada noite.",
        "O sono desliga inteiramente a plasticidade sináptica para impedir qualquer fortalecimento ou enfraquecimento de conexões aprendidas.",
        "O sono apaga seletivamente apenas memórias antigas da infância para liberar espaço físico no córtex motor primário.",
        "A vigília gera potenciação sináptica custosa; o sono N3 promove downselection global, preservando traços fortes e sinal-ruído."
      ],
      correctIndex: 3,
      explanation: "A SHY (Tononi & Cirelli, Neuron, 2014) propõe que aprender acordado eleva continuamente a força e o tamanho médio das sinapses (custo metabólico e saturação). Durante o sono de ondas lentas, ocorre uma 'seleção redutiva' inteligente (smart downselection): sinapses fracas/ruidosas são reescalonadas para baixo enquanto circuitos fortemente coerentes sobrevivem com melhor relação sinal-ruído, economizando energia e reabrindo a capacidade de aprender no dia seguinte."
    },
    {
      id: "ppb-problema-sono-consciencia-e25",
      difficulty: "dificil",
      question: "No modelo neuroanatômico do 'interruptor flip-flop' do sono-vigília proposto por Clifford Saper e colaboradores (2001, 2005), como o cérebro garante transições rápidas e estáveis entre estar acordado e dormindo?",
      options: [
        "Inibição mútua entre o VLPO (GABA/sono) e núcleos de vigília monoaminérgicos/colinérgicos, com a orexina estabilizando o alerta.",
        "Por ativação simultânea e contínua do VLPO e do locus coeruleus em equilíbrio idêntico durante todas as 24 horas do dia.",
        "Por comando exclusivo do cerebelo anterior, que alterna o tônus muscular independentemente do hipotálamo ou do tronco encefálico.",
        "Pela ação isolada da melatonina sobre o hipocampo dorsal, sem nenhuma participação de circuitos gabaérgicos ou monoaminérgicos."
      ],
      correctIndex: 0,
      explanation: "Saper, Chou e Scammell descreveram uma arquitetura de inibição recíproca ('flip-flop switch'): quando o VLPO dispara, inibe fortemente os centros de alerta (locus coeruleus, núcleos da rafe, núcleo tuberomamilar); quando estes disparam, inibem o VLPO. Os neurônios de orexina/hipocretina reforçam o lado da vigília para evitar oscilações instáveis — explicando por que sua perda na narcolepsia causa transições bruscas e fragmentação."
    },
    {
      id: "ppb-problema-sono-consciencia-e26",
      difficulty: "dificil",
      question: "Na filosofia da mente e na ciência da consciência contemporânea, como se articulam a distinção de David Chalmers (1995) entre 'problemas fáceis' e 'problema difícil' e a distinção de Ned Block entre consciência de acesso e consciência fenomênica?",
      options: [
        "Problemas fáceis dizem respeito exclusivamente a estados de coma profundo; o problema difícil refere-se apenas à velocidade de condução axonal.",
        "Fáceis explicam funções cognitivas (consciência de acesso); o difícil explica por que processos físicos geram qualia (fenomênica).",
        "Chalmers e Block afirmam que não existe nenhuma experiência subjetiva real, reduzindo a consciência a erro linguístico trivial.",
        "Consciência fenomênica refere-se apenas à capacidade verbal de relatar regras matemáticas, enquanto consciência de acesso ocorre só em animais sem linguagem."
      ],
      correctIndex: 1,
      explanation: "Chalmers (1995) chamou de 'problemas fáceis' (não por serem simples, mas por serem atacáveis pelos métodos funcionais padrão da neurociência) explicar integração informacional, atenção e relato verbal (alinhados à consciência de acesso de Ned Block). O 'problema difícil' indaga por que todo esse processamento é acompanhado por um 'como é sentir' em primeira pessoa (consciência fenomênica / qualia)."
    },
    {
      id: "ppb-problema-sono-consciencia-e27",
      difficulty: "dificil",
      question: "Na Teoria do Espaço de Trabalho Neuronal Global (Global Neuronal Workspace Theory — Bernard Baars; Stanislas Dehaene & Jean-Pierre Changeux), qual evento neurofisiológico marca a passagem de um estímulo do processamento subliminar inconsciente para a consciência?",
      options: [
        "O processamento restrito e breve exclusivamente no córtex sensorial primário, sem qualquer propagação a áreas associativas.",
        "A sincronização lenta de ondas delta abaixo de 2 Hz em todo o neocórtex, suprimindo a comunicação entre lobos frontais e parietais.",
        "Uma 'ignição global' não linear que difunde a representação na rede frontoparietal para múltiplos módulos cognitivos.",
        "A transferência do estímulo diretamente do tálamo para o cerebelo posterior, contornando integralmente o córtex pré-frontal."
      ],
      correctIndex: 2,
      explanation: "Na GNWT (Dehaene, Changeux & Naccache), estímulos mascarados ativam áreas sensoriais primárias de modo local e fugaz (processamento inconsciente). Apenas quando atingem limiar suficiente ocorre a 'ignição global' (associada a ondas P3b / reverberação frontoparietal), difundindo a informação no espaço de trabalho global para relato, tomada de decisão e memória de trabalho."
    },
    {
      id: "ppb-problema-sono-consciencia-e28",
      difficulty: "dificil",
      question: "Qual contraste central opõe a Teoria da Informação Integrada (IIT — Giulio Tononi; Christof Koch) à Teoria do Espaço de Trabalho Neuronal Global (GNWT), contraste recentemente testado por colaborações adversariais como o consórcio Cogitate (2023/2025)?",
      options: [
        "A IIT afirma que somente computadores digitais sequenciais têm consciência, enquanto a GNWT afirma que apenas a amígdala gera consciência.",
        "Ambas as teorias localizam a consciência unicamente no tronco encefálico inferior e rejeitam qualquer papel do córtex cerebral.",
        "A GNWT nega a existência de redes frontoparietais, enquanto a IIT defende que a consciência exige obrigatoriamente linguagem verbal articulada.",
        "A IIT liga consciência à informação integrada (Phi) na zona quente posterior; a GNWT foca difusão global e ignição pré-frontal."
      ],
      correctIndex: 3,
      explanation: "A colaboração adversarial Cogitate (Ferrante, Melloni et al., Nature, 2025) colocou previsões rivais da IIT e da GNWT frente a frente com fMRI, MEG e EEG intracraniano: a IIT prevê sustentação contínua do conteúdo consciente na 'zona quente posterior' (córtices occipitoparietotemporais), enquanto a GNWT prevê ignição frontoparietal no início e fim do estímulo — com os resultados desafiando previsões centrais de ambas e impulsionando o refinamento científico."
    },
    {
      id: "ppb-problema-sono-consciencia-e29",
      difficulty: "dificil",
      question: "Além do clássico sono uni-hemisférico observado em golfinhos e aves migratórias, o que estudos de neurofisiologia sobre 'sono local' (Vyazovskiy et al., 2011; Nir et al., 2017) descobriram em mamíferos terrestres e humanos privados de sono?",
      options: [
        "Que o cérebro humano opera estritamente como um bloco binário indivisível: ou 100% dos neurônios estão acordados ou 100% estão dormindo.",
        "Que apenas o hemisfério esquerdo dorme em humanos após privação, mantendo o hemisfério direito plenamente alerta sem lapsos.",
        "Sob privação, grupos corticais isolados entram em ondas lentas locais ('off-states') na vigília, gerando lapsos atencionais.",
        "Que o sono local ocorre exclusivamente no cerebelo durante exercícios físicos intensos e melhora a velocidade de resposta motora."
      ],
      correctIndex: 2,
      explanation: "Vyazovskiy et al. (2011, Nature) em roedores e Nir et al. (2017, Nature Medicine) com registros intracranianos em humanos mostraram que o sono não é apenas global: sob privação, grupos locais de neurônios corticais 'adormecem' brevemente (ondas lentas locais / off-states) enquanto o resto do cérebro parece desperto — explicando mecanisticamente os lapsos cognitivos súbitos da fadiga extrema."
    },
    {
      id: "ppb-problema-sono-consciencia-e30",
      difficulty: "dificil",
      question: "Na hipótese 'Dormir para Esquecer e Dormir para Lembrar' (Sleep to Forget and Sleep to Remember — Matthew Walker & Els van der Helm, 2009), qual característica neuroquímica singular do sono REM favorece a atenuação da carga afetiva de memórias emocionais?",
      options: [
        "A liberação maciça de adrenalina e noradrenalina pelo locus coeruleus durante o REM, amplificando permanentemente o pânico associado à lembrança.",
        "O silenciamento completo da amígdala e do hipocampo no sono REM, impedindo qualquer reativação de memórias autobiográficas.",
        "A substituição da acetilcolina por altas concentrações de cortisol durante o REM, apagando o conteúdo factual do evento vivido.",
        "Reativação amigdaliana-hipocampal quase sem noradrenalina (silêncio do locus coeruleus), reduzindo a carga afetiva da memória."
      ],
      correctIndex: 3,
      explanation: "O sono REM é o único estado em 24 horas no qual o locus coeruleus silencia drasticamente a liberação de noradrenalina enquanto redes límbicas e de memória permanecem altamente ativas (ambiente colinérgico, baixo tônus noradrenérgico). Segundo Walker e van der Helm, isso permite 'terapia noturna' desacoplando a dor visceral da lembrança — processo frequentemente perturbado no TEPT, onde há hiperatividade noradrenérgica noturna e pesadelos recorrentes."
    },
    {
      id: "ppb-problema-sono-consciencia-e31",
      difficulty: "dificil",
      question: "Nos estudos pioneiros de neuroimagem em transtornos graves da consciência após lesão cerebral (Adrian Owen et al., 2006, Science; Monti et al., 2010), o que significa o fenômeno de 'dissociação cognitivo-motora' (consciência encoberta)?",
      options: [
        "Pacientes sem resposta motora à beira do leito modulam redes cerebrais em fMRI/EEG ao cumprir comandos de imaginação mental.",
        "Pacientes em estado de sono profundo N3 respondem verbalmente a perguntas complexas mantendo o córtex auditivo completamente desligado.",
        "Pacientes em síndrome do encarceramento (locked-in) perdem totalmente a consciência fenomênica embora preservem movimentos amplos dos membros superiores.",
        "A fMRI comprovou que 100% dos pacientes em coma profundo mantêm compreensão linguística normal e recuperam-se espontaneamente em uma semana."
      ],
      correctIndex: 0,
      explanation: "Owen et al. (2006) e estudos multicêntricos recentes (Bodien et al., 2024, NEJM) mostraram que uma parcela significativa (~15–25%) de pacientes sem nenhuma resposta motora à beira do leito ativa sistematicamente a área motora suplementar ao imaginar jogar tênis e o giro para-hipocampal ao imaginar caminhar pela casa — revelando consciência preservada ('dissociação cognitivo-motora') com enormes implicações clínicas e éticas."
    },
    {
      id: "ppb-problema-sono-consciencia-e32",
      difficulty: "dificil",
      question: "No protocolo cronobiológico de 'desincronização forçada' (forced desynchrony — Charles Czeisler, Derk-Jan Dijk et al., 1999, Science), voluntários vivem em ciclos artificiais de sono-vigília de 28 horas sob luz fraca controlada. Qual grande descoberta esse paradigma permitiu?",
      options: [
        "Provou que o relógio biológico humano adapta-se instantaneamente a dias de 28 horas e possui período endógeno natural de exatamente 25,5 horas.",
        "Separou os Processos C e S e revelou período circadiano intrínseco humano de ~24,18h, corrigindo antigas estimativas de ~25h.",
        "Demonstrou que a pressão homeostática de sono desaparece completamente quando o voluntário é isolado de relógios de parede e janelas.",
        "Confirmou que o sono REM depende exclusivamente das horas acordado (Processo S), sem nenhuma modulação pelo ritmo circadiano da temperatura."
      ],
      correctIndex: 1,
      explanation: "Antes de Czeisler et al. (1999), experimentos clássicos de isolamento em cavernas/bunkers (Siffre; Aschoff) permitiam aos voluntários acender luz artificial quando queriam, atrasando a fase e gerando a famosa estimativa errônea de ~25 horas. Sob desincronização forçada com luz dim controlada (onde o NSQ não consegue acompanhar o dia de 28h e corre livremente), descobriu-se que o período intrínseco humano é notavelmente preciso (~24,18h, com baixa variabilidade) e que tanto o sono REM quanto o desempenho cognitivo sofrem interação não linear entre Processo S e Processo C."
    }
  ]);
})();
