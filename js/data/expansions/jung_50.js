(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. INCONSCIENTE COLETIVO & ARQUÉTIPOS (+20 perguntas: 7F / 7M / 6D)
  // =========================================================================
  add("jung-teoria-arquetipos", [
    {
      id: "jung-teoria-arquetipos-e01",
      difficulty: "facil",
      question: "Em 'A Energia Psíquica' (OC, Vol. 8/1), C. G. Jung descreveu dois movimentos fundamentais da libido diante das exigências da vida. O que caracterizam a 'progressão' e a 'regressão' da libido?",
      options: [
        "Progressão adapta-se às demandas externas; regressão recua ao inconsciente ante obstáculos.",
        "Progressão acumula pulsões sexuais juvenis; regressão marca perda cognitiva irreversível na velhice.",
        "Progressão rígida cola o Ego a cargos sociais; regressão recusa deliberadamente qualquer vínculo familiar.",
        "Progressão ativa arquétipos coletivos prontos; regressão consiste no esquecimento voluntário de fatos escolares."
      ],
      correctIndex: 0,
      explanation: "Para Jung (OC, Vol. 8/1), a progressão expressa o fluxo da energia psíquica em direção à adaptação externa, enquanto a regressão não é meramente patológica: ao recuar diante de um impasse, a libido reativa conteúdos inconscientes que podem fornecer novos recursos criativos. Jolande Jacobi (1959) destaca essa alternância como motor natural da autorregulação psíquica."
    },
    {
      id: "jung-teoria-arquetipos-e02",
      difficulty: "facil",
      question: "Ao sistematizar a teoria dos complexos (OC, Vol. 8/2), Jung afirmou que todo complexo pessoal possui uma estrutura dupla. Quais são os dois elementos que compõem um complexo de tonalidade afetiva?",
      options: [
        "Uma lembrança puramente consciente somada a uma norma moral imposta pelo ambiente escolar infantil.",
        "Um núcleo arquetípico universal revestido por vivências biográficas carregadas de afeto.",
        "Um reflexo neurológico periférico associado a um juízo lógico racional livre de emoções.",
        "Uma imagem visual herdada pronta articulada a fantasias diurnas construídas voluntariamente pelo Ego."
      ],
      correctIndex: 1,
      explanation: "Conforme Jung (OC, Vol. 8/2) e Jolande Jacobi ('Complexo, Arquétipo, Símbolo', 1959), o complexo assenta-se sobre um elemento nuclear arquetípico em torno do qual se aglutinam vivências biográficas afins carregadas de afeto. É essa raiz arquetípica que explica a intensa força emocional e a autonomia relativa dos complexos."
    },
    {
      id: "jung-teoria-arquetipos-e03",
      difficulty: "facil",
      question: "Nos estudos sobre o Experimento de Associação de Palavras conduzidos por Jung no Hospital Burghölzli (OC, Vol. 2), quais fenômenos foram denominados 'indicadores de complexo'?",
      options: [
        "Apenas a recusa formal do paciente em comparecer às entrevistas subsequentes de acompanhamento clínico.",
        "A resposta imediata por sinônimos precisos acompanhada de tempo uniforme e respiração serena.",
        "Atrasos de reação, repetições do estímulo, lapsos, falhas de reprodução e alterações fisiológicas.",
        "O relato espontâneo de sonhos mitológicos longos durante o intervalo entre duas listas de substantivos."
      ],
      correctIndex: 2,
      explanation: "No Experimento de Associação de Palavras (OC, Vol. 2), Jung registrou com cronômetro e galvanômetro que palavras vinculadas a feridas afetivas disparavam perturbações mensuráveis — prolongamento do tempo de reação, gagueira, repetição do estímulo, falha ao recordar a resposta dada e variação da condutância da pele. Esses achados forneceram base empírica pioneira para a 'Psicologia dos Complexos'."
    },
    {
      id: "jung-teoria-arquetipos-e04",
      difficulty: "facil",
      question: "Em 'Os Arquétipos e o Inconsciente Coletivo' (OC, Vol. 9/1), qual figura arquetípica encarna a ambivalência entre acolhimento nutritivo, proteção vital e o polo devorador que sufoca a autonomia?",
      options: [
        "O arquétipo da Persona adaptativa, voltado estritamente à mediação de títulos e normas institucionais.",
        "O arquétipo do Trickster, associado exclusivamente à subversão irônica de convenções e hierarquias rígidas.",
        "O arquétipo do Velho Sábio, vinculado prioritariamente ao conselho reflexivo e ao discernimento intelectual.",
        "O arquétipo da Grande Mãe, abarcando tanto nutrição generosa quanto aprisionamento regressivo."
      ],
      correctIndex: 3,
      explanation: "Jung (OC, Vol. 9/1) e Erich Neumann ('A Grande Mãe', 1955) demonstraram que todo arquétipo é bipolar: a Grande Mãe abarca tanto o polo positivo (amparo, fertilidade, cuidado) quanto o polo terrível ou devorador (superproteção sufocante, simbiose que impede a diferenciação do Ego). Na clínica, o complexo materno pessoal bebe dessa matriz universal."
    },
    {
      id: "jung-teoria-arquetipos-e05",
      difficulty: "facil",
      question: "Na Psicologia Analítica (Jung, OC Vol. 9/1), qual função simbólica é desempenhada pelo arquétipo do 'Trickster' (o Trapaceiro ou Pícaro) em mitos, contos e processos psíquicos?",
      options: [
        "Subverter ordens rígidas e certezas infladas, trazendo humor, paradoxo e renovação inesperada.",
        "Garantir a obediência literal e inquestionável às tradições coletivas preservando a rigidez da Persona.",
        "Eliminar todas as ambiguidades afetivas do inconsciente pessoal por meio de disciplina lógica sistemática.",
        "Representar a etapa final de serenidade contemplativa na qual nenhum conflito psíquico volta a emergir."
      ],
      correctIndex: 0,
      explanation: "No ensaio 'A Psicologia da Figura do Trickster' (OC, Vol. 9/1), Jung mostrou que essa figura ambivalente — presente em Hermes, Loki, Saci ou Pedro Malasartes — perturba estruturas petrificadas e expõe a hipocrisia da Persona. Embora possa causar tropeços embaraçosos, o Trickster atua como catalisador de transformação criativa."
    },
    {
      id: "jung-teoria-arquetipos-e06",
      difficulty: "facil",
      question: "Na compreensão junguiana dos arquétipos (OC, Vol. 9/1), o que simboliza o arquétipo da 'Criança Divina' quando constelado na vida adulta em períodos de crise?",
      options: [
        "Um regresso exclusivamente infantilizado e estéril que comprova incapacidade de assumir compromissos reais.",
        "O potencial nascente de renovação, vulnerabilidade fértil e futuro criativo em gestação.",
        "A memória literal e fotográfica dos acontecimentos escolares vividos antes dos sete anos de idade.",
        "A adoção defensiva de uma máscara social imatura destinada a evitar responsabilidades profissionais adultas."
      ],
      correctIndex: 1,
      explanation: "Em 'A Psicologia do Arquétipo da Criança' (OC, Vol. 9/1), Jung e Karl Kerényi ressaltaram que o motivo da Criança não aponta apenas para o passado infantil (leitura redutiva), mas possui sentido prospectivo: simboliza a totalidade potencial, a invencibilidade paradoxal do frágil e o nascimento de uma nova atitude de vida."
    },
    {
      id: "jung-teoria-arquetipos-e07",
      difficulty: "facil",
      question: "Um professor universitário, mesmo em almoços familiares aos domingos, mantém tom magistral, vocabulário solene e postura distante, sentindo-se vazio quando ninguém pede sua opinião técnica. À luz de Jung (OC, Vol. 7/2), esse quadro ilustra:",
      options: [
        "Diferenciação saudável entre o papel laboral flexível e a intimidade espontânea do Ego no convívio doméstico.",
        "Irrupção aguda do inconsciente coletivo desorganizando completamente o teste de realidade do sujeito.",
        "Identificação excessiva com a Persona profissional, sufocando a presença pessoal autêntica.",
        "Atuação madura do arquétipo do Velho Sábio favorecendo vínculos afetivos igualitários na família."
      ],
      correctIndex: 2,
      explanation: "Jung (OC, Vol. 7/2) observou que a Persona é útil como interface social, mas torna-se prisão quando o Ego se funde ao título ou ofício ('o professor não sai da cátedra nem à mesa de casa'). Essa rigidez empobrece a afetividade e frequentemente gera sensação secreta de vazio por trás da máscara."
    },
    {
      id: "jung-teoria-arquetipos-e08",
      difficulty: "medio",
      question: "Ao formular a dinâmica da energia psíquica em 'Sobre a Energética da Alma' (OC, Vol. 8/1), Jung aplicou à psique dois princípios inspirados na termodinâmica. O que afirma o 'princípio de equivalência'?",
      options: [
        "Toda energia psíquica investida em um valor consciente se dissipa definitivamente assim que o interesse cessa.",
        "As energias do inconsciente pessoal e do inconsciente coletivo jamais podem se converter umas nas outras.",
        "A quantidade de libido cresce indefinidamente sempre que o sujeito reprime afetos incômodos na Sombra.",
        "A energia retirada de um valor consciente ressurge com intensidade equivalente em outro conteúdo."
      ],
      correctIndex: 3,
      explanation: "Inspirado na conservação de energia, Jung (OC, Vol. 8/1) formulou o princípio de equivalência: a libido retirada de um projeto, vínculo ou ideal não se aniquila, mas migra para o inconsciente, reemergindo em complexos, sonhos, sintomas somáticos ou novos interesses com carga energética equivalente."
    },
    {
      id: "jung-teoria-arquetipos-e09",
      difficulty: "medio",
      question: "Além do princípio de equivalência, qual é o sentido clínico do 'princípio de entropia' descrito por Jung na energética psíquica (OC, Vol. 8/1)?",
      options: [
        "Tensões extremas entre opostos tendem a nivelar-se rumo a atitudes mais estáveis ao longo da vida.",
        "A psique adulta perde toda capacidade de autorregulação simbólica após o encerramento da primeira metade da vida.",
        "Quanto maior a repressão de complexos pessoais, menor é a pressão emocional exercida sobre a consciência diurna.",
        "A energia psíquica flui sempre do polo mais fraco ao mais forte, acentuando indefinidamente a unilateralidade."
      ],
      correctIndex: 0,
      explanation: "Em Jung (OC, Vol. 8/1), o princípio de entropia descreve a tendência da energia a fluir de zonas de maior potencial para zonas de menor potencial, equilibrando tensões extremas. Enquanto a juventude vive grandes oscilações e contrastes intensos, a integração progressiva de opostos produz atitudes mais serenas, estáveis e menos suscetíveis a abalos abruptos."
    },
    {
      id: "jung-teoria-arquetipos-e10",
      difficulty: "medio",
      question: "Retomando um termo do teólogo Rudolf Otto, Carl Gustav Jung frequentemente qualificou as experiências arquetípicas como 'numinosas'. O que caracteriza o numinoso na Psicologia Analítica?",
      options: [
        "Um raciocínio silogístico frio e isento de ressonância emocional usado para classificar imagens culturais.",
        "Um impacto afetivo arrebatador que une fascínio reverente e temor diante de algo maior que o Ego.",
        "Uma crença doutrinária adquirida exclusivamente por instrução religiosa formal durante a escolarização.",
        "Um estado passageiro de sonolência leve sem relevância simbólica que antecede o adormecimento fisiológico."
      ],
      correctIndex: 1,
      explanation: "Jung (OC, Vol. 11) adotou o conceito de 'numinoso' de Rudolf Otto (mysterium tremendum et fascinosum) para descrever o efeito emocional profundo que acompanha a constelação de um arquétipo. Esse impacto independe da vontade do Ego e explica tanto vivências de profunda transformação quanto riscos de fascínio ou inflação."
    },
    {
      id: "jung-teoria-arquetipos-e11",
      difficulty: "medio",
      question: "Ao contrastar as visões de Freud e Jung sobre os complexos (OC, Vol. 8/2), qual afirmação expressa com rigor a especificidade da teoria junguiana?",
      options: [
        "Para Jung, apenas o complexo de Édipo possui relevância clínica real, sendo todos os demais derivados dele.",
        "Para Jung, complexos existem exclusivamente em quadros psicóticos graves e inexistem em sujeitos saudáveis.",
        "Para Jung, complexos são unidades normais da psique e só adoecem quando dissociados ou rígidos.",
        "Para Jung, os complexos podem ser extirpados definitivamente por sugestão verbal nas primeiras sessões clínicas."
      ],
      correctIndex: 2,
      explanation: "Em 'Considerações Gerais sobre a Teoria dos Complexos' (OC, Vol. 8/2), Jung ampliou a noção muito além do complexo de Édipo: complexos (materno, paterno, de poder, de inferioridade) são blocos constitutivos naturais da psique humana. Eles só se tornam patológicos quando permanecem inconscientes e incompatíveis com a consciência, sequestrando o Ego."
    },
    {
      id: "jung-teoria-arquetipos-e12",
      difficulty: "medio",
      question: "Uma jovem recém-promovida sente súbito bloqueio na voz e encolhimento toda vez que precisa discordar de chefias femininas, lembrando-se da mãe hipercrítica. Segundo Jung (OC, Vol. 8/2), observa-se:",
      options: [
        "Ausência de conflito inconsciente, tratando-se apenas de déficit recente de treino retórico corporativo.",
        "Expressão puramente biológica do arquétipo do Herói sem qualquer interferência da história familiar.",
        "Dissolução definitiva da Persona profissional causada por excesso de espontaneidade afetiva no trabalho.",
        "Constelação de um complexo materno negativo amplificado pelo núcleo arquetípico da Grande Mãe."
      ],
      correctIndex: 3,
      explanation: "Conforme Jung (OC, Vol. 8/2 e 9/1) e Jacobi (1959), experiências precoces com uma mãe hipercrítica organizam um complexo materno negativo em torno do polo devorador do arquétipo da Grande Mãe. No presente, chefias femininas atuam como gatilho que constela o complexo, rebaixando a autonomia adulta do Ego."
    },
    {
      id: "jung-teoria-arquetipos-e13",
      difficulty: "medio",
      question: "Qual relação Jung estabeleceu entre 'instinto' e 'arquétipo' em 'A Natureza da Psique' (OC, Vol. 8/2), utilizando a famosa metáfora do espectro luminoso?",
      options: [
        "Instinto (infravermelho/biológico) e arquétipo (ultravioleta/imaginal) são polos de um contínuo.",
        "Instinto e arquétipo constituem realidades desconectadas, pertencendo o primeiro ao corpo e o segundo à fala.",
        "O instinto é um fenômeno cultural aprendido na escola, enquanto o arquétipo é um reflexo muscular isolado.",
        "Apenas o polo instintivo mobiliza carga afetiva real; o polo arquetípico opera de modo puramente abstrato."
      ],
      correctIndex: 0,
      explanation: "Na metáfora do espectro de luz (OC, Vol. 8/2), Jung propôs que instinto e arquétipo são polos complementares do mesmo processo vital: no extremo infravermelho está a compulsão fisiológica do instinto e, no extremo ultravioleta, a imagem simbólica e o sentido arquetípico. Assim, o arquétipo pode ser compreendido como a 'autopercepção do instinto'."
    },
    {
      id: "jung-teoria-arquetipos-e14",
      difficulty: "medio",
      question: "Na Psicologia Analítica, qual conceito herdado de Pierre Janet foi amplamente utilizado por Jung (OC, Vol. 3 e 8/2) para descrever o rebaixamento da tensão consciente que favorece a invasão de complexos?",
      options: [
        "Princípio de realidade secundária, responsável pela censura lógica de pensamentos intrusivos cotidianos.",
        "Abaissement du niveau mental, redução do limiar egoico comum em fadiga, estresse, sonhos ou crises.",
        "Participação reflexiva superior, estado de hipervigilância intelectual que bloqueia imagens simbólicas.",
        "Sublimação energética linear, redirecionamento voluntário da libido para atividades estéticas coletivas."
      ],
      correctIndex: 1,
      explanation: "Jung retomou de seu mestre Pierre Janet a expressão 'abaissement du niveau mental' (rebaixamento do nível mental) para explicar como fadiga, choque afetivo ou relaxamento diminuem a tensão integradora do Ego (OC, Vol. 3 e 8/2). Nessas brechas, complexos autônomos e imagens arquetípicas atravessam o limiar da consciência — tanto em lapsos cotidianos quanto em crises psicóticas ou momentos criativos."
    },
    {
      id: "jung-teoria-arquetipos-e15",
      difficulty: "dificil",
      question: "Um erro recorrente na divulgação científica é acusar Jung de defender 'lamarckismo' (herança genética de memórias culturais prontas). Como o próprio Jung (OC, Vol. 9/1 e 8/2) refutou essa interpretação?",
      options: [
        "Afirmando que os arquétipos são transmitidos exclusivamente pela leitura de livros mitológicos na infância.",
        "Reconhecendo que se herdam fotografias mentais exatas de antepassados restritas a grupos linguísticos.",
        "Esclarecendo que não se herdam imagens prontas, mas predisposições formais preenchidas pela experiência.",
        "Abandonando o conceito de inconsciente coletivo em suas obras maduras em favor do condicionamento ambiental."
      ],
      correctIndex: 2,
      explanation: "Jung rebateu reiteradamente a acusação de herança de 'ideias inatas' (OC, Vol. 9/1, § 155): o arquétipo em si é estritamente formal, comparável ao sistema axial de um cristal em solução mãe ou à capacidade inata de tecer uma teia. Apenas a predisposição estrutural a organizar experiências típicas humanas é inata; as imagens concretas nascem sempre do encontro com a cultura e a biografia."
    },
    {
      id: "jung-teoria-arquetipos-e16",
      difficulty: "dificil",
      question: "Na investigação clínica conduzida por Jung no Hospital Burghölzli ('Psicogênese das Doenças Mentais', OC Vol. 3), qual achado em pacientes com esquizofrenia foi decisivo para a hipótese do inconsciente coletivo?",
      options: [
        "A constatação de que alucinações e delírios consistiam apenas em ruídos cerebrais aleatórios sem sentido.",
        "A descoberta de que todos os pacientes internados haviam estudado previamente filologia e mitologia clássica.",
        "A verificação de que o teste de associação de palavras curava integralmente a esquizofrenia em semanas.",
        "Motivos mitológicos antigos — como o caso do 'falo solar' — em delírios sem acesso prévio a tais textos."
      ],
      correctIndex: 3,
      explanation: "Ao escutar seriamente a fala considerada 'incompreensível' de pacientes psicóticos no Burghölzli (OC, Vol. 3 e 5), Jung percebeu que delírios possuíam sentido psicológico e reproduziam paralelos precisos com mitologias antigas (como o papiro mitraico no episódio do 'falo solar'). No Brasil, Nise da Silveira confirmou independentemente a emergência espontânea desses motivos arquetípicos nas pinturas do Engenho de Dentro."
    },
    {
      id: "jung-teoria-arquetipos-e17",
      difficulty: "dificil",
      question: "Em 'O Eu e o Inconsciente' (OC, Vol. 7/2), Jung analisou o fenômeno da 'restauração regressiva da Persona' após o contato com conteúdos do inconsciente coletivo. O que caracteriza esse desvio defensivo?",
      options: [
        "O Ego assusta-se com o inconsciente e tenta encolher-se de volta ao papel social antigo, perdendo vitalidade.",
        "O sujeito abandona qualquer papel social e dissolve o Ego de forma permanente na contemplação de arquétipos.",
        "A Persona integra organicamente os conteúdos da Sombra, ampliando a plasticidade ética do Ego nas relações.",
        "Os complexos pessoais desaparecem completamente, dispensando a continuidade de qualquer trabalho analítico."
      ],
      correctIndex: 0,
      explanation: "Em OC, Vol. 7/2, Jung descreveu dois impasses frente à dissolução da Persona diante do inconsciente coletivo: a identificação com a psique coletiva (inflação) ou a 'restauração regressiva da Persona', em que o sujeito, amedrontado, tenta reconstruir artificialmente a antiga fachada menor, vivendo uma versão empobrecida e temerosa de si mesmo."
    },
    {
      id: "jung-teoria-arquetipos-e18",
      difficulty: "dificil",
      question: "Como Jung (OC, Vol. 9/1 e 5) diferencia o papel desenvolvimental do 'arquétipo do Herói' na primeira metade da vida de seu eventual endurecimento defensivo mais tarde?",
      options: [
        "O arquétipo do Herói é sempre patológico desde a infância e deve ser dissolvido antes da adolescência.",
        "Primeiro emancipa o Ego da inércia inconsciente; rigidificado depois, gera unilateralidade e negação de limites.",
        "Na juventude o Herói impede a formação da Persona; na maturidade garante que o Ego nunca enfrente crises.",
        "O arquétipo do Herói pertence apenas ao inconsciente pessoal, desaparecendo no início da vida profissional."
      ],
      correctIndex: 1,
      explanation: "Em 'Símbolos da Transformação' (OC, Vol. 5) e em Erich Neumann ('História da Origem da Consciência', 1949), o mito heroico representa a conquista vital da autonomia egoica frente à absorção materna/inconsciente. Contudo, manter a postura heroica belicosa indefinidamente bloqueia a receptividade ao Self e gera esgotamento defensivo."
    },
    {
      id: "jung-teoria-arquetipos-e19",
      difficulty: "dificil",
      question: "Na teoria estrutural de Jung ('A Natureza da Psique', OC Vol. 8/2), por que o complexo do Ego é considerado ele próprio um complexo, ainda que de estatuto singular?",
      options: [
        "Porque o Ego é uma ilusão patológica gerada por traumas infantis que precisa ser extinta na individuação.",
        "Porque o Ego pertence integralmente ao inconsciente coletivo e não mantém ligação com memórias biográficas.",
        "Porque organiza representações conscientes e corporais em torno de um centro, mas sem soberania absoluta.",
        "Porque o Ego resulta exclusivamente de condicionamentos linguísticos impostos pela Persona na idade adulta."
      ],
      correctIndex: 2,
      explanation: "Jung (OC, Vol. 8/2 e 9/2) definiu o Ego como o 'complexo do Eu': um conjunto coerente de dados somáticos e psíquicos que serve de centro ao campo da consciência. Reconhecê-lo como um complexo entre outros — ainda que indispensável — relativiza sua pretensão de ser dono absoluto da casa psíquica, como também enfatizou Jolande Jacobi."
    },
    {
      id: "jung-teoria-arquetipos-e20",
      difficulty: "dificil",
      question: "Ao articular o conceito de libido (OC, Vol. 8/1) com a clínica de sintomas neuróticos, como Jung interpreta o 'represamento da libido' diante de uma tarefa vital evitada?",
      options: [
        "Como prova de esgotamento biológico definitivo que elimina a possibilidade de retomada criativa da energia.",
        "Como evidência de que a psique carece de mecanismos autorreguladores diante de impasses adaptativos atuais.",
        "Como confirmação de que a energia sexual infantil reprimida é a única fonte causal de todo sofrimento adulto.",
        "Como interrupção da progressão que faz a libido refluir ao inconsciente, reativando complexos e sintomas."
      ],
      correctIndex: 3,
      explanation: "Para Jung (OC, Vol. 4 e 8/1), quando o indivíduo recua covardemente ou se vê bloqueado ante uma exigência presente da vida, a libido represada reflui (regressão) e inflama fantasias infantis ou complexos adormecidos. Por isso, além de investigar o passado, o clínico indaga qual tarefa atual está bloqueando o fluxo progressivo da energia."
    }
  ]);

  // =========================================================================
  // 2. TIPOS PSICOLÓGICOS & FUNÇÕES PSÍQUICAS (+32 perguntas: 11F / 11M / 10D)
  // =========================================================================
  add("jung-teoria-tipos", [
    {
      id: "jung-teoria-tipos-e01",
      difficulty: "facil",
      question: "Em 'Tipos Psicológicos' (1921, OC Vol. 6), como Carl Gustav Jung caracteriza o estilo habitual de adaptação de um sujeito com atitude extrovertida predominante?",
      options: [
        "Sua libido orienta-se prioritariamente pelos objetos, demandas externas e relações do ambiente.",
        "Sua energia psíquica recua constantemente dos estímulos externos para preservar impressões subjetivas isoladas.",
        "Sua consciência opera exclusivamente por julgamentos lógicos frios, excluindo avaliações de valor afetivo.",
        "Sua adaptação dispensa qualquer compensação inconsciente, mantendo equilíbrio idêntico em todos os contextos."
      ],
      correctIndex: 0,
      explanation: "Segundo Jung (OC, Vol. 6), na extroversão a libido flui em direção ao objeto externo, que adquire peso determinante nas decisões, interesses e ações do sujeito. Em contrapartida, como compensação, o inconsciente do extrovertido assume tonalidade introvertida."
    },
    {
      id: "jung-teoria-tipos-e02",
      difficulty: "facil",
      question: "Na tipologia clássica de Jung (OC, Vol. 6), qual característica define o modo de funcionamento da atitude introvertida predominante?",
      options: [
        "Dependência constante de validação coletiva imediata para sustentar convicções pessoais cotidianas.",
        "Orientação prioritária pelo fator subjetivo, elaborando internamente os estímulos recebidos.",
        "Incapacidade estrutural de desenvolver empatia ou manter vínculos profissionais colaborativos estáveis.",
        "Predomínio obrigatório da função Intuição sobre a Sensação em todas as situações do cotidiano."
      ],
      correctIndex: 1,
      explanation: "Para Jung (OC, Vol. 6), o introvertido interpõe o ponto de vista subjetivo entre a percepção do objeto e a ação, valorizando autonomia interna, profundidade reflexiva e coerência própria. Introversão pode combinar-se com qualquer uma das quatro funções — inclusive a Sensação."
    },
    {
      id: "jung-teoria-tipos-e03",
      difficulty: "facil",
      question: "Na formulação de Jung ('Tipos Psicológicos', 1921), qual pergunta sintetiza o papel da função Sensação na orientação da consciência?",
      options: [
        "'O que isso significa conceitualmente em termos de coerência dedutiva e lógica formal abstrata?'",
        "'Quanto isso vale afetivamente para mim e para a preservação da harmonia das relações humanas?'",
        "'O que existe concretamente aqui e agora, apreensível diretamente pelos sentidos?'",
        "'De onde isso veio ocultamente e quais possibilidades futuras ainda invisíveis esse fato sugere?'"
      ],
      correctIndex: 2,
      explanation: "Jung (OC, Vol. 6) resumiu didaticamente as quatro funções: a Sensação constata que algo existe; o Pensamento diz o que é; o Sentimento avalia se é valioso ou aceitável; e a Intuição indica de onde vem e para onde pode ir. Assim, a Sensação ancora a consciência na realidade concreta presente."
    },
    {
      id: "jung-teoria-tipos-e04",
      difficulty: "facil",
      question: "De acordo com Jung (OC, Vol. 6), qual é a característica central da função Intuição como função irracional (perceptiva)?",
      options: [
        "Ordenar argumentos por cadeias dedutivas passo a passo sem recorrer a impressões globais súbitas.",
        "Avaliar o mérito ético de comportamentos sociais segundo critérios consistentes de valor afetivo.",
        "Registrar minuciosamente cores, texturas, medidas e dados concretos no instante presente imediato.",
        "Apreender possibilidades, atmosferas e conexões globais subliminarmente, além dos sentidos."
      ],
      correctIndex: 3,
      explanation: "Em 'Tipos Psicológicos' (OC, Vol. 6), Jung definiu a Intuição como percepção inconsciente de potencialidades e sentidos ocultos de uma situação. Por captar diretamente sem passar por julgamento deliberado, é classificada junto à Sensação como função irracional (perceptiva)."
    },
    {
      id: "jung-teoria-tipos-e05",
      difficulty: "facil",
      question: "No modelo das quatro funções de Jung (1921), por que Pensamento e Sentimento são posicionados em extremos opostos de um mesmo eixo?",
      options: [
        "Porque são funções racionais cujos critérios (lógica impessoal vs. valor) se excluem no mesmo ato.",
        "Porque o Pensamento pertence exclusivamente a homens extrovertidos e o Sentimento a mulheres introvertidas.",
        "Porque o Pensamento é uma função consciente madura e o Sentimento é sempre uma reação emocional infantil.",
        "Porque apenas um dos dois pode existir em uma mesma pessoa ao longo de toda a vida biológica adulta."
      ],
      correctIndex: 0,
      explanation: "Para Jung (OC, Vol. 6), Pensamento e Sentimento competem no eixo racional (avaliativo): julgar com rigor impessoal de verdadeiro/falso (Pensamento) exige suspender momentaneamente o juízo de apreço/desvalor afetivo (Sentimento), e vice-versa. Ambos coexistem na psique, mas com graus distintos de diferenciação."
    },
    {
      id: "jung-teoria-tipos-e06",
      difficulty: "facil",
      question: "Na arquitetura das funções descrita por Jung (1921) e Marie-Louise von Franz (1971), qual papel exerce a 'função auxiliar' junto à função dominante?",
      options: [
        "Substituir integralmente a função dominante sempre que o indivíduo enfrenta pressões profissionais intensas.",
        "Apoiar a dominante a partir do outro eixo (perceptivo ou julgador), equilibrando a consciência.",
        "Operar sempre de modo arcaico e inconsciente, sendo idêntica à função inferior em sua vulnerabilidade.",
        "Impedir o desenvolvimento de qualquer atitude oposta no inconsciente para preservar pureza tipológica."
      ],
      correctIndex: 1,
      explanation: "Jung (OC, Vol. 6) observou que raramente uma função age isolada: a função auxiliar — pertencente necessariamente ao par diferente do da dominante (uma perceptiva auxiliando uma racional, ou vice-versa) — serve à função principal e amplia a eficácia adaptativa da consciência."
    },
    {
      id: "jung-teoria-tipos-e07",
      difficulty: "facil",
      question: "Se a função dominante de uma pessoa é a Intuição, qual será necessariamente sua função inferior (menos diferenciada e mais próxima do inconsciente) na tipologia de Jung?",
      options: [
        "O Pensamento lógico voltado a princípios abstratos.",
        "O Sentimento avaliativo voltado ao valor relacional.",
        "A Sensação concreta voltada aos dados presentes.",
        "A própria Intuição operando em atitude contrária."
      ],
      correctIndex: 2,
      explanation: "Na estrutura em cruz das quatro funções (Jung, OC Vol. 6; von Franz, 1971), a função inferior é sempre a oposta no mesmo eixo da função dominante. Assim, quem diferencia fortemente a Intuição relega a Sensação ao inconsciente, podendo negligenciar detalhes práticos, prazos concretos ou sinais do próprio corpo."
    },
    {
      id: "jung-teoria-tipos-e08",
      difficulty: "facil",
      question: "Marina toma decisões analisando meticulosamente o impacto relacional, o clima ético do grupo e o valor humano envolvido, mantendo grande clareza e serenidade. Na tipologia de Jung (1921), Marina expressa:",
      options: [
        "Irrupção arcaica de afetos não elaborados típicos da função inferior sob forte pressão.",
        "Predomínio da Sensação Extrovertida voltada a estímulos e prazeres sensoriais imediatos.",
        "Domínio rígido do Pensamento Introvertido focado em deduções e axiomas teóricos impessoais.",
        "Atuação diferenciada da função Sentimento como critério racional e preciso de valor."
      ],
      correctIndex: 3,
      explanation: "Jung (OC, Vol. 6) insistiu que o Sentimento diferenciado é calmo, discriminativo e racional — nada tem a ver com descontrole emocional. Ele avalia com precisão o valor ético, estético e relacional das situações, exercendo juízo tão estruturado quanto o Pensamento."
    },
    {
      id: "jung-teoria-tipos-e09",
      difficulty: "facil",
      question: "Durante uma reunião de planejamento, Diego ignora detalhes do orçamento atual, mas enxerga rapidamente três novos nichos de mercado e entusiasma-se com cenários futuros. Qual função predomina em Diego?",
      options: [
        "Intuição, orientada à captação de potencialidades futuras e conexões ainda não concretizadas.",
        "Sensação, voltada ao inventário minucioso de números concretos e fatos verificáveis no presente.",
        "Pensamento Introvertido, voltado à dedução rigorosa de premissas lógicas e axiomas fechados.",
        "Sentimento Introvertido, voltado à preservação silenciosa de valores éticos íntimos inegociáveis."
      ],
      correctIndex: 0,
      explanation: "O perfil de Diego exemplifica claramente a Intuição (sobretudo em atitude extrovertida; Jung, OC Vol. 6): seu olhar atravessa os fatos imediatos para farejar oportunidades emergentes e transformações futuras, muitas vezes perdendo interesse quando o projeto exige manutenção rotineira."
    },
    {
      id: "jung-teoria-tipos-e10",
      difficulty: "facil",
      question: "Qual advertência fundamental Carl Gustav Jung deixou no prefácio e na conclusão de 'Tipos Psicológicos' (1921) quanto ao uso prático de sua tipologia?",
      options: [
        "Que cada ser humano encaixa-se rigidamente num único tipo puro imutável do nascimento até a morte.",
        "Que a tipologia é bússola crítica para diferenças e pontos cegos, nunca rótulo estático fixo.",
        "Que somente indivíduos com Pensamento Extrovertido dominante reúnem condições para exercer a clínica.",
        "Que os tipos psicológicos substituem o exame de sonhos, complexos e história biográfica na análise."
      ],
      correctIndex: 1,
      explanation: "Jung (OC, Vol. 6) foi enfático ao declarar que 'não existe um introvertido puro nem um extrovertido puro — tal pessoa estaria no hospício'. Sua tipologia foi criada como instrumento crítico de autoconhecimento e empatia diante de visões de mundo divergentes, jamais como etiqueta reducionista."
    },
    {
      id: "jung-teoria-tipos-e11",
      difficulty: "facil",
      question: "Se uma pessoa possui Sentimento dominante e Intuição auxiliar, quais posições ocupam respectivamente a Sensação e o Pensamento em sua hierarquia funcional (Jung, 1921)?",
      options: [
        "Pensamento como função terciária acessível e Sensação como função inferior inconsciente.",
        "Ambas operam em igualdade plena como funções dominantes compartilhadas no campo consciente.",
        "Sensação como função terciária intermediária e Pensamento como função inferior.",
        "Ambas permanecem completamente inexistentes na estrutura psicológica da personalidade adulta."
      ],
      correctIndex: 2,
      explanation: "Na dinâmica das quatro funções (Jung, OC Vol. 6; von Franz, 1971), a função inferior é sempre a oposta à dominante (logo, oposta ao Sentimento está o Pensamento), e a função terciária é a oposta à auxiliar (logo, oposta à Intuição está a Sensação)."
    },
    {
      id: "jung-teoria-tipos-e12",
      difficulty: "medio",
      question: "Na descrição dos oito tipos clássicos feita por Jung (OC, Vol. 6), qual característica distingue o tipo 'Sentimento Extrovertido' (Fe)?",
      options: [
        "Foco exclusivo em sistemas conceituais abstratos desconectados do clima afetivo interpessoal do grupo.",
        "Recolhimento silencioso e reserva intensa que raramente expressa de modo aberto seus valores íntimos.",
        "Busca incessante por novidades futuras com desinteresse pelas convenções sociais e vínculos presentes.",
        "Sintonia viva com valores compartilhados, buscando coesão afetiva e harmonia relacional."
      ],
      correctIndex: 3,
      explanation: "Para Jung (OC, Vol. 6), o tipo Sentimento Extrovertido orienta seus julgamentos de valor pelo ambiente e pelas relações externas, cultivando hospitalidade, coesão grupal e empatia ativa. Seu risco de unilateralidade ocorre quando se adapta tanto às expectativas alheias que perde contato com seu próprio Pensamento (função inferior)."
    },
    {
      id: "jung-teoria-tipos-e13",
      difficulty: "medio",
      question: "Como Jung ('Tipos Psicológicos', OC Vol. 6) descreve o tipo 'Sentimento Introvertido' (Fi), resumido no provérbio 'águas paradas são profundas'?",
      options: [
        "Sustenta valores íntimos intensos e autênticos, porém expressos com reserva e discrição.",
        "Busca reconhecimento social constante por meio de demonstrações teatrais de simpatia e entusiasmo.",
        "Carece de convicções afetivas firmes, alterando rapidamente seus valores conforme o consenso grupal.",
        "Avalia pessoas exclusivamente por critérios quantitativos objetivos e eficiência produtiva imediata."
      ],
      correctIndex: 0,
      explanation: "Jung (OC, Vol. 6) observou que o tipo Sentimento Introvertido pode parecer externamente sereno, reservado ou até distante, mas abriga uma escala interna de valores profundamente intensa e fiel. Quando unilateral, pode sofrer com dificuldade de expressar seu afeto e com irrupções rígidas do Pensamento Extrovertido inferior."
    },
    {
      id: "jung-teoria-tipos-e14",
      difficulty: "medio",
      question: "Na taxonomia de Jung (OC, Vol. 6), qual traço caracteriza o tipo 'Sensação Extrovertida' (Se) em sua expressão diferenciada e em seu eventual excesso unilateral?",
      options: [
        "Rejeição do mundo material presente em favor de visões simbólicas distantes da realidade concreta.",
        "Presença vívida no concreto e senso estético; em excesso, busca superficial de estímulos.",
        "Elaboração solitária de teorias filosóficas abstratas desvinculadas de dados empíricos observáveis.",
        "Tendência constante a subordinar fatos concretos a juízos morais coletivos rigidamente predeterminados."
      ],
      correctIndex: 1,
      explanation: "Segundo Jung (OC, Vol. 6), o tipo Sensação Extrovertida é o mais realista e afinado com a concretude do presente — atento a sabores, formas, ação prática e detalhes objetivos. Quando levado ao extremo unilateral, a Intuição inferior reprimida irrompe frequentemente como suspeitas sombrias, superstições ou pressentimentos persecutórios."
    },
    {
      id: "jung-teoria-tipos-e15",
      difficulty: "medio",
      question: "Qual descrição corresponde fielmente ao tipo 'Intuição Introvertida' (Ni) retratado por Carl Gustav Jung em 'Tipos Psicológicos' (OC, Vol. 6)?",
      options: [
        "Foca-se na organização pragmática de processos empresariais e na execução fiel de protocolos objetivos.",
        "Explora simultaneamente dezenas de projetos externos concretos, trocando de atividade a cada novidade.",
        "Volta-se às imagens internas e bastidores simbólicos do inconsciente, às vezes distanciando-se do prático.",
        "Registra meticulosamente detalhes sensoriais cotidianos para manter estabilidade material e conforto físico."
      ],
      correctIndex: 2,
      explanation: "Em OC, Vol. 6, Jung associou a Intuição Introvertida a visionários, artistas simbólicos e pensadores voltados aos bastidores inconscientes da experiência. Seu desafio clínico típico é a desconexão da Sensação Extrovertida inferior (corpo, rotina prática, limites materiais), exigindo ancoragem concreta no mundo."
    },
    {
      id: "jung-teoria-tipos-e16",
      difficulty: "medio",
      question: "Em 'Lectures on Jung's Typology' (1971), Marie-Louise von Franz descreve o comportamento típico da função inferior de um indivíduo sob estresse. Qual combinação de características ela identifica?",
      options: [
        "Agilidade técnica elevada, leveza adaptativa, rapidez de resposta e submissão plena à vontade egoica.",
        "Indiferença afetiva neutra, precisão estatística rigorosa e ausência completa de vínculo com a Sombra.",
        "Capacidade de ser rapidamente convertida em função dominante mediante duas semanas de treino racional.",
        "Lentidão, hipersensibilidade, caráter arcaico autônomo e carga afetiva difícil de controlar."
      ],
      correctIndex: 3,
      explanation: "Marie-Louise von Franz (1971) mostrou que a função inferior é 'pesada', demorada, suscetível a feridas e profundamente misturada à Sombra e aos complexos. Exatamente por escapar ao controle polido do Ego, ela humilha a vaidade consciente e funciona como ponte genuína para o inconsciente."
    },
    {
      id: "jung-teoria-tipos-e17",
      difficulty: "medio",
      question: "Na clínica junguiana, o que se entende por 'falsificação tipológica' (ou distorção do tipo natural) durante a infância e adolescência (Jung, OC Vol. 6)?",
      options: [
        "Pressões ambientais que forçam a criança a operar contra sua disposição natural, gerando exaustão.",
        "Mudança espontânea e saudável de interesses escolares e esportivos ao longo do ensino médio.",
        "Diferenciação progressiva da função auxiliar para apoiar a atuação criativa da função dominante.",
        "Aprendizado de habilidades comunicativas básicas por um introvertido para apresentar seminários."
      ],
      correctIndex: 0,
      explanation: "Jung (OC, Vol. 6) alertou que, embora a tipologia tenha base constitucional precoce, pais ou ambientes rígidos podem coagir uma criança introvertida ou intuitiva a funcionar como extrovertida ou sensorial para ser aceita. Essa falsificação produz fadiga crônica, artificialidade e crises identitárias que costumam emergir na vida adulta."
    },
    {
      id: "jung-teoria-tipos-e18",
      difficulty: "medio",
      question: "Um empresário de Intuição Extrovertida dominante inaugura projetos inovadores com brilhantismo, mas esquece contas básicas, ignora dores físicas e entra em pânico hipocondríaco ante exames. Isso ilustra:",
      options: [
        "Diferenciação equilibrada entre a função dominante perceptiva e a função auxiliar racional na rotina.",
        "Erupção arcaica e suscetível da Sensação Introvertida como função inferior negligenciada.",
        "Atuação madura da função Sentimento avaliando eticamente o impacto do trabalho sobre a própria saúde.",
        "Ausência total de mecanismos de compensação inconsciente em sujeitos de atitude extrovertida."
      ],
      correctIndex: 1,
      explanation: "Conforme Jung (OC, Vol. 6) e von Franz (1971), quando a Intuição Extrovertida domina unilateralmente o campo consciente, a Sensação (especialmente em tonalidade introvertida/corporal) permanece no inconsciente. Ela costuma cobrar seu espaço por meio de negligência prática, sintomas psicossomáticos ou hipocondria súbita."
    },
    {
      id: "jung-teoria-tipos-e19",
      difficulty: "medio",
      question: "Qual é o papel da 'função terciária' no equilíbrio psíquico descrito pela tipologia pós-junguiana (von Franz, 1971; Sharp, 1987)?",
      options: [
        "É a função mais diferenciada e consciente de todo o sistema, operando acima da função dominante.",
        "Permanece hermeticamente separada da consciência, sendo ainda menos acessível do que a função inferior.",
        "Atua em zona semiconsciente intermediária, servindo muitas vezes de ponte gradual até a inferior.",
        "Desaparece completamente quando o sujeito conclui sua formação profissional na primeira metade da vida."
      ],
      correctIndex: 2,
      explanation: "Na hierarquia funcional (von Franz, 1971; Daryl Sharp, 'Tipos de Personalidade', 1987), a função terciária (oposta à auxiliar) é parcialmente acessível à consciência e costuma manifestar-se de modo lúdico ou intermitente. Trabalhá-la primeiro ajuda a ampliar a flexibilidade do Ego antes do confronto mais exigente com a função inferior."
    },
    {
      id: "jung-teoria-tipos-e20",
      difficulty: "medio",
      question: "Como Jung explica a incompreensão mútua frequente entre um cônjuge de Pensamento dominante e outro de Sentimento dominante (OC, Vol. 6)?",
      options: [
        "Como prova objetiva de que um dos parceiros carece de maturidade cognitiva básica para relacionar-se.",
        "Como resultado exclusivo de divergências socioeconômicas sem relação com a orientação da consciência.",
        "Como evidência de que casais só prosperam quando ambos compartilham exatamente a mesma função principal.",
        "Como choque de 'equações pessoais', em que cada um projeta a própria função inferior no estilo do outro."
      ],
      correctIndex: 3,
      explanation: "Jung (OC, Vol. 6) mostrou que frequentemente nos atraímos por quem encarna nossa função inferior — mas depois nos irritamos com ela: o tipo Pensamento vê o Sentimento do parceiro como 'exagero emotivo', e o tipo Sentimento vê o Pensamento do parceiro como 'frieza desumana'. Compreender a tipologia reduz projeções e amplia o respeito à alteridade."
    },
    {
      id: "jung-teoria-tipos-e21",
      difficulty: "medio",
      question: "Na tipologia de Jung (1921), qual contraste diferencia o uso do 'Pensamento Introvertido' (Ti) de uma atitude simplesmente antissocial?",
      options: [
        "Busca profundidade conceitual e coerência teórica subjetiva, sem implicar hostilidade às pessoas.",
        "Rejeita qualquer rigor lógico ou sistemático para concentrar-se apenas em impressões sensoriais vagas.",
        "Exige aprovação unânime do grupo externo antes de formular ou revisar qualquer hipótese intelectual.",
        "Na obra de Jung não existe distinção clínica clara entre atitude pensante introvertida e isolamento."
      ],
      correctIndex: 0,
      explanation: "Jung (OC, Vol. 6) citou Immanuel Kant e Darwin como contrastes clássicos: enquanto o Pensamento Extrovertido organiza fatos objetivos externos, o Pensamento Introvertido desce às bases conceituais subjetivas para criar teorias originais. Seu eventual distanciamento vem da concentração na ideia, não de aversão maligna às pessoas."
    },
    {
      id: "jung-teoria-tipos-e22",
      difficulty: "medio",
      question: "Qual fenômeno é denominado 'enantiodromia tipológica' quando uma função dominante é levada ao extremo de unilateralidade durante anos (Jung, OC Vol. 6)?",
      options: [
        "A consolidação harmônica e gradual das quatro funções em equilíbrio perfeito sem atravessar crises.",
        "A inversão brusca no polo oposto reprimido, como o hiper-racional que cai em paixões cegas.",
        "A perda definitiva da memória operacional causada pelo uso prolongado e exclusivo da função auxiliar.",
        "O fortalecimento voluntário da atitude extrovertida para atender a metas profissionais competitivas."
      ],
      correctIndex: 1,
      explanation: "Pelo princípio da enantiodromia aplicado à tipologia (Jung, OC Vol. 6), toda função hipertrofiada em detrimento absoluto de sua oposta acumula carga energética na função inferior. Em momentos de crise ou exaustão, o oposto reprimido irrompe bruscamente, invertendo o comportamento anterior de modo desconcertante."
    },
    {
      id: "jung-teoria-tipos-e23",
      difficulty: "dificil",
      question: "Nos capítulos históricos de 'Tipos Psicológicos' (1921, OC Vol. 6), Jung investigou a tensão entre atitudes em grandes debates filosóficos. Qual par conceitual de Friedrich Nietzsche Jung analisou tipologicamente?",
      options: [
        "O contraste entre o 'Eterno Retorno' e a 'Vontade de Potência' como equivalentes de Sensação e Pensamento.",
        "O contraste entre 'Moral de Senhores' e 'Moral de Escravos' como sinônimos diretos de Ego e Persona.",
        "O contraste entre 'Apolíneo' (ordem e forma introspectiva) e 'Dionisíaco' (êxtase e entrega sensorial).",
        "O contraste entre 'Niilismo passivo' e 'Super-homem' como tradução literal de função auxiliar e terciária."
      ],
      correctIndex: 2,
      explanation: "No Capítulo III de 'Tipos Psicológicos' (OC, Vol. 6), Jung examinou 'O Nascimento da Tragédia' de Nietzsche, lendo o Apolíneo e o Dionisíaco não apenas como categorias estéticas, mas como expressões psicológicas das tensões entre atitudes introvertida/extrovertida e entre percepção e forma — apontando que Nietzsche reduziu o conflito à esfera estética, sem elaborar plenamente sua dimensão psicológica."
    },
    {
      id: "jung-teoria-tipos-e24",
      difficulty: "dificil",
      question: "Ainda na arqueologia histórica de 'Tipos Psicológicos' (1921, OC Vol. 6), qual pensador Jung analisou extensamente para fundamentar o 'impulso lúdico' (Spieltrieb) como mediador entre opostos — precursor da Função Transcendente?",
      options: [
        "René Descartes, em sua divisão ontológica radical entre substância pensante e substância extensa.",
        "John Locke, em sua crítica empirista sistemática às ideias inatas da consciência humana.",
        "Auguste Comte, em sua formulação positivista da lei dos três estados históricos do conhecimento.",
        "Friedrich Schiller, em suas 'Cartas sobre a Educação Estética do Homem'."
      ],
      correctIndex: 3,
      explanation: "No Capítulo II de 'Tipos Psicológicos' (OC, Vol. 6), Jung dedicou longa análise a Friedrich Schiller, cuja oposição entre 'impulso sensível' e 'impulso formal' antecipa a tensão tipológica. Jung viu no 'impulso lúdico' (beleza/símbolo) de Schiller a intuição genial de uma terceira via mediadora — base histórica para o conceito junguiano de símbolo vivo e função transcendente."
    },
    {
      id: "jung-teoria-tipos-e25",
      difficulty: "dificil",
      question: "Em 'Tipos Psicológicos' (1921), Jung dialogou com a distinção de William James entre mentes 'tenras' (tender-minded) e 'duras' (tough-minded). Como Jung avaliou essa proposta?",
      options: [
        "Viu nela um paralelo precursor de introversão vs. extroversão, porém restrito ao eixo do Pensamento.",
        "Rejeitou-a integralmente por julgar que o pragmatismo não guarda relação com diferenças de temperamento.",
        "Adotou-a sem modificações como substituto definitivo das quatro funções psicológicas clássicas.",
        "Classificou o perfil 'tenro' como Sensação Extrovertida exata e o perfil 'duro' como Intuição Introvertida."
      ],
      correctIndex: 0,
      explanation: "No Capítulo VIII de 'Tipos Psicológicos' (OC, Vol. 6), Jung elogiou a argúcia de William James ao perceber que sistemas filosóficos refletem o temperamento do pensador ('tenro' voltado a princípios abstratos vs. 'duro' voltado aos fatos empíricos). Contudo, Jung observou que James descreveu sobretudo a polaridade dentro do eixo do Pensamento, faltando integrar Sentimento, Sensação e Intuição."
    },
    {
      id: "jung-teoria-tipos-e26",
      difficulty: "dificil",
      question: "Por que a literatura clínica junguiana (von Franz, 1971; John Beebe, 2004) afirma que a função inferior nunca pode ser elevada ao mesmo grau de perfeição técnica da função superior, devendo ser 'assimilada' de outro modo?",
      options: [
        "Porque tentar aperfeiçoar a função inferior destrói automaticamente o domínio da função principal.",
        "Porque sua vulnerabilidade relativiza o Ego e mantém aberta a ponte simbólica com o inconsciente.",
        "Porque a função inferior só se ativa durante o sono profundo e jamais participa da vigília adulta.",
        "Porque a neurobiologia impede qualquer aprendizado de novas competências após os vinte e cinco anos."
      ],
      correctIndex: 1,
      explanation: "Marie-Louise von Franz (1971) ressaltou que a quarta função jamais se torna tão ágil e polida quanto a dominante — e ainda bem! Sua 'imperfeição' é o lugar por onde a graça, a humildade e o inconsciente entram na consciência, impedindo o fechamento narcísico do Ego. Integrá-la significa ouvi-la e dar-lhe dignidade, não transformá-la numa segunda máquina de eficiência."
    },
    {
      id: "jung-teoria-tipos-e27",
      difficulty: "dificil",
      question: "No modelo de oito funções em consciência e sombra desenvolvido pelo analista pós-junguiano John Beebe (2004, 2016) a partir de Jung, qual contribuição conceitual inovadora foi acrescentada à tipologia clássica?",
      options: [
        "A redução das quatro funções originais de Jung para apenas duas escalas estatísticas fatoriais.",
        "A defesa de que o teste MBTI substitui integralmente a psicoterapia analítica no trato de complexos.",
        "A associação das oito funções-atitude a papéis arquetípicos (Herói, Anima/Animus, Trickster).",
        "A exclusão do eixo Introversão–Extroversão por considerá-lo irrelevante à dinâmica dos complexos."
      ],
      correctIndex: 2,
      explanation: "John Beebe ('Energies and Patterns in Psychological Type', 2016) ampliou a tipologia de Jung conectando as quatro funções ego-sintônicas e as quatro funções da Sombra (em atitude oposta) a complexos arquetípicos específicos — por exemplo, a função dominante carregada pelo Herói, a inferior pela Anima/Animus e a sétima pelo Trickster. Essa leitura enriqueceu enormemente o uso clínico dinâmico da tipologia."
    },
    {
      id: "jung-teoria-tipos-e28",
      difficulty: "dificil",
      question: "Como Jung (OC, Vol. 6) caracteriza o lado sombrio (compensação inconsciente) de um tipo 'Pensamento Extrovertido' (Te) extremamente unilateral?",
      options: [
        "Um fluxo constante de intuições artísticas refinadas que suavizam automaticamente sua rigidez executiva.",
        "Uma capacidade empática espontânea que o protege de conflitos morais ou ressentimentos pessoais ocultos.",
        "A dissolução completa de regras externas em favor de improvisação sensorial leve e bem-humorada.",
        "Sentimento Introvertido reprimido irrompendo como fanatismo velado, melindres e apego dogmático."
      ],
      correctIndex: 3,
      explanation: "Jung (OC, Vol. 6) descreveu com finura clínica que, quanto mais o tipo Pensamento Extrovertido absolutiza sua 'fórmula objetiva' para corrigir o mundo, mais seu Sentimento Introvertido inferior fica ressentido e primitivo no inconsciente. Isso se revela em rigidez tirânica, intolerância à dúvida e reações pessoais explosivas disfarçadas de 'defesa impessoal da verdade'."
    },
    {
      id: "jung-teoria-tipos-e29",
      difficulty: "dificil",
      question: "Na análise clínica de Marie-Louise von Franz (1971), qual é a armadilha típica de um sujeito de 'Sentimento Extrovertido' (Fe) extremamente unilateral ao entrar em contato com sua função inferior (Pensamento Introvertido)?",
      options: [
        "Irrupções de pensamentos negativos obsessivos, cinismo súbito ou críticas lógicas implacáveis.",
        "Capacidade imediata de elaborar tratados filosóficos sistemáticos com absoluta serenidade afetiva.",
        "Desinteresse completo pelas reações emocionais do grupo, convertendo-se logo em líder frio e calculista.",
        "Fusão serena com o ambiente físico concreto sem qualquer tensão entre valor relacional e coerência."
      ],
      correctIndex: 0,
      explanation: "Segundo Jung (OC, Vol. 6) e von Franz (1971), quando o Sentimento Extrovertido suprime o Pensamento Introvertido para manter harmonia a qualquer custo, o pensamento reprimido retorna de forma sombria e intrusiva — como dúvidas cínicas implacáveis ('ninguém realmente gosta de mim', 'nada disso tem sentido lógico') que assustam o Ego."
    },
    {
      id: "jung-teoria-tipos-e30",
      difficulty: "dificil",
      question: "Em 'Tipos Psicológicos' (1921, OC Vol. 6), como Jung utilizou a controvérsia medieval entre 'nominalismo' e 'realismo' (Abelardo, Roscelino, Guilherme de Champeaux) na fundamentação de sua teoria?",
      options: [
        "Para demonstrar que a filosofia escolástica já havia criado testes psicométricos estáveis de personalidade.",
        "Para mostrar a polaridade introvertida (realismo) vs. extrovertida (nominalismo), mediada por Abelardo.",
        "Para provar que apenas a postura realista introvertida possui legitimidade científica na clínica atual.",
        "Para justificar o abandono do estudo dos símbolos em favor da lógica formal estritamente nominalista."
      ],
      correctIndex: 1,
      explanation: "No Capítulo I de 'Tipos Psicológicos' (OC, Vol. 6), Jung leu o realismo (os universais/ideias são reais em si) como expressão introvertida e o nominalismo (só existem objetos particulares concretos) como expressão extrovertida. Ele destacou o 'conceitualismo' de Pedro Abelardo como tentativa precoce de mediar os dois polos pelo plano psicológico."
    },
    {
      id: "jung-teoria-tipos-e31",
      difficulty: "dificil",
      question: "No setting analítico, por que o conhecimento da própria equação tipológica pelo psicoterapeuta junguiano é considerado exigência ética e técnica (Jung, OC Vol. 6 e 16/1)?",
      options: [
        "Para encaminhar obrigatoriamente qualquer paciente cuja função dominante seja oposta à do analista.",
        "Para aplicar inventários tipológicos padronizados como primeiro passo diagnóstico obrigatório na triagem.",
        "Para não patologizar o estilo cognitivo-afetivo do paciente quando ele opera por outra função.",
        "Para treinar o paciente a adotar exatamente a mesma função superior do analista ao final da análise."
      ],
      correctIndex: 2,
      explanation: "Jung (OC, Vol. 6 e 16/1) enfatizou que a 'equação pessoal' do analista molda sua escuta: um analista intuitivo pode impacientar-se com relatos detalhistas de um paciente sensorial, rotulando-o indevidamente de 'obsessivo' ou 'defensivo', assim como um analista extrovertido pode patologizar a reserva introvertida. Conhecer o próprio tipo protege a alteridade do analisando."
    },
    {
      id: "jung-teoria-tipos-e32",
      difficulty: "dificil",
      question: "Considere a regra da 'atitude das funções' na discussão clássica e pós-junguiana (Jung, OC Vol. 6; von Franz, 1971; Sharp, 1987). Quando a função dominante opera em atitude extrovertida, como tende a operar a função inferior no inconsciente?",
      options: [
        "Opera exatamente na mesma atitude extrovertida da função dominante, sem compensação de polaridade.",
        "Carece completamente de atitude energética, funcionando de modo neutro e desconectado da libido.",
        "Alterna aleatoriamente entre introversão e extroversão a cada interação sem relação com o Ego.",
        "Tende à atitude oposta (introvertida), somando compensação funcional e atitudinal no inconsciente."
      ],
      correctIndex: 3,
      explanation: "Embora Jung tenha deixado nuances abertas quanto à função auxiliar, ele e Marie-Louise von Franz (1971) apontaram que a função inferior tende fortemente à atitude compensatória oposta à dominante (por exemplo, a Sensação Introvertida compensando a Intuição Extrovertida). Essa dupla oposição explica por que a função inferior parece tão 'estrangeira' ao Ego habitual."
    }
  ]);

  // =========================================================================
  // 3. SELF, ANIMA/ANIMUS & INDIVIDUAÇÃO (+32 perguntas: 11F / 11M / 10D)
  // =========================================================================
  add("jung-teoria-individuacao", [
    {
      id: "jung-teoria-individuacao-e01",
      difficulty: "facil",
      question: "Na Psicologia Analítica de Carl Gustav Jung (OC, Vol. 7/2), o termo 'individuação' deriva do latim 'individuus' (indivisível). Qual horizonte psíquico essa etimologia expressa?",
      options: [
        "Tornar-se um ser psicologicamente inteiro e único, integrando opostos sem diluir-se na massa.",
        "Alcançar autonomia financeira plena na juventude como condição suficiente ao equilíbrio emocional.",
        "Eliminar todas as emoções ambivalentes para que apenas a lógica consciente comande as decisões.",
        "Romper definitivamente vínculos familiares e comunitários para viver em isolamento contemplativo."
      ],
      correctIndex: 0,
      explanation: "Jung (OC, Vol. 7/2) escolheu o termo 'individuação' para designar o processo de tornar-se um indivíduo indivisível — isto é, inteiro na própria singularidade (wholeness). Essa inteireza não implica isolamento nem ausência de conflitos, mas capacidade ética de integrar conteúdos conscientes e inconscientes em relação com a comunidade."
    },
    {
      id: "jung-teoria-individuacao-e02",
      difficulty: "facil",
      question: "Na cartografia do processo de individuação (Jung, OC Vol. 9/2 e 12), por que Jung afirmou que a individuação não segue uma linha reta ascendente, mas sim um movimento em 'espiral' ou 'circunambulação'?",
      options: [
        "Porque o paciente esquece automaticamente todos os insights obtidos nas sessões clínicas anteriores.",
        "Porque revisitamos temas recorrentes ao longo da vida em níveis mais amplos de consciência.",
        "Porque o Self impede que o Ego faça qualquer avanço concreto antes da última década da velhice.",
        "Porque a análise junguiana restringe-se a repetir indefinidamente o mesmo sonho inicial em sessão."
      ],
      correctIndex: 1,
      explanation: "Em 'Psicologia e Alquimia' (OC, Vol. 12), Jung utilizou a imagem da circunambulação em torno do centro (Self): não existe um ponto de chegada definitivo em linha reta. Os mesmos complexos retornam em diferentes fases vitais, mas a cada volta da espiral o Ego os encontra com maior lucidez e menos compulsividade."
    },
    {
      id: "jung-teoria-individuacao-e03",
      difficulty: "facil",
      question: "Na Psicologia Analítica, o que designa o conceito de 'sizígia' (syzygy) empregado por Carl Gustav Jung em 'Aion' (OC, Vol. 9/2)?",
      options: [
        "A separação definitiva entre o inconsciente pessoal e os conteúdos biográficos esquecidos na infância.",
        "A substituição completa da Persona profissional pelas exigências instintivas da primeira infância.",
        "O par arquetípico complementar Anima–Animus ligado à polaridade relacional e conjunção psíquica.",
        "O fenômeno de esgotamento físico decorrente do uso excessivo da função dominante na rotina laboral."
      ],
      correctIndex: 2,
      explanation: "Em 'Aion' (OC, Vol. 9/2), Jung empregou 'sizígia' (par divino ou conjunção) para nomear a dupla arquetípica Anima–Animus. Essa polaridade expressa a dinâmica relacional entre Eros e Logos, tanto no plano intrapsíquico quanto nas atrações e projeções afetivas interpessoais."
    },
    {
      id: "jung-teoria-individuacao-e04",
      difficulty: "facil",
      question: "Na perspectiva de Jung (OC, Vol. 6 e 7/2), o que caracteriza a 'participation mystique' (termo tomado do antropólogo Lucien Lévy-Bruhl) quando observada em relações humanas cotidianas?",
      options: [
        "Um diálogo ético maduro no qual duas pessoas reconhecem e respeitam plenamente suas fronteiras reais.",
        "Um ritual religioso formal praticado exclusivamente em comunidades antigas sem paralelo moderno.",
        "Uma habilidade cognitiva avançada de deduzir logicamente as intenções racionais de outra pessoa.",
        "Uma identificação inconsciente em que o sujeito não diferencia o que é seu do que é do outro."
      ],
      correctIndex: 3,
      explanation: "Jung (OC, Vol. 6) adotou 'participation mystique' de Lévy-Bruhl para descrever estados de fusão inconsciente — presentes em vínculos simbióticos, paixões cegas ou contágio de massas — nos quais o Ego perde diferenciação frente ao objeto. Um dos frutos centrais da individuação é justamente dissolver essa fusão inconsciente para construir relações diferenciadas."
    },
    {
      id: "jung-teoria-individuacao-e05",
      difficulty: "facil",
      question: "Na clínica junguiana, por que se afirma que o confronto com a Persona e com a Sombra costuma preceder um diálogo mais profundo com a Anima/Animus e com o Self?",
      options: [
        "Porque descolar-se da máscara e assumir a Sombra prepara o Ego para camadas arquetípicas fundas.",
        "Porque a Anima e o Animus só surgem biologicamente após cinco anos consecutivos de análise semanal.",
        "Porque a Persona e a Sombra pertencem exclusivamente à infância, desaparecendo antes da vida adulta.",
        "Porque Jung estabeleceu um protocolo rígido proibindo abordar o Self nas primeiras cinquenta sessões."
      ],
      correctIndex: 0,
      explanation: "Na obra de Jung (OC, Vol. 7/2 e 9/2), embora a psique não siga etapas burocráticas fixas, a diferenciação da Persona e o reconhecimento ético da Sombra pessoal fortalecem o Ego e reduzem projeções imediatas — preparando terreno seguro para o encontro com figuras arquetípicas mais numinosas como Anima/Animus e Self."
    },
    {
      id: "jung-teoria-individuacao-e06",
      difficulty: "facil",
      question: "Em 'A Função Transcendente' (OC, Vol. 8/2), qual condição psicológica é indispensável para que surja um símbolo reconciliador diante de um dilema interno intenso?",
      options: [
        "Suprimir rapidamente o impulso inconsciente para garantir a vitória imediata da vontade racional.",
        "Sustentar conscientemente a tensão entre os polos opostos sem fugir em escolhas prematuras.",
        "Solicitar que o analista decida objetivamente qual alternativa trará maior vantagem material ao Ego.",
        "Adotar indiferença afetiva total diante do conflito até que ambos os desejos percam interesse vivo."
      ],
      correctIndex: 1,
      explanation: "Para Jung (OC, Vol. 8/2), a função transcendente só opera quando o Ego tolera o 'impasse' mantendo vivos tanto a tese consciente quanto a antítese inconsciente. É sob essa pressão ética sustentada que a psique gera uma 'terceira coisa' — um símbolo vivo que eleva a consciência a um novo patamar."
    },
    {
      id: "jung-teoria-individuacao-e07",
      difficulty: "facil",
      question: "Na psicologia analítica (Jung, OC Vol. 9/2), como se diferencia clinicamente a meta de 'totalidade' (wholeness) do ideal ilusório de 'perfeição'?",
      options: [
        "A perfeição acolhe falhas e ambivalências humanas; a totalidade exige eliminar impulsos sombrios.",
        "Totalidade e perfeição são termos equivalentes na obra madura de Jung sobre a realização do Self.",
        "A perfeição reprime a Sombra por pureza; a totalidade integra luz e sombra com rigor ético.",
        "A totalidade restringe-se à Persona laboral, enquanto a perfeição pertence ao inconsciente coletivo."
      ],
      correctIndex: 2,
      explanation: "Em 'Aion' (OC, Vol. 9/2) e 'Psicologia e Alquimia' (OC, Vol. 12), Jung insistiu que o Self simboliza completude (totalidade), não perfeição. Perseguir perfeição moral unilateral apenas fortalece a Sombra reprimida, ao passo que a totalidade assume conscientemente os limites humanos com humildade e rigor ético."
    },
    {
      id: "jung-teoria-individuacao-e08",
      difficulty: "facil",
      question: "Em 'Aion' (OC, Vol. 9/2) e em 'Psicologia e Religião' (OC, Vol. 11), por que Jung descreveu o Self empiricamente como 'imago Dei' (imagem de Deus na psique)?",
      options: [
        "Para provar teologicamente a existência metafísica de uma divindade específica acima de outras fés.",
        "Para substituir a psicoterapia analítica por doutrinação confessional obrigatória no consultório.",
        "Para demonstrar que o Ego consciente possui onipotência divina capaz de controlar eventos externos.",
        "Porque os símbolos do Self (mandalas, centro) coincidem empiricamente com imagens da divindade."
      ],
      correctIndex: 3,
      explanation: "Jung (OC, Vol. 9/2 e 11) sempre reiterou atuar como psicólogo empírico, não como metafísico ou teólogo: ele observou que a psique produz espontaneamente símbolos de totalidade e ordem suprema (Self) idênticos aos das tradições sagradas (imago Dei), sem jamais confundir o fenômeno psíquico com afirmações sobre a essência última de Deus."
    },
    {
      id: "jung-teoria-individuacao-e09",
      difficulty: "facil",
      question: "Clara oscila entre permanecer numa profissão estável que a sufoca ou largar tudo sem plano. Em análise, sustenta a angústia do impasse e começa a criar um projeto híbrido inédito. Esse movimento ilustra:",
      options: [
        "A função transcendente gerando uma terceira via criativa a partir da tensão entre opostos.",
        "Uma manifestação típica de inflação negativa do Ego levando à paralisia existencial permanente.",
        "Um recuo defensivo para a participation mystique visando evitar responsabilidades da vida adulta.",
        "A eliminação definitiva da Persona profissional em favor de uma fuga inconsciente da realidade."
      ],
      correctIndex: 0,
      explanation: "O caso de Clara exemplifica a função transcendente (Jung, OC Vol. 8/2): em vez de ceder à rigidez da segurança estéril ou ao impulso destrutivo de jogar tudo para o alto, sustentar a tensão entre os opostos permitiu emergir uma solução simbólica e prática inédita que integra ambos os valores."
    },
    {
      id: "jung-teoria-individuacao-e10",
      difficulty: "facil",
      question: "No modelo do 'eixo Ego–Self' desenvolvido por Erich Neumann e Edward Edinger (1972) a partir de Jung, qual é o papel específico do Ego nesse eixo?",
      options: [
        "Anular-se completamente para que os arquétipos coletivos governem diretamente o comportamento diurno.",
        "Atuar como parceiro consciente e ético capaz de discernir e encarnar os impulsos do Self.",
        "Erguer barreiras impenetráveis contra sonhos e afetos para manter o Self isolado no inconsciente.",
        "Substituir o Self como centro absoluto da psique assim que o sujeito alcança a maturidade adulta."
      ],
      correctIndex: 1,
      explanation: "Segundo Neumann (1949) e Edinger ('Ego and Archetype', 1972), o Self precisa de um Ego estruturado para tornar-se consciente no mundo real. Sem Ego firme há submersão ou inflação; sem abertura ao Self há alienação e esterilidade. A saúde reside na comunicação viva e respeitosa ao longo do eixo Ego–Self."
    },
    {
      id: "jung-teoria-individuacao-e11",
      difficulty: "facil",
      question: "Na clínica junguiana, qual postura caracteriza o arquétipo do 'Curador Ferido' (inspirado no centauro Quíron; Jung, OC Vol. 16/1; Guggenbühl-Craig, 1971) na relação terapêutica?",
      options: [
        "O analista exibe continuamente suas próprias crises pessoais na sessão invertendo os papéis clínicos.",
        "O analista projeta toda a vulnerabilidade no paciente identificando-se apenas com o polo da cura.",
        "Reconhecer a própria vulnerabilidade sustenta empatia e ativa o curador interno do paciente.",
        "O processo de individuação dispensa formação clínica formal bastando ter sofrido traumas graves."
      ],
      correctIndex: 2,
      explanation: "Jung (OC, Vol. 16/1) e Adolf Guggenbühl-Craig ('Poder nos Relacionamentos de Ajuda', 1971) mostraram que apenas o 'médico ferido' cura de verdade: quando o analista nega suas próprias feridas (cisão do arquétipo), cai em inflação de poder e infantiliza o paciente; reconhecer a própria humanidade sustenta o encontro dialético."
    },
    {
      id: "jung-teoria-individuacao-e12",
      difficulty: "medio",
      question: "Em 'O Eu e o Inconsciente' (OC, Vol. 7/2), Jung alertou para o surgimento da 'personalidade-mana' (mana-personality) após progressos iniciais na integração da Anima ou do Animus. O que caracteriza esse fenômeno?",
      options: [
        "A conquista humilde da individuação plena sem risco de novas ilusões ou inflações egoicas futuras.",
        "Um estado de alienação depressiva no qual o sujeito sente-se completamente destituído de valor.",
        "A transferência saudável de conteúdos criativos do inconsciente para obras artísticas cotidianas.",
        "Nova inflação em que o Ego apropria-se do prestígio mágico do arquétipo, sentindo-se mestre infalível."
      ],
      correctIndex: 3,
      explanation: "Jung (OC, Vol. 7/2) observou com agudeza clínica que, ao retirar o poder excessivo da Anima/Animus, o Ego corre o risco de absorver seu 'mana' (prestígio mágico) e identificar-se com arquétipos como o Velho Sábio ou a Grande Mãe. Superar a personalidade-mana exige novo gesto de humildade, deslocando o centro do Ego para o Self."
    },
    {
      id: "jung-teoria-individuacao-e13",
      difficulty: "medio",
      question: "Na descrição histórica clássica de Jung (OC, Vol. 16/2) e Marie-Louise von Franz (1964), o desenvolvimento simbólico da Anima foi ilustrado em quatro níveis arquetípicos crescentes. Qual sequência representa esses quatro estágios?",
      options: [
        "Eva (instintivo), Helena (romântico/estético), Maria (devocional) e Sofia (sabedoria relacional).",
        "Sensação, Pensamento, Sentimento e Intuição, evoluindo em ordem fixa durante a primeira metade.",
        "Nigredo, Albedo, Citrinitas e Rubedo, correspondendo exclusivamente às quatro estações anuais.",
        "Persona, Sombra, Complexo Materno e Ego heroico, consolidados integralmente antes da juventude."
      ],
      correctIndex: 0,
      explanation: "Em 'A Psicologia da Transferência' (OC, Vol. 16/2) e em 'O Homem e seus Símbolos' (von Franz, 1964), os quatro graus simbólicos da Anima (Eva, Helena, Maria, Sofia) ilustram o amadurecimento de Eros: do nível puramente biológico-instintivo até a sabedoria relacional e criativa (Sofia) — lidos hoje pelos pós-junguianos como metáforas simbólicas, não estereótipos de mulheres reais."
    },
    {
      id: "jung-teoria-individuacao-e14",
      difficulty: "medio",
      question: "Paralelamente aos graus da Anima, Marie-Louise von Franz ('O Homem e seus Símbolos', 1964) sistematizou quatro níveis simbólicos de desenvolvimento do Animus. Qual sequência os expressa corretamente?",
      options: [
        "Impulso lúdico inicial, pensamento concreto, empatia gregária e conformismo social coletivo.",
        "Força física, iniciativa planejada, verbo/logos articulado e guia de sentido espiritual (Hermes).",
        "Apego infantil primário, rebeldia adolescente, adaptação corporativa e recolhimento apático.",
        "Projeção sombria, possessão afetiva intensa, alienação egoica e dissolução da identidade pessoal."
      ],
      correctIndex: 1,
      explanation: "Marie-Louise von Franz (1964) descreveu o amadurecimento simbólico do Animus em quatro patamares: 1) personificação do vigor físico; 2) iniciativa e capacidade de ação; 3) domínio da palavra, ensino e discernimento (Logos); 4) guia de sentido espiritual e ponte com o Self — sempre compreendidos contemporaneamente como potenciais simbólicos acessíveis a qualquer gênero."
    },
    {
      id: "jung-teoria-individuacao-e15",
      difficulty: "medio",
      question: "No estudo de Edward Edinger ('Ego and Archetype', 1972) sobre o eixo Ego–Self, como é interpretado o ciclo recorrente 'inflação → alienação → arrependimento/reconciliação'?",
      options: [
        "Como fracasso definitivo do processo analítico que comprova incapacidade estrutural de individuação.",
        "Como transtorno bipolar puramente endógeno desconectado de símbolos ou sentido existencial vivo.",
        "Como ritmo evolutivo natural pelo qual o Ego testa limites, cai e amadurece seu vínculo ao Self.",
        "Como etapa restrita aos primeiros seis meses de vida, inexistente na psicologia clínica adulta."
      ],
      correctIndex: 2,
      explanation: "Edward Edinger (1972) demonstrou brilhantemente que a alternância entre pequena inflação (ousadia egoica necessária ao crescimento) e subsequente alienação (frustração/queda que revela os limites do Ego) é o próprio motor dialético que expande a consciência e consolida o eixo Ego–Self ao longo da vida."
    },
    {
      id: "jung-teoria-individuacao-e16",
      difficulty: "medio",
      question: "Durante discussões afetivas, Gustavo — habitualmente articulado e calmo — fecha-se em silêncio amuado, rancoroso e cheio de insinuações vitimistas que ele mesmo estranha depois. Na leitura clássica junguiana (OC, Vol. 9/2), isso sugere:",
      options: [
        "Expressão serena da função dominante racional estabelecendo fronteiras éticas saudáveis no casal.",
        "Conquista madura do nível simbólico de Sofia no relacionamento consciente com o inconsciente.",
        "Ausência de mobilização arquetípica, indicando apenas concordância consciente com a parceira.",
        "Possessão pela Anima indiferenciada, manifesta em humores sombrios, melindres e ressentimento."
      ],
      correctIndex: 3,
      explanation: "Jung (OC, Vol. 9/2) caracterizou a possessão inconsciente pela Anima por humores irracionais, melindres, dramatizações sentimentais e vitimização que invadem o Ego de surpresa. Integrar a Anima significa escutar a necessidade afetiva legítima por trás do humor e expressá-la com clareza adulta."
    },
    {
      id: "jung-teoria-individuacao-e17",
      difficulty: "medio",
      question: "Em contrapartida, como Jung (OC, Vol. 9/2) descreveu a manifestação clínica clássica de uma 'possessão pelo Animus' indiferenciado — relida hoje de forma não essencialista como rigidez de Logos inconsciente?",
      options: [
        "Opiniões categóricas, dogmáticas e críticas implacáveis que bloqueiam o diálogo afetivo.",
        "Abertura criativa ao diálogo, escuta receptiva e flexibilidade diante de pontos de vista diversos.",
        "Sensibilidade estética refinada acompanhada de serenidade contemplativa e empatia relacional.",
        "Incapacidade total de formular qualquer argumento verbal durante debates profissionais ou acadêmicos."
      ],
      correctIndex: 0,
      explanation: "Na formulação clássica de Jung (OC, Vol. 9/2) — hoje compreendida por autoras como Verena Kast e Polly Young-Eisendrath como um padrão defensivo de Logos não diferenciado presente em qualquer pessoa —, o Animus inconsciente produz dogmatismo, críticas internas implacáveis ('sempre/nunca', 'você não presta') e disputas rígidas por ter razão."
    },
    {
      id: "jung-teoria-individuacao-e18",
      difficulty: "medio",
      question: "Por que Carl Gustav Jung caracterizou a individuação como um 'opus contra naturam' (obra contra a natureza) em seus estudos sobre desenvolvimento e alquimia (OC, Vol. 12 e 16/2)?",
      options: [
        "Porque o processo de individuação exige desprezar o corpo físico e reprimir necessidades biológicas.",
        "Porque diferenciar-se da inércia instintiva e da massa exige esforço ético contrário ao menor esforço.",
        "Porque a individuação viola as leis da autorregulação psíquica e produz necessariamente neurose.",
        "Porque o Self opera em oposição irreconciliável à natureza orgânica e aos ciclos vitais humanos."
      ],
      correctIndex: 1,
      explanation: "Embora exista um impulso natural rumo ao desenvolvimento, Jung (OC, Vol. 12 e 16/2) adotou a fórmula alquímica 'opus contra naturam' para ressaltar que a verdadeira individuação não acontece no piloto automático: resistir ao conformismo da massa, encarar a própria Sombra e sustentar a tensão dos opostos exigem coragem e trabalho consciente contínuo."
    },
    {
      id: "jung-teoria-individuacao-e19",
      difficulty: "medio",
      question: "Na conferência 'Da Formação da Personalidade' (1934, OC Vol. 17), como Jung relaciona o conceito de 'vocação' (Bestimmung / voz interior) ao caminho da individuação?",
      options: [
        "Define vocação apenas como escolha de uma carreira lucrativa aprovada pelos pais na adolescência.",
        "Afirma que a voz interior substitui toda reflexão crítica, devendo ser seguida cegamente sem ética.",
        "Descreve-a como chamado à própria lei interior que diferencia o sujeito da convenção coletiva.",
        "Sustenta que apenas gênios históricos possuem vocação, cabendo aos demais apenas adaptar-se."
      ],
      correctIndex: 2,
      explanation: "Em 'O Desenvolvimento da Personalidade' (OC, Vol. 17), Jung definiu a personalidade autêntica como fidelidade à própria lei interior ('vocação'). Responder a esse chamado requer coragem diante da incompreensão coletiva e responsabilidade ética rigorosa, pois o daimon interior tanto pode inspirar criação quanto desencaminhar se o Ego perder discernimento."
    },
    {
      id: "jung-teoria-individuacao-e20",
      difficulty: "medio",
      question: "Como a Psicologia Analítica explica a relação entre o processo individual de individuação e o bem-estar coletivo (Jung, OC Vol. 7/2 e 10)?",
      options: [
        "A individuação enfraquece a democracia porque torna os cidadãos indiferentes às dores coletivas.",
        "A transformação social depende apenas de decretos externos, sendo irrelevante a consciência pessoal.",
        "A individuação exige que todos os membros de uma cultura adotem exatamente a mesma conduta pública.",
        "Indivíduos conscientes da própria Sombra resistem ao fanatismo de massa e fortalecem a ética social."
      ],
      correctIndex: 3,
      explanation: "Em 'Presente e Futuro' (OC, Vol. 10) e 'O Eu e o Inconsciente' (OC, Vol. 7/2), Jung advertiu que grandes tragédias coletivas alimentam-se de indivíduos massificados e inconscientes de sua Sombra. Assim, individuar-se não é fuga elitista do mundo, mas o antídoto psicológico mais profundo contra o contágio totalitário e a desumanização."
    },
    {
      id: "jung-teoria-individuacao-e21",
      difficulty: "medio",
      question: "No trabalho analítico com o eixo Ego–Self, o que diferencia uma experiência genuína do Self de uma fantasia egoica de superioridade espiritual (spiritual bypassing)?",
      options: [
        "O encontro real com o Self gera humildade, proporção humana e ética concreta, não arrogância.",
        "O encontro autêntico com o Self elimina imediatamente toda vulnerabilidade, raiva ou ambivalência.",
        "A fantasia egoica produz humildade excessiva, enquanto o Self exige destacar-se como líder infalível.",
        "Não há critério clínico confiável para distinguir ambos os fenômenos no decorrer da psicoterapia."
      ],
      correctIndex: 0,
      explanation: "Tanto Jung (OC, Vol. 7/2) quanto autores pós-junguianos (Edinger, 1972; Stein, 1998) oferecem um critério ético claro: quando o Ego é inflado por espiritualidade defensiva, torna-se rígido, superior e desconectado dos vínculos concretos; o verdadeiro toque do Self relativiza o Ego, abrindo sobriedade, humanidade e responsabilidade."
    },
    {
      id: "jung-teoria-individuacao-e22",
      difficulty: "medio",
      question: "Por que as analistas pós-junguianas Verena Kast ('Anima e Animus') e Polly Young-Eisendrath propõem falar de 'Anima e Animus em cada ser humano'?",
      options: [
        "Para negar que os vínculos afetivos possuam qualquer dimensão simbólica ou projeção inconsciente.",
        "Para superar essencialismos de gênero, vendo Eros e Logos como potenciais em qualquer pessoa.",
        "Para substituir toda a teoria dos arquétipos de Jung pela teoria comportamental das contingências.",
        "Para restringir o trabalho clínico com Anima e Animus exclusivamente a casais na meia-idade."
      ],
      correctIndex: 1,
      explanation: "Revisitando criticamente os vieses de gênero do século XIX presentes nos textos originais de Jung, autoras como Verena Kast e Polly Young-Eisendrath mostram que Eros (vinculação, receptividade imaginal) e Logos (discriminação, agência) coexistem em todo ser humano, tornando a teoria clínica inclusiva para todas as identidades e orientações."
    },
    {
      id: "jung-teoria-individuacao-e23",
      difficulty: "dificil",
      question: "Em 'História da Origem da Consciência' (1949), Erich Neumann descreveu a gênese do Ego a partir do Self mediante o símbolo do 'Uroboros' (a serpente que morde a própria cauda). O que representa o estágio urobórico?",
      options: [
        "O patamar final da individuação tardia no qual todos os opostos já foram plenamente diferenciados.",
        "Um estágio exclusivamente adulto de crise laboral causado pelo esgotamento da Persona executiva.",
        "A unidade originária indiferenciada Ego–Self, da qual a consciência se emancipa antes de reintegrar.",
        "A cisão patológica definitiva entre mente racional e corpo sensível ocorrida na adolescência."
      ],
      correctIndex: 2,
      explanation: "Erich Neumann (1949) mapeou a ontogênese e a mitologia da consciência desde o Uroboros (totalidade circular primordial sem fronteira eu–mundo) até a diferenciação heroica do Ego e, posteriormente, a reunificação consciente no eixo Ego–Self. Essa contribuição estruturou a compreensão clássica do desenvolvimento do Ego na Psicologia Analítica."
    },
    {
      id: "jung-teoria-individuacao-e24",
      difficulty: "dificil",
      question: "Em 'Resposta a Jó' (1952, OC Vol. 11), uma das obras mais ousadas de sua maturidade, qual implicação psicológica Jung extraiu para a relação entre o Ego humano e o Self?",
      options: [
        "Que o Ego deve submeter-se com passividade cega às forças inconscientes sem exercer juízo moral.",
        "Que o Self é integralmente luminoso e desprovido de polaridades sombrias ou antinomias internas.",
        "Que a consciência humana é dispensável para a evolução histórica e cultural dos símbolos arquetípicos.",
        "Que o Self comporta paradoxos de luz e sombra e precisa da consciência ética do Ego para diferenciar-se."
      ],
      correctIndex: 3,
      explanation: "Em 'Resposta a Jó' (OC, Vol. 11), Jung interpretou psicologicamente o drama de Jó como momento decisivo em que a consciência humana (Ego) sustenta sua integridade moral frente à ambivalência numinosa do arquétipo divino (Self). Isso sublinha o valor insubstituível da consciência reflexiva humana na individuação — o Ego não é um mero servo passivo."
    },
    {
      id: "jung-teoria-individuacao-e25",
      difficulty: "dificil",
      question: "Em 'A Psicologia da Transferência' (1946, OC Vol. 16/2), Jung apresentou o diagrama do 'quatérnio do matrimônio' para ilustrar o campo analítico. Quais quatro polos interagem simultaneamente nesse diagrama?",
      options: [
        "Consciente e inconsciente do analista e do paciente, em conexões diretas, cruzadas e inconscientes.",
        "Ego, Persona, Sombra e Self apenas do paciente — sem qualquer participação da psique do analista.",
        "Pensamento, Sentimento, Sensação e Intuição operando isoladamente no analisando durante a sessão.",
        "Pai real, Mãe real, Analista estritamente neutro e Sociedade externa — sem trocas inconscientes."
      ],
      correctIndex: 0,
      explanation: "No célebre diagrama do quatérnio (OC, Vol. 16/2, § 422), Jung demonstrou que a relação analítica não é apenas um diálogo consciente-consciente: o inconsciente do paciente comunica-se com o inconsciente do analista (e com os aspectos Anima/Animus de ambos), razão pela qual o terapeuta é afetado pela 'infecção psíquica' e precisa trabalhar continuamente a própria contratransferência."
    },
    {
      id: "jung-teoria-individuacao-e26",
      difficulty: "dificil",
      question: "Como Jung (OC, Vol. 8/2) e Jeffrey Miller ('The Transcendent Function', 2004) distinguem a 'função transcendente' de um simples compromisso mecânico (meio-termo) entre dois desejos conflitantes?",
      options: [
        "Ela consiste em escolher uma média pragmática racional que frustra igualmente os dois lados.",
        "Ela transforma qualitativamente a consciência por um símbolo novo que contém e supera os opostos.",
        "Ela atua eliminando definitivamente toda tensão dialética da psique, impedindo novos paradoxos.",
        "Ela restringe-se à tradução intelectual de metáforas poéticas em metas comportamentais objetivas."
      ],
      correctIndex: 1,
      explanation: "Um erro comum é confundir a função transcendente com 'meio-termo' pragmático. Como salientam Jung (OC, Vol. 8/2) e Jeffrey Miller (2004), o compromisso egoico apenas divide a diferença sem transformar a consciência; já a função transcendente faz nascer uma nova síntese simbólica de ordem superior que reorganiza toda a personalidade."
    },
    {
      id: "jung-teoria-individuacao-e27",
      difficulty: "dificil",
      question: "Qual distinção teórica sutil separa o 'arquétipo do Self' enquanto centro organizador virtual das 'imagens concretas do Self' que emergem na clínica (Jung, OC Vol. 9/2 e 12)?",
      options: [
        "O arquétipo do Self pode ser percebido integralmente de modo direto pelo Ego sem mediação simbólica.",
        "Apenas figuras geométricas redondas expressam o Self, excluindo imagens humanas, animais ou naturais.",
        "O Self em si é irrepresentável; manifesta-se por símbolos variados (mandala, árvore, pedra, criança).",
        "Imagens do Self surgem exclusivamente em análises clássicas com duração superior a dez anos."
      ],
      correctIndex: 2,
      explanation: "Seguindo a distinção fundamental entre arquétipo em si e imagem arquetípica (OC, Vol. 8/2 e 9/2), o Self nunca pode ser apreendido diretamente em sua totalidade pelo Ego limitado. Ele anuncia-se por símbolos unificadores diversos — desde mandalas e quaternidades até animais majestosos, figuras sábias ou paisagens centradas."
    },
    {
      id: "jung-teoria-individuacao-e28",
      difficulty: "dificil",
      question: "Um analisando declara ter atingido 'iluminação definitiva' após um retiro breve, despreza familiares comuns como 'adormecidos' e abandona seus compromissos concretos. Sob o eixo Ego–Self (Edinger, 1972; Jung, OC Vol. 7/2), observa-se:",
      options: [
        "Confirmação de que o analisando completou a individuação de modo acelerado e dispensa análise.",
        "Expressão de alienação severa do eixo Ego–Self marcada por perda total de contato arquetípico.",
        "Sinal inequívoco de integração madura da Sombra e retirada completa de projeções sobre a família.",
        "Inflação positiva capturada pelo numinoso, pedindo aterramento, humor e confronto ético com a Sombra."
      ],
      correctIndex: 3,
      explanation: "O desprezo pelos 'adormecidos' e a fuga dos compromissos cotidianos denunciam inflação psíquica clássica (Jung, OC Vol. 7/2; Edinger, 1972). Quando o Ego se apropria de uma vivência numinosa como troféu pessoal, perde a humildade e projeta a própria Sombra comum nos outros; a clínica trabalha para reancorar o sujeito na realidade encarnada."
    },
    {
      id: "jung-teoria-individuacao-e29",
      difficulty: "dificil",
      question: "Por que Jung (OC, Vol. 9/2, Cap. IV — 'O Si-Mesmo') afirma que o Self é paradoxalmente experimentado pelo Ego tanto como 'o mais íntimo' quanto como 'o totalmente outro'?",
      options: [
        "Porque funda nossa singularidade mais própria, mas excede os planos e o controle do Ego consciente.",
        "Porque resulta da introjeção literal de expectativas contraditórias de pais e professores na escola.",
        "Porque o Ego alterna periodicamente entre extroversão social e perda total de identidade pessoal.",
        "Porque o Self habita exclusivamente o mundo físico externo e só contata a mente durante o sono."
      ],
      correctIndex: 0,
      explanation: "Em 'Aion' (OC, Vol. 9/2), Jung explorou esse paradoxo constitutivo da individuação: o Self é o núcleo mais autêntico de quem somos, mas frequentemente contraria os planos confortáveis do Ego — apresentando-se como alteridade interna objetiva com a qual precisamos dialogar com respeito."
    },
    {
      id: "jung-teoria-individuacao-e30",
      difficulty: "dificil",
      question: "Na clínica junguiana das relações amorosas, o que ocorre quando um casal consegue atravessar a queda das projeções iniciais da Anima e do Animus (Jung, OC Vol. 17 — 'O Casamento como Relacionamento Psicológico')?",
      options: [
        "O vínculo perde obrigatoriamente qualquer atração afetiva e encaminha-se para separação inevitável.",
        "Abre-se o amor consciente pela alteridade real do outro, superando o fascínio da imagem projetada.",
        "Cada cônjuge passa a assumir integralmente a Persona laboral do outro para restaurar a fusão inicial.",
        "As projeções desaparecem de uma só vez e nunca mais retornam em nenhuma fase futura do casamento."
      ],
      correctIndex: 1,
      explanation: "Em 'O Casamento como Relacionamento Psicológico' (OC, Vol. 17), Jung mostrou que a paixão inicial apoia-se em projeções inconscientes e 'participation mystique'. Quando a idealização cai, muitos casais entram em crise — mas é justamente o recolhimento das projeções da Anima/Animus que permite conhecer e amar o parceiro real como pessoa diferenciada."
    },
    {
      id: "jung-teoria-individuacao-e31",
      difficulty: "dificil",
      question: "Na concepção junguiana sobre a relativização do Ego na individuação (OC, Vol. 7/2 e 13 — comentário ao 'Segredo da Flor de Ouro'), o que significa deslocar o centro de gravidade psíquico do Ego para o Self?",
      options: [
        "Destruir a estrutura do Ego até que o sujeito perca autonomia decisória e senso de continuidade.",
        "Aumentar indefinidamente o domínio voluntário do Ego até submeter todo o inconsciente à razão.",
        "Preservar um Ego íntegro, mas que se reconhece em órbita do Self em vez de soberano absoluto.",
        "Transferir o centro decisório pessoal para a aprovação do grupo coletivo eliminando conflitos."
      ],
      correctIndex: 2,
      explanation: "No comentário ao tratado chinês 'O Segredo da Flor de Ouro' (OC, Vol. 13) e em OC, Vol. 7/2, Jung descreveu a mudança do centro da personalidade: o Ego não é aniquilado (o que seria psicose), mas deixa de ser o 'rei absoluto' para tornar-se parceiro consciente em órbita do Self, gerando maior serenidade, discernimento e liberdade ante as oscilações emocionais."
    },
    {
      id: "jung-teoria-individuacao-e32",
      difficulty: "dificil",
      question: "Como Murray Stein ('Jung's Map of the Soul', 1998) sintetiza o duplo movimento estrutural da individuação ao longo da existência humana?",
      options: [
        "Um único movimento contínuo de fusão crescente com as normas coletivas vigentes da cultura local.",
        "A substituição linear das emoções afetivas pela lógica pura seguida de afastamento do mundo real.",
        "O abandono definitivo do Ego na adolescência seguido pela reconstrução da Persona na velhice.",
        "Primeiro separação e diferenciação do Ego; depois integração e síntese com a Sombra e o Self."
      ],
      correctIndex: 3,
      explanation: "Murray Stein (1998) sintetiza magistralmente o arco da individuação em dois grandes vetores complementares: diferenciação/separação (tornar-se distinto do inconsciente e da massa) e integração/síntese (reunir em consciência ética o que foi diferenciado). Sem o primeiro há fusão; sem o segundo há fragmentação e alienação."
    }
  ]);

  // =========================================================================
  // 4. SÍMBOLOS, SINCRONICIDADE & ALQUIMIA (+32 perguntas: 11F / 11M / 10D)
  // =========================================================================
  add("jung-teoria-simbolos", [
    {
      id: "jung-teoria-simbolos-e01",
      difficulty: "facil",
      question: "Em 'Sobre a Energia Psíquica' (OC, Vol. 8/1), qual função energética fundamental Carl Gustav Jung atribuiu ao símbolo vivo na economia da psique?",
      options: [
        "Atuar como transformador de energia, canalizando libido instintiva para novos sentidos criativos.",
        "Impedir o fluxo da energia psíquica para preservar indefinidamente os hábitos antigos da Persona.",
        "Eliminar definitivamente toda carga afetiva das imagens inconscientes reduzindo-as a fórmulas.",
        "Restringir a circulação da libido exclusivamente às funções sensoriais imediatas da vigília."
      ],
      correctIndex: 0,
      explanation: "Jung (OC, Vol. 8/1) definiu o símbolo vivo como o verdadeiro 'transformador de energia psíquica': assim como uma turbina converte a força bruta de uma queda d'água em eletricidade, o símbolo capta a energia instintiva represada e a redireciona sem violência repressiva para a criação, a cultura e a individuação."
    },
    {
      id: "jung-teoria-simbolos-e02",
      difficulty: "facil",
      question: "Em 'O Homem e seus Símbolos' (1964), Jung distinguiu 'símbolos naturais' de 'símbolos culturais'. Qual formulação expressa corretamente essa diferença?",
      options: [
        "Símbolos naturais ocorrem apenas em paisagens ecológicas; símbolos culturais existem só em museus.",
        "Símbolos naturais brotam do inconsciente individual; culturais são elaborados coletivamente na história.",
        "Símbolos culturais possuem carga arquetípica viva, enquanto símbolos naturais são signos sem afeto.",
        "Na Psicologia Analítica, símbolos naturais substituem por completo o estudo das tradições culturais."
      ],
      correctIndex: 1,
      explanation: "Em 'O Homem e seus Símbolos' (1964), Jung explicou que símbolos naturais emergem espontaneamente nos sonhos e fantasias a partir da matriz inconsciente, enquanto símbolos culturais (como a cruz, o lótus ou rituais iniciáticos) atravessaram séculos de elaboração coletiva, conservando numinosidade quando ainda vivos na alma de um povo."
    },
    {
      id: "jung-teoria-simbolos-e03",
      difficulty: "facil",
      question: "Na distinção conceitual sistematizada por Jung (OC, Vol. 6) e Jolande Jacobi (1959), o que caracteriza uma 'alegoria' em contraste com um 'símbolo vivo'?",
      options: [
        "A alegoria expressa algo inteiramente desconhecido pela consciência; o símbolo traduz conceito pronto.",
        "A alegoria nasce sempre de sonhos arquetípicos profundos; o símbolo deriva de convenções comerciais.",
        "A alegoria parafraseia deliberadamente algo já sabido; o símbolo aponta para mistério inexaurível.",
        "Não existe diferença funcional relevante entre alegoria e símbolo vivo na Psicologia Analítica."
      ],
      correctIndex: 2,
      explanation: "Jolande Jacobi ('Complexo, Arquétipo, Símbolo', 1959) e Jung (OC, Vol. 6) diferenciam signo, alegoria e símbolo: tanto o signo quanto a alegoria remetem a significados já dominados pela razão (sendo a alegoria uma imagem ilustrativa intencional, como a balança para a justiça), ao passo que o símbolo vivo permanece grávido de sentidos inconscientes ainda em gestação."
    },
    {
      id: "jung-teoria-simbolos-e04",
      difficulty: "facil",
      question: "Na obra alquímica estudada por Jung ('Psicologia e Alquimia', OC Vol. 12), o que representa psicologicamente a 'Pedra Filosofal' (Lapis Philosophorum), meta suprema da opus?",
      options: [
        "A conquista de riqueza material ilimitada por meio de fórmulas químicas secretas de laboratório.",
        "O endurecimento emocional defensivo do Ego contra qualquer vínculo afetivo humano vulnerável.",
        "A destruição completa do inconsciente pessoal mediante controle intelectual lógico rigoroso.",
        "Um símbolo do Self integrado, unindo solidez concreta e totalidade incorruptível da psique."
      ],
      correctIndex: 3,
      explanation: "Jung (OC, Vol. 12 e 14) mostrou que a Pedra Filosofal dos alquimistas expressa a meta da individuação: o Self realizado. O paradoxo simbólico da 'pedra que não é pedra' une estabilidade concreta na realidade (terra/corpo) com totalidade espiritual incorruptível."
    },
    {
      id: "jung-teoria-simbolos-e05",
      difficulty: "facil",
      question: "Os alquimistas repetiam a advertência 'Aurum nostrum non est aurum vulgi' ('nosso ouro não é o ouro comum'). Como Jung (OC, Vol. 12) interpretou psicologicamente essa frase?",
      options: [
        "Mostrava que buscavam transformação psíquica (ouro filosófico), e não lucro metálico literal.",
        "Indicava que o ouro produzido em laboratório antigo possuía pureza química inferior à da mineração.",
        "Demonstrava que a alquimia rejeitava totalmente qualquer trabalho concreto com matéria ou imagens.",
        "Reforçava que a psicoterapia analítica deve priorizar o acúmulo de status acima da vida interior."
      ],
      correctIndex: 0,
      explanation: "Jung (OC, Vol. 12) e Marie-Louise von Franz ('Alquimia', 1980) destacaram que essa máxima separa os 'sopradores de carvão' (buscadores gananciosos de ouro literal) dos filósofos herméticos voltados à opus interior: transformar o chumbo bruto da inconsciência no ouro da individuação."
    },
    {
      id: "jung-teoria-simbolos-e06",
      difficulty: "facil",
      question: "Na teoria de Jung sobre a sincronicidade ('Sincronicidade', 1952, OC Vol. 8/3), qual diferença conceitual separa 'sincronicidade' de mero 'sincronismo'?",
      options: [
        "Sincronismo exige correspondência profunda de sentido; sincronicidade é simultaneidade vazia.",
        "Sincronismo é mera simultaneidade no tempo; sincronicidade exige coincidência acausal significativa.",
        "Sincronicidade ocorre somente em experimentos físicos; sincronismo ocorre apenas nos sonhos.",
        "Ambos os termos são utilizados como sinônimos exatos por Jung e Wolfgang Pauli na obra de 1952."
      ],
      correctIndex: 1,
      explanation: "Jung (OC, Vol. 8/3) foi rigoroso nessa distinção terminológica: 'sincronismo' significa apenas ocorrer no mesmo relógio sem nexo significativo (ex.: um telefone tocar enquanto passa um ônibus). Já 'sincronicidade' une dois eventos sem relação causal direta por meio de uma equivalência simbólica e afetiva marcante."
    },
    {
      id: "jung-teoria-simbolos-e07",
      difficulty: "facil",
      question: "Na alquimia psicológica (Jung, OC Vol. 12 e 14), o lema 'Solve et Coagula' ('dissolve e coagula') sintetiza dois tempos complementares da mudança terapêutica. O que eles significam clinicamente?",
      options: [
        "Dissolver o sigilo do enquadre clínico e coagular as defesas da Persona para proteger o Ego.",
        "Dissolver memórias infantis reais e coagular teorias abstratas sem aplicação na vida prática.",
        "Dissolver rigidezes antigas (solve) e dar forma encarnada à nova consciência no cotidiano (coagula).",
        "Dissolver definitivamente a estrutura do Ego e coagular o paciente num estado permanente passivo."
      ],
      correctIndex: 2,
      explanation: "Como destacam Jung (OC, Vol. 14) e Edward Edinger ('Anatomia da Psique', 1985), 'solve' desfaz rigidezes, certezas estreitas e falsas adaptações da Persona; mas sem 'coagula' (dar corpo, limite e ação concreta ao insight) o processo dispersa-se em fantasia estéril. A transformação real exige ambos os movimentos."
    },
    {
      id: "jung-teoria-simbolos-e08",
      difficulty: "facil",
      question: "Na sequência clássica das cores da opus alquímica estudada por Jung (OC, Vol. 12), qual etapa intermediária — historicamente absorvida entre a Albedo e a Rubedo — corresponde ao 'amarelecimento' (aurora solar da sabedoria)?",
      options: [
        "Nigredo (enegrecimento inicial).",
        "Massa confusa (caos primordial).",
        "Prima materia (matéria bruta).",
        "Citrinitas (amarelecimento solar)."
      ],
      correctIndex: 3,
      explanation: "A tradição alquímica antiga descrevia quatro cores correspondentes à quaternidade: Nigredo (negro), Albedo (branco), Citrinitas (amarelo — o alvorecer solar do discernimento) e Rubedo (vermelho — plena encarnação vital). A partir dos séculos XV–XVI, a Citrinitas foi frequentemente fundida à Rubedo, restando três grandes estágios (Jung, OC Vol. 12)."
    },
    {
      id: "jung-teoria-simbolos-e09",
      difficulty: "facil",
      question: "Na simbologia alquímica analisada por Jung (OC, Vol. 12), o que designa o estado inicial de 'Massa Confusa' no início de um processo analítico ou de uma grande crise vital?",
      options: [
        "O estado bruto de afetos misturados e angústia que abriga a matéria fértil a ser transformada.",
        "A fase conclusiva da individuação marcada por lucidez plena e integração de todas as polaridades.",
        "Um erro metodológico do analista ao confundir a amplificação simbólica com a associação livre.",
        "A organização impecável e simétrica dos elementos psíquicos em torno do eixo Ego–Self maduro."
      ],
      correctIndex: 0,
      explanation: "A 'massa confusa' ou 'chaos' alquímico corresponde ao momento inicial em que conteúdos conscientes e inconscientes ainda se misturam de modo turvo e doloroso (Jung, OC Vol. 12). Na clínica, acolher a massa confusa sem tentar impor ordem prematura permite que surjam gradualmente discernimento (separatio) e sentido."
    },
    {
      id: "jung-teoria-simbolos-e10",
      difficulty: "facil",
      question: "Em 'Psicologia e Alquimia' (OC, Vol. 12), por que Jung enfatizou tanto o simbolismo da 'quaternidade' (número quatro — quatro pontos cardeais, quatro funções, quatro elementos) nas imagens do inconsciente?",
      options: [
        "Porque o número quatro indica exclusivamente fragmentação psicótica e perda de coesão egoica.",
        "Porque a quaternidade aparece universalmente como arquétipo de orientação e totalidade do Self.",
        "Porque Jung rejeitava o simbolismo do círculo, considerando apenas quadrados verdadeiras mandalas.",
        "Porque a quaternidade corresponde unicamente aos quatro primeiros anos do desenvolvimento infantil."
      ],
      correctIndex: 1,
      explanation: "Para Jung (OC, Vol. 11 e 12), o quatro é o símbolo arquetípico par excellence da totalidade integrada (a 'quadratura do círculo' unindo círculo/Self e quadrado/realidade concreta), refletindo-se também nas quatro funções psíquicas e nas mandalas que emergem em momentos de busca de equilíbrio."
    },
    {
      id: "jung-teoria-simbolos-e11",
      difficulty: "facil",
      question: "Durante meses de análise, um paciente deprimido desenha espontaneamente um poço escuro onde começa a brotar uma pequena nascente límpida. Qual postura clínica traduz o respeito junguiano ao símbolo vivo?",
      options: [
        "Declarar de imediato ao paciente que 'poço significa mãe devoradora' segundo um catálogo fixo.",
        "Pedir que o paciente pare de desenhar imagens escuras e pinte apenas paisagens ensolaradas.",
        "Explorar primeiro associações e afetos pessoais diante da imagem, mantendo aberta sua ressonância.",
        "Descartar o desenho como distração por não se tratar de um relato verbal objetivo sobre a semana."
      ],
      correctIndex: 2,
      explanation: "Respeitar o símbolo vivo (Jung, OC Vol. 16/1; Jacobi, 1959) exige evitar traduções mecânicas e permitir que o próprio paciente desdobre suas associações pessoais e sensações frente à imagem. Como demonstrou também Nise da Silveira, a expressão plástica de símbolos espontâneos mobiliza diretamente a função autorreguladora da psique."
    },
    {
      id: "jung-teoria-simbolos-e12",
      difficulty: "medio",
      question: "Em 'Sincronicidade: Um Princípio de Conexões Acausais' (1952, OC Vol. 8/3), Carl Gustav Jung classificou os fenômenos sincronísticos em três grandes categorias. Qual alternativa descreve corretamente essas três modalidades?",
      options: [
        "Coincidência puramente lógica, coincidência puramente biológica e coincidência estatística casual.",
        "Coincidência causada por sugestão hipnótica, coincidência planejada e coincidência por memória falsa.",
        "Coincidência apenas no sono REM, coincidência apenas em rituais e coincidência em laboratório.",
        "Estado psíquico coincidente com fato externo simultâneo próximo, simultâneo à distância ou futuro."
      ],
      correctIndex: 3,
      explanation: "Em OC, Vol. 8/3 (§ 984), Jung distinguiu três grupos de eventos sincronísticos: 1) coincidência de um estado psíquico com evento objetivo simultâneo (como o escaravelho na janela); 2) coincidência com evento simultâneo fora do campo perceptivo (à distância); 3) coincidência com um evento futuro correspondente — todos ligados pela equivalência de sentido e por uma constelação arquetípica."
    },
    {
      id: "jung-teoria-simbolos-e13",
      difficulty: "medio",
      question: "No famoso prefácio que escreveu em 1949 para a tradução de Richard Wilhelm do 'I Ching' (OC, Vol. 11), sob qual perspectiva epistemológica Jung abordou o clássico oráculo chinês?",
      options: [
        "Como ilustração histórica da sincronicidade para ler a qualidade simbólica do momento presente.",
        "Como prova causal mecânica de que moedas lançadas ao acaso alteram fisicamente o destino futuro.",
        "Como substituto obrigatório do diagnóstico psiquiátrico e da anamnese clínica na psicoterapia.",
        "Como texto puramente literário sem qualquer conexão teórica com a hipótese da acausalidade."
      ],
      correctIndex: 0,
      explanation: "No prefácio ao 'I Ching' (OC, Vol. 11), Jung contrapôs a mentalidade causal ocidental ('o que causou isso?') ao olhar sincronístico chinês ('o que tende a ocorrer junto neste instante específico?'). Para Jung, o valor psicológico estava na leitura simbólica da constelação do momento presente, jamais em superstição fatalista."
    },
    {
      id: "jung-teoria-simbolos-e14",
      difficulty: "medio",
      question: "Em 'Anatomia da Psique: O Simbolismo Alquímico na Psicoterapia' (1985), Edward Edinger sistematizou sete operações alquímicas como metáforas clínicas. O que simboliza a operação da 'Calcinatio' (ação do fogo)?",
      options: [
        "A dissolução serena em águas calmas promovendo relaxamento e entrega afetiva imediata na sessão.",
        "A purgação pelo fogo de desejos frustrados e inflação egoica, reduzindo ilusões às cinzas essenciais.",
        "A consolidação prática de novos hábitos cotidianos na rotina material concreta do analisando.",
        "O distanciamento intelectual frio que evita qualquer envolvimento emocional com o sofrimento."
      ],
      correctIndex: 1,
      explanation: "Edward Edinger (1985) associou a Calcinatio ao fogo intenso da paixão, da frustração e da purificação: quando o Ego inflado ou apegado a desejos impossíveis atravessa o 'fogo' da realidade sem fugir, as ilusões queimam e resta a cinza branca resistente — maior autenticidade e lucidez."
    },
    {
      id: "jung-teoria-simbolos-e15",
      difficulty: "medio",
      question: "Ainda na sistematização clínica de Edward Edinger ('Anatomia da Psique', 1985), qual contraste opõe psicologicamente as operações alquímicas de 'Solutio' (água) e 'Coagulatio' (terra)?",
      options: [
        "Solutio enrijece fronteiras defensivas do Ego; Coagulatio dissolve toda estrutura psíquica em caos.",
        "Solutio ocorre exclusivamente em sonhos de incêndio; Coagulatio ocorre apenas em sonhos de voo.",
        "Solutio dissolve rigidezes pela entrega afetiva; Coagulatio dá corpo e limite na realidade concreta.",
        "Ambas representam formas idênticas de intelectualização abstrata desconectadas da vida corporal."
      ],
      correctIndex: 2,
      explanation: "Para Edinger (1985), a Solutio (elemento água) corresponde ao derretimento de couraças rígidas pelo choro, amor ou imersão no inconsciente — útil a quem está petrificado, mas perigosa para quem já está fragmentado. Já a Coagulatio (elemento terra) encarna ideias e desejos em escolhas, compromissos e limites reais — remédio essencial ao Puer Aeternus."
    },
    {
      id: "jung-teoria-simbolos-e16",
      difficulty: "medio",
      question: "No ensaio 'O Espírito Mercúrio' (OC, Vol. 13), Jung analisou extensamente o símbolo alquímico de Mercúrio (o mercúrio vivo / azougue). Qual característica psicológica central esse símbolo encarna?",
      options: [
        "A rigidez imutável das normas morais conscientes sustentadas pela Persona profissional coletiva.",
        "A pura racionalidade linear destituída de ambiguidade, humor, contradição ou paradoxo psíquico.",
        "A ausência completa de comunicação entre corpo material e vida simbólica do inconsciente.",
        "A natureza paradoxal e elusiva do inconsciente (duplex: veneno e remédio, trickster e psicopompo)."
      ],
      correctIndex: 3,
      explanation: "Em 'Estudos Alquímicos' (OC, Vol. 13), Jung descreveu Mercúrio como o símbolo central do processo transformador: ao mesmo tempo metal e líquido, claro e sombrio, enganador e guia (psicopompo). Ele representa a vitalidade esquiva do inconsciente que desafia o controle egoico, mas conduz à renovação."
    },
    {
      id: "jung-teoria-simbolos-e17",
      difficulty: "medio",
      question: "Na psicologia alquímica de Jung e Edward Edinger (1985), o que expressam respectivamente as operações de 'Separatio' e 'Mortificatio'?",
      options: [
        "Separatio é discernimento que divide o misturado; Mortificatio é morte simbólica de apegos gastos.",
        "Separatio é corte abrupto das relações familiares; Mortificatio é busca deliberada por riscos físicos.",
        "Separatio é fusão inconsciente na participation mystique; Mortificatio é euforia grandiosa egoica.",
        "Ambas são etapas restritas à interpretação de sonhos infantis sem aplicação na clínica adulta."
      ],
      correctIndex: 0,
      explanation: "Na leitura de Edinger (1985) baseada em Jung, a Separatio atua como a espada do discernimento — separando Ego de complexos, sujeito de projeções e luz de confusão. A Mortificatio corresponde à experiência dolorosa de luto e humilhação do Ego inflado quando velhas formas precisam morrer para que nasça uma nova atitude."
    },
    {
      id: "jung-teoria-simbolos-e18",
      difficulty: "medio",
      question: "Na sistematização de Edward Edinger (1985), qual risco defensivo acompanha o excesso unilateral da operação alquímica da 'Sublimatio' (elevação ao ar, abstração, distanciamento panorâmico)?",
      options: [
        "O excesso de apego ao concreto imediato que bloqueia qualquer perspectiva simbólica reflexiva.",
        "A intelectualização ou espiritualização fugitiva que evita a dor, o corpo e os conflitos terrestres.",
        "O mergulho impulsivo em explosões emocionais sem nenhuma capacidade de observação consciente.",
        "A consolidação precoce da Rubedo antes da travessia necessária da fase inicial de Nigredo."
      ],
      correctIndex: 1,
      explanation: "A Sublimatio (Edinger, 1985) eleva a perspectiva — permitindo enxergar o drama pessoal 'de cima', com objetividade e sentido simbólico. Porém, sem o contrapeso da Coagulatio (descida à terra), torna-se defesa de afastamento frio, onde tudo é 'compreendido em teoria' sem encarnar-se no vivido."
    },
    {
      id: "jung-teoria-simbolos-e19",
      difficulty: "medio",
      question: "Em suas pesquisas sobre a alquimia (OC, Vol. 12 e 16/2), Jung destacou a figura histórica da 'Soror Mystica' (a irmã mística que trabalhava ao lado do alquimista no laboratório). Qual dimensão clínica essa imagem simboliza?",
      options: [
        "A exigência técnica de que a análise junguiana seja conduzida exclusivamente em grupos grandes.",
        "A superioridade metodológica de procedimentos solitários sobre o encontro analítico interpessoal.",
        "A dimensão relacional da opus e a parceria com a alteridade (Anima e campo transferencial).",
        "A proibição de abordar temas afetivos ou transferenciais durante a amplificação de símbolos."
      ],
      correctIndex: 2,
      explanation: "Jung (OC, Vol. 12 e 16/2) notou que diversos tratados alquímicos (como o Mutus Liber) retratam o adepto trabalhando ao lado da Soror Mystica. Psicologicamente, isso expressa que o processo de individuação envolve relação viva — tanto com o polo interno da Anima quanto com o outro real no campo transferencial da análise."
    },
    {
      id: "jung-teoria-simbolos-e20",
      difficulty: "medio",
      question: "Um paciente em quadro psicótico interpreta cada placa de trânsito e cor de carro na rua como mensagens secretas de sincronicidade dirigidas diretamente a ele. Como deve agir o clínico junguiano eticamente orientado?",
      options: [
        "Amplificar imediatamente as placas com mitologia egípcia para aprofundar a vivência numinosa.",
        "Confirmar que se trata de sincronicidade arquetípica autêntica comprovada por Wolfgang Pauli.",
        "Incentivar o paciente a anotar todos os números de placas buscando códigos ocultos do futuro.",
        "Distinguir sincronicidade de delírio de referência/apofenia, priorizando ancoragem e cuidado."
      ],
      correctIndex: 3,
      explanation: "A clínica pós-junguiana contemporânea (Cambray, 2002; Main, 2007) traça fronteira ética firme: na sincronicidade saudável há teste de realidade preservado e abertura simbólica humilde; em delírios de referência ou apofenia psicótica há literalização autorreferente e perda de limite, exigindo estabilização, aterramento e manejo clínico protetivo."
    },
    {
      id: "jung-teoria-simbolos-e21",
      difficulty: "medio",
      question: "Na amplificação simbólica de um motivo recorrente (como uma ponte, um lobo ou um barco), qual risco metodológico ocorre quando o analista abusa da 'amplificação cultural' erudita?",
      options: [
        "Intelectualizar a sessão e sufocar a voz singular do paciente sob uma aula desconectada do afeto.",
        "Acelerar de modo seguro a retirada de projeções sem necessidade de examinar a história pessoal.",
        "Garantir interpretação cientificamente fechada e universalmente válida para qualquer biografia.",
        "Eliminar automaticamente o risco de contratransferência no vínculo terapêutico contemporâneo."
      ],
      correctIndex: 0,
      explanation: "Jung (OC, Vol. 16/1) e Marie-Louise von Franz sempre advertiram contra a 'amplificação selvagem' ou pedante: despejar referências eruditas sem vínculo com as associações e o afeto do analisando transforma a análise em palestra intelectual, defendendo analista e paciente do encontro humano vivo."
    },
    {
      id: "jung-teoria-simbolos-e22",
      difficulty: "medio",
      question: "Qual é o significado psicológico do conceito de 'atitude simbólica' descrito por Jung nas Definições de 'Tipos Psicológicos' (OC, Vol. 6)?",
      options: [
        "Uma propriedade física intrínseca dos objetos materiais, independente da consciência observadora.",
        "Postura consciente que não literaliza fatos e imagens, apreendendo sentidos psíquicos amplos.",
        "A habilidade de decorar códigos fixos de heráldica e bandeiras nacionais para fins diagnósticos.",
        "A recusa da realidade concreta para viver em devaneios contínuos desconectados da vida prática."
      ],
      correctIndex: 1,
      explanation: "Em OC, Vol. 6 (Definições: 'Símbolo'), Jung fez uma observação decisiva: se algo é signo ou símbolo depende sobretudo da atitude da consciência observadora! A 'atitude simbólica' não nega o concreto, mas reconhece no evento ou imagem uma porta viva para sentidos psíquicos profundos."
    },
    {
      id: "jung-teoria-simbolos-e23",
      difficulty: "dificil",
      question: "Em 'Psicologia e Alquimia' (OC, Vol. 12) e 'Mysterium Coniunctionis' (OC, Vol. 14), Jung citou o 'Axioma de Maria Profetisa': 'Do um nasce o dois, do dois o três, e do terceiro o um como o quarto'. Qual dinâmica esse axioma simboliza?",
      options: [
        "A redução linear da quaternidade psíquica a uma unidade indiferenciada anterior ao Ego consciente.",
        "Um código numérico usado exclusivamente na contabilidade dos laboratórios antigos sem valor clínico.",
        "O salto integrador para a quaternidade, assimilando o 'quarto elemento' excluído rumo ao Self.",
        "A prova lógica de que a psique opera apenas por silogismos de três premissas racionais fechadas."
      ],
      correctIndex: 2,
      explanation: "Para Jung (OC, Vol. 11, 12 e 14) e Marie-Louise von Franz ('Número e Tempo', 1974), o dilema do 'três e do quatro' no axioma de Maria Profetisa retrata o drama da individuação: o quarto elemento — correspondente à função inferior, à Sombra, ao corpo ou ao feminino excluído em modelos trinitários — é o mais difícil de integrar, mas o único que completa a totalidade."
    },
    {
      id: "jung-teoria-simbolos-e24",
      difficulty: "dificil",
      question: "Na releitura contemporânea da Sincronicidade proposta pelo analista pós-junguiano Joseph Cambray ('Synchronicity: Nature and Psyche in an Interconnected Universe', 2002, 2009), qual paradigma científico é articulado ao conceito junguiano?",
      options: [
        "O determinismo mecanicista newtoniano clássico baseado em causa e efeito linear estrito.",
        "O behaviorismo metodológico watsoniano restrito exclusivamente a estímulos e respostas públicas.",
        "A frenologia clássica apoiada na correlação anatômica entre protuberâncias cranianas e traços.",
        "Sistemas complexos e emergência, lendo a sincronicidade como auto-organização na interface mente–mundo."
      ],
      correctIndex: 3,
      explanation: "Joseph Cambray (2002, 2009) renovou o debate sobre a sincronicidade afastando-o do esoterismo raso: à luz da ciência da complexidade e dos sistemas dinâmicos não lineares, fenômenos sincronísticos podem ser compreendidos como momentos de emergência e ressonância afetiva/empática em redes complexas — inclusive na contratransferência clínica."
    },
    {
      id: "jung-teoria-simbolos-e25",
      difficulty: "dificil",
      question: "Na colaboração entre Carl Gustav Jung e o físico Wolfgang Pauli — analisada por Harald Atmanspacher e Wolfgang Fach (2013) —, qual posição ontológica é conhecida como 'Conjectura Pauli–Jung'?",
      options: [
        "Monismo de duplo aspecto: mente e matéria emergem de uma realidade neutra (Unus Mundus).",
        "Materialismo eliminativista afirmando que experiências simbólicas não passam de ilusões vazias.",
        "Dualismo cartesiano estrito no qual mente e matéria jamais podem exibir correlações significativas.",
        "Idealismo solipsista sustentando que o universo físico deixa de existir quando o observador dorme."
      ],
      correctIndex: 0,
      explanation: "Harald Atmanspacher e colaboradores (2013) formalizaram a 'Conjectura Pauli–Jung' como uma variante sofisticada do monismo de duplo aspecto: a camada profunda psicofisicamente neutra (o nível psicoide / Unus Mundus) desdobra-se em domínios mental e físico cujas correlações estruturais acausais se manifestam na sincronicidade."
    },
    {
      id: "jung-teoria-simbolos-e26",
      difficulty: "dificil",
      question: "Em 'Mysterium Coniunctionis' (OC, Vol. 14) e na clínica alquímica de Edward Edinger (1985), qual é a diferença decisiva entre a 'coniunctio menor' (lesser coniunctio) e a 'coniunctio maior' (greater coniunctio)?",
      options: [
        "A coniunctio menor ocorre apenas em adultos mais velhos; a maior ocorre exclusivamente na infância.",
        "A menor é união prematura ainda indiferenciada; a maior sintetiza opostos purificados em totalidade.",
        "Não existe diferença qualitativa entre ambas, distinguindo-se apenas pelo tempo de duração clínica.",
        "A coniunctio menor integra o Self definitivamente, enquanto a maior restaura a Persona anterior."
      ],
      correctIndex: 1,
      explanation: "Edinger (1985), comentando o 'Mysterium Coniunctionis' de Jung (OC, Vol. 14), mostra que a coniunctio menor representa fusões precoces, paixões projetivas ou insights ainda imaturos — necessários ao caminho, mas que precisam ser novamente dissolvidos/separados antes que a coniunctio maior una verdadeiramente opostos diferenciados."
    },
    {
      id: "jung-teoria-simbolos-e27",
      difficulty: "dificil",
      question: "Em 'Sincronicidade' (1952, OC Vol. 8/3), Jung e Wolfgang Pauli propuseram um 'quatérnio explicativo' ampliando a física clássica para incluir a sincronicidade. Quais dois pares de princípios opostos compõem esse quatérnio?",
      options: [
        "Pensamento racional versus Sentimento avaliativo, e Sensação concreta versus Intuição perceptiva.",
        "Progressão adaptativa versus Regressão energética, e Persona social versus Sombra pessoal.",
        "Energia indestrutível vs. Espaço-tempo, e Causalidade (constante) vs. Sincronicidade (acausal).",
        "Reforçamento positivo versus Punição negativa, e Condicionamento clássico versus Modelação vicária."
      ],
      correctIndex: 2,
      explanation: "A partir do diálogo com Wolfgang Pauli (OC, Vol. 8/3, § 961–963), Jung propôs um quatérnio epistemológico que complementa a tríade da física clássica (espaço, tempo, causalidade/energia) acrescentando o quarto princípio — a Sincronicidade — em oposição complementar à Causalidade."
    },
    {
      id: "jung-teoria-simbolos-e28",
      difficulty: "dificil",
      question: "Em 'Psicologia e Alquimia' (OC, Vol. 12), Jung estudou mais de quatrocentos sonhos de um cientista moderno (posteriormente identificado como Wolfgang Pauli). O que essa célebre série onírica demonstrou empiricamente?",
      options: [
        "Que apenas historiadores especializados em tratados medievais sonham com símbolos de quaternidade.",
        "Que cientistas racionalistas modernos não produzem sonhos compensatórios durante crises afetivas.",
        "Que o simbolismo alquímico só surge quando o analista sugere diretamente mandalas ao paciente.",
        "Que o inconsciente moderno gera espontaneamente mandalas e símbolos alquímicos sem estudo prévio."
      ],
      correctIndex: 3,
      explanation: "Na Parte II de 'Psicologia e Alquimia' (OC, Vol. 12), Jung apresentou a série de sonhos de Wolfgang Pauli (inicialmente atendido por Erna Rosenbaum para evitar sugestão direta de Jung). A emergência espontânea de mandalas, quaternidades e da visão do 'Relógio Mundial' forneceu a mais famosa demonstração clínica da autonomia dos símbolos do Self."
    },
    {
      id: "jung-teoria-simbolos-e29",
      difficulty: "dificil",
      question: "Em 'Mysterium Coniunctionis' (OC, Vol. 14), Jung analisou os três graus da coniunctio formulados pelo alquimista Gerhard Dorn no século XVI. Qual sequência retrata esse movimento crescente de integração?",
      options: [
        "Unio mentalis (síntese interior), união mente–corpo na vida concreta e relação com o Unus Mundus.",
        "Fusão com a Persona coletiva, eliminação dos afetos corporais e isolamento definitivo do mundo.",
        "Associação livre verbal, interpretação redutiva infantil e abandono total da linguagem simbólica.",
        "Inflação positiva do Ego, alienação permanente e restauração regressiva das defesas antigas."
      ],
      correctIndex: 0,
      explanation: "No último capítulo de 'Mysterium Coniunctionis' (OC, Vol. 14), Jung tomou Gerhard Dorn como síntese magistral: primeiro o sujeito conquista a 'unio mentalis' (lucidez e domínio interior frente aos impulsos); em segundo lugar, reencarna essa consciência no corpo e na vida cotidiana (sem fugir da matéria); e, em terceiro, abre-se à participação consciente no 'Unus Mundus'."
    },
    {
      id: "jung-teoria-simbolos-e30",
      difficulty: "dificil",
      question: "Em 'Número e Tempo' (1974), Marie-Louise von Franz deu continuidade ao diálogo final de Jung e Pauli sobre o nível psicoide. Qual hipótese central ela investigou nessa obra?",
      options: [
        "Que números naturais são meras convenções arbitrárias sem relação com padrões qualitativos psíquicos.",
        "Que números naturais atuam como arquétipos psicofísicos de ordem na base da sincronicidade.",
        "Que a astrologia preditiva substitui integralmente a psicoterapia analítica na avaliação de crises.",
        "Que o conceito de sincronicidade deveria ser descartado pela Escola Clássica por incompatibilidade."
      ],
      correctIndex: 1,
      explanation: "Em 'Número e Tempo' (1974), Marie-Louise von Franz aprofundou a intuição tardia de Jung: os primeiros números inteiros não indicam apenas quantidade externa, mas qualidades estruturais arquetípicas (unidade, dualidade/conflito, dinamismo do três, totalidade do quatro) que articulam a ordem tanto na física quanto no inconsciente."
    },
    {
      id: "jung-teoria-simbolos-e31",
      difficulty: "dificil",
      question: "Por que Jung afirmou, na introdução de 'Psicologia e Alquimia' (OC, Vol. 12), que a alquimia formava a 'ponte histórica' que faltava entre a Antiguidade simbólica e a moderna psicologia do inconsciente?",
      options: [
        "Porque os alquimistas criaram o primeiro divã clínico e o primeiro código de ética psicoterápico.",
        "Porque a alquimia baniu toda linguagem imagética em favor do método experimental quantitativo atual.",
        "Porque preservou sob forma simbólica o trabalho com a matéria, a Sombra, o feminino e os opostos.",
        "Porque os tratados alquímicos eram traduções literais da teoria freudiana das pulsões na Idade Média."
      ],
      correctIndex: 2,
      explanation: "Jung (OC, Vol. 12) descobriu na alquimia o elo histórico compensatório da cultura ocidental: ao trabalhar a matéria desprezada ('prima materia'), o feminino (Luna/Soror) e a Sombra (Nigredo), os alquimistas investigaram sob forma projetada exatamente o dinamismo do inconsciente que a Psicologia Analítica viria a abordar psicologicamente."
    },
    {
      id: "jung-teoria-simbolos-e32",
      difficulty: "dificil",
      question: "Na análise crítica contemporânea de Roderick Main ('Revelations of Chance', 2007) sobre a sincronicidade na clínica, qual é o valor terapêutico legítimo de uma experiência sincronística quando elaborada sem misticismo ingênuo?",
      options: [
        "Fornecer garantias mágicas de que o paciente nunca mais enfrentará perdas, doenças ou dilemas.",
        "Dispensar o trabalho ético com complexos e transferência, delegando escolhas a sinais externos.",
        "Provar objetivamente ao paciente que seu Ego possui poderes paranormais sobre eventos físicos.",
        "Flexibilizar racionalismos rígidos e mobilizar atenção simbólica para decisões conscientes."
      ],
      correctIndex: 3,
      explanation: "Roderick Main (2007) e Joseph Cambray (2002) ressaltam que o valor clínico da sincronicidade não está em alimentar superstição ou delegar decisões ao acaso, mas na sua potência simbólica de despertar assombro, romper couraças defensivas e engajar o Ego com maior profundidade ética no próprio processo de vida."
    }
  ]);

  // =========================================================================
  // 5. ESCOLAS PÓS-JUNGUIANAS (+20 perguntas: 7F / 7M / 6D)
  // =========================================================================
  add("jung-teoria-posjung", [
    {
      id: "jung-teoria-posjung-e01",
      difficulty: "facil",
      question: "No Brasil, qual psiquiatra revolucionou o cuidado em saúde mental a partir de 1946 no Centro Psiquiátrico do Engenho de Dentro (RJ), fundando o Museu de Imagens do Inconsciente?",
      options: [
        "Nise da Silveira, integrando Jung à expressão plástica, ao afeto catalisador e à luta antimanicomial.",
        "Jolande Jacobi, que inaugurou no Rio de Janeiro o primeiro laboratório de associação de palavras.",
        "Dora Kalff, que introduziu no Engenho de Dentro a meditação silenciosa sem materiais expressivos.",
        "Marie-Louise von Franz, que residiu no Brasil nos anos 1950 para traduzir tratados alquímicos antigos."
      ],
      correctIndex: 0,
      explanation: "Nise da Silveira (1905–1999) recusou-se a aplicar eletrochoque, lobotomia e coma insulínico, transformando a Seção de Terapêutica Ocupacional do Engenho de Dentro em espaço criativo de pintura e modelagem. Em 1952 fundou o Museu de Imagens do Inconsciente e, em 1956, a Casa das Palmeiras — marco histórico da psicologia analítica e da saúde mental brasileira."
    },
    {
      id: "jung-teoria-posjung-e02",
      difficulty: "facil",
      question: "Em 1954, Nise da Silveira escreveu a Carl Gustav Jung enviando fotografias de pinturas circulares simétricas feitas por pacientes esquizofrênicos no Rio de Janeiro. Qual foi a reação marcante de Jung?",
      options: [
        "Desaconselhou o uso de pintura com psicóticos por considerar perigoso estimular imagens arquetípicas.",
        "Reconheceu mandalas autocurativas do Self e incentivou a pesquisa mitológica dessas obras.",
        "Afirmou que as pinturas refletiam apenas cópias de ilustrações escolares sem vínculo inconsciente.",
        "Sugeriu interromper os ateliês expressivos para priorizar apenas o teste de associação de palavras."
      ],
      correctIndex: 1,
      explanation: "Impressionado com as mandalas pintadas por pacientes sem qualquer instrução sobre simbolismo oriental, Jung respondeu entusiasticamente a Nise da Silveira, orientando-a a estudar mitologia comparada e convidando-a a expor o acervo no II Congresso Internacional de Psiquiatria em Zurique (1957), conforme registrado em 'Imagens do Inconsciente' (1981)."
    },
    {
      id: "jung-teoria-posjung-e03",
      difficulty: "facil",
      question: "Na prática clínica de Nise da Silveira no Engenho de Dentro e na Casa das Palmeiras, o que designava o conceito de 'afeto catalisador'?",
      options: [
        "A neutralidade distante e impessoal mantida pela equipe para evitar vínculos com pacientes graves.",
        "A prescrição combinada de psicofármacos em altas doses para acelerar o fim das alucinações.",
        "Presença afetiva empática (incluindo animais coterapeutas) que facilita a reorganização psíquica.",
        "A interpretação intelectual imediata de cada pintura logo após o encerramento da oficina plástica."
      ],
      correctIndex: 2,
      explanation: "Em 'O Mundo das Imagens' (1992) e 'Gatos, a Emoção de Lidar', Nise da Silveira mostrou que a técnica expressiva sozinha não basta: o vínculo afetivo genuíno e não invasivo — o 'afeto catalisador', incluindo sua pioneira introdução de cães e gatos como coterapeutas — reata pontes com a realidade e desperta forças autocurativas da psique."
    },
    {
      id: "jung-teoria-posjung-e04",
      difficulty: "facil",
      question: "Qual analista pós-junguiana suíça, discípula de Jung, sistematizou a Terapia do Jogo de Areia ('Sandplay Therapy') combinando a Psicologia Analítica com a 'Técnica do Mundo' de Margaret Lowenfeld?",
      options: [
        "Aniela Jaffé, que utilizava a caixa de areia apenas na documentação biográfica de pacientes idosos.",
        "Polly Young-Eisendrath, que substituiu o trabalho com imagens simbólicas por debates verbais breves.",
        "Verena Kast, que empregava o jogo de areia exclusivamente para avaliar funções tipológicas laborais.",
        "Dora Kalff, concebendo o Sandplay como espaço livre e protegido para constelar símbolos do Self."
      ],
      correctIndex: 3,
      explanation: "Dora Kalff ('Sandplay: A Psychotherapeutic Approach to the Psyche', 1980) integrou a 'Técnica do Mundo' de Margaret Lowenfeld, a teoria junguiana da individuação e o zen-budismo. Ao oferecer um espaço livre e protegido com areia seca/molhada e miniaturas, o Sandplay permite a expressão não verbal de conteúdos profundos e a ativação da função transcendente."
    },
    {
      id: "jung-teoria-posjung-e05",
      difficulty: "facil",
      question: "Na Escola Clássica pós-junguiana, qual obra célebre de Marie-Louise von Franz (1970) analisou psicologicamente o arquétipo do 'eterno jovem' tomando como estudo clássico o livro 'O Pequeno Príncipe', de Saint-Exupéry?",
      options: [
        "'Puer Aeternus', examinando a dificuldade de compromissos reais e o refúgio na vida provisória.",
        "'The Self and Autism', investigando as defesas primárias do Self frente a falhas ambientais precoces.",
        "'Re-Visioning Psychology', propondo descentralizar o Self em favor de uma psicologia politeísta.",
        "'Jung and the Post-Jungians', classificando as três escolas contemporâneas da Psicologia Analítica."
      ],
      correctIndex: 0,
      explanation: "Em 'Puer Aeternus' (1970), Marie-Louise von Franz realizou uma análise magistral do arquétipo do eterno jovem (associado frequentemente a um complexo materno forte), mostrando como o medo de ficar 'preso' em escolhas reais leva à 'vida provisória' — cuja cura, segundo Jung e von Franz, passa pelo trabalho concreto e encarnado no tempo."
    },
    {
      id: "jung-teoria-posjung-e06",
      difficulty: "facil",
      question: "Qual inovação teórica de Michael Fordham, fundador da Escola Desenvolvimentista de Londres, rompeu diretamente com a ênfase clássica de que a individuação seria fenômeno restrito à segunda metade da vida?",
      options: [
        "A tese de que o Self inexiste na clínica, devendo ser substituído pela pluralidade imaginal poética.",
        "Demonstrar que a individuação começa na infância via Self primário, deintegração e reintegração.",
        "A proposta de restringir a análise infantil exclusivamente à leitura simbólica de tratados alquímicos.",
        "A recusa da análise da transferência em favor da amplificação mitológica espontânea com crianças."
      ],
      correctIndex: 1,
      explanation: "Michael Fordham ('Children as Individuals', 1969) provou clinicamente que crianças pequenas já vivenciam processos genuínos de individuação: partindo de um Self primário integrado, o bebê deintegra-se em direção aos cuidadores e reintegra as experiências, construindo progressivamente o Ego e o mundo simbólico."
    },
    {
      id: "jung-teoria-posjung-e07",
      difficulty: "facil",
      question: "Na Psicologia Arquetípica de James Hillman (1982, 1992), o conceito neoplatônico de 'Anima Mundi' (Alma do Mundo) amplia o alcance da psicologia para além do consultório privado ao afirmar que:",
      options: [
        "Apenas a mente individual encerrada dentro do crânio humano possui interioridade e valor psicológico.",
        "A psicoterapia deve ignorar cidades, arquitetura, ecologia e política para focar em sonhos privados.",
        "Coisas, cidades e cultura também têm alma, ligando o sofrimento individual ao mal-estar do mundo.",
        "O conceito de inconsciente coletivo limita-se estritamente às lembranças biográficas da família."
      ],
      correctIndex: 2,
      explanation: "Em 'Anima Mundi: o retorno da alma ao mundo' (1982) e no diálogo com Michael Ventura ('Cem Anos de Psicoterapia e o Mundo Está Cada Vez Pior', 1992), James Hillman criticou o encerramento narcísico da terapia no 'eu interior', convocando a psicologia a responder esteticamente às feridas das cidades, da ecologia e da vida pública."
    },
    {
      id: "jung-teoria-posjung-e08",
      difficulty: "medio",
      question: "Na distinção prática de setting analítico mapeada por Andrew Samuels (1985), qual contraste costuma diferenciar o enquadre típico da Escola Desenvolvimentista (Londres) do enquadre da Escola Clássica (Zurique)?",
      options: [
        "Londres proíbe o uso de divã e prioriza sessões quinzenais; Zurique exige cinco sessões no divã.",
        "Londres recusa interpretar sonhos; Zurique proíbe discutir a relação entre paciente e analista.",
        "Ambas adotam exatamente a mesma frequência semanal e idêntico manejo técnico da regressão infantil.",
        "Londres usa maior frequência e foco transferencial; Zurique privilegia face a face e o simbólico."
      ],
      correctIndex: 3,
      explanation: "Samuels ('Jung and the Post-Jungians', 1985) documentou diferenças claras de prática clínica: influenciada pela psicanálise britânica, a Escola Desenvolvimentista trabalha frequentemente com alta frequência, uso eventual do divã e análise rigorosa da transferência infantil; já a Escola Clássica privilegia o diálogo face a face, amplificação e imaginação ativa."
    },
    {
      id: "jung-teoria-posjung-e09",
      difficulty: "medio",
      question: "Em 'Archetype, Attachment, Analysis' (2003), a analista pós-junguiana britânica Jean Knox (vertente desenvolvimentista) articulou Psicologia Analítica, teoria do apego e ciência cognitiva. Como ela reconceitua os arquétipos?",
      options: [
        "Como 'image schemas' emergentes formados na interação precoce cérebro–ambiente, sem inatismo rígido.",
        "Como memórias visuais hereditárias prontas gravadas de forma imutável no DNA antes do nascimento.",
        "Como invenções estritamente literárias da Grécia Antiga sem base no desenvolvimento precoce humano.",
        "Como figuras politeístas autônomas inteiramente independentes da relação de apego com cuidadores."
      ],
      correctIndex: 0,
      explanation: "Jean Knox (2003) ofereceu uma das atualizações mais respeitadas da teoria arquetípica contemporânea: apoiada na neurociência desenvolvimental e na linguística cognitiva (Lakoff/Johnson), argumentou que arquétipos não são módulos genéticos prontos, mas 'image schemas' emergentes (como continente, caminho, vínculo) co-construídos na interação precoce de apego."
    },
    {
      id: "jung-teoria-posjung-e10",
      difficulty: "medio",
      question: "Em 'O Código do Ser' ('The Soul's Code', 1996), James Hillman propôs a chamada 'teoria da bolota' (acorn theory) em crítica direta às explicações estritamente deterministas da infância. Qual ideia central essa metáfora defende?",
      options: [
        "Que o caráter humano é moldado em 100% por condicionamentos parentais lineares nos primeiros anos.",
        "Que cada pessoa nasce com uma imagem singular ('daimon') que chama à realização desde cedo.",
        "Que o desenvolvimento adulto segue uma escada biológica uniforme e previsível igual para todos.",
        "Que a biografia pessoal deve ser explicada unicamente pela herança genética sem dimensão imaginal."
      ],
      correctIndex: 1,
      explanation: "Criticando a 'falácia parental' e o determinismo desenvolvimentista linear, Hillman (1996) resgatou o mito de Er (Platão) na teoria da bolota: há um padrão singular ('daimon') que orienta a vida de modo teleológico e estético, convidando a escutar os sinais precoces de destino para além de causas meramente traumáticas."
    },
    {
      id: "jung-teoria-posjung-e11",
      difficulty: "medio",
      question: "No trabalho de Nise da Silveira com séries de pinturas no Museu de Imagens do Inconsciente (como Fernando Diniz, Adelina Gomes e Carlos Pertuis), qual princípio metodológico fundamental guiou sua leitura clínica?",
      options: [
        "Usar a pintura apenas como teste diagnóstico pontual de aplicação única para confirmar laudos.",
        "Avaliar as obras exclusivamente pelo virtuosismo estético acadêmico descartando traços simples.",
        "Acompanhar séries longitudinais ligadas à biografia, aos afetos e a mitos, revelando reorganização.",
        "Solicitar que os pacientes copiassem gravuras clássicas europeias para treinar coordenação motora."
      ],
      correctIndex: 2,
      explanation: "Em 'Imagens do Inconsciente' (1981), Nise da Silveira demonstrou que um quadro isolado diz pouco, mas a série longitudinal (como os gatos de Fernando Diniz ou as metamorfoses de Adelina Gomes em flor) narra com precisão o drama interno do sujeito e suas tentativas de reconstruir o eixo Ego–Self em meio à esquizofrenia."
    },
    {
      id: "jung-teoria-posjung-e12",
      difficulty: "medio",
      question: "No livro 'The Political Psyche' (1993), Andrew Samuels — além de historiador das escolas pós-junguianas — desenvolveu uma vertente inovadora da Psicologia Analítica. Qual é seu foco principal?",
      options: [
        "Retirar completamente a psicologia analítica de debates públicos para preservar pureza clínica.",
        "Aplicar testes tipológicos padronizados exclusivamente à seleção de candidatos parlamentares.",
        "Reduzir conflitos políticos e econômicos a traumas individuais sem examinar estruturas culturais.",
        "Articular política e clínica com pluralismo, revisando gênero, paternidade e subjetividade pública."
      ],
      correctIndex: 3,
      explanation: "Andrew Samuels ('The Political Psyche', 1993; 'Politics on the Couch', 2001) ampliou a herança junguiana para o campo sociopolítico e o pluralismo clínico, introduzindo debates sobre o 'pai suficientemente bom', identidade de gênero não essencialista, racismo e a escuta da subjetividade política dentro do consultório."
    },
    {
      id: "jung-teoria-posjung-e13",
      difficulty: "medio",
      question: "Em 'Re-Visioning Psychology' (1975), James Hillman estruturou a Psicologia Arquetípica em quatro movimentos fundamentais. Além de 'personificar', 'patologizar' e 'psicologizar' (ver através), qual é o quarto movimento?",
      options: [
        "Desumanizar (dehumanizing): relativizar o antropocentrismo egoico frente à autonomia da alma.",
        "Diagnosticar (diagnosing): enquadrar todas as imagens da alma nos critérios psiquiátricos formais.",
        "Desenvolver (developing): organizar a maturação em etapas lineares sucessivas da infância à velhice.",
        "Moralizar (moralizing): submeter cada figura onírica a julgamento normativo para eliminar impulsos."
      ],
      correctIndex: 0,
      explanation: "Os quatro capítulos centrais de 'Re-Visioning Psychology' (1975) são Personifying, Pathologizing, Psychologizing e Dehumanizing. Por 'desumanizar', Hillman não propõe crueldade, mas retirar o Ego humano do centro narcísico absoluto ('não sou eu que faço a alma; a alma e o mundo imaginam através de mim')."
    },
    {
      id: "jung-teoria-posjung-e14",
      difficulty: "medio",
      question: "Qual distinção clínica central a Escola Clássica (exemplificada por Jolande Jacobi e Edward Edinger) preserva diante das propostas pós-junguianas de Michael Fordham e James Hillman?",
      options: [
        "Rejeita o conceito de inconsciente coletivo em favor de uma psicologia estritamente comportamental.",
        "Mantém o Self como eixo teleológico da individuação, com sonhos, amplificação e imaginação ativa.",
        "Proíbe o uso de mitologia comparada na compreensão de sonhos adultos dentro do consultório.",
        "Substitui a teoria dos complexos exclusivamente pelas posições esquizoparanoide e depressiva."
      ],
      correctIndex: 1,
      explanation: "Como mapeou Andrew Samuels (1985), a Escola Clássica mantém maior continuidade com a arquitetura original de Jung: o Self como centro teleológico de totalidade, a individuação como eixo norteador e o diálogo simbólico (sonhos, amplificação, alquimia, imaginação ativa) como coração da clínica."
    },
    {
      id: "jung-teoria-posjung-e15",
      difficulty: "dificil",
      question: "Na Escola Desenvolvimentista de Londres, o conceito de contratransferência foi aprofundado por Michael Fordham (1969) e sucessores como Hester Solomon. Qual risco clínico Fordham apontou na chamada 'contratransferência ilusória'?",
      options: [
        "Que ela expressa sempre empatia deintegrativa autêntica e deve ser comunicada logo ao paciente.",
        "Que ela ocorre exclusivamente quando o analista utiliza o método do Sandplay com crianças pequenas.",
        "Que complexos não elaborados do próprio analista distorcem o campo e exigem análise ou supervisão.",
        "Que ela elimina totalmente a possibilidade de transferência negativa no decorrer da psicoterapia."
      ],
      correctIndex: 2,
      explanation: "Em 'Technique and Counter-Transference' (1969), Fordham traçou uma fronteira rigorosa: enquanto a contratransferência sintônica brota da deintegração receptiva do analista em ressonância real com o inconsciente do paciente, a contratransferência ilusória nasce de núcleos neuróticos não analisados do clínico — devendo ser distinguida com disciplina ética."
    },
    {
      id: "jung-teoria-posjung-e16",
      difficulty: "dificil",
      question: "Qual crítica incisiva James Hillman dirigiu à Escola Desenvolvimentista (Fordham e a tradição psicanalítica infantil) ao denunciar o que chamou de 'falácia desenvolvimentista' (developmental fallacy)?",
      options: [
        "Criticou a Escola de Londres por não atribuir peso suficiente aos traumas do primeiro ano de vida.",
        "Criticou o uso da imaginação e da mitologia grega na análise infantil conduzida pelos londrinos.",
        "Afirmou que crianças pequenas são incapazes de sonhar ou de experimentar imagens arquetípicas vivas.",
        "Alertou que reduzir tudo a causas infantis e metas lineares literaliza a psique e o arquétipo da Criança."
      ],
      correctIndex: 3,
      explanation: "Hillman ('Healing Fiction'; 'Loose Ends'; 'Re-Visioning Psychology') polemizou frontalmente com o desenvolvimentismo: para ele, a 'criança' nos sonhos e sintomas não é apenas o bebê histórico do passado, mas uma presença imaginal atual. Reduzir a alma a uma narrativa causal 'do bebê ao adulto maduro' aprisiona a psicologia num literalismo temporal."
    },
    {
      id: "jung-teoria-posjung-e17",
      difficulty: "dificil",
      question: "Em contrapartida, qual crítica recorrente analistas desenvolvimentistas (como Michael Fordham e Andrew Samuels) formularam à Psicologia Arquetípica de James Hillman?",
      options: [
        "Descentralizar o Self e relegar enquadre transferencial e história precoce fragiliza casos graves.",
        "Hillman enfatizou excessivamente o uso do divã cinco vezes por semana e a identificação projetiva.",
        "Hillman reduziu toda a obra de Jung à mensuração psicométrica estatística de traços fatoriais.",
        "A Escola Arquetípica proibiu o trabalho com mitologia grega e metáforas poéticas em consultório."
      ],
      correctIndex: 0,
      explanation: "No debate pós-junguiano documentado por Andrew Samuels (1985), os críticos desenvolvimentistas reconhecem o brilho estético e cultural de Hillman, mas advertem que prescindir de teoria do desenvolvimento, continência transferencial e noção estruturante de Self limita o alcance clínico em transtornos graves de apego, trauma precoce ou fronteiriços."
    },
    {
      id: "jung-teoria-posjung-e18",
      difficulty: "dificil",
      question: "Na atualização da taxonomia das escolas pós-junguianas feita posteriormente por Andrew Samuels (1998, 2008), por que ele passou a incluir também categorias como 'fundamentalistas' e 'integrativos/fusionistas'?",
      options: [
        "Para declarar que todas as vertentes haviam se unificado em uma única doutrina rígida mundial.",
        "Para captar a prática atual, com grupos ortodoxos e muitos analistas integrando clínica e símbolo.",
        "Para expulsar a Escola Desenvolvimentista de Londres do campo internacional da Psicologia Analítica.",
        "Para substituir o nome de Carl Gustav Jung pelo de James Hillman nos institutos de formação."
      ],
      correctIndex: 1,
      explanation: "Revendo sua célebre taxonomia de 1985, Andrew Samuels (1998, 2008) notou que a Psicologia Arquetípica havia migrado em grande parte para a cultura/academia enquanto, na clínica, proliferavam abordagens integrativas (combinando escuta simbólica clássica, atenção desenvolvimentista à transferência e sensibilidade sociopolítica) ao lado de núcleos estritamente ortodoxos."
    },
    {
      id: "jung-teoria-posjung-e19",
      difficulty: "dificil",
      question: "Ao comparar o legado brasileiro de Nise da Silveira com o panorama internacional pós-junguiano, qual traço torna sua contribuição singular e precursora?",
      options: [
        "A aplicação pioneira de protocolos estritamente verbais em consultórios privados no Rio de Janeiro.",
        "A adesão acrítica ao modelo manicomial clássico combinada à amplificação erudita de textos latinos.",
        "Articular imagens do inconsciente, luta antimanicomial, animais coterapeutas, Espinosa e Artaud.",
        "A rejeição do conceito junguiano de Self e de mandalas em favor de técnicas comportamentais."
      ],
      correctIndex: 2,
      explanation: "Nise da Silveira construiu uma síntese profundamente original e enraizada na realidade pública brasileira: uniu o respeito junguiano às imagens do inconsciente (mandalas, séries míticas) à filosofia dos afetos de Baruch Espinosa, à leitura sensível de Antonin Artaud e à luta radical pela humanização do cuidado em saúde mental — antecipando debates da reforma psiquiátrica."
    },
    {
      id: "jung-teoria-posjung-e20",
      difficulty: "dificil",
      question: "Na vertente contemporânea pós-junguiana conhecida como 'Psicologia como Disciplina da Interioridade', o analista alemão Wolfgang Giegerich propôs uma revisão radical de Jung e Hillman. Qual crítica central ele dirige ao foco exclusivo nas 'imagens'?",
      options: [
        "Propõe abandonar o estudo da alma para aderir integralmente ao cognitivismo experimental atual.",
        "Defende que apenas o Sandplay e a pintura expressiva dão acesso à verdade da psique moderna.",
        "Sustenta que a mitologia grega antiga deve ser restaurada literalmente na vida cotidiana atual.",
        "Defende passar do imaginal à 'vida lógica da alma' (dialética), criticando nostalgias pré-modernas."
      ],
      correctIndex: 3,
      explanation: "Wolfgang Giegerich ('The Soul's Logical Life', 1998) representa uma das vozes mais provocadoras do pós-junguianismo contemporâneo: dialogando com Hegel, sustenta que ater-se apenas a imagens arcaicas pode tornar-se nostalgia pré-moderna, exigindo pensar dialeticamente a condição histórica atual da psique — o que gerou intenso debate com a escola arquetípica e a clássica."
    }
  ]);

  // =========================================================================
  // 6. SOMBRA & PROJEÇÕES NAS RELAÇÕES (+20 perguntas: 7F / 7M / 6D)
  // =========================================================================
  add("jung-problema-sombra", [
    {
      id: "jung-problema-sombra-e01",
      difficulty: "facil",
      question: "No estudo clássico 'Projeção e Recolhimento na Psicologia de C. G. Jung' (1980), Marie-Louise von Franz explica que quase toda projeção da Sombra precisa de um 'gancho' (hook) no outro. O que significa esse conceito?",
      options: [
        "Um pequeno traço real no outro onde nossa carga inconsciente exagerada consegue se engatar.",
        "A certeza objetiva de que o outro possui integralmente a maldade que nossa raiva lhe atribui.",
        "Uma manipulação deliberada e consciente usada pelo outro para provocar nossa irritação diária.",
        "A ausência completa de qualquer característica perceptível no outro, virando alucinação pura."
      ],
      correctIndex: 0,
      explanation: "Marie-Louise von Franz (1980) esclareceu com precisão clínica que a projeção psicológica raramente ocorre 'no vazio': ela se pendura em um pequeno gancho real (um gesto, tom de voz ou falha menor do outro) e o amplifica desproporcionalmente com conteúdos da nossa própria Sombra."
    },
    {
      id: "jung-problema-sombra-e02",
      difficulty: "facil",
      question: "Em 'A Chave do Reino Interior' ('Owning Your Own Shadow', 1991), Robert A. Johnson utiliza a metáfora do 'longo saco negro que arrastamos atrás de nós' para explicar a Sombra pessoal. Como esse 'saco' se enche na infância?",
      options: [
        "Exclusivamente com impulsos criminosos genéticos que jamais poderiam ter uso construtivo algum.",
        "Com emoções e vitalidades desaprovadas pela família e cultura para sermos aceitos e amados.",
        "Somente com memórias escolares esquecidas que não exercem nenhum efeito sobre vínculos adultos.",
        "Apenas em crianças que sofreram negligência severa, permanecendo vazio em famílias afetuosas."
      ],
      correctIndex: 1,
      explanation: "Robert A. Johnson (1991) mostrou didaticamente que toda socialização — mesmo em famílias bem-intencionadas — exige colocar no 'saco da Sombra' aquilo que não cabe na Persona aceita (como raiva, assertividade, egoísmo saudável, sensibilidade ou espontaneidade). Na vida adulta, esse saco pesado cobra espaço nas nossas relações até ser aberto com consciência."
    },
    {
      id: "jung-problema-sombra-e03",
      difficulty: "facil",
      question: "Uma amiga que se apresenta como 'inteiramente altruísta e sem necessidades próprias' solta comentários ácidos e cobra gratidão silenciosa quando ninguém adivinha seus desejos. À luz de Jung (OC, Vol. 7/2 e 9/2), essa incoerência ilustra:",
      options: [
        "Integração plena da generosidade ética livre de qualquer ambivalência afetiva ou conflito interno.",
        "Retirada madura de projeções sombrias em favor da assertividade direta nas relações de amizade.",
        "Retorno passivo-agressivo de necessidades legítimas banidas da Persona 'boazinha' para a Sombra.",
        "Ausência de conflito sombrio, tratando-se apenas de estilo extrovertido de comunicação cotidiano."
      ],
      correctIndex: 2,
      explanation: "Quando a Persona exige ser 'inteiramente abnegada', necessidades normais de limite, descanso e reciprocidade são empurradas para a Sombra (Jung, OC Vol. 7/2 e 9/2). Sem espaço consciente, emergem disfarçadas de ressentimento, vitimização e cobranças indiretas que desgastam os vínculos."
    },
    {
      id: "jung-problema-sombra-e04",
      difficulty: "facil",
      question: "No trabalho ético de 'retirar projeções da Sombra' em um relacionamento difícil, qual distinção protege o paciente de cair em autossabotagem ou permissividade diante de maus-tratos reais?",
      options: [
        "Retirar projeções obriga o sujeito a concluir que toda agressão alheia é mera imaginação própria.",
        "Retirar projeções significa aceitar calado abusos recorrentes para demonstrar evolução espiritual.",
        "Retirar projeções exige romper laços com todas as pessoas sem examinar a própria reatividade.",
        "Assumir a própria carga amplificada sem negar desrespeitos concretos que exigem limites firmes."
      ],
      correctIndex: 3,
      explanation: "A clínica junguiana ética (Jung, OC Vol. 9/2; Zweig & Abrams, 1991) desfaz uma distorção perigosa: reconhecer a própria Sombra jamais anula a realidade objetiva de uma violência, traição ou abuso. Pelo contrário, enxergar claro sem a névoa da projeção fortalece limites firmes e protetivos."
    },
    {
      id: "jung-problema-sombra-e05",
      difficulty: "facil",
      question: "Na psicologia analítica pós-junguiana (Verena Kast; Robert A. Johnson), por que a emoção desconfortável da 'inveja' nas relações pode funcionar como uma bússola preciosa no trabalho com a Sombra Dourada?",
      options: [
        "Porque sinaliza talentos, liberdades ou desejos reprimidos em nós prontos para serem assumidos.",
        "Porque confirma definitivamente que somos inferiores aos outros e devemos desistir de criar.",
        "Porque incentiva sabotar o sucesso alheio como forma legítima de equilibrar a energia coletiva.",
        "Porque demonstra que a Persona já atingiu totalidade absoluta e não tem mais nada a desenvolver."
      ],
      correctIndex: 0,
      explanation: "Autores pós-junguianos como Verena Kast e Robert A. Johnson mostram que, em vez de ser apenas condenada moralmente ou atuada de modo destrutivo, a inveja examinada em análise aponta diretamente para a Sombra Dourada: invejamos com mais força justamente aquilo que também pulsa como potencial adormecido em nossa própria psique."
    },
    {
      id: "jung-problema-sombra-e06",
      difficulty: "facil",
      question: "Em um casamento, André assume o papel de 'o racional e calmo', enquanto Bruna explode de raiva e leva a fama de 'desequilibrada'. Na leitura junguiana das projeções relacionais, essa polarização frequentemente revela:",
      options: [
        "Prova objetiva de que André eliminou por completo a emoção da raiva de sua natureza humana.",
        "Colusão de Sombra: André delega sua raiva a Bruna e ela projeta nele sua calma e firmeza.",
        "Um sinal de equilíbrio conjugal perfeito baseado na complementaridade estática das Personas.",
        "Uma coincidência externa sem qualquer comunicação inconsciente relevante entre os parceiros."
      ],
      correctIndex: 1,
      explanation: "Em vínculos íntimos, casais frequentemente estabelecem pactos inconscientes de divisão de Sombra (Jung, OC Vol. 17; Zweig & Abrams, 1991): cada um encarna o que o outro rejeita em si. Quando André começa a assumir sua própria irritação com clareza e Bruna recupera sua ponderação, a polarização destrutiva cede lugar à parceria madura."
    },
    {
      id: "jung-problema-sombra-e07",
      difficulty: "facil",
      question: "Em uma empresa cuja cultura oficial exige 'otimismo ininterrupto e sorriso constante', proliferam fofocas nos bastidores, sabotagens silenciosas e adoecimento por exaustão. Na análise junguiana, esse fenômeno ilustra:",
      options: [
        "A eficácia plena da positividade rígida na erradicação definitiva dos conflitos no trabalho.",
        "A ausência de inconsciente coletivo em ambientes corporativos modernos orientados por metas.",
        "A 'Sombra institucional': proibir limites e críticas faz o reprimido irromper clandestinamente.",
        "Um indicador de que os funcionários precisam reforçar ainda mais a Persona sorridente diária."
      ],
      correctIndex: 2,
      explanation: "Assim como nos indivíduos, grupos e instituições possuem Persona e Sombra (Zweig & Abrams, 1991; Jung, OC Vol. 10). Culturas de 'positividade tóxica' ou perfeição irrealista banem críticas legítimas, fadiga e divergências — que retornam na Sombra organizacional como cinismo, fofoca, assédio velado e burnout."
    },
    {
      id: "jung-problema-sombra-e08",
      difficulty: "medio",
      question: "Em 'Projeção e Recolhimento' (1980), Marie-Louise von Franz sistematizou cinco estágios para retirar uma projeção arraigada. Qual alternativa descreve fielmente o início e o desfecho desse percurso?",
      options: [
        "Inicia-se com reconhecimento imediato do próprio erro e termina na condenação moral do outro.",
        "Inicia-se com isolamento social voluntário e encerra-se com a extinção biológica da reatividade.",
        "Inicia-se com análise mitológica abstrata e termina no reforçamento rígido da Persona anterior.",
        "Vai da convicção ingênua de que o traço é só do outro até reconhecê-lo e integrá-lo em si."
      ],
      correctIndex: 3,
      explanation: "Marie-Louise von Franz (1980) mapeou a retirada de projeções em cinco passos: 1) identificação total (o outro É o vilão/anjo); 2) primeiros choques entre a imagem projetada e o comportamento real do outro; 3) julgamento moral crítico e desilusão; 4) percepção de que se tratava de projeção própria; 5) busca e assimilação da fonte interna desse conteúdo na própria psique."
    },
    {
      id: "jung-problema-sombra-e09",
      difficulty: "medio",
      question: "No clássico pós-junguiano 'O Complexo do Bode Expiatório' (1986), Sylvia Brinton Perera investigou a dinâmica relacional desse padrão sombrio. O que caracteriza quem se identifica com o papel de bode expiatório?",
      options: [
        "Internaliza projeções sombrias do grupo, vivendo culpa crônica e assumindo pesos que não são seus.",
        "Possui Persona rigidamente impecável e nunca se sente culpado pelos conflitos familiares ao redor.",
        "Consegue retirar projeções com facilidade imediata sem atravessar nenhum sofrimento relacional.",
        "Atua apenas como observador neutro nos conflitos institucionais sem receber cargas emocionais."
      ],
      correctIndex: 0,
      explanation: "Sylvia Brinton Perera ('The Scapegoat Complex', 1986) analisou ambos os lados do ritual arquetípico do bode expiatório: famílias e grupos defensivos despejam sua Sombra sobre um membro mais sensível ou diferente, e esse sujeito acaba estruturando um complexo de culpa e exílio — cuja cura exige devolver conscientemente o que não lhe pertence."
    },
    {
      id: "jung-problema-sombra-e10",
      difficulty: "medio",
      question: "Qual mecanismo relacional explica por que discussões aparentemente triviais entre colegas ou cônjuges escalam em segundos para ataques ferozes e bloqueio mútuo de escuta (Jung, OC Vol. 8/2)?",
      options: [
        "A ativação simultânea da função transcendente elevando imediatamente o diálogo a plano criativo.",
        "Constelação cruzada: o complexo ativado em um dispara o do outro, eclipsando ambos os Egos.",
        "A aplicação consciente e ordenada de amplificação simbólica durante uma conversa cotidiana.",
        "O esgotamento temporário da memória semântica causado por excesso de serenidade emocional."
      ],
      correctIndex: 1,
      explanation: "Na dinâmica interpessoal dos complexos (Jung, OC Vol. 8/2; Kast, 1997), quando um complexo assume o comando do Ego de uma pessoa, seu tom e defesa frequentemente acertam o ponto vulnerável do outro, constelando o complexo recíproco. Naquele instante, 'dois complexos brigam entre si' enquanto os Egos adultos ficam provisoriamente eclipsados."
    },
    {
      id: "jung-problema-sombra-e11",
      difficulty: "medio",
      question: "Em 'Psicologia Profunda e uma Nova Ética' (1949), Erich Neumann — com prefácio de C. G. Jung — contrapôs a 'Velha Ética' à 'Nova Ética' no trato com a Sombra. Qual é a diferença fundamental entre ambas?",
      options: [
        "A Velha Ética libera impulsos sem freios; a Nova Ética propõe retomar a repressão severa da raiva.",
        "A Velha Ética aplica-se apenas a sonhos individuais; a Nova Ética aplica-se só à clínica infantil.",
        "A Velha reprime e projeta o mal em inimigos; a Nova assume a própria Sombra para poupar o coletivo.",
        "Não há divergência prática, pois Neumann concluiu que a Sombra coletiva independe dos indivíduos."
      ],
      correctIndex: 2,
      explanation: "Escrito logo após os horrores da Segunda Guerra Mundial, o livro de Erich Neumann (1949) mostrou que a 'Velha Ética' da repressão e do perfeccionismo moral produziu catástrofes ao despejar a Sombra negada sobre bodes expiatórios. A 'Nova Ética' convoca cada pessoa a carregar conscientemente o peso da própria Sombra, reduzindo a violência coletiva."
    },
    {
      id: "jung-problema-sombra-e12",
      difficulty: "medio",
      question: "Mateus idealiza seu mentor profissional como infalível e anula suas próprias opiniões; quando o mentor comete um erro comum, Mateus cai em decepção e raiva intensas. Na clínica da Sombra, essa oscilação revela:",
      options: [
        "Avaliação madura e realista baseada na função Sensação diferenciada desde o início do vínculo.",
        "Ausência de projeção, visto que apenas defeitos negativos podem ser projetados sobre outras pessoas.",
        "Conquista estável da individuação profissional mediada pelo arquétipo clássico do Curador Ferido.",
        "Projeção da Sombra Dourada (autoridade própria), criando idolatria frágil que desaba em mágoa."
      ],
      correctIndex: 3,
      explanation: "A projeção da Sombra Dourada (Zweig & Abrams, 1991; Johnson, 1991) cria vínculos de dependência e idolatria instáveis: ao depositar no mentor toda a própria potência e autoridade, Mateus empobrece a si mesmo e exige implicitamente que o outro seja perfeito. Retirar essa projeção devolve a Mateus sua autonomia e permite ver o mentor como ser humano real."
    },
    {
      id: "jung-problema-sombra-e13",
      difficulty: "medio",
      question: "No fenômeno da polarização extrema nas redes sociais e na política contemporânea, como a teoria junguiana da Sombra Coletiva (Jung, OC Vol. 10; Samuels, 1993) explica a sedução moral da indignação permanente contra o 'outro lado'?",
      options: [
        "Demonizar um inimigo alivia a tensão interna e poupa o sujeito de encarar sua própria intolerância.",
        "O debate polarizado nas redes sociais funciona como método coletivo eficaz de retirar projeções.",
        "A Sombra Coletiva atua só em sociedades antigas, tendo perdido força nos ambientes digitais atuais.",
        "A demonização do adversário expressa a atuação madura e equilibrada da função Sentimento."
      ],
      correctIndex: 0,
      explanation: "Jung (OC, Vol. 10) advertiu que nada une tão rapidamente um grupo quanto um inimigo comum sobre o qual despejar a Sombra coletiva. Nas bolhas digitais, a 'superioridade moral' gera prazer narcísico imediato enquanto oculta a própria agressividade e impede o diálogo democrático maduro."
    },
    {
      id: "jung-problema-sombra-e14",
      difficulty: "medio",
      question: "Em sessão, um analisando admite envergonhado o desejo secreto de que seu irmão mais bem-sucedido fracasse num concurso — e logo se chama de 'monstro'. Qual manejo clínico favorece a integração ética dessa Sombra?",
      options: [
        "Incentivar o analisando a sabotar o irmão para 'honrar a autenticidade da Sombra sem hipocrisia'.",
        "Acolher sem moralismo, distinguir sentir de agir e explorar a dor ou desejo por trás da inveja.",
        "Garantir que ele não sente isso de verdade e mudar rápido de assunto para proteger sua autoestima.",
        "Prescrever exercícios de repetição positiva até que nenhum pensamento ambivalente volte a surgir."
      ],
      correctIndex: 1,
      explanation: "Na clínica junguiana (Jung, OC Vol. 9/2; Jacobi), o encontro ético com a Sombra exige dois pilares simultâneos: coragem de olhar a verdade afetiva sem repressão hipócrita e firme distinção entre acolher uma emoção internamente versus atuá-la destrutivamente. Ao acolher a inveja, o paciente acessa sua ferida de valor e pode transformá-la em impulso próprio."
    },
    {
      id: "jung-problema-sombra-e15",
      difficulty: "dificil",
      question: "Por que Jung (OC, Vol. 9/2, Cap. II — 'A Sombra') ressaltou que a Sombra pessoal é relativamente acessível à consciência com esforço moral, ao passo que a 'Sombra arquetípica' apresenta natureza muito mais difícil e perigosa?",
      options: [
        "Porque a Sombra pessoal existe apenas na adolescência, enquanto a arquetípica surge só na velhice.",
        "Porque a Sombra pessoal nunca se projeta nas relações íntimas, ao contrário da Sombra arquetípica.",
        "Porque a pessoal envolve falhas integráveis; a arquetípica toca o mal coletivo numinoso, exigindo vigilância.",
        "Porque a Sombra arquetípica é facilmente dissolvida por técnicas breves de reestruturação lógica."
      ],
      correctIndex: 2,
      explanation: "Em 'Aion' (OC, Vol. 9/2, § 19), Jung traçou essa nuance fundamental: reconhecer aspectos da Sombra pessoal exige esforço moral e humildade, mas está ao alcance da consciência humana; já defrontar o núcleo arquetípico da Sombra (o potencial radical de crueldade e destruição na espécie) desperta temor profundo e exige vigilância ética permanente contra a possessão coletiva."
    },
    {
      id: "jung-problema-sombra-e16",
      difficulty: "dificil",
      question: "Na análise fina do 'problema dos opostos' nas relações, por que Jung advertiu que a chamada 'cortesia excessiva' ou 'tolerância passiva' que evita qualquer atrito honesto costuma produzir explosões relacionais tardias?",
      options: [
        "Porque conflitos interpessoais só ocorrem quando falta educação formal básica entre os envolvidos.",
        "Porque o inconsciente pessoal não armazena mágoas cotidianas quando o Ego decide sorrir sempre.",
        "Porque a paz relacional autêntica exige eliminar permanentemente qualquer discordância de opinião.",
        "Porque tensões legítimas reprimidas acumulam carga na Sombra até romperem em hostilidade súbita."
      ],
      correctIndex: 3,
      explanation: "A falsa harmonia sustentada pela repressão de desacordos legítimos cria uma 'dívida energética' na Sombra (Jung, OC Vol. 8/1 e 9/2). Quando o reservatório transborda, a reação explosiva destrói justamente o vínculo que a Persona prestativa tentava preservar — mostrando que honestidade assertiva e limites claros são formas éticas de integrar a Sombra."
    },
    {
      id: "jung-problema-sombra-e17",
      difficulty: "dificil",
      question: "Qual distinção clínica rigorosa separa 'projeção sombria' (mecanismo inconsciente e involuntário) de 'atribuição racional de culpa' (culpar o outro deliberadamente para se esquivar)?",
      options: [
        "Na projeção o sujeito percebe o traço realmente no outro com afeto involuntário, não por mentira.",
        "Na projeção genuína o sujeito sabe perfeitamente desde o início que está inventando acusação falsa.",
        "A atribuição racional de culpa envolve o inconsciente coletivo; a projeção envolve só raciocínio.",
        "Não há qualquer diferença psicológica relevante entre ambos os processos na clínica das relações."
      ],
      correctIndex: 0,
      explanation: "Jung (OC, Vol. 9/2) e Marie-Louise von Franz (1980) enfatizaram que 'não fazemos projeções — nós as encontramos prontas': a projeção ocorre espontaneamente no inconsciente, fazendo o sujeito experimentar o conteúdo como propriedade objetiva do outro. Só após perceber a repetição e a desproporção afetiva entra a responsabilidade ética de recolhê-la."
    },
    {
      id: "jung-problema-sombra-e18",
      difficulty: "dificil",
      question: "Em sua crítica à cultura do 'autoaperfeiçoamento luminoso' (spiritual bypassing / moralismo raso), o que a clínica pós-junguiana (Zweig & Abrams, 1991; Hillman) aponta como paradoxo central do confronto com a Sombra?",
      options: [
        "Quanto mais o indivíduo combate ferozmente suas falhas tentando ser puro, mais rápido chega ao Self.",
        "Aceitar com humildade e humor a própria imperfeição reduz a compulsão sombria e amplia a empatia.",
        "Abandonar todos os critérios éticos sociais é a única maneira eficaz de evitar formar complexos.",
        "A Sombra desaparece inteiramente da vida relacional assim que o sujeito estuda autoconhecimento."
      ],
      correctIndex: 1,
      explanation: "Jung sintetizou esse paradoxo ao notar que 'aquilo a que resistimos persiste' quando combatido por repressão egoica: aceitar conscientemente que também abrigamos mesquinhez, medo, inveja e fragilidade desinfla o moralismo implacável, aproxima-nos da humanidade alheia e transforma a Sombra de inimiga sabotadora em fonte de realismo e vitalidade."
    },
    {
      id: "jung-problema-sombra-e19",
      difficulty: "dificil",
      question: "No atendimento a um profissional de saúde exausto que desenvolve cinismo e irritação secreta contra pacientes dependentes, qual leitura junguiana (Guggenbühl-Craig, 1971) desvenda a 'Sombra do Ajudador'?",
      options: [
        "Indica ausência completa de vocação profissional, exigindo abandono imediato da profissão de saúde.",
        "Comprova que o profissional deve reprimir com mais rigor qualquer cansaço para manter-se altruísta.",
        "Colar-se ao papel de salvador incansável empurra poder controlador, cansaço e fragilidade à Sombra.",
        "Demonstra que a relação terapêutica é imune à constelação de Sombra quando há boa intenção."
      ],
      correctIndex: 2,
      explanation: "Em 'O Abuso do Poder na Psicoterapia' ('Power in the Helping Professions', 1971), Adolf Guggenbühl-Craig expôs brilhantemente a Sombra das profissões de ajuda: quando o terapeuta ou médico se cola ao arquétipo do 'Curador infalível' e projeta toda a 'doença' no paciente, constela-se na Sombra o charlatão, o poder controlador e o cinismo. Reconhecer a própria ferida restaura a ética do cuidado."
    },
    {
      id: "jung-problema-sombra-e20",
      difficulty: "dificil",
      question: "Em 'Aion' (OC, Vol. 9/2), Jung observou que o efeito mais devastador das projeções não retiradas sobre as relações humanas é o isolamento progressivo. Por que o sujeito preso em projeções sombrias acaba cada vez mais solitário?",
      options: [
        "Porque pessoas com Sombra ativa possuem déficit cognitivo que impede a comunicação verbal básica.",
        "Porque a individuação exige que o sujeito afaste-se progressivamente de todos os amigos antigos.",
        "Porque apenas a projeção da Sombra Dourada interfere nos vínculos afetivos de longa duração.",
        "Porque as projeções interpõem um véu ilusório, trocando pessoas reais por espelhos de complexos."
      ],
      correctIndex: 3,
      explanation: "Jung (OC, Vol. 9/2, § 17) descreveu com força poética o efeito isolador da projeção: ela transforma o mundo ao redor na 'réplica do nosso rosto desconhecido', trocando o encontro real pela solidão narcísica de um teatro de sombras. Retirar projeções dói inicialmente, mas devolve ao sujeito o mundo real e a intimidade verdadeira."
    }
  ]);

  // =========================================================================
  // 7. CRISE DA MEIA-IDADE & IDENTIDADE (+26 perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("jung-problema-meiaidade", [
    {
      id: "jung-problema-meiaidade-e01",
      difficulty: "facil",
      question: "Na Psicologia Analítica, o termo grego 'metanoia' é frequentemente empregado para descrever a passagem da meia-idade (Jung, OC Vol. 5 e 8/1). Qual é o significado preciso dessa palavra?",
      options: [
        "Transformação profunda de mentalidade e mudança radical no eixo de orientação da consciência.",
        "Perda inevitável da memória autobiográfica associada ao envelhecimento cerebral precoce.",
        "Consolidação definitiva dos mesmos objetivos competitivos traçados no início da juventude.",
        "Estado passageiro de euforia material conquistado após a quitação de metas financeiras."
      ],
      correctIndex: 0,
      explanation: "Do grego meta ('além/mudança') e nous ('mente'), metanoia designa uma conversão profunda da atitude consciente. Na meia-idade, Jung observou que não bastam ajustes superficiais de rotina: a psique solicita uma mudança genuína de perspectiva, deslocando o centro da validação externa para o sentido interior."
    },
    {
      id: "jung-problema-meiaidade-e02",
      difficulty: "facil",
      question: "Em 'As Etapas da Vida Humana' (1931, OC Vol. 8/1), Jung lamentou uma grande lacuna das instituições educativas modernas diante da entrada na segunda metade da vida. Qual crítica célebre ele formulou?",
      options: [
        "Que as universidades ensinam demais sobre envelhecimento e descuidam da formação juvenil.",
        "Que há muitas escolas para a manhã da vida, mas nenhuma 'escola para os quarenta anos'.",
        "Que adultos acima dos quarenta anos deveriam retornar obrigatoriamente ao ensino básico.",
        "Que a educação moderna impede o desenvolvimento da Persona durante a primeira metade."
      ],
      correctIndex: 1,
      explanation: "Jung (OC, Vol. 8/1) advertiu que entramos totalmente despreparados na tarde da vida — presumindo falsamente que nossas verdades e ideais da juventude nos servirão para sempre. Sem ritos de passagem nem 'escolas para a segunda metade', muitos adultos interpretam a convocação ao amadurecimento apenas como derrota ou declínio."
    },
    {
      id: "jung-problema-meiaidade-e03",
      difficulty: "facil",
      question: "Na clínica junguiana, como é compreendida a chamada 'síndrome do ninho vazio' quando filhos adultos deixam a casa de pais que estruturaram toda a identidade em torno da parentalidade?",
      options: [
        "Como comprovação de fracasso educativo, exigindo impedir a autonomia residencial dos filhos.",
        "Como fenômeno puramente hormonal sem nenhuma dimensão simbólica ou identitária envolvida.",
        "Como colapso de uma Persona parental exclusiva que convida a renovar projetos e vínculos.",
        "Como encerramento definitivo da capacidade criativa e afetiva na segunda metade da vida."
      ],
      correctIndex: 2,
      explanation: "Quando o papel parental absorveu integralmente a identidade na primeira metade da vida, a saída dos filhos dissolve a Persona central (Jung, OC Vol. 7/2 e 8/1). Acolher o luto real desse ciclo permite reinvestir a libido represada em vocações adiadas, amizades e renovação do casal."
    },
    {
      id: "jung-problema-meiaidade-e04",
      difficulty: "facil",
      question: "Em 'A Passagem do Meio' ('The Middle Passage', 1993), James Hollis diferencia a 'primeira idade adulta' da 'segunda idade adulta'. Qual mudança define a entrada na segunda idade adulta?",
      options: [
        "A manutenção fiel dos pactos inconscientes firmados com as expectativas parentais infantis.",
        "A busca de um novo parceiro ou emprego capaz de salvar o sujeito de qualquer vazio interno.",
        "O abandono irresponsável de todos os compromissos éticos construídos durante a juventude.",
        "Assumir autoria pessoal consciente, diferenciando-se das expectativas introjetadas da cultura."
      ],
      correctIndex: 3,
      explanation: "James Hollis (1993) mostra que a primeira idade adulta é amplamente vivida sob uma 'personalidade provisória' adaptada às feridas e expectativas da infância. A segunda idade adulta inicia-se quando o sujeito atravessa a crise da meia-idade e passa a perguntar honestamente: 'Quem sou eu, além da minha história e dos papéis que representei?'"
    },
    {
      id: "jung-problema-meiaidade-e05",
      difficulty: "facil",
      question: "Na psicologia junguiana do ciclo vital (Jung, 1931), qual efeito psicológico tende a produzir a cultura contemporânea obcecada pela juventude eterna e pela negação do envelhecimento?",
      options: [
        "Infantiliza a maturidade, roubando sua dignidade própria e alimentando rigidez diante do tempo.",
        "Garante que os adultos preservem a função transcendente ativa sem atravessar crises de sentido.",
        "Acelera a integração do Self ao evitar qualquer contato reflexivo com a finitude biológica.",
        "Elimina completamente a ocorrência de enantiodromia em adultos entre quarenta e sessenta anos."
      ],
      correctIndex: 0,
      explanation: "Jung (OC, Vol. 8/1) observou incisivamente que 'um velho que não sabe envelhecer é tão desajeitado quanto um jovem que não sabe crescer'. Quando a cultura trata o envelhecimento apenas como defeito a mascarar, priva o adulto dos ganhos próprios da tarde da vida: discernimento, profundidade, legado e serenidade."
    },
    {
      id: "jung-problema-meiaidade-e06",
      difficulty: "facil",
      question: "Aos 45 anos, após duas décadas como advogada corporativa extrovertida, Helena passa a desejar fins de semana silenciosos, leitura filosófica e pintura solitária — assustando-se por 'não se reconhecer mais'. Essa mudança indica:",
      options: [
        "Sinal inequívoco de esgotamento irreversível das funções intelectuais na meia-idade adulta.",
        "Movimento compensatório saudável ativando a introversão e potenciais antes negligenciados.",
        "Erro de adaptação que deve ser corrigido retomando uma agenda social ainda mais competitiva.",
        "Fuga patológica da realidade indicativa de início imediato de desorganização psicótica."
      ],
      correctIndex: 1,
      explanation: "Na segunda metade da vida, Jung (OC, Vol. 6 e 8/1) observou frequentemente a emergência da atitude e das funções deixadas na Sombra durante a adaptação juvenil. Em vez de patologia, o desejo de silêncio e criação de Helena anuncia a busca autorreguladora por maior amplitude e equilíbrio psíquico."
    },
    {
      id: "jung-problema-meiaidade-e07",
      difficulty: "facil",
      question: "Em 'In Midlife' (1983), Murray Stein estruturou a travessia da meia-idade em três grandes fases inspiradas nos ritos de passagem descritos por Arnold van Gennep. Qual sequência corresponde a essas três fases?",
      options: [
        "Inflação positiva, negação racional e fossilização definitiva da Persona profissional.",
        "Expansão produtiva juvenil, aposentadoria compulsória e isolamento contemplativo definitivo.",
        "Separação (identidade antiga), liminaridade (zona de transição) e reintegração (novo eixo).",
        "Infância urobórica, adolescência heroica e retorno imediato à simbiose com a família de origem."
      ],
      correctIndex: 2,
      explanation: "Murray Stein ('Na Meia-Idade', 1983) aplicou o esquema ritual de van Gennep à psicologia profunda: primeiro há a dor da separação das certezas e papéis antigos; em seguida, o terreno ambíguo e fértil da liminaridade; por fim, a reintegração em uma identidade mais autêntica e enraizada no Self."
    },
    {
      id: "jung-problema-meiaidade-e08",
      difficulty: "facil",
      question: "Na meia-idade, muitos adultos vivenciam a perda ou fragilização dos pais idosos enquanto ainda apoiam filhos ou carreiras exigentes. Sob o olhar junguiano, qual impacto simbólico profundo traz a morte dos pais nessa etapa?",
      options: [
        "Interrompe imediatamente a necessidade de individuação pela ausência de figuras parentais.",
        "Reforça a fantasia infantil de imortalidade ao colocar o adulto em posição de poder absoluto.",
        "Tem impacto estritamente burocrático e patrimonial sem ressonância sobre o sentido do tempo.",
        "Dissolve a camada protetora de 'filho', colocando o sujeito na linha de frente ante a finitude."
      ],
      correctIndex: 3,
      explanation: "A clínica da meia-idade (Hollis, 1993; Stein, 1983) observa que a doença ou morte dos pais rompe o amortecedor simbólico diante do tempo: 'agora sou eu a geração da frente'. Embora doloroso, esse marco costuma precipitar um amadurecimento decisivo, retirando projeções infantis remanescentes e clarificando prioridades autênticas."
    },
    {
      id: "jung-problema-meiaidade-e09",
      difficulty: "facil",
      question: "Por que a clínica junguiana contemporânea alerta para a necessidade de avaliação biopsicossocial rigorosa diante de quadros de tristeza profunda, fadiga e perda de sentido na meia-idade?",
      options: [
        "Para não romantizar depressão clínica grave, risco ou causas médicas (tireoide, perimenopausa).",
        "Porque a Psicologia Analítica descarta qualquer diálogo com a medicina ou a psiquiatria atual.",
        "Porque crises existenciais da meia-idade jamais coexistem com episódios depressivos clínicos.",
        "Porque o tratamento medicamentoso elimina automaticamente perguntas existenciais sobre sentido."
      ],
      correctIndex: 0,
      explanation: "A prática pós-junguiana responsável diferencia a tristeza reflexiva da metanoia de quadros depressivos graves ou alterações clínicas/endócrinas frequentes nessa faixa etária. Escutar o sentido simbólico da crise caminha lado a lado com avaliação diagnóstica séria, prevenção de risco e, quando indicado, trabalho interdisciplinar."
    },
    {
      id: "jung-problema-meiaidade-e10",
      difficulty: "medio",
      question: "Em 'In Midlife' (1983), Murray Stein associou um deus específico da mitologia grega à fase da 'liminaridade' na meia-idade, por ser o senhor das encruzilhadas e mensageiro entre mundos. Que figura mítica é essa?",
      options: [
        "Apolo, símbolo exclusivo da ordem solar imutável e da clareza linear sem ambiguidades.",
        "Hermes, guia liminar que furta certezas gastas e abre passagens entre o Ego e o inconsciente.",
        "Ares, símbolo da força bélica voltada a conquistar territórios materiais na primeira metade.",
        "Hefesto, associado exclusivamente ao trabalho técnico repetitivo sem relação com transições."
      ],
      correctIndex: 1,
      explanation: "Murray Stein (1983) fez de Hermes o grande emblema da travessia da meia-idade: deus das fronteiras (hermai), trickster que desestabiliza posses rígidas da primeira metade da vida e psicopompo que guia a alma na terra de ninguém entre o 'já não sou' e o 'ainda não sou'."
    },
    {
      id: "jung-problema-meiaidade-e11",
      difficulty: "medio",
      question: "Em 'A Passagem do Meio' (1993), James Hollis analisa o colapso da ilusão do 'Outro Mágico' (Magical Other) nos relacionamentos durante a meia-idade. O que designa essa expectativa inconsciente?",
      options: [
        "A certeza madura de que cada cônjuge responde pela própria jornada interior e sentido de vida.",
        "Um ritual simbólico conduzido em terapia de casal para atualizar contratos explícitos diários.",
        "A fantasia de que o parceiro ou o sucesso curarão nossas feridas antigas e preencherão o vazio.",
        "O reconhecimento realista das limitações humanas do outro desde o início do relacionamento."
      ],
      correctIndex: 2,
      explanation: "James Hollis (1993) demonstrou que muitos casamentos entram em crise na meia-idade não por falta de amor, mas porque cai a projeção do 'Outro Mágico' — a expectativa infantil de que o cônjuge nos proteja da solidão e do sentido da vida. Retirar essa cobrança impossível permite fundar um vínculo adulto mais livre e verdadeiro."
    },
    {
      id: "jung-problema-meiaidade-e12",
      difficulty: "medio",
      question: "Na meia-idade, frente à sensação de esgotamento da Persona, existem duas grandes respostas defensivas opostas que evitam a elaboração da liminaridade. Quais são elas (Jung, 1931; Stein, 1983)?",
      options: [
        "A integração ética da Sombra pessoal e a constelação criativa da função transcendente.",
        "O trabalho criativo contínuo na comunidade e o aprofundamento dos vínculos familiares reais.",
        "A prática disciplinada da imaginação ativa e a revisão serena das prioridades existenciais.",
        "A fuga maníaca (forjar uma falsa juventude) e a fossilização rígida nas certezas dos trinta."
      ],
      correctIndex: 3,
      explanation: "Tanto Jung (OC, Vol. 8/1) quanto Murray Stein (1983) identificam dois polos defensivos na meia-idade: de um lado, o rompimento compulsivo e acrítico (Puer tentando fugir do envelhecimento); do outro, o endurecimento intolerante e nostálgico (Senex petrificado tentando congelar o tempo). Ambos recusam o luto criativo da transição."
    },
    {
      id: "jung-problema-meiaidade-e13",
      difficulty: "medio",
      question: "Um arquiteto de 49 anos sente tédio extremo em projetos padronizados e forte atração por ensinar aprendizes e escrever sobre história urbana — temendo 'perder status' se mudar. Qual conflito central ele vivencia?",
      options: [
        "Fidelidade à Persona de sucesso da manhã vs. chamado do Self por generatividade e sentido.",
        "A impossibilidade psicológica de desenvolver novos talentos criativos após os quarenta anos.",
        "Um processo típico de regressão infantil que indica necessidade de evitar o magistério.",
        "Uma prova definitiva de que sua escolha pela arquitetura na juventude foi inteiramente inútil."
      ],
      correctIndex: 0,
      explanation: "A clínica da meia-idade (Jung, 1931; Hollis, 1993) mostra que a transição raramente exige jogar fora tudo o que foi construído: frequentemente pede reconfigurar a experiência acumulada a serviço de valores mais profundos (ensino, criação, legado), vencendo o medo de perder aplauso da velha Persona."
    },
    {
      id: "jung-problema-meiaidade-e14",
      difficulty: "medio",
      question: "Como muda a percepção subjetiva do tempo na passagem da meia-idade, segundo Elliott Jaques (1965) e a clínica pós-junguiana (Hollis, 1993; Stein, 1983)?",
      options: [
        "O tempo passa a parecer infinito e elástico, permitindo adiar indefinidamente grandes escolhas.",
        "O tempo deixa de ser contado só 'desde o nascimento' e passa a ser sentido como 'tempo restante'.",
        "A percepção do passado desaparece por completo, fixando o Ego apenas em estímulos imediatos.",
        "O sujeito passa a planejar a rotina exclusivamente conforme as expectativas parentais infantis."
      ],
      correctIndex: 1,
      explanation: "Elliott Jaques ('Morte e a Crise da Meia-Idade', 1965) e analistas junguianos destacam essa virada existencial: na juventude sentimos o tempo como ilimitado; no meio da vida, a finitude deixa de ser ideia abstrata para tornar-se experiência visceral. Essa lucidez corta o supérfluo e convoca a viver o que realmente importa."
    },
    {
      id: "jung-problema-meiaidade-e15",
      difficulty: "medio",
      question: "Na meia-idade, o 'luto pelas vidas não vividas' (as escolhas que ficaram pelo caminho ao optar por uma profissão, cidade ou vínculo) desempenha qual função no amadurecimento identitário (Hollis, 1993)?",
      options: [
        "Paralisar definitivamente o sujeito em remorso crônico até desfazer todas as escolhas antigas.",
        "Provar que qualquer decisão tomada na juventude acarreta inevitavelmente infelicidade perene.",
        "Despedir-se com realismo do que não cabe mais, liberando energia ao que ainda pode ser vivido.",
        "Confirmar que a Persona madura deve negar toda tristeza para conservar vigor profissional."
      ],
      correctIndex: 2,
      explanation: "Escolher uma estrada sempre implica renunciar a outras. Na Passagem do Meio (Hollis, 1993; Stein, 1983), elaborar o luto pelas possibilidades perdidas evita tanto a amargura nostálgica quanto a negação maníaca — distinguindo o que realmente precisa ser chorado daquilo que ainda pode ser resgatado da Sombra Dourada."
    },
    {
      id: "jung-problema-meiaidade-e16",
      difficulty: "medio",
      question: "No ensaio 'A Alma e a Morte' (1934, OC Vol. 8/1), qual concepção psicológica inovadora Carl Gustav Jung propôs sobre o papel da morte na segunda metade da vida?",
      options: [
        "Que a morte deve ser banida de toda conversa terapêutica para não gerar ansiedade desnecessária.",
        "Que pensar na morte na meia-idade indica sempre ideação suicida ou depressão endógena severa.",
        "Que a morte reduz o arco da vida humana a um declínio mecânico destituído de propósito interno.",
        "Que a morte atua como meta (telos) da tarde da vida; negá-la rouba plenitude aos anos maduros."
      ],
      correctIndex: 3,
      explanation: "Em 'A Alma e a Morte' (OC, Vol. 8/1), Jung afirmou que 'da mesma forma como a flecha não voa em vão quando visa um alvo', aceitar a morte como horizonte natural da segunda metade da vida — longe de qualquer morbidez — confere intensidade, inteireza e serenidade à individuação."
    },
    {
      id: "jung-problema-meiaidade-e17",
      difficulty: "medio",
      question: "Qual diálogo fecundo pode ser estabelecido entre a concepção junguiana da segunda metade da vida e o estágio psicossocial de 'Generatividade versus Estagnação' proposto por Erik Erikson (1950)?",
      options: [
        "Ambos veem a maturidade superando o egocentrismo rumo ao cuidado generativo e legado cultural.",
        "Ambos sustentam que a segunda metade da vida destina-se ao acúmulo narcísico de prestígio.",
        "Erikson e Jung concordam que o desenvolvimento da identidade termina ao final da adolescência.",
        "Jung defendeu a estagnação contemplativa solitária em oposição frontal ao cuidado comunitário."
      ],
      correctIndex: 0,
      explanation: "Embora vindos de matrizes teóricas distintas, Jung (1931) e Erikson (1950) convergem notavelmente: a segunda metade da vida encontra vitalidade quando o adulto supera o egocentrismo da conquista pessoal e se dedica à cultura, à transmissão de sabedoria e ao cuidado generativo com o mundo."
    },
    {
      id: "jung-problema-meiaidade-e18",
      difficulty: "medio",
      question: "Em um casamento de dezoito anos, um dos cônjuges inicia intensa revisão de valores na meia-idade enquanto o outro quer manter o mesmo ritmo material dos trinta anos. Como a clínica junguiana lê essa assincronia?",
      options: [
        "Como prova imediata de que o divórcio é obrigatório sempre que um parceiro inicia individuação.",
        "Como crise de revisão do contrato antigo, pedindo diálogo honesto para renovar ou discernir o laço.",
        "Como sinal de que o parceiro em mudança deve pausar a análise para preservar a homeostase velha.",
        "Como falha exclusiva de logística doméstica solucionável sem revisitar valores nem identidade."
      ],
      correctIndex: 1,
      explanation: "Na clínica da meia-idade (Jung, OC Vol. 17; Hollis, 1993), casais frequentemente atravessam a transição em ritmos distintos. O desafio ético não é nem sacrificar a própria alma para manter o contrato velho nem destruir o vínculo por impulso, mas criar espaço verdadeiro para renegociar a relação à altura da segunda metade da vida."
    },
    {
      id: "jung-problema-meiaidade-e19",
      difficulty: "dificil",
      question: "Ao examinar o retorno da 'função inferior' na meia-idade (Jung, OC Vol. 6 e 8/1; von Franz, 1971), por que essa emergência frequentemente provoca sensação de humilhação ou 'perda de competência' no adulto antes seguro?",
      options: [
        "Porque a função superior sofre deterioração neurológica irreversível logo aos quarenta anos.",
        "Porque a função inferior impede qualquer raciocínio lógico ou adaptação social cotidiana básica.",
        "Porque o Ego, habituado à maestria da dominante, entra num campo lento e arcaico sem controle.",
        "Porque a função inferior surge apenas em pacientes que nunca trabalharam na primeira metade."
      ],
      correctIndex: 2,
      explanation: "Marie-Louise von Franz (1971) e Murray Stein (1983) explicam que a meia-idade 'destrona' o Ego heroico justamente ao ativar a quarta função: um pensador brilhante descobre-se desajeitado nos afetos (Sentimento), ou um intuitivo visionário confronta limites concretos do corpo (Sensação). Essa ferida narcísica é o portal necessário para a humildade e a totalidade."
    },
    {
      id: "jung-problema-meiaidade-e20",
      difficulty: "dificil",
      question: "Como a psicologia analítica distingue uma 'mudança de vida autêntica' (elaborada na meia-idade) de uma 'enantiodromia inconsciente/atuação' que apenas troca de cenário sem transformar o sujeito?",
      options: [
        "A mudança autêntica ocorre sempre de modo abrupto em dias; a atuação exige anos de reflexão.",
        "A mudança autêntica rompe todos os vínculos antigos; a atuação mantém obrigatoriamente o emprego.",
        "Não existe diferença clínica identificável, sendo todo rompimento na meia-idade obra do Self.",
        "A autêntica sustenta a liminaridade e assume ética; a atuação foge da dor e repete complexos."
      ],
      correctIndex: 3,
      explanation: "Murray Stein (1983) e James Hollis (1993) sublinham esse critério clínico crucial: quem foge em atuação impulsiva leva os próprios complexos na mala ('troca de cônjuge ou cidade, mas repete o mesmo padrão'). Já a transformação amadurecida atravessa o luto da liminaridade, assume custos éticos e integra o passado em vez de negá-lo."
    },
    {
      id: "jung-problema-meiaidade-e21",
      difficulty: "dificil",
      question: "Na releitura pós-junguiana contemporânea da meia-idade — incorporando gênero, classe e longevidade atual (Samuels; Hollis; Lachman et al., 2015) —, qual ajuste crítico é feito sobre a cronologia rígida de Jung em 1931?",
      options: [
        "A Passagem do Meio varia conforme cultura, classe e longevidade, sem idade fixa universal.",
        "A ampliação da expectativa de vida eliminou definitivamente qualquer crise de sentido adulta.",
        "Apenas homens europeus de classe alta vivenciam questionamentos identitários na maturidade.",
        "Descarta-se integralmente a metáfora da primeira e segunda metade por perder relevância clínica."
      ],
      correctIndex: 0,
      explanation: "A clínica pós-junguiana atual contextualiza Jung (1931) historicamente: com longevidade ampliada, trajetórias profissionais múltiplas e diversas realidades de classe e gênero, a 'Passagem do Meio' pode ocorrer mais cedo ou mais tarde — inclusive em ciclos sucessivos —, preservando-se porém o núcleo psicológico da passagem da adaptação externa ao sentido."
    },
    {
      id: "jung-problema-meiaidade-e22",
      difficulty: "dificil",
      question: "Na dinâmica do 'Puer Aeternus' versus 'Senex' analisada por James Hillman ('Senex and Puer', 1967/2005) e Marie-Louise von Franz (1970) no contexto da meia-idade, o que caracteriza a 'cisão do arquétipo'?",
      options: [
        "A harmonia criativa entre o entusiasmo renovador da juventude e o discernimento da experiência.",
        "Polarização extrema entre fuga de limites (Puer sem Senex) e rigidez cínica (Senex sem Puer).",
        "A substituição definitiva do arquétipo do Senex pelo arquétipo da Grande Mãe aos cinquenta anos.",
        "A comprovação clínica de que o Puer Aeternus existe apenas em adolescentes do sexo masculino."
      ],
      correctIndex: 1,
      explanation: "James Hillman ('Senex and Puer', 2005) demonstrou que Puer e Senex são dois polos de um mesmo arquétipo que adoecem quando cindidos: o Senex sem Puer torna-se tirano estéril que devora os filhos (Saturno/Cronos); o Puer sem Senex voa alto demais e queima as asas (Ícaro). A maturidade da meia-idade cura essa cisão mantendo ambos em diálogo."
    },
    {
      id: "jung-problema-meiaidade-e23",
      difficulty: "dificil",
      question: "Em 'As Etapas da Vida Humana' (1931, OC Vol. 8/1), Jung argumentou que a neurose da juventude difere estruturalmente da neurose típica da segunda metade da vida. Qual contraste ele estabeleceu?",
      options: [
        "Na juventude resulta do excesso de interiorização; na segunda metade, de excesso de altruísmo.",
        "Na juventude não envolve medo algum; na segunda metade envolve apenas dificuldades financeiras.",
        "No jovem expressa recuo diante da expansão vital; no adulto maduro, apego temeroso à juventude.",
        "Jung afirmou que a estrutura das neuroses é rigorosamente idêntica em todas as etapas vitais."
      ],
      correctIndex: 2,
      explanation: "Jung (OC, Vol. 8/1) formulou essa simetria notável: o jovem neurótico frequentemente teme entrar plenamente na vida (evitando riscos, trabalho, intimidade); o adulto maduro neurótico frequentemente teme soltar a manhã e entrar na tarde (evitando a finitude, o sentido e a relativização do Ego)."
    },
    {
      id: "jung-problema-meiaidade-e24",
      difficulty: "dificil",
      question: "Na meia-idade, um médico de 47 anos relata sensação de futilidade no hospital, sonha com uma casa antiga sendo demolida para revelar alicerces de pedra e teme 'enlouquecer'. Qual postura clínica junguiana é mais fecunda?",
      options: [
        "Confirmar que o sonho anuncia colapso psíquico iminente e sugerir aposentadoria imediata.",
        "Desvalorizar o sonho como cansaço de plantão e prescrever apenas metas de produtividade.",
        "Interpretar imediatamente a casa como símbolo fixo de fracasso profissional irreversível.",
        "Avaliar saúde e risco clínico, acolhendo a demolição como renovação da Persona rumo a novas bases."
      ],
      correctIndex: 3,
      explanation: "Diante da angústia da nigredo na meia-idade (Jung, OC Vol. 12; Stein, 1983), o analista protege a integridade clínica do paciente (avaliando risco e sobrecarga real) enquanto oferece escuta simbólica capaz de traduzir o medo de 'desabar' como renovação de fundamentos — evitando tanto o alarmismo quanto o descarte racionalista."
    },
    {
      id: "jung-problema-meiaidade-e25",
      difficulty: "dificil",
      question: "Na análise de Jung sobre sentido na segunda metade da vida ('Psicoterapeutas ou o Clero', 1932, OC Vol. 11), qual observação célebre e frequentemente mal interpretada ele fez sobre pacientes acima dos 35 anos?",
      options: [
        "Precisavam recuperar uma 'atitude religiosa' — conexão experiencial com sentido, não dogma fixo.",
        "A psicoterapia científica deveria ser fechada para maiores de 35 anos e entregue só a igrejas.",
        "Apenas pacientes ateus desenvolvem crises profundas de sentido na passagem da meia-idade.",
        "A fé dogmática literal dispensa completamente a análise da Sombra e dos complexos pessoais."
      ],
      correctIndex: 0,
      explanation: "Em OC, Vol. 11 (§ 509), Jung deixou claro que falava de 'atitude religiosa' no sentido etimológico de religere/religare — relação viva, atenta e reverente com aquilo que transcende o pequeno Ego (o Self e o sentido da existência) —, não de filiação confessional ou dogma institucional."
    },
    {
      id: "jung-problema-meiaidade-e26",
      difficulty: "dificil",
      question: "Por que Murray Stein (1983), James Hollis (1993) e Edward Edinger (1972) convergem ao afirmar que a crise da meia-idade constitui uma oportunidade decisiva de deslocamento do eixo Ego–Self?",
      options: [
        "Porque o Ego dissolve-se por completo aos 45 anos, extinguindo a responsabilidade ética diária.",
        "Porque a queda da onipotência juvenil leva um Ego já firme a servir conscientemente ao Self.",
        "Porque somente após os quarenta anos o ser humano passa a possuir inconsciente e complexos.",
        "Porque a crise elimina definitivamente todas as tensões entre opostos no restante da velhice."
      ],
      correctIndex: 1,
      explanation: "A primeira metade da vida precisa construir um Ego forte; a segunda metade convida esse Ego forte à humildade (Edinger, 1972; Hollis, 1993). Quando o sujeito atravessa a crise sem endurecer nem fugir, a identidade desloca-se da fachada adaptativa para um diálogo maduro e criativo com o Self."
    }
  ]);

  // =========================================================================
  // 8. SONHOS & PESADELOS NA CLÍNICA JUNGUIANA (+26 perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("jung-problema-sonhos", [
    {
      id: "jung-problema-sonhos-e01",
      difficulty: "facil",
      question: "Na prática clínica junguiana com sonhos (Jung, OC Vol. 16/1), por que investigar o 'contexto imediato da vigília' (fatos recentes e atitude consciente atual) é passo indispensável antes de qualquer hipótese interpretativa?",
      options: [
        "Porque o sonho compensa a postura consciente atual; sem esse contexto, perde sua referência viva.",
        "Porque Jung considerava todo sonho uma gravação literal e mecânica dos eventos da véspera.",
        "Porque o contexto diurno substitui completamente a necessidade de escutar as imagens simbólicas.",
        "Porque apenas sonhos diretamente ligados ao ambiente profissional possuem relevância analítica."
      ],
      correctIndex: 0,
      explanation: "Jung (OC, Vol. 16/1) comparou interpretar um sonho sem conhecer o contexto de vida do sonhador a tentar traduzir uma carta sem saber quem a escreveu nem a situação atual do destinatário. Conhecer a postura consciente do Ego naquela semana revela exatamente o que o sonho está compensando ou complementando."
    },
    {
      id: "jung-problema-sonhos-e02",
      difficulty: "facil",
      question: "Na leitura clínica dos sonhos, qual papel desempenha a 'tonalidade afetiva' (as emoções sentidas durante o sonho e ao despertar), segundo Jung e Marie-Louise von Franz?",
      options: [
        "Deve ser descartada como ruído secundário para focar apenas nos objetos materiais da cena.",
        "Atua como fio condutor essencial, pois a emoção genuína revela o núcleo afetivo do símbolo.",
        "Indica erro de recordação sempre que contradiz a reação esperada pela lógica consciente.",
        "Só tem relevância diagnóstica quando o paciente acorda gritando em pesadelos graves."
      ],
      correctIndex: 1,
      explanation: "Jung e Marie-Louise von Franz destacavam que as imagens oníricas podem parecer enigmáticas, mas o afeto vivido no sonho raramente mente. Um sonho aparentemente calmo acompanhado de pavor profundo, ou uma cena sombria vivida com alívio sereno, oferece pistas decisivas sobre a postura do Ego diante do conteúdo inconsciente."
    },
    {
      id: "jung-problema-sonhos-e03",
      difficulty: "facil",
      question: "Na análise junguiana, o que se observa ao examinar o comportamento do 'Ego onírico' (como o próprio sonhador age dentro do enredo do sonho)?",
      options: [
        "O Ego onírico não guarda nenhuma relação com as defesas ou escolhas do sujeito na vigília.",
        "O Ego onírico representa sempre o Self plenamente integrado, nunca revelando unilateralidades.",
        "Sua postura (fugir, paralisar, dialogar) espelha defesas atuais ou novos recursos da consciência.",
        "O Ego onírico deve ser ignorado para focalizar exclusivamente as figuras secundárias da cena."
      ],
      correctIndex: 2,
      explanation: "Conforme Jung (1974), Verena Kast e Christian Roesler (2018), acompanhar como o Ego onírico se posiciona — e como evolui ao longo de uma série de sonhos (por exemplo, deixando de fugir passivamente para dialogar ou pôr limites) — constitui um dos melhores indicadores clínicos de amadurecimento terapêutico."
    },
    {
      id: "jung-problema-sonhos-e04",
      difficulty: "facil",
      question: "Muitos pacientes chegam assustados à sessão após sonhar com a morte de um familiar ou com a própria morte, temendo uma premonição literal. Qual é a orientação clínica junguiana diante de sonhos de morte?",
      options: [
        "Confirmar o caráter premonitório literal do sonho e sugerir evitar sair de casa na semana.",
        "Dizer friamente que sonhos não têm significado algum e encerrar o tema sem escutar o medo.",
        "Aplicar um dicionário universal garantindo que sonhar com morte anuncia ganho financeiro súbito.",
        "Acolher o medo e lê-la simbolicamente como fim de fase ou velha atitude (mortificatio) rumo ao novo."
      ],
      correctIndex: 3,
      explanation: "Na clínica junguiana (Jung, OC Vol. 16/1; von Franz), sonhos com morte ou funerais raramente têm caráter literal: a morte é um dos símbolos mais potentes de transformação psíquica — anunciando o encerramento de um apego, vínculo antigo ou fase de vida — sem deixar de acolher com sensibilidade o medo humano real que despertam."
    },
    {
      id: "jung-problema-sonhos-e05",
      difficulty: "facil",
      question: "Duas pacientes sonham na mesma semana com um 'mar agitado'. A primeira cresceu feliz velejando com o pai; a segunda quase se afogou na infância. O que esse contraste demonstra na clínica junguiana?",
      options: [
        "Que o sentido do símbolo depende primeiro das associações pessoais, invalidando códigos fixos.",
        "Que o mar possui exatamente o mesmo significado de perigo mortal em qualquer sonho humano.",
        "Que apenas a segunda paciente teve um sonho clinicamente relevante por envolver trauma real.",
        "Que o analista deve apresentar primeiro o mito de Poseidon antes de ouvir as duas pacientes."
      ],
      correctIndex: 0,
      explanation: "Esse exemplo ilustra a regra de ouro de Jung (OC, Vol. 16/1): embora o mar carregue paralelos universais com o inconsciente, para a primeira paciente pode evocar aventura vital e vínculo paterno, enquanto para a segunda pode condensar pânico de submersão. Por isso as associações pessoais precedem sempre a amplificação cultural."
    },
    {
      id: "jung-problema-sonhos-e06",
      difficulty: "facil",
      question: "Um analisando relata com frustração que raramente lembra seus sonhos ao acordar e teme 'não servir para a análise junguiana'. Qual postura clínica é coerente com a Psicologia Analítica?",
      options: [
        "Encerrar o processo terapêutico, pois sem relatos oníricos semanais não há análise possível.",
        "Retirar a pressão e trabalhar também sintomas, vínculos e imagens diurnas, facilitando o retorno.",
        "Prescrever despertares bruscos a cada noventa minutos à noite para forçar o registro de sonhos.",
        "Pedir que o paciente invente sonhos fictícios antes da sessão para treinar a amplificação."
      ],
      correctIndex: 1,
      explanation: "Embora os sonhos sejam via privilegiada na clínica junguiana, Jung e os pós-junguianos lembram que o inconsciente fala por múltiplas linguagens (complexos cotidianos, corpo, transferência, expressões artísticas e fantasias). Pressionar o paciente aumenta a ansiedade e bloqueia ainda mais a recordação."
    },
    {
      id: "jung-problema-sonhos-e07",
      difficulty: "facil",
      question: "Qual prática simples e cuidadosa costuma ser sugerida na clínica junguiana a pacientes interessados em cultivar um 'diário de sonhos'?",
      options: [
        "Reescrever o sonho horas depois corrigindo absurdos para formar um conto literário coerente.",
        "Consultar logo um dicionário de sonhos na internet antes de anotar o que sentiu ao acordar.",
        "Anotar logo ao acordar no presente, mantendo detalhes estranhos, emoções e um título espontâneo.",
        "Compartilhar o sonho diariamente em redes sociais para colher interpretações antes da terapia."
      ],
      correctIndex: 2,
      explanation: "Registrar o sonho logo ao acordar (mantendo sua textura bruta, absurdos e emoções, sem 'consertar' a narrativa) preserva a fidelidade à imagem original (Jung; Johnson, 1986; Hillman). Dar um título espontâneo ao sonho frequentemente já ilumina o tema central antes mesmo da sessão."
    },
    {
      id: "jung-problema-sonhos-e08",
      difficulty: "facil",
      question: "Adultos já formados há décadas frequentemente relatam sonhos recorrentes chegando atrasados a uma prova escolar sem estudar. Na escuta junguiana (confirmada por associações pessoais), esse motivo típico costuma sinalizar:",
      options: [
        "Necessidade objetiva de matricular-se novamente na escola para sanar lacunas acadêmicas.",
        "Ruído neurológico sem nenhuma ligação com pressões emocionais da vida adulta atual.",
        "Confirmação de que o sonhador superou definitivamente toda forma de autocrítica ou medo.",
        "Ativação de complexo de desempenho ou medo de despreparo diante de um desafio atual."
      ],
      correctIndex: 3,
      explanation: "Sonhos típicos de exame ou atraso (Jung, 1974) costumam emergir quando o adulto enfrenta uma nova responsabilidade, julgamento externo ou transição na qual duvida da própria suficiência — ou, inversamente, quando o inconsciente lembra que ele já possui recursos maduros que esqueceu sob estresse."
    },
    {
      id: "jung-problema-sonhos-e09",
      difficulty: "facil",
      question: "No simbolismo onírico frequente na clínica (sempre validado pelas associações do sonhador), o que costumam evocar sonhos com a descoberta de cômodos desconhecidos, porões ou sótãos em uma casa familiar?",
      options: [
        "Expansão da estrutura psíquica, revelando potenciais ou camadas do inconsciente ainda inexplorados.",
        "Obrigação concreta de realizar reformas estruturais imediatas na residência atual do paciente.",
        "Sinal exclusivo de rigidez defensiva que impede qualquer processo de mudança na psicoterapia.",
        "Prova de que o sonho pertence ao nível objetivo literal sem nenhuma dimensão subjetiva."
      ],
      correctIndex: 0,
      explanation: "Em 'Memórias, Sonhos, Reflexões' (1961), o próprio Jung narrou seu famoso sonho da casa de múltiplos andares descendo até um porão pré-histórico — decisivo para intuir o inconsciente coletivo. Na clínica, descobrir quartos novos na própria casa costuma apontar expansão da personalidade e recursos ainda não habitados pelo Ego."
    },
    {
      id: "jung-problema-sonhos-e10",
      difficulty: "medio",
      question: "Como o clínico junguiano decide, diante de um sonho que traz uma pessoa conhecida (como um colega ou cônjuge), se deve priorizar o 'nível objetivo' ou o 'nível subjetivo' (Jung, OC Vol. 7/1 e 16/1)?",
      options: [
        "Aplica-se exclusivamente o nível subjetivo em todos os sonhos, ignorando vínculos externos reais.",
        "Pessoas atuais e realistas pedem olhar objetivo; distantes ou simbólicas, subjetivo — podendo somar-se.",
        "Usa-se o nível objetivo apenas para sonhos de homens e o subjetivo apenas para sonhos de mulheres.",
        "Usa-se o nível objetivo em pesadelos e o nível subjetivo exclusivamente em sonhos com animais."
      ],
      correctIndex: 1,
      explanation: "Jung (OC, Vol. 7/1 e 16/1) evitou dogmatismos: se um paciente sonha com seu chefe abusivo real, ignorar o nível objetivo seria negligenciar um problema concreto de trabalho; contudo, indagar também o nível subjetivo ('onde existe esse tirano dentro de mim?') amplia a autonomia interna. Frequentemente as duas leituras se complementam."
    },
    {
      id: "jung-problema-sonhos-e11",
      difficulty: "medio",
      question: "Na estrutura dramática dos sonhos proposta por Jung (Exposição → Desenvolvimento → Peripécia → Lise), qual é o significado clínico de um pesadelo que se interrompe abruptamente no clímax (sem lise), acordando o sonhador em pânico?",
      options: [
        "Indica que o sonho carece de estrutura psicológica e não deve ser levado para a análise.",
        "Comprova que o problema foi plenamente resolvido durante o sono, dispensando elaboração.",
        "Sinaliza que o Ego ainda não tem resposta para sustentar a crise, marcando o ponto de trabalho.",
        "Demonstra que o sonhador deve alterar a posição corporal ao dormir para completar o enredo."
      ],
      correctIndex: 2,
      explanation: "Em OC, Vol. 16/1, Jung observou que a ausência de lise (desfecho) em sonhos angustiantes revela um impasse vivo: o Ego onírico acorda em fuga exatamente no ponto crítico (peripécia) em que o conflito exige uma nova postura. Trabalhar o sonho em sessão — ou via imaginação ativa quando indicado — ajuda a construir a resposta faltante."
    },
    {
      id: "jung-problema-sonhos-e12",
      difficulty: "medio",
      question: "No clássico guia clínico 'Inner Work' (1986), Robert A. Johnson sistematizou a Imaginação Ativa em quatro passos claros. Qual sequência descreve fielmente esses quatro passos?",
      options: [
        "Sugestão hipnótica, eliminação da figura sombria, repetição positiva e esquecimento da cena.",
        "Leitura de dicionário simbólico, pesquisa mitológica erudita, debate lógico e encerramento.",
        "Devaneio passivo livre, controle total do roteiro pelo Ego, evitação ética e registro secreto.",
        "Convidar a imagem, dialogar respeitando sua autonomia, pôr o ético e concretizar na vida real."
      ],
      correctIndex: 3,
      explanation: "A partir dos textos de Jung (OC, Vol. 8/2 e 14) e Barbara Hannah, Robert A. Johnson (1986) condensou o método em quatro tempos: convite atento à imagem, diálogo honesto sem manipulá-la, posicionamento ético do Ego desperto e concretização no mundo real (ritual ou atitude concreta) para que o insight não evapore em fantasia."
    },
    {
      id: "jung-problema-sonhos-e13",
      difficulty: "medio",
      question: "Um paciente em análise há três meses sonha que o consultório está alagado, mas o analista lê um jornal distraído enquanto o paciente salva os livros. Como a clínica junguiana lê esse 'sonho de transferência'?",
      options: [
        "Examina nível objetivo (possível falha real de sintonia) e subjetivo (parte interna distraída).",
        "Descarta-o imediatamente como resistência hostil do paciente sem avaliar a contratransferência.",
        "Interpreta-o apenas como crítica infundada que prova a necessidade de encerrar o atendimento.",
        "Aplica amplificação mitológica sobre o Dilúvio evitando conversar sobre o vínculo terapêutico."
      ],
      correctIndex: 0,
      explanation: "Jung (OC, Vol. 16/1) considerava preciosos os sonhos em que o analista aparece: eles funcionam como espelho ético do campo terapêutico. O clínico humilde verifica primeiro se realmente esteve distraído ou pouco continente (nível objetivo), antes de explorar também o que a figura do 'analista distraído' representa internamente no paciente (nível subjetivo)."
    },
    {
      id: "jung-problema-sonhos-e14",
      difficulty: "medio",
      question: "Nos Seminários sobre Sonhos de Crianças (1936–1940), Carl Gustav Jung examinou sonhos precoces lembrados desde os 3 ou 4 anos. Qual descoberta marcante ele destacou sobre esses sonhos infantis?",
      options: [
        "Crianças abaixo dos sete anos não sonham com símbolos arquetípicos, apenas com brinquedos.",
        "Grandes sonhos infantis antecipam temas de uma vida e refletem conflitos inconscientes dos pais.",
        "Pesadelos infantis devem ser tratados com imaginação ativa solitária intensiva aos quatro anos.",
        "Sonhos da infância perdem completamente qualquer relevância quando recordados na análise adulta."
      ],
      correctIndex: 1,
      explanation: "Nos seminários de Zurique ('Sonhos de Crianças', 1936–1940), Jung notou que alguns sonhos infantis carregam profundidade arquetípica surpreendente — quase como uma 'síntese antecipada' de desafios de toda uma vida — e alertou que crianças mergulhadas na participation mystique familiar frequentemente sonham os conflitos não elaborados dos pais."
    },
    {
      id: "jung-problema-sonhos-e15",
      difficulty: "medio",
      question: "Qual risco técnico ocorre quando o analista junguiano oferece interpretações brilhantes e fechadas de um sonho muito depressa, antes de o analisando elaborar suas próprias associações?",
      options: [
        "Acelera de modo ideal o processo de individuação reduzindo pela metade a duração da análise.",
        "Fortalece a autonomia simbólica do paciente ao fornecer um gabarito confiável aos sonhos.",
        "Rouba a descoberta viva do paciente, gerando intelectualização ou submissão e esfriando o símbolo.",
        "Elimina automaticamente o risco de projeções transferenciais sobre a figura do terapeuta."
      ],
      correctIndex: 2,
      explanation: "Jung (OC, Vol. 16/1) alertava que 'compreender um sonho' não é um exercício de virtuosismo intelectual do terapeuta. Quando o analista entrega interpretações prontas, coisifica o símbolo em signo morto e infantiliza o paciente; o sentido curativo emerge da co-construção respeitosa no ritmo do analisando."
    },
    {
      id: "jung-problema-sonhos-e16",
      difficulty: "medio",
      question: "Na clínica junguiana, como costumam ser compreendidos sonhos recorrentes em que o sujeito aparece nu ou sem roupas adequadas em público sentindo intenso embaraço (sempre verificando associações pessoais)?",
      options: [
        "Exclusivamente como sinal de exibicionismo reprimido sem vínculo com a identidade social.",
        "Como alerta literal de desorganização cognitiva impedindo escolher vestimentas adequadas.",
        "Como prova de que a Persona foi completamente eliminada e o sujeito atingiu iluminação.",
        "Como vulnerabilidade sob a Persona: medo de perder a fachada ou convite a mais autenticidade."
      ],
      correctIndex: 3,
      explanation: "As roupas frequentemente simbolizam a Persona — o revestimento social com o qual nos apresentamos ao mundo (Jung, OC Vol. 7/2). Sonhar-se nu em público costuma constelar o pavor de perder a fachada de competência (ou síndrome do impostor), mas também pode apontar o desejo inconsciente de despir máscaras sufocantes."
    },
    {
      id: "jung-problema-sonhos-e17",
      difficulty: "medio",
      question: "Quando animais aparecem em sonhos na clínica junguiana (como um cão faminto trancado ou um cavalo indomável), qual dimensão da psique eles frequentemente personificam no nível subjetivo?",
      options: [
        "A camada instintiva e vital da psique, cujo cuidado consciente devolve vigor e espontaneidade.",
        "Apenas lembranças literais de visitas a zoológicos infantis sem ressonância psicológica atual.",
        "A função Pensamento Extrovertido operando em seu nível máximo de abstração matemática formal.",
        "A confirmação literal de que o sonhador deve adotar imediatamente o animal visto no sonho."
      ],
      correctIndex: 0,
      explanation: "Na psicologia analítica (Jung, OC Vol. 9/1 e 12; von Franz), animais simbolizam frequentemente a sabedoria instintiva e a natureza orgânica da psique. Um animal faminto ou preso no sonho de alguém excessivamente intelectual costuma retratar a vitalidade corporal e afetiva negligenciada pedindo cuidado consciente."
    },
    {
      id: "jung-problema-sonhos-e18",
      difficulty: "medio",
      question: "Uma paciente sonha repetidamente tentando gritar por ajuda sem que saia som de sua garganta. Ao ligar o sonho à vigília — na qual jamais consegue dizer 'não' à família —, qual leitura junguiana faz sentido?",
      options: [
        "O sonho aponta apenas um quadro otorrinolaringológico agudo sem relação com seus vínculos.",
        "O sonho espelha dramaticamente sua perda de voz diurna, confrontando o custo de calar limites.",
        "O sonho confirma que manter silêncio dócil diante da família é o caminho ideal de harmonia.",
        "O sonho revela realização disfarçada de um desejo infantil de abandonar completamente a fala."
      ],
      correctIndex: 1,
      explanation: "Sonhos junguianos não apenas compensam pelo oposto; muitas vezes espelham dramaticamente (de modo hiper-realista) uma situação psicológica que o Ego minimiza de dia ('eu só estou sendo legal'). Ver-se sem voz no sonho rompe a racionalização e evidencia a urgência de recuperar assertividade e limites."
    },
    {
      id: "jung-problema-sonhos-e19",
      difficulty: "dificil",
      question: "Em 'Mysterium Coniunctionis' (OC, Vol. 14) e nos ensinamentos sobre Imaginação Ativa, por que Carl Gustav Jung insistiu que o compromisso ético na vida cotidiana após o diálogo imaginário é obrigatório?",
      options: [
        "Para converter toda imagem inconsciente em uma regra moral rígida válida para qualquer paciente.",
        "Porque a imaginação ativa só produz efeitos se for acompanhada de punições voluntárias ao Ego.",
        "Porque sem ação ética no real, o diálogo vira estetismo narcísico ou inflação sem mudança.",
        "Porque Jung proibia qualquer uso de desenho, escrita ou escultura na elaboração dos sonhos."
      ],
      correctIndex: 2,
      explanation: "Jung (OC, Vol. 14, § 753) alertou enfaticamente que 'o entendimento sem obrigação ética não cura': se um paciente dialoga com a Sombra ou com uma figura onírica em imaginação ativa e descobre uma verdade importante, mas continua agindo com a mesma omissão ou manipulação na vigília, a energia do processo se perde ou se volta contra ele."
    },
    {
      id: "jung-problema-sonhos-e20",
      difficulty: "dificil",
      question: "Na pesquisa empírica contemporânea sobre sonhos em psicoterapia analítica (como a 'Análise Estrutural de Séries Oníricas' — SDA — de Christian Roesler, 2018), qual achado sustenta a prática clínica junguiana?",
      options: [
        "Sonhos não guardam correspondência estrutural com os conflitos clínicos tratados em terapia.",
        "Apenas sonhos interpretados por dicionários simbólicos fixos exibem consistência longitudinal.",
        "O Ego onírico permanece imutável mesmo após anos de psicoterapia analítica bem-sucedida.",
        "Séries oníricas têm padrões coerentes cuja evolução (maior agência do Ego) acompanha a melhora."
      ],
      correctIndex: 3,
      explanation: "Christian Roesler ('Structural Dream Analysis', 2018) conduziu estudos sistemáticos com análises cegas de séries oníricas de pacientes em terapia junguiana, corroborando empiricamente a intuição de Jung: os sonhos mapeiam com precisão os complexos centrais e registram progressivamente a ampliação da agência e integração do Ego ao longo do tratamento."
    },
    {
      id: "jung-problema-sonhos-e21",
      difficulty: "dificil",
      question: "Ao comparar a 'Terapia de Ensaio de Imagens' (IRT, protocolo baseado em evidências para pesadelos crônicos/TEPT) com a 'Imaginação Ativa' junguiana, qual diferença técnica deve orientar o clínico?",
      options: [
        "A IRT reescreve o roteiro por segurança no trauma; a imaginação ativa dialoga com a imagem autônoma.",
        "Ambas são técnicas rigorosamente idênticas que proíbem qualquer participação consciente do Ego.",
        "A imaginação ativa junguiana é primeira linha imediata em crises psicóticas e dissociação aguda.",
        "A IRT usa amplificação mitológica alquímica enquanto a imaginação ativa restringe-se à reescrita."
      ],
      correctIndex: 0,
      explanation: "A clínica integrativa contemporânea respeita a especificidade de cada método: em pesadelos pós-traumáticos repetitivos (TEPT), intervenções estabilizadoras como a IRT devolvem controle e reduzem o hiperalerta; já a imaginação ativa junguiana pressupõe Ego coeso capaz de dialogar com a alteridade autônoma da imagem sem desorganização."
    },
    {
      id: "jung-problema-sonhos-e22",
      difficulty: "dificil",
      question: "Em 'A Aplicabilidade Prática da Análise dos Sonhos' (OC, Vol. 16/1), Jung discutiu casos raros de 'sonhos de advertência' ou valor prognóstico. Qual característica clínica define esses sonhos sem pensamento mágico?",
      options: [
        "Funcionam como profecias sobrenaturais inevitáveis que anulam qualquer cuidado médico real.",
        "Captam sinais orgânicos, estresse extremo ou riscos negados pelo Ego, convidando à prudência.",
        "Ocorrem exclusivamente quando o paciente consulta astrologia antes de iniciar a psicoterapia.",
        "Devem ser ocultados do paciente em todas as circunstâncias para proteger sua confiança egoica."
      ],
      correctIndex: 1,
      explanation: "Jung (OC, Vol. 16/1) mostrou — inclusive relatando casos de montanhistas ou pacientes com doenças orgânicas silenciosas — que o inconsciente registra percepções corporais e riscos psicológicos abaixo do limiar consciente. Longe de misticismo, tais sonhos operam como alertas realistas que merecem escuta sóbria e, se cabível, exames médicos ou proteção clínica."
    },
    {
      id: "jung-problema-sonhos-e23",
      difficulty: "dificil",
      question: "Por que Jung (OC, Vol. 16/1) afirmou que, diante de um sonho altamente arquetípico e numinoso ('grande sonho'), a amplificação mitológica deve ser usada com sobriedade e ancorada na vida concreta do sonhador?",
      options: [
        "Porque grandes sonhos jamais trazem imagens encontradas em mitologias de culturas antigas.",
        "Porque o analista junguiano é proibido de mencionar qualquer paralelo cultural em consultório.",
        "Porque exaltar o brilho mítico sem traduzi-lo em passos concretos pode gerar inflação do Ego.",
        "Porque grandes sonhos expressam apenas restos diurnos banais sem carga energética profunda."
      ],
      correctIndex: 2,
      explanation: "Um grande sonho numinoso fascina facilmente o Ego, que corre o risco de sentir-se 'escolhido' ou especial demais (inflação psíquica; Jung, OC Vol. 7/2 e 16/1). A boa prática clínica honra a grandeza do símbolo, mas pergunta sempre com sobriedade: 'O que essa imagem pede hoje de concreto, ético e humilde na sua rotina?'"
    },
    {
      id: "jung-problema-sonhos-e24",
      difficulty: "dificil",
      question: "Na teoria onírica contemporânea em diálogo com Jung (Ernest Hartmann, 'The Nature and Functions of Dreaming', 2011; Zhu, 2013), qual convergência aproxima a neurociência afetiva do sono REM da visão junguiana?",
      options: [
        "A neurociência confirmou que sonhos são apenas disparos neuronais aleatórios sem função emocional.",
        "Os estudos de sono REM validaram literalmente a existência de um dicionário universal de códigos.",
        "A neurociência demonstrou que o sono REM tem como única função censurar desejos infantis.",
        "O sonhar cria metáforas guiadas pela emoção para integrar vivências, ecoando a autorregulação."
      ],
      correctIndex: 3,
      explanation: "Ernest Hartmann (2011) e pesquisas sobre sono REM (Zhu, 2013) mostram que o sonho hiperassociativo cria metáforas guiadas pela emoção central para metabolizar experiências novas e dolorosas — convergindo notavelmente com a visão não-disfarçada, simbólica e autorreguladora de Jung, ainda que sem endossar teses metafísicas."
    },
    {
      id: "jung-problema-sonhos-e25",
      difficulty: "dificil",
      question: "Na técnica de trabalho com sonhos da Psicologia Arquetípica de James Hillman ('O Sonho e o Mundo das Trevas', 1979), qual crítica radical ele dirige à leitura predominantemente 'compensatória a serviço do Ego diurno'?",
      options: [
        "Reduzir o sonho a lições úteis coloniza o mundo noturno; propõe habitá-lo em seus próprios termos.",
        "Sonhos não devem ser trabalhados em psicoterapia por serem incompatíveis com a alma imaginal.",
        "Todo sonho deve ser traduzido rapidamente em metas comportamentais pragmáticas para a semana.",
        "Propõe retornar estritamente à teoria freudiana da realização disfarçada de desejos infantis."
      ],
      correctIndex: 0,
      explanation: "Em 'O Sonho e o Mundo das Trevas' ('The Dream and the Underworld', 1979), James Hillman lançou um contraponto estimulante à escola clássica: advertiu contra domesticar o sonho como 'consultor prático' do Ego diurno, convidando o clínico a descer à atmosfera própria da imagem noturna — perspectiva que enriquece a escuta quando equilibrada com o cuidado clínico concreto."
    },
    {
      id: "jung-problema-sonhos-e26",
      difficulty: "dificil",
      question: "Qual síntese metodológica integra com rigor os pilares essenciais do trabalho clínico junguiano com sonhos e pesadelos (Jung, OC Vol. 16/1; von Franz; Roesler)?",
      options: [
        "Aplicar dicionário fixo, priorizar associação livre distante e usar imaginação ativa em todos.",
        "Postura de 'não saber', contexto diurno, associações pessoais, amplificação sóbria e validação viva.",
        "Interpretar cada figura apenas na transferência infantil, rejeitando compensação e prospecção.",
        "Substituir o relato do paciente por mitos escolhidos pelo analista até cessarem os pesadelos."
      ],
      correctIndex: 1,
      explanation: "Essa sequência condensa a disciplina ética e técnica da clínica onírica junguiana: humildade fenomenológica diante do texto do sonho, contexto de vigília, circunambulação pessoal, amplificação cultural sóbria quando pertinente, discernimento entre nível objetivo/subjetivo e verificação longitudinal na vida e na série de sonhos."
    }
  ]);
})();
