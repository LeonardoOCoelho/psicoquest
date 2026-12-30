(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. PSICANÁLISE FREUDIANA (20 novas: 7F / 7M / 6D)
  // =========================================================================
  add("psi-teoria-freud", [
    {
      id: "psi-teoria-freud-e01",
      difficulty: "facil",
      question: "Em 'A Interpretação dos Sonhos' (1900), o que Freud denomina 'restos diurnos' na formação do conteúdo onírico?",
      options: [
        "Impressões recentes e muitas vezes banais da vigília que servem de ponto de apoio ao desejo infantil.",
        "Lembranças traumáticas da primeira infância que irrompem no sono sem qualquer disfarce simbólico.",
        "Comandos morais conscientes do Superego que interrompem o sono sempre que surge um conflito.",
        "Sensações musculares involuntárias do repouso que determinam inteiramente o enredo do sonho."
      ],
      correctIndex: 0,
      explanation: "Para Freud ('A Interpretação dos Sonhos', 1900), os restos diurnos são eventos ou preocupações recentes da vigília que funcionam como 'empreiteiros' do sonho, mas só ganham força onírica quando se enlaçam a um desejo inconsciente infantil (o 'capitalista'). Eles não constituem lembranças infantis puras nem mero reflexo muscular."
    },
    {
      id: "psi-teoria-freud-e02",
      difficulty: "facil",
      question: "No trabalho do sonho sistematizado por Freud (1900), qual função desempenha a 'elaboração secundária'?",
      options: [
        "Reunir múltiplos personagens da infância em uma única figura composta cheia de significados latentes.",
        "Conferir ao relato onírico aparência de coerência lógica e sequência narrativa ao aproximar-se da vigília.",
        "Transferir a carga emocional de um desejo proibido para um detalhe periférico e aparentemente neutro.",
        "Bloquear o despertar do sonhador eliminando completamente a ação da censura psíquica durante o sono."
      ],
      correctIndex: 1,
      explanation: "Em 'A Interpretação dos Sonhos' (1900), a elaboração secundária atua na fronteira com a consciência para preencher lacunas e dar fachada compreensível ao material onírico deformado. Fundir personagens corresponde à condensação, e transferir a intensidade afetiva corresponde ao deslocamento."
    },
    {
      id: "psi-teoria-freud-e03",
      difficulty: "facil",
      question: "Em 'Sobre a Psicopatologia da Vida Cotidiana' (1901), o célebre esquecimento do nome do pintor 'Signorelli' permitiu a Freud demonstrar que:",
      options: [
        "O esquecimento de nomes próprios na vida adulta resulta apenas de fadiga cerebral ou distração passageira.",
        "Os lapsos de memória ocorrem exclusivamente em pacientes com quadros graves de neurose obsessiva.",
        "Um esquecimento aparentemente fortuito segue cadeias associativas ligadas a temas recalcados como morte e sexualidade.",
        "A substituição de um nome por outro errado acontece por pura coincidência fonética sem vínculo inconsciente."
      ],
      correctIndex: 2,
      explanation: "Ao autoanalisar o esquecimento de 'Signorelli' (substituído por Botticelli e Boltraffio), Freud (1901) mostrou que associações com 'Herr' (Senhor), Bósnia-Herzegovina, morte e sexualidade motivaram o recalque momentâneo do nome. O episódio tornou-se prova paradigmática do determinismo psíquico no cotidiano."
    },
    {
      id: "psi-teoria-freud-e04",
      difficulty: "facil",
      question: "Em 'As Pulsões e seus Destinos' (1915), quais são os quatro elementos estruturais que compõem toda pulsão (Trieb) segundo Freud?",
      options: [
        "Estímulo externo, reflexo motor, recompensa imediata e extinção fisiológica da excitação.",
        "Condensação, deslocamento, consideração pela figurabilidade e elaboração secundária.",
        "Consciente, Pré-consciente, Inconsciente dinâmico e barreira de censura moral.",
        "Pressão (Drang), meta (Ziel), objeto (Objekt) e fonte (Quelle) somática excitável."
      ],
      correctIndex: 3,
      explanation: "No ensaio metapsicológico de 1915, Freud decompõe a pulsão em pressão (força constante), meta (satisfação pela redução da tensão na fonte), objeto (elemento mais variável pelo qual atinge a meta) e fonte (processo somático numa zona erógena). Os demais conjuntos referem-se ao trabalho do sonho ou à primeira tópica."
    },
    {
      id: "psi-teoria-freud-e05",
      difficulty: "facil",
      question: "O que significa afirmar, nos 'Três Ensaios sobre a Teoria da Sexualidade' (1905), que a pulsão sexual infantil surge inicialmente 'por apoio' (anaclise)?",
      options: [
        "Que o prazer erógeno desponta apoiado em funções vitais de autoconservação, como a alimentação, autonomizando-se depois.",
        "Que a sexualidade infantil depende do apoio pedagógico dos pais na escola para ser despertada na fase de latência.",
        "Que a pulsão sexual só encontra satisfação quando apoiada em um parceiro adulto externo após a puberdade.",
        "Que as zonas erógenas permanecem subordinadas permanentemente à necessidade nutricional sem jamais se descolarem dela."
      ],
      correctIndex: 0,
      explanation: "Em 'Três Ensaios' (Freud, 1905), o conceito de apoio (Anlehnung) mostra que o bebê descobre o prazer labial ao mamar para nutrir-se, mas logo busca repetir o prazer da sucção de modo autônomo (chupar o dedo, autoerotismo), descolando a sexualidade da mera função biológica."
    },
    {
      id: "psi-teoria-freud-e06",
      difficulty: "facil",
      question: "Na teoria freudiana das fases psicossexuais, qual transformação define a chegada da 'fase genital' na puberdade?",
      options: [
        "O surgimento da sexualidade humana pela primeira vez após uma infância inteiramente assexuada.",
        "A reorganização das pulsões parciais sob o primado da genitalidade voltada a objetos amorosos exogâmicos.",
        "O desaparecimento definitivo das zonas erógenas pré-genitais e das marcas do Complexo de Édipo.",
        "A substituição completa das pulsões de vida pela compulsão à repetição e pelo isolamento afetivo."
      ],
      correctIndex: 1,
      explanation: "Nos 'Três Ensaios' (Freud, 1905), a puberdade não inaugura a sexualidade, mas reorganiza as pulsões parciais infantis (que persistem no prazer preliminar) sob o primado genital, direcionando a libido para fora do círculo incestuoso familiar (exogamia)."
    },
    {
      id: "psi-teoria-freud-e07",
      difficulty: "facil",
      question: "Na concepção metapsicológica de Freud, o que distingue a 'realidade psíquica' da realidade material ou factual?",
      options: [
        "A realidade psíquica equivale a uma percepção distorcida consciente que se corrige com provas objetivas.",
        "A realidade psíquica refere-se apenas aos acontecimentos historicamente documentados na biografia infantil.",
        "A realidade psíquica abrange desejos e fantasias inconscientes que possuem eficácia clínica equivalente a fatos reais.",
        "A realidade psíquica existe somente em estados de sono profundo, perdendo efeito assim que o sujeito desperta."
      ],
      correctIndex: 2,
      explanation: "Após abandonar a teoria literal da sedução em 1897, Freud ('A Interpretação dos Sonhos', 1900; 'Conferências Introdutórias', 1917) consolidou a noção de realidade psíquica: no inconsciente, fantasias e desejos produzem sintomas e sofrimento tão efetivos quanto eventos materiais."
    },
    {
      id: "psi-teoria-freud-e08",
      difficulty: "medio",
      question: "Na análise freudiana do trabalho do sonho (1900), em que consiste a 'consideração pela figurabilidade' (Darstellbarkeit)?",
      options: [
        "Na organização lógica dos eventos oníricos ao despertar para eliminar contradições cronológicas.",
        "Na censura moral imposta pelo Superego que impede o paciente de relatar o sonho na sessão.",
        "Na substituição do desejo infantil por um trauma recente vivido nas vinte e quatro horas anteriores.",
        "Na seleção e tradução de pensamentos abstratos em imagens visuais concretas capazes de serem encenadas."
      ],
      correctIndex: 3,
      explanation: "Em 'A Interpretação dos Sonhos' (1900), Freud explica que o sonho precisa 'mostrar em cena' o que nos pensamentos latentes eram relações lógicas ou verbais; a consideração pela figurabilidade favorece palavras e cenas plásticas convertíveis em imagens sensoriais."
    },
    {
      id: "psi-teoria-freud-e09",
      difficulty: "medio",
      question: "Um paciente lembra com nitidez extraordinária de uma tarde banal na infância em que colheu flores amarelas no quintal, mas nada recorda de um conflito familiar grave ocorrido naquele mesmo mês. Em 1899, Freud denominou esse fenômeno:",
      options: [
        "Lembrança encobridora, formada por deslocamento entre uma cena insignificante e um conteúdo afetivo recalcado.",
        "Ato falho motor, produzido pela interferência momentânea do sistema Pré-consciente sobre a memória recente.",
        "Elaboração secundária desperta, criada para dar coerência narrativa a um sonho de angústia mal lembrado.",
        "Regressão formal, na qual pensamentos abstratos da idade adulta retornam ao modo alucinatório primário."
      ],
      correctIndex: 0,
      explanation: "No ensaio 'Lembranças Encobridoras' (Freud, 1899), memórias infantis vividamente preservadas apesar de parecerem triviais funcionam como formações de compromisso: conservam por deslocamento e associação o traço de conflitos ou fantasias sexualizadas submetidas ao recalque."
    },
    {
      id: "psi-teoria-freud-e10",
      difficulty: "medio",
      question: "Em 'Introdução ao Narcisismo' (1914), como Freud diferencia o narcisismo primário do narcisismo secundário?",
      options: [
        "O primário é uma psicopatologia grave da idade adulta; o secundário é o estado normal de autoerotismo fetal.",
        "O primário marca o investimento libidinal constitutivo do Eu nascente; o secundário decorre do retorno da libido dos objetos ao Eu.",
        "O primário surge após o Complexo de Édipo pela formação do Superego; o secundário antecede a fase oral.",
        "O primário envolve apenas pulsões de morte desfusionadas; o secundário expressa a sublimação cultural madura."
      ],
      correctIndex: 1,
      explanation: "Em 'Introdução ao Narcisismo' (1914), Freud postula uma 'nova ação psíquica' que unifica as pulsões autoeróticas constituindo o Eu (narcisismo primário). Quando a libido anteriormente dirigida a objetos externos é recolhida de volta para o Eu — como no luto, na doença ou na psicose — configura-se o narcisismo secundário."
    },
    {
      id: "psi-teoria-freud-e11",
      difficulty: "medio",
      question: "Na análise freudiana do 'Complexo de Édipo completo' ('O Eu e o Id', 1923), qual é a articulação entre sua forma positiva e sua forma invertida (negativa)?",
      options: [
        "A forma positiva ocorre apenas em meninos e a invertida apenas em meninas, jamais coexistindo no mesmo sujeito.",
        "A forma positiva corresponde à fase oral e a forma invertida corresponde exclusivamente ao período de latência.",
        "Ambas coexistem em graus variáveis na bissexualidade psíquica: amor e rivalidade dirigem-se a ambos os genitores.",
        "A forma invertida representa a recusa psicótica da diferença sexual, ausente no desenvolvimento neurótico comum."
      ],
      correctIndex: 2,
      explanation: "Em 'O Eu e o Id' (1923), Freud mostra que o Édipo simples é apenas uma esquematização: pela bissexualidade constitucional, toda criança vivencia em certa medida a trama completa, combinando desejo e rivalidade tanto em relação à mãe quanto ao pai, o que complexifica as identificações do Superego."
    },
    {
      id: "psi-teoria-freud-e12",
      difficulty: "medio",
      question: "Durante um almoço familiar tenso, um jovem deixa cair e quebrar exatamente a taça herdada de um tio com quem nutre antiga disputa silenciosa, embora costume ser muito cuidadoso. Sob a lente de Freud (1901), esse episódio pode ser investigado como:",
      options: [
        "Uma prova neurológica de dispraxia transitória sem relação possível com o clima afetivo da cena.",
        "Uma sublimação inconsciente da agressividade convertida em gesto estético de reparação simbólica.",
        "Uma formação reativa rígida que busca proteger o patrimônio familiar contra impulsos destrutivos.",
        "Um ato sintomático ou falho (ação desastrada) que dá vazão cifrada a uma moção hostil recalcada."
      ],
      correctIndex: 3,
      explanation: "Em 'Sobre a Psicopatologia da Vida Cotidiana' (1901), Freud inclui equívocos motores, perdas de objetos e 'desastres' aparentemente acidentais entre os atos falhos: uma intenção inconsciente hostil ou autopunitiva aproveita a distração momentânea para realizar-se sem passar pela aprovação consciente."
    },
    {
      id: "psi-teoria-freud-e13",
      difficulty: "medio",
      question: "Em 'As Pulsões e seus Destinos' (1915), além do recalque e da sublimação, quais outros dois destinos pulsionais precoces Freud sistematiza?",
      options: [
        "A reversão a seu contrário (ativo/passivo; amor/ódio) e o retorno em direção ao próprio Eu.",
        "A foraclusão do significante primordial e o desmentido fetichista da percepção da castração.",
        "A condensação metafórica dos traços mnêmicos e o deslocamento metonímico na vigília.",
        "A idealização maníaca do objeto total e a reparação criativa na posição depressiva."
      ],
      correctIndex: 0,
      explanation: "No ensaio de 1915, Freud enumera quatro destinos das pulsões: reversão ao oposto (ex.: sadismo/masoquismo, voyeurismo/exibicionismo), retorno sobre a própria pessoa, recalque e sublimação. Foraclusão e desmentido pertencem a outros quadros estruturais, e condensação/deslocamento são leis do processo primário."
    },
    {
      id: "psi-teoria-freud-e14",
      difficulty: "medio",
      question: "Em 'Introdução ao Narcisismo' (1914), qual distinção Freud traça entre a escolha de objeto por apoio (anaclítica) e a escolha de objeto narcísica?",
      options: [
        "Na escolha por apoio ama-se o que se é; na escolha narcísica ama-se exclusivamente quem protege fisicamente.",
        "Na escolha por apoio ama-se segundo modelos cuidadores (mãe que nutre, pai que protege); na narcísica, segundo traços do próprio Eu.",
        "A escolha por apoio é exclusiva da psicose esquizofrênica; a escolha narcísica caracteriza toda relação adulta madura.",
        "Ambas dependem da extinção definitiva da libido objetal e da fixação permanente no autoerotismo oral."
      ],
      correctIndex: 1,
      explanation: "Em Freud (1914), os dois caminhos coexistem nos seres humanos: o tipo anaclítico busca no parceiro ecos das figuras precoces de cuidado e proteção, enquanto o tipo narcísico ama o que se é, o que se foi, o que se gostaria de ser ou quem foi parte de si mesmo."
    },
    {
      id: "psi-teoria-freud-e15",
      difficulty: "dificil",
      question: "O que designa o conceito freudiano de 'só-depois' ou 'a posteriori' (Nachträglichkeit), central para compreender a temporalidade do trauma e da sexualidade na psicanálise?",
      options: [
        "A ideia linear de que um evento infantil produz imediatamente todo o seu efeito traumático no instante em que ocorre.",
        "O atraso fisiológico entre um estímulo sensorial externo e sua chegada ao sistema Consciente na percepção.",
        "A ressignificação retroativa pela qual um traço precoce só adquire eficácia traumática diante de uma cena posterior.",
        "A regressão cronológica induzida sob hipnose para recuperar sem distorções a cena original da infância."
      ],
      correctIndex: 2,
      explanation: "Presente desde o 'Projeto' (1895) e no caso do Homem dos Lobos (1918), a Nachträglichkeit (ressaltada por Laplanche & Pontalis e Lacan) rompe a causalidade cronológica simples: marcas infantis não integradas são rearranjadas e ganham poder patogênico apenas num segundo tempo, quando o sujeito já possui novas referências sexuais e simbólicas."
    },
    {
      id: "psi-teoria-freud-e16",
      difficulty: "dificil",
      question: "Em 'A Interpretação dos Sonhos' (1900), o que Freud busca indicar ao referir-se ao 'umbigo do sonho'?",
      options: [
        "O ponto mais superficial do conteúdo manifesto que pode ser traduzido rapidamente por símbolos universais.",
        "O desejo consciente do sonhador de manter o sono diante de estímulos físicos como sede ou frio.",
        "A lembrança exata do trauma do nascimento que reaparece literalmente em todos os sonhos de angústia.",
        "O ponto mais obscuro de entrelaçamento associativo onde o sonho assenta no desconhecido e resiste à interpretação total."
      ],
      correctIndex: 3,
      explanation: "Em nota célebre de 'A Interpretação dos Sonhos' (1900), Freud observa que mesmo o sonho mais exaustivamente interpretado conserva um 'umbigo', um nó emaranhado que mergulha no desconhecido e impõe um limite estrutural à decifração completa — raiz do que Freud depois chamará de recalque originário."
    },
    {
      id: "psi-teoria-freud-e17",
      difficulty: "dificil",
      question: "Em 'O Inconsciente' (1915), qual diferenciação metapsicológica Freud estabelece entre 'representação de coisa' (Sachvorstellung) e 'representação de palavra' (Wortvorstellung)?",
      options: [
        "O sistema Inconsciente contém apenas representações de coisa; o Pré-consciente-Consciente liga a representação de coisa à de palavra.",
        "O sistema Inconsciente opera exclusivamente com representações de palavra ordenadas segundo a sintaxe lógica consciente.",
        "A representação de palavra é puramente visual e primária, enquanto a representação de coisa depende da fala escolar.",
        "Na neurose o recalque suprime a representação de coisa mantendo intacta a ligação consciente com a palavra."
      ],
      correctIndex: 0,
      explanation: "Em 'O Inconsciente' (1915), Freud formula que uma representação consciente une a representação de coisa (traços visuais/mnêmicos) à representação de palavra (traços acústicos). O recalque recusa a tradução em palavras, mantendo a ideia como representação de coisa isolada no sistema Ics."
    },
    {
      id: "psi-teoria-freud-e18",
      difficulty: "dificil",
      question: "Ao revisar a teoria da sexualidade feminina ('Algumas Consequências Psíquicas da Distinção Anatômica entre os Sexos', 1925), qual assimetria Freud propõe quanto à relação entre castração e Édipo?",
      options: [
        "Tanto no menino quanto na menina, o complexo de castração encerra imediatamente o Édipo pela mesma via de ameaça.",
        "No menino a angústia de castração tende a dissolver o Édipo; na menina, o complexo de castração impulsiona a entrada no Édipo.",
        "Na menina a dissolução do Édipo independe do vínculo pré-edípico intenso com a mãe, iniciando-se diretamente pelo pai.",
        "Freud concluiu que apenas o menino vivencia a fase fálica, ficando a menina restrita à fase oral até a puberdade."
      ],
      correctIndex: 1,
      explanation: "Nos textos de 1925 e 1931 ('Sexualidade Feminina'), Freud rompe o paralelismo simétrico anterior: destaca o vínculo pré-edípico decisivo da menina com a mãe e propõe que, enquanto no menino a ameaça de castração destrói o Édipo, na menina a percepção da diferença anatômica a conduz ao pai e à trama edípica."
    },
    {
      id: "psi-teoria-freud-e19",
      difficulty: "dificil",
      question: "Como Freud explica os 'sonhos traumáticos' em 'Além do Princípio do Prazer' (1920) sem descartar sua teoria dos sonhos de 1900?",
      options: [
        "Sustenta que sonhos traumáticos realizam de forma direta e prazerosa o desejo masoquista de reviver acidentes.",
        "Conclui que sonhos traumáticos invalidam inteiramente a tese de que sonhos comuns realizam desejos recalcados.",
        "Identifica neles uma exceção ligada à compulsão à repetição, que tenta ligar retroativamente o excesso excitatório.",
        "Atribui os sonhos traumáticos exclusivamente a falhas da elaboração secundária no sistema Pré-consciente."
      ],
      correctIndex: 2,
      explanation: "Em 'Além do Princípio do Prazer' (1920), Freud reconhece que os pesadelos repetitivos das neuroses de guerra não obedecem ao princípio do prazer: operam sob uma função mais originária — a compulsão à repetição — tentando gerar angústia preparatória e ligar psiquicamente o excesso que rompeu o escudo protetor."
    },
    {
      id: "psi-teoria-freud-e20",
      difficulty: "dificil",
      question: "Em 'O Problema Econômico do Masoquismo' (1924), qual correção teórica Freud realiza ao distinguir o Princípio de Nirvana, o Princípio do Prazer e o Princípio da Realidade?",
      options: [
        "Afirma que prazer e redução quantitativa a zero são estritamente idênticos, pois todo aumento de tensão gera desprazer.",
        "Atribui o Princípio de Nirvana exclusivamente ao Ego consciente, deixando o Princípio do Prazer ao Superego.",
        "Elimina o Princípio da Realidade, substituindo-o integralmente pela fusão entre pulsão de morte e ideal do Eu.",
        "Vincula o Princípio de Nirvana à pulsão de morte (tensão zero) e mostra que o prazer envolve também qualidades e ritmos de tensão."
      ],
      correctIndex: 3,
      explanation: "Em 1924, Freud corrige a identificação mecânica entre prazer e tensão zero (notando que a excitação sexual eleva a tensão e é prazerosa): o Princípio de Nirvana pertence à pulsão de morte, sendo modificado por Eros em Princípio do Prazer (ligado a fatores qualitativos e temporais) e pelo mundo externo em Princípio da Realidade."
    }
  ]);

  // =========================================================================
  // 2. PSICANÁLISE LACANIANA (20 novas: 7F / 7M / 6D)
  // =========================================================================
  add("psi-teoria-lacan", [
    {
      id: "psi-teoria-lacan-e01",
      difficulty: "facil",
      question: "Na teoria lacaniana do significante, o que designa a expressão 'ponto de estofo' (point de capiton)?",
      options: [
        "O ponto privilegiado em que significante e significado se atam temporariamente, estancando o deslizamento infinito do sentido.",
        "A imagem corporal fixa capturada pelo bebê no espelho antes da aquisição de qualquer palavra articulada.",
        "O momento cronológico fixo de cinquenta minutos em que o analista encerra todas as sessões clínicas.",
        "A barreira biológica que impede estímulos somáticos externos de alcançarem o córtex perceptivo."
      ],
      correctIndex: 0,
      explanation: "No Seminário 3 (1955-1956) e em 'Subversão do sujeito' ('Escritos', 1966), Lacan usa a metáfora de estofador ('ponto de estofo') para indicar como um significante — exemplarmente o Nome-do-Pai — retroativamente fixa um sentido mínimo na frase e na experiência subjetiva. Sua falta associa-se ao desencadeamento psicótico."
    },
    {
      id: "psi-teoria-lacan-e02",
      difficulty: "facil",
      question: "No ensino de Jacques Lacan, por que o Grande Outro é grafado como 'Outro barrado' (A/) nas formalizações da clínica?",
      options: [
        "Para indicar que a linguagem foi completamente abolida no final do tratamento psicanalítico.",
        "Para assinalar que o Outro é incompleto e marcado pela falta: não há um Outro do Outro que garanta toda verdade.",
        "Para representar a proibição absoluta de o analista pronunciar palavras durante as entrevistas preliminares.",
        "Para designar exclusivamente o semelhante imaginário com quem o Eu rivaliza no Estádio do Espelho."
      ],
      correctIndex: 1,
      explanation: "Em Lacan ('Escritos', 1966; Seminário 6), o A barrado (A/) expressa que o tesouro dos significantes é inconsistente e faltoso: nenhum significante oferece garantia última ao sujeito. É justamente nessa brecha do Outro que o desejo pode emergir."
    },
    {
      id: "psi-teoria-lacan-e03",
      difficulty: "facil",
      question: "Ao articular a teoria das pulsões parciais com o conceito de objeto a, quais são as quatro figuras clássicas do objeto a na obra de Jacques Lacan?",
      options: [
        "Id, Ego, Superego e Ideal do Eu, correspondendo às instâncias da segunda tópica freudiana.",
        "Real, Simbólico, Imaginário e Sinthoma, correspondendo aos quatro elos do nó borromeano.",
        "Seio (oral), fezes (anal), olhar (escópico) e voz (invocante), ligados às bordas pulsionais.",
        "Necessidade, demanda, desejo e amor, correspondendo aos quatro tempos do desenvolvimento afetivo."
      ],
      correctIndex: 2,
      explanation: "No Seminário 10 ('A Angústia', 1962-1963) e no Seminário 11 (1964), Lacan acrescenta aos dois objetos parciais freudianos (seio e fezes) duas inovações decisivas: o olhar e a voz. Todos são objetos separáveis que condensam a perda constitutiva e operam como causa do desejo."
    },
    {
      id: "psi-teoria-lacan-e04",
      difficulty: "facil",
      question: "Na releitura lacaniana do Complexo de Édipo, qual é a distinção fundamental entre 'falo' e 'pênis'?",
      options: [
        "Falo e pênis são rigorosamente sinônimos anatômicos utilizados para descrever a maturação biológica masculina.",
        "O pênis pertence exclusivamente ao registro Simbólico, enquanto o falo restringe-se à anatomia orgânica.",
        "O falo designa apenas a figura real do pai biológico presente no ambiente familiar cotidiano.",
        "O pênis é órgão anatômico, enquanto o falo é significante privilegiado da falta e do desejo para ambos os sexos."
      ],
      correctIndex: 3,
      explanation: "Em 'A significação do falo' ('Escritos', 1966) e no Seminário 5, Lacan descola radicalmente o falo da anatomia: o falo simbólico (Φ) é o significante que designa os efeitos de significado e organiza a partilha diante da falta ('ser' ou 'ter' o falo), implicando homens e mulheres."
    },
    {
      id: "psi-teoria-lacan-e05",
      difficulty: "facil",
      question: "Qual é a função clínica central das 'entrevistas preliminares' antes de iniciar propriamente uma análise de orientação lacaniana?",
      options: [
        "Avaliar a estrutura clínica, instaurar a transferência e produzir a retificação subjetiva implicando o sujeito na queixa.",
        "Aplicar testes projetivos padronizados e formular um diagnóstico descritivo fechado segundo manuais psiquiátricos.",
        "Informar imediatamente ao paciente o sentido inconsciente oculto de todos os seus sintomas desde o primeiro encontro.",
        "Definir um cronograma fixo de doze semanas com metas adaptativas mensuráveis para eliminação do sintoma."
      ],
      correctIndex: 0,
      explanation: "Na clínica lacaniana (Quinet, 'As 4+1 condições da análise'; Lacan, 'Escritos'), as entrevistas preliminares cumprem três funções articuladas: sintomal (transformar queixa em sintoma analítico), diagnóstica (orientar a direção do tratamento frente à estrutura) e transferencial (instalar o Sujeito Suposto Saber)."
    },
    {
      id: "psi-teoria-lacan-e06",
      difficulty: "facil",
      question: "No esquema lacaniano da comunicação, o que expressa a distinção entre 'fala vazia' e 'fala plena' formulada no Discurso de Roma (1953)?",
      options: [
        "A fala vazia é o silêncio total na sessão; a fala plena ocorre apenas quando o paciente grita ou chora intensamente.",
        "A fala vazia repete justificativas imaginárias do Eu; a fala plena engaja o sujeito em sua verdade simbólica e o transforma.",
        "A fala vazia usa vocabulário cotidiano simples; a fala plena utiliza terminologia acadêmica psicanalítica precisa.",
        "A fala vazia é exclusiva das estruturas psicóticas; a fala plena ocorre espontaneamente em todo diálogo social."
      ],
      correctIndex: 1,
      explanation: "Em 'Função e campo da fala e da linguagem' (Lacan, 1953/1966), a fala vazia mantém o sujeito alienado nos clichês e racionalizações do Eu (moi), falando de si como objeto externo; já a fala plena realiza a verdade subjetiva ao assumir o próprio desejo no campo simbólico."
    },
    {
      id: "psi-teoria-lacan-e07",
      difficulty: "facil",
      question: "O que significa, na clínica lacaniana, a fórmula 'o analista ocupa o lugar de semblante de objeto a'?",
      options: [
        "O analista exibe traços de sua personalidade idealizada para que o paciente se identifique ao seu Eu forte.",
        "O analista assume a posição de professor universitário transmitindo saber teórico completo ao analisando.",
        "O analista abstém-se de responder como semelhante ou mestre, sustentando o vazio que causa o trabalho associativo.",
        "O analista permanece imóvel e silencioso em todas as sessões, recusando qualquer intervenção ou corte verbal."
      ],
      correctIndex: 2,
      explanation: "Na formalização do Discurso do Analista (Seminário 17, 1969-1970), o analista situa-se como semblante de objeto a (causa de desejo) dirigido ao sujeito dividido ($): esvaziando seu Eu pessoal e recusando o papel de mestre (S1), ele permite que o analisando produza seus próprios significantes-mestres."
    },
    {
      id: "psi-teoria-lacan-e08",
      difficulty: "medio",
      question: "Em sua releitura do narcisismo (Seminário 1 e 'Observação sobre o relatório de Daniel Lagache'), como Lacan diferencia 'Eu ideal' (i(a)) e 'Ideal do Eu' (I(A))?",
      options: [
        "O Eu ideal é instância simbólica da lei paterna; o Ideal do Eu é a imagem especular refletida diretamente no espelho.",
        "Ambos pertencem exclusivamente ao registro do Real e desaparecem após a resolução do Estádio do Espelho.",
        "O Eu ideal surge apenas na adolescência escolar; o Ideal do Eu equivale às necessidades fisiológicas do recém-nascido.",
        "O Eu ideal é projeção imaginária de perfeição narcísica; o Ideal do Eu é ponto simbólico no Outro de onde o sujeito se vê amável."
      ],
      correctIndex: 3,
      explanation: "Na elaboração lacaniana ('Escritos', 1966), o Eu ideal pertence ao Imaginário (a imagem cativante e unificada com que o Eu se fascina), ao passo que o Ideal do Eu é uma insígnia simbólica inscrita no Grande Outro que regula a posição do sujeito diante dessa imagem."
    },
    {
      id: "psi-teoria-lacan-e09",
      difficulty: "medio",
      question: "No Seminário 5 ('As Formações do Inconsciente', 1957-1958), qual sequência descreve corretamente os três tempos lógicos do Complexo de Édipo segundo Lacan?",
      options: [
        "1º ser o falo da mãe; 2º pai privador que barra a mãe e o filho; 3º pai doador/simbólico que permite ter o falo por identificação.",
        "1º entrada no período de latência; 2º estádio do espelho; 3º dissolução da linguagem simbólica no Real.",
        "1º foraclusão inicial do Nome-do-Pai; 2º desmentido fetichista; 3º recalque secundário neurótico definitivo.",
        "1º identificação direta ao pai real; 2º retorno fusional ao corpo materno; 3º abolição da diferença sexual."
      ],
      correctIndex: 0,
      explanation: "Nos três tempos lógicos de Lacan (Seminário 5), a criança passa de buscar ser o objeto que completa a mãe (1º tempo), ao encontro com a lei que priva a mãe do falo e a criança de sê-lo (2º tempo), até o pai permissivo/simbólico do 3º tempo, que oferece insígnias identificatórias para o futuro."
    },
    {
      id: "psi-teoria-lacan-e10",
      difficulty: "medio",
      question: "Um analisando passa meses repetindo que 'sempre sou deixado de lado por quem eu mais ajudo' e observa que, mesmo em novos empregos e amizades, acaba montando exatamente essa cena dolorosa. Na álgebra lacaniana, essa moldura inconsciente que organiza seu modo de gozar e sofrer corresponde ao:",
      options: [
        "Fenômeno elementar psicótico, resultante da desconexão súbita entre significante e significado no Real.",
        "Fantasma fundamental ($ <> a), matriz inconsciente que articula o sujeito dividido ao objeto a na relação com o Outro.",
        "Ideal do Eu consciente, elaborado racionalmente pelo sujeito para orientar suas escolhas profissionais.",
        "Discurso Universitário, no qual o saber técnico (S2) produz a divisão do sujeito sem participação do desejo."
      ],
      correctIndex: 1,
      explanation: "Na fórmula lacaniana do fantasma ($ <> a — Seminários 6, 11 e 14), o fantasma não é simples devaneio diurno, mas o enquadre estrutural estável por meio do qual o sujeito responde ao enigma do desejo do Outro e sustenta sua realidade psíquica e repetições."
    },
    {
      id: "psi-teoria-lacan-e11",
      difficulty: "medio",
      question: "No Seminário 11 ('Os Quatro Conceitos Fundamentais da Psicanálise', 1964), quais são as duas operações lógicas de causação do sujeito no campo do Outro?",
      options: [
        "Condensação metafórica e elaboração secundária, responsáveis por disfarçar o desejo durante o sono.",
        "Idealização especular e rivalidade transitivista, responsáveis por consolidar o Eu no Estádio do Espelho.",
        "Alienação (submissão forçada ao significante do Outro) e separação (encontro com a falta do Outro, onde emerge o desejo).",
        "Fixação libidinal e regressão temporal, responsáveis pela formação exclusiva das neuroses obsessivas."
      ],
      correctIndex: 2,
      explanation: "No Seminário 11 (1964), Lacan formaliza a constituição do sujeito por alienação e separação: pela alienação o sujeito nasce representado por um significante no Outro (perdendo o ser pleno), e pela separação ele se descola parcialmente ao interrogar a falta/desejo nos intervalos do discurso do Outro."
    },
    {
      id: "psi-teoria-lacan-e12",
      difficulty: "medio",
      question: "Ao teorizar os Quatro Discursos no Seminário 17 ('O Avesso da Psicanálise', 1969-1970), quais são os quatro laços sociais formalizados por Jacques Lacan?",
      options: [
        "Discurso do Id, Discurso do Ego, Discurso do Superego e Discurso da Realidade externa.",
        "Discurso da Neurose, Discurso da Psicose, Discurso da Perversão e Discurso da Melancolia.",
        "Discurso Oral, Discurso Anal, Discurso Fálico e Discurso Genital das fases psicossexuais.",
        "Discurso do Mestre, Discurso da Universidade, Discurso da Histérica e Discurso do Analista."
      ],
      correctIndex: 3,
      explanation: "No Seminário 17 (1969-1970), Lacan formaliza quatro estruturas de laço social pela rotação de quatro termos (S1, S2, $, a) em quatro lugares (agente, outro, produção, verdade): Mestre, Universidade, Histérica e Analista, sendo o do Analista o avesso estrutural do Discurso do Mestre."
    },
    {
      id: "psi-teoria-lacan-e13",
      difficulty: "medio",
      question: "Na teoria lacaniana do Seminário 17, qual estrutura caracteriza especificamente o 'Discurso Universitário' (S2 -> a)?",
      options: [
        "O saber burocrático (S2) ocupa o lugar de agente, tratando o outro como objeto (a) sob um significante-mestre oculto na verdade.",
        "O sujeito dividido ($) interroga o mestre (S1) exigindo que ele produza um saber novo sobre seu sintoma.",
        "O objeto a ocupa o lugar de agente para fazer emergir os significantes-mestres singulares do sujeito dividido.",
        "O saber técnico desaparece do laço social, cedendo lugar exclusivo à experiência artística livre de normas."
      ],
      correctIndex: 0,
      explanation: "No Discurso Universitário (Lacan, Seminário 17), o saber 'todo' e anônimo (S2) comanda em nome da objetividade técnica, reduzindo o outro a objeto de classificação (a) e produzindo sujeitos divididos e alienados ($), enquanto o mandamento autoritário (S1) fica escondido sob a barra da verdade."
    },
    {
      id: "psi-teoria-lacan-e14",
      difficulty: "medio",
      question: "No manejo clínico lacaniano, qual é o sentido preciso do conceito de 'desejo do analista'?",
      options: [
        "O desejo pessoal do clínico de ser amado, admirado ou reconhecido como terapeuta bem-sucedido pelo paciente.",
        "Uma função clínica de desejo pela diferença absoluta, que evita impor ideais próprios e sustenta a escuta da singularidade.",
        "A meta terapêutica de convencer o paciente a adotar o mesmo estilo de vida e valores éticos do analista.",
        "A expressão aberta das emoções contratransferenciais do clínico para criar reciprocidade afetiva simétrica."
      ],
      correctIndex: 1,
      explanation: "No Seminário 11 (1964) e em 'A direção do tratamento' ('Escritos', 1966), o desejo do analista não é um desejo pessoal nem o desejo de curar a qualquer custo (furor sanandi), mas um desejo advertido que mantém a distância entre o Ideal (I) e o objeto a para obter a diferença máxima de cada sujeito."
    },
    {
      id: "psi-teoria-lacan-e15",
      difficulty: "dificil",
      question: "No último ensino de Jacques Lacan — especialmente no Seminário 23 ('O Sinthoma', 1975-1976), dedicado a James Joyce —, qual função topológica cumpre o 'sinthoma'?",
      options: [
        "Substitui integralmente o tratamento pela palavra por intervenções médicas focadas no cérebro orgânico.",
        "Indica um sintoma neurótico transitório que desaparece por completo assim que interpretado no primeiro ano.",
        "Opera como quarto elo singular que enoda Real, Simbólico e Imaginário, suprindo falhas do nó e permitindo saber-fazer com o gozo.",
        "Representa a dissolução do registro Simbólico nas psicoses graves sem qualquer possibilidade de estabilização."
      ],
      correctIndex: 2,
      explanation: "No Seminário 23 (1975-1976), Lacan mostra com Joyce que o Nome-do-Pai é apenas uma das formas possíveis de enodamento: o sinthoma (grafia arcaica) é uma invenção singular — um quarto anel borromeano — que amarra RSI, seja como suplência na psicose, seja no fim de análise como 'saber-fazer aí' com o resto incurável."
    },
    {
      id: "psi-teoria-lacan-e16",
      difficulty: "dificil",
      question: "Qual distinção clínica rigorosa Jacques Lacan estabelece no Seminário 10 ('A Angústia') e no Seminário 15 entre 'acting out' e 'passagem ao ato'?",
      options: [
        "Ambos são sinônimos perfeitos de impulsividade consciente sem nenhuma relação com a transferência ou com o Outro.",
        "Na passagem ao ato o sujeito encena uma mensagem ao Outro; no acting out ele cai fora da cena simbólica em ruptura radical.",
        "O acting out ocorre exclusivamente na psicose esquizofrênica, enquanto a passagem ao ato restringe-se à histeria leve.",
        "O acting out é uma encenação dirigida ao olhar do Outro (transferência selvagem); a passagem ao ato é sair da cena, caindo como objeto."
      ],
      correctIndex: 3,
      explanation: "No Seminário 10 (1962-1963), Lacan distingue os dois atos: no acting out (como o caso dos 'miolos frescos' de Kris), o sujeito sobe à cena e mostra algo ao Outro quando a escuta falha; na passagem ao ato (como o salto da jovem homossexual de Freud), o sujeito se deixa cair fora da cena simbólica, identificado ao objeto a como dejeto."
    },
    {
      id: "psi-teoria-lacan-e17",
      difficulty: "dificil",
      question: "Na concepção lacaniana do final de análise desenvolvida nos anos 1960 (Seminário 11 e 'Proposição de 9 de outubro de 1967'), o que envolve a 'travessia do fantasma'?",
      options: [
        "Desvelar o modo de gozo que sustentava a cena fantasmática, suportar a inconsistência do Outro e produzir a queda do Sujeito Suposto Saber.",
        "Fortalecer definitivamente o fantasma inconsciente e identificar-se ao Eu estável do analista como garantia contra a falta.",
        "Eliminar completamente o inconsciente e as pulsões parciais, alcançando equilíbrio homeostático permanente sem angústia.",
        "Substituir a associação livre por um saber universitário completo capaz de explicar todos os equívocos da linguagem."
      ],
      correctIndex: 0,
      explanation: "Para Lacan (Seminário 11, 1964; 1967), o final de análise não consiste na identificação ao analista nem na promessa ilusória de harmonia sem falta: ao atravessar o fantasma ($ <> a), o analisando desfaz a ilusão de um Outro consistente, vive o des-ser do Sujeito Suposto Saber e conquista nova relação com a pulsão."
    },
    {
      id: "psi-teoria-lacan-e18",
      difficulty: "dificil",
      question: "O que designa o neologismo 'lalíngua' (lalangue), introduzido por Jacques Lacan no Seminário 20 ('Mais, Ainda', 1972-1973)?",
      options: [
        "A norma gramatical padronizada ensinada nas escolas que permite a comunicação transparente sem equívocos.",
        "O enxame sonoro e equívoco da língua materna antes da gramática, marcado por afetos e marcas de gozo no corpo.",
        "Um transtorno fonoaudiológico adquirido na infância devido à falta de estimulação auditiva precoce.",
        "A linguagem científica formalizada da matemática pura, inteiramente purificada de homofonias e ambiguidades."
      ],
      correctIndex: 1,
      explanation: "No Seminário 20 (1972-1973), Lacan cria 'lalangue' (uma só palavra, evocando o lalar infantil) para destacar que a língua não serve primeiramente à comunicação, mas ao gozo: os sons, homofonias e mal-entendidos da língua materna depositam marcas no corpo sobre as quais o inconsciente se tece."
    },
    {
      id: "psi-teoria-lacan-e19",
      difficulty: "dificil",
      question: "Nas fórmulas da sexuação apresentadas por Jacques Lacan no Seminário 20 ('Mais, Ainda', 1972-1973), como se diferenciam a posição 'toda-fálica' (lado homem) e a posição 'não-toda' (lado mulher)?",
      options: [
        "São determinadas estritamente pelos cromossomos biológicos, sem margem para a posição subjetiva do ser falante.",
        "O lado homem desconhece a castração simbólica, enquanto o lado mulher encontra-se integralmente submetido ao todo fálico.",
        "O lado homem organiza-se pelo todo fechado pela exceção; o lado mulher inscreve-se como não-toda na função fálica, aberta a um gozo Outro.",
        "Ambos os lados correspondem respectivamente às estruturas clínicas da neurose obsessiva e da psicose paranoica."
      ],
      correctIndex: 2,
      explanation: "No Seminário 20 (1972-1973), Lacan formula a sexuação em lógica simbólica independente da anatomia: o lado masculino sustenta-se na lógica do conjunto fechado ('para todo x, função fálica', fundado na exceção do pai primevo), enquanto o lado feminino é 'não-todo' na lógica fálica ('A mulher não existe' como universal), tendo acesso também a um gozo suplementar."
    },
    {
      id: "psi-teoria-lacan-e20",
      difficulty: "dificil",
      question: "No escrito 'A carta roubada' ('Escritos', 1966), ao analisar o conto de Edgar Allan Poe, qual tese central sobre o significante Lacan demonstra?",
      options: [
        "O conteúdo secreto escrito dentro da carta determina por si só o destino psicológico dos personagens.",
        "A carta permanece escondida porque foi recalcada biologicamente no córtex visual dos policiais que a procuravam.",
        "Apenas o detentor legítimo do poder político consegue impedir o deslocamento aleatório dos signos sociais.",
        "É o deslocamento puro do significante na estrutura simbólica que determina os lugares e as repetições dos sujeitos."
      ],
      correctIndex: 3,
      explanation: "Na abertura dos 'Escritos' (1966), Lacan lê o conto de Poe como alegoria da compulsão à repetição e da primazia do significante: ninguém lê o conteúdo da carta, mas sua circulação reposiciona o Rei, a Rainha, o Ministro e Dupin em lugares estruturais precisos — 'uma carta sempre chega ao seu destino'."
    }
  ]);

  // =========================================================================
  // 3. DONALD WINNICOTT — AMBIENTE & BRINCAR (20 novas: 7F / 7M / 6D)
  // =========================================================================
  add("psi-teoria-winnicott-klein", [
    {
      id: "psi-teoria-winnicott-klein-e01",
      difficulty: "facil",
      question: "Na teoria do amadurecimento emocional de Donald Winnicott, o que designa especificamente a provisão ambiental denominada 'handling' (manejo)?",
      options: [
        "A interpretação precoce das fantasias inconscientes do bebê por meio de brinquedos pouco estruturados.",
        "O cuidado corporal afetuoso — banhar, tocar e trocar — que favorece a personalização, alojando a psique no soma.",
        "A separação abrupta entre mãe e bebê nos primeiros dias para estimular o princípio da realidade.",
        "O estabelecimento de regras verbais rígidas para disciplinar impulsos motores na segunda infância."
      ],
      correctIndex: 1,
      explanation: "Em 'O ambiente e os processos de maturação' (Winnicott, 1965), o handling refere-se ao manejo físico sensível do corpo do bebê, promovendo a 'personalização' (habitar o próprio corpo como unidade psicossomática). Já o holding sustenta a integração no tempo e espaço, enquanto a caixa lúdica interpretativa pertence a Melanie Klein."
    },
    {
      id: "psi-teoria-winnicott-klein-e02",
      difficulty: "facil",
      question: "Na clínica winnicottiana com crianças e adolescentes, em que consiste o 'Jogo do Rabisco' (Squiggle Game)?",
      options: [
        "Em um teste psicométrico padronizado de desenho destinado a medir o quociente intelectual não verbal.",
        "Em uma tarefa escolar de coordenação motora usada para corrigir atrasos gráficos na fase de latência.",
        "Em um recurso lúdico colaborativo em que terapeuta e criança alternam rabiscos e transformam os traços do outro em imagens.",
        "Em uma técnica de escultura corporal familiar voltada a mapear coalizões entre pais e filhos."
      ],
      correctIndex: 2,
      explanation: "Descrito em 'Consultas Terapêuticas em Psiquiatria Infantil' (Winnicott, 1971), o Jogo do Rabisco é uma forma flexível de entrar em comunicação lúdica com a criança sem rigidez técnica: os traços alternados abrem um espaço potencial onde emergem conflitos, sonhos e gestos espontâneos."
    },
    {
      id: "psi-teoria-winnicott-klein-e03",
      difficulty: "facil",
      question: "Como Donald Winnicott descreve o papel do rosto da mãe (ou cuidador principal) como precursor do espelho em 'O brincar e a realidade' (1971)?",
      options: [
        "O bebê vê o rosto materno como objeto externo indiferente, sem relação com a formação do próprio self.",
        "O bebê utiliza o rosto materno apenas para imitar expressões sociais obrigatórias do Falso Self.",
        "O espelho físico do quarto substitui completamente o olhar humano na constituição emocional precoce.",
        "Ao olhar o rosto materno devotado, o bebê vê a si mesmo refletido ali; quando a mãe só reflete o próprio humor, a percepção substitui a apercepção."
      ],
      correctIndex: 3,
      explanation: "Em 'O papel de espelho da mãe e da família no desenvolvimento infantil' ('O brincar e a realidade', 1971), Winnicott mostra que o bebê 'se vê' ao ser visto com sintonia pela mãe; se o rosto materno está rígido ou deprimido, o bebê passa a vigiar o humor dela em vez de viver a própria criatividade."
    },
    {
      id: "psi-teoria-winnicott-klein-e04",
      difficulty: "facil",
      question: "Na teoria winnicottiana da saúde emocional, qual critério ocupa lugar central para distinguir o viver saudável do adoecimento adaptativo?",
      options: [
        "O viver criativo e o sentimento de que a vida vale a pena ser vivida, em oposição à submissão rígida ao ambiente.",
        "A ausência absoluta de sintomas, conflitos afetivos, ambivalências ou momentos de regressão ao longo da vida.",
        "A conformidade silenciosa e impecável às normas sociais externas mesmo ao custo de sensação interna de vazio.",
        "A eliminação completa dos fenômenos transicionais e das experiências culturais após o fim da infância."
      ],
      correctIndex: 0,
      explanation: "Em 'O brincar e a realidade' (Winnicott, 1971), saúde não é mera ausência de doença nem adaptação submissa: é a capacidade de viver criativamente, sentir-se real e transitar entre realidade interna, espaço potencial e realidade compartilhada, sem precisar abdicar do Verdadeiro Self."
    },
    {
      id: "psi-teoria-winnicott-klein-e05",
      difficulty: "facil",
      question: "Na concepção de Donald Winnicott, o que acontece com o objeto transicional (como um ursinho ou cobertor) no curso normal do desenvolvimento infantil?",
      options: [
        "É bruscamente recalcado pela angústia de castração e transformado em sintoma fóbico ou fetiche adulto.",
        "Torna-se alvo de luto melancólico grave que acompanha o sujeito por toda a adolescência.",
        "Não é esquecido nem pranteado, mas gradualmente perde significação exclusiva ao espalhar-se pelo brincar e pela cultura.",
        "Deve ser retirado à força pelos cuidadores antes do primeiro ano para evitar fixação narcísica."
      ],
      correctIndex: 2,
      explanation: "Em 'Objetos transicionais e fenômenos transicionais' (1953; 1971), Winnicott observa que o destino saudável do objeto transicional é ser desinvestido aos poucos: ele não sofre recalque nem gera luto patológico, pois sua vitalidade se difunde por toda a área intermediária da arte, da religião, da ciência e da cultura."
    },
    {
      id: "psi-teoria-winnicott-klein-e06",
      difficulty: "facil",
      question: "O que Winnicott entende por 'continuidade de ser' (going-on-being) no início da vida do recém-nascido?",
      options: [
        "A capacidade intelectual precoce do bebê de planejar suas próprias rotinas sem depender de cuidados externos.",
        "O fluxo espontâneo de existência sustentado por um ambiente previsível, antes que invasões o forcem a apenas reagir.",
        "A repetição compulsiva de memórias traumáticas infantis sob o domínio exclusivo da pulsão de morte.",
        "A passagem abrupta da posição esquizoparanoide para a posição depressiva mediante interpretações verbais."
      ],
      correctIndex: 1,
      explanation: "Para Winnicott ('Da pediatria à psicanálise', 1958; 1965), o holding protege a 'continuidade de ser' do bebê contra invasões (impingements) ambientais excessivas. Quando o ambiente falha gravemente e invade o bebê, a continuidade se rompe e ele passa a viver reativamente, raiz do Falso Self."
    },
    {
      id: "psi-teoria-winnicott-klein-e07",
      difficulty: "facil",
      question: "Qual leitura clínica original Donald Winnicott propôs sobre a 'tendência antissocial' (como furtos ou atos destrutivos em crianças e jovens)?",
      options: [
        "Sinal de esperança: um apelo inconsciente para que o ambiente reconheça uma deprivação sofrida e volte a sustentar limites estáveis.",
        "Diagnóstico definitivo de psicopatia hereditária imutável que contraindica qualquer forma de acolhimento psicoterápico.",
        "Expressão pura de inveja primária constitucional desvinculada de qualquer falha ou perda real no ambiente familiar.",
        "Consequência direta da excessiva indulgência de uma mãe suficientemente boa que jamais frustrou o bebê."
      ],
      correctIndex: 0,
      explanation: "Em 'A tendência antissocial' (1956, em 'Privação e Delinquência'), Winnicott formula que o furto busca reaver algo bom perdido (a mãe) e a destrutividade busca um ambiente firme que resista (o pai/lei). Longe de ser pessimismo determinista, o ato antissocial expressa a esperança de reencontrar sustentação."
    },
    {
      id: "psi-teoria-winnicott-klein-e08",
      difficulty: "medio",
      question: "Em 'Privação e Delinquência', qual distinção rigorosa Donald Winnicott traça entre 'privação' (privation) e 'deprivação' (deprivation)?",
      options: [
        "Na privação o bebê teve cuidado bom e o perdeu depois; na deprivação jamais houve ambiente suficientemente bom.",
        "Ambas designam a mesma experiência de carência material tardia na adolescência sem diferença clínica.",
        "Na privação o ambiente bom nunca existiu (risco de psicose); na deprivação houve algo bom que foi perdido bruscamente (tendência antissocial).",
        "A deprivação restringe-se exclusivamente a conflitos edípicos neuróticos, enquanto a privação gera apenas fobias simples."
      ],
      correctIndex: 2,
      explanation: "Winnicott distingue privação (ausência originária de ambiente suficientemente bom na dependência absoluta, comprometendo a integração e gerando vulnerabilidade psicótica) de deprivação (perda posterior de um ambiente bom já experimentado, gerando a tendência antissocial que reivindica o que se sabe que existiu)."
    },
    {
      id: "psi-teoria-winnicott-klein-e09",
      difficulty: "medio",
      question: "Um menino de oito anos, tranquilo até a separação litigiosa e súbita dos pais que o afastou do pai e desorganizou sua casa, começa a furtar pequenos objetos na escola e quebrar carteiras. À luz de Winnicott, essa mudança de conduta deve ser compreendida como:",
      options: [
        "Reação de tendência antissocial ligada à deprivação ambiental, exigindo compreensão da perda e restauração de um ambiente confiável.",
        "Desencadeamento de uma estrutura psicótica por foraclusão do Nome-do-Pai sem vínculo com a ruptura familiar.",
        "Manifestação de um Superego hipersevero obsessivo que pune o garoto com rituais de anulação retroativa.",
        "Confirmação de ausência completa de capacidade empática desde o nascimento, requerendo apenas punição disciplinar rígida."
      ],
      correctIndex: 0,
      explanation: "Segundo Winnicott ('Privação e Delinquência'), quando uma criança que teve sustentação razoável sofre uma ruptura ambiental abrupta (deprivação), furtar e testar os limites do ambiente expressam um pedido inconsciente de reparação e firmeza protetora — e não perversidade inata nem foraclusão."
    },
    {
      id: "psi-teoria-winnicott-klein-e10",
      difficulty: "medio",
      question: "Em 'O desenvolvimento da capacidade de se preocupar' (1963), como Winnicott distingue os dois aspectos da mãe vividos pelo bebê: 'mãe-objeto' e 'mãe-ambiente'?",
      options: [
        "A mãe-objeto representa exclusivamente o pai simbólico, enquanto a mãe-ambiente corresponde aos brinquedos do quarto.",
        "A mãe-ambiente garante o cuidado tranquilo cotidiano; a mãe-objeto é alvo dos impulsos excitados e vorazes — e ambas se reúnem no concernimento.",
        "A mãe-objeto existe apenas na fantasia psicótica, enquanto a mãe-ambiente só surge na fase de latência escolar.",
        "A mãe-ambiente frustra sistematicamente o bebê para gerar desilusão, enquanto a mãe-objeto impede qualquer agressividade."
      ],
      correctIndex: 1,
      explanation: "Reelaborando a posição depressiva kleiniana em chave ambiental, Winnicott (1963/1965) mostra que o bebê passa a integrar a mãe-objeto (alvo do amor excitado/impiedoso) e a mãe-ambiente (que recebe o gesto de reparação): quando o ambiente sobrevive e aceita a contribuição da criança, consolida-se o estágio do concernimento."
    },
    {
      id: "psi-teoria-winnicott-klein-e11",
      difficulty: "medio",
      question: "Na escala clínica traçada por Winnicott em 'Distorção do ego em termos de falso e verdadeiro self' (1960), qual é a função do Falso Self em seu grau mais saudável?",
      options: [
        "Aniquilar completamente o gesto espontâneo para que o sujeito jamais demonstre emoções em nenhum contexto.",
        "Induzir dissociação permanente da personalidade em múltiplos papéis sem memória entre eles.",
        "Viabilizar a polidez, a cortesia e a atitude social diplomática sem trair o Verdadeiro Self nem gerar sentimento de irrealidade.",
        "Substituir a necessidade de relações humanas reais por isolamento narcísico absoluto desde a primeira infância."
      ],
      correctIndex: 2,
      explanation: "Winnicott (1960/1965) descreve o Falso Self num espectro que vai do extremo patológico (substituindo o Verdadeiro Self e gerando futilidade) até o polo saudável: a atitude social educada e flexível que protege a intimidade do Verdadeiro Self quando não convém expô-lo inteiramente."
    },
    {
      id: "psi-teoria-winnicott-klein-e12",
      difficulty: "medio",
      question: "Por que Donald Winnicott diferencia cuidadosamente o estado primário de 'não-integração' do estado defensivo de 'desintegração'?",
      options: [
        "Não-integração e desintegração são sinônimos clínicos de esquizofrenia aguda na vida adulta.",
        "A não-integração ocorre apenas após traumas escolares, enquanto a desintegração é o estado natural do recém-nascido saudável.",
        "A desintegração resulta do holding excessivo da mãe, enquanto a não-integração decorre da presença de objetos transicionais.",
        "A não-integração é estado natural relaxado do bebê amparado pelo holding; a desintegração é defesa ativa e angustiosa contra o caos."
      ],
      correctIndex: 3,
      explanation: "Em 'O ambiente e os processos de maturação' (1965), Winnicott destaca que o bebê sustentado pelo holding pode repousar tranquilamente na não-integração (base inclusive da capacidade adulta de relaxar e sonhar acordado). Já a desintegração é uma produção defensiva desesperada diante da falha ambiental grave e das agonias impensáveis."
    },
    {
      id: "psi-teoria-winnicott-klein-e13",
      difficulty: "medio",
      question: "Em 'O brincar e a realidade' (1971), qual é a diferença de ênfase de Winnicott frente à visão de Melanie Klein sobre a agressividade primária do bebê?",
      options: [
        "Winnicott associa a agressividade primária à motilidade, vitalidade e descoberta da realidade externa, não apenas à pulsão de morte destrutiva.",
        "Winnicott nega que crianças sintam raiva ou impulsos destrutivos, atribuindo toda agressividade apenas ao aprendizado escolar.",
        "Winnicott sustenta que a agressividade nasce apenas após a entrada no Complexo de Édipo, ausente no primeiro ano de vida.",
        "Winnicott explica a agressividade exclusivamente como efeito da inveja constitucional inata contra o seio bom."
      ],
      correctIndex: 0,
      explanation: "Diferentemente de Klein — que enraizava a destrutividade precoce diretamente na pulsão de morte e na inveja primária —, Winnicott (1950; 1969/1971) vincula a agressividade originária à força vital/motilidade: ao esbarrar num ambiente que resiste sem retaliar, essa força ajuda o bebê a situar o objeto fora de seu controle onipotente."
    },
    {
      id: "psi-teoria-winnicott-klein-e14",
      difficulty: "medio",
      question: "Um paciente adulto com história de falhas precoces severas passa várias sessões em silêncio denso, sem conseguir produzir associações livres clássicas, sentindo-se finalmente 'sustentado sem ser cobrado'. Pela técnica winnicottiana, qual conduta do analista é mais indicada nesse momento?",
      options: [
        "Interromper o silêncio com interpretações incisivas sobre a resistência do Ego e o recalque edípico para forçar a fala.",
        "Aguardar com presença confiável e não intrusiva, oferecendo o setting como holding que permita o descanso e a emergência do gesto espontâneo.",
        "Encerrar o tratamento por concluir que o silêncio prova ausência de analisabilidade e impossibilidade de transferência.",
        "Prescrever tarefas comportamentais semanais estruturadas para extinguir rapidamente o comportamento de silêncio em sessão."
      ],
      correctIndex: 1,
      explanation: "Em 'Da pediatria à psicanálise' (1958) e 'O brincar e a realidade' (1971), Winnicott adverte que, com pacientes regredidos à dependência ou marcados por Falso Self, interpretações brilhantes e precoces podem funcionar como invasão ambiental; sustentar o silêncio em holding cria confiança para o self verdadeiro despontar."
    },
    {
      id: "psi-teoria-winnicott-klein-e15",
      difficulty: "dificil",
      question: "No ensaio póstumo 'O medo do colapso' (Fear of Breakdown, 1974), qual formulação clínica paradoxal Donald Winnicott apresenta sobre pacientes atormentados pelo pavor de enlouquecer ou desmoronar no futuro?",
      options: [
        "O medo do colapso é apenas uma distorção catastrófica cognitiva sem vínculo com a história primitiva do sujeito.",
        "O medo do colapso indica certeza delirante psicótica de perseguição produzida pela foraclusão simbólica.",
        "O colapso temido no futuro já aconteceu no passado primitivo, quando ainda não havia um Ego maduro capaz de experienciá-lo.",
        "O colapso só pode ser evitado impedindo o paciente de reviver qualquer grau de dependência no enquadre analítico."
      ],
      correctIndex: 2,
      explanation: "Em 'O medo do colapso' (1974), Winnicott revela um paradoxo decisivo: o sujeito teme no futuro uma agonia primitiva (cair para sempre, perder a unidade psicossomática) que de fato já ocorreu num tempo em que seu Ego era imaturo demais para integrá-la; na análise, experienciá-la pela primeira vez em segurança permite colocá-la no passado."
    },
    {
      id: "psi-teoria-winnicott-klein-e16",
      difficulty: "dificil",
      question: "No célebre artigo 'O ódio na contratransferência' (1947/1949), por que Donald Winnicott afirma que o analista precisa reconhecer seu próprio 'ódio objetivo' ao tratar pacientes psicóticos ou antissociais graves?",
      options: [
        "Para descarregar impulsivamente sua irritação sobre o paciente sempre que ele violar as combinações do consultório.",
        "Porque o analista só alcança neutralidade se jamais experimentar raiva, tédio ou cansaço diante de ataques severos.",
        "Porque o ódio contratransferencial decorre exclusivamente de traumas pessoais não analisados do clínico, sem relação com o paciente.",
        "Porque, se o analista nega o ódio objetivo provocado pelo manejo extremo, recai em sentimentalismo falso — e o paciente precisa saber que o analista tolera e contém o ódio sem destruí-lo."
      ],
      correctIndex: 3,
      explanation: "Em 'O ódio na contratransferência' (1947, em 'Da pediatria à psicanálise'), Winnicott distingue o ódio neurótico pessoal do 'ódio objetivo' justificado pela sobrecarga real (listando até 18 razões pelas quais a mãe odeia o bebê desde o início!): reconhecê-lo conscientemente protege contra atuações veladas e sentimentalismo inautêntico."
    },
    {
      id: "psi-teoria-winnicott-klein-e17",
      difficulty: "dificil",
      question: "Em 'O brincar e a realidade' (1971), qual distinção teórica Winnicott propõe entre o 'elemento feminino puro' e o 'elemento masculino puro' (presentes em homens e mulheres)?",
      options: [
        "O elemento feminino puro funda a experiência básica de 'ser' (identidade primária com o objeto); o elemento masculino puro opera na dimensão do 'fazer' e da relação pulsional.",
        "O elemento feminino puro restringe-se à anatomia biológica das mulheres, enquanto o elemento masculino puro pertence só aos homens.",
        "O elemento masculino puro corresponde ao Falso Self submisso, enquanto o feminino puro equivale à tendência antissocial.",
        "Ambos reproduzem literalmente a oposição freudiana entre princípio do prazer no Id e consciência moral no Superego."
      ],
      correctIndex: 0,
      explanation: "No capítulo 'A criatividade e suas origens' ('O brincar e a realidade', 1971), Winnicott transcende o gênero biológico: o elemento feminino puro diz respeito ao 'ser' (experiência de identidade com o seio que 'é', condição prévia para existir), enquanto o elemento masculino puro diz respeito ao 'fazer' (impulso, atividade/passividade pulsional)."
    },
    {
      id: "psi-teoria-winnicott-klein-e18",
      difficulty: "dificil",
      question: "Em 'Comunicação e falta de comunicação levando ao estudo de certos opostos' (1963), qual tese singular Winnicott defende sobre o núcleo mais íntimo do self?",
      options: [
        "A saúde mental exige transparência comunicativa total, de modo que nenhum aspecto do self permaneça privado ou incomunicado.",
        "Há um núcleo silencioso e sagrado do self que é permanentemente isolado e não-comunicável, cujo direito de não ser encontrado deve ser respeitado.",
        "Toda recusa do paciente em comunicar-se na sessão indica invariavelmente ataque destrutivo invejoso contra o analista.",
        "O isolamento interno ocorre apenas na catatonia esquizofrênica, nunca integrando a vida emocional saudável."
      ],
      correctIndex: 1,
      explanation: "Em 1963 ('O ambiente e os processos de maturação', 1965), Winnicott sintetiza a tensão clínica numa frase célebre: 'É uma alegria estar escondido, mas um desastre não ser encontrado'. Ainda assim, preserva-se um núcleo incomunicável do self que jamais deve ser violado pela intrusão interpretativa."
    },
    {
      id: "psi-teoria-winnicott-klein-e19",
      difficulty: "dificil",
      question: "Quais são as 'agonias impensáveis' (ou ansiedades psicóticas primitivas) descritas por Winnicott quando ocorrem falhas ambientais graves na fase de dependência absoluta?",
      options: [
        "Culpa moral diante do Superego pós-edípico, escrúpulos obsessivos de limpeza e vergonha social em público.",
        "Medo localizado de animais específicos resultante do deslocamento simbólico da angústia de castração fálica.",
        "Voltar a um estado não integrado, cair para sempre, perder a ligação psicossomática e perder o sentido do real.",
        "Tristeza elaborada no trabalho de luto normal após a perda consciente de uma pessoa amada na idade adulta."
      ],
      correctIndex: 2,
      explanation: "Em 'O medo do colapso' (1974) e 'O ambiente e os processos de maturação' (1965), Winnicott diferencia a angústia neurótica (como a de castração) das agonias impensáveis da dependência absoluta — cair sem fim, despedaçar-se, despersonalização — contra as quais a psicose organiza-se como defesa extrema."
    },
    {
      id: "psi-teoria-winnicott-klein-e20",
      difficulty: "dificil",
      question: "Como Donald Winnicott concebe o papel das 'falhas inevitáveis do analista' no tratamento de pacientes em regressão à dependência?",
      options: [
        "Toda falha mínima do analista invalida irreversivelmente o trabalho clínico e exige interrupção imediata da análise.",
        "O analista deve negar qualquer erro cometido para preservar a ilusão de perfeição absoluta diante do paciente.",
        "As falhas do analista devem ser provocadas deliberadamente toda semana como técnica paradoxal de frustração.",
        "Quando o analista comete falhas reais não intencionais e as reconhece, o paciente pode enfim sentir raiva no presente pela falha originária antes inacessível."
      ],
      correctIndex: 3,
      explanation: "Em 'Aspectos clínicos e metapsicológicos da regressão' (1954/1958) e 'O ambiente e os processos de maturação' (1965), Winnicott explica que o analista 'falha à maneira do paciente': ao reconhecer honestamente uma falha real no setting sem retaliar, permite que o paciente localize no presente a raiva antes congelada diante da falha ambiental primitiva."
    }
  ]);

  // =========================================================================
  // 4. MELANIE KLEIN & WILFRED BION (32 novas: 11F / 11M / 10D)
  // =========================================================================
  add("psi-teoria-klein", [
    {
      id: "psi-teoria-klein-e01",
      difficulty: "facil",
      question: "Na teoria das relações objetais de Melanie Klein, quais são os dois mecanismos fundadores que constroem o mundo interno desde os primórdios da vida?",
      options: [
        "Introjeção (incorporar experiências e objetos para dentro) e projeção (expelir impulsos e afetos para fora).",
        "Sublimação cultural e intelectualização abstrata, operando exclusivamente após a fase de latência.",
        "Foraclusão simbólica e desmentido fetichista, estruturando a relação do sujeito com a linguagem.",
        "Anulação retroativa e isolamento do afeto, responsáveis pelos rituais obsessivos na idade adulta."
      ],
      correctIndex: 0,
      explanation: "Para Melanie Klein (1946; Segal, 1975), a vida mental estrutura-se desde o nascimento pelo jogo incessante entre projeção e introjeção: o bebê projeta impulsos destrutivos e amorosos sobre o seio e introjeta objetos bons e maus que compõem a população dinâmica de seu mundo interno."
    },
    {
      id: "psi-teoria-klein-e02",
      difficulty: "facil",
      question: "Na posição esquizoparanoide formulada por Melanie Klein (1946), qual é o temor dominante que mobiliza defesas como cisão e idealização?",
      options: [
        "O temor depressivo de ter ferido o objeto amado total e o consequente desejo de repará-lo.",
        "A angústia persecutória de ser atacado, invadido ou aniquilado pelo objeto sentido como mau.",
        "A angústia social de fracassar em exames públicos ou perder prestígio profissional na cultura.",
        "A saudade serena pela ausência temporária de um amigo confiável já integrado na memória."
      ],
      correctIndex: 1,
      explanation: "Em 'Notas sobre Alguns Mecanismos Esquizoides' (Klein, 1946), o foco da angústia na posição esquizoparanoide é a sobrevivência do próprio self diante de perigos sentidos como persecutórios (ansiedade persecutória). A preocupação pela integridade do objeto amado só emerge na posição depressiva."
    },
    {
      id: "psi-teoria-klein-e03",
      difficulty: "facil",
      question: "Qual função defensiva cumpre a 'idealização primitiva' quando articulada à cisão (splitting) na posição esquizoparanoide kleiniana?",
      options: [
        "Promover uma avaliação equilibrada e realista das qualidades e limitações da figura materna.",
        "Integrar amor e ódio numa mesma pessoa total para suportar o trabalho de luto e a reparação.",
        "Exagerar a bondade de um objeto 'todo bom' para mantê-lo protegido e separado do objeto 'todo mau' persecutório.",
        "Eliminar completamente o recurso à projeção e à fantasia inconsciente já nos primeiros dias de vida."
      ],
      correctIndex: 2,
      explanation: "Para Melanie Klein (1946) e Hanna Segal (1975), a idealização excessiva na posição esquizoparanoide é corolário direto da cisão e da angústia persecutória: quanto maior o medo do seio mau, mais o Ego imaturo precisa criar um seio inesgotavelmente perfeito e mágico para se sentir protegido."
    },
    {
      id: "psi-teoria-klein-e04",
      difficulty: "facil",
      question: "Na teoria de Melanie Klein, qual é o papel fundamental da introjeção estável de um 'objeto bom' no mundo interno do bebê?",
      options: [
        "Impedir definitivamente a ocorrência de qualquer conflito, tristeza ou frustração na vida adulta.",
        "Fortalecer a cisão esquizoparanoide para que o sujeito jamais reconheça aspectos frustrantes nas pessoas.",
        "Substituir a necessidade de simbolização e de linguagem por gratificação alucinatória permanente.",
        "Atuar como núcleo integrador do Ego, promovendo segurança interna, confiança, gratidão e capacidade de amar."
      ],
      correctIndex: 3,
      explanation: "Em Klein (1946; 1957), quando as experiências amorosas predominam sobre as frustradoras, o objeto bom introjetado torna-se o eixo ao redor do qual o Ego se fortalece e se integra, atenuando a angústia persecutória e abrindo caminho para a posição depressiva e a gratidão."
    },
    {
      id: "psi-teoria-klein-e05",
      difficulty: "facil",
      question: "Em 'Luto e sua relação com os estados maníaco-depressivos' (1940), qual conexão central Melanie Klein estabelece entre o luto adulto e a posição depressiva infantil?",
      options: [
        "Cada perda significativa na vida adulta reativa a posição depressiva infantil, exigindo reconstruir internamente os objetos bons.",
        "O luto adulto independe totalmente da história precoce de relações objetais e das angústias da primeira infância.",
        "Somente pessoas que jamais atravessaram a posição depressiva na infância experimentam dor diante da morte de alguém amado.",
        "A elaboração do luto adulto ocorre exclusivamente pelo fortalecimento das defesas maníacas de desprezo pelo objeto perdido."
      ],
      correctIndex: 0,
      explanation: "Em 1940, Klein dialoga com Freud ('Luto e Melancolia', 1917) e propõe que a perda real de alguém amado reaviva o temor infantil de ter destruído os objetos bons internos; elaborar o luto envolve restabelecer e reintegrar tanto o objeto perdido quanto os objetos internos primordiais."
    },
    {
      id: "psi-teoria-klein-e06",
      difficulty: "facil",
      question: "Na teoria kleiniana da posição depressiva, quais três elementos compõem a clássica tríade das 'defesas maníacas'?",
      options: [
        "Sublimação, humor maduro e altruísmo voltado ao cuidado empático das pessoas vulneráveis.",
        "Controle onipotente, triunfo sobre o objeto e desprezo pela dependência e pela dor da perda.",
        "Recalque secundário, conversão somática no corpo e deslocamento fóbico sobre animais externos.",
        "Atenção flutuante, associação livre e capacidade negativa diante do desconhecido na sessão."
      ],
      correctIndex: 1,
      explanation: "Melanie Klein (1935; 1940) e Hanna Segal (1975) sistematizaram as defesas maníacas pela tríade controle, triunfo e desprezo: para fugir da culpa depressiva e da dor de depender de um objeto amado que pode ser perdido, o Ego nega magicamente a importância do objeto e se sente onipotente."
    },
    {
      id: "psi-teoria-klein-e07",
      difficulty: "facil",
      question: "Na obra de Wilfred R. Bion ('Experiências em Grupos', 1961), como se denomina a modalidade grupal madura orientada à realidade, cooperação e aprendizado pela experiência?",
      options: [
        "Grupo de Pressuposto Básico de Dependência, voltado a aguardar passivamente um líder salvador.",
        "Grupo de Pressuposto Básico de Luta-Fuga, dedicado a localizar inimigos externos persecutórios.",
        "Grupo de Trabalho (Work Group), voltado à tarefa real, ao método racional e ao desenvolvimento coletivo.",
        "Grupo de Tela Beta, caracterizado pela evacuação coletiva de emoções não simbolizadas."
      ],
      correctIndex: 2,
      explanation: "Em 'Experiências em Grupos' (Bion, 1961), o Grupo de Trabalho opera em contato com a realidade, cooperação consciente e testagem de hipóteses, mantendo-se em constante tensão dinâmica com os estados regressivos dos grupos de pressupostos básicos."
    },
    {
      id: "psi-teoria-klein-e08",
      difficulty: "facil",
      question: "Quais são os três 'pressupostos básicos' (basic assumptions) inconscientes identificados por Wilfred Bion no funcionamento regressivo de grupos?",
      options: [
        "Cisão, idealização e negação onipotente do objeto parcial materno.",
        "Real, Simbólico e Imaginário articulados pela metáfora paterna coletiva.",
        "Holding físico, handling corporal e apresentação gradual de objetos sociais.",
        "Dependência (líder salvador), Luta-Fuga (inimigo a combater/evitar) e Acasalamento (esperança messiânica futura)."
      ],
      correctIndex: 3,
      explanation: "Em 'Experiências em Grupos' (1961), Bion descreveu três modalidades inconscientes que desviam o grupo de sua tarefa real para defender-se de angústias primitivas: Dependência (espera mágica por um provedor onisciente), Luta-Fuga (ataque ou fuga de uma ameaça) e Acasalamento (esperança messiânica num par ou ideia redentora futura)."
    },
    {
      id: "psi-teoria-klein-e09",
      difficulty: "facil",
      question: "Na teoria do pensar de Wilfred Bion (1962), o que são especificamente os 'elementos alfa'?",
      options: [
        "Dados emocionais e sensoriais já metabolizados pela função alfa, aptos para sonhar, lembrar e formar pensamentos.",
        "Impressões brutas e indigestíveis que só servem para evacuação motora, atuações impulsivas ou somatizações.",
        "Sintomas conversivos corporais produzidos pelo recalque edípico clássico nas neuroses histéricas.",
        "Significantes foracluídos que retornam do exterior sob a forma de alucinações auditivas."
      ],
      correctIndex: 0,
      explanation: "Em 'O Aprender com a Experiência' (Bion, 1962), a função alfa converte impressões brutas (elementos beta) em elementos alfa — unidades psíquicas imagéticas e emocionais armazenáveis na memória que constroem a barreira de contato e tornam possível o sonho e o pensamento simbólico."
    },
    {
      id: "psi-teoria-klein-e10",
      difficulty: "facil",
      question: "Na clínica bioniana, o que significa o aforismo de que, para pensar verdadeiramente, o sujeito precisa tolerar a frustração (a ausência do seio)?",
      options: [
        "Que quanto mais o bebê for negligenciado sem acolhimento, mais rápido desenvolverá inteligência abstrata.",
        "Que o pensamento nasce na ausência do objeto satisfatório: tolerar o 'não-seio' abre espaço para representar, em vez de evacuar.",
        "Que a frustração deve ser eliminada totalmente para que o aparelho mental permaneça em gratificação alucinatória.",
        "Que o pensar deriva apenas da memorização escolar de regras lógicas, independente dos afetos."
      ],
      correctIndex: 1,
      explanation: "Em 'Uma Teoria sobre o Pensar' (Bion, 1962), o encontro da pré-concepção inata do seio com a ausência real do seio gera frustração: se tolerada (com apoio da rêverie), essa ausência torna-se um pensamento; se intolerada, o 'não-seio' é sentido como um 'objeto mau presente' que precisa ser evacuado."
    },
    {
      id: "psi-teoria-klein-e11",
      difficulty: "facil",
      question: "Na notação afetivo-epistêmica criada por Wilfred Bion ('O Aprender com a Experiência', 1962), o que representam os três vínculos emocionais básicos L, H e K?",
      options: [
        "Libido (L), Holding (H) e Castração (K), sintetizando Freud, Winnicott e Lacan.",
        "Latência (L), Histeria (H) e Catarse (K), descrevendo os primeiros casos clínicos de Viena.",
        "Amor (Love — L), Ódio (Hate — H) e Conhecimento (Knowledge — K), eixos da experiência emocional viva.",
        "Linguagem (L), Hipnose (H) e Complexo (K), indicando fases técnicas da psicoterapia."
      ],
      correctIndex: 2,
      explanation: "Bion (1962) formalizou a vida emocional em três elos relacionais fundamentais: L (Love/Amor), H (Hate/Ódio) e K (Knowledge/vínculo de conhecer e aprender com a experiência emocional), aos quais se opõem seus negativos (-L, -H e especialmente -K, o ataque ativo ao saber e à verdade)."
    },
    {
      id: "psi-teoria-klein-e12",
      difficulty: "medio",
      question: "Em 'Inveja e Gratidão' (1957), Melanie Klein distingue 'inveja' de 'voracidade' (greed). Qual alternativa expressa corretamente essa diferença conceitual?",
      options: [
        "A voracidade é sempre triangular e edípica; a inveja refere-se exclusivamente ao medo de perder bens materiais.",
        "A inveja visa preservar o objeto bom intacto para usufruí-lo sempre; a voracidade destrói o objeto por indiferença.",
        "Ambas são defesas maníacas maduras que surgem apenas após a consolidação completa da posição depressiva.",
        "A voracidade busca esvaziar e sugar tudo de bom do objeto (introjeção ávida); a inveja busca estragar o objeto bom projetando nele o mal."
      ],
      correctIndex: 3,
      explanation: "Em 'Inveja e Gratidão' (Klein, 1957), embora ambas atuem na relação dual precoce, a voracidade é um desejo impetuoso de drenar e possuir toda a bondade do seio (destruindo-o por consequência de sua avidez), enquanto a inveja visa diretamente estragar a bondade do objeto bom por não tolerar que ela exista fora do self."
    },
    {
      id: "psi-teoria-klein-e13",
      difficulty: "medio",
      question: "Na teoria kleiniana do Édipo precoce, o que designa a fantasia inconsciente da 'figura parental combinada'?",
      options: [
        "A fantasia primitiva dos pais fundidos em coito ininterrupto e excludente, fonte de ciúme, inveja e angústia persecutória.",
        "A percepção madura e integrada de dois pais autônomos que mantêm relação amorosa criativa respeitada pela criança.",
        "A substituição simbólica do desejo materno pelo significante Nome-do-Pai na clínica estrutural lacaniana.",
        "A aliança consciente dos cuidadores na educação escolar durante a passagem para a adolescência."
      ],
      correctIndex: 0,
      explanation: "Descrita por Melanie Klein ('A Psicanálise de Crianças', 1932; 1945), a figura parental combinada é uma fantasia arcaica na qual o pênis paterno está fundido dentro do corpo materno numa união monstruosa ou gratificante que exclui o bebê; elaborá-la rumo à posição depressiva permite reconhecer o casal parental distinto e criativo."
    },
    {
      id: "psi-teoria-klein-e14",
      difficulty: "medio",
      question: "Seguindo Melanie Klein, Hanna Segal ('Notas sobre a Formação de Símbolos', 1957) formulou uma distinção clínica capital entre 'equação simbólica' e 'símbolo propriamente dito'. Qual exemplo clínico ilustra a equação simbólica?",
      options: [
        "Uma criança brinca que um bloco de madeira representa um trem, sabendo perfeitamente que continua sendo um bloco de madeira.",
        "Um violinista psicótico recusa-se a tocar em público dizendo 'não vou me masturbar em frente às pessoas', igualando concretamente o violino ao corpo.",
        "Um poeta utiliza a metáfora da tempestade para expressar um luto doloroso mantendo clara a diferença entre palavra e fato.",
        "Um analisando associa livremente um sonho com uma chave à lembrança de sua antiga casa de infância."
      ],
      correctIndex: 1,
      explanation: "No exemplo clássico de Hanna Segal (1957), na 'equação simbólica' (típica da posição esquizoparanoide e da psicose), o substituto é sentido concretamente como idêntico ao objeto original por identificação projetiva excessiva. Já na posição depressiva emerge o símbolo verdadeiro, que representa o objeto reconhecendo sua ausência e diferença."
    },
    {
      id: "psi-teoria-klein-e15",
      difficulty: "medio",
      question: "Ao atender um paciente que relata com frieza aparente sua rotina, a analista sente-se subitamente invadida por um desamparo paralisante e uma sensação aguda de inutilidade que não lhe eram habituais antes da sessão. Na tradição pós-kleiniana e bioniana, essa vivência é compreendida prioritariamente como:",
      options: [
        "Prova de incompatibilidade pessoal que obriga a analista a encerrar imediatamente o atendimento clínico.",
        "Sinal de recalque secundário da analista diante de temas intelectuais neutros trazidos pelo analisando.",
        "Efeito de identificação projetiva comunicativa: o paciente evacua na mente da analista um desamparo ainda impensável para que ela o contenha.",
        "Manifestação de defesa maníaca da analista voltada a triunfar onipotentemente sobre a dependência do paciente."
      ],
      correctIndex: 2,
      explanation: "A partir de Bion (1962), Paula Heimann (1950), León Grinberg e Thomas Ogden, a identificação projetiva opera intersubjetivamente: o paciente induz no analista o afeto insuportável que ainda não consegue pensar em palavras; ao suportar e metabolizar (rêverie) essa contratransferência sem atuá-la, a analista devolve sentido."
    },
    {
      id: "psi-teoria-klein-e16",
      difficulty: "medio",
      question: "Na clínica kleiniana, qual distinção diferencia a 'culpa persecutória' (arcaica) da 'culpa depressiva' (integrada)?",
      options: [
        "A culpa persecutória motiva reparação amorosa; a culpa depressiva gera apenas medo de vingança e retaliação.",
        "Ambas pertencem exclusivamente ao período pós-edípico tardio descrito por Freud após os cinco anos de idade.",
        "A culpa depressiva bloqueia qualquer empatia pelo outro; a culpa persecutória fortalece a gratidão interna.",
        "A culpa persecutória teme punição cruel de um Superego arcaico punitivo; a culpa depressiva preocupa-se com o dano ao objeto amado e busca reparar."
      ],
      correctIndex: 3,
      explanation: "Melanie Klein (1946; 1957) e Hanna Segal destacam que nem toda culpa é madura: a culpa persecutória (pré-depressiva, sob Superego arcaico severo) centra-se no pavor de retaliação e pode gerar desespero ou paralisia, enquanto a culpa depressiva centra-se no amor ao objeto e impulsiona reparação verdadeira."
    },
    {
      id: "psi-teoria-klein-e17",
      difficulty: "medio",
      question: "Na teoria da reparação de Melanie Klein e Hanna Segal, como se caracteriza a 'reparação obsessiva' em contraste com a reparação genuína?",
      options: [
        "Busca controlar magicamente o dano por rituais rígidos e repetitivos movidos por ansiedade persecutória, sem aceitar a autonomia do objeto.",
        "Reconhece livremente a dor da perda e aceita que o objeto possui vida independente fora do controle do sujeito.",
        "Envolve o uso criativo de símbolos artísticos e empatia genuína sustentada pelo predomínio do amor sobre o ódio.",
        "Dispensa qualquer defesa compulsiva por já ter superado inteiramente a ambivalência da posição depressiva."
      ],
      correctIndex: 0,
      explanation: "Hanna Segal (1975) diferencia três formas de reparação: a genuína (criativa, realista e empática), a maníaca (onipotente e triunfalista, negando a gravidade do dano) e a obsessiva (ritualística, rígida e ansiosa, voltada a aplacar um objeto vingativo em vez de cuidar amorosamente)."
    },
    {
      id: "psi-teoria-klein-e18",
      difficulty: "medio",
      question: "No modelo bioniano do aparelho mental ('O Aprender com a Experiência', 1962), qual função estrutural exerce a 'barreira de contato' formada pelo entrelaçamento de elementos alfa?",
      options: [
        "Impede completamente que o sujeito sonhe durante a noite para evitar contaminação da consciência.",
        "Separa e ao mesmo tempo articula de modo permeável consciente e inconsciente, preservando o sonhar e o contato com a realidade.",
        "Aglutina elementos beta brutos numa massa impermeável que destrói a diferença entre vigília e alucinação.",
        "Substitui o conceito de função alfa ao bloquear qualquer entrada de percepções sensoriais externas."
      ],
      correctIndex: 1,
      explanation: "Para Bion (1962), a barreira de contato — construída continuamente por elementos alfa — funciona como membrana semipermeável que distingue estar acordado de estar sonhando, vigília de inconsciente. Quando a função alfa falha, forma-se em seu lugar a 'tela beta' (beta-screen), gerando confusão e impactos evacuativos."
    },
    {
      id: "psi-teoria-klein-e19",
      difficulty: "medio",
      question: "Em 'Experiências em Grupos' (Bion, 1961), uma equipe de saúde em crise para de discutir protocolos concretos e passa semanas esperando que 'o novo diretor carismático resolva tudo sozinho', adotando passividade coletiva. Que pressuposto básico predomina nessa cena?",
      options: [
        "Grupo de Trabalho maduro, pois a equipe delegou eficientemente tarefas conforme a realidade externa.",
        "Pressuposto Básico de Luta-Fuga, centrado em expulsar um bode expiatório ameaçador da instituição.",
        "Pressuposto Básico de Dependência, atribuindo poder onisciente e salvador a uma figura única para evitar a angústia da tarefa.",
        "Pressuposto Básico de Acasalamento, focado na expectativa messiânica de que dois subgrupos gerem uma solução futura."
      ],
      correctIndex: 2,
      explanation: "No Pressuposto Básico de Dependência (Bion, 1961), o grupo reúne-se inconscientemente para ser nutrido e salvo por um líder idealizado onipotente, regredindo à passividade e frequentemente atacando esse mesmo líder com decepção furiosa assim que ele revela limites humanos."
    },
    {
      id: "psi-teoria-klein-e20",
      difficulty: "medio",
      question: "Na clínica kleiniana ('Inveja e Gratidão', 1957), como a inveja primária intensa explica certas 'reações terapêuticas negativas' em análise?",
      options: [
        "O paciente piora porque o analista jamais formulou qualquer interpretação coerente ao longo do tratamento.",
        "O paciente melhora rapidamente por gratidão, mas simula piora consciente apenas para manter o vínculo por mais tempo.",
        "A piora ocorre unicamente por fatores orgânicos externos sem relação com a dinâmica transferencial da sessão.",
        "Justamente quando uma interpretação boa traz alívio e clareza, a inveja ataca o valor do analista e estraga o ganho para não tolerar depender dele."
      ],
      correctIndex: 3,
      explanation: "Klein (1957) aprofunda a reação terapêutica negativa descrita por Freud (1923): quando o paciente percebe que recebeu algo verdadeiramente bom e fecundo da mente do analista, a inveja primária pode despertar o impulso inconsciente de desvalorizar, esquecer ou sabotar o progresso para destruir a fonte boa."
    },
    {
      id: "psi-teoria-klein-e21",
      difficulty: "medio",
      question: "Na teoria de Wilfred Bion, o que caracteriza o vínculo negativo de conhecimento designado pela notação '-K' (menos K)?",
      options: [
        "Um ataque ativo contra o aprender e o compreender, esvaziando o sentido das palavras e substituindo a verdade emocional por superioridade moral falsa.",
        "A simples falta de escolaridade formal ou o desconhecimento temporário de um fato objetivo antes de estudá-lo.",
        "A capacidade negativa do analista de suportar o não-saber sem buscar explicações teóricas prematuras.",
        "O estado saudável de curiosidade infantil que precede a elaboração da posição depressiva integrada."
      ],
      correctIndex: 0,
      explanation: "Em 'O Aprender com a Experiência' (Bion, 1962), '-K' não é mera ignorância neutra: é o 'mal-entendido ativo', o ódio à verdade emocional em que a mente despoja os vínculos de significado, produzindo arrogância, moralismo vazio e impossibilidade de aprender com a experiência."
    },
    {
      id: "psi-teoria-klein-e22",
      difficulty: "medio",
      question: "Na teoria do pensar de Bion (1962), qual sequência descreve a gênese do conhecimento a partir das 'pré-concepções' inatas?",
      options: [
        "Elemento beta + negação onipotente gera imediatamente uma abstração científica madura sem contato com a realidade.",
        "Pré-concepção (expectativa aberta) + realização positiva gera uma concepção; pré-concepção + realização negativa (frustração tolerada) gera um pensamento.",
        "Realização negativa + evacuação imediata em atuação produz diretamente a barreira de contato simbólica.",
        "Concepção fechada + tela beta impede qualquer frustração e gera a função alfa autônoma no nascimento."
      ],
      correctIndex: 1,
      explanation: "Em 'Uma Teoria sobre o Pensar' (1962), Bion propõe que o bebê traz uma pré-concepção (como um pensamento vazio à espera do seio): o encontro real com o seio (realização) forma a concepção, mas é o encontro com a falta do seio — se a frustração puder ser suportada — que dá origem ao pensamento propriamente dito."
    },
    {
      id: "psi-teoria-klein-e23",
      difficulty: "dificil",
      question: "Em 'Diferenciação entre a Personalidade Psicótica e a Não Psicótica' (1957), qual tese estrutural inovadora Wilfred Bion propõe sobre o psiquismo?",
      options: [
        "Divide os seres humanos em dois grupos rígidos e excludentes: neuróticos puros sem traços psicóticos e psicóticos sem nenhuma área saudável.",
        "Afirma que a parte psicótica da personalidade desaparece completamente após o primeiro ano de vida no desenvolvimento comum.",
        "Sustenta que coexistem no mesmo sujeito uma parte psicótica (ódio à realidade, ataques aos vínculos) e uma parte não psicótica, em proporções variáveis.",
        "Reduz a psicose exclusivamente a um déficit sensorial periférico sem participação de defesas como cisão ou identificação projetiva."
      ],
      correctIndex: 2,
      explanation: "No ensaio de 1957 ('Estudos Psicanalíticos Revisados'), Bion revoluciona a clínica ao propor que todo paciente psicótico conserva uma parte não psicótica acessível ao contato analítico e, inversamente, pacientes neuróticos abrigam núcleos psicóticos marcados por intolerância à frustração e cisão minuciosa."
    },
    {
      id: "psi-teoria-klein-e24",
      difficulty: "dificil",
      question: "No mesmo estudo de 1957 sobre a parte psicótica da personalidade, como Wilfred Bion explica a formação dos 'objetos bizarros' na psicose?",
      options: [
        "São apenas objetos transicionais lúdicos elaborados na área intermediária durante a primeira infância.",
        "São metáforas poéticas criadas pela função alfa bem-sucedida para simbolizar a perda na posição depressiva.",
        "São lembranças encobridoras neuróticas formadas por condensação e deslocamento no processo secundário.",
        "Surgem quando fragmentos do aparelho perceptivo são cindidos violentamente e projetados em objetos reais, que passam a ser sentidos como hostis e dotados de mente própria."
      ],
      correctIndex: 3,
      explanation: "Para Bion (1957), sob ódio intenso à realidade, a parte psicótica realiza cisão minuciosa do próprio aparelho perceptivo e o expulsa via identificação projetiva excessiva para dentro de objetos externos (ex.: um toca-discos que 'espiona' o sujeito), criando objetos bizarros carregados de fragmentos do Ego e Superego."
    },
    {
      id: "psi-teoria-klein-e25",
      difficulty: "dificil",
      question: "Em 'Atenção e Interpretação' (1970), Wilfred Bion descreve três modos de relação possíveis entre continente (♀) e contido (♂). Qual alternativa os define corretamente?",
      options: [
        "Comensal (coexistem sem afetar-se), simbiótico (interação fértil que promove crescimento mútuo) e parasitário (interação destrutiva que produz inveja e esvaziamento de ambos).",
        "Oral (sucção primária), anal (retenção e controle) e fálico (triangulação edípica clássica).",
        "Imaginário (captura especular), simbólico (lei da linguagem) e real (resto impossível de nomear).",
        "Primário (defesas arcaicas), secundário (defesas neuróticas) e maduro (sublimação e altruísmo)."
      ],
      correctIndex: 0,
      explanation: "Em 'Atenção e Interpretação' (1970), Bion analisa as configurações de ♀♂: na relação simbiótica, continente e contido se enriquecem mutuamente (como na rêverie criativa e no diálogo analítico vivo); na relação comensal, permanecem paralelos sem choque nem transformação; na parasitária, o vínculo gera destruição mútua e inveja."
    },
    {
      id: "psi-teoria-klein-e26",
      difficulty: "dificil",
      question: "Em 'Transformações' (1965) e 'Atenção e Interpretação' (1970), o que Wilfred Bion procura indicar por meio do símbolo 'O'?",
      options: [
        "O objeto parcial bom idealizado que o bebê cinde do objeto mau na posição esquizoparanoide.",
        "A realidade última, a verdade emocional incognoscível em si mesma da sessão, que só pode ser 'sendo' (em uníssono) e conhecida parcialmente via transformações.",
        "O objeto perdido melancólico incorporado narcisicamente pelo Ego sob ataques do Superego.",
        "A origem cronológica exata do trauma infantil verificável em documentos objetivos da biografia."
      ],
      correctIndex: 1,
      explanation: "Dialogando com a 'coisa-em-si' de Kant, Bion (1965; 1970) denomina 'O' a realidade última ou verdade viva do encontro analítico: não se pode possuí-la inteiramente pelo intelecto (K), mas apenas aproximar-se dela em 'uníssono' (at-one-ment) mediante transformações em O e disciplina 'sem memória e sem desejo'."
    },
    {
      id: "psi-teoria-klein-e27",
      difficulty: "dificil",
      question: "Tomando emprestada uma expressão do poeta John Keats em 'Atenção e Interpretação' (1970), o que Bion define como 'Capacidade Negativa' do psicanalista?",
      options: [
        "A recusa sistemática em acolher sentimentos positivos do paciente durante as primeiras entrevistas.",
        "A tendência da parte psicótica da mente a negar a realidade externa por meio de ataques aos vínculos.",
        "A aptidão de permanecer em incertezas, mistérios e dúvidas sem correr irritadiçamente atrás de fatos, razões ou teorias fechadas.",
        "A formulação de interpretações exclusivamente negativas para frustrar o desejo transferencial do analisando."
      ],
      correctIndex: 2,
      explanation: "Em 'Atenção e Interpretação' (1970), Bion retoma a carta de John Keats (1817) para caracterizar a postura do analista de fé na experiência viva: suportar a angústia de não saber (Ps) sem agarrar-se prematuramente a jargões ou diagnósticos saturados, até que um 'fato selecionado' revele a coerência emocional da sessão."
    },
    {
      id: "psi-teoria-klein-e28",
      difficulty: "dificil",
      question: "Na epistemologia bioniana ('Elementos de Psicanálise', 1963), qual é a finalidade clínica da 'Grade' (The Grid) construída por Wilfred Bion?",
      options: [
        "Servir como questionário diagnóstico preenchido pelo paciente antes de cada sessão para pontuar gravidade sintomática.",
        "Substituir a escuta clínica viva por um algoritmo rígido de interpretações padronizadas durante a consulta.",
        "Mapear exclusivamente as relações de parentesco de três gerações na terapia familiar sistêmica.",
        "Oferecer um instrumento de reflexão pós-sessão que cruza o desenvolvimento dos pensamentos (eixo genético) com os usos que a mente faz deles."
      ],
      correctIndex: 3,
      explanation: "Bion ('Elementos de Psicanálise', 1963) advertia que a Grade nunca deve ser usada durante a sessão (o que destruiria a escuta 'sem memória e sem desejo'), mas fora dela como exercício analítico: seu eixo vertical vai dos elementos beta ao cálculo algébrico, e o horizontal classifica os usos (hipótese definitória, coluna 2/mentira, notação, atenção, investigação, ação)."
    },
    {
      id: "psi-teoria-klein-e29",
      difficulty: "dificil",
      question: "Na teoria de Wilfred Bion, o que ocorre no fenômeno da 'reversão da função alfa' e na formação da 'tela beta' (beta-screen)?",
      options: [
        "Elementos alfa já formados são despojados de sentido e convertidos em elementos beta, formando uma barreira que provoca atuações emocionais no analista em vez de diálogo simbólico.",
        "A função alfa acelera seu ritmo natural, transformando rapidamente traumas infantis em memórias narrativas lúcidas.",
        "A barreira de contato torna-se ainda mais flexível, ampliando a capacidade de sonhar durante o sono REM.",
        "O paciente abandona a cisão esquizoparanoide e ingressa estavelmente na reparação criativa da posição depressiva."
      ],
      correctIndex: 0,
      explanation: "Em 'O Aprender com a Experiência' (1962), Bion descreve a reversão da função alfa na psicose: em vez de digerir vivências, o aparelho desmantela elementos alfa, substituindo a barreira de contato por uma 'tela beta' composta de elementos indigestos cuja força evacuativa tende a mobilizar reações contratransferenciais intensas no analista."
    },
    {
      id: "psi-teoria-klein-e30",
      difficulty: "dificil",
      question: "Em 'Transformações' (1965), inspirado no matemático Henri Poincaré, qual papel cumpre o 'fato selecionado' (selected fact) na oscilação Ps ↔ D?",
      options: [
        "É uma teoria preconcebida que o analista impõe rigidamente ao discurso do paciente desde o início da sessão.",
        "É um elemento ou emoção que subitamente confere coerência e sentido novo a dados antes dispersos, precipitando a passagem de Ps para D.",
        "É uma lembrança factual verificada externamente junto aos familiares para validar o relato do paciente.",
        "É um mecanismo defensivo de racionalização destinado a manter intacta a cisão esquizoparanoide."
      ],
      correctIndex: 1,
      explanation: "Para Bion ('O Aprender com a Experiência', 1962; 'Elementos', 1963), diferente da 'ideia supervalorizada' (rígida e dogmática), o fato selecionado emerge espontaneamente da experiência emocional quando se suporta a fragmentação (Ps), sintetizando elementos aparentemente desconexos numa nova integração compreensiva (D)."
    },
    {
      id: "psi-teoria-klein-e31",
      difficulty: "dificil",
      question: "Na clínica kleiniana e pós-kleiniana (Betty Joseph; John Steiner), o que designam os 'refúgios psíquicos' (psychic retreats) ou organizações patológicas defensivas?",
      options: [
        "Espaços potenciais saudáveis onde o paciente brinca criativamente com objetos transicionais.",
        "Períodos breves de repouso saudável em não-integração sustentados por uma mãe suficientemente boa.",
        "Sistemas defensivos rígidos e estáveis onde o paciente se abriga para escapar tanto da angústia persecutória (Ps) quanto da dor depressiva (D), travando o contato vivo.",
        "Sintomas conversivos passageiros que se dissolvem rapidamente após a recordação catártica inicial."
      ],
      correctIndex: 2,
      explanation: "Desenvolvendo Klein e Bion, John Steiner ('Refúgios Psíquicos', 1993) e Betty Joseph mostraram que certos pacientes constroem organizações narcísicas/borderline altamente estáveis — um 'esconderijo' de frieza, superioridade ou masoquismo — para evitar simultaneamente o terror de Ps e a dor de perda/culpa de D, exigindo paciência técnica."
    },
    {
      id: "psi-teoria-klein-e32",
      difficulty: "dificil",
      question: "Na psicanálise kleiniana de crianças e adultos, por que Melanie Klein insistia na interpretação precoce da 'angústia dominante' e da 'transferência negativa' em vez de buscar apenas gratificar ou tranquilizar o paciente?",
      options: [
        "Porque buscava punir a agressividade infantil por meio de autoridade pedagógica para apressar a adaptação escolar.",
        "Porque julgava inexistente a transferência positiva na clínica psicanalítica de crianças e adolescentes.",
        "Porque desconsiderava qualquer necessidade de aliança terapêutica ou estabilidade do enquadre analítico.",
        "Porque nomear e analisar a angústia persecutória e o ódio na transferência reduz o terror oculto e libera justamente a confiança e a transferência positiva."
      ],
      correctIndex: 3,
      explanation: "Em 'A Psicanálise de Crianças' (1932) e nas Discussões Controversas frente a Anna Freud, Klein demonstrou clinicamente que evitar ou adoçar a angústia negativa a mantém intacta e persecutória; interpretar com precisão o ponto de maior angústia e hostilidade transferencial alivia o sofrimento e consolida o vínculo analítico."
    }
  ]);

  // =========================================================================
  // 5. MECANISMOS DE DEFESA & TRANSFERÊNCIA (20 novas: 7F / 7M / 6D)
  // =========================================================================
  add("psi-teoria-posfreud", [
    {
      id: "psi-teoria-posfreud-e01",
      difficulty: "facil",
      question: "Na classificação psicodinâmica contemporânea (George Vaillant; Nancy McWilliams, 2014), quais mecanismos são reconhecidos como 'defesas maduras' associadas à flexibilidade e à saúde psíquica?",
      options: [
        "Cisão primitiva, controle onipotente, negação psicótica e projeção paranoide rígida.",
        "Sublimação, humor, altruísmo e antecipação realista, que manejam conflitos sem distorcer gravemente a realidade.",
        "Anulação retroativa mágica, isolamento rígido do afeto e formação reativa inflexível.",
        "Foraclusão do significante primordial, desmentido fetichista e somatização evacuativa."
      ],
      correctIndex: 1,
      explanation: "Na hierarquia de Vaillant e McWilliams ('Diagnóstico Psicanalítico', 2014), defesas maduras como sublimação, humor, altruísmo e antecipação permitem modular angústia mantendo contato com a realidade e com os outros — diferentemente das defesas primárias (cisão, projeção) ou neuróticas rígidas."
    },
    {
      id: "psi-teoria-posfreud-e02",
      difficulty: "facil",
      question: "No ensaio 'O Ego e os Mecanismos de Defesa' (1936), Anna Freud sistematizou (em diálogo com Sándor Ferenczi) o mecanismo de 'identificação com o agressor'. Em que ele consiste?",
      options: [
        "Na recusa consciente de obedecer a qualquer figura de autoridade para afirmar autonomia madura.",
        "No deslocamento da raiva sentida contra um superior para um objeto inanimado mais seguro.",
        "Na assunção inconsciente dos traços, gestos ou papel ameaçador de quem amedronta, convertendo passividade em domínio ativo.",
        "Na idealização irrestrita da figura protetora materna para compensar falhas do ambiente precoce."
      ],
      correctIndex: 2,
      explanation: "Descrita clinicamente por Ferenczi (1933) e sistematizada por Anna Freud (1936), a identificação com o agressor protege o Ego diante do desamparo: ao encarnar o papel de quem ameaça (como a criança que brinca de médico severo após uma consulta dolorosa), o sujeito tenta dominar o terror sofrido passivamente."
    },
    {
      id: "psi-teoria-posfreud-e03",
      difficulty: "facil",
      question: "Na distinção proposta por Nancy McWilliams (2014) entre defesas primárias (primitivas) e defesas secundárias (de ordem superior), qual característica define as defesas primárias?",
      options: [
        "Operam sobre limites já bem consolidados entre Ego, Id e Superego, agindo apenas sobre representações verbais.",
        "Aparecem exclusivamente após o período de latência, quando o pensamento abstrato está plenamente formado.",
        "Exigem alto grau de integração simbólica e capacidade de tolerar simultaneamente amor e ódio pelo mesmo objeto.",
        "Operam de modo global na fronteira entre o self e o mundo externo, pré-verbalmente, frequentemente distorcendo a realidade."
      ],
      correctIndex: 3,
      explanation: "Segundo McWilliams ('Diagnóstico Psicanalítico', 2014), defesas primárias (como retraimento primitivo, negação, controle onipotente, cisão e projeção) são precoces e indiferenciadas, afetando a fronteira eu/mundo; já as secundárias (recalque, racionalização, intelectualização, formação reativa) atuam nas fronteiras internas entre instâncias psíquicas."
    },
    {
      id: "psi-teoria-posfreud-e04",
      difficulty: "facil",
      question: "Em 'A Dinâmica da Transferência' (1912), qual distinção prática Freud estabelece entre os diferentes tipos de transferência no curso do tratamento?",
      options: [
        "A transferência positiva de afetos ternos sustenta o trabalho clínico; a transferência negativa e a erótica recalcada tendem a operar como resistência.",
        "A transferência positiva deve ser eliminada logo na primeira sessão, enquanto apenas a transferência negativa sustenta a aliança.",
        "A transferência erótica deve ser correspondida concretamente pelo analista para reparar traumas amorosos da infância.",
        "Todos os tipos de transferência ocorrem exclusivamente fora do consultório, sem relação com as resistências da sessão."
      ],
      correctIndex: 0,
      explanation: "Em Freud (1912), os sentimentos ternos e confiantes da transferência positiva (irrepreensível) impulsionam a análise, enquanto a hostilidade (transferência negativa) e o enamoramento recalcado (transferência erótica) são frequentemente recrutados pela resistência quando material conflituoso se aproxima — devendo ser analisados, jamais atuados."
    },
    {
      id: "psi-teoria-posfreud-e05",
      difficulty: "facil",
      question: "Na técnica psicanalítica, o que define a noção de 'aliança terapêutica' (ou 'aliança de trabalho'), formulada por Elizabeth Zetzel e Ralph Greenson?",
      options: [
        "A fusão afetiva simétrica em que analista e paciente trocam confidências pessoais para criar amizade.",
        "A parte relativamente racional e colaborativa do Ego do paciente que se une ao analista no propósito de compreender seus conflitos.",
        "A submissão passiva e acrítica do analisando às interpretações autoritárias proferidas pelo terapeuta.",
        "O conjunto das fantasias eróticas inconscientes dirigidas à figura do analista durante a regressão clínica."
      ],
      correctIndex: 1,
      explanation: "Zetzel (1956) e Greenson (1965) distinguiram a aliança de trabalho da neurose de transferência: mesmo quando o paciente vive raiva ou desconfiança transferenciais, a aliança realista preserva o compromisso compartilhado de investigar o que acontece em vez de romper o enquadre."
    },
    {
      id: "psi-teoria-posfreud-e06",
      difficulty: "facil",
      question: "Como se define o mecanismo defensivo da 'introjeção' em contraste direto com a projeção?",
      options: [
        "Expelir para fora do self um impulso inaceitável e atribuí-lo a outra pessoa do ambiente externo.",
        "Separar uma lembrança dolorosa de sua carga emocional correspondente para relatá-la com frieza lógica.",
        "Assimilar inconscientemente para dentro do psiquismo traços, normas ou atributos de um objeto externo significativo.",
        "Canalizar impulsos sexuais recalcados para produções estéticas e científicas valorizadas pela cultura."
      ],
      correctIndex: 2,
      explanation: "Introduzida por Sándor Ferenczi (1909) e incorporada por Freud e McWilliams (2014), a introjeção é o movimento inverso da projeção: aquilo que vinha de fora (voz crítica, cuidado, valores de uma figura significativa) passa a ser vivido como pertencente ao interior do próprio sujeito."
    },
    {
      id: "psi-teoria-posfreud-e07",
      difficulty: "facil",
      question: "Na clínica psicanalítica, o que expressa o termo 'atuação' (acting out) em oposição ao trabalho de recordar e simbolizar em palavras?",
      options: [
        "A encenação deliberada de papéis em psicodrama grupal conduzida sob orientação diretiva do terapeuta.",
        "O ato consciente de cumprir pontualmente o horário e os honorários combinados no contrato clínico.",
        "A recuperação lúcida de uma memória infantil dolorosa acompanhada de choro elaborado na sessão.",
        "A descarga em ação impulsiva, dentro ou fora da sessão, de conflitos e afetos inconscientes que o sujeito não consegue ainda pôr em palavras."
      ],
      correctIndex: 3,
      explanation: "A partir de 'Recordar, Repetir e Elaborar' (Freud, 1914), o acting out (agieren) ocorre quando a tensão transferencial ou pulsional dribla a simbolização verbal e se manifesta diretamente em condutas impulsivas (faltas súbitas, rupturas precipitadas, provocações), exigindo contenção e elaboração simbólica."
    },
    {
      id: "psi-teoria-posfreud-e08",
      difficulty: "medio",
      question: "Em 'O Recalque' (1915), Freud distingue dois tempos estruturais desse mecanismo: o 'recalque originário' (Urverdrängung) e o 'recalque propriamente dito' (secundário). Como se articulam?",
      options: [
        "O recalque originário fixa um núcleo primordial jamais consciente por contrainvestimento; o secundário incide depois sobre derivados associativos atraídos por esse núcleo.",
        "O recalque originário ocorre apenas na vida adulta após traumas graves; o secundário acontece no nascimento.",
        "O recalque secundário elimina definitivamente a representação do inconsciente; o originário devolve-a ao sistema Consciente.",
        "Ambos atuam apenas mediante supressão voluntária consciente de pensamentos desagradáveis durante a vigília."
      ],
      correctIndex: 0,
      explanation: "Em 'O Recalque' (Freud, 1915), o recalque originário funda a própria clivagem do inconsciente ao recusar o acesso à consciência a um primeiro representante pulsional; o recalque secundário (ou posterior) combina repulsão vinda da consciência e atração exercida pelo já recalcado originariamente."
    },
    {
      id: "psi-teoria-posfreud-e09",
      difficulty: "medio",
      question: "Um paciente passa a se queixar do rigor implacável de seu chefe, mas na mesma semana atrasa o pagamento do analista, esquece sessões e reage com desconfiança como se o analista fosse puni-lo severamente. Segundo Freud (1914), a concentração dos conflitos antigos na cena analítica configura a:",
      options: [
        "Sublimação transferencial, indicando que o conflito edípico já foi transformado em atividade criativa.",
        "Neurose de transferência, reedição viva do conflito neurótico no campo protegido da análise onde pode ser elaborado.",
        "Contratransferência concordante, revelando que o analista está projetando traumas pessoais no paciente.",
        "Reação terapêutica negativa, provando que a continuidade do tratamento agrava irreversivelmente o quadro."
      ],
      correctIndex: 1,
      explanation: "Em 'Recordar, Repetir e Elaborar' (1914), Freud define a neurose de transferência como uma 'doença artificial' intermediária entre a neurose cotidiana e a vida: ao trazer os padrões infantis para a relação viva com o analista, torna o inimigo presente 'em efígie' acessível à interpretação e elaboração."
    },
    {
      id: "psi-teoria-posfreud-e10",
      difficulty: "medio",
      question: "Em 'Observações sobre o Amor Transferencial' (1915), qual orientação ética e técnica Freud formula diante de um paciente que declara paixão intensa pelo analista e exige reciprocidade?",
      options: [
        "Encerrar bruscamente o tratamento no mesmo dia ou repreender moralmente o paciente pela inadequação do desejo.",
        "Corresponder discretamente ao sentimento fora do consultório para oferecer uma experiência amorosa reparadora.",
        "Não retribuir nem repreender o afeto, sustentando a regra de abstinência para investigar suas raízes inconscientes e resistenciais.",
        "Ignorar o relato mudando imediatamente de assunto para evitar qualquer desconforto emocional nas sessões seguintes."
      ],
      correctIndex: 2,
      explanation: "Em 1915, Freud estabelece um marco ético-técnico: o amor de transferência é autêntico para o paciente, mas determinado pela situação analítica e frequentemente a serviço da resistência. Recusá-lo moralmente ou satisfazê-lo destrói a análise; mantê-lo em abstinência permite desvendá-lo em palavras."
    },
    {
      id: "psi-teoria-posfreud-e11",
      difficulty: "medio",
      question: "Na sistematização da contratransferência por Heinrich Racker ('Estudos sobre Técnica Psicanalítica', 1957), qual exemplo ilustra especificamente a 'contratransferência complementar'?",
      options: [
        "O analista sente empatia profunda pela tristeza e solidão do paciente, sintonizando-se com o próprio Ego sofredor dele.",
        "O analista sente-se cansado exclusivamente porque dormiu pouco na noite anterior, sem relação com o relato do paciente.",
        "O analista interpreta de modo técnico neutro um sonho relatado no final da sessão sem notar nenhum afeto particular.",
        "Diante de um paciente submisso que teme críticas paternas, o analista surpreende-se sentindo irritação impaciente e vontade de repreendê-lo como um pai severo."
      ],
      correctIndex: 3,
      explanation: "Racker (1957) diferenciou a contratransferência concordante (identificação empática do analista com o Ego/Id do paciente) da contratransferência complementar (identificação inconsciente do analista com os objetos internos do paciente — aqui, o pai crítico). Perceber esse papel sem atuá-lo ilumina a cena transferencial."
    },
    {
      id: "psi-teoria-posfreud-e12",
      difficulty: "medio",
      question: "Como a psicanálise clínica diferencia a 'neutralidade analítica' e a 'regra de abstinência' da frieza afetiva ou da indiferença humana?",
      options: [
        "Neutralidade é não tomar partido nas instâncias conflitivas nem impor ideais pessoais; abstinência evita gratificações substitutivas que apaguem o desejo de elaborar — mantendo calor e escuta humana.",
        "Neutralidade exige expressão facial rígida e silêncio absoluto durante meses para simular um espelho frio e distante.",
        "Abstinência significa proibir o paciente de tomar decisões práticas fora do consultório enquanto durar a análise.",
        "Ambas recomendam que o analista jamais demonstre empatia, humor ou acolhimento humano diante de crises agudas."
      ],
      correctIndex: 0,
      explanation: "Em Freud (1912; 1915; 1919) e Anna Freud (1936 — 'equidistância entre Id, Ego e Superego'), neutralidade não é frieza robótica, mas respeito ético que evita moralismo e doutrinação; abstinência evita tamponar a falta com conselhos ou gratificações que anestesiem a busca subjetiva."
    },
    {
      id: "psi-teoria-posfreud-e13",
      difficulty: "medio",
      question: "Diante da crítica construtiva de um professor, Marcos passa imediatamente a desprezar o docente como 'medíocre e ultrapassado', embora na véspera o elogiasse como 'um gênio inigualável'. Qual par de defesas primárias está em jogo?",
      options: [
        "Sublimação criativa e antecipação realista voltadas à maturação da autonomia acadêmica.",
        "Idealização primitiva e desvalorização defensiva, oscilando abruptamente para proteger a autoestima frágil.",
        "Isolamento do afeto e anulação retroativa típicas de cerimoniais obsessivos de contagem.",
        "Formação reativa e deslocamento fóbico estruturados em torno da angústia de castração."
      ],
      correctIndex: 1,
      explanation: "Conforme Otto Kernberg e Nancy McWilliams (2014), idealização e desvalorização primitivas são faces complementares da cisão (splitting): quando o objeto idealizado frustra ou fere a autoestima narcísica, é derrubado subitamente à condição de 'inútil', protegendo o sujeito da dor da decepção e da ambivalência."
    },
    {
      id: "psi-teoria-posfreud-e14",
      difficulty: "medio",
      question: "Na metapsicologia freudiana ('O Recalque', 1915), por que o recalque exige um gasto contínuo de energia psíquica denominado 'contrainvestimento'?",
      options: [
        "Porque o conteúdo recalcado morre imediatamente, mas o sistema Consciente precisa preencher o espaço vazio deixado.",
        "Porque o analista exige que o paciente memorize interpretações complexas entre uma sessão e outra.",
        "Porque a representação recalcada segue ativa e pressionando para retornar à consciência, obrigando o Ego a sustentar uma barreira permanente.",
        "Porque o contrainvestimento ocorre apenas durante o sono REM para produzir sonhos de realização de desejo."
      ],
      correctIndex: 2,
      explanation: "Freud (1915) compara o recalque a um esforço muscular constante: como a pulsão exerce pressão ininterrupta, manter a representação fora da consciência demanda contrainvestimento contínuo (por exemplo, a formação reativa) — o que explica o cansaço psíquico e a liberação de energia quando um conflito é elaborado."
    },
    {
      id: "psi-teoria-posfreud-e15",
      difficulty: "dificil",
      question: "No apêndice de 'Inibição, Sintoma e Angústia' (1926), Freud sistematiza cinco tipos distintos de resistência provenientes das três instâncias da segunda tópica. Qual alternativa distribui corretamente essas cinco resistências?",
      options: [
        "Todas as cinco resistências provêm exclusivamente do Id, manifestando-se apenas como esquecimento voluntário de horários.",
        "Quatro provêm do Superego moral e uma única provém do sistema Pré-consciente durante a elaboração secundária.",
        "Duas provêm da realidade externa familiar e três correspondem aos registros lacanianos Real, Simbólico e Imaginário.",
        "Três provêm do Ego (recalque, transferência e ganho secundário), uma do Id (compulsão à repetição) e uma do Superego (culpa inconsciente)."
      ],
      correctIndex: 3,
      explanation: "Em 'Inibição, Sintoma e Angústia' (1926), Freud aprofunda a clínica da resistência: o Ego resiste pelo recalque, pela transferência e pelo ganho secundário; o Id resiste pela inércia/compulsão à repetição (que exige elaboração/Durcharbeiten); e o Superego resiste pelo sentimento inconsciente de culpa e necessidade de punição."
    },
    {
      id: "psi-teoria-posfreud-e16",
      difficulty: "dificil",
      question: "Em 'O Eu e o Id' (1923), qual fenômeno clínico paradoxal Freud denominou 'reação terapêutica negativa' e a qual resistência estrutural ele o vinculou?",
      options: [
        "A piora sintomática ou o agravamento do sofrimento justamente após um progresso claro ou reconhecimento positivo em análise, ligado à resistência do Superego e à culpa inconsciente.",
        "A melhora abrupta e superficial dos sintomas na primeira entrevista por sugestão hipnótica positiva.",
        "A recusa consciente de pagar os honorários combinados quando o paciente discorda do diagnóstico inicial.",
        "O alívio transitório obtido pela catarse verbal seguida de esquecimento simples da sessão seguinte."
      ],
      correctIndex: 0,
      explanation: "Em 'O Eu e o Id' (1923), Freud observa pacientes que reagem de maneira invertida ao avanço da cura: diante de qualquer elogio ou melhora real, o sofrimento piora porque um sentimento inconsciente de culpa (resistência do Superego) proíbe o sujeito de se sentir bem, encontrando no adoecimento sua punição."
    },
    {
      id: "psi-teoria-posfreud-e17",
      difficulty: "dificil",
      question: "No ensaio tardio 'Construções em Análise' (1937), qual distinção técnica precisa Freud estabelece entre 'interpretação' e 'construção'?",
      options: [
        "A interpretação é sempre inventada pelo paciente; a construção é um diagnóstico psiquiátrico padronizado.",
        "A interpretação incide sobre um elemento isolado (lapso, sonho, ato falho); a construção recompõe um fragmento da história esquecida para verificar seus efeitos associativos.",
        "A construção exige concordância imediata ('sim') do paciente como única prova de verdade, dispensando novas associações.",
        "A interpretação aplica-se somente a memórias da fase oral, enquanto a construção restringe-se à vida profissional adulta."
      ],
      correctIndex: 1,
      explanation: "Em 'Construções em Análise' (1937), Freud compara o analista ao arqueólogo: a interpretação ilumina um detalhe pontual do material, enquanto a construção apresenta uma peça reconstruída da pré-história subjetiva. Mais importante: nem um 'sim' nem um 'não' diretos provam sua validade — o critério é a abertura de novas lembranças, sonhos e associações."
    },
    {
      id: "psi-teoria-posfreud-e18",
      difficulty: "dificil",
      question: "Na teoria clássica de José Bleger ('Psicanálise do Enquadramento Psicanalítico', 1967), qual função psíquica profunda exerce o enquadre (setting — horários, lugar, contrato constante)?",
      options: [
        "Serve apenas como norma administrativa de pontualidade sem repercussão na economia afetiva do paciente.",
        "Deve ser alterado semanalmente pelo analista para impedir a instalação de qualquer vínculo transferencial estável.",
        "Opera como fundo constante e silencioso que deposita partes simbióticas/não diferenciadas (núcleo aglutinado), só se tornando visível quando se rompe.",
        "Substitui integralmente o papel da interpretação verbal, tornando desnecessário analisar o processo transferencial."
      ],
      correctIndex: 2,
      explanation: "Em seu clássico texto de 1967 ('Simbiose e Ambiguidade'), José Bleger distingue o 'processo' (o que muda e é analisado) do 'enquadre' (as constantes fixas): o enquadre funciona como 'não-processo' que contém aspectos simbióticos primitivos; por isso pequenas quebras de horário ou férias provocam angústias intensas que revelam camadas antes mudas."
    },
    {
      id: "psi-teoria-posfreud-e19",
      difficulty: "dificil",
      question: "Na clínica psicodinâmica estrutural (Otto Kernberg; Nancy McWilliams), qual diferença operacional distingue a 'clivagem' (splitting) do 'recalque' (Verdrängung)?",
      options: [
        "No recalque há alternância consciente entre estados opostos sem angústia; na clivagem o conteúdo vai inteiramente para o inconsciente.",
        "Ambos são nomes sinônimos para o mesmo mecanismo neurótico descrito por Freud nos 'Estudos sobre a Histeria'.",
        "O recalque distorce gravemente o teste de realidade externo, enquanto a clivagem preserva sempre a integração do objeto total.",
        "O recalque empurra o conflito para o inconsciente mantendo integração egoica; a clivagem mantém estados afetivos contraditórios alternando na consciência sem integração mútua."
      ],
      correctIndex: 3,
      explanation: "Kernberg e McWilliams (2014) contrapõem a cisão vertical (clivagem) à barreira horizontal (recalque): no recalque neurótico o afeto proibido fica inconsciente mas o sujeito tolera ambivalência; na clivagem (típica de organizações borderline), representações 'todas boas' e 'todas más' alternam na consciência sem que o sujeito consiga integrá-las."
    },
    {
      id: "psi-teoria-posfreud-e20",
      difficulty: "dificil",
      question: "Na técnica contemporânea pós-freudiana (Theodore Jacobs; Thomas Ogden; Antonino Ferro), o que designa o fenômeno clínico do 'enactment' transferencial-contratransferencial?",
      options: [
        "Uma encenação intersubjetiva inconsciente da qual tanto paciente quanto analista participam momentaneamente, exigindo reflexão posterior para transformá-la em simbolização.",
        "Um exercício teatral planejado conscientemente pelo terapeuta familiar para redistribuir cadeiras na sala.",
        "A mera desobediência deliberada do paciente às normas éticas do consultório sem envolvimento emocional do analista.",
        "O encerramento ideal da análise quando todas as defesas inconscientes foram erradicadas permanentemente."
      ],
      correctIndex: 0,
      explanation: "Diferente do acting out unilateral do paciente, o enactment na psicanálise relacional e contemporânea designa a mútua implicação inconsciente em que o analista é 'fisgado' num papel complementar do drama interno do analisando; reconhecê-lo e elaborá-lo converte o impasse em abertura analítica fecunda."
    }
  ]);

  // =========================================================================
  // 6. LUTO & MELANCOLIA (20 novas: 7F / 7M / 6D)
  // =========================================================================
  add("psi-problema-melancolia", [
    {
      id: "psi-problema-melancolia-e01",
      difficulty: "facil",
      question: "Em 'Luto e Melancolia' (1917), qual aspecto peculiar Freud observou no comportamento do melancólico ao proclamar em voz alta seus supostos defeitos morais diante de outras pessoas?",
      options: [
        "Ele oculta suas falhas com extremo pudor e silêncio, evitando a todo custo que terceiros saibam de sua culpa.",
        "Ele exibe ausência quase completa de vergonha ao se autodepreciar, revelando satisfação insistente em expor sua indignidade como queixa velada ao objeto.",
        "Ele atribui exclusivamente a fatores externos climáticos a causa de sua tristeza, recusando qualquer autocrítica.",
        "Ele demonstra humor eufórico constante enquanto descreve com leveza os erros cometidos no passado."
      ],
      correctIndex: 1,
      explanation: "Em 'Luto e Melancolia' (1917), Freud aponta essa contradição clínica reveladora: quem realmente se sente indigno tende a encolher-se em vergonha, enquanto o melancólico proclama insistentemente sua baixeza porque, no fundo, está denunciando e atormentando o objeto incorporado em seu próprio Ego."
    },
    {
      id: "psi-problema-melancolia-e02",
      difficulty: "facil",
      question: "Além do rebaixamento da autoestima, qual distúrbio marcante das funções vitais Freud destaca em 'Luto e Melancolia' (1917) como sinal da gravidade econômica da melancolia?",
      options: [
        "Aumento extraordinário do apetite e necessidade reduzida de sono acompanhada de hiperatividade eufórica.",
        "Apenas dores musculares localizadas sem qualquer alteração do sono, do apetite ou do impulso de viver.",
        "Insônia persistente, recusa alimentar e abalo profundo da pulsão que impele todo ser vivo a apegar-se à vida.",
        "Episódios súbitos de amnésia dissociativa nos quais o sujeito esquece completamente o próprio nome."
      ],
      correctIndex: 2,
      explanation: "Freud (1917) nota que a melancolia supera inclusive o instinto biológico mais elementar de conservação, manifestando-se em recusa alimentar, insônia e perda do apego vital — sinais de que a agressividade sádica voltou-se diretamente contra o Ego alterado pela sombra do objeto."
    },
    {
      id: "psi-problema-melancolia-e03",
      difficulty: "facil",
      question: "Na clínica contemporânea do luto em diálogo com a psicanálise, o que caracteriza o chamado 'luto desautorizado' (ou não reconhecido socialmente)?",
      options: [
        "O luto que recebe amplos rituais públicos coletivos e apoio comunitário prolongado após a morte de um familiar.",
        "A ausência completa de dor emocional após a ruptura de um vínculo afetivo muito investido.",
        "A recusa médica em emitir atestado de óbito diante de mortes súbitas em hospitais gerais.",
        "Uma perda real — como aborto espontâneo, fim de vínculo secreto ou perda de um projeto — cujo direito de sofrer não é legitimado pelo meio social."
      ],
      correctIndex: 3,
      explanation: "Formulado por Kenneth Doka e amplamente debatido na escuta psicanalítica atual, o luto desautorizado ocorre quando o laço ou a perda são minimizados ou estigmatizados socialmente ('logo você tem outro filho', 'nem eram casados'), privando o sujeito de reconhecimento simbólico e favorecendo o congelamento do luto."
    },
    {
      id: "psi-problema-melancolia-e04",
      difficulty: "facil",
      question: "Por que os rituais coletivos de despedida (velórios, homenagens, narrativas compartilhadas) desempenham função psíquica importante no trabalho de luto?",
      options: [
        "Porque oferecem amparo simbólico e reconhecimento comunitário à ausência, ajudando o sujeito a inscrever a perda na realidade.",
        "Porque apagam instantaneamente todas as lembranças dolorosas, encerrando o trabalho de luto em vinte e quatro horas.",
        "Porque substituem integralmente o trabalho intrapsíquico individual, dispensando a elaboração singular de cada enlutado.",
        "Porque reforçam a negação da morte ao manter a ilusão de que o objeto perdido continua fisicamente presente."
      ],
      correctIndex: 0,
      explanation: "A partir de Freud (1917), Lacan e a clínica do luto, os ritos fúnebres convocam o tecido simbólico e social em torno do furo aberto pela morte: validam a perda, contêm o desamparo e inauguram o tempo lento da simbolização — cuja interrupção (como ocorreu em tragédias coletivas ou pandemias) complica o luto."
    },
    {
      id: "psi-problema-melancolia-e05",
      difficulty: "facil",
      question: "Qual situação caracteriza o chamado 'luto antecipatório' frequentemente acompanhado na clínica psicanalítica e hospitalar?",
      options: [
        "A negação maníaca da doença grave acompanhada de planos irreais de longevidade e recusa de cuidados paliativos.",
        "O início do trabalho psíquico de despedida e reorganização emocional diante de uma perda anunciada, como numa doença terminal.",
        "O surgimento de autoacusações delirantes sem que tenha havido qualquer ameaça de separação ou adoecimento.",
        "O desinvestimento instantâneo e frio de um familiar doente para evitar qualquer tristeza após o falecimento."
      ],
      correctIndex: 1,
      explanation: "O luto antecipatório emerge quando a iminência da perda já impõe a presença da finitude (doença terminal, demência avançada). A escuta clínica acolhe a ambivalência entre o desejo de despedir-se e a culpa de 'estar matando o outro antes da hora', sem exigir que o trabalho se conclua antes da morte real."
    },
    {
      id: "psi-problema-melancolia-e06",
      difficulty: "facil",
      question: "Após aposentar-se compulsoriamente do cargo que ocupou por trinta anos, Alfredo apresenta desânimo doloroso, choro frequente e sensação de que 'o mundo perdeu a graça', embora mantenha intacto seu valor pessoal. Segundo 'Luto e Melancolia' (1917), esse quadro corresponde a:",
      options: [
        "Uma melancolia psicótica grave com risco iminente de passagem ao ato suicida e desintegração do Ego.",
        "Um episódio de defesa maníaca voltado a negar a passagem do tempo por meio de hiperatividade.",
        "Um trabalho de luto legítimo pela perda de um lugar simbólico e de um ideal fortemente investido pela libido.",
        "Um erro diagnóstico, visto que Freud restringiu o conceito de luto apenas ao falecimento biológico de parentes."
      ],
      correctIndex: 2,
      explanation: "Em Freud (1917), o objeto perdido no luto pode ser uma abstração, ideal, lugar social ou identidade profissional intensamente investida. Como Alfredo sente o mundo esvaziado sem destruir sua autoestima com autoacusações sádicas, trata-se de um trabalho de luto legítimo que demanda tempo e simbolização."
    },
    {
      id: "psi-problema-melancolia-e07",
      difficulty: "facil",
      question: "Por que responder às autorrecriminações de um paciente melancólico com elogios insistentes e provas racionais de suas qualidades ('você é excelente, não diga isso!') costuma falhar clinicamente?",
      options: [
        "Porque o paciente melancólico apresenta déficit intelectual que o impede de compreender argumentos lógicos simples.",
        "Porque a ética psicanalítica proíbe qualquer demonstração de acolhimento ou respeito pelo sofrimento do analisando.",
        "Porque elogios racionais aceleram demais o desinvestimento libidinal, impedindo a conclusão do trabalho de luto.",
        "Porque as autoacusações expressam um conflito inconsciente contra o objeto incorporado no Ego, e rebatê-las faz o paciente sentir-se incompreendido e reforça a culpa."
      ],
      correctIndex: 3,
      explanation: "Seguindo 'Luto e Melancolia' (Freud, 1917), tentar convencer logicamente o melancólico de que ele é 'bom' ignora a lógica inconsciente de sua autoacusação (dirigida no fundo ao objeto perdido) e costuma intensificar o isolamento e a sensação de fraude ('nem o analista percebe o monstro que sou')."
    },
    {
      id: "psi-problema-melancolia-e08",
      difficulty: "medio",
      question: "Em diálogo estreito com Karl Abraham em 'Luto e Melancolia' (1917), a qual fase psicossexual Freud vincula a regressão libidinal envolvida na incorporação do objeto perdido na melancolia?",
      options: [
        "À fase oral ou canibalística, na qual o Ego busca incorporar e devorar o objeto para não perdê-lo, fundindo amor e destruição.",
        "À fase fálica madura, marcada exclusivamente pela angústia de castração simbólica diante do pai.",
        "Ao período de latência escolar, caracterizado pela sublimação estética e pela consolidação do pudor.",
        "À fase genital adulta exogâmica, na qual a libido desliga-se facilmente dos objetos familiares primários."
      ],
      correctIndex: 0,
      explanation: "Apoiando-se nas investigações pioneiras de Karl Abraham (1911; 1924), Freud (1917) associa a identificação narcísica melancólica à regressão à fase oral-canibalística: incorporar o objeto no interior do Ego equivale inconscientemente a 'devorá-lo' — preservando-o dentro de si ao mesmo tempo que o destrói."
    },
    {
      id: "psi-problema-melancolia-e09",
      difficulty: "medio",
      question: "Após a morte do pai — figura extremamente autoritária, mas também admirada —, Helena sente um lampejo secreto de alívio e imediatamente mergulha em culpa torturante, travando qualquer lembrança afetiva dele. Na clínica do luto, qual fator bloqueia sua elaboração?",
      options: [
        "Ausência total de investimento libidinal prévio, indicando que a relação paterna era indiferente para Helena.",
        "A ambivalência afetiva não simbolizada: o ódio e o alívio despertam culpa severa que congela o desinvestimento gradual.",
        "A foraclusão do significante paterno no Simbólico, provocando retorno alucinatório no registro do Real.",
        "O excesso de rituais fúnebres comunitários que aceleraram prematuramente o teste de realidade."
      ],
      correctIndex: 1,
      explanation: "Como mostra Freud ('Luto e Melancolia', 1917; 'Totem e Tabu', 1913), em vínculos fortemente ambivalentes o desejo hostil inconsciente parece ter 'se realizado' com a morte do objeto; a culpa pela sensação de alívio entrava o luto até que amor e raiva possam ser ditos e simbolizados sem censura moral."
    },
    {
      id: "psi-problema-melancolia-e10",
      difficulty: "medio",
      question: "Poucos dias após ser deixado pela companheira de dez anos, Bruno surpreende amigos exibindo euforia contagiante, falando sem parar em projetos grandiosos, dormindo três horas por noite e dizendo que 'nunca se sentiu tão livre e vitorioso'. Na metapsicologia freudiana (1917; 1921), essa virada expressa:",
      options: [
        "A conclusão ultrarrápida e saudável do trabalho de luto normal graças à alta eficiência do teste de realidade.",
        "Um mecanismo maduro de sublimação criativa que converteu a dor da separação em produtividade saudável.",
        "Uma defesa maníaca: o Ego busca triunfar magicamente sobre a perda, liberando de modo voraz e frenético a energia retida no conflito.",
        "Uma conversão somática histérica que deslocou a tristeza conjugal para sintomas motores sem lesão orgânica."
      ],
      correctIndex: 2,
      explanation: "Em 'Luto e Melancolia' (1917) e 'Psicologia das Massas' (1921), Freud analisa a mania como o verso econômico do mesmo complexo melancólico: incapaz de suportar a dor da dependência e da perda, o Ego funde-se temporariamente ao Ideal do Eu e 'festeja' um triunfo onipotente que nega o luto, lançando-se vorazmente sobre novos objetos."
    },
    {
      id: "psi-problema-melancolia-e11",
      difficulty: "medio",
      question: "Em 'Luto e Melancolia' (1917) e 'Psicologia das Massas e Análise do Eu' (1921), qual contraste fundamental Freud aponta entre a 'identificação histérica' e a 'identificação narcísica melancólica'?",
      options: [
        "Na identificação histérica o objeto é totalmente abandonado; na melancólica o investimento objetal externo permanece intacto.",
        "Ambas resultam da foraclusão do Nome-do-Pai, variando apenas conforme a presença ou ausência de insônia.",
        "A identificação melancólica copia apenas um traço parcial pontual (como uma tosse), enquanto a histérica destrói o amor-próprio.",
        "Na identificação histérica preserva-se o investimento objetal copiando um traço; na melancólica, o investimento objetal é abandonado e substituído pela incorporação do objeto no Ego."
      ],
      correctIndex: 3,
      explanation: "Freud (1917; 1921) observa que na histeria (ex.: Dora imitando a tosse do pai) a identificação é parcial e mantém a relação com o objeto externo, ao passo que na melancolia a catexia objetal se rompe e regride integralmente para o interior do Ego, que passa a encarnar o objeto perdido e a sofrer seus castigos."
    },
    {
      id: "psi-problema-melancolia-e12",
      difficulty: "medio",
      question: "Na releitura de 'Psicologia das Massas e Análise do Eu' (1921), como Freud explica o estado de exaltação e ausência de autocrítica que ocorre na fase maníaca do ciclo maníaco-melancólico?",
      options: [
        "Como fusão temporária entre o Ego e o Ideal do Eu, suspendendo momentaneamente a distância crítica severa que o esmagava na melancolia.",
        "Como fortalecimento extremo do Superego punitivo que obriga o sujeito a trabalhar incessantemente para expiar a culpa.",
        "Como extinção definitiva das pulsões sexuais e agressivas após a dissolução tardia do Complexo de Édipo.",
        "Como efeito da ação exclusiva do processo secundário e do princípio da realidade controlando os afetos."
      ],
      correctIndex: 0,
      explanation: "Em 'Psicologia das Massas' (1921), Freud complementa 1917 mostrando que na melancolia o abismo entre o Ego e o Ideal do Eu é esmagador; na mania, ambos confluem temporariamente, abolindo inibições, vergonha e autocrítica num estado de triunfo narcísico e 'festa' egoica."
    },
    {
      id: "psi-problema-melancolia-e13",
      difficulty: "medio",
      question: "Qual contribuição decisiva o psicanalista berlinense Karl Abraham (1911; 1924) ofereceu para a teoria psicanalítica da melancolia, explicitamente reconhecida por Freud?",
      options: [
        "Descartou a participação da ambivalência afetiva, atribuindo a melancolia somente a conflitos escolares da latência.",
        "Descreveu o paralelo entre luto e melancolia, o papel da ambivalência amor/ódio e a regressão libidinal às fases anal-sádica e oral-canibalística.",
        "Criou o conceito de espaço potencial e objeto transicional como antídotos exclusivos da depressão adulta.",
        "Propôs substituir completamente a escuta analítica da melancolia pela sugestão hipnótica de esquecimento."
      ],
      correctIndex: 1,
      explanation: "Karl Abraham (1911 e seu clássico estudo de 1924 sobre os estados maníaco-depressivos) foi interlocutor direto de Freud: demonstrou como decepções amorosas precoces ('depressão primária'), ambivalência intensa e regressão sádico-anal/oral-canibalística (expulsar e devorar o objeto) estruturam a economia melancólica."
    },
    {
      id: "psi-problema-melancolia-e14",
      difficulty: "medio",
      question: "Na leitura sociopsicanalítica contemporânea (Alain Ehrenberg, 'O Culto da Performance'; Maria Rita Kehl, 'O Tempo e o Cão'), por que a depressão tornou-se uma das marcas centrais do mal-estar atual?",
      options: [
        "Porque os indivíduos contemporâneos deixaram de vivenciar perdas afetivas ou lutos reais ao longo da vida.",
        "Porque o trabalho de luto desapareceu biologicamente da espécie humana após o século XX.",
        "Porque a passagem da sociedade disciplinar (proibição/culpa) à sociedade do desempenho (autonomia e gozo obrigatórios) gera fadiga crônica, insuficiência e 'cansaço de ser si mesmo'.",
        "Porque a psicanálise moderna substituiu a escuta singular do sujeito por análises puramente estatísticas de mercado."
      ],
      correctIndex: 2,
      explanation: "Ehrenberg (1998/2010) e Maria Rita Kehl (2009) analisam que, quando cada indivíduo é intimado a ser empresário performático de sua própria felicidade sem pausa para o luto nem apoio simbólico, a dor se expressa como inibição, apatia, insuficiência e esgotamento — resistindo silenciosamente à pressa maníaca contemporânea."
    },
    {
      id: "psi-problema-melancolia-e15",
      difficulty: "dificil",
      question: "Em 'Inibição, Sintoma e Angústia' (1926, Adendo C), como Freud explica metapsicologicamente o porquê de a perda de um objeto no trabalho de luto ser vivida com tanta 'dor psíquica' (Schmerz), comparando-a à dor física?",
      options: [
        "Porque o desinvestimento no luto ocorre de forma instantânea, provocando alívio imediato mas vazio sensorial.",
        "Porque no luto a angústia-sinal bloqueia integralmente o investimento nas lembranças do objeto perdido.",
        "Porque a dor psíquica ocorre apenas na melancolia psicótica, nunca estando presente no luto normal.",
        "Porque a saudade produz um hiperinvestimento intenso e contínuo na representação do objeto ausente — análogo ao hiperinvestimento de um órgão ferido — drenando a energia do Ego."
      ],
      correctIndex: 3,
      explanation: "No Adendo C de 'Inibição, Sintoma e Angústia' (1926), Freud compara dor corporal e dor psíquica (luto): diante da perda, o investimento nostálgico incessante e insaciável na imagem do ausente concentra toda a energia psíquica nesse ponto ferido, esvaziando temporariamente o Ego e gerando a intensa dor do luto."
    },
    {
      id: "psi-problema-melancolia-e16",
      difficulty: "dificil",
      question: "No ensaio 'O Eu e o Id' (1923), por que Freud afirma que a desfusão pulsional na melancolia torna o Superego potencialmente letal para o Ego?",
      options: [
        "Ao regredir da relação objetal à identificação narcísica, a libido dessexualiza-se e perde força de ligação (Eros), deixando o componente destrutivo livre concentrado no Superego contra o Ego.",
        "Porque a desfusão pulsional fortalece Eros excessivamente, fazendo o Ego buscar vínculos amorosos com demasiada intensidade.",
        "Porque na melancolia o Superego desaparece inteiramente, deixando o Id sem barreiras morais diante da realidade externa.",
        "Porque a desfusão pulsional ocorre exclusivamente na histeria de conversão, poupando o Ego melancólico de ataques."
      ],
      correctIndex: 0,
      explanation: "Em 'O Eu e o Id' (1923), Freud explica que toda transformação de investimento objetal em identificação (dessexualização) provoca certo grau de desfusão pulsional: na melancolia, o componente destrutivo (pulsão de morte) desatado de Eros aloja-se no Superego — 'pura cultura da pulsão de morte' — podendo empurrar o Ego ao suicídio."
    },
    {
      id: "psi-problema-melancolia-e17",
      difficulty: "dificil",
      question: "Na releitura lacaniana do luto no Seminário 6 ('O Desejo e sua Interpretação', comentando Hamlet), como Jacques Lacan formaliza o impacto estrutural da morte de um ser amado?",
      options: [
        "Como simples evento imaginário que se resolve rapidamente pela substituição empírica por outro semelhante.",
        "Como um furo aberto no registro do Real que convoca a totalidade do sistema significante (ritos e fala) para tentar simbolizar o vazio deixado pelo objeto a.",
        "Como confirmação estrutural de foraclusão psicótica que impede o enlutado de usar a linguagem metafórica.",
        "Como efeito de um recalque secundário mal-sucedido que produz obrigatoriamente paralisias conversivas."
      ],
      correctIndex: 1,
      explanation: "No Seminário 6 (1958-1959), Lacan inverte a fórmula da psicose ('o foracluído no Simbólico retorna no Real'): no luto, a morte abre um 'furo no Real' que coloca todo o registro Simbólico em movimento (daí o valor dos ritos fúnebres). Em Hamlet, o luto abreviado e não ritualizado do pai paralisa o desejo do príncipe."
    },
    {
      id: "psi-problema-melancolia-e18",
      difficulty: "dificil",
      question: "Em 'Luto e sua relação com os estados maníaco-depressivos' (1940), por que Melanie Klein sustenta que o enlutado precisa suportar a dor do luto sem recorrer rigidamente ao 'triunfo maníaco'?",
      options: [
        "Porque o triunfo maníaco acelera a integração do objeto total e amplia a empatia pelo objeto perdido.",
        "Porque na teoria kleiniana o luto não guarda relação alguma com os objetos internos nem com a posição depressiva.",
        "Porque o triunfo maníaco nega a dependência e gera culpa secreta de ter derrotado o objeto, impedindo a reinstalação amorosa dos objetos bons no mundo interno.",
        "Porque apenas a cisão esquizoparanoide protege eficazmente o sujeito contra a dor de qualquer separação real."
      ],
      correctIndex: 2,
      explanation: "Em Klein (1940), o 'triunfo' sobre o morto (defesa maníaca) alimenta a fantasia inconsciente de tê-lo vencido ou destruído, transformando o objeto perdido em perseguidor interno e bloqueando o luto; tolerar a tristeza permite restaurar internamente o objeto bom e reconquistar confiança na vida."
    },
    {
      id: "psi-problema-melancolia-e19",
      difficulty: "dificil",
      question: "Na obra 'Sol Negro: Depressão e Melancolia' (1987), qual conceito central Julia Kristeva introduz para descrever a dor muda e pré-simbólica da melancolia?",
      options: [
        "O conceito de 'racionalização secundária', no qual o melancólico fabrica justificativas lógicas excessivas para suas perdas.",
        "O conceito de 'complacência somática', pelo qual o melancólico converte conflitos edípicos em paralisias motoras.",
        "O conceito de 'falso self submisso', voltado apenas a agradar figuras de autoridade em ambientes escolares.",
        "O luto impossível pela 'Coisa' (Chose) materna perdida e a 'assimbólia' (desinvestimento da linguagem), tornando a fala sem brilho e descolada do afeto."
      ],
      correctIndex: 3,
      explanation: "Em 'Sol Negro' (1987), Julia Kristeva analisa a melancolia como fixação silenciosa a uma perda arcaica inominável (a 'Coisa', anterior ao objeto separado): o melancólico desacredita os signos linguísticos (assimbólia), falando de modo plano e morto — exigindo da análise reanimar o afeto na palavra."
    },
    {
      id: "psi-problema-melancolia-e20",
      difficulty: "dificil",
      question: "Um paciente em melancolia severa relata insônia há semanas, sente-se 'um peso tóxico que arruína a família' e diz calmamente na sessão que 'já deixou tudo organizado para desaparecer e poupar todos'. Qual condução clínica articula rigorosamente a psicanálise à ética profissional?",
      options: [
        "Avaliar ativamente o risco iminente de suicídio, acolher a dor sem julgar, mobilizar rede de proteção/familiares e psiquiatria em trabalho interdisciplinar, sustentando o vínculo analítico.",
        "Manter sigilo absoluto e aguardar passivamente em silêncio até que o paciente associe livremente sobre a infância nas sessões do próximo mês.",
        "Rebater logicamente que a família gosta dele e encerrar a sessão antes do prazo como corte lacaniano para produzir surpresa.",
        "Recusar qualquer contato com a psiquiatria por considerar a medicação incompatível com a escuta psicanalítica."
      ],
      correctIndex: 0,
      explanation: "Diante de risco suicida iminente na melancolia (em que o Ego identificado ao objeto atacado corre perigo vital, Freud 1917/1923), a ética psicanalítica e o Código de Ética Profissional do Psicólogo exigem priorizar a preservação da vida: escuta continente, manejo ativo do risco, articulação com rede familiar e acompanhamento psiquiátrico conjunto."
    }
  ]);

  // =========================================================================
  // 7. HISTERIA & CONVERSÃO SOMÁTICA (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("psi-problema-histeria", [
    {
      id: "psi-problema-histeria-e01",
      difficulty: "facil",
      question: "Na semiologia clássica da histeria de conversão destacada por Charcot e retomada por Freud, o que designa a expressão francesa 'belle indifférence' (bela indiferença)?",
      options: [
        "A aparente calma ou falta de angústia desproporcional do paciente diante de um sintoma corporal dramático, como paralisia ou afonia.",
        "A frieza emocional do psicanalista ao recusar responder a pedidos de conselho durante as entrevistas preliminares.",
        "O desinteresse afetivo total pelo mundo externo característico do trabalho de luto normal após uma perda real.",
        "A ausência completa de sofrimento subjetivo que comprova que o paciente está simulando conscientemente o sintoma."
      ],
      correctIndex: 0,
      explanation: "Na histeria de conversão (Charcot; Freud, 'O Recalque', 1915), a 'belle indifférence' ilustra o êxito econômico parcial da conversão: como a carga afetiva do conflito foi drenada e ligada à inervação somática, a consciência fica momentaneamente poupada de angústia — o que jamais equivale a fingimento consciente."
    },
    {
      id: "psi-problema-histeria-e02",
      difficulty: "facil",
      question: "Na clínica psicanalítica da histeria, por que se afirma que o sintoma conversivo se inscreve no 'corpo erógeno' (ou pulsional) e não apenas no corpo anatômico da biologia?",
      options: [
        "Porque a histeria afeta exclusivamente os órgãos reprodutivos biológicos, confirmando a antiga tese hipocrática do útero errante.",
        "Porque o corpo na histeria é recortado pela linguagem, pela história afetiva e pelas zonas erógenas investidas pela libido.",
        "Porque a psicanálise nega a existência de nervos e músculos biológicos, reduzindo toda doença médica à imaginação.",
        "Porque o corpo erógeno corresponde apenas ao sistema nervoso simpático ativado durante crises agudas de pânico."
      ],
      correctIndex: 1,
      explanation: "Desde o artigo de 1893 sobre paralisias e os 'Três Ensaios' (1905), Freud mostra que o corpo humano é habitado pela pulsão e pela representação psíquica: qualquer parte do corpo pode tornar-se zona erógena e palco metafórico de conflitos recalcados, rompendo o mito milenar de que histeria seria doença uterina."
    },
    {
      id: "psi-problema-histeria-e03",
      difficulty: "facil",
      question: "Nos 'Estudos sobre a Histeria' (1895), qual pedido célebre feito pela paciente Emmy von N. a Sigmund Freud marcou um passo decisivo rumo à associação livre?",
      options: [
        "Pediu que Freud aumentasse a profundidade da hipnose para apagar completamente suas lembranças de infância.",
        "Pediu que Freud entregasse uma lista escrita de símbolos universais para decifrar seus tiques motores.",
        "Pediu mal-humorada que Freud parasse de interrompê-la com perguntas diretivas e a deixasse falar livremente o que precisava dizer.",
        "Pediu que Freud entrevistasse apenas seus familiares para confirmar a veracidade histórica de seus traumas."
      ],
      correctIndex: 2,
      explanation: "No relato do caso Emmy von N. ('Estudos sobre a Histeria', 1895), a paciente censurou Freud por interromper constantemente o fluxo de seus pensamentos com perguntas sobre a origem de cada detalhe; acatando essa lição clínica, Freud passou a valorizar a fala livre e ininterrupta do paciente."
    },
    {
      id: "psi-problema-histeria-e04",
      difficulty: "facil",
      question: "No caso de Miss Lucy R. ('Estudos sobre a Histeria', 1895), como Freud desvendou o sintoma conversivo persistente da paciente de sentir constantemente cheiro de pudim queimado?",
      options: [
        "Concluiu tratar-se de epilepsia do lobo temporal irreversível sem relação com a história emocional da jovem.",
        "Associou o cheiro a um ritual obsessivo de limpeza desenvolvido na infância contra impulsos anal-sádicos.",
        "Interpretou a alucinação olfativa como certeza delirante psicótica decorrente da foraclusão do Nome-do-Pai.",
        "Rastreou o cheiro até a cena real em que ela lia uma carta decisiva enquanto o pudim queimava, condensando seu amor recalcado pelo patrão e o conflito de partir."
      ],
      correctIndex: 3,
      explanation: "Com Miss Lucy R. (governanta inglesa que não era hipnotizável, levando Freud a abandonar a hipnose), o odor persistente de pudim queimado — e depois de fumaça de charuto — revelou-se um símbolo mnêmico conversivo ligado ao conflito amoroso recalcado na casa onde trabalhava."
    },
    {
      id: "psi-problema-histeria-e05",
      difficulty: "facil",
      question: "Nos 'Estudos sobre a Histeria' (1895), o que Josef Breuer e Sigmund Freud designaram pelo conceito de 'ab-reação' no método catártico?",
      options: [
        "A descarga emocional verbalizada de um afeto antes estrangulado ligado a uma lembrança traumática, promovendo alívio sintomático.",
        "A proibição técnica de expressar emoções durante a sessão para preservar a neutralidade fria do Ego.",
        "A recusa inconsciente do paciente em recordar cenas dolorosas, expressa em atrasos e silêncios na análise.",
        "A transferência erótica dirigida ao analista no momento em que o tratamento se aproxima de seu encerramento."
      ],
      correctIndex: 0,
      explanation: "Na 'Comunicação Preliminar' de 1893 ('Estudos sobre a Histeria', 1895), Breuer e Freud propuseram que a palavra substitui a ação: reviver a lembrança recalcada com o afeto correspondente (ab-reação/catarse) descarregava a excitação retida. Posteriormente, Freud superou o modelo puramente catártico pela elaboração (Durcharbeiten)."
    },
    {
      id: "psi-problema-histeria-e06",
      difficulty: "facil",
      question: "Em 1886, ao regressar de Paris após estagiar com Charcot, qual apresentação de Sigmund Freud provocou forte resistência conservadora na Sociedade Médica de Viena?",
      options: [
        "A proposta de substituir todos os hospitais psiquiátricos vienenses por consultórios de terapia familiar sistêmica.",
        "Sua conferência sobre a 'histeria masculina', demonstrando que homens também apresentam sintomas histéricos conversivos.",
        "A defesa de que a histeria seria causada exclusivamente por má alimentação e desgaste muscular no trabalho.",
        "A apresentação do caso do Homem dos Ratos como prova de que toda neurose resulta de regressão anal."
      ],
      correctIndex: 1,
      explanation: "Rompendo a etimologia preconceituosa que ligava histeria ao útero (hystera), Charcot e Freud (conferência 'Sobre a Histeria Masculina', 1886) mostraram que homens igualmente sofrem paralisias e sintomas conversivos — o que chocou médicos vienenses presos ao organicismo sexista da época."
    },
    {
      id: "psi-problema-histeria-e07",
      difficulty: "facil",
      question: "Na nosologia freudiana das psiconeuroses de transferência, qual diferença separa a 'histeria de conversão' da 'histeria de angústia'?",
      options: [
        "A histeria de conversão ocorre apenas em adultos psicóticos; a histeria de angústia ocorre apenas na velhice.",
        "Ambas produzem exclusivamente lesões orgânicas neurológicas comprovadas em exames laboratoriais.",
        "Na histeria de conversão o conflito transmuta-se em sintoma corporal; na histeria de angústia o afeto liga-se a um objeto externo fóbico.",
        "Na histeria de conversão o mecanismo fundador é a foraclusão; na histeria de angústia é o desmentido perverso."
      ],
      correctIndex: 2,
      explanation: "Freud (1909; 1915) distinguiu duas grandes modalidades da histeria, ambas estruturadas no recalque: na histeria de conversão a libido separada da ideia recalcada inerva o corpo (paralisia, afonia, dor), enquanto na histeria de angústia (exemplificada pelo Pequeno Hans) ela retorna como angústia fixada num objeto fóbico."
    },
    {
      id: "psi-problema-histeria-e08",
      difficulty: "facil",
      question: "Diante de um paciente que apresenta perda súbita de visão, crises convulsivas atípicas ou dormência em um membro, qual conduta ética e clínica inicial é indispensável antes de formular hipótese de conversão histérica?",
      options: [
        "Dispensar exames médicos para não reforçar o ganho secundário nem sugerir explicações orgânicas ao paciente.",
        "Iniciar imediatamente interpretações profundas sobre conflitos edípicos infantis ainda na primeira entrevista.",
        "Diagnosticar simulação consciente caso o paciente demonstre calma aparente ao relatar a perda visual.",
        "Assegurar avaliação médica e neurológica cuidadosa para descartar causas orgânicas, sustentando paralelamente a escuta subjetiva."
      ],
      correctIndex: 3,
      explanation: "Tanto na psicanálise quanto na psicologia clínica ética contemporânea, jamais se atribui um sintoma corporal à conversão sem investigação médica criteriosa prévia (o próprio Freud era neurologista rigoroso). Descartada lesão orgânica explicativa, a escuta acolhe o sofrimento real sem desqualificá-lo como fingimento."
    },
    {
      id: "psi-problema-histeria-e09",
      difficulty: "facil",
      question: "Em 'Psicologia das Massas e Análise do Eu' (1921), Freud ilustra a 'identificação histérica' com o célebre exemplo do pensionato de moças em que uma jovem recebe carta amorosa e tem uma crise, logo seguida de crises semelhantes nas colegas. O que explica esse 'contágio'?",
      options: [
        "A identificação inconsciente baseada no desejo de compartilhar a mesma situação amorosa secreta, expressa por um sintoma em comum.",
        "A transmissão viral de uma infecção neurológica contagiosa agravada pela proximidade física nos dormitórios.",
        "A imitação cínica planejada coletivamente pelas alunas para suspender as aulas e obter ganho financeiro.",
        "A incorporação narcísica melancólica que levou todas as jovens a desenvolverem autoacusações delirantes."
      ],
      correctIndex: 0,
      explanation: "Em Freud (1921), o 'contágio psíquico' do pensionato não nasce de mera empatia consciente: as colegas identificam-se ao sintoma da amiga porque abrigam em segredo o mesmo desejo amoroso recalcado — aceitando também o sofrimento sintomático como preço inconsciente desse desejo."
    },
    {
      id: "psi-problema-histeria-e10",
      difficulty: "medio",
      question: "No relato clássico de Anna O. (Bertha Pappenheim, 'Estudos sobre a Histeria', 1895), como se dissolveu sua grave hidrofobia (incapacidade de beber água mesmo sob sede intensa) e qual evento encerrou abruptamente o tratamento com Josef Breuer?",
      options: [
        "A hidrofobia cedeu com medicação sedativa e o tratamento terminou tranquilamente após análise completa do Édipo.",
        "A hidrofobia cedeu ao recordar o nojo recalcado de ver o cão da dama de companhia beber num copo; o tratamento rompeu-se diante da intensa transferência amorosa (falsa gravidez) que assustou Breuer.",
        "A hidrofobia desapareceu após prescrição paradoxal e Breuer encaminhou o caso por falta de pagamento dos honorários.",
        "A hidrofobia transformou-se em delírio persecutório psicótico que exigiu internação definitiva sem melhora posterior."
      ],
      correctIndex: 1,
      explanation: "Anna O. voltou a beber água assim que verbalizou com ira o episódio recalcado do cachorro no copo; porém, quando irrompeu a transferência erótica maciça (culminando na fantasia de parto histérico — 'agora vem o filho do Dr. Breuer'), Breuer recuou assustado, enquanto Freud reconheceu ali a chave da transferência."
    },
    {
      id: "psi-problema-histeria-e11",
      difficulty: "medio",
      question: "Na célebre carta a Wilhelm Fliess de 21 de setembro de 1897 ('não acredito mais na minha neurótica'), qual virada epistemológica crucial Freud operou a partir da clínica da histeria?",
      options: [
        "Abandonou completamente a hipótese do inconsciente e retornou à explicação neurológica hereditária da histeria.",
        "Passou a afirmar que abusos sexuais reais na infância jamais acontecem, sendo toda denúncia produto de mentira.",
        "Abandonou a 'teoria da sedução' como causa universal única da histeria e descobriu a sexualidade infantil e a eficácia da fantasia (realidade psíquica).",
        "Substituiu a escuta das pacientes histéricas pelo estudo exclusivo da neurose obsessiva e das psicoses."
      ],
      correctIndex: 2,
      explanation: "Sem jamais negar que traumas e abusos reais ocorrem e são devastadores, Freud percebeu em 1897 que nem todo sintoma histérico decorre de um ato real de sedução paterna: descobriu a sexualidade infantil própria e o papel estruturante das fantasias inconscientes (realidade psíquica) na formação dos sintomas."
    },
    {
      id: "psi-problema-histeria-e12",
      difficulty: "medio",
      question: "No primeiro sonho analisado no caso Dora (Freud, 1905) — uma casa em chamas da qual o pai resgata Dora enquanto a mãe tenta salvar sua caixa de joias (Schmuckkästchen) —, que conflito central Freud decifrou?",
      options: [
        "Apenas uma preocupação prática diurna com o seguro residencial da família contra incêndios domésticos.",
        "Uma prova de isolamento do afeto obsessivo desvinculado de qualquer apelo amoroso ou temor sexual.",
        "Um sonho traumático de repetição idêntico aos pesadelos de guerra descritos posteriormente em 1920.",
        "O apelo ao amor protetor do pai frente à tentação e ao perigo sexual encarnados pelo Sr. K., simbolizados pelo 'porta-joias' e pelo fogo."
      ],
      correctIndex: 3,
      explanation: "Em 'Fragmento da Análise de um Caso de Histeria' (1905), Freud desdobra as cadeias associativas do primeiro sonho (ocorrido após a investida do Sr. K. em L...): o 'porta-joias' (genitalidade/integridade), o cheiro de fumaça (ligando o pai, o Sr. K. e o próprio Freud fumante) e o chamado ao pai revelam desejo, defesa e transferência."
    },
    {
      id: "psi-problema-histeria-e13",
      difficulty: "medio",
      question: "Na Escola Psicossomática de Paris (Pierre Marty; Joyce McDougall), qual distinção clínica fundamental separa um 'sintoma de conversão histérica' de um 'fenômeno psicossomático' propriamente dito?",
      options: [
        "A conversão histérica tem sentido simbólico/metafórico sem lesão tecidual orgânica; o fenômeno psicossomático envolve lesão orgânica real associada à carência de simbolização ('pensamento operatório').",
        "A conversão histérica produz sempre úlceras ou lesões autoimunes graves; o fenômeno psicossomático jamais altera exames médicos.",
        "Ambos possuem exatamente a mesma estrutura metafórica e respondem igualmente à decifração imediata de lapsos verbais.",
        "A conversão histérica decorre de déficit de mentalização, enquanto a psicossomática expressa excesso de fantasias edípicas."
      ],
      correctIndex: 0,
      explanation: "Pierre Marty e a Escola de Paris (e Lacan no Seminário 11 ao distinguir sintoma metafórico de lesão psicossomática holofrásica) diferenciam ambos com precisão: na histeria o corpo 'fala' por metáfora sem lesão anatômica; na psicossomática (vida operatória, depressão essencial), a falha de simbolização descarrega-se diretamente no soma com lesão real."
    },
    {
      id: "psi-problema-histeria-e14",
      difficulty: "medio",
      question: "Uma professora dedicada perde subitamente a voz (afonia completa, com laringoscopia inteiramente normal) logo após descobrir uma traição humilhante do marido da qual, por pressão familiar, sente que 'não pode falar nem uma palavra'. Sob a ótica freudiana da histeria, esse quadro exemplifica:",
      options: [
        "Um episódio de simulação deliberada destinado a obrigar os familiares a confrontarem o cônjuge em seu lugar.",
        "Conversão somática em que o impedimento vocal literaliza corporalmente o conflito recalcado entre gritar a revolta e calar-se.",
        "Um quadro de neurose obsessiva com anulação retroativa direcionada ao aparelho fonador.",
        "Uma manifestação típica de luto antecipatório normal desprovido de conflito inconsciente."
      ],
      correctIndex: 1,
      explanation: "A afonia funcional — presente inclusive no caso Dora (Freud, 1905) — é um exemplo clássico de conversão histérica: descartada causa otorrinolaringológica, o corpo encena literalmente a metáfora linguística ('ficar sem voz', 'engolir calada'), condensando revolta recalcada e interdição."
    },
    {
      id: "psi-problema-histeria-e15",
      difficulty: "medio",
      question: "No caso Emma ('Projeto para uma Psicologia Científica', Freud, 1895), a paciente não conseguia entrar sozinha em lojas. O que Freud descobriu ao ligar a cena dos 12 anos (vendedores rindo de sua roupa) à cena dos 8 anos (o dono da confeitaria beliscando seus genitais)?",
      options: [
        "Que apenas a cena dos 12 anos teve importância, pois crianças de 8 anos não retêm nenhum traço mnêmico afetivo.",
        "Que a cena dos 8 anos causou imediatamente a fobia no mesmo dia, sem sofrer qualquer alteração posterior.",
        "A lógica dos dois tempos do trauma (Nachträglichkeit): a lembrança dos 8 anos tornou-se retroativamente traumática apenas na puberdade, despertada por traços associativos da cena dos 12 anos.",
        "Que o medo de lojas era um delírio paranoico sem vínculo com a sexualidade infantil nem com o recalque."
      ],
      correctIndex: 2,
      explanation: "O caso Emma (1895) é o modelo inaugural da temporalidade do trauma na histeria: o que atua de forma traumática não é o fato bruto isolado aos 8 anos, mas a 'lembrança' reativada só-depois (Nachträglichkeit) aos 12 anos, quando a maturação puberal confere sentido sexual e força de recalque ao traço antigo."
    },
    {
      id: "psi-problema-histeria-e16",
      difficulty: "medio",
      question: "Na clínica da histeria analisada por Freud e Lacan, por que a sujeita histérica frequentemente se envolve em tramas triangulares fascinada por uma 'Outra Mulher' (como Dora pela Sra. K.)?",
      options: [
        "Exclusivamente por rivalidade financeira consciente voltada a conquistar o patrimônio do parceiro.",
        "Porque a histeria envolve incapacidade de estabelecer vínculos triangulares, restringindo-se a relações duais simbióticas.",
        "Para comprovar empiricamente que a diferença sexual anatômica não produz efeitos subjetivos na linguagem.",
        "Porque a Outra Mulher encarna o enigma da feminilidade ('o que faz dela objeto do desejo do homem?'), sustentando o circuito do desejo insatisfeito."
      ],
      correctIndex: 3,
      explanation: "Relendo o caso Dora e a Bela Açougueira, Lacan (Seminários 3, 4 e 5) evidencia que a 'Outra Mulher' funciona na histeria como suporte identificatório do enigma feminino: mais do que simples ciúme vulgar, a histérica interroga através dela o mistério do que causa o desejo no Outro."
    },
    {
      id: "psi-problema-histeria-e17",
      difficulty: "medio",
      question: "Nos 'Estudos sobre a Histeria' (1895), qual desacordo teórico separou Josef Breuer de Sigmund Freud acerca da causa da 'cisão da consciência' observada nas pacientes histéricas?",
      options: [
        "Breuer atribuía a cisão passivamente a 'estados hipnoides' neurofisiológicos; Freud atribuiu-a a uma defesa ativa do Eu contra representações sexuais incompatíveis.",
        "Freud defendia a origem puramente hereditária dos estados hipnoides, enquanto Breuer propunha a teoria do Complexo de Édipo.",
        "Ambos concordavam que a sexualidade não exercia nenhum papel na formação dos sintomas conversivos.",
        "Breuer propôs a técnica da associação livre sem hipnose, enquanto Freud insistiu em manter a hipnose por toda a vida."
      ],
      correctIndex: 0,
      explanation: "A divergência de 1895 fundou a psicanálise propriamente dita: enquanto Breuer (próximo a Janet) supunha um enfraquecimento passivo da consciência ('estados hipnoides'), Freud postulou a 'histeria de defesa' — mostrando que há um conflito dinâmico ativo, um 'não querer saber' ligado à sexualidade que move o recalque."
    },
    {
      id: "psi-problema-histeria-e18",
      difficulty: "medio",
      question: "No segundo sonho de Dora (Freud, 1905) — em que ela caminha por uma cidade estranha, recebe carta anunciando a morte do pai, perde o trem e chega à casa vazia onde todos já estão no cemitério —, qual dimensão transferencial e afetiva Freud só percebeu tarde demais?",
      options: [
        "O desejo consciente de Dora de prolongar a análise com Freud por mais dez anos sem interrupção.",
        "A fantasia de vingança contra o pai e contra o próprio Freud — anunciando a decisão de Dora de abandonar o tratamento dias depois.",
        "A ausência completa de vínculo entre os sonhos de Dora e o episódio ocorrido junto ao lago com o Sr. K.",
        "A comprovação de que o sintoma de apendicite simulada de Dora era decorrente de lesão orgânica aguda."
      ],
      correctIndex: 1,
      explanation: "O segundo sonho de Dora (1905) continha fantasias de vingança e independência frente aos homens que a tratavam como moeda de troca (pai, Sr. K. e o próprio Freud, que não interpretara a transferência a tempo); duas sessões depois, Dora deu-lhe o 'aviso prévio' de uma governanta e encerrou a análise."
    },
    {
      id: "psi-problema-histeria-e19",
      difficulty: "dificil",
      question: "No ensaio 'As Neuropsicoses de Defesa' (1894), por que a crítica de Freud à tese de Pierre Janet ('estreitamento do campo da consciência' por fraqueza constitucional) representou uma ruptura metodológica irreversível?",
      options: [
        "Porque Freud comprovou que a histeria possui origem exclusivamente infecciosa e não psicológica.",
        "Porque Freud reduziu a defesa a um defeito cognitivo inato de atenção presente apenas em famílias degeneradas.",
        "Porque Freud substituiu o modelo deficitário/passivo de fraqueza mental por um modelo conflitivo dinâmico, no qual o sujeito defende-se ativamente de um afeto sexual incompatível.",
        "Porque Freud rejeitou a observação clínica de casos singulares em favor de experimentos estatísticos em laboratório."
      ],
      correctIndex: 2,
      explanation: "Enquanto Pierre Janet via a dissociação histérica como sinal de debilidade constitucional da síntese psíquica, Freud (1894; 1895) inverteu a perspectiva: o sujeito histérico não sofre por 'fraqueza', mas por um conflito vigoroso entre desejo e censura que aciona ativamente a defesa e a conversão."
    },
    {
      id: "psi-problema-histeria-e20",
      difficulty: "dificil",
      question: "Na releitura do caso Dora desenvolvida por Jacques Lacan no Seminário 17 ('O Avesso da Psicanálise'), qual paradoxo define a posição de Dora diante de seu pai doente e impotente?",
      options: [
        "Dora desconhece completamente a fragilidade do pai, sustentando uma certeza delirante de que ele é imortal e invencível.",
        "Dora busca anular a falta do pai transformando-o num mestre morto de regras burocráticas, como na neurose obsessiva.",
        "Dora desmente a castração paterna elegendo um objeto fetiche concreto que substitui a falta no registro Real.",
        "Dora sustenta e protege o pai justamente por ele ser castrado/impotente, mantendo vivo um mestre falho que preserva seu desejo insatisfeito."
      ],
      correctIndex: 3,
      explanation: "No Seminário 17 (1969-1970), Lacan comenta o caso Dora articulando-o ao Discurso da Histérica: a histérica quer um mestre, mas um mestre sobre o qual ela reine — um pai simbolicamente falho/castrado (como o pai de Dora, sustentado financeiramente e afetivamente em sua impotência) para que o saber jamais tampona a falta do desejo."
    },
    {
      id: "psi-problema-histeria-e21",
      difficulty: "dificil",
      question: "Por que Freud (1905; 1916-1917) chamou a passagem da representação recalcada para o sintoma corporal na histeria de 'o salto misterioso do psíquico para o somático'?",
      options: [
        "Para assinalar a fronteira complexa em que o sentido simbólico encontra a predisposição orgânica (complacência somática) e a erogeneidade corporal sem reduzir-se a determinismo linear.",
        "Para admitir que a conversão somática seria um fenômeno místico sobrenatural impossível de ser escutado na clínica.",
        "Para afirmar que sintomas corporais na histeria jamais possuem qualquer relação associativa com palavras ou fantasias.",
        "Para justificar o retorno obrigatório à eletroterapia de Erb como único tratamento eficaz para paralisias funcionais."
      ],
      correctIndex: 0,
      explanation: "Freud reconhece o enigma fronteiriço da conversão: a palavra e a fantasia inconsciente afetam a inervação corporal apoiando-se na 'complacência somática' (um traço físico prévio ou zona erógena disponível), evidenciando que na clínica psicanalítica psique e soma não formam compartimentos estanques."
    },
    {
      id: "psi-problema-histeria-e22",
      difficulty: "dificil",
      question: "Na clínica contemporânea da histeria em serviços de saúde, qual ciclo iatrogênico costuma instalar-se quando profissionais respondem às queixas somáticas migratórias exclusivamente pelo 'Discurso do Mestre' ou do 'Saber Médico' fechado?",
      options: [
        "A paciente abandona definitivamente qualquer queixa corporal após receber a primeira receita de analgésicos.",
        "Cada exame normal ou diagnóstico fechado fracassa em capturar o enigma do desejo, impulsionando a paciente a peregrinar por novos especialistas e desafiar sucessivamente o saber médico.",
        "O saber médico técnico elimina automaticamente o recalque secundário e dispensa qualquer escuta pela fala.",
        "A recusa de exames médicos básicos resolve por si só a conversão somática sem risco clínico para a paciente."
      ],
      correctIndex: 1,
      explanation: "A clínica da histeria contemporânea (em diálogo com Lacan, Seminário 17) observa que, quando o sujeito histérico só encontra respostas puramente organicistas ou autoritárias ('você não tem nada, é psicológico'), o sintoma desloca-se para desafiar o próximo mestre — até que uma escuta analítica lhe dê lugar de sujeito falante."
    },
    {
      id: "psi-problema-histeria-e23",
      difficulty: "dificil",
      question: "Em 'Psicologia das Massas e Análise do Eu' (1921), como Freud caracteriza a 'identificação parcial a um único traço' (traço unário em Lacan) na formação do sintoma histérico?",
      options: [
        "O sujeito absorve globalmente a personalidade total do objeto perdido, destruindo o próprio amor-próprio como na melancolia.",
        "O sujeito reproduz conscientemente gestos de uma celebridade por pura admiração estética sem conflito inconsciente.",
        "O Ego apropria-se de um único traço sintomático da pessoa amada ou rivalizada (como a tosse do pai em Dora), condensando amor, rivalidade e culpa.",
        "A identificação ocorre apenas na psicose esquizofrênica, quando se rompem todas as fronteiras entre self e mundo."
      ],
      correctIndex: 2,
      explanation: "No capítulo VII de 'Psicologia das Massas' (1921), Freud analisa três fontes de identificação e destaca na histeria a identificação parcial ao 'traço único' (einziger Zug, relido por Lacan como traço unário): ela pode copiar um traço da pessoa rival (mãe) ou da pessoa amada (pai), cifrando o conflito edípico no sintoma."
    },
    {
      id: "psi-problema-histeria-e24",
      difficulty: "dificil",
      question: "No ensaio 'Algumas Observações Gerais sobre Ataques Histéricos' (1909) e em 'Fantasias Histéricas e sua Relação com a Bissexualidade' (1908), qual tese metapsicológica Freud estabelece sobre a pantomima corporal de um ataque histérico?",
      options: [
        "O ataque histérico é uma descarga epiléptica desprovida de enredo fantasmático ou de condensação.",
        "O ataque histérico representa apenas uma única memória literal da infância, sem deformação nem inversão de papéis.",
        "O ataque histérico resulta exclusivamente da perda da função alfa e da formação de tela beta psicótica.",
        "O ataque histérico é uma fantasia inconsciente traduzida em linguagem motora, deformada pelos mesmos mecanismos do sonho (condensação, múltiplas identificações e inversão)."
      ],
      correctIndex: 3,
      explanation: "Em 1908 e 1909, Freud aproxima rigorosamente o ataque histérico do trabalho do sonho (1900): uma única crise motora pode condensar diversas fantasias, inverter a ordem temporal e encenar simultaneamente os dois papéis (masculino e feminino, agressor e agredido) de uma cena inconsciente."
    },
    {
      id: "psi-problema-histeria-e25",
      difficulty: "dificil",
      question: "Em sua clínica da histeria, por que Jacques Lacan sustenta que a posição histérica possui uma afinidade estrutural privilegiada com o início de uma análise (a 'histericização do discurso')?",
      options: [
        "Porque o sujeito dividido ($) que interpela o saber e sustenta o enigma sobre o próprio sintoma coloca em marcha a busca pela verdade inconsciente na transferência.",
        "Porque pacientes histéricas jamais apresentam resistências transferenciais ou abandonos precoces do tratamento.",
        "Porque a histeria é a única estrutura neurótica em que o recalque não opera, facilitando acesso direto ao Id.",
        "Porque a psicanálise busca transformar todos os analisandos em portadores de sintomas conversivos permanentes."
      ],
      correctIndex: 0,
      explanation: "Para Lacan (Seminário 17, 1969-1970), colocar o sujeito em análise implica uma 'histericização' estrutural: sair das certezas rígidas ou queixas passivas para assumir a posição de sujeito dividido ($) que interroga seu sintoma e o enigma do próprio desejo — motor vivo do trabalho analítico."
    },
    {
      id: "psi-problema-histeria-e26",
      difficulty: "dificil",
      question: "Observando a transformação histórica das apresentações histéricas — dos grandes arcos convulsivos da Salpêtrière no século XIX às dores difusas, fadigas crônicas e síndromes funcionais do século XXI —, qual leitura psicanalítica melhor explica essa plasticidade sintomática?",
      options: [
        "A histeria foi biologicamente erradicada no século XX, sendo os quadros atuais apenas erros de laboratório.",
        "Como o sintoma histérico se endereça ao Outro e dialoga com o saber dominante de cada época, sua roupagem muda conforme os discursos médicos e culturais, preservando a lógica subjetiva.",
        "A plasticidade decorre de mutações genéticas recentes que transformaram a histeria em neurose obsessiva.",
        "Os sintomas atuais provam que o inconsciente perdeu completamente sua relação com o corpo erógeno e com a linguagem."
      ],
      correctIndex: 1,
      explanation: "Psicanalistas contemporâneos (como Joel Birman, Christian Dunker e Colette Soler) destacam o caráter 'camaleônico' e endereçado da histeria: assim como no século XIX encenava os quadros neurológicos de Charcot, hoje o corpo falante frequentemente dialoga com síndromes funcionais, dores migratórias e fadigas, desafiando o saber biomédico atual."
    }
  ]);

  // =========================================================================
  // 8. NEUROSE OBSESSIVA (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("psi-problema-obsessiva", [
    {
      id: "psi-problema-obsessiva-e01",
      difficulty: "facil",
      question: "No célebre ensaio 'Caráter e Erotismo Anal' (1908), qual tríade clássica de traços de caráter Sigmund Freud vinculou à fixação anal e às defesas típicas da neurose obsessiva?",
      options: [
        "Ordem meticulosa, parcimônia (que pode chegar à avareza) e teimosia/obstinação.",
        "Teatralidade afetiva, sugestionabilidade intensa e amnésia dissociativa difusa.",
        "Euforia grandiosa, desinibição verbal acelerada e generosidade impulsiva sem limites.",
        "Desconfiança delirante, neologismos linguísticos e retraimento catatônico prolongado."
      ],
      correctIndex: 0,
      explanation: "Em 'Caráter e Erotismo Anal' (Freud, 1908), Freud identificou a recorrência conjunta de ordem excessiva, parcimônia e teimosia como formações reativas e sublimações ligadas aos conflitos precoces de controle e retenção da fase anal-sádica — matriz caracterológica estreitamente articulada à neurose obsessiva."
    },
    {
      id: "psi-problema-obsessiva-e02",
      difficulty: "facil",
      question: "No caso clínico do Homem dos Ratos (Ernst Lanzer, Freud, 1909), qual episódio ocorrido durante manobras militares desencadeou a crise obsessiva aguda que o levou à análise?",
      options: [
        "A perda súbita da visão após assistir a uma discussão violenta entre seus pais na infância.",
        "O relato de um capitão cruel sobre uma tortura com ratos, que despertou o pensamento pavoroso de que isso ocorresse ao pai (já morto) e à mulher amada.",
        "Um ataque de pânico ao cruzar com um cavalo branco caído na rua diante de sua residência.",
        "A demissão inesperada do serviço público acompanhada de autoacusações melancólicas de ruína."
      ],
      correctIndex: 1,
      explanation: "Em 1909, Freud descreve o 'horror de um prazer que ele próprio desconhecia' no rosto de Ernst Lanzer ao narrar o suplício dos ratos: o relato do capitão ativou simultaneamente sua hostilidade inconsciente (anal-sádica) contra o pai e a amada e um terror culposo que exigia fórmulas protetoras e rituais labirínticos."
    },
    {
      id: "psi-problema-obsessiva-e03",
      difficulty: "facil",
      question: "Na psicopatologia psicanalítica da neurose obsessiva, o que significa afirmar que as ideias intrusivas (como imagens blasfemas ou agressivas contra pessoas queridas) são vividas de modo 'egodistônico'?",
      options: [
        "Que o sujeito aprova com entusiasmo moral essas ideias e planeja executá-las deliberadamente na realidade.",
        "Que as ideias coincidem integralmente com os valores conscientes do Ego, sem gerar conflito ou angústia.",
        "Que o sujeito as vivencia como estranhas, repugnantes e contrárias aos seus valores conscientes, lutando intensamente contra elas.",
        "Que as ideias provêm de alucinações auditivas externas impostas por máquinas de vigilância no registro do Real."
      ],
      correctIndex: 2,
      explanation: "A egodistonia é marca clínica decisiva da neurose obsessiva (Freud, 1909; 1926): quanto mais amoroso e escrupuloso é o sujeito conscientemente, mais horrorizado fica diante do retorno intrusivo de impulsos hostis recalcados, distinguindo a neurose tanto de atuações antissociais quanto da certeza delirante psicótica."
    },
    {
      id: "psi-problema-obsessiva-e04",
      difficulty: "facil",
      question: "Em 'Totem e Tabu' (1913) e 'Inibição, Sintoma e Angústia' (1926), qual proibição nuclear Freud identificou como o protótipo dos cerimoniais e evitações na neurose obsessiva?",
      options: [
        "A proibição de falar em voz alta em ambientes abertos, típica da agorafobia clássica.",
        "A proibição de dormir mais de quatro horas por noite, típica da defesa maníaca.",
        "A proibição de olhar o próprio reflexo no espelho após a dissolução do Complexo de Édipo.",
        "O 'tabu do tocar' (délire de toucher), pois tocar condensa tanto o desejo agressivo quanto o desejo erótico proibido, estendendo-se até o 'contato' entre pensamentos."
      ],
      correctIndex: 3,
      explanation: "Em Freud (1913; 1926), o tabu do tocar ocupa lugar central na neurose obsessiva porque o contato físico (e, no isolamento do afeto, o contato associativo entre ideias) representa a realização imediata tanto da ternura erótica quanto da agressividade sádica proibidas."
    },
    {
      id: "psi-problema-obsessiva-e05",
      difficulty: "facil",
      question: "Um paciente obsessivo angustia-se terrivelmente com o pensamento intrusivo de ferir seu filho recém-nascido e esconde todas as facas da cozinha para 'garantir que nada aconteça'. Como a psicanálise lê esse temor?",
      options: [
        "Como expressão de ambivalência inconsciente e culpa hipersevera sob onipotência do pensamento — o próprio horror e os rituais revelam forte barreira moral protetora, não intenção perversa.",
        "Como evidência clínica direta de sociopatia iminente que exige denúncia policial imediata antes de escutar o paciente.",
        "Como sinal de que o paciente possui um Superego fraco e permissivo incapaz de conter impulsos agressivos.",
        "Como sintoma de conversão somática histérica deslocado para os utensílios domésticos da cozinha."
      ],
      correctIndex: 0,
      explanation: "Na clínica da neurose obsessiva (Freud, 1909; 1926), impulsos intrusivos violentos contra quem mais se ama assustam justamente porque o sujeito tem um Superego feroz e intenso amor pelo objeto: a fantasia agressiva (comum no inconsciente ambivalente) é vivida sob onipotência do pensamento como perigo real, mobilizando rituais protetores."
    },
    {
      id: "psi-problema-obsessiva-e06",
      difficulty: "facil",
      question: "Um funcionário extremamente educado e solícito revisa cada e-mail enviado ao chefe cinco vezes seguidas, aterrorizado com a dúvida de ter digitado sem perceber um palavrão ofensivo no meio do texto. Que conjunto defensivo transparece nessa vinheta?",
      options: [
        "Desmentido fetichista da castração e clivagem perversa do Ego diante da autoridade.",
        "Formação reativa (polidez extrema encobrindo hostilidade ambivalente) articulada à dúvida e à verificação compulsiva.",
        "Foraclusão do significante paterno provocando retorno de vozes ofensivas no registro do Real.",
        "Identificação narcísica melancólica com perda total do amor-próprio e recusa alimentar."
      ],
      correctIndex: 1,
      explanation: "A vinheta retrata um clássico compromisso obsessivo (Freud, 1909; 1926): a hostilidade inconsciente contra a figura de autoridade é contra-investida por gentileza escrupulosa (formação reativa), mas ameaça retornar na fantasia de um insulto involuntário, disparando verificações repetitivas que jamais acalmam a dúvida."
    },
    {
      id: "psi-problema-obsessiva-e07",
      difficulty: "facil",
      question: "Na clínica da neurose obsessiva, qual paradoxo caracteriza a evolução dos cerimoniais e medidas protetoras ao longo do tempo?",
      options: [
        "Os cerimoniais eliminam definitivamente o conflito inconsciente logo nas primeiras semanas, tornando-se cada vez mais curtos.",
        "Os rituais restringem-se sempre a um único gesto simples e jamais se expandem para outras áreas da vida cotidiana.",
        "Criados inicialmente para defender o Ego da angústia e da culpa, os rituais vão se complicando e se tornando eles próprios fonte de enorme tormento e aprisionamento.",
        "Os cerimoniais desaparecem espontaneamente assim que o sujeito encontra uma explicação lógica racional para eles."
      ],
      correctIndex: 2,
      explanation: "Freud ('Inibição, Sintoma e Angústia', 1926) mostra que o sintoma obsessivo fracassa em sua promessa de paz: porque a defesa precisa ser renovada contra a pressão constante da ambivalência, as medidas protetoras multiplicam-se em proibições e rituais cada vez mais sufocantes."
    },
    {
      id: "psi-problema-obsessiva-e08",
      difficulty: "facil",
      question: "Na escuta psicanalítica, por que o paciente obsessivo demonstra frequentemente forte necessidade de controlar o enquadre, prever cada tema da sessão e evitar surpresas ou silêncios?",
      options: [
        "Porque possui déficit de linguagem simbólica que o impede de construir frases longas e coerentes.",
        "Porque busca deliberadamente sabotar a renda financeira do analista por meio de atrasos frequentes.",
        "Porque o controle racional completo é a condição indispensável para alcançar a associação livre genuína.",
        "Porque o imprevisível, o lapso e o silêncio abrem frestas para a emergência do afeto isolado e do desejo inconsciente."
      ],
      correctIndex: 3,
      explanation: "Na neurose obsessiva (Freud, 1909; Lacan), o domínio intelectual e o planejamento rígido protegem o Eu contra o inesperado do inconsciente e contra a falta do Outro; por isso, suspender o roteiro preparado e tolerar um equívoco verbal gera forte resistência e angústia."
    },
    {
      id: "psi-problema-obsessiva-e09",
      difficulty: "facil",
      question: "Na teoria psicanalítica da culpa obsessiva, por que o sujeito frequentemente sente-se gravemente culpado sem conseguir apontar nenhum ato real reprovável que tenha cometido?",
      options: [
        "Porque o Superego severo conhece as moções hostis inconscientes do Id e pune o desejo recalcado como se fosse um crime efetivamente praticado.",
        "Porque o sentimento de culpa obsessivo tem causa estritamente metabólica sem vínculo com conflitos internos.",
        "Porque o paciente esqueceu voluntariamente um delito real grave mediante simulação consciente.",
        "Porque na neurose obsessiva não existe diferenciação entre o Eu e o mundo externo na percepção."
      ],
      correctIndex: 0,
      explanation: "Em 'O Eu e o Id' (Freud, 1923), Freud explica esse paradoxo clínico: o Superego tem acesso direto aos impulsos agressivos inconscientes do Id e ignora a diferença entre fantasiar e agir (equivalência mantida pela onipotência do pensamento), impondo ao Eu consciente uma culpa 'sem motivo aparente'."
    },
    {
      id: "psi-problema-obsessiva-e10",
      difficulty: "medio",
      question: "No caso do Homem dos Ratos (Freud, 1909), o paciente sentiu subitamente a compulsão exaustiva de emagrecer correndo sob sol escaldante nas montanhas. Qual decifração significante revelou o sentido desse sintoma?",
      options: [
        "Tratava-se apenas de uma preocupação médica objetiva com risco cardiovascular hereditário.",
        "O primo que despertava seu ciúme junto à amada chamava-se 'Dick' (que em alemão significa 'gordo'): livrar-se da própria 'gordura' cifrava o desejo hostil de eliminar 'Dick'.",
        "Era um exercício físico prescrito por Freud como estratégia comportamental de exposição interoceptiva.",
        "Representava uma identificação histérica ao corpo magro da amiga da Bela Açougueira."
      ],
      correctIndex: 1,
      explanation: "Nesse episódio célebre do Homem dos Ratos (Freud, 1909), o sintoma corporal obedecia à literalidade da língua alemã: 'Dick' (nome do primo rival) = 'gordo'. Ao punir o próprio corpo para emagrecer freneticamente, Ernst Lanzer condensava o impulso assassino contra o rival e o autopunimento imediato."
    },
    {
      id: "psi-problema-obsessiva-e11",
      difficulty: "medio",
      question: "Em 'As Neuropsicoses de Defesa' (1894), qual diferença estrutural Freud traçou quanto ao destino do afeto desligado da representação incompatível na histeria e na neurose obsessiva?",
      options: [
        "Em ambas o afeto é integralmente eliminado do aparelho psíquico sem deixar qualquer sintoma residual.",
        "Na histeria o afeto permanece no pensamento lógico; na neurose obsessiva ele se converte em paralisia motora.",
        "Na histeria o afeto é convertido em inervação somática; na neurose obsessiva permanece na esfera psíquica e liga-se por 'falso enlace' a outra representação.",
        "Na neurose obsessiva o afeto e a representação são ambos foracluídos juntos para fora do registro Simbólico."
      ],
      correctIndex: 2,
      explanation: "No texto fundador de 1894, Freud esclarece a mecânica diferencial das duas grandes neuroses: frente a uma ideia sexual incompatível, o Eu separa ideia e afeto; na histeria o afeto salta para o corpo (conversão), enquanto na obsessão ele fica no psiquismo e se acopla por 'falso enlace' (deslocamento) a ideias banais que passam a atormentar o sujeito."
    },
    {
      id: "psi-problema-obsessiva-e12",
      difficulty: "medio",
      question: "Um engenheiro narra em sessão o falecimento recente do pai com voz monocórdica, listando friamente a hora do óbito, o valor do funeral e o trâmite do inventário sem emoção alguma; dias depois, entra em desespero desproporcional por uma diferença de dois reais num orçamento. Quais mecanismos obsessivos conjugam-se nessa cena?",
      options: [
        "Conversão somática e bela indiferença típicas da histeria clássica.",
        "Cisão esquizoparanoide e identificação projetiva evacuativa sobre o orçamento.",
        "Desmentido fetichista da perda e triunfo maníaco sobre o pai falecido.",
        "Isolamento do afeto (ao relatar a morte sem dor) somado ao deslocamento para detalhes mínimos (onde a angústia retida irrompe)."
      ],
      correctIndex: 3,
      explanation: "Essa vinheta articula dois mecanismos clássicos descritos por Freud (1894; 1926): o paciente recorda o fato traumático sem amnésia, mas o desconecta radicalmente do afeto (isolamento), fazendo com que a carga emocional não elaborada estoure de modo deslocado numa minúcia contábil aparentemente absurda."
    },
    {
      id: "psi-problema-obsessiva-e13",
      difficulty: "medio",
      question: "Em 'Inibição, Sintoma e Angústia' (1926), como Freud descreve o procedimento técnico psíquico do 'isolamento' no fluxo do pensamento obsessivo?",
      options: [
        "Após uma impressão ou ato carregado de conflito, o sujeito intercala uma pausa vazia na qual 'nada mais deve acontecer', cortando conexões associativas e motoras.",
        "O sujeito apaga definitivamente a lembrança da consciência, produzindo lacunas mnêmicas extensas idênticas às da histeria.",
        "O sujeito comunica entusiasticamente a emoção aos familiares para buscar acolhimento e regulação afiliativa.",
        "O sujeito projeta a cena conflituosa em um animal externo para poder evitá-lo fisicamente nas ruas."
      ],
      correctIndex: 0,
      explanation: "Em Freud (1926), o isolamento obsessivo é um análogo psíquico do tabu do tocar: enquanto a atenção normal exige concentrar-se excluindo distrações, o obsessivo usa a 'pausa isoladora' defensivamente para impedir que pensamentos perigosos se toquem em cadeia associativa — opondo-se diretamente à regra da associação livre."
    },
    {
      id: "psi-problema-obsessiva-e14",
      difficulty: "medio",
      question: "Em 'Totem e Tabu' (1913), qual paralelo estrutural Freud evidencia entre as proibições de tabu nas sociedades primitivas e os sintomas da neurose obsessiva?",
      options: [
        "Ambos derivam de leis jurídicas escritas racionais que eliminam qualquer vestígio de pensamento mágico.",
        "Ambos apresentam proibições intensas de origem desconhecida, temor de contágio pelo toque, ambivalência afetiva e rituais expiatórios diante de transgressões.",
        "Ambos caracterizam-se pela ausência total de culpa moral e pela busca imediata de prazer sem restrições.",
        "Ambos ocorrem apenas na ausência do Complexo de Édipo e da interdição simbólica do incesto."
      ],
      correctIndex: 1,
      explanation: "No segundo ensaio de 'Totem e Tabu' (1913), Freud demonstra o parentesco entre tabu e neurose obsessiva: por trás de uma proibição rígida e 'sem explicação consciente' jaz um forte desejo ambivalente proibido; o medo de contágio e os rituais de lavagem/expiação buscam conter a tentação de transgredir."
    },
    {
      id: "psi-problema-obsessiva-e15",
      difficulty: "medio",
      question: "No relato do Homem dos Ratos (1909), que tipo peculiar de 'transferência hostil' irrompeu durante as sessões de análise com Freud?",
      options: [
        "O paciente manteve apenas transferência positiva idealizada, jamais expressando raiva ou desconfiança frente a Freud.",
        "O paciente apaixonou-se declaradamente por Freud, repetindo literalmente o episódio da falsa gravidez de Anna O.",
        "O paciente levantava-se do divã e caminhava pela sala com medo de que Freud o espancasse, enquanto lhe ocorriam insultos violentos contra Freud e sua família — reeditando a fúria infantil frente ao pai.",
        "O paciente recusou-se a voltar após a primeira entrevista por não suportar a ausência de hipnose."
      ],
      correctIndex: 2,
      explanation: "O manejo da transferência negativa no Homem dos Ratos (1909) foi decisivo para a cura: somente quando o ódio infantil ao pai (que o punira severamente quando pequeno) pôde ser reatualizado na transferência frente a Freud — sem retaliação real — é que a convicção emocional substituiu a mera intelectualização."
    },
    {
      id: "psi-problema-obsessiva-e16",
      difficulty: "medio",
      question: "Na clínica lacaniana da neurose obsessiva (Seminários 5 e 8), como se interpreta a 'oblatividade' — a postura do sujeito que se apresenta como servidor impecável, sempre pronto a cumprir tudo para o Outro?",
      options: [
        "Como sinal inequívoco de maturidade desejante plena, livre de qualquer ambivalência ou cálculo defensivo.",
        "Como expressão de foraclusão psicótica que impede o sujeito de reconhecer obrigações sociais básicas.",
        "Como conversão somática histérica voltada a desafiar a impotência do mestre por meio da queixa corporal.",
        "Como estratégia defensiva que reduz o desejo enigmático do Outro a demandas previsíveis de serviço, mantendo o controle e evitando a falta."
      ],
      correctIndex: 3,
      explanation: "Lacan (Seminário 5; Seminário 8) desmascara a idealização da 'oblatividade' ('tudo para o outro') na neurose obsessiva: servir impecavelmente às demandas do Outro permite ao obsessivo comprar sua inocência, anestesiar o desejo imprevisível do Outro e preservar secretamente seu controle e hostilidade."
    },
    {
      id: "psi-problema-obsessiva-e17",
      difficulty: "medio",
      question: "No caso do Homem dos Ratos (1909), sobre quais grandes temas existenciais Freud observou que a dúvida obsessiva tende a incidir preferencialmente?",
      options: [
        "Sobre temas naturalmente sujeitos a incerteza — paternidade, duração da vida, memória e autenticidade do amor — permitindo ao sujeito fugir da tomada de posição desejante.",
        "Exclusivamente sobre cálculos aritméticos elementares sem qualquer conexão com a família ou a morte.",
        "Apenas sobre a existência física de objetos concretos na sala, como na agnosia visual neurológica.",
        "Unicamente sobre regras gramaticais escolares aprendidas durante a fase de latência infantil."
      ],
      correctIndex: 0,
      explanation: "Na seção 'Algumas peculiaridades psíquicas dos doentes obsessivos' (Freud, 1909), Freud observa que o obsessivo explora estrategicamente zonas de incerteza humana real (quem é o pai? quanto viverei? amo mesmo?) para suspender decisões, neutralizar a ambivalência e refugiar-se na superstição e na procrastinação."
    },
    {
      id: "psi-problema-obsessiva-e18",
      difficulty: "medio",
      question: "Na releitura lacaniana da temporalidade obsessiva ('esperar a morte do mestre'), qual dinâmica inconsciente sustenta a eterna postergação dos projetos vitais do sujeito obsessivo?",
      options: [
        "O sujeito aguarda a conclusão de uma pesquisa científica objetiva antes de iniciar sua carreira.",
        "Enquanto espera passivamente a permissão ou a morte simbólica do Outro para enfim 'começar a viver', adia seu desejo e preserva a ilusão de potencial infinito sem risco de castração.",
        "O sujeito age precipitadamente sem refletir, consumando todos os projetos antes do prazo por impulso maníaco.",
        "A postergação decorre apenas de baixa inteligência executiva sem relação com o pai simbólico ou com a culpa."
      ],
      correctIndex: 1,
      explanation: "Nos Seminários 1 e 5, inspirando-se na dialética hegeliana do senhor e do escravo, Lacan mostra que o obsessivo trabalha e espera ('quando o mestre morrer, eu viverei'), mas nessa espera infinita deixa a própria vida passar — evitando o risco do ato e a marca da finitude."
    },
    {
      id: "psi-problema-obsessiva-e19",
      difficulty: "dificil",
      question: "Em 'Observações Adicionais sobre as Neuropsicoses de Defesa' (1896), qual contraste etiológico precoce Freud formulou entre a experiência infantil subjacente à histeria e à neurose obsessiva?",
      options: [
        "Na histeria a experiência seria puramente financeira; na neurose obsessiva seria exclusivamente escolar.",
        "Ambas teriam exatamente a mesma vivência passiva inicial, diferindo apenas pela idade adulta em que o sintoma eclode.",
        "Enquanto associava a histeria a uma vivência sexual passiva de desprazer, vinculou a neurose obsessiva a um ato sexual ativo acompanhado de prazer seguido de autorrecriminação.",
        "Freud afirmou em 1896 que a neurose obsessiva não possui nenhuma relação com a sexualidade infantil."
      ],
      correctIndex: 2,
      explanation: "Ainda antes de superar a teoria da sedução literal, Freud (1896) captou uma intuição clínica duradoura sobre a economia da culpa obsessiva: a participação ativa e o 'excesso de prazer' infantil (que depois reaparecerá como o 'horror de um prazer desconhecido' no Homem dos Ratos) transformam-se em autorrecriminação recalcada e escrúpulo moral."
    },
    {
      id: "psi-problema-obsessiva-e20",
      difficulty: "dificil",
      question: "Em 'Inibição, Sintoma e Angústia' (1926), como Freud descreve o mecanismo da 'formação de compromisso secundária' que invade os próprios cerimoniais da neurose obsessiva?",
      options: [
        "O cerimonial mantém-se eternamente puro e estritamente defensivo, jamais permitindo qualquer satisfação pulsional oculta.",
        "A defesa obsessiva transforma-se rapidamente em sublimação artística sem gerar sofrimento nem repetição.",
        "O cerimonial é substituído por uma conversão somática indolor que encerra definitivamente o quadro obsessivo.",
        "O impulso recalcado infiltra-se gradualmente no próprio ritual proibido ou punitivo, de modo que o ato criado para barrar o desejo acaba proporcionando satisfação substitutiva e gozo oculto."
      ],
      correctIndex: 3,
      explanation: "Em 1926, Freud mostra a astúcia do retorno do recalcado na neurose obsessiva: a princípio o sintoma é puramente proibitivo/punitivo (como rituais de lavagem ou contagens penosas), mas aos poucos o próprio ato compulsivo é erotizado e passa a realizar de modo mascarado a moção pulsional proibida."
    },
    {
      id: "psi-problema-obsessiva-e21",
      difficulty: "dificil",
      question: "Por que a clínica estrutural (Freud; Lacan) diferencia cuidadosamente o conceito de 'neurose obsessiva' da categoria descritiva de 'Transtorno Obsessivo-Compulsivo (TOC)' presente no DSM-5-TR?",
      options: [
        "Porque a neurose obsessiva designa uma estrutura subjetiva e posição diante do desejo e da castração (mesmo sem rituais manifestos graves), enquanto o TOC descreve um agrupamento sintomático fenomenológico que pode ocorrer em estruturas distintas.",
        "Porque a psicanálise considera que pessoas com diagnóstico de TOC não apresentam conflitos inconscientes nem podem fazer análise.",
        "Porque o DSM-5-TR utiliza o conceito de regressão anal-sádica, enquanto a psicanálise restringe-se a escalas comportamentais.",
        "Porque ambos os conceitos são perfeitamente idênticos, variando apenas a tradução do alemão para o inglês."
      ],
      correctIndex: 0,
      explanation: "Na psicopatologia psicanalítica, o diagnóstico é estrutural e transferencial, não meramente fenomênico: um sujeito pode ser estruturalmente obsessivo sem preencher critérios de TOC grave (expressando-se via dúvida, controle e procrastinação), e, inversamente, rituais compulsivos severos podem funcionar como estabilização em estruturas psicóticas."
    },
    {
      id: "psi-problema-obsessiva-e22",
      difficulty: "dificil",
      question: "No caso do Homem dos Ratos (1909), o fato de Ernst Lanzer temer que o suplício dos ratos atingisse seu pai — morto há nove anos — ilustrou diretamente qual propriedade metapsicológica do inconsciente?",
      options: [
        "A perda completa do teste de realidade na consciência desperta, confirmando diagnóstico de esquizofrenia.",
        "A atemporalidade do sistema Inconsciente e a persistência ativa da ambivalência edípica para além da morte biológica do pai.",
        "A incapacidade de memória episódica recente causada por excesso de isolamento do afeto no trabalho.",
        "A atuação exclusiva do princípio da realidade controlando os desejos agressivos na vida adulta."
      ],
      correctIndex: 1,
      explanation: "Freud (1909; 1915) destaca que o paciente sabia perfeitamente na consciência que o pai estava morto há anos; contudo, no inconsciente atemporal, o pai continuava vivo como objeto de amor, culpa e ódio ambivalente — provando que o conflito obsessivo se joga com o pai simbolizado e não apenas com a presença empírica."
    },
    {
      id: "psi-problema-obsessiva-e23",
      difficulty: "dificil",
      question: "Na clínica estrutural de orientação lacaniana, qual é o sentido clínico da expressão 'histericizar o obsessivo' nas entrevistas preliminares e na entrada em análise?",
      options: [
        "Induzir por sugestão sintomas conversivos corporais no paciente obsessivo para substituir seus rituais mentais.",
        "Reforçar o saber técnico e os roteiros cronológicos do analisando para estabilizar suas defesas de controle.",
        "Deslocar o sujeito da posição blindada de domínio e autossuficiência para a abertura da divisão subjetiva ($), permitindo que se interrogue sobre o próprio desejo.",
        "Convencer o analisando a abandonar o trabalho e os deveres cotidianos para viver sob descarga impulsiva imediata."
      ],
      correctIndex: 2,
      explanation: "Na orientação lacaniana (Quinet; Lacan, Seminário 17), o obsessivo costuma chegar pedindo um saber-receita para consertar um 'defeito' sem se dividir. 'Histericizá-lo' na entrada em análise significa fazê-lo vacilar em seu controle onipotente, implicando-se subjetivamente ($) como sujeito de desejo e falta."
    },
    {
      id: "psi-problema-obsessiva-e24",
      difficulty: "dificil",
      question: "Em 'O Problema Econômico do Masoquismo' (1924) e 'O Eu e o Id' (1923), como Freud articula o 'masoquismo moral' e a necessidade inconsciente de punição a certos impasses graves na neurose obsessiva?",
      options: [
        "Mostra que o obsessivo evita qualquer forma de sofrimento ou fracasso, alcançando sucesso pleno graças à sua disciplina anal.",
        "Sustenta que o masoquismo moral existe apenas na melancolia psicótica, jamais operando nas neuroses obsessivas.",
        "Atribui os fracassos repetitivos exclusivamente a má sorte objetiva no ambiente externo, sem participação do Superego.",
        "Mostra que a resexualização da moralidade no encontro entre um Superego sádico e um Ego masoquista leva o sujeito a provocar fracassos e sofrimentos para aplacar a culpa inconsciente."
      ],
      correctIndex: 3,
      explanation: "Em 1924, Freud analisa os 'arruinados pelo êxito' e o masoquismo moral: na neurose obsessiva severa, o sadismo do Superego encontra no Ego uma necessidade inconsciente de castigo, fazendo com que a culpa se satisfaça justamente por meio do sofrimento sintomático, da autossabotagem e da reação terapêutica negativa."
    },
    {
      id: "psi-problema-obsessiva-e25",
      difficulty: "dificil",
      question: "Na clínica diferencial entre neurose obsessiva grave (com ideias bizarras e rituais mágicos) e esquizofrenia/paranoia inicial, qual conjunto de indicadores orienta o diagnóstico estrutural psicanalítico?",
      options: [
        "Na neurose obsessiva há egodistonia, dúvida subjetiva, metáfora simbólica preservada e inscrição da castração; na psicose emergem certeza inabalável, exterioridade imposta no Real e ruptura do ponto de estofo.",
        "A mera presença de pensamentos estranhos ou supersticiosos já confirma definitivamente a estrutura psicótica.",
        "A neurose obsessiva apresenta sempre alucinações verbais audíveis, enquanto a psicose apresenta apenas dúvidas morais.",
        "O diagnóstico diferencial depende exclusivamente da duração em meses dos rituais de verificação sem escutar a posição diante do Outro."
      ],
      correctIndex: 0,
      explanation: "Freud (1909; 1924) e Lacan (Seminário 3) advertem que a bizarrice superficial de um ritual não decide a estrutura: o obsessivo sofre em dúvida e divisão diante de pensamentos sentidos como seus porém absurdos, ao passo que na psicose (foraclusão) o fenômeno elementar impõe-se de fora com certeza autorreferente."
    },
    {
      id: "psi-problema-obsessiva-e26",
      difficulty: "dificil",
      question: "No manejo clínico de um analisando obsessivo que transforma cada interpretação do analista em debate filosófico estéril ou em nova regra a cumprir à risca, qual postura clínica favorece o avanço do tratamento?",
      options: [
        "Fornecer argumentos ainda mais eruditos e provas lógicas exaustivas até vencer intelectualmente a resistência do paciente.",
        "Evitar o duelo intelectual e o lugar de mestre exigente, pontuando as quebras do discurso, os afetos isolados e a posição de controle na transferência.",
        "Adotar silêncio absoluto e imutável durante anos para que o paciente organize sozinho suas planilhas mentais.",
        "Prescrever uma lista rígida de tarefas perfeccionistas semanais para satisfazer o Superego legalista do analisando."
      ],
      correctIndex: 1,
      explanation: "Na clínica da neurose obsessiva (Freud, 1909; Lacan), tanto o debate racional quanto o silêncio rígido 'mortificado' podem ser capturados pela defesa obsessiva (que reduz o analista a um Outro morto ou a um adversário intelectual). Intervenções vivas que apontam equívocos, contradições afetivas e o jogo transferencial rompem o isolamento."
    }
  ]);

  // =========================================================================
  // 9. ANGÚSTIA & FOBIAS NA PSICANÁLISE (20 novas: 7F / 7M / 6D)
  // =========================================================================
  add("psi-problema-neuroses", [
    {
      id: "psi-problema-neuroses-e01",
      difficulty: "facil",
      question: "Na abertura de 'Inibição, Sintoma e Angústia' (1926), qual distinção conceitual Sigmund Freud estabelece entre 'inibição' e 'sintoma'?",
      options: [
        "A inibição é uma restrição simples de uma função do Ego (sexual, alimentar, laboral ou motora) para evitar conflito e angústia; o sintoma implica uma formação substitutiva patológica.",
        "A inibição ocorre exclusivamente nas psicoses graves, enquanto o sintoma ocorre apenas na neurose de angústia atual.",
        "Inibição e sintoma são rigorosamente sinônimos em Freud, diferindo apenas quanto ao tempo de duração em semanas.",
        "O sintoma protege sempre a autonomia do Ego, enquanto a inibição expressa descarga direta e irrestrita do Id."
      ],
      correctIndex: 0,
      explanation: "Em 'Inibição, Sintoma e Angústia' (1926), Freud mostra que nem toda inibição é um sintoma: o Ego pode renunciar preventivamente a uma função (como tocar piano ou sair de casa) quando ela se erotizou excessivamente ou atrai punição do Superego, poupando-se de angústia e de novos recalques."
    },
    {
      id: "psi-problema-neuroses-e02",
      difficulty: "facil",
      question: "Na classificação nosológica inicial de Freud (1895), por que a 'neurose de angústia' era incluída no grupo das 'neuroses atuais' em contraste com as psiconeuroses de defesa?",
      options: [
        "Porque se acreditava que seus sintomas resultavam de fantasias edípicas simbolizadas na infância remota.",
        "Porque na primeira teoria Freud atribuía a angústia diretamente ao acúmulo atual de excitação sexual sem descarga adequada, sem mediação simbólica histórica.",
        "Porque o termo 'atual' significava apenas que o transtorno havia sido descoberto recentemente no século XIX.",
        "Porque a neurose de angústia apresentava sempre alucinações auditivas e ruptura delirante com a realidade."
      ],
      correctIndex: 1,
      explanation: "No ensaio 'Sobre os Fundamentos para Destacar da Neurastenia uma Síndrome Específica Denominada Neurose de Angústia' (Freud, 1895), as 'neuroses atuais' (neurastenia e neurose de angústia) eram explicadas de modo econômico-somático pela tensão libidinal presente não descarregada — modelo depois revisto com a segunda teoria da angústia (1926)."
    },
    {
      id: "psi-problema-neuroses-e03",
      difficulty: "facil",
      question: "No caso clínico do 'Pequeno Hans' (Herbert Graf, Freud, 1909), qual acontecimento doméstico decisivo intensificou as investigações infantis do menino sobre a origem dos bebês e a diferença sexual ('faz-pipi')?",
      options: [
        "A mudança repentina da família para outro país durante a primeira infância do garoto.",
        "A internação prolongada de Hans após um acidente real com uma carruagem em Viena.",
        "O nascimento de sua irmãzinha Hanna, que despertou ciúme, curiosidade sexual e ameaças ligadas ao corpo e ao amor materno.",
        "A entrada precoce no ensino secundário escolar, que o afastou do convívio cotidiano com a mãe."
      ],
      correctIndex: 2,
      explanation: "Em 'Análise de uma Fobia em um Menino de Cinco Anos' (Freud, 1909), o nascimento da irmã Hanna quando Hans tinha três anos e meio abalou seu lugar único junto à mãe, desmascarou a fábula da cegonha e impulsionou suas teorias sexuais infantis, preparando o terreno para o conflito edípico e a fobia de cavalos."
    },
    {
      id: "psi-problema-neuroses-e04",
      difficulty: "facil",
      question: "Em 'Inibição, Sintoma e Angústia' (1926), qual condição biológica e psíquica do recém-nascido humano Freud situa como protótipo originário de todo estado traumático de angústia?",
      options: [
        "A maturidade motora precoce que permite ao bebê humano satisfazer autonomamente suas necessidades vitais.",
        "A ausência completa de estímulos sensoriais internos durante os primeiros seis meses de vida.",
        "A instauração imediata do Superego moral pós-edípico já no momento do nascimento.",
        "O desamparo originário (Hilflosigkeit), devido à prematuridade biológica que expõe o bebê a tensões crescentes sem capacidade própria de descarga."
      ],
      correctIndex: 3,
      explanation: "Para Freud (1926), o longo período de prematuridade e dependência do infante humano (Hilflosigkeit) torna a ausência do cuidador uma situação de perigo real de inundação excitatória; toda situação traumática posterior reativa esse desamparo primordial diante de um excesso que o Ego não consegue dominar."
    },
    {
      id: "psi-problema-neuroses-e05",
      difficulty: "facil",
      question: "Em 'Além do Princípio do Prazer' (1920), qual brincadeira observada por Freud em seu neto de dezoito meses — arremessar um carretel para longe dizendo 'o-o-o' ('fort', foi embora) e puxá-lo de volta com alegre 'da' (aqui) — tornou-se ícone da simbolização frente à angústia de separação?",
      options: [
        "O jogo do 'fort-da', no qual a criança transforma a saída angustiante da mãe de experiência passiva sofrida em encenação ativa e simbólica.",
        "O jogo do rabisco, no qual criança e adulto alternam desenhos abstratos no consultório clínico.",
        "O cerimonial de anulação retroativa, destinado a cancelar magicamente pensamentos blasfemos contra o pai.",
        "O deslocamento fóbico clássico, que projeta o medo da mãe sobre o carretel de madeira para evitá-lo."
      ],
      correctIndex: 0,
      explanation: "No capítulo II de 'Além do Princípio do Prazer' (1920), Freud analisa o jogo do carretel ('fort-da'): ao repetir incessantemente sobretudo o primeiro ato (fazer o objeto sumir), o menino simboliza a alternância presença-ausência materna, passando de vítima passiva a senhor ativo da partida."
    },
    {
      id: "psi-problema-neuroses-e06",
      difficulty: "facil",
      question: "Em 'Além do Princípio do Prazer' (1920), qual distinção conceitual precisa Freud traça entre 'susto' (Schreck), 'medo' (Furcht) e 'angústia' (Angst)?",
      options: [
        "O susto possui objeto conhecido e protege contra o trauma; a angústia impede qualquer preparação defensiva.",
        "O medo refere-se a objeto determinado; a angústia é expectativa preparatória ante perigo indeterminado; o susto é o choque súbito sem preparo, raiz da neurose traumática.",
        "Susto e angústia são sinônimos exatos para crises de fobia específica, enquanto medo designa apenas pânico noturno.",
        "Apenas o medo existe na vida adulta, enquanto susto e angústia restringem-se exclusivamente à fase oral."
      ],
      correctIndex: 1,
      explanation: "Em Freud (1920), essa tríade tem peso clínico direto: paradoxalmente, a angústia (enquanto expectativa preparatória) protege contra o susto (Schreck) ao sobreinvestir os sistemas receptores; quando um perigo irrompe de súbito sem o escudo da angústia preparatória, ocorre o susto traumático típico das neuroses de guerra."
    },
    {
      id: "psi-problema-neuroses-e07",
      difficulty: "facil",
      question: "Na clínica psicanalítica das fobias, por que a estratégia exclusiva de evitar rigidamente o objeto temido (como animais, praças ou pontes) traz alívio momentâneo mas não resolve a raiz do conflito?",
      options: [
        "Porque os objetos fóbicos possuem sempre periculosidade física objetiva que aumenta conforme o tempo passa.",
        "Porque a evitação elimina definitivamente o recalque, deixando o inconsciente vazio de representações.",
        "Porque o objeto externo funciona como substituto deslocado de um perigo pulsional interno do qual não se pode fugir geograficamente.",
        "Porque na psicanálise a fobia é considerada uma lesão neurológica degenerativa imune à palavra."
      ],
      correctIndex: 2,
      explanation: "Como demonstra Freud ('O Inconsciente', 1915; 'Inibição, Sintoma e Angústia', 1926), a grande 'vantagem' econômica da fobia é transformar um perigo interno (pulsão/castração) num perigo externo evitável; contudo, como a fonte pulsional permanece interna e ativa, o sujeito muitas vezes precisa ampliar cada vez mais o raio de evitações sem dissolver o conflito."
    },
    {
      id: "psi-problema-neuroses-e08",
      difficulty: "medio",
      question: "Em 'Inibição, Sintoma e Angústia' (1926), Freud organiza uma sequência evolutiva das grandes 'situações de perigo' que motivam a angústia-sinal ao longo da constituição psíquica. Qual sequência respeita fielmente o texto freudiano?",
      options: [
        "Medo do Superego -> angústia de castração -> perda do amor do objeto -> desamparo do nascimento.",
        "Angústia de castração -> posição depressiva -> estádio do espelho -> perda do objeto transicional.",
        "Perda de prestígio social -> medo de animais fóbicos -> anulação retroativa -> identificação narcísica.",
        "Desamparo/nascimento -> perda do objeto cuidador -> perda do amor do objeto -> angústia de castração -> medo do Superego (consciência moral)."
      ],
      correctIndex: 3,
      explanation: "Em Freud (1926), cada etapa do desenvolvimento substitui ou estratifica o protótipo do perigo sem abolir inteiramente os anteriores: do desamparo primordial (nascimento/ausência da mãe), passa-se à perda do amor do objeto, à angústia de castração na fase fálica e, após o Édipo, à angústia diante da instância crítica do Superego."
    },
    {
      id: "psi-problema-neuroses-e09",
      difficulty: "medio",
      question: "No caso do Pequeno Hans (Freud, 1909), o menino relata a 'fantasia das duas girafas' no quarto — uma grande e outra amassada — na qual ele se sentava sobre a girafa amassada enquanto a grande gritava. Que cena inconsciente Freud elucidou nessa fantasia?",
      options: [
        "A dramatização edípica da posse da mãe (girafa amassada/papel) diante do protesto interditador do pai (girafa grande de pescoço longo).",
        "Uma alucinação psicótica sem conexão com a vida familiar, confirmando ruptura do teste de realidade.",
        "Um cerimonial obsessivo de contagem destinado a anular magicamente o nascimento da irmã Hanna.",
        "Uma lembrança literal de uma visita traumática ao zoológico sem qualquer elemento de desejo infantil."
      ],
      correctIndex: 0,
      explanation: "No diálogo vivo com o pai de Hans, Freud (1909) decifrou a fantasia das girafas como tradução plástica da cena matinal em que Hans subia na cama dos pais: 'amassar e sentar-se sobre' a girafa menor representava tomar posse da mãe apesar dos protestos do pai (girafa grande), condensando rivalidade edípica e temor de retaliação."
    },
    {
      id: "psi-problema-neuroses-e10",
      difficulty: "medio",
      question: "Na etapa final da análise do Pequeno Hans (1909), qual fantasia reconciliadora assinalou a dissolução de sua fobia de cavalos e a resolução construtiva da angústia de castração?",
      options: [
        "A fantasia de que todos os cavalos da cidade haviam desaparecido para sempre, permitindo-lhe sair à rua sem pensar no pai.",
        "A fantasia do 'encanador' que desparafusava seu 'faz-pipi' e seu traseiro apenas para lhe dar outros novos e maiores, abrindo acesso à identificação futura com o pai.",
        "A fantasia de retornar definitivamente ao berço de recém-nascido e abandonar a linguagem falada.",
        "A fantasia melancólica de ser culpado pelo adoecimento da mãe, aceitando permanecer preso em casa."
      ],
      correctIndex: 1,
      explanation: "As duas fantasias finais de Hans — ser pai de seus próprios filhos imaginários (dando à mãe o lugar de avó junto ao pai) e a visita do encanador dando-lhe um 'faz-pipi' maior — marcaram a superação da angústia de castração: em vez de destruir o pai ou temer ser mutilado, Hans reconcilia-se com ele por identificação e promessa futura."
    },
    {
      id: "psi-problema-neuroses-e11",
      difficulty: "medio",
      question: "No famoso caso do 'Homem dos Lobos' ('História de uma Neurose Infantil', Freud, 1918), qual papel estrutural desempenhou o pesadelo dos seis ou sete lobos brancos imóveis sentados na nogueira fora da janela aos quatro anos?",
      options: [
        "Foi um simples resto diurno sem relação com a sexualidade infantil nem com a fobia subsequente do menino.",
        "Comprovou que a fobia de lobos derivava exclusivamente de um ataque real de cães sofrido na fazenda aos dois anos.",
        "Reativou só-depois (Nachträglichkeit) traços da cena primária, precipitando a angústia de castração ante o desejo passivo pelo pai e estruturando a fobia de lobos.",
        "Expressou um episódio de defesa maníaca voltado a negar a morte da irmã ocorrida anos depois."
      ],
      correctIndex: 2,
      explanation: "Em 'História de uma Neurose Infantil' (1918), Freud analisa meticulosamente o sonho dos lobos (disparado pela ilustração de um livro de contos e pela espera de presentes de Natal): o sonho ressignificou retroativamente a cena primária, revelando que ser amado passivamente pelo pai implicaria a castração — disparando o terror e a fobia de lobos."
    },
    {
      id: "psi-problema-neuroses-e12",
      difficulty: "medio",
      question: "Um menino de quatro anos desenvolve pavor repentino de cães grandes escuros na rua logo após semanas de rivalidade intensa com o pai, passando curiosamente a demonstrar afeto e preocupação exagerados com o pai dentro de casa. Pela teoria freudiana das fobias (1909; 1926), essa combinação revela:",
      options: [
        "Simulação infantil voluntária para evitar passeios escolares e obter ganho secundário financeiro.",
        "Foraclusão psicótica do Nome-do-Pai, exigindo internação psiquiátrica imediata por perda do juízo crítico.",
        "Isolamento do afeto obsessivo puro, sem qualquer projeção ou deslocamento para objetos externos.",
        "Deslocamento da ambivalência e do temor de retaliação paterna para o cão externo, permitindo preservar o amor pelo pai em casa via formação reativa."
      ],
      correctIndex: 3,
      explanation: "Tal como no Pequeno Hans (Freud, 1909), a fobia resolve temporariamente o impasse da ambivalência edípica: é angustiante temer e odiar o mesmo pai que se ama; ao deslocar o medo e a hostilidade para o animal externo evitável (cão) e reforçar a ternura em casa, a criança salva o vínculo cotidiano com o pai."
    },
    {
      id: "psi-problema-neuroses-e13",
      difficulty: "medio",
      question: "Em 'O Infamiliar' / 'O Estranho' (Das Unheimliche, Freud, 1919), como Freud explica o sentimento inquietante de angústia diante de coincidências repetitivas, duplos ou autômatos?",
      options: [
        "Como o retorno do que era outrora íntimo e familiar (heimlich) e se tornou estranho pelo recalque, frequentemente intensificado pela marca involuntária da compulsão à repetição.",
        "Como simples reação cognitiva diante de qualquer objeto novo desconhecido da vida cotidiana moderna.",
        "Como prova empírica de que a angústia só aparece diante de perigos físicos reais de morte imediata.",
        "Como efeito exclusivo da elaboração secundária que corrige lapsos de memória durante a vigília."
      ],
      correctIndex: 0,
      explanation: "No ensaio estético-clínico de 1919 ('Das Unheimliche'), Freud mostra pela etimologia e pelo conto 'O Homem da Areia' que o estranho assustador não é o exótico distante, mas o retorno do recalcado infantil (angústia de castração, onipotência animista, duplo narcísico) e do caráter demoníaco da compulsão à repetição."
    },
    {
      id: "psi-problema-neuroses-e14",
      difficulty: "medio",
      question: "Na releitura freudiana da agorafobia em 'Inibição, Sintoma e Angústia' (1926), como se articulam o sintoma fóbico e a inibição de sair às ruas sem acompanhante?",
      options: [
        "A agorafobia resulta exclusivamente de vertigem labiríntica orgânica sem nenhuma participação de conflitos pulsionais.",
        "A restrição espacial do Ego funciona como medida protetora secundária para evitar situações que despertariam angústia-sinal ligada a tentações pulsionais ou desamparo.",
        "Na agorafobia desaparece completamente o papel do acompanhante, pois o sujeito evita igualmente estar sozinho ou acompanhado.",
        "A agorafobia é classificada por Freud como forma pura de melancolia psicótica sem relação com a angústia."
      ],
      correctIndex: 1,
      explanation: "Em Freud (1926), a agorafobia ilustra com nitidez como o sintoma fóbico se acopla a uma inibição egoica: restringir a locomoção — e frequentemente exigir um acompanhante tranquilizador — cria uma zona de segurança que impede o disparo da angústia-sinal diante de fantasias sexuais/agressivas ou do terror de desamparo na rua."
    },
    {
      id: "psi-problema-neuroses-e15",
      difficulty: "dificil",
      question: "No ensaio 'O Inconsciente' (1915, seção IV), Freud descreve a formação da histeria de angústia (fobia) em três fases sucessivas. Qual alternativa reproduz corretamente essa sequência metapsicológica?",
      options: [
        "1ª: conversão motora imediata; 2ª: desaparecimento da angústia; 3ª: elaboração secundária onírica.",
        "1ª: foraclusão do significante; 2ª: alucinação auditiva no Real; 3ª: estabilização pela metáfora delirante.",
        "1ª: irrupção de angústia sem objeto claro; 2ª: formação substitutiva pelo deslocamento para um objeto fóbico; 3ª: construção de contrainvestimentos e evitações em torno de toda a periferia associada.",
        "1ª: isolamento do afeto; 2ª: anulação retroativa bifásica; 3ª: regressão à incorporação oral melancólica."
      ],
      correctIndex: 2,
      explanation: "Em 'O Inconsciente' (1915), Freud mostra como a fobia se expande progressivamente: primeiro irrompe angústia difusa; depois a representação substitutiva (ex.: cavalo) liga a angústia por deslocamento; por fim, para bloquear qualquer excitação ligada ao substituto, o Ego ergue uma 'muralha' de evitações e precauções que invade toda a circunvizinhança (carroças, ruas, portas)."
    },
    {
      id: "psi-problema-neuroses-e16",
      difficulty: "dificil",
      question: "No Seminário 10 ('A Angústia', 1962-1963), por que Jacques Lacan subverte a fórmula tradicional de que a angústia 'não teria objeto', afirmando enfaticamente que 'a angústia não é sem objeto'?",
      options: [
        "Porque sustenta que toda angústia corresponde a um medo consciente e objetivo de um predador físico real.",
        "Porque iguala a angústia a um erro de percepção sensorial corrigível por teste empírico de realidade.",
        "Porque afirma que a angústia desaparece totalmente assim que o sujeito encontra um objeto empírico de consumo.",
        "Porque a angústia irrompe justamente quando 'a falta vem a faltar': diante da proximidade sufocante do objeto a e do enigma do desejo do Outro que ameaça engolir o sujeito."
      ],
      correctIndex: 3,
      explanation: "No Seminário 10 (1962-1963), Lacan revoluciona a teoria da angústia: diferentemente do objeto empírico do medo, a angústia tem relação direta com o objeto a — ela emerge não pela separação pura, mas quando a distância protetora da falta se fecha e o sujeito vê-se colado ao gozo do Outro, sendo por isso 'o único afeto que não engana'."
    },
    {
      id: "psi-problema-neuroses-e17",
      difficulty: "dificil",
      question: "Em sua releitura detalhada do caso do Pequeno Hans no Seminário 4 ('A Relação de Objeto', 1956-1957), qual função estrutural Jacques Lacan atribui ao significante fóbico 'cavalo'?",
      options: [
        "Diante de um pai real demasiado permissivo que falha em operar a castração simbólica da mãe, o significante 'cavalo' funciona como suplência metafórica que introduz um limite e barra o engolfamento materno.",
        "O cavalo representa exclusivamente uma lembrança traumática acidental de trânsito sem vínculo com o pai nem com a mãe.",
        "O cavalo comprova que o Pequeno Hans apresentava estrutura psicótica com foraclusão irreversível do Nome-do-Pai.",
        "O cavalo corresponde ao objeto transicional winnicottiano criado por Hans para brincar livremente no espaço potencial."
      ],
      correctIndex: 0,
      explanation: "No Seminário 4 (1956-1957), Lacan lê a fobia de Hans como um chamado desesperado ao pai simbólico: como o pai real era afetuoso mas inoperante para separar a mãe do menino (ameaçado pela 'boca do crocodilo' do desejo materno), o cavalo que 'morde' e 'cai' supre precariamente a função paterna, organizando espacialmente o mundo de Hans."
    },
    {
      id: "psi-problema-neuroses-e18",
      difficulty: "dificil",
      question: "Em 'Inibição, Sintoma e Angústia' (1926), como Freud articula a relação causal entre angústia-sinal e formação de sintoma nos quadros fóbicos?",
      options: [
        "O sintoma fóbico nasce primeiro sem relação com a angústia, e só anos depois desperta o medo do objeto.",
        "A angústia-sinal dispara o recalque e motiva a formação do sintoma fóbico exatamente para evitar o perigo pulsional; se impedimos a evitação sintomática, a angústia ressurge de imediato.",
        "Uma vez instalado o sintoma fóbico, a angústia é definitivamente extinta do aparelho psíquico mesmo diante do objeto temido.",
        "A formação do sintoma fóbico depende exclusivamente da ausência de Ego e da destruição do princípio da realidade."
      ],
      correctIndex: 1,
      explanation: "Na síntese de 1926, Freud formula com rigor: sintomas são criados para escapar à situação de perigo assinalada pelo desenvolvimento da angústia. Na fobia isso se verifica clinicamente de modo cristalino: a evitação poupa o Ego da angústia, mas forçar o contato sem elaboração faz irromper o pavor contido."
    },
    {
      id: "psi-problema-neuroses-e19",
      difficulty: "dificil",
      question: "Ao examinar o jogo do 'fort-da' em 'Além do Princípio do Prazer' (1920), por que Freud observa que a criança repetia com frequência muito maior o arremesso do carretel ('fort') do que o retorno prazeroso ('da')?",
      options: [
        "Porque a criança sentia indiferença afetiva pela mãe e preferia definitivamente permanecer sozinha no berço.",
        "Porque o brinquedo estava quebrado e impedia o menino de puxar o barbante de volta para perto de si.",
        "Porque a compulsão à repetição busca dominar ativamente a experiência desprazerosa da ausência (e vingar-se simbolicamente da mãe), operando de modo mais originário que a busca direta de prazer.",
        "Porque a brincadeira provava que crianças de dezoito meses ainda não possuem qualquer capacidade de simbolização."
      ],
      correctIndex: 2,
      explanation: "Em 1920, Freud nota o detalhe decisivo: a parte mais repetida do jogo era justamente a cena penosa ('ir embora'), não apenas o reencontro alegre. Isso revela tanto a pulsão de domínio/vingança ativa ('vá embora, eu mesmo te mando embora!') quanto uma tendência repetitiva primordial anterior ao princípio do prazer."
    },
    {
      id: "psi-problema-neuroses-e20",
      difficulty: "dificil",
      question: "Na direção clínica psicanalítica com pacientes acometidos por crises agudas de angústia (próximas à angústia automática freudiana) e evitações fóbicas restritivas, qual orientação técnica mostra-se mais coerente?",
      options: [
        "Forçar brutalmente o paciente a enfrentar o objeto fóbico na primeira consulta, ignorando sua história para romper o recalque pela força.",
        "Endossar indefinidamente todas as evitações fóbicas para garantir que o paciente nunca sinta qualquer grau de desconforto durante a análise.",
        "Substituir a escuta transferencial por interpretações imediatas e fechadas de dicionário de símbolos sobre o objeto fóbico.",
        "Acolher a angústia em escuta continente para transformá-la de excesso traumático em palavra e sinal, investigando o conflito e a função protetora da fobia até permitir novos movimentos."
      ],
      correctIndex: 3,
      explanation: "Freud ('Linhas de Progresso na Terapia Psicanalítica', 1919) chegou a notar que, num momento avançado da análise de fobias graves, o sujeito precisará eventualmente arriscar-se fora do abrigo fóbico para fazer emergir o material recalcado; contudo, fazer isso brutalmente antes da simbolização reativa o desamparo traumático, ao passo que a escuta cuidadosa devolve contorno simbólico e desejo."
    }
  ]);
})();
