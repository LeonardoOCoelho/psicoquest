(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. PSICOLOGIA ESCOLAR CRITICA & FUNDAMENTOS (20 Q: 7F / 7M / 6D)
  // =========================================================================
  add("esc-teoria-fundamentos", [
    {
      id: "esc-teoria-fundamentos-e01",
      difficulty: "facil",
      question: "Nos estudos históricos sobre a constituição da Psicologia Escolar no Brasil (Mitsuko Antunes; Patto), qual instituição criada no início do século XX marcou a inserção da psicologia experimental na escola para classificar e selecionar alunos?",
      options: [
        "Os Laboratórios de Pedagogia Experimental anexos às Escolas Normais, focados em mensuração e triagem de escolares.",
        "Os Conselhos Escolares Democráticos de bairro, criados para gerir coletivamente o currículo das séries iniciais.",
        "Os Centros de Atenção Psicossocial Infantojuvenil, vinculados diretamente à reforma sanitária da rede pública.",
        "Os Núcleos de Educação Popular Libertadora, estruturados para alfabetizar trabalhadores urbanos e rurais."
      ],
      correctIndex: 0,
      explanation: "Mitsuko Antunes (2008) e Maria Helena Souza Patto (1990) registram que a Psicologia entrou na escola brasileira no início do século XX por meio de Laboratórios de Pedagogia Experimental (como o da Escola Normal de São Paulo, com Ugo Pizzoli) e clínicas de orientação infantil. O objetivo inicial era medir capacidades e homogeneizar turmas sob lógica médico-higienista."
    },
    {
      id: "esc-teoria-fundamentos-e02",
      difficulty: "facil",
      question: "Na Psicologia Escolar crítica brasileira, o que significa o movimento de 'deslocamento do foco do indivíduo para as relações escolares'?",
      options: [
        "Substituir a escuta dos estudantes por relatórios estatísticos exclusivos sobre a infraestrutura predial da escola.",
        "Compreender o sofrimento e o não aprender no entrelaçamento das práticas pedagógicas, vínculos e contexto social.",
        "Ignorar as necessidades singulares de cada criança, tratando toda a turma de forma homogênea e padronizada.",
        "Transferir integralmente a responsabilidade pelo fracasso escolar dos alunos para falhas morais dos docentes."
      ],
      correctIndex: 1,
      explanation: "Deslocar o olhar do 'aluno-problema' para a rede de relações escolares (Patto; Marilene Proença; CREPOP/CFP) significa analisar como práticas pedagógicas, organização institucional e desigualdades produzem dificuldades de escolarização. Não se trata de negar a singularidade do sujeito nem de culpabilizar professores individualmente, mas de compreender o fenômeno em sua totalidade histórica."
    },
    {
      id: "esc-teoria-fundamentos-e03",
      difficulty: "facil",
      question: "A Psicologia Escolar crítica questiona o chamado 'modelo clínico-adaptacionista' na educação porque essa perspectiva:",
      options: [
        "Promove assembleias participativas frequentes que retiram a centralidade das provas bimestrais na escola.",
        "Prioriza o trabalho preventivo em grupo com professores e famílias em detrimento das avaliações diagnósticas.",
        "Busca ajustar o estudante às exigências da instituição sem questionar práticas escolares excludentes ou precárias.",
        "Enfatiza exclusivamente fatores econômicos macroestruturais e recusa qualquer intervenção dentro das escolas."
      ],
      correctIndex: 2,
      explanation: "No modelo clínico-adaptacionista (Patto, 1984; Meira & Antunes, 2003), a escola é tomada como instituição neutra e adequada, cabendo ao psicólogo 'consertar' ou adaptar o estudante desviante. A virada crítica denuncia esse adaptacionismo por naturalizar desigualdades e reproduzir o fracasso escolar."
    },
    {
      id: "esc-teoria-fundamentos-e04",
      difficulty: "facil",
      question: "Qual entidade científica brasileira, fundada em 1990, desempenhou papel decisivo na articulação acadêmica e política da Psicologia Escolar e Educacional no país?",
      options: [
        "A Associação Brasileira de Psiquiatria da Infância e Adolescência, voltada à prescrição psicofarmacológica escolar.",
        "O Conselho Nacional de Educação Psicométrica, responsável pela obrigatoriedade de testes de QI nas redes municipais.",
        "A Federação de Clínicas Escolares Particulares, dedicada à regulamentação da psicoterapia dentro das escolas.",
        "A Associação Brasileira de Psicologia Escolar e Educacional (ABRAPEE), promotora de pesquisa, formação e políticas."
      ],
      correctIndex: 3,
      explanation: "Fundada em 1990, a ABRAPEE (junto ao GT de Psicologia Escolar da ANPEPP e ao sistema Conselhos CFP/CRPs) tem sido protagonista na produção científica crítica, na publicação da revista Psicologia Escolar e Educacional e na mobilização por políticas públicas voltadas à inserção qualificada do psicólogo na educação."
    },
    {
      id: "esc-teoria-fundamentos-e05",
      difficulty: "facil",
      question: "Na visão de Raquel Guzzo sobre a atuação preventiva e crítica da Psicologia na escola pública, qual é o papel estratégico do psicólogo no cotidiano escolar?",
      options: [
        "Estar presente de modo contínuo no cotidiano da escola, promovendo emancipação, convivência e garantia de direitos.",
        "Atuar apenas como consultor externo eventual chamado pela diretoria quando ocorrem episódios disciplinares extremos.",
        "Concentrar o trabalho na aplicação anual de baterias de prontidão para alfabetização nas turmas da educação infantil.",
        "Manter neutralidade política absoluta diante de situações de vulnerabilidade social e discriminação no território."
      ],
      correctIndex: 0,
      explanation: "Raquel Guzzo (2005; 2011) defende uma Psicologia Escolar preventiva, politicamente comprometida com a escola pública e inserida no cotidiano institucional. Para a autora, a presença contínua do psicólogo permite acompanhar processos de desenvolvimento, fortalecer a comunidade e atuar na promoção de direitos e transformação social."
    },
    {
      id: "esc-teoria-fundamentos-e06",
      difficulty: "facil",
      question: "De acordo com as Referências Técnicas do CREPOP/CFP para a Educação Básica, qual atitude ética orienta o trabalho do psicólogo frente às múltiplas queixas cotidianas da escola?",
      options: [
        "Aceitar imediatamente o diagnóstico informal trazido pela gestão e iniciar psicoterapia individual na sala de apoio.",
        "Realizar leitura institucional ampliada, escutando diferentes segmentos antes de propor intervenções coletivas.",
        "Emitir relatórios sigilosos apenas para a direção escolar, evitando envolver famílias e estudantes nas discussões.",
        "Encaminhar todos os alunos com notas abaixo da média para avaliação neurológica antes de observar a sala de aula."
      ],
      correctIndex: 1,
      explanation: "As Referências Técnicas do CREPOP/CFP (2013; 2019) orientam que o psicólogo escolar não opere sob demanda imediata e individualizante, mas construa um diagnóstico institucional participativo. Escutar professores, estudantes, famílias e funcionários permite compreender a produção coletiva das dificuldades e formular ações contextualizadas."
    },
    {
      id: "esc-teoria-fundamentos-e07",
      difficulty: "facil",
      question: "Ao criticar as explicações biologizantes do fracasso escolar presentes na história da Psicologia, Maria Helena Souza Patto demonstra que tais teorias historicamente serviram para:",
      options: [
        "Expandir o financiamento público da educação básica e valorizar os salários do magistério nas periferias.",
        "Democratizar o acesso ao ensino superior ao comprovar a igualdade plena de condições entre classes sociais.",
        "Naturalizar a exclusão escolar das classes populares, atribuindo desigualdades sociais a supostos defeitos orgânicos.",
        "Substituir o uso de testes padronizados por avaliações qualitativas participativas conduzidas pelos estudantes."
      ],
      correctIndex: 2,
      explanation: "Em 'A Produção do Fracasso Escolar' (1990), Patto reconstitui a trajetória do racismo científico, da medicina higienista e da psicometria adaptacionista, evidenciando que a biologização converte contradições de classe e raça em supostas deficiências individuais. Esse mecanismo ideológico absolve o Estado e a escola desigual."
    },
    {
      id: "esc-teoria-fundamentos-e08",
      difficulty: "medio",
      question: "Na década de 1980, a publicação de 'Psicologia e Ideologia' (1984) por Maria Helena Souza Patto inaugurou uma revisão epistemológica no Brasil. Qual tese central fundamenta essa obra?",
      options: [
        "A Psicologia Escolar precisa abandonar fundamentos teóricos em favor de protocolos técnicos estritamente neutros.",
        "O fracasso escolar decorre sobretudo da desestruturação afetiva materna nas famílias trabalhadoras urbanas.",
        "A aplicação rigorosa de testes projetivos substitui com vantagem os testes de inteligência na triagem de alunos.",
        "A Psicologia Escolar tradicional atuou como instrumento ideológico de adaptação ao reproduzir relações de dominação."
      ],
      correctIndex: 3,
      explanation: "Em 'Psicologia e Ideologia: uma introdução crítica à psicologia escolar' (1984), Patto analisa como a Psicologia historicamente vinculou-se aos interesses da ordem capitalista e da meritocracia liberal. Ao psicologizar problemas sociais sob aparência de neutralidade científica, legitimou a seletividade do sistema escolar."
    },
    {
      id: "esc-teoria-fundamentos-e09",
      difficulty: "medio",
      question: "Segundo Marisa Eugênia Melillo Meira e Mitsuko Antunes, qual é o objeto específico de atuação da Psicologia Escolar em uma perspectiva histórico-crítica?",
      options: [
        "O encontro entre o sujeito humano em constituição e o processo educativo escolar em suas determinações históricas.",
        "O tratamento psicoterápico exclusivo dos transtornos emocionais que impedem o aluno de acompanhar o currículo.",
        "A seleção vocacional precoce de crianças do ensino fundamental para otimizar o mercado de trabalho regional.",
        "A fiscalização técnica do cumprimento burocrático do regimento disciplinar por docentes e gestores públicos."
      ],
      correctIndex: 0,
      explanation: "Meira (2003) e Antunes (2008) definem o objeto da Psicologia Escolar no ponto de encontro entre a subjetividade humana e a educação como processo social de apropriação da cultura historicamente produzida. Assim, a atuação volta-se a mediar condições objetivas e subjetivas para que todos se apropriem do conhecimento."
    },
    {
      id: "esc-teoria-fundamentos-e10",
      difficulty: "medio",
      question: "Na análise crítica sobre a 'teoria da carência cultural' (também chamada de privação cultural), qual mudança retórica ela introduziu em relação às antigas teorias racistas e inatistas, mantendo porém o mesmo efeito excludente?",
      options: [
        "Passou a culpar exclusivamente o financiamento público insuficiente pela precariedade das escolas de periferia.",
        "Trocou o suposto 'déficit biológico herdado' por um suposto 'déficit cultural e linguístico familiar' dos pobres.",
        "Eliminou o uso de rótulos negativos nas escolas ao reconhecer a legitimidade plena das culturas populares.",
        "Substituiu a psicometria por intervenções comunitárias coletivas centradas na autonomia das famílias periféricas."
      ],
      correctIndex: 1,
      explanation: "Patto (1990) mostra que, quando o determinismo biológico e racial perdeu legitimidade científica após a Segunda Guerra, a teoria da carência cultural (anos 1960–70) reeditou o preconceito de classe em chave ambientalista. Em vez de 'inferioridade genética', atribuiu o fracasso a um ambiente familiar pobre supostamente 'carente' de estímulos, linguagem e valores."
    },
    {
      id: "esc-teoria-fundamentos-e11",
      difficulty: "medio",
      question: "Em uma escola municipal, os professores afirmam no conselho de classe que 'a turma do 5º ano B não aprende porque as famílias não têm estrutura'. À luz da Psicologia Escolar crítica (Patto; Proença), como o psicólogo deve manejar essa fala?",
      options: [
        "Concordar com o diagnóstico coletivo da equipe e propor palestras corretivas ensinando os pais a educar filhos.",
        "Repreender formalmente os professores por preconceito de classe e registrar denúncia imediata na secretaria.",
        "Acolher a angústia docente, problematizar visões estereotipadas e investigar práticas pedagógicas e vínculos reais.",
        "Solicitar avaliação psicológica individual de todos os alunos do 5º B para comprovar ou refutar o déficit familiar."
      ],
      correctIndex: 2,
      explanation: "A postura crítica (Marilene Proença; Beatriz Paula Souza; CREPOP) evita tanto aderir à culpabilização das famílias quanto culpabilizar ou confrontar moralmente os professores. Ao acolher a frustração docente e abrir investigação coletiva sobre condições de ensino, história da turma e diálogo com os responsáveis, rompe-se o ciclo de estigmatização."
    },
    {
      id: "esc-teoria-fundamentos-e12",
      difficulty: "medio",
      question: "Como Wanda Maria Junqueira de Aguiar e a Psicologia Sócio-Histórica compreendem o papel da categoria 'atividade' e da 'dimensão subjetiva da realidade' na análise da escola?",
      options: [
        "Defendem que a subjetividade do estudante é uma essência interna independente das condições materiais da escola.",
        "Sustentam que apenas fatores econômicos determinam a aprendizagem, tornando irrelevantes os sentidos pessoais.",
        "Propõem que o psicólogo meça traços estáveis de personalidade para prever o rendimento de cada turma anual.",
        "Analisam sentidos e significados produzidos pelos sujeitos na atividade escolar concreta, integrando social e singular."
      ],
      correctIndex: 3,
      explanation: "Wanda Aguiar e Ana Bock, na Psicologia Sócio-Histórica, articulam objetividade e subjetividade de modo dialético: sentidos pessoais e significados sociais constituem-se na atividade concreta dentro da escola. Essa leitura supera tanto o subjetivismo individualista quanto o determinismo mecânico, embasando intervenções transformadoras."
    },
    {
      id: "esc-teoria-fundamentos-e13",
      difficulty: "medio",
      question: "Qual distinção conceitual é destacada pela literatura brasileira contemporânea (Antunes; Martínez) entre 'Psicologia Educacional' e 'Psicologia Escolar'?",
      options: [
        "A Educacional foca produção teórica/pesquisa sobre processos educativos; a Escolar foca a prática profissional situada.",
        "A Educacional atua somente no ensino superior privado; a Escolar atua exclusivamente em creches municipais.",
        "A Educacional utiliza abordagem psicanalítica clássica; a Escolar restringe-se à análise experimental do comportamento.",
        "São campos antagônicos sem diálogo epistemológico, pois a teoria educacional não fundamenta a intervenção escolar."
      ],
      correctIndex: 0,
      explanation: "Mitsuko Antunes (2008) e Albertina Mitjáns Martínez distinguem, sem separar mecanicamente, a Psicologia Educacional (subárea de conhecimento voltada à pesquisa e teorização sobre processos psicológicos na educação) da Psicologia Escolar (campo de atuação profissional no contexto educativo), enfatizando sua unidade dialética teoria-prática."
    },
    {
      id: "esc-teoria-fundamentos-e14",
      difficulty: "medio",
      question: "Na proposta de atuação institucional preventiva da Psicologia Escolar (CREPOP/CFP; Guzzo), o que caracteriza o 'mapeamento institucional' no início do trabalho em uma escola?",
      options: [
        "A aplicação obrigatória de escalas comportamentais em todos os alunos para ranquear turmas de risco disciplinar.",
        "O reconhecimento coletivo da história, cultura, território, relações de poder e demandas reais daquela unidade escolar.",
        "A auditoria sigilosa das aulas docentes para relatar à secretaria quais professores precisam de punição técnica.",
        "A elaboração prévia de um pacote fixo de palestras padronizadas antes de conhecer a comunidade educativa local."
      ],
      correctIndex: 1,
      explanation: "O mapeamento ou diagnóstico institucional participativo (CREPOP/CFP; Marinho-Araujo & Almeida) é etapa inicial indispensável para conhecer a cultura escolar, os projetos existentes, as tensões relacionais e o território. Evita intervenções genéricas ou 'receitas prontas' desconectadas da realidade concreta daquela comunidade."
    },
    {
      id: "esc-teoria-fundamentos-e15",
      difficulty: "dificil",
      question: "Ao examinar as contribuições de Claisy Marinho-Araujo sobre a atuação institucional do psicólogo escolar, qual conceito central descreve a mediação voltada à conscientização e autonomia dos atores educativos?",
      options: [
        "A neutralidade clínica abstinente, evitando posicionamento diante de conflitos entre gestão, docentes e famílias.",
        "A psicometrização preventiva, baseada na detecção precoce de perfis cognitivos para agrupamento por nível.",
        "A mediação da tomada de consciência coletiva, mobilizando competências institucionais para transformar práticas.",
        "A terceirização terapêutica, garantindo que toda demanda emocional seja rapidamente retirada do espaço escolar."
      ],
      correctIndex: 2,
      explanation: "Claisy Marinho-Araujo (2010; 2014) propõe uma Psicologia Escolar de caráter institucional e preventivo focada na mediação do desenvolvimento humano e da tomada de consciência coletiva. O psicólogo atua como mediador junto a gestores, professores e estudantes para ressignificar concepções naturalizadas e construir práticas emancipatórias."
    },
    {
      id: "esc-teoria-fundamentos-e16",
      difficulty: "dificil",
      question: "Na análise crítica sobre a 'psicologização do cotidiano escolar' (Patto; Meira; Proença), qual paradoxo ocorre quando a escola recorre excessivamente a explicações psicológicas individualizadas?",
      options: [
        "A escola amplia a participação democrática dos estudantes e elimina o estigma sobre turmas com baixo rendimento.",
        "Os professores ganham plena autonomia pedagógica ao delegar decisões curriculares para laudos clínicos externos.",
        "Os conflitos estruturais desaparecem rapidamente, pois a interpretação emocional resolve carências materiais da rede.",
        "Problemas pedagógicos, políticos e institucionais são reduzidos a supostas falhas psíquicas, esvaziando o fazer docente."
      ],
      correctIndex: 3,
      explanation: "A psicologização da educação converte questões didáticas, organizacionais e socioeconômicas em atributos intrapsíquicos ('falta de maturidade', 'bloqueio afetivo', 'desestrutura familiar'). Paradoxalmente, isso desempodera o próprio professor — que passa a acreditar precisar de um especialista clínico para ensinar — e perpetua o fracasso escolar."
    },
    {
      id: "esc-teoria-fundamentos-e17",
      difficulty: "dificil",
      question: "Uma psicóloga escolar recém-empossada constata que, sempre que propõe reuniões coletivas com professores para discutir práticas avaliativas, a direção insiste que ela 'tire da sala os três alunos mais agitados do 3º ano'. Como operar a análise institucional da demanda sem romper o vínculo com a escola?",
      options: [
        "Reconhecer a urgência sentida pela equipe, observar o contexto das turmas e co-construir estratégias coletivas situadas.",
        "Recusar qualquer contato com os três alunos citados, alegando que a Psicologia Escolar crítica proíbe escutar crianças.",
        "Retirar os três alunos durante todas as manhãs para atendimento individual, conquistando confiança antes de dialogar.",
        "Encaminhar os três alunos imediatamente à psiquiatria e apresentar à gestão um projeto teórico abstrato sobre ideologia."
      ],
      correctIndex: 0,
      explanation: "Na atuação crítica (Marilene Proença; Machado; CREPOP), não se 'nega' a demanda nem se 'submete' a ela acriticamente: realiza-se sua desconstrução dialógica. Acolher a sobrecarga da gestão e dos professores, observar as dinâmicas em sala (inclusive escutando os estudantes no contexto) e pactuar intervenções coletivas preserva o vínculo e reposiciona o lugar do psicólogo."
    },
    {
      id: "esc-teoria-fundamentos-e18",
      difficulty: "dificil",
      question: "Na discussão sobre ética e compromisso social da Psicologia Escolar crítica (Guzzo; Bock; CREPOP), por que a alegação de 'neutralidade técnico-científica' do psicólogo dentro da escola pública é considerada insustentável?",
      options: [
        "Porque a Psicologia Escolar dispensa rigor científico e deve basear-se apenas em posicionamentos pessoais informais.",
        "Porque toda prática escolar produz efeitos políticos de inclusão ou exclusão, exigindo clareza ética a favor dos direitos.",
        "Porque o Código de Ética proíbe o uso de qualquer metodologia sistemática ou instrumento técnico no campo educacional.",
        "Porque a escola pública já superou desigualdades de classe e raça, restando apenas mediações afetivas interpessoais."
      ],
      correctIndex: 1,
      explanation: "Patto, Raquel Guzzo e o CREPOP/CFP demonstram que a suposta neutralidade técnica historicamente ocultou a adesão a projetos elitistas e excludentes. Rigor científico e posicionamento ético-político não se opõem: o psicólogo escolar precisa de fundamentação teórica sólida orientada pelos Princípios Fundamentais do Código de Ética e pelos direitos humanos."
    },
    {
      id: "esc-teoria-fundamentos-e19",
      difficulty: "dificil",
      question: "Em sua investigação etnográfica em uma escola pública periférica em 'A Produção do Fracasso Escolar', Maria Helena Souza Patto observou que o cotidiano institucional produzia o fracasso por meio de mecanismos sutis. Qual achado ilustra rigorosamente essa análise?",
      options: [
        "A constatação de que crianças pobres tinham vocabulário biologicamente insuficiente para compreender regras simples.",
        "A descoberta de que as famílias trabalhadoras desvalorizavam a escola e incentivavam deliberadamente a reprovação.",
        "A combinação de políticas descontínuas, precariedade docente, expectativas negativas e naturalização do preconceito.",
        "A prova empírica de que apenas a troca do método de alfabetização eliminaria integralmente a repetência escolar."
      ],
      correctIndex: 2,
      explanation: "Na segunda parte de 'A Produção do Fracasso Escolar' (1990), Patto analisa o dia a dia de uma escola pública e acompanha crianças multirrepetentes e suas famílias. Demonstrou que as famílias valorizavam intensamente a escolarização, enquanto a instituição — atravessada por precariedade, rotatividade, burocracia e preconceito — fabricava cotidianamente o fracasso."
    },
    {
      id: "esc-teoria-fundamentos-e20",
      difficulty: "dificil",
      question: "Ao diferenciar uma intervenção 'emergencial-remediativa' de uma atuação 'institucional-preventiva' na Psicologia Escolar crítica (Martínez; Marinho-Araujo; CREPOP), qual indicador melhor evidencia a consolidação da segunda?",
      options: [
        "O aumento mensal no número de alunos atendidos individualmente na sala da psicologia e encaminhados para laudos.",
        "A eliminação completa de conflitos interpessoais na escola por meio de vigilância disciplinar constante nos pátios.",
        "A centralização das decisões pedagógicas nas mãos do psicólogo, que passa a aprovar os planos de aula dos docentes.",
        "A incorporação de dispositivos coletivos de escuta, reflexão pedagógica e participação na rotina permanente da escola."
      ],
      correctIndex: 3,
      explanation: "Na perspectiva institucional-preventiva (CREPOP/CFP; Martínez, 2009), o sucesso do trabalho não se mede pelo volume de atendimentos individuais nem pela supressão autoritária de conflitos, mas pela criação de espaços permanentes de diálogo, fortalecimento da autonomia pedagógica, ressignificação das práticas excludentes e corresponsabilização da comunidade escolar."
    }
  ]);

  // =========================================================================
  // 2. TEORIAS DA APRENDIZAGEM NA ESCOLA (32 Q: 11F / 11M / 10D)
  // =========================================================================
  add("esc-teoria-aprendizagem", [
    {
      id: "esc-teoria-aprendizagem-e01",
      difficulty: "facil",
      question: "Na Teoria da Aprendizagem Significativa de David Ausubel, como se caracteriza a 'aprendizagem mecânica' (ou automática) em sala de aula?",
      options: [
        "Armazenamento literal e arbitrário de informações novas sem ancoragem substantiva em conhecimentos prévios.",
        "Construção ativa de conceitos complexos por meio de analogias conectadas à experiência prévia do aprendiz.",
        "Reorganização profunda da estrutura cognitiva provocada por mapas conceituais e debates colaborativos.",
        "Descoberta autônoma de princípios científicos mediante experimentação orientada em laboratório escolar."
      ],
      correctIndex: 0,
      explanation: "Para Ausubel (2000; Moreira, 2011), a aprendizagem mecânica ocorre quando o novo conteúdo é incorporado de forma arbitrária e literal, sem interação com subsunçores relevantes. Embora ocasionalmente útil no contato inicial com um campo totalmente inédito, tende ao esquecimento rápido e dificulta a transferência para situações novas."
    },
    {
      id: "esc-teoria-aprendizagem-e02",
      difficulty: "facil",
      question: "Na Epistemologia Genética de Jean Piaget aplicada à aprendizagem escolar, qual dupla de mecanismos complementares explica como o estudante constrói e reorganiza seus esquemas cognitivos diante de um conteúdo novo?",
      options: [
        "Condicionamento clássico e extinção experimental de respostas inadequadas.",
        "Assimilação do novo aos esquemas existentes e acomodação dos esquemas às exigências do objeto.",
        "Imitação mecânica de modelos adultos e repetição verbal sistemática até a retenção definitiva.",
        "Transferência inconsciente de afetos familiares e recalque dos conflitos cognitivos em sala."
      ],
      correctIndex: 1,
      explanation: "Na teoria piagetiana, aprender envolve o equilíbrio dinâmico entre assimilação (interpretar o objeto novo pelos esquemas disponíveis) e acomodação (modificar os esquemas diante de resistências ou novidades do objeto). Esse movimento contínuo de equilibração impulsiona níveis superiores de compreensão."
    },
    {
      id: "esc-teoria-aprendizagem-e03",
      difficulty: "facil",
      question: "Segundo a Psicogênese da Língua Escrita (Emília Ferreiro & Ana Teberosky, inspirada em Piaget), o que caracteriza a hipótese 'silábica' de uma criança em processo de alfabetização?",
      options: [
        "A criança ainda desenha garatujas sem distinguir desenho de escrita nem atribuir valor sonoro às letras.",
        "A criança já domina plenamente todas as regras ortográficas e irregularidades gramaticais da língua.",
        "A criança compreende a relação entre fala e escrita atribuindo, em geral, uma letra para cada sílaba oral.",
        "A criança recusa-se a escrever palavras desconhecidas enquanto não memorizar todas as famílias silábicas."
      ],
      correctIndex: 2,
      explanation: "Ferreiro e Teberosky (1985) demonstraram que, no nível silábico, a criança dá um salto conceitual decisivo ao perceber que a escrita representa a pauta sonora da fala, passando a registrar uma grafia (com ou sem valor sonoro convencional) para cada emissão silábica."
    },
    {
      id: "esc-teoria-aprendizagem-e04",
      difficulty: "facil",
      question: "Na psicologia histórico-cultural de Lev Vigotski aplicada à escola, o que diferencia o 'nível de desenvolvimento real' do 'nível de desenvolvimento potencial'?",
      options: [
        "O real mede a inteligência genética hereditária; o potencial mede a renda socioeconômica familiar.",
        "O real corresponde apenas à motricidade física; o potencial corresponde somente à criatividade artística.",
        "O real depende exclusivamente da ajuda constante de adultos; o potencial independe de qualquer mediação.",
        "O real expressa o que o aluno já realiza sozinho; o potencial indica o que realiza com mediação qualificada."
      ],
      correctIndex: 3,
      explanation: "Para Vigotski (1978), o nível de desenvolvimento real refere-se às funções já consolidadas que permitem resolução autônoma, enquanto o potencial revela funções em maturação acionadas sob orientação docente ou colaboração de pares. A distância entre ambos constitui a Zona de Desenvolvimento Proximal (ZDP)."
    },
    {
      id: "esc-teoria-aprendizagem-e05",
      difficulty: "facil",
      question: "Na perspectiva de Lev Vigotski sobre a Educação Infantil, por que a brincadeira de faz-de-conta (jogo de papéis sociais) é considerada uma atividade promotora de desenvolvimento e aprendizagem?",
      options: [
        "Porque cria uma ZDP na qual a criança subordina impulsos imediatos a regras simbólicas e imaginação.",
        "Porque serve apenas como pausa recreativa para gastar energia motora antes das tarefas sérias de cópia.",
        "Porque substitui integralmente a mediação verbal do educador por estímulos puramente espontâneos.",
        "Porque acelera a memorização literal do alfabeto sem exigir interações sociais entre as crianças."
      ],
      correctIndex: 0,
      explanation: "Vigotski (1978) afirma que no brinquedo a criança age 'uma cabeça acima de si mesma': ao assumir papéis sociais (médico, professora, motorista), ela separa o significado do objeto concreto e pratica autorregulação voluntária diante das regras implícitas da situação imaginária."
    },
    {
      id: "esc-teoria-aprendizagem-e06",
      difficulty: "facil",
      question: "Na psicogenética de Henri Wallon, qual estágio corresponde tipicamente à entrada no Ensino Fundamental (cerca de 6 a 11 anos), marcado pelo predomínio cognitivo e pela capacidade crescente de classificar e categorizar o mundo?",
      options: [
        "Estágio impulsivo-emocional.",
        "Estágio categorial.",
        "Estágio sensório-motor e projetivo.",
        "Estágio da puberdade e adolescência."
      ],
      correctIndex: 1,
      explanation: "Na teoria dos estágios de Wallon (Galvão, 1995; Mahoney & Almeida, 2005), o estágio categorial (aproximadamente 6 a 11 anos) apresenta preponderância da dimensão cognitiva e orientação centrífuga voltada ao conhecimento do mundo exterior, favorecendo a sistematização de categorias e a aprendizagem escolar formal."
    },
    {
      id: "esc-teoria-aprendizagem-e07",
      difficulty: "facil",
      question: "Em 'Pedagogia da Autonomia', Paulo Freire sintetiza um princípio central de sua teoria da aprendizagem escolar na frase: 'Ensinar não é transferir conhecimento, mas...'",
      options: [
        "Aplicar avaliações frequentes para hierarquizar os alunos mais rápidos e os mais lentos da turma.",
        "Manter o silêncio absoluto em sala para que a explicação docente não sofra interferências dos alunos.",
        "Criar as possibilidades para a sua própria produção ou a sua construção crítica e dialógica.",
        "Eliminar conteúdos científicos formais em favor apenas de relatos informais do cotidiano dos estudantes."
      ],
      correctIndex: 2,
      explanation: "Em 'Pedagogia da Autonomia' (1996), Paulo Freire defende que ensinar exige rigorosidade metódica, pesquisa e respeito aos saberes dos educandos, criando condições para que o estudante seja sujeito ativo na produção crítica do conhecimento, e não receptor passivo de depósitos."
    },
    {
      id: "esc-teoria-aprendizagem-e08",
      difficulty: "facil",
      question: "Na pedagogia libertadora de Paulo Freire, o que são os 'temas geradores' utilizados no planejamento educativo?",
      options: [
        "Listas padronizadas de exercícios gramaticais enviadas por editoras para todas as regiões do país.",
        "Testes diagnósticos de QI aplicados no primeiro dia letivo para definir o ritmo de cada turma.",
        "Regras disciplinares fixas afixadas nas paredes para orientar o comportamento durante o recreio.",
        "Situações significativas extraídas da realidade concreta da comunidade para problematizar e construir saber."
      ],
      correctIndex: 3,
      explanation: "Em 'Pedagogia do Oprimido' (1970), Freire propõe a investigação temática junto à comunidade para identificar 'temas geradores' — questões vivas e contraditórias do território — a partir dos quais se articulam alfabetização, leitura crítica da realidade e apropriação sistemática dos saberes."
    },
    {
      id: "esc-teoria-aprendizagem-e09",
      difficulty: "facil",
      question: "Na psicologia educacional de Jerome Bruner, o que significa o conceito de 'andaimento' (scaffolding), desenvolvido com Wood e Ross?",
      options: [
        "Apoio temporário e ajustável do educador que se retira gradualmente conforme o aluno ganha autonomia.",
        "Estrutura fixa e permanente de respostas prontas que o professor entrega ao aluno durante todo o ano.",
        "Avaliação punitiva aplicada sempre que o estudante pede esclarecimentos durante uma tarefa complexa.",
        "Separação rígida dos alunos em filas individuais para evitar qualquer ajuda mútua na sala de aula."
      ],
      correctIndex: 0,
      explanation: "Wood, Bruner e Ross (1976) descreveram o scaffolding (andaimento) como o suporte estruturado que reduz a sobrecarga inicial da tarefa, dirige a atenção para aspectos críticos e é retirado progressivamente à medida que o aprendiz assume o controle independente — dialogando diretamente com a ZDP vigotskiana."
    },
    {
      id: "esc-teoria-aprendizagem-e10",
      difficulty: "facil",
      question: "Segundo Jerome Bruner, na representação 'enativa' (ativa) do conhecimento, como o aprendiz escolar compreende inicialmente um conceito novo?",
      options: [
        "Apenas por meio de equações algébricas puramente abstratas e demonstrações dedutivas formais.",
        "Por meio da ação direta, manipulação concreta de objetos e coordenação sensório-motora.",
        "Exclusivamente pela leitura silenciosa de definições verbais extensas em manuais enciclopédicos.",
        "Mediante a memorização repetitiva de datas históricas sem suporte visual nem experiência prática."
      ],
      correctIndex: 1,
      explanation: "Bruner (1966) identificou três modos de representação que se articulam ao longo da vida: enativo (baseado na ação e manipulação concreta), icônico (baseado em imagens, diagramas e esquemas visuais) e simbólico (baseado em linguagem e sistemas abstratos). Boas sequências didáticas transitam por esses modos."
    },
    {
      id: "esc-teoria-aprendizagem-e11",
      difficulty: "facil",
      question: "Na teoria de David Ausubel, quando ocorre aprendizagem significativa, o que acontece com o conceito prévio (subsunçor) que serviu de âncora para o novo conhecimento?",
      options: [
        "Permanece rigidamente idêntico, pois apenas armazena a informação nova como uma etiqueta externa.",
        "É apagado da memória de longo prazo para dar lugar exclusivamente ao conceito escolar recém-ensinado.",
        "Modifica-se e enriquece-se na interação com o novo saber, tornando-se mais diferenciado e estável.",
        "Perde relevância pedagógica, uma vez que novos conteúdos sempre substituem totalmente os anteriores."
      ],
      correctIndex: 2,
      explanation: "Na Teoria da Assimilação de Ausubel (2000; Moreira, 2011), a ancoragem é um processo interativo bidirecional: o novo conhecimento adquire significado ao se conectar ao subsunçor, e o próprio subsunçor sai transformado, mais rico, diferenciado e apto a ancorar aprendizagens futuras."
    },
    {
      id: "esc-teoria-aprendizagem-e12",
      difficulty: "medio",
      question: "Na teoria de David Ausubel, qual diferença didática distingue um 'organizador prévio expositivo' de um 'organizador prévio comparativo'?",
      options: [
        "O expositivo aplica-se apenas a crianças pequenas; o comparativo destina-se somente a universitários.",
        "O expositivo é apresentado no final da unidade como resumo; o comparativo substitui a avaliação bimestral.",
        "O expositivo dispensa conhecimentos prévios por ser mecânico; o comparativo promove apenas memorização verbal.",
        "O expositivo introduz uma ponte geral para material totalmente novo; o comparativo integra e diferencia ideias já familiares."
      ],
      correctIndex: 3,
      explanation: "Ausubel (2000) distingue dois tipos de organizadores prévios: o expositivo fornece uma estrutura inclusiva quando o tema é inteiramente novo e faltam subsunçores claros; já o comparativo é usado quando o aluno possui ideias próximas na estrutura cognitiva, ajudando a evidenciar semelhanças e evitar confusões conceituais."
    },
    {
      id: "esc-teoria-aprendizagem-e13",
      difficulty: "medio",
      question: "Na Teoria da Aprendizagem Significativa de David Ausubel, o que distingue a aprendizagem 'subordinada' da aprendizagem 'superordenada'?",
      options: [
        "Na subordinada, o novo conceito ancora-se em um subsunçor mais amplo; na superordenada, um conceito mais abrangente integra ideias prévias.",
        "Na subordinada, o aluno obedece passivamente ao docente; na superordenada, o aluno estuda sem nenhum planejamento curricular.",
        "Na subordinada, aprende-se por descoberta pura; na superordenada, aprende-se exclusivamente por memorização literal repetitiva.",
        "Na subordinada, o conteúdo pertence às ciências humanas; na superordenada, refere-se apenas à lógica matemática avançada."
      ],
      correctIndex: 0,
      explanation: "Para Ausubel (Moreira, 2011), a aprendizagem subordinada (mais comum) ocorre quando uma ideia nova mais específica é subsumida por um conceito mais geral já existente. Na superordenada, o aprendiz já conhece conceitos específicos (ex.: cachorro, baleia, morcego) e constrói um conceito mais inclusivo que os integra (mamíferos)."
    },
    {
      id: "esc-teoria-aprendizagem-e14",
      difficulty: "medio",
      question: "Na perspectiva de Ausubel sobre memória e esquecimento escolar, o que significa o processo de 'assimilação obliteradora'?",
      options: [
        "Perda completa e abrupta de todo o conteúdo estudado por falha neurológica ou ansiedade aguda.",
        "Fusão gradual do detalhe específico ao subsunçor enriquecido, preservando a compreensão essencial mesmo sem recordar minúcias literais.",
        "Recusa consciente do aluno em reter conceitos escolares que contrariam crenças cotidianas familiares.",
        "Bloqueio de retenção causado exclusivamente por aulas expositivas dialogadas sem material audiovisual."
      ],
      correctIndex: 1,
      explanation: "Ausubel propõe que a assimilação obliteradora é a continuação natural da aprendizagem significativa: com o tempo, os detalhes literais menos dissociáveis fundem-se ao subsunçor modificado. Diferentemente do esquecimento abrupto da decoreba, permanece um resíduo cognitivo rico que facilita reaprendizagens e transferências."
    },
    {
      id: "esc-teoria-aprendizagem-e15",
      difficulty: "medio",
      question: "Na pedagogia inspirada em Jean Piaget (como nos trabalhos de Constance Kamii sobre ensino da matemática), qual é a diferença entre 'abstração empírica' e 'abstração reflexionante'?",
      options: [
        "A empírica ocorre apenas em adolescentes; a reflexionante limita-se a bebês no estágio sensório-motor.",
        "A empírica depende da memória verbal de fórmulas; a reflexionante depende de treino repetitivo de tabuadas.",
        "A empírica extrai propriedades observáveis dos objetos; a reflexionante constrói relações lógicas a partir das próprias ações mentais.",
        "Não há distinção relevante em sala de aula, pois ambas descrevem a observação passiva de estímulos sensoriais."
      ],
      correctIndex: 2,
      explanation: "Piaget (1977) e Kamii diferenciam a abstração empírica (focalizar atributos físicos como cor ou peso de um bloco) da abstração reflexionante (construir relações lógico-matemáticas como 'maior que', número ou equivalência mediante coordenação das ações mentais do sujeito). Isso explica por que manipular objetos sem reflexão não gera conceito automaticamente."
    },
    {
      id: "esc-teoria-aprendizagem-e16",
      difficulty: "medio",
      question: "Ao aplicar a teoria do desenvolvimento moral de Jean Piaget ('O Juízo Moral na Criança') à gestão da convivência escolar, por que o autor distingue 'sanção expiatória' de 'sanção por reciprocidade'?",
      options: [
        "Porque a sanção expiatória promove autonomia ética imediata, enquanto a reciprocidade gera dependência adulta.",
        "Porque a sanção por reciprocidade elimina todas as regras da turma, deixando as decisões ao acaso cotidiano.",
        "Porque ambas mantêm igualmente a heteronomia moral quando aplicadas por professores no ensino fundamental.",
        "Porque a expiatória impõe castigo arbitrário baseado na obediência cega; a reciprocidade vincula a consequência ao ato para reparar o laço."
      ],
      correctIndex: 3,
      explanation: "Em 'O Juízo Moral na Criança' (1932), Piaget mostra que sanções expiatórias (castigos arbitrários sem relação com a falta, como copiar 100 frases) reforçam a heteronomia e a obediência por medo. Já sanções por reciprocidade (como reparar o objeto danificado ou reconstruir o combinado) favorecem a descentração e a autonomia moral."
    },
    {
      id: "esc-teoria-aprendizagem-e17",
      difficulty: "medio",
      question: "Na psicologia histórico-cultural de Lev Vigotski, qual é o enunciado da 'lei genética geral do desenvolvimento cultural' e sua implicação direta para a sala de aula?",
      options: [
        "Toda função psicológica superior aparece primeiro no plano interpsicológico (social) e depois no intrapsicológico (internalizado).",
        "Toda função cognitiva escolar surge primeiro por maturação biológica isolada e só depois se expressa em grupo.",
        "A linguagem interior desenvolve-se antes da comunicação social, dispensando diálogos orientados durante a aula.",
        "Apenas estudantes com alto rendimento prévio beneficiam-se de interações dialógicas e cooperação entre pares."
      ],
      correctIndex: 0,
      explanation: "Vigotski (1978) formulou a lei genética geral: toda função cultural superior (atenção voluntária, memória mediada, pensamento conceitual) surge duas vezes — primeiro entre pessoas (interpsicológica) e depois no interior do sujeito (intrapsicológica). Na escola, isso fundamenta a mediação docente e o trabalho colaborativo heterogêneo."
    },
    {
      id: "esc-teoria-aprendizagem-e18",
      difficulty: "medio",
      question: "Em uma turma do 1º ano, uma criança fala baixinho consigo mesma enquanto tenta montar um quebra-cabeça difícil ('agora põe o azul aqui, não, vira'). Como Jean Piaget e Lev Vigotski interpretam diferentemente essa 'fala egocêntrica / privada'?",
      options: [
        "Ambos a consideram sinal de distração auditiva que deve ser silenciada para melhorar a concentração escolar.",
        "Piaget a vê como expressão de egocentrismo que desaparece; Vigotski a vê como instrumento de autorregulação que vira fala interior.",
        "Vigotski a interpreta como atraso de linguagem; Piaget a defende como principal ferramenta social de planejamento.",
        "Ambos concordam que ela surge exclusivamente quando o professor proíbe perguntas em voz alta durante a tarefa."
      ],
      correctIndex: 1,
      explanation: "No clássico debate em 'Pensamento e Linguagem' (1934), Vigotski reinterpreta a fala egocêntrica descrita por Piaget: em vez de mero resquício de pensamento egocêntrico fadado a extinguir-se, trata-se de fala social internalizando-se para planejar e regular a ação diante de obstáculos, evoluindo para a fala interior."
    },
    {
      id: "esc-teoria-aprendizagem-e19",
      difficulty: "medio",
      question: "Na teoria de Henri Wallon aplicada à Educação Infantil (estágio do personalismo, cerca de 3 a 6 anos), a 'crise de oposição' — marcada pelo uso frequente do 'não' e do 'meu' — cumpre qual função no desenvolvimento?",
      options: [
        "Indica transtorno desafiador opositivo precoce que exige encaminhamento clínico imediato pela escola.",
        "Resulta exclusivamente de permissividade familiar e precisa ser suprimida mediante punições severas.",
        "Contribui para diferenciar o 'eu' do 'outro', construindo a autonomia e a consciência de si nas relações.",
        "Bloqueia definitivamente a socialização com colegas até o ingresso no ensino fundamental regular."
      ],
      correctIndex: 2,
      explanation: "Para Wallon (Galvão, 1995; Mahoney & Almeida, 2005), no estágio do personalismo a preponderância retorna à dimensão afetiva e à construção da pessoa. A fase de oposição (expulsão do outro) é etapa constitutiva da diferenciação eu–outro, devendo ser acolhida com limites claros e mediação afetiva, nunca patologizada."
    },
    {
      id: "esc-teoria-aprendizagem-e20",
      difficulty: "medio",
      question: "Na perspectiva de Henri Wallon sobre a dinâmica escolar, qual papel formativo é atribuído aos grupos de pares ao longo do ensino fundamental?",
      options: [
        "Atrapalham o rendimento acadêmico, motivo pelo qual Wallon recomenda ensino estritamente individualizado.",
        "Servem apenas para competir por notas e selecionar líderes naturais dentro da sala de aula tradicional.",
        "Substituem integralmente a autoridade pedagógica do professor, tornando desnecessária a mediação adulta.",
        "Constituem meio social indispensável no qual o estudante experimenta papéis, cooperação, oposição e descentração."
      ],
      correctIndex: 3,
      explanation: "Wallon atribui grande relevância ao meio social e aos grupos escolares: na interação com pares — marcada tanto por solidariedade quanto por conflitos negociados — o estudante diferencia papéis sociais, amplia a consciência de si e exercita competências afetivas e intelectuais essenciais."
    },
    {
      id: "esc-teoria-aprendizagem-e21",
      difficulty: "medio",
      question: "Na pedagogia crítica de Paulo Freire, o que significa o conceito de 'práxis' educativa e quais riscos surgem quando um de seus polos é separado do outro?",
      options: [
        "É a unidade dialética entre ação e reflexão; sem reflexão vira ativismo cego, e sem ação vira verbalismo vazio.",
        "É a repetição técnica de rotinas administrativas escolares, dispensando debate filosófico sobre o currículo.",
        "É o isolamento teórico dos docentes em pesquisa pura, evitando envolvimento com a prática cotidiana da turma.",
        "É a aplicação automática de cartilhas prontas, garantindo uniformidade nacional sem adaptações territoriais."
      ],
      correctIndex: 0,
      explanation: "Em 'Pedagogia do Oprimido' (1970), Freire define a práxis como a articulação indissociável entre reflexão crítica e ação transformadora sobre o mundo. Quando a palavra se desconecta da ação, cai-se no 'verbalismo' (blablablá); quando a ação prescinde da reflexão, cai-se no 'ativismo' acrítico."
    },
    {
      id: "esc-teoria-aprendizagem-e22",
      difficulty: "medio",
      question: "Na obra tardia de Jerome Bruner ('A Cultura da Educação', 1996), por que o autor valoriza o 'pensamento narrativo' ao lado do 'pensamento lógico-científico' (paradigmático) na escola?",
      options: [
        "Porque o pensamento narrativo substitui a matemática e as ciências naturais por ficção literária no currículo.",
        "Porque a narrativa organiza a experiência humana, os significados culturais e a identidade, complementando a lógica formal.",
        "Porque apenas crianças com dificuldade cognitiva recorrem a narrativas, enquanto adultos usam só lógica formal.",
        "Porque narrativas escolares eliminam a influência da cultura local para padronizar o desempenho cognitivo."
      ],
      correctIndex: 1,
      explanation: "Em sua virada para a Psicologia Cultural, Bruner (1996) destaca dois modos irredutíveis de funcionamento cognitivo: o paradigmático (lógico-científico, voltado a causas gerais e provas) e o narrativo (voltado a intenções humanas, sentido e contexto cultural). A escola empobrece a aprendizagem quando privilegia apenas o primeiro."
    },
    {
      id: "esc-teoria-aprendizagem-e23",
      difficulty: "dificil",
      question: "Marco Antonio Moreira, dialogando com David Ausubel e Neil Postman, formulou a 'Teoria da Aprendizagem Significativa Crítica'. Qual diferencial epistemológico ela acrescenta ao modelo ausubeliano clássico?",
      options: [
        "Abandona completamente o conceito de subsunçores para defender a memorização mecânica de definições científicas.",
        "Propõe que a aprendizagem crítica ocorre apenas quando o aluno descobre sozinho todo o currículo sem professor.",
        "Integra a ancoragem conceitual ao questionamento crítico, à formulação de perguntas e à recusa da verdade única.",
        "Restringe o uso de mapas conceituais e organizadores prévios exclusivamente às disciplinas de ciências exatas."
      ],
      correctIndex: 2,
      explanation: "Moreira (2005; 2011) propõe a Aprendizagem Significativa Crítica (ou subversiva) para que o estudante não apenas incorpore significativamente a cultura, mas também a examine criticamente: ensina-se a perguntar em vez de apenas dar respostas prontas, usar materiais diversos (contra o livro único), reconhecer o erro e perceber que a linguagem constrói nossa visão de realidade."
    },
    {
      id: "esc-teoria-aprendizagem-e24",
      difficulty: "dificil",
      question: "Um professor de Biologia do Ensino Médio percebe que seus alunos já compreendem separadamente os conceitos de 'mutação genética' e 'adaptação ambiental', mas não os articulam em um princípio explicativo mais amplo. Usando os tipos de aprendizagem de Ausubel e a reconciliação integrativa, qual sequência didática é mais rigorosa?",
      options: [
        "Aplicar um ditado literal das definições do livro didático e cobrar reprodução idêntica na prova objetiva.",
        "Ignorar o que os alunos já sabem sobre mutação e recomeçar do zero com uma lista isolada de termos taxonômicos.",
        "Aguardar que os alunos descubram a teoria evolutiva espontaneamente sem mediar relações entre os dois conceitos.",
        "Promover aprendizagem superordenada e reconciliação integrativa conectando ambos sob a Seleção Natural e mapeando relações."
      ],
      correctIndex: 3,
      explanation: "Quando o aprendiz domina conceitos específicos mas os mantém compartimentalizados, o docente promove aprendizagem superordenada (introduzindo o princípio inclusivo da Seleção Natural) e reconciliação integrativa (explicitando conexões, superando contradições aparentes e articulando os conceitos em uma rede coerente, por exemplo via mapas conceituais)."
    },
    {
      id: "esc-teoria-aprendizagem-e25",
      difficulty: "dificil",
      question: "Em uma turma do 7º ano, um docente de Ciências propõe um problema sobre densidade com objetos reais, provoca previsões divergentes em pequenos grupos e, após o debate das hipóteses, sistematiza o conceito científico. Qual articulação teórica explica o ganho cognitivo dessa prática?",
      options: [
        "O conflito sociocognitivo (tradição pós-piagetiana) gera desequilíbrio produtivo, enquanto a mediação semiótica (Vigotski) sistematiza o conceito.",
        "A atividade funciona exclusivamente por reforçamento imediato das respostas certas e extinção punitiva dos erros.",
        "A discussão em grupo compromete o estágio operatório formal porque Piaget e Vigotski contraindicam trabalho coletivo.",
        "O ganho decorre apenas da aprendizagem mecânica obtida no momento final em que o docente escreve a fórmula no quadro."
      ],
      correctIndex: 0,
      explanation: "A Escola de Genebra pós-piagetiana (Doise, Mugny & Perret-Clermont) demonstrou que o conflito sociocognitivo entre pares impulsiona a equilibração majorante; articulado à mediação docente na ZDP (Vigotski), permite transitar dos conceitos cotidianos para a apropriação consciente do conceito científico."
    },
    {
      id: "esc-teoria-aprendizagem-e26",
      difficulty: "dificil",
      question: "Emília Ferreiro critica práticas escolares que se dizem 'construtivistas' apenas por retirar atividades sistematizadas e deixar a criança 'descobrir a escrita sozinha sem intervenção'. Por que essa leitura espontaneísta distorce Piaget e Ferreiro?",
      options: [
        "Porque Piaget e Ferreiro defendiam o retorno às cartilhas silábicas tradicionais baseadas em cópia mecânica repetitiva.",
        "Porque o construtivismo exige intervenção pedagógica intencional que problematize hipóteses da criança com textos reais.",
        "Porque a escrita é uma habilidade puramente inata que independe tanto da cultura quanto da mediação docente.",
        "Porque a psicogênese da escrita recomenda corrigir imediatamente toda grafia não convencional com nota baixa."
      ],
      correctIndex: 1,
      explanation: "Ferreiro (2001) e Telma Weisz denunciam o 'espontaneísmo' como caricatura do construtivismo: reconhecer que a criança formula hipóteses ativas sobre o sistema alfabético não dispensa o ensino planejado. Cabe ao professor propor boas situações-problema, conflitos cognitivos produtivos e contato rico com práticas sociais de leitura e escrita."
    },
    {
      id: "esc-teoria-aprendizagem-e27",
      difficulty: "dificil",
      question: "Ao ler os textos de Lev Vigotski sobre 'Defectologia' (estudos sobre desenvolvimento de crianças com deficiência), qual princípio pedagógico antecipou fortemente debates contemporâneos sobre aprendizagem e escola?",
      options: [
        "A defesa de classes segregadas centradas apenas no treino motor concreto e na simplificação extrema de conteúdos.",
        "A tese de que a deficiência biológica determina mecanicamente um teto fixo e imutável de aprendizagem escolar.",
        "A compreensão de que a compensação social via meios culturais alternativos permite acessar funções psicológicas superiores.",
        "A recomendação de suspender o uso de mediadores simbólicos quando houver limitações sensoriais na infância."
      ],
      correctIndex: 2,
      explanation: "Em 'Fundamentos de Defectologia', Vigotski distingue a deficiência primária (biológica) da secundária (produzida socialmente pela privação cultural e expectativas rebaixadas). Defende que vias indiretas e mediadores culturais (como Braille e língua de sinais) permitem o pleno desenvolvimento das funções psicológicas superiores — nunca o rebaixamento curricular."
    },
    {
      id: "esc-teoria-aprendizagem-e28",
      difficulty: "dificil",
      question: "Em uma turma do 8º ano (início da adolescência), os docentes queixam-se de súbita instabilidade emocional, ironias, intensa busca por aceitação grupal e queda momentânea no foco técnico das aulas. À luz de Henri Wallon, como interpretar e responder pedagogicamente a esse momento?",
      options: [
        "Como regressão patológica irreversível que exige contenção disciplinar rígida e suspensão de projetos coletivos.",
        "Como prova de que a cognição foi substituída definitivamente pela emoção, devendo reduzir o nível conceitual das aulas.",
        "Como efeito exclusivo do uso de redes sociais, sem relação com as transformações psicogenéticas da adolescência.",
        "Como reequilibração própria do estágio da puberdade/adolescência (retorno à preponderância afetiva), exigindo acolhimento, diálogo e projetos com sentido identitário."
      ],
      correctIndex: 3,
      explanation: "Na psicogenética de Wallon (lei da alternância funcional), após a predominância cognitiva do estágio categorial, a puberdade e a adolescência inauguram novo predomínio afetivo e orientação centrípeta voltada à reconstrução da identidade e dos valores. Reconhecer essa reorganização orienta práticas que articulem rigor intelectual, escuta e protagonismo juvenil."
    },
    {
      id: "esc-teoria-aprendizagem-e29",
      difficulty: "dificil",
      question: "Na pedagogia libertadora de Paulo Freire, qual o significado filosófico e pedagógico do conceito de 'inacabamento' do ser humano ('consciência do inacabamento') para a educação escolar?",
      options: [
        "Funda a educabilidade permanente e a esperança crítica, pois reconhecer-se incompleto impulsiona a busca e o diálogo.",
        "Justifica o determinismo escolar segundo o qual certos grupos nunca completarão o desenvolvimento cognitivo pleno.",
        "Indica que professores não precisam estudar nem planejar, pois todo conhecimento é igualmente provisório e relativo.",
        "Afirma que a escolarização básica deve prolongar-se indefinidamente sem metas pedagógicas nem avaliações formativas."
      ],
      correctIndex: 0,
      explanation: "Em 'Pedagogia da Autonomia' (1996), Freire afirma que 'onde há vida, há inacabamento', mas apenas entre seres humanos o inacabamento tornou-se consciente. Essa consciência funda o processo educativo como busca permanente, combate o fatalismo ('sempre foi assim') e coloca educador e educando como sujeitos em contínua formação."
    },
    {
      id: "esc-teoria-aprendizagem-e30",
      difficulty: "dificil",
      question: "Um professor de História decide aplicar o princípio do 'currículo em espiral' de Jerome Bruner ao longo do Ensino Fundamental e Médio ao trabalhar o conceito de 'cidadania'. Qual planejamento traduz com precisão essa proposta?",
      options: [
        "Repetir exatamente o mesmo texto didático e os mesmos exercícios em todas as séries para garantir fixação literal.",
        "Retomar 'cidadania' em diferentes etapas com complexidade crescente — de regras locais no 3º ano a teorias políticas no Ensino Médio.",
        "Concentrar o tema 'cidadania' apenas no último bimestre do 3º ano do Ensino Médio, quando o raciocínio abstrato já está pronto.",
        "Substituir o planejamento sequencial por sorteio aleatório de tópicos sugeridos pelos estudantes a cada semana."
      ],
      correctIndex: 1,
      explanation: "Em 'O Processo da Educação' (1960), Bruner formulou a hipótese audaciosa de que qualquer assunto pode ser ensinado com honestidade intelectual a qualquer criança, desde que traduzido ao modo de representação acessível naquela etapa e revisitado em espiral com aprofundamento conceitual progressivo."
    },
    {
      id: "esc-teoria-aprendizagem-e31",
      difficulty: "dificil",
      question: "Na teoria de David Ausubel e Joseph Novak, ao utilizar Mapas Conceituais como instrumento de avaliação formativa em sala de aula, qual critério indica maior indício de aprendizagem significativa?",
      options: [
        "A reprodução idêntica e simétrica do mapa desenhado pelo professor no quadro, com as mesmas palavras literais.",
        "A quantidade absoluta de caixas desenhadas na folha, independentemente da validade das frases de ligação.",
        "A organização hierárquica coerente, proposições válidas com palavras de enlace precisas e ligações cruzadas criativas.",
        "A estética visual colorida do diagrama mesmo quando faltam conectores verbais explicitando a relação entre conceitos."
      ],
      correctIndex: 2,
      explanation: "Segundo Novak & Gowin (1984) e Moreira (2011), um mapa conceitual evidencia aprendizagem significativa quando apresenta hierarquia coerente (diferenciação progressiva), proposições conceitualmente válidas formadas por conceitos e palavras de ligação, e especialmente ligações cruzadas entre diferentes ramos do mapa (reconciliação integrativa)."
    },
    {
      id: "esc-teoria-aprendizagem-e32",
      difficulty: "dificil",
      question: "Ao comparar as teorias de Ausubel, Piaget, Vigotski, Wallon, Bruner e Freire no planejamento escolar, qual convergência epistemológica fundamental une essas abordagens apesar de suas diferenças conceituais?",
      options: [
        "Todas atribuem a aprendizagem escolar predominantemente ao reforçamento extrínseco e à repetição passiva de estímulos.",
        "Todas defendem que o desenvolvimento biológico matura antes e independentemente de qualquer interação com a cultura.",
        "Todas propõem abolir aulas expositivas e substituir o papel mediador do professor pela autodidaxia solitária.",
        "Todas concebem o estudante como sujeito ativo na construção de sentidos e rejeitam a transmissão mecânica e passiva."
      ],
      correctIndex: 3,
      explanation: "Embora partam de matrizes epistemológicas distintas (cognitivismo, epistemologia genética, materialismo histórico-dialético, psicologia cultural e pedagogia crítica), esses autores convergem ao rejeitar a passividade do aprendiz (educação bancária/aprendizagem mecânica) e ao valorizar a atividade cognitiva, afetiva e culturalmente mediada na construção do saber."
    }
  ]);

  // =========================================================================
  // 3. POLITICAS PUBLICAS, PPP & LEI 13.935 (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("esc-teoria-politicas", [
    {
      id: "esc-teoria-politicas-e01",
      difficulty: "facil",
      question: "De acordo com a Lei de Diretrizes e Bases da Educação Nacional (LDB nº 9.394/1996, com redação atualizada pela EC 59/2009 e Lei 12.796/2013), qual faixa etária corresponde à educação básica obrigatória e gratuita no Brasil?",
      options: [
        "Dos 4 aos 17 anos de idade, organizada em pré-escola, ensino fundamental e ensino médio.",
        "Dos 6 aos 14 anos de idade, restrita exclusivamente às séries do ensino fundamental regular.",
        "Dos 0 aos 18 anos de idade, tornando obrigatória a matrícula em creches desde o nascimento.",
        "Dos 7 aos 16 anos de idade, dispensando a obrigatoriedade estatal de oferta do ensino médio."
      ],
      correctIndex: 0,
      explanation: "A LDB nº 9.394/1996 (art. 4º, I) estabelece a educação básica obrigatória e gratuita dos 4 aos 17 anos, abrangendo pré-escola, ensino fundamental e ensino médio. Já a creche (0 a 3 anos) é direito da criança e dever do Estado na oferta, porém de matrícula facultativa para a família."
    },
    {
      id: "esc-teoria-politicas-e02",
      difficulty: "facil",
      question: "No artigo 24, inciso V, da LDB nº 9.394/1996, qual critério legal orienta a verificação do rendimento escolar na educação básica brasileira?",
      options: [
        "Exclusividade de provas finais escritas padronizadas com peso absoluto sobre o histórico do estudante.",
        "Avaliação contínua e cumulativa, com prevalência dos aspectos qualitativos sobre os quantitativos.",
        "Classificação semestral por notas rígidas sem possibilidade de recuperação paralela de estudos.",
        "Substituição das avaliações pedagógicas por pareceres psicológicos obrigatórios de prontidão cognitiva."
      ],
      correctIndex: 1,
      explanation: "A LDB (art. 24, V, 'a') determina avaliação contínua e cumulativa do desempenho do aluno, com prevalência dos aspectos qualitativos sobre os quantitativos e dos resultados ao longo do período sobre os de eventuais provas finais — legitimando práticas avaliativas formativas em vez de meramente classificatórias."
    },
    {
      id: "esc-teoria-politicas-e03",
      difficulty: "facil",
      question: "Segundo a teorização clássica de Ilma Passos Alencastro Veiga sobre o Projeto Político-Pedagógico (PPP), por que esse documento recebe simultaneamente os adjetivos 'político' e 'pedagógico'?",
      options: [
        "Porque depende de filiação partidária da direção escolar e da aprovação de manuais comerciais externos.",
        "Porque separa a gestão administrativa dos docentes, deixando a política para a secretaria e a aula para o professor.",
        "Porque toda escolha pedagógica implica um projeto de cidadania e sociedade, sendo ambas dimensões indissociáveis.",
        "Porque restringe sua elaboração apenas a professores de história e sociologia em conjunto com o grêmio."
      ],
      correctIndex: 2,
      explanation: "Ilma Passos Veiga (1995) demonstra que o PPP é 'político' por estar comprometido com a formação do cidadão para um determinado tipo de sociedade e 'pedagógico' por definir ações educativas e características necessárias para concretizar suas intencionalidades. As duas dimensões são inseparáveis."
    },
    {
      id: "esc-teoria-politicas-e04",
      difficulty: "facil",
      question: "Qual é o papel institucional do Conselho Escolar na gestão democrática das escolas públicas brasileiras?",
      options: [
        "Substituir o Conselho Tutelar na aplicação de medidas protetivas externas no território do bairro.",
        "Atuar como comissão exclusivamente disciplinar encarregada de decidir expulsões e suspensões de alunos.",
        "Homologar passivamente decisões já tomadas pela diretoria sem poder deliberativo ou fiscalizador.",
        "Colegiado com representação de todos os segmentos da escola, com funções deliberativas, consultivas, fiscais e mobilizadoras."
      ],
      correctIndex: 3,
      explanation: "Previsto na LDB (art. 14) e nas diretrizes do MEC, o Conselho Escolar reúne representantes de estudantes, familiares, professores, funcionários e direção, exercendo papel deliberativo, consultivo, fiscalizador e mobilizador em torno do PPP, do orçamento e da convivência democrática."
    },
    {
      id: "esc-teoria-politicas-e05",
      difficulty: "facil",
      question: "O que assegura a Lei Federal nº 7.398/1985 (Lei do Grêmio Livre), em consonância com o artigo 53 do ECA?",
      options: [
        "A organização autônoma de grêmios estudantis em escolas de ensino fundamental e médio, sem tutela autoritária.",
        "A subordinação obrigatória das chapas estudantis à aprovação prévia das notas pela direção escolar.",
        "A restrição da participação política juvenil exclusivamente a estudantes maiores de dezoito anos.",
        "A substituição dos conselhos de classe docentes por votações conduzidas pelos representantes estudantis."
      ],
      correctIndex: 0,
      explanation: "A Lei nº 7.398/1985 e o art. 53, IV, do ECA garantem aos estudantes o direito de organização autônoma em grêmios estudantis para representação de seus interesses educacionais, culturais e cívicos — espaço valioso para o desenvolvimento moral e protagonismo juvenil na escola."
    },
    {
      id: "esc-teoria-politicas-e06",
      difficulty: "facil",
      question: "Qual alteração importante as Leis nº 10.639/2003 e nº 11.645/2008 introduziram na LDB nº 9.394/1996 (art. 26-A)?",
      options: [
        "A criação de uma disciplina optativa restrita a escolas localizadas em territórios quilombolas ou aldeias.",
        "A obrigatoriedade do ensino da história e cultura afro-brasileira e indígena em toda a educação básica.",
        "A substituição dos conteúdos de história geral por atividades folclóricas realizadas apenas em datas comemorativas.",
        "A transferência do debate sobre relações étnico-raciais exclusivamente para o ensino superior público."
      ],
      correctIndex: 1,
      explanation: "As Leis nº 10.639/2003 e nº 11.645/2008 alteraram a LDB tornando obrigatório o ensino da história e cultura afro-brasileira e indígena em estabelecimentos públicos e privados de ensino fundamental e médio, constituindo marco legal central para a educação antirracista e a Psicologia Escolar crítica."
    },
    {
      id: "esc-teoria-politicas-e07",
      difficulty: "facil",
      question: "No âmbito do ECA, o que acrescentou a Lei nº 13.010/2014 (conhecida como 'Lei Menino Bernardo' ou 'Lei da Palmada') com impacto direto na escola e na rede de proteção?",
      options: [
        "Autorizou sanções físicas moderadas em sala de aula desde que previstas no regimento interno escolar.",
        "Restringiu o direito à convivência sem violência apenas a crianças menores de seis anos de idade.",
        "Reconheceu o direito de crianças e adolescentes de serem educados sem castigo físico ou tratamento cruel/degradante.",
        "Transferiu para os professores o poder policial de investigar e autuar pais suspeitos de agressão doméstica."
      ],
      correctIndex: 2,
      explanation: "A Lei nº 13.010/2014 inseriu os arts. 18-A e 18-B no ECA, assegurando que crianças e adolescentes sejam educados sem castigos físicos nem tratamento humilhante ou degradante. Também fortaleceu o dever de formação continuada de educadores e a articulação protetiva com a rede de direitos."
    },
    {
      id: "esc-teoria-politicas-e08",
      difficulty: "facil",
      question: "Na política educacional brasileira, qual é o objetivo central do Programa Saúde na Escola (PSE), instituído interministerialmente pela Saúde e Educação?",
      options: [
        "Instalar consultórios médicos e psiquiátricos dentro de cada escola para prescrever medicações contínuas.",
        "Substituir as aulas de educação física por exames biométricos classificatórios semestrais nas turmas.",
        "Retirar da responsabilidade das Unidades Básicas de Saúde o acompanhamento territorial de crianças e jovens.",
        "Articular ações intersetoriais de promoção da saúde, prevenção de agravos e cuidado integral entre escola e Atenção Básica."
      ],
      correctIndex: 3,
      explanation: "Instituído pelo Decreto nº 6.286/2007, o Programa Saúde na Escola (PSE) promove articulação intersetorial entre equipes da Atenção Primária (SUS) e escolas públicas para ações de promoção da saúde, prevenção, cultura de paz e cidadania — respeitando a especificidade educativa da escola sem medicalizá-la."
    },
    {
      id: "esc-teoria-politicas-e09",
      difficulty: "facil",
      question: "Em relação à Base Nacional Comum Curricular (BNCC), qual distinção conceitual o próprio documento e a LDB estabelecem entre 'BNCC' e 'currículo escolar'?",
      options: [
        "A BNCC define aprendizagens essenciais comuns; o currículo é construído localmente incorporando a parte diversificada e o PPP.",
        "BNCC e currículo são sinônimos exatos, obrigando todas as escolas do país a usar exatamente o mesmo roteiro diário.",
        "A BNCC vale apenas para escolas particulares, enquanto o currículo local restringe-se às redes municipais rurais.",
        "A BNCC substitui integralmente o Projeto Político-Pedagógico, dispensando deliberação coletiva da escola."
      ],
      correctIndex: 0,
      explanation: "Pela LDB (art. 26) e pelo texto da BNCC, esta estabelece o conjunto orgânico de aprendizagens essenciais comuns, mas NÃO é o currículo pronto: cada rede e escola constrói seu currículo articulando a base comum à parte diversificada, às características regionais, culturais e ao seu PPP."
    },
    {
      id: "esc-teoria-politicas-e10",
      difficulty: "medio",
      question: "Um passo decisivo para viabilizar o financiamento da Lei nº 13.935/2019 nas redes públicas brasileiras ocorreu com a regulamentação do Novo Fundeb (Lei nº 14.113/2020 alterada pela Lei nº 14.276/2021). O que essa alteração legislativa passou a permitir?",
      options: [
        "O uso exclusivo de verbas do SUS para contratar clínicas privadas de psicoterapia fora das escolas.",
        "A inclusão de psicólogos e assistentes sociais da educação básica na parcela de 70% do Fundeb destinada aos profissionais da educação.",
        "A substituição de concursos públicos obrigatórios por contratos voluntários não remunerados de estagiários.",
        "A transferência obrigatória dos psicólogos escolares da secretaria de educação para os gabinetes judiciais."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 14.276/2021 alterou a regulamentação do Novo Fundeb (Lei nº 14.113/2020), incluindo expressamente os profissionais de Psicologia e Serviço Social vinculados às redes públicas de educação básica (Lei nº 13.935/2019) no rol elegível para remuneração com os 70% do fundo — derrubando o principal argumento orçamentário contra concursos."
    },
    {
      id: "esc-teoria-politicas-e11",
      difficulty: "medio",
      question: "No Sistema de Garantia de Direitos da Criança e do Adolescente (SGDCA — Resolução CONANDA nº 113/2006), a escola e a Psicologia Escolar interagem com três grandes eixos estratégicos. Quais são eles?",
      options: [
        "Triagem psicométrica, atendimento ambulatorial psiquiátrico e policiamento ostensivo escolar.",
        "Assistência filantrópica privada, punição disciplinar doméstica e ensino profissionalizante obrigatório.",
        "Promoção dos direitos, defesa dos direitos e controle social da efetivação das políticas públicas.",
        "Fiscalização curricular federal, avaliação de desempenho externo e gestão orçamentária privada."
      ],
      correctIndex: 2,
      explanation: "O SGDCA articula-se em três eixos interdependentes: Promoção (políticas sociais básicas como Educação, Saúde e Assistência), Defesa (responsabilização e proteção jurídica, como Conselho Tutelar, MP, Defensoria e Judiciário) e Controle Social (Conselhos de Direitos, como CMDCA, e sociedade civil organizada)."
    },
    {
      id: "esc-teoria-politicas-e12",
      difficulty: "medio",
      question: "Na implementação da Lei nº 13.935/2019, os Conselhos Federais (CFP e CFESS) e a ABRAPEE alertam contra a contratação de psicólogos escolares via 'terceirização precária por produtividade de atendimentos'. Qual é o núcleo técnico dessa crítica?",
      options: [
        "Apenas profissionais terceirizados possuem formação adequada para lidar com demandas de alfabetização.",
        "O modelo por metas de consultas fortalece o vínculo com o PPP ao acelerar a rotatividade anual da equipe.",
        "O concurso público impede a articulação intersetorial com o SUS e o SUAS nos territórios vulneráveis.",
        "Vínculos precários e metas de consultas clínicas impedem a inserção contínua, o trabalho institucional no PPP e o vínculo comunitário."
      ],
      correctIndex: 3,
      explanation: "CFP, CFESS e ABRAPEE defendem a efetivação da Lei nº 13.935/2019 por concursos públicos e planos de carreira na Educação. A terceirização baseada em 'número de atendimentos individuais' desvirtua a lei, fomenta alta rotatividade, fragiliza a autonomia técnica e reinstaura o modelo clínico-remediativo."
    },
    {
      id: "esc-teoria-politicas-e13",
      difficulty: "medio",
      question: "Na LDB nº 9.394/1996 (arts. 37 e 38), a Educação de Jovens e Adultos (EJA) é reconhecida como modalidade da educação básica. Qual diretriz orienta o olhar da Psicologia Escolar crítica para a EJA?",
      options: [
        "Reconhecer o direito público subjetivo de trabalhadores à escolarização com metodologias adequadas à sua trajetória e saberes.",
        "Replicar exatamente as mesmas cartilhas infantilizadas do ensino fundamental regular para acelerar a decodificação.",
        "Tratar o estudante da EJA como portador de déficit cognitivo acumulado que exige simplificação máxima dos conteúdos.",
        "Limitar o currículo da EJA ao treinamento técnico repetitivo, excluindo dimensões culturais, críticas e cidadãs."
      ],
      correctIndex: 0,
      explanation: "Pela LDB e pelas Diretrizes Curriculares Nacionais da EJA (funções reparadora, equalizadora e qualificadora), jovens e adultos trazem ricas experiências de trabalho e cultura. A Psicologia Escolar (em diálogo com Paulo Freire) combate a infantilização pedagógica, o estigma do atraso e as barreiras de permanência dos estudantes trabalhadores."
    },
    {
      id: "esc-teoria-politicas-e14",
      difficulty: "medio",
      question: "Qual relação deve existir entre o Projeto Político-Pedagógico (PPP) e o Regimento Escolar de uma instituição pública de ensino?",
      options: [
        "O Regimento Escolar possui hierarquia superior e pode contradizer o PPP para garantir disciplina rígida.",
        "O Regimento traduz em normas jurídico-administrativas os princípios democráticos definidos coletivamente no PPP.",
        "Ambos são documentos independentes elaborados por setores distintos sem necessidade de coerência interna.",
        "O Regimento substitui o PPP sempre que a escola decide adotar medidas disciplinares mais severas."
      ],
      correctIndex: 1,
      explanation: "Segundo Ilma Passos Veiga e as diretrizes de gestão democrática, o PPP é a bússola político-pedagógica da escola, e o Regimento Escolar deve expressar normativamente esses mesmos princípios e pactos coletivos. Quando o regimento é autoritário e contradiz um PPP 'democrático', instala-se incoerência institucional."
    },
    {
      id: "esc-teoria-politicas-e15",
      difficulty: "medio",
      question: "Na análise crítica das políticas de avaliação externa em larga escala (como SAEB/IDEB) e de 'gerencialismo educacional' (accountability punitiva), qual risco institucional é apontado pela Psicologia Escolar crítica?",
      options: [
        "O desaparecimento completo de dados epidemiológicos sobre desigualdades regionais na educação básica brasileira.",
        "O aumento excessivo de autonomia pedagógica docente nas escolas com menores índices de desempenho inicial.",
        "O estreitamento curricular ('ensinar para a prova'), o ranqueamento excludente e a sobrecarga sobre professores e alunos.",
        "A eliminação imediata do financiamento estudantil nas escolas que alcançam metas elevadas de aprovação."
      ],
      correctIndex: 2,
      explanation: "Avaliações em larga escala podem gerar diagnósticos úteis para políticas públicas, mas, quando convertidas em accountability gerencialista (bônus/punição por ranking), induzem estreitamento do currículo em torno do que cai na prova, seleção oculta de alunos 'difíceis', competição entre escolas e adoecimento docente (Freitas; Patto; Proença)."
    },
    {
      id: "esc-teoria-politicas-e16",
      difficulty: "medio",
      question: "No campo das políticas públicas de Educação do Campo, Educação Escolar Indígena e Educação Escolar Quilombola previstas na LDB e em resoluções do CNE, qual princípio pedagógico e ético é central?",
      options: [
        "A assimilação cultural rápida desses grupos aos padrões curriculares urbanos hegemônicos para evitar atrasos.",
        "O fechamento de escolas locais e o transporte compulsório de crianças pequenas para grandes centros urbanos.",
        "A dispensa da alfabetização em língua portuguesa para preservar o isolamento geográfico das comunidades.",
        "O respeito à territorialidade, às línguas maternas, às memórias coletivas e à gestão comunitária diferenciada."
      ],
      correctIndex: 3,
      explanation: "As diretrizes do CNE e a LDB (arts. 28, 78 e 79) garantem educação diferenciada, intercultural e bilíngue (no caso indígena), valorizando saberes tradicionais, territorialidade e participação das comunidades — contrapondo-se ao modelo histórico assimilacionista e urbanocêntrico que desqualificava esses povos."
    },
    {
      id: "esc-teoria-politicas-e17",
      difficulty: "medio",
      question: "Em um município que acaba de aprovar o Plano Municipal de Educação em consonância com o PNE, como o psicólogo escolar pode contribuir na 'avaliação institucional participativa' da escola?",
      options: [
        "Facilitando indicadores coletivos envolvendo docentes, alunos, famílias e funcionários para revisar metas e condições do PPP.",
        "Aplicando questionários sigilosos apenas para ranquear os melhores e piores professores junto à secretaria.",
        "Substituindo os conselhos de classe por testes padronizados individuais de satisfação emocional dos estudantes.",
        "Redigindo sozinho o relatório anual de qualidade da escola para poupar o tempo de reunião da equipe pedagógica."
      ],
      correctIndex: 0,
      explanation: "A avaliação institucional participativa (Freitas; Veiga; CREPOP) desloca a lógica punitiva externa para uma autocrítica coletiva e corresponsável da escola: analisa condições de trabalho, clima relacional, aprendizagem e infraestrutura com todos os segmentos, realimentando o PPP e cobrando deveres do poder público."
    },
    {
      id: "esc-teoria-politicas-e18",
      difficulty: "medio",
      question: "Na Política Nacional de Assistência Estudantil (PNAES — consolidada pela Lei nº 14.914/2024 no Ensino Superior público), como a atuação da Psicologia Escolar articula-se com as ações afirmativas (cotas sociais e étnico-raciais)?",
      options: [
        "Aplicando entrevistas eliminatórias para verificar se estudantes cotistas possuem resiliência emocional suficiente.",
        "Promovendo permanência simbólica e material, combate ao racismo institucional e acolhimento das trajetórias plurais.",
        "Separando alunos ingressantes por cotas em turmas paralelas de nivelamento psicológico obrigatório no primeiro ano.",
        "Limitando o trabalho à emissão de atestados para concessão de auxílio-moradia e bolsa-alimentação."
      ],
      correctIndex: 1,
      explanation: "A democratização do acesso via cotas exige políticas robustas de permanência (material e simbólica). A Psicologia Escolar no Ensino Superior atua em diálogo com a PNAES combatendo racismo e elitismo acadêmico, fortalecendo redes de pertencimento e dialogando com docentes sobre práticas pedagógicas inclusivas."
    },
    {
      id: "esc-teoria-politicas-e19",
      difficulty: "dificil",
      question: "Uma secretaria estadual decide implementar a Lei nº 13.935/2019 criando 'centrais de telepsicoterapia breve' terceirizadas onde estudantes de 500 escolas agendam 6 sessões online por demanda espontânea, sem nenhuma presença dos profissionais nas escolas. Qual análise técnica e legal fundamenta a crítica do CFP/CFESS?",
      options: [
        "O modelo atende integralmente à Lei 13.935/2019, bastando ampliar o limite de 6 para 12 sessões clínicas online.",
        "O único problema desse formato é a barreira de internet, pois a psicoterapia individual é o núcleo da lei escolar.",
        "O formato descaracteriza a Lei 13.935/2019 ao reduzir a política educacional a clínica terceirizada fora do cotidiano escolar.",
        "Psicólogos não podem utilizar tecnologias digitais em nenhuma circunstância, mesmo em reuniões intersetoriais."
      ],
      correctIndex: 2,
      explanation: "A Lei nº 13.935/2019 prevê equipes multiprofissionais integradas às redes públicas de educação básica para melhorar o processo ensino-aprendizagem, relações institucionais e articulação comunitária. Substituí-la por telepsicoterapia breve terceirizada reproduz o modelo clínico-individualizante, apaga a dimensão institucional/PPP e desrespeita as diretrizes do CFP/CFESS."
    },
    {
      id: "esc-teoria-politicas-e20",
      difficulty: "dificil",
      question: "Uma escola pública recebe a determinação municipal de adotar integralmente um sistema apostilado padronizado vinculado à BNCC, com aulas cronometradas minuto a minuto e bônus financeiro atrelado a simulados mensais. Como o psicólogo escolar analisa e intervém frente aos impactos psicossociais dessa política?",
      options: [
        "Treina os alunos em técnicas de respiração para tolerar os simulados sem questionar a perda de autonomia pedagógica.",
        "Propõe boicotar todas as diretrizes da BNCC e suspender o registro das aprendizagens essenciais da rede.",
        "Aplica testes de ansiedade para selecionar os alunos que devem faltar no dia do simulado oficial da secretaria.",
        "Problematiza coletivamente o engessamento do PPP e o sofrimento produzido, fortalecendo o Conselho Escolar e a autoria docente."
      ],
      correctIndex: 3,
      explanation: "Apostilamentos rígidos com gerencialismo punitivo confundem a BNCC (referência de direitos de aprendizagem) com padronização tecnocrática, alienando o trabalho docente e elevando a ansiedade estudantil. A Psicologia Escolar crítica atua junto aos coletivos docentes, gestão e Conselho Escolar para defender a autonomia do PPP e denunciar práticas excludentes."
    },
    {
      id: "esc-teoria-politicas-e21",
      difficulty: "dificil",
      question: "Em uma escola de Ensino Fundamental, uma docente suspeita que um aluno de 8 anos sofre agressões físicas severas em casa ao notar hematomas recorrentes e medo intenso de voltar para o lar. A direção pede sigilo 'para não criar inimizade com a família no bairro'. Qual dever legal e ético impõe-se à escola e ao psicólogo?",
      options: [
        "Comunicar obrigatoriamente ao Conselho Tutelar (arts. 13 e 56 do ECA), articulando proteção integral sem conduzir interrogatório investigativo.",
        "Respeitar o pedido da direção e aguardar comprovação policial definitiva antes de acionar qualquer órgão de proteção.",
        "Confrontar os responsáveis na presença da criança para exigir confissão imediata e resolver o conflito internamente.",
        "Entrevistar a criança repetidamente gravando vídeo detalhado dos abusos para entregar como prova técnica ao juiz."
      ],
      correctIndex: 0,
      explanation: "Os arts. 13, 56 e 245 do ECA tornam obrigatória a comunicação ao Conselho Tutelar diante de suspeita ou confirmação de maus-tratos (a omissão constitui infração administrativa). Conforme a Lei nº 13.431/2017 e o Código de Ética, acolhe-se a criança com cuidado e aciona-se a rede protetiva sem expô-la a interrogatórios revitimizantes."
    },
    {
      id: "esc-teoria-politicas-e22",
      difficulty: "dificil",
      question: "Num Conselho Escolar recentemente reativado, representantes de mães e estudantes queixam-se de que as reuniões ocorrem sempre às 14h (horário de trabalho), com pautas enviadas sem antecedência e linguagem jurídico-burocrática incompreensível. Como a Psicologia Escolar crítica lê essa dinâmica?",
      options: [
        "Como evidência de desinteresse cultural das famílias periféricas pela vida escolar de seus filhos.",
        "Como barreiras institucionais concretas que produzem 'pseudoparticipação', exigindo democratizar horários, pautas e linguagem.",
        "Como prova de que conselhos escolares devem ser compostos exclusivamente por técnicos com formação superior.",
        "Como questão puramente logística sem relação com os objetivos da Psicologia Escolar na gestão democrática."
      ],
      correctIndex: 1,
      explanation: "Na perspectiva da gestão democrática (LDB art. 14; Paro; CREPOP), existir formalmente não garante democracia substantiva: horários incompatíveis com trabalhadores e linguagem hermética operam exclusão velada. Facilitar condições reais de escuta, tradução acessível das informações e protagonismo comunitário é intervenção psicológica institucional legítima."
    },
    {
      id: "esc-teoria-politicas-e23",
      difficulty: "dificil",
      question: "Ao examinar programas empresariais de 'competências socioemocionais' frequentemente vendidos às redes públicas sob o selo da BNCC (baseados no modelo Big Five adaptado para escolas), qual crítica epistemológica e política pesquisadores brasileiros (como Smolka, Laplane & Proença) formulam?",
      options: [
        "Defendem que afetos e emoções não existem na escola e devem ser banidos dos documentos curriculares oficiais.",
        "Sustentam que a avaliação psicométrica de traços de personalidade em crianças pequenas deveria ser ampliada para todo o país.",
        "Apontam o risco de reduzir afetividade relacional a traços individuais mensuráveis voltados à adaptabilidade ao mercado precário.",
        "Argumentam que tais programas falham apenas por não aplicarem multas financeiras às famílias de alunos pouco resilientes."
      ],
      correctIndex: 2,
      explanation: "Smolka et al. (2015) e o campo da Psicologia Escolar crítica analisam que a transposição de inventários de traços (Big Five) como 'competências socioemocionais' tende a individualizar e quantificar afetos, promovendo adaptação dócil à precarização laboral sob o discurso de 'resiliência' e 'autocontrole', em vez de formação humana crítica."
    },
    {
      id: "esc-teoria-politicas-e24",
      difficulty: "dificil",
      question: "Em uma comarca pequena, o Ministério Público envia ofício à escola exigindo relatório psicológico detalhado sobre a 'estrutura psíquica familiar' de um estudante faltoso, sem processo judicial de perícia e sem que o psicólogo escolar seja perito nomeado. Qual conduta respeita a ética profissional e o lugar institucional?",
      options: [
        "Realizar avaliação psicológica invasiva da família imediatamente e enviar prontuário completo ao promotor.",
        "Ignorar o ofício do Ministério Público sem resposta formal, alegando autonomia absoluta da escola pública.",
        "Entregar um parecer informal elaborado pela direção contendo opiniões dos professores sobre a conduta moral dos pais.",
        "Responder formalmente nos limites do papel escolar (ações pedagógicas e busca ativa), resguardando sigilo e distinguindo atuação escolar de perícia."
      ],
      correctIndex: 3,
      explanation: "Conforme o Código de Ética, a Resolução CFP nº 06/2019 e as diretrizes do CREPOP, o psicólogo escolar não exerce função pericial nem policialesca sobre famílias. Diante de requisições externas, responde-se formalmente informando apenas o que cabe à escola (frequência, estratégias de permanência e rede acionada), protegendo o sigilo e evitando a judicialização estigmatizante."
    },
    {
      id: "esc-teoria-politicas-e25",
      difficulty: "dificil",
      question: "Em uma escola de periferia urbana, a equipe do Programa Saúde na Escola (PSE) propõe fazer uma 'triagem anual de saúde mental' aplicando questionários diagnósticos psiquiátricos em todos os 800 estudantes para encaminhar os positivos ao CAPSi. Qual mediação intersetorial do psicólogo escolar é mais qualificada?",
      options: [
        "Dialogar com a equipe do PSE propondo ações de promoção de saúde, escuta coletiva e fluxos situados em vez de rastreio massivo patologizante.",
        "Aprovar a triagem universal imediata para garantir que nenhum transtorno passe despercebido na rede escolar.",
        "Proibir a entrada da equipe do SUS na escola, pois saúde e educação não devem manter projetos integrados.",
        "Substituir o questionário do PSE por uma bateria de testes projetivos individuais aplicada pela própria escola nos 800 alunos."
      ],
      correctIndex: 0,
      explanation: "O PSE tem foco na promoção da saúde e prevenção em território, não em rastreio psiquiátrico massivo descontextualizado — prática que produz falsos positivos, sobrecarga artificial do CAPSi e medicalização em escala. O diálogo intersetorial corresponsável reorienta o PSE para oficinas de cuidado, vínculo, direitos e acolhimento de casos reais."
    },
    {
      id: "esc-teoria-politicas-e26",
      difficulty: "dificil",
      question: "Na articulação entre a Lei nº 10.639/2003 (LDB art. 26-A), o PPP e as Referências Técnicas do CREPOP para Relações Raciais e Educação Básica, por que o enfrentamento ao racismo institucional na escola não se resume a eventos no mês de novembro?",
      options: [
        "Porque o mês de novembro coincide com o encerramento do calendário letivo e dificulta a realização de provas escritas.",
        "Porque o racismo estrutural opera no currículo oculto, expectativas docentes e vínculos diários, exigindo transversalidade permanente no PPP.",
        "Porque a LDB exige que a história afro-brasileira seja tratada apenas na disciplina de Artes durante todo o ano.",
        "Porque a atuação contra o racismo escolar compete exclusivamente ao Conselho Tutelar e ao movimento negro externo."
      ],
      correctIndex: 1,
      explanation: "As Referências Técnicas do CFP sobre Relações Raciais (2017) e sobre Educação Básica (2019) destacam que restringir a Lei nº 10.639/2003 a datas comemorativas folcloriza a questão racial. O racismo opera cotidianamente nas expectativas de aprendizagem, nos livros didáticos e na disciplina escolar, exigindo revisão contínua do PPP, formação docente e currículo antirracista transversal."
    }
  ]);

  // =========================================================================
  // 4. MOTIVACAO, AUTORREGULACAO & AFETO NA ESCOLA (32 Q: 11F / 11M / 10D)
  // =========================================================================
  add("esc-teoria-motivacao-escolar", [
    {
      id: "esc-teoria-motivacao-escolar-e01",
      difficulty: "facil",
      question: "Na Teoria Social Cognitiva de Albert Bandura, qual é a diferença conceitual entre 'autoeficácia acadêmica' e 'autoestima global'?",
      options: [
        "Autoeficácia é a crença específica na capacidade de executar certa tarefa; autoestima é o juízo global de valor pessoal.",
        "Autoeficácia refere-se apenas ao desempenho em provas de matemática; autoestima refere-se somente às relações familiares.",
        "Autoeficácia é um traço genético imutável desde o nascimento; autoestima depende exclusivamente das notas escolares.",
        "Ambos os termos são sinônimos exatos utilizados de forma intercambiável nas pesquisas sobre motivação escolar."
      ],
      correctIndex: 0,
      explanation: "Bandura (1997) diferencia claramente autoeficácia (crença situada e específica de domínio sobre 'consigo organizar e executar as ações para resolver este tipo de problema?') de autoestima (avaliação afetiva global de autovalor). Um aluno pode ter boa autoestima geral e baixa autoeficácia em redação, por exemplo."
    },
    {
      id: "esc-teoria-motivacao-escolar-e02",
      difficulty: "facil",
      question: "Na fase de 'antecipação' (ou planejamento prévio) do modelo cíclico de Autorregulação da Aprendizagem de Barry Zimmerman, quais dois grandes processos ocorrem antes de o estudante iniciar a tarefa escolar?",
      options: [
        "Apenas a entrega final da prova e a comparação das notas obtidas com o ranking da turma.",
        "A análise da tarefa (estabelecer metas e planejar estratégias) e a ativação de crenças automotivacionais.",
        "Exclusivamente a atribuição causal pós-fracasso e a busca de justificativas externas perante os pais.",
        "Somente a repetição mecânica do texto até memorizar cada parágrafo sem definir objetivos prévios."
      ],
      correctIndex: 1,
      explanation: "No modelo sociocognitivo de Zimmerman (2000; 2013), a primeira fase (antecipação/forethought) precede a execução e engloba a análise da tarefa (definição de metas e planejamento estratégico) e as crenças automotivacionais (autoeficácia, expectativas de resultado, interesse intrínseco e orientação de metas)."
    },
    {
      id: "esc-teoria-motivacao-escolar-e03",
      difficulty: "facil",
      question: "No modelo de Autorregulação da Aprendizagem de Barry Zimmerman, o que caracteriza a segunda fase — denominada 'desempenho' (ou controle volitivo)?",
      options: [
        "A espera passiva por instruções externas antes de tomar qualquer decisão durante o estudo individual.",
        "O julgamento final sobre se a nota alcançada foi justa ou injusta após o encerramento do bimestre.",
        "O uso de estratégias de autocontrole (foco, autoinstrução, gestão do tempo) e automonitoramento em tempo real.",
        "A desativação consciente de toda emoção para estudar de maneira estritamente automática e sem pausas."
      ],
      correctIndex: 2,
      explanation: "Na fase de desempenho de Zimmerman (2000), o aprendiz coloca o plano em ação mediante dois subprocessos: autocontrole (manejo da atenção, autoinstrução, organização ambiental, estratégias específicas) e auto-observação (automonitoramento metacognitivo e autorregistro do próprio progresso)."
    },
    {
      id: "esc-teoria-motivacao-escolar-e04",
      difficulty: "facil",
      question: "Na terceira fase do ciclo de Barry Zimmerman ('autorreflexão'), como o estudante autorregulado utiliza o resultado obtido em uma avaliação ou exercício?",
      options: [
        "Ignora o feedback docente quando a nota é baixa para evitar qualquer desconforto emocional imediato.",
        "Conclui imediatamente que sua inteligência é fixa e abandona o planejamento de estudos para o semestre.",
        "Depende exclusivamente de punições externas para decidir se deve refazer ou abandonar os exercícios.",
        "Autoavalia o desempenho, analisa causas modificáveis (como estratégias usadas) e ajusta o próximo ciclo."
      ],
      correctIndex: 3,
      explanation: "Na fase de autorreflexão (Zimmerman, 2000), o estudante faz autojulgamento (autoavaliação e atribuição causal adaptativa voltada às estratégias) e autorreação (satisfação e inferências adaptativas), retroalimentando a fase de antecipação da próxima tarefa."
    },
    {
      id: "esc-teoria-motivacao-escolar-e05",
      difficulty: "facil",
      question: "Na Teoria das Metas de Realização aplicada à sala de aula, qual comportamento descreve um estudante orientado predominantemente por 'metas de aproximação de desempenho'?",
      options: [
        "Esforça-se principalmente para superar os colegas, exibir competência superior e obter reconhecimento público.",
        "Foca exclusivamente na compreensão profunda da matéria sem se preocupar com comparações sociais ou notas.",
        "Evita totalmente fazer perguntas ou participar de atividades para não parecer incompetente diante da turma.",
        "Mostra indiferença absoluta em relação tanto ao aprendizado quanto ao desempenho nas avaliações escolares."
      ],
      correctIndex: 0,
      explanation: "No modelo 2x2 de Elliot & McGregor (2001), metas de aproximação de desempenho visam demonstrar competência superior em relação aos demais (diferindo das metas de domínio, centradas na compreensão pessoal, e das metas de evitação de desempenho, focadas em não parecer incapaz)."
    },
    {
      id: "esc-teoria-motivacao-escolar-e06",
      difficulty: "facil",
      question: "Na classificação das estratégias de aprendizagem estudada por Evely Boruchovitch na Psicologia Educacional brasileira, qual exemplo representa uma estratégia 'cognitiva' (e não metacognitiva)?",
      options: [
        "Planejar quantos minutos dedicar a cada capítulo antes de começar a revisão para a prova.",
        "Elaborar resumos com as próprias palavras, esquemas e analogias para organizar o conteúdo estudado.",
        "Monitorar durante a leitura se realmente compreendeu o parágrafo anterior antes de seguir adiante.",
        "Avaliar após a prova qual método de revisão funcionou melhor para ajustar o estudo da próxima unidade."
      ],
      correctIndex: 1,
      explanation: "Boruchovitch (1999; 2014) distingue estratégias cognitivas (ensaio, elaboração e organização — que operam diretamente sobre a informação a ser aprendida, como resumir e fazer analogias) de estratégias metacognitivas (planejamento, monitoramento e regulação do próprio processo de aprender)."
    },
    {
      id: "esc-teoria-motivacao-escolar-e07",
      difficulty: "facil",
      question: "Na Teoria da Autodeterminação (Deci & Ryan), qual tipo de motivação extrínseca ocorre quando um estudante cumpre uma tarefa escolar apenas por culpa, vergonha ou pressão interna para provar seu valor ('preciso tirar dez senão vou me sentir um fracasso')?",
      options: [
        "Motivação intrínseca pura.",
        "Regulação integrada autônoma.",
        "Regulação introjetada.",
        "Amotivação ou desengajamento."
      ],
      correctIndex: 2,
      explanation: "No contínuo de internalização de Deci e Ryan (2000), a regulação introjetada é uma forma controlada de motivação extrínseca na qual pressões externas foram parcialmente internalizadas, mas operam via contingências de ego (culpa, ansiedade, busca de aprovação), gerando maior tensão afetiva do que a regulação identificada."
    },
    {
      id: "esc-teoria-motivacao-escolar-e08",
      difficulty: "facil",
      question: "Na Teoria Expectativa-Valor da Motivação Acadêmica (Eccles & Wigfield), um estudante de Ensino Médio estuda Química com dedicação não porque adore o tema, mas porque considera o conteúdo essencial para ingressar no curso de Enfermagem que deseja. Qual componente de valor está em destaque?",
      options: [
        "Valor intrínseco ou de interesse puro.",
        "Custo emocional percebido da tarefa.",
        "Amotivação situacional por sobrecarga.",
        "Valor de utilidade (instrumentalidade para metas futuras)."
      ],
      correctIndex: 3,
      explanation: "Eccles e Wigfield (2002) decompõem o valor subjetivo da tarefa em quatro dimensões: valor intrínseco (prazer imediato), valor de realização/importância identitária (attainment), valor de utilidade (conexão com objetivos futuros relevantes) e custo percebido (esforço, renúncias e estresse)."
    },
    {
      id: "esc-teoria-motivacao-escolar-e09",
      difficulty: "facil",
      question: "Na pesquisa sobre 'ansiedade de avaliação' (test anxiety — Spielberger; Liebert & Morris), quais dois componentes principais constituem esse fenômeno?",
      options: [
        "Preocupação cognitiva (pensamentos intrusivos sobre fracasso) e emocionalidade (ativação fisiológica autonômica).",
        "Déficit intelectual permanente e ausência de conhecimento prévio sobre o formato das questões.",
        "Motivação intrínseca excessiva e planejamento metacognitivo rigoroso nas semanas anteriores à prova.",
        "Falta de interesse pelos conteúdos escolares e desrespeito deliberado às normas do professor."
      ],
      correctIndex: 0,
      explanation: "A literatura clássica sobre ansiedade de prova distingue a 'emocionalidade' (taquicardia, sudorese, tensão muscular) da 'preocupação cognitiva' (pensamentos catastróficos e autorreferentes sobre falhar). É sobretudo a preocupação cognitiva que consome recursos da memória de trabalho e prejudica o desempenho."
    },
    {
      id: "esc-teoria-motivacao-escolar-e10",
      difficulty: "facil",
      question: "Segundo a psicologia educacional das mentalidades (Carol Dweck), qual crença define a 'teoria implícita de entidade' (mentalidade fixa) acerca da inteligência?",
      options: [
        "A crença de que habilidades intelectuais desenvolvem-se por meio de estratégias, prática qualificada e mediação.",
        "A crença de que a inteligência é uma quantidade estática e imutável com a qual a pessoa nasce ou não nasce.",
        "A crença de que o desempenho escolar depende principalmente do clima cooperativo construído na sala de aula.",
        "A crença de que erros em tarefas desafiadoras oferecem pistas valiosas para revisar métodos de estudo."
      ],
      correctIndex: 1,
      explanation: "Dweck (2006) denomina 'teoria de entidade' (mentalidade fixa) a crença de que a inteligência é um traço fixo e imutável, levando o aluno a interpretar o erro e o esforço como provas de falta de capacidade; em contraste, a 'teoria incremental' (mentalidade de crescimento) concebe a capacidade como maleável."
    },
    {
      id: "esc-teoria-motivacao-escolar-e11",
      difficulty: "facil",
      question: "Na literatura sobre afetividade e clima de sala de aula (Pianta; Wentzel), quais efeitos costumam associar-se a uma relação professor–aluno caracterizada por acolhimento, respeito e expectativas positivas elevadas?",
      options: [
        "Aumento da dependência passiva e queda na autonomia para resolver problemas escolares inéditos.",
        "Perda da autoridade pedagógica docente e redução do cumprimento das atividades propostas em classe.",
        "Maior senso de pertencimento, disposição para pedir ajuda diante de dúvidas e melhor engajamento acadêmico.",
        "Eliminação completa das diferenças socioeconômicas sem necessidade de políticas públicas educacionais."
      ],
      correctIndex: 2,
      explanation: "Estudos longitudinais de Robert Pianta e Kathryn Wentzel evidenciam que vínculos professor–aluno calorosos, respeitosos e pedagogicamente estruturados fortalecem o pertencimento escolar, a segurança psicológica para expor dúvidas e o engajamento sustentado — atuando como fator protetivo importante."
    },
    {
      id: "esc-teoria-motivacao-escolar-e12",
      difficulty: "medio",
      question: "Na Teoria da Atribuição Causal de Bernard Weiner (1985), qual relação liga as dimensões causais escolhidas pelo aluno após um fracasso escolar às emoções específicas que ele vivencia?",
      options: [
        "Atribuições externas e incontroláveis produzem orgulho intenso e alta persistência nas próximas avaliações.",
        "Atribuições internas e controláveis (como estratégia inadequada) geram desesperança irreversível e apatia.",
        "As emoções escolares surgem de forma aleatória, independentemente de como o estudante interpreta causas do resultado.",
        "Atribuir fracasso a causa interna, estável e incontrolável ('sou burro') tende a gerar vergonha e desesperança; atribuí-lo a esforço/estratégia controlável gera culpa reparável e persistência."
      ],
      correctIndex: 3,
      explanation: "Weiner (1985) demonstrou que o lócus influencia autoestima/orgulho, a estabilidade regula a expectativa futura (gerando desesperança quando o fracasso parece estável) e a controlabilidade diferencia vergonha/humilhação (incontrolável) de culpa mobilizadora (controlável), orientando intervenções de retreinamento atribucional."
    },
    {
      id: "esc-teoria-motivacao-escolar-e13",
      difficulty: "medio",
      question: "Carole Ames (1992) sintetizou no acrônimo TARGET seis dimensões da prática docente que moldam a estrutura de metas da sala de aula. Qual configuração dessas dimensões favorece uma 'estrutura de metas de domínio'?",
      options: [
        "Tarefas desafiadoras com sentido, escolhas reais, reconhecimento do progresso individual e avaliação formativa privada.",
        "Exposição pública do ranking de notas no mural, prêmios apenas para o primeiro lugar e tarefas idênticas cronometradas.",
        "Agrupamento fixo dos alunos por nível de rendimento para estimular competição constante entre os mais rápidos.",
        "Eliminação de critérios de avaliação e ausência de metas claras para reduzir toda exigência acadêmica."
      ],
      correctIndex: 0,
      explanation: "O modelo TARGET de Carole Ames (Task, Authority, Recognition, Grouping, Evaluation, Time) mostra que o contexto da sala de aula induz fortemente metas de domínio ou desempenho. Tarefas significativas, autonomia compartilhada, grupos heterogêneos, reconhecimento do avanço pessoal e feedback formativo privado promovem metas de domínio."
    },
    {
      id: "esc-teoria-motivacao-escolar-e14",
      difficulty: "medio",
      question: "Segundo Johnmarshall Reeve, com base na Teoria da Autodeterminação (Deci & Ryan), o que caracteriza um 'estilo motivacional docente promotor de autonomia' em oposição a um estilo controlador?",
      options: [
        "Deixar a turma sem rotina, sem regras e sem orientações pedagógicas para que cada aluno faça o que quiser.",
        "Explicar o sentido das atividades, acolher sentimentos negativos, oferecer escolhas significativas e usar linguagem informativa.",
        "Conceder estrelinhas e notas extras a cada exercício concluído sob vigilância constante e prazos ameaçadores.",
        "Evitar oferecer feedback corretivo sobre erros para manter permanentemente o entusiasmo emocional da turma."
      ],
      correctIndex: 1,
      explanation: "Reeve (2009) esclarece que promover autonomia NÃO é permissividade ou caos ('laissez-faire'): combina estrutura pedagógica clara com justificativas significativas para as tarefas, linguagem não controladora, espaço para escolhas reais e validação respeitosa de frustrações — fortalecendo a motivação autônoma."
    },
    {
      id: "esc-teoria-motivacao-escolar-e15",
      difficulty: "medio",
      question: "Na Teoria Controle-Valor das Emoções de Realização proposta por Reinhard Pekrun (2006), sob qual combinação de avaliações subjetivas emerge tipicamente o 'tédio acadêmico' em sala de aula?",
      options: [
        "Alto valor atribuído à tarefa combinado com moderado controle e desafio compatível com a habilidade do aluno.",
        "Alto valor atribuído à prova combinado com percepção de controle muito baixo diante de exigência excessiva.",
        "Baixo valor percebido na atividade, frequentemente associado a controle extremamente alto (tarefa fácil demais) ou muito baixo (incompreensível).",
        "Exclusivamente quando o estudante possui alto interesse pessoal no conteúdo mas falta tempo para aprofundá-lo."
      ],
      correctIndex: 2,
      explanation: "Na teoria de Pekrun (2006), as emoções acadêmicas resultam da interação entre controle percebido e valor subjetivo: prazer surge com alto controle e alto valor; ansiedade com alto valor e controle incerto/baixo; e tédio emerge quando falta valor percebido, tanto por subdesafio (fácil demais) quanto por sobredesafio incompreensível."
    },
    {
      id: "esc-teoria-motivacao-escolar-e16",
      difficulty: "medio",
      question: "Na pesquisa sobre metacognição e ciência da aprendizagem escolar (Dunlosky et al., 2013; Bjork), por que estudantes que apenas 'releem o texto e passam marca-texto' frequentemente sofrem a chamada 'ilusão de competência'?",
      options: [
        "Porque grifar o livro provoca fadiga visual que impede fisicamente a consolidação na memória de longo prazo.",
        "Porque estratégias passivas exigem mais tempo de estudo do que o disponível no calendário escolar semestral.",
        "Porque a releitura ativa intensamente a metacognição crítica, levando o aluno a subestimar o que sabe.",
        "Porque a familiaridade visual ao reler gera sensação enganosa de domínio sem testar a recuperação ativa da memória."
      ],
      correctIndex: 3,
      explanation: "Pesquisas de Robert Bjork e John Dunlosky mostram que releitura passiva e sublinhamento criam fluência de reconhecimento (sensação de 'já vi isso, portanto sei'), mascarando lacunas reais. Estratégias ativas como prática de recuperação (testar-se), autoexplicação e prática espaçada melhoram o monitoramento metacognitivo e a retenção."
    },
    {
      id: "esc-teoria-motivacao-escolar-e17",
      difficulty: "medio",
      question: "Como a literatura contemporânea em psicologia educacional (Sirois & Pychyl, 2013) compreende a 'procrastinação acadêmica' recorrente em adolescentes e universitários?",
      options: [
        "Primordialmente como uma falha na regulação emocional de curto prazo (evitar ansiedade, tédio ou medo de falhar), não apenas preguiça.",
        "Exclusivamente como desvio de caráter ou desinteresse moral pelos estudos que se corrige com repreensão severa.",
        "Unicamente como problema técnico de desconhecimento de agendas, resolvido pela entrega de um cronograma impresso.",
        "Como indicativo direto de baixa capacidade intelectual para acompanhar disciplinas complexas do currículo."
      ],
      correctIndex: 0,
      explanation: "Sirois e Pychyl (2013) demonstram que a procrastinação acadêmica funciona como estratégia disfuncional de reparação do humor no curto prazo: o estudante adia tarefas vivenciadas como aversivas, ansiogênicas ou ameaçadoras à autoestima. Intervenções eficazes combinam regulação emocional, subdivisão de metas e autocompaixão, não apenas planilhas de horário."
    },
    {
      id: "esc-teoria-motivacao-escolar-e18",
      difficulty: "medio",
      question: "Na Teoria Social Cognitiva de Albert Bandura, o que significa a 'autoeficácia coletiva docente' e qual impacto empírico (Goddard, Hoy & Hoy) ela exerce sobre a aprendizagem escolar?",
      options: [
        "É a competição interna entre professores para provar quem possui as turmas com menos alunos reprovados.",
        "É a crença compartilhada pela equipe de que, atuando juntos, podem promover a aprendizagem dos alunos — associando-se positivamente ao desempenho escolar.",
        "É a confiança individual de um docente isolado de que não precisa dialogar com a coordenação nem com os colegas.",
        "É a percepção coletiva da escola de que fatores socioeconômicos externos determinam irremediavelmente o fracasso."
      ],
      correctIndex: 1,
      explanation: "Bandura (1997) e Goddard, Hoy & Hoy (2000) evidenciaram que a autoeficácia coletiva docente — a convicção partilhada da equipe escolar em sua capacidade conjunta de organizar ações pedagógicas eficazes — constitui um dos preditores institucionais mais robustos de persistência docente, clima positivo e aprendizagem estudantil."
    },
    {
      id: "esc-teoria-motivacao-escolar-e19",
      difficulty: "medio",
      question: "Sobre o papel da 'experiência vicária' na construção da autoeficácia acadêmica segundo Bandura, em qual condição observar um colega resolver um problema escolar fortalece mais a crença do observador?",
      options: [
        "Quando o modelo observado é percebido como um gênio inatingível que acerta tudo sem esforço nem erro.",
        "Quando o professor exibe apenas a resposta pronta sem explicitar as etapas de raciocínio nem as correções feitas.",
        "Quando o modelo é percebido como semelhante ao observador e demonstra enfrentar dúvidas com estratégia até obter êxito (modelo de enfrentamento).",
        "Quando o observador é proibido de tentar executar a tarefa após assistir à demonstração feita pelo colega."
      ],
      correctIndex: 2,
      explanation: "Bandura (1997) e Dale Schunk mostraram que 'modelos de enfrentamento' (coping models) — pares percebidos como semelhantes que verbalizam estratégias, lidam com dificuldades e persistem até acertar — elevam a autoeficácia do observador muito mais do que 'modelos de maestria perfeita' percebidos como distantes."
    },
    {
      id: "esc-teoria-motivacao-escolar-e20",
      difficulty: "medio",
      question: "No modelo de conhecimento metacognitivo proposto por John Flavell (1979), quais três categorias de variáveis compõem o saber que o estudante constrói sobre seu próprio aprender?",
      options: [
        "Variáveis de nota bimestral, frequência escolar e aprovação pelos colegas de turma.",
        "Variáveis genéticas inatas, nível de renda familiar e qualidade da infraestrutura da escola.",
        "Variáveis de reforçamento primário, punição contingente e extinção de respostas verbais.",
        "Variáveis da pessoa (como eu aprendo), da tarefa (exigências do desafio) e da estratégia (quais métodos funcionam melhor)."
      ],
      correctIndex: 3,
      explanation: "Flavell (1979) organizou o conhecimento metacognitivo em três dimensões interligadas: conhecimento sobre a pessoa (pontos fortes, limites, crenças), sobre a tarefa (complexidade, objetivo, estrutura) e sobre as estratégias (quando, por que e como aplicar cada método de estudo)."
    },
    {
      id: "esc-teoria-motivacao-escolar-e21",
      difficulty: "medio",
      question: "Na psicologia educacional, o fenômeno do 'desamparo aprendido' (learned helplessness — Seligman; Abramson; Dweck) manifesta-se no contexto escolar quando o estudante:",
      options: [
        "Acredita, após fracassos repetidos percebidos como incontroláveis, que nenhuma ação sua alterará o resultado e desiste de tentar.",
        "Pede auxílio pontual ao professor para esclarecer uma etapa específica de um exercício complexo de física.",
        "Escolhe tarefas de dificuldade moderada que desafiam suas habilidades atuais e exigem revisão de métodos.",
        "Fica temporariamente frustrado com uma nota baixa mas imediatamente replaneja suas estratégias para a recuperação."
      ],
      correctIndex: 0,
      explanation: "O desamparo aprendido escolar desenvolve-se quando experiências reiteradas de insucesso levam o aluno a consolidar atribuições internas, estáveis e globais ('não importa o que eu faça, sempre vou falhar'), produzindo apatia, passividade cognitiva e abandono precoce diante de qualquer obstáculo."
    },
    {
      id: "esc-teoria-motivacao-escolar-e22",
      difficulty: "medio",
      question: "No trabalho de Carol Dweck e colegas sobre feedback docente, por que elogiar apenas 'você se esforçou muito!' diante de um aluno que continua errando sem progresso caracteriza o que a própria autora alertou como 'falsa mentalidade de crescimento'?",
      options: [
        "Porque o esforço nunca deve ser valorizado na escola, devendo-se elogiar exclusivamente a inteligência inata.",
        "Porque mentalidade de crescimento não é só 'esforço cego': exige vincular esforço a boas estratégias, busca de ajuda e suporte pedagógico.",
        "Porque todo elogio docente produz automaticamente efeito de sobrejustificação e destrói a motivação intrínseca.",
        "Porque o conceito de mentalidade de crescimento aplica-se apenas a esportes competitivos e não à sala de aula."
      ],
      correctIndex: 1,
      explanation: "A própria Carol Dweck (2015) denunciou a 'falsa mentalidade de crescimento' (false growth mindset): repetir chavões sobre 'basta se esforçar' sem ensinar estratégias eficazes nem garantir apoio pedagógico gera frustração e culpabilização quando o esforço solitário não produz avanço."
    },
    {
      id: "esc-teoria-motivacao-escolar-e23",
      difficulty: "dificil",
      question: "Em uma oficina com estudantes do 9º ano sobre ansiedade de prova, a psicóloga escolar explica o mecanismo cognitivo pelo qual a ansiedade severa derruba o rendimento mesmo de alunos que dominam a matéria (Eysenck et al. — Teoria do Controle Atencional). Qual explicação é cientificamente precisa?",
      options: [
        "A ansiedade apaga permanentemente os conteúdos consolidados na memória semântica de longo prazo durante a prova.",
        "A ansiedade compromete exclusivamente a motricidade fina da escrita, sem alterar o raciocínio matemático ou verbal.",
        "Pensamentos intrusivos de preocupação consomem a capacidade limitada da memória de trabalho e desviam o controle atencional da tarefa.",
        "A ansiedade impede o desempenho apenas porque reduz a motivação e faz o aluno não se importar com a nota."
      ],
      correctIndex: 2,
      explanation: "Segundo a Teoria do Controle Atencional (Eysenck et al., 2007) e Beilock (2010), a ansiedade de avaliação gera pensamentos intrusivos de preocupação que sequestram recursos da memória de trabalho (executivo central), prejudicando tarefas que demandam raciocínio complexo — explicando o 'branco' mesmo em quem estudou."
    },
    {
      id: "esc-teoria-motivacao-escolar-e24",
      difficulty: "dificil",
      question: "Em uma turma do Ensino Médio, um estudante superestima dramaticamente seu preparo antes de toda prova ('já entendi tudo, nem preciso fazer exercícios') e depois se surpreende com notas muito baixas. À luz da pesquisa sobre 'calibragem da autoeficácia e metacognição' (Bandura; Schunk; Zimmerman), como intervir com rigor?",
      options: [
        "Ridicularizar sua autoconfiança diante da turma para provocar ansiedade corretiva antes da próxima avaliação.",
        "Evitar dar feedbacks objetivos sobre seus erros para preservar intacta sua autoeficácia acadêmica elevada.",
        "Concluir que autoeficácia alta sempre prejudica o aprendizado e trabalhar para reduzi-la ao nível mínimo possível.",
        "Promover calibragem realista com prática de recuperação prévia, checklists de critérios e comparação entre previsão e resultado real."
      ],
      correctIndex: 3,
      explanation: "Bandura (1997) e Zimmerman destacam que a autoeficácia levemente otimista impulsiona persistência, mas superestimação severa mal calibrada (alimentada por monitoramento metacognitivo frágil) reduz o investimento estratégico. Treinar previsões de desempenho confrontadas com autoavaliações baseadas em critérios melhora a calibragem sem destruir a confiança."
    },
    {
      id: "esc-teoria-motivacao-escolar-e25",
      difficulty: "dificil",
      question: "Um professor de Matemática deseja realizar 'retreinamento atribucional' (baseado em Bernard Weiner) com uma aluna que atribui toda nota ruim à 'falta de dom genético' e todo acerto à 'sorte ou prova fácil'. Qual sequência de mediação docente é teoricamente consistente?",
      options: [
        "Evidenciar concretamente quais estratégias usadas produziram os acertos e apontar ajustes específicos e controláveis para superar os erros.",
        "Repetir em todas as aulas que ela é extremamente inteligente e talentosa, independentemente das estratégias utilizadas.",
        "Atribuir os erros dela exclusivamente à dificuldade excessiva das provas para protegê-la de qualquer frustração.",
        "Aplicar um teste de quociente intelectual para demonstrar numericamente que ela possui capacidade acima da média."
      ],
      correctIndex: 0,
      explanation: "O retreinamento atribucional fundamentado em Weiner desloca explicações de causas estáveis e incontroláveis ('falta de dom') ou externas instáveis ('sorte') para fatores internos, instáveis e controláveis (escolha de estratégias, planejamento, busca de ajuda), restaurando senso de agência e expectativa de progresso."
    },
    {
      id: "esc-teoria-motivacao-escolar-e26",
      difficulty: "dificil",
      question: "Uma escola adota um sistema de gamificação competitiva com placar eletrônico visível na entrada exibindo o 'Top 10 alunos do mês' e o 'ranking das turmas'. Integrando Teoria da Autodeterminação (Deci & Ryan) e Metas de Realização (Ames; Elliot), qual efeito psicopedagógico colateral é mais provável?",
      options: [
        "Fortalecimento generalizado da motivação intrínseca e redução da ansiedade avaliativa entre os alunos com dificuldades.",
        "Deslocamento para metas de desempenho/evitação, queda da cooperação entre pares e desmotivação crônica de quem raramente aparece no topo.",
        "Aumento espontâneo da autorregulação metacognitiva profunda sem risco de foco superficial apenas nos pontos.",
        "Satisfação equitativa das três necessidades psicológicas básicas (autonomia, competência e pertencimento) em toda a escola."
      ],
      correctIndex: 1,
      explanation: "Sistemas baseados em comparação social pública e recompensas controladoras ativam estrutura de metas de desempenho (Ames) e regulação externa (Deci & Ryan), minando a necessidade de competência e pertencimento dos estudantes fora do topo e estimulando evitação de desafios ou busca de atalhos apenas por pontos."
    },
    {
      id: "esc-teoria-motivacao-escolar-e27",
      difficulty: "dificil",
      question: "Em um programa de promoção da Autorregulação da Aprendizagem desenvolvido em parceria com docentes do Ensino Fundamental II (Zimmerman; Boruchovitch; Rosário), por que a literatura recomenda o 'ensino infundido no currículo' em vez de uma única palestra isolada de 'dicas de estudo'?",
      options: [
        "Porque estratégias autorregulatórias só existem na disciplina de Língua Portuguesa e não se aplicam a outras matérias.",
        "Porque estudantes adolescentes não possuem capacidade metacognitiva suficiente para compreender explicações diretas.",
        "Porque estratégias cognitivas e metacognitivas são melhor transferidas quando modeladas, praticadas e refletidas nas tarefas reais das disciplinas.",
        "Porque palestras sobre métodos de estudo são proibidas pelas diretrizes éticas do CREPOP para a educação básica."
      ],
      correctIndex: 2,
      explanation: "Pesquisas de Pedro Rosário, Evely Boruchovitch e Barry Zimmerman evidenciam que o ensino explícito e infundido no currículo — no qual professores modelam planejamento, monitoramento e autoavaliação dentro das tarefas reais de História, Ciências ou Matemática — gera transferência duradoura muito superior a palestras genéricas descontextualizadas."
    },
    {
      id: "esc-teoria-motivacao-escolar-e28",
      difficulty: "dificil",
      question: "Na Teoria Expectativa-Valor (Eccles & Wigfield), pesquisas de intervenção em sala de aula (Hulleman & Harackiewicz, 2009) demonstraram resultados consistentes com atividades curtas de 'valor de utilidade' (utility-value interventions). Como funcionam e por que costumam ser mais eficazes do que o professor apenas dizer 'isso cai na prova'?",
      options: [
        "Consistem em aumentar o peso da prova final para forçar o estudo por medo de reprovação imediata.",
        "Consistem em prometer prêmios materiais aos alunos que obtiverem maior média ao fim do bimestre.",
        "Consistem em eliminar conteúdos difíceis do currículo substituindo-os por temas recreativos sem rigor científico.",
        "Convidam o próprio estudante a escrever conexões pessoais entre o conteúdo e sua vida ou metas, ampliando sentido e engajamento — sobretudo em quem tinha baixa expectativa."
      ],
      correctIndex: 3,
      explanation: "Hulleman e Harackiewicz (2009) mostraram que pedir aos alunos que gerem conexões pessoais entre temas de Ciências ou Matemática e seu cotidiano/objetivos promove internalização autônoma do valor de utilidade (mais eficaz do que imposição externa 'cai na prova'), gerando ganhos expressivos especialmente em estudantes com baixa expectativa inicial."
    },
    {
      id: "esc-teoria-motivacao-escolar-e29",
      difficulty: "dificil",
      question: "Uma professora bem-intencionada tenta aplicar a teoria de Carol Dweck em uma escola pública sem biblioteca, com salas superlotadas e falta de professores substitutos, colando cartazes com 'O único limite para seu sucesso é sua mentalidade!'. Qual leitura crítica a Psicologia Escolar brasileira oferece?",
      options: [
        "Transformar 'mentalidade de crescimento' em discurso meritocrático ignora barreiras estruturais reais e culpabiliza o aluno por precariedades institucionais.",
        "A frase traduz fielmente a literatura científica, pois crenças individuais superam integralmente qualquer carência material da escola.",
        "O problema está apenas no uso de cartazes impressos, bastando repetir a mesma frase oralmente nas assembleias escolares.",
        "A Psicologia Escolar crítica rejeita completamente qualquer estudo sobre crenças motivacionais por considerá-lo pseudociência."
      ],
      correctIndex: 0,
      explanation: "A Psicologia Escolar crítica (Patto; Proença; e revisões críticas da própria literatura sobre mindset, como Sisk et al., 2018) alerta que intervenções psicológicas motivacionais têm efeito modesto e só fazem sentido ético quando combinadas a condições reais de ensino, currículo qualificado e políticas públicas — nunca como álibi meritocrático."
    },
    {
      id: "esc-teoria-motivacao-escolar-e30",
      difficulty: "dificil",
      question: "A literatura sobre 'ameaça do estereótipo' (stereotype threat — Claude Steele & Joshua Aronson, 1995) revela um mecanismo psicossocial crítico na interface entre afeto, motivação e desempenho escolar. Como esse fenômeno opera em sala de aula?",
      options: [
        "Comprova diferenças cognitivas naturais entre grupos sociais ao avaliar alunos em condições neutras.",
        "Quando um estereótipo negativo sobre o grupo do aluno (gênero, raça, classe) fica saliente numa prova difícil, a ansiedade de confirmá-lo sobrecarrega a memória de trabalho e reduz o desempenho.",
        "Ocorre apenas quando o estudante concorda conscientemente com o preconceito dirigido ao seu grupo de pertencimento.",
        "Afeta somente alunos com baixo interesse acadêmico, sendo inexistente entre estudantes altamente engajados no domínio."
      ],
      correctIndex: 1,
      explanation: "Steele e Aronson (1995) demonstraram que a ameaça do estereótipo atinge justamente estudantes identificados com o domínio (ex.: meninas em matemática ou estudantes negros em exames seletivos): o temor de confirmar um estigma social consome memória de trabalho e induz ansiedade, exigindo ambientes de pertencimento e feedback de altas expectativas com suporte."
    },
    {
      id: "esc-teoria-motivacao-escolar-e31",
      difficulty: "dificil",
      question: "Na perspectiva de Reinhard Pekrun sobre regulação das emoções acadêmicas em sala de aula, por que nem toda emoção de valência negativa tem exatamente o mesmo efeito sobre o engajamento cognitivo, e o que distingue 'emoções ativadoras' de 'emoções desativadoras'?",
      options: [
        "Emoções positivas sempre desativam o esforço, enquanto emoções negativas sempre produzem desempenho excelente.",
        "Todas as emoções negativas têm efeito idêntico de paralisação completa sobre qualquer tarefa escolar.",
        "Emoções ativadoras (como prazer ou frustração moderada) mobilizam energia, enquanto desativadoras negativas (desesperança, tédio) reduzem motivação e processamento profundo.",
        "Apenas emoções registradas em escalas clínicas interferem na sala de aula, pois tédio e alívio não influenciam o aprender."
      ],
      correctIndex: 2,
      explanation: "A taxonomia bidimensional de Pekrun (2006) cruza valência (positiva/negativa) e ativação fisiológica/cognitiva. Emoções positivas ativadoras (prazer, curiosidade, orgulho) favorecem autorregulação flexível; já emoções negativas desativadoras (tédio e desesperança) são especialmente corrosivas porque drenam atenção, energia e engajamento."
    },
    {
      id: "esc-teoria-motivacao-escolar-e32",
      difficulty: "dificil",
      question: "No modelo de intervenção escolar integrando Deci & Ryan (Autodeterminação), Zimmerman (Autorregulação) e clima afetivo (Pianta), qual prática avaliativa docente articula com maior coerência motivação autônoma, metacognição e segurança emocional?",
      options: [
        "Provas surpresa semanais sem devolução comentada, acompanhadas de leitura em voz alta das menores notas.",
        "Aprovação automática sem critérios nem feedbacks para eliminar qualquer possibilidade de frustração estudantil.",
        "Distribuição de bônus de nota apenas para quem entregar a atividade primeiro, premiando rapidez sobre reflexão.",
        "Rubricas transparentes construídas com a turma, feedback formativo focado no processo/estratégia e oportunidade orientada de revisão do erro."
      ],
      correctIndex: 3,
      explanation: "Rubricas claras satisfazem estrutura e previsibilidade; feedback informativo focado em estratégias nutre competência e autoeficácia (Bandura; Deci & Ryan); e a revisão orientada do erro aciona a fase de autorreflexão de Zimmerman dentro de um clima afetivo seguro no qual errar faz parte de aprender."
    }
  ]);

  // =========================================================================
  // 5. QUEIXA ESCOLAR & MEDICALIZACAO (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("esc-problema-medicalizacao", [
    {
      id: "esc-problema-medicalizacao-e01",
      difficulty: "facil",
      question: "Nas pesquisas clássicas de Cecília Collares e Maria Aparecida Affonso Moysés ('Preconceitos no Cotidiano Escolar'), como as autoras denominam o processo de reduzir problemas sociais, políticos e pedagógicos a supostas causas orgânicas individuais?",
      options: [
        "Biologização ou patologização do processo de escolarização.",
        "Humanização diagnóstica da prática pedagógica contemporânea.",
        "Interdisciplinaridade preventiva da rede de educação básica.",
        "Equilibração orgânica espontânea dos ritmos de alfabetização."
      ],
      correctIndex: 0,
      explanation: "Collares e Moysés (1996) analisam como a biologização transforma questões coletivas, sociais e pedagógicas em supostas doenças individuais ('doenças do não aprender'). Esse deslocamento naturaliza desigualdades e transfere para a medicina problemas que exigem transformação das condições de ensino e vida."
    },
    {
      id: "esc-problema-medicalizacao-e02",
      difficulty: "facil",
      question: "Na proposta de 'Orientação à Queixa Escolar' desenvolvida por Beatriz Paula Souza e colaboradores (USP), qual é o primeiro passo ético ao receber uma criança encaminhada com a queixa de 'não aprende e não presta atenção'?",
      options: [
        "Aplicar imediatamente uma bateria padronizada de inteligência para confirmar se há déficit cognitivo.",
        "Investigar a rede de relações escolares, familiares e institucionais na qual essa queixa foi produzida.",
        "Confirmar o encaminhamento enviando a criança diretamente ao neuropediatra para iniciar medicação.",
        "Prescrever tarefas repetitivas de reforço escolar sem ouvir a criança nem os professores envolvidos."
      ],
      correctIndex: 1,
      explanation: "Na Orientação à Queixa Escolar (Beatriz Paula Souza, 2007), o foco não é 'examinar a criança defeituosa', mas compreender a história escolar e a rede de relações (escola, família, estudante) que constituem a queixa, mobilizando potência e novas possibilidades de ação em todos os envolvidos."
    },
    {
      id: "esc-problema-medicalizacao-e03",
      difficulty: "facil",
      question: "Por que o Fórum sobre Medicalização da Educação e da Sociedade critica a distribuição rotineira de escalas de rastreio (como questionários rápidos de TDAH) para professores preencherem em massa nas escolas?",
      options: [
        "Porque professores não têm contato cotidiano suficiente com as crianças para observar seu comportamento.",
        "Porque tais questionários exigem equipamentos hospitalares caros incompatíveis com o orçamento escolar.",
        "Porque listas descontextualizadas de comportamentos típicos da infância inflam suspeitas diagnósticas e banalizam o cuidado.",
        "Porque escalas comportamentais substituem totalmente o exame físico pediátrico realizado nas unidades de saúde."
      ],
      correctIndex: 2,
      explanation: "As Recomendações de Práticas Não Medicalizantes do Fórum (2015) alertam que checklists de sintomas (como 'levanta-se da cadeira', 'fala em excesso', 'distrai-se facilmente'), aplicados fora de avaliação clínica e institucional aprofundada, convertem reações comuns ou problemas pedagógicos em falsas suspeitas psiquiátricas."
    },
    {
      id: "esc-problema-medicalizacao-e04",
      difficulty: "facil",
      question: "Na investigação de Cecília Collares e Maria Aparecida Moysés sobre os mitos usados para explicar o fracasso escolar de crianças pobres, qual crença médica amplamente difundida foi cientificamente desmontada pelas autoras?",
      options: [
        "A crença de que a formação docente continuada melhora a qualidade do processo de alfabetização.",
        "A crença de que o acesso à literatura infantil favorece o desenvolvimento da leitura nas séries iniciais.",
        "A crença de que a participação democrática das famílias fortalece os vínculos com a escola pública.",
        "A crença de que a desnutrição leve ou moderada causaria lesões cerebrais irreversíveis impedindo o aprender."
      ],
      correctIndex: 3,
      explanation: "Moysés e Collares demonstraram rigorosamente que, embora a fome seja uma violação gravíssima de direitos que precisa ser erradicada, a tese da 'desnutrição causando cérebro lesado incapaz de aprender' não se sustenta biologicamente nos quadros leves/moderados comuns na escola — funcionando como álibi biologizante para o fracasso."
    },
    {
      id: "esc-problema-medicalizacao-e05",
      difficulty: "facil",
      question: "Na Orientação à Queixa Escolar (Beatriz Paula Souza; Marilene Proença), por que dar voz e escuta qualificada à própria criança ou adolescente é indispensável?",
      options: [
        "Porque o estudante é sujeito ativo de sua história escolar e frequentemente traz sentidos invisíveis aos adultos.",
        "Porque a criança deve confirmar formalmente o diagnóstico médico sugerido antes pela coordenação da escola.",
        "Porque ouvir a criança dispensa completamente qualquer conversa com os docentes ou visita à instituição.",
        "Porque a entrevista infantil serve exclusivamente para aplicar testes projetivos de personalidade profunda."
      ],
      correctIndex: 0,
      explanation: "Beatriz Paula Souza destaca que, nas avaliações tradicionais, todos falam sobre a criança, mas raramente a escutam como sujeito pensante. Ao ouvir sua versão sobre a escola, os vínculos e o que ajuda ou atrapalha seu aprender, revelam-se dinâmicas cruciais (humilhações, rupturas, desejos) que reposicionam a intervenção."
    },
    {
      id: "esc-problema-medicalizacao-e06",
      difficulty: "facil",
      question: "Na interface entre Saúde e Educação, qual fenômeno é descrito pela expressão 'epidemia de diagnósticos escolares' denunciada por pesquisadores da despatologização?",
      options: [
        "O aumento real e comprovado de epidemias infecciosas sazonais nas salas de aula sem ventilação adequada.",
        "A multiplicação acelerada de diagnósticos psiquiátricos/neurológicos para comportamentos infantis dissonantes e dificuldades pedagógicas.",
        "A redução drástica de encaminhamentos escolares após a universalização de bibliotecas e quadras esportivas.",
        "A substituição dos currículos escolares oficiais por oficinas de artes, esportes e protagonismo estudantil."
      ],
      correctIndex: 1,
      explanation: "Autores como Moysés, Collares, Guarido e o Fórum sobre Medicalização apontam o crescimento vertiginoso de diagnósticos de TDAH, TOD e transtornos de aprendizagem — acompanhado da explosão no consumo de metilfenidato no Brasil — frequentemente sem investigação das condições concretas de escolarização."
    },
    {
      id: "esc-problema-medicalizacao-e07",
      difficulty: "facil",
      question: "Por que a exigência escolar de um laudo médico para iniciar estratégias pedagógicas diferenciadas com um aluno que apresenta dificuldades de leitura contraria as diretrizes brasileiras atuais?",
      options: [
        "Porque o laudo médico é o único instrumento legal que autoriza um professor a adaptar sua aula em sala.",
        "Porque apenas psiquiatras podem definir qual método de alfabetização deve ser usado no ensino fundamental.",
        "Porque o apoio pedagógico e o AEE decorrem de avaliação pedagógica das necessidades, não sendo condicionados a laudo clínico.",
        "Porque laudos médicos são proibidos por lei em qualquer serviço público de saúde ou educação no país."
      ],
      correctIndex: 2,
      explanation: "Conforme a Nota Técnica nº 04/2014 (MEC/SECADI) e os princípios da desmedicalização, a escola tem autonomia e dever pedagógico de identificar barreiras e planejar apoios (estudo de caso pedagógico) sem condicionar o direito à aprendizagem ou ao AEE à apresentação prévia de laudo médico."
    },
    {
      id: "esc-problema-medicalizacao-e08",
      difficulty: "facil",
      question: "O que significa adotar uma postura 'despatologizante' diante do choro frequente, da apatia ou da queda de rendimento de um estudante que acabou de vivenciar o luto por um familiar próximo?",
      options: [
        "Ignorar o sofrimento do estudante e exigir imediatamente o mesmo ritmo de entregas e provas da turma.",
        "Encaminhar o aluno no primeiro mês para diagnóstico de transtorno depressivo maior e prescrição imediata.",
        "Afastar o estudante da escola por tempo indeterminado até que supere completamente a tristeza em casa.",
        "Compreender o sofrimento como reação humana legítima ao luto, oferecendo acolhimento, flexibilidade e rede de apoio."
      ],
      correctIndex: 3,
      explanation: "Despatologizar não é minimizar a dor nem negar cuidado quando necessário; é recusar transformar experiências humanas legítimas (como luto, tristeza, revolta diante de injustiças ou curiosidade inquieta) em doenças psiquiátricas, oferecendo acolhimento institucional, escuta e suporte sensível."
    },
    {
      id: "esc-problema-medicalizacao-e09",
      difficulty: "facil",
      question: "No trabalho de Adriana Marcondes Machado sobre queixa escolar, qual efeito costuma produzir o encaminhamento automático do aluno 'agitado' para avaliação clínica externa sem análise do cotidiano escolar?",
      options: [
        "Reforça a ideia de que o problema reside no interior da criança e interrompe a reflexão sobre as práticas escolares.",
        "Transforma imediatamente a didática da escola ao devolver à equipe estratégias coletivas de alfabetização.",
        "Elimina o estigma sobre o estudante perante colegas e professores ao colocá-lo em acompanhamento clínico.",
        "Resolve definitivamente a superlotação das turmas e a sobrecarga dos docentes do ensino fundamental."
      ],
      correctIndex: 0,
      explanation: "Adriana Marcondes Machado (2000; 2014) analisa que o encaminhamento automático funciona como dispositivo que individualiza a produção do mal-estar escolar, consolida o lugar de 'criança defeituosa' e dispensa a instituição de interrogar suas próprias relações e condições de trabalho."
    },
    {
      id: "esc-problema-medicalizacao-e10",
      difficulty: "medio",
      question: "Em 'A Medicalização da Vida Escolar' e nos estudos de Renata Guarido sobre a relação entre discurso psiquiátrico contemporâneo (DSM) e escola, qual transformação subjetiva ocorre quando professores e famílias incorporam siglas diagnósticas no vocabulário cotidiano?",
      options: [
        "Os professores passam a confiar mais em seu próprio saber pedagógico e dispensam especialistas externos.",
        "O saber pedagógico é colonizado por categorias médico-psiquiátricas, passando-se a ler o sujeito a partir da sigla ('ele é um TDAH').",
        "As siglas diagnósticas ampliam automaticamente o financiamento escolar e reduzem o número de alunos por sala.",
        "O diálogo entre família e escola torna-se mais democrático ao substituir histórias singulares por códigos CID."
      ],
      correctIndex: 1,
      explanation: "Renata Guarido (2007) demonstra como o discurso biomédico e a difusão dos manuais psiquiátricos penetram o imaginário escolar, substituindo a interrogação pedagógica pela nomeação diagnóstica ('o aluno é TDAH/TOD'). O sujeito fica reduzido ao rótulo, gerando sensação de impotência pedagógica nos docentes."
    },
    {
      id: "esc-problema-medicalizacao-e11",
      difficulty: "medio",
      question: "Ao contrastar o 'psicodiagnóstico tradicional de queixa escolar' com a 'Orientação à Queixa Escolar' (Beatriz Paula Souza; Marilene Proença), qual diferença metodológica é central no momento da devolutiva?",
      options: [
        "No modelo tradicional, a devolutiva é feita em roda coletiva com a turma; na Orientação, entrega-se apenas laudo lacrado.",
        "A Orientação à Queixa Escolar dispensa qualquer retorno à escola para proteger a criança do contato com professores.",
        "Na Orientação, a devolutiva é processual, dialógica e coconstruída com família, escola e estudante para mobilizar mudanças concretas.",
        "Ambos os modelos concluem obrigatoriamente com uma hipótese nosológica do DSM-5 para orientar o professor."
      ],
      correctIndex: 2,
      explanation: "Diferentemente da devolutiva tradicional — em que o especialista entrega um veredito unilateral sobre supostos déficits da criança —, a Orientação à Queixa Escolar (Souza, 2007) constrói devolutivas dialógicas com pais, criança e escola, problematizando a produção da queixa e pactuando ações pedagógicas e relacionais."
    },
    {
      id: "esc-problema-medicalizacao-e12",
      difficulty: "medio",
      question: "Na distinção clínica e educacional criteriosa entre 'dificuldades de escolarização' e 'transtornos específicos da aprendizagem' (como dislexia), por que a qualidade prévia da instrução escolar é critério diagnóstico indispensável?",
      options: [
        "Porque transtornos do neurodesenvolvimento só ocorrem em crianças que frequentam escolas públicas sem recursos.",
        "Porque a qualidade do ensino não interfere em nenhum teste cognitivo padronizado aplicado fora da escola.",
        "Porque qualquer atraso de leitura no 1º ano do ensino fundamental já comprova dislexia independentemente da didática.",
        "Porque critérios diagnósticos exigem persistência da dificuldade apesar de oportunidades pedagógicas adequadas e intervenções qualificadas."
      ],
      correctIndex: 3,
      explanation: "Tanto a perspectiva crítica desmedicalizante quanto os próprios critérios diagnósticos contemporâneos (DSM-5-TR; literatura de Resposta à Intervenção qualificada) exigem descartar instrução inadequada, faltas prolongadas, barreiras sensoriais e vulnerabilidade educacional antes de cogitar um transtorno específico persistente."
    },
    {
      id: "esc-problema-medicalizacao-e13",
      difficulty: "medio",
      question: "Na literatura brasileira crítica sobre o uso crescente do rótulo 'Transtorno Opositivo-Desafiador (TOD)' no ambiente escolar, qual fenômeno social e institucional frequentemente é encoberto por esse diagnóstico?",
      options: [
        "Conflitos relacionais, respostas legítimas a autoritarismo, racismo, humilhações ou inadequação das práticas escolares.",
        "Alterações metabólicas hereditárias detectáveis por exames laboratoriais de sangue aplicados na entrada escolar.",
        "Exclusivamente quadros neurológicos degenerativos que impedem a compreensão das regras básicas de convivência.",
        "Altas habilidades criativas que se manifestam somente quando a escola elimina todas as avaliações escritas."
      ],
      correctIndex: 0,
      explanation: "Pesquisadores do campo crítico e o Fórum sobre Medicalização destacam o avanço acelerado do rótulo de TOD nas escolas — atingindo de modo desproporcional meninos negros e periféricos. Muitas vezes, condutas de contestação, defesa diante de hostilidade ou desgaste institucional são patologizadas como 'transtorno de conduta'."
    },
    {
      id: "esc-problema-medicalizacao-e14",
      difficulty: "medio",
      question: "Ao examinar os efeitos iatrogênicos do rótulo diagnóstico precoce na subjetividade infantil, o que ocorre frequentemente com a autoimagem e o engajamento da criança quando ela passa a se definir como 'eu tenho problema na cabeça'?",
      options: [
        "A criança desenvolve imediatamente maior autonomia crítica e prazer espontâneo nas tarefas de leitura.",
        "Consolida-se uma identidade estigmatizada e passiva, reduzindo sua crença de capacidade e terceirizando o controle para o remédio.",
        "Os colegas passam a incluí-la com mais respeito e eliminam qualquer apelido ou segregação no recreio.",
        "O professor passa a investir em mediações mais desafiadoras ao esperar um desempenho acima da média."
      ],
      correctIndex: 1,
      explanation: "Collares, Moysés e Beatriz Paula Souza mostram que a rotulação precoce produz iatrogenia subjetiva: a criança introjeta a crença de ter um 'defeito cerebral', perde o sentido de autoria sobre o aprender ('só consigo estudar se tomar o comprimido') e fica sujeita a expectativas rebaixadas (efeito Pigmalião)."
    },
    {
      id: "esc-problema-medicalizacao-e15",
      difficulty: "medio",
      question: "No debate sobre o papel das escolas frente a projetos de lei que propõem 'rastreamento obrigatório universal de TDAH e dislexia em toda a rede pública', qual é o posicionamento técnico do CFP e do Fórum sobre Medicalização?",
      options: [
        "Apoiam o rastreamento universal por checklist docente como forma mais barata de substituir investimentos em ensino.",
        "Defendem que apenas testes de QI coletivos substituam os checklists de TDAH nas turmas de alfabetização.",
        "Posicionam-se contrariamente à triagem patologizante em massa, defendendo formação docente, avaliação pedagógica qualificada e equipes da Lei 13.935.",
        "Propõem que o rastreamento seja aplicado exclusivamente em creches com crianças de 1 a 3 anos de idade."
      ],
      correctIndex: 2,
      explanation: "O CFP, a ABRAPEE e o Fórum sobre Medicalização criticam leis que instituem rastreio diagnóstico em massa nas escolas por gerarem sobrediagnóstico, estigmatização e desvio de recursos públicos. A alternativa ética é investir em boas condições pedagógicas, formação docente e equipes multiprofissionais (Lei nº 13.935/2019)."
    },
    {
      id: "esc-problema-medicalizacao-e16",
      difficulty: "medio",
      question: "Nas recomendações de Adriana Marcondes Machado sobre a escrita de relatórios e pareceres psicológicos ligados à queixa escolar (em sintonia com a Resolução CFP nº 06/2019), qual cuidado textual evita cristalizar estigmas no prontuário do aluno?",
      options: [
        "Listar extensamente todos os defeitos comportamentais relatados por professores sem contextualizar as situações.",
        "Usar siglas diagnósticas psiquiátricas em destaque no título do documento para garantir atenção rápida da gestão.",
        "Entregar cópias abertas da entrevista sigilosa dos pais para todos os docentes da escola consultarem livremente.",
        "Descrever processos em movimento, potencialidades, contextos relacionais e estratégias pedagógicas, evitando adjetivos estáticos."
      ],
      correctIndex: 3,
      explanation: "Machado (2000) e a Resolução CFP nº 06/2019 orientam que documentos psicológicos não devem atuar como sentenças estáticas que colam defeitos ao estudante ('aluno apático, imaturo, desestruturado'), mas contextualizar historicamente o que ocorre, evidenciar potencialidades e indicar ações transformadoras nas relações escolares."
    },
    {
      id: "esc-problema-medicalizacao-e17",
      difficulty: "medio",
      question: "Como a Psicologia Escolar crítica analisa o discurso de que 'o psicofármaco estimulante é inofensivo porque apenas ajuda o aluno a focar melhor para competir nas provas' (medicalização do desempenho)?",
      options: [
        "Denuncia o uso cosmético/adaptativo de drogas controladas para atender exigências escolares hiperprodutivas, ocultando riscos e banalizando o sofrimento.",
        "Considera legítimo o uso preventivo de estimulantes por estudantes saudáveis em períodos de vestibular para equalizar chances.",
        "Atribui esse fenômeno exclusivamente à escolha livre dos adolescentes, sem relação com a cultura escolar competitiva.",
        "Recomenda que a escola distribua estimulantes na enfermaria para alunos que relatarem cansaço em dias de simulado."
      ],
      correctIndex: 0,
      explanation: "A chamada 'medicalização da performance' (ou doping intelectual) expressa a lógica produtivista e competitiva que transforma cansaço, ritmo singular ou ansiedade em falhas corrigíveis por psicoestimulantes (como metilfenidato ou lisdexanfetamina) — desconsiderando efeitos adversos e a exigência institucional adoecedora."
    },
    {
      id: "esc-problema-medicalizacao-e18",
      difficulty: "medio",
      question: "Em uma Unidade Básica de Saúde (UBS) articulada à escola pelo território, chegam dezenas de bilhetes escolares dizendo 'encaminho para neuro/psiquiatra por não parar quieto e não copiar do quadro'. Qual dispositivo de trabalho em rede (SUS–Educação) enfrenta essa lógica com maior eficácia?",
      options: [
        "Criar um mutirão mensal de consultas médicas de cinco minutos para renovar receitas de todos os encaminhados.",
        "Estabelecer reuniões periódicas de matriciamento e estudo de caso entre escola e equipe de saúde para análise contextual e ações conjuntas.",
        "Recusar todos os encaminhamentos vindos das escolas da região sem oferecer qualquer canal de diálogo técnico.",
        "Solicitar que a escola só encaminhe crianças após reprová-las por dois anos consecutivos na mesma série."
      ],
      correctIndex: 1,
      explanation: "O matriciamento intersetorial e os fóruns territoriais Saúde–Educação (alinhados às recomendações do Fórum sobre Medicalização e do CREPOP) substituem a 'fila de bilhetes' por análise compartilhada dos casos, reduzindo encaminhamentos desnecessários, qualificando práticas escolares e garantindo acesso oportuno a quem realmente precisa de cuidado clínico."
    },
    {
      id: "esc-problema-medicalizacao-e19",
      difficulty: "dificil",
      question: "Em uma escola de Educação Infantil, a professora solicita que a psicóloga avalie Lucas (5 anos) por 'suspeita de hiperatividade severa e oposição', relatando que ele não permanece sentado por 90 minutos seguidos preenchendo folhas xerocadas de treino motor. Qual análise articula desenvolvimento infantil e crítica à medicalização?",
      options: [
        "Confirmar suspeita de TDAH precoce, pois aos 5 anos toda criança típica já deve tolerar 90 minutos de cópia silenciosa.",
        "Recomendar à família que reduza o horário de Lucas na creche até que ele alcance maturidade neurológica adequada.",
        "Evidenciar que a queixa decorre de escolarização precoce inadequada à infância (que desrespeita o brincar e o corpo — DCNEI), propondo revisão das práticas.",
        "Aplicar escala SNAP-IV com a professora e os pais para decidir rapidamente pela indicação de avaliação psiquiátrica."
      ],
      correctIndex: 2,
      explanation: "As Diretrizes Curriculares Nacionais para a Educação Infantil (DCNEI) estabelecem interações e brincadeira como eixos estruturantes. Impor rotinas rígidas de 90 minutos de folhas xerocadas a crianças de 5 anos fabrica artificialmente 'hiperatividade' e 'oposição'; a intervenção correta problematiza a prática pedagógica em vez de patologizar a criança."
    },
    {
      id: "esc-problema-medicalizacao-e20",
      difficulty: "dificil",
      question: "Uma mãe comparece chorando à escola dizendo que o neuropediatra prescreveu medicação para seu filho de 7 anos após uma consulta de 10 minutos sem nunca conversar com a escola, mas ela teme efeitos colaterais e se sente pressionada pela professora a 'dar o remédio para ele não ser suspenso'. Como deve agir a psicóloga escolar?",
      options: [
        "Determinar diretamente à mãe que suspenda imediatamente a medicação prescrita pelo médico sem retorno clínico.",
        "Pressionar a mãe a administrar o remédio diariamente sob ameaça de acionar o Conselho Tutelar por negligência.",
        "Dizer à mãe que a escola não tem nada a ver com tratamentos médicos e encerrar a conversa sem escutar a professora.",
        "Acolher a mãe sem coerção, problematizar a conduta punitiva na escola, construir estratégias pedagógicas e propor diálogo ético com a equipe de saúde (com consentimento familiar)."
      ],
      correctIndex: 3,
      explanation: "O psicólogo escolar não prescreve nem suspende medicações (ato médico), mas tampouco silencia diante de coerção escolar abusiva ('só fica se tomar remédio' viola o direito à educação). A conduta ética acolhe a família, trabalha com a escola estratégias pedagógicas não punitivas e, com autorização dos responsáveis, dialoga com o médico levando a leitura contextual escolar."
    },
    {
      id: "esc-problema-medicalizacao-e21",
      difficulty: "dificil",
      question: "Um garoto negro de 10 anos, vindo de uma escola rural com histórico de trocas constantes de docentes, é transferido para uma escola urbana no 5º ano e ainda lê silabando. Em duas semanas, a equipe o classifica como 'deficiente intelectual leve ou disléxico'. Qual interseção crítica a psicóloga precisa explicitar no estudo de caso?",
      options: [
        "A confluência entre lacuna de escolarização pregressa, preconceito racial/regional e pressa patologizante — exigindo plano pedagógico de recomposição antes de qualquer hipótese clínica.",
        "A confirmação imediata de dislexia severa, pois qualquer aluno de 10 anos que lê silabando possui necessariamente lesão fonológica congênita.",
        "A necessidade de rebaixá-lo administrativamente para o 1º ano junto a crianças de 6 anos até atingir fluência leitora.",
        "A aplicação isolada de um teste verbal urbano padronizado para comprovar objetivamente o atraso cognitivo herdado."
      ],
      correctIndex: 0,
      explanation: "Patto (1990), Collares & Moysés e as Referências do CFP sobre Relações Raciais alertam para como desigualdades regionais, lacunas de oferta educacional e racismo institucional frequentemente são lidos como deficiência intelectual ou transtorno. Sem recomposição pedagógica qualificada e escuta da trajetória real, qualquer 'diagnóstico' reproduz exclusão."
    },
    {
      id: "esc-problema-medicalizacao-e22",
      difficulty: "dificil",
      question: "Em um seminário de rede, um diretor afirma: 'Se a Psicologia Escolar crítica é contra a medicalização, então vocês negam que existam autismo, dislexia ou TDAH e querem deixar as crianças sem tratamento!'. Qual resposta articula rigor científico e compromisso desmedicalizante?",
      options: [
        "Concordar integralmente que nenhum transtorno do neurodesenvolvimento existe e que toda dificuldade some apenas mudando o livro didático.",
        "Esclarecer que criticar a medicalização não nega condições reais que exigem cuidado em saúde, mas combate a banalização diagnóstica e a redução de questões escolares a patologias.",
        "Responder que apenas a escola tem legitimidade para diagnosticar transtornos, dispensando serviços do SUS e da RAPS.",
        "Afirmar que transtornos do neurodesenvolvimento existem somente em escolas particulares e nunca em escolas públicas."
      ],
      correctIndex: 1,
      explanation: "O Fórum sobre Medicalização, Marilene Proença e o CREPOP/CFP enfatizam com clareza: enfrentar a medicalização não equivale a negacionismo clínico nem a privar de cuidado quem precisa de acompanhamento multiprofissional em saúde. Significa distinguir com rigor o que é produzido por barreiras pedagógicas/sociais do que demanda atenção clínica qualificada, sem reduzir ninguém a um laudo."
    },
    {
      id: "esc-problema-medicalizacao-e23",
      difficulty: "dificil",
      question: "Durante o acompanhamento de uma queixa escolar no 3º ano (Beatriz Paula Souza), a psicóloga nota nos cadernos de Sofia que, no início do ano, sua escrita evoluía com riqueza criativa, mas estagnou bruscamente em maio — exatamente quando sua professora titular entrou em licença e a turma passou por três substitutos com práticas punitivas. Qual hipótese orienta melhor a intervenção?",
      options: [
        "A estagnação súbita comprova manifestação tardia de transtorno específico da expressão escrita de base genética.",
        "Os cadernos têm valor meramente decorativo, devendo a psicóloga ignorá-los e aplicar testes neuropsicológicos extensos.",
        "A análise longitudinal dos cadernos evidencia ruptura pedagógico-vincular situada, orientando intervenção institucional com a turma, novos docentes e família.",
        "Sofia desenvolveu resistência manipuladora intencional e deve receber advertências até retomar o padrão anterior."
      ],
      correctIndex: 2,
      explanation: "Na metodologia de Orientação à Queixa Escolar (Beatriz Paula Souza, 2007), o exame atento dos cadernos como documentos históricos do processo de escolarização revela marcas das práticas pedagógicas, rupturas vinculares e potências ocultas da criança — desmontando hipóteses patologizantes apressadas."
    },
    {
      id: "esc-problema-medicalizacao-e24",
      difficulty: "dificil",
      question: "Em uma escola particular, pais de um adolescente com excelente desempenho procuram a psicóloga pedindo um 'relatório sugerindo TDAH' apenas para garantir tempo adicional em exames vestibulares competitivos. Qual conduta respeita a ética profissional e o combate à medicalização?",
      options: [
        "Emitir o relatório sugestivo atendendo ao pedido dos clientes, pois a família custeia a mensalidade da escola.",
        "Repassar o pedido a um psiquiatra parceiro da escola para que emita o laudo solicitado sem avaliação criteriosa.",
        "Expulsar o estudante da escola por tentativa de fraude acadêmica sem dialogar com o jovem e os responsáveis.",
        "Recusar a produção de documento fraudulento (Código de Ética e Res. CFP 06/2019), acolhendo e problematizando a pressão competitiva com família e jovem."
      ],
      correctIndex: 3,
      explanation: "O Código de Ética Profissional do Psicólogo veda conivência com documentos sem fundamentação técnico-científica (art. 2º) e exige rigor na Resolução CFP nº 06/2019. Além da recusa ética firme, o psicólogo escolar acolhe o adolescente e dialoga com a família sobre a ansiedade de desempenho e a instrumentalização perversa de diagnósticos."
    },
    {
      id: "esc-problema-medicalizacao-e25",
      difficulty: "dificil",
      question: "Por que a literatura sobre 'medicalização da educação' (Collares & Moysés; Patto; Proença) destaca a aliança histórica entre a indústria farmacêutica, o discurso neurobiológico simplificado na mídia e a precarização do trabalho docente?",
      options: [
        "Porque escolas precarizadas e professores sobrecarregados ficam mais vulneráveis a soluções rápidas individuais ofertadas pelo mercado médico-farmacêutico.",
        "Porque a indústria farmacêutica financia integralmente a construção de escolas públicas democráticas e bibliotecas comunitárias.",
        "Porque professores bem remunerados com turmas pequenas tendem a medicar mais estudantes do que redes precarizadas.",
        "Porque pesquisas neurocientíficas sérias defendem a substituição da formação pedagógica por protocolos exclusivamente medicamentosos."
      ],
      correctIndex: 0,
      explanation: "A análise crítica mostra uma convergência estrutural: diante de salas superlotadas, baixos salários e falta de suporte institucional, a promessa midiática e mercadológica de 'resolver' o mal-estar com um diagnóstico rápido e uma pílula parece aliviar a sobrecarga imediata — mas desvia o foco da luta por condições dignas de ensino e amplia o controle biomédico."
    },
    {
      id: "esc-problema-medicalizacao-e26",
      difficulty: "dificil",
      question: "Ao encerrar um semestre de trabalho desmedicalizante em uma escola pública que antes encaminhava 40 crianças por ano para neurologia, qual conjunto de indicadores evidencia uma mudança institucional consistente — e não mera 'repressão de encaminhamentos'?",
      options: [
        "Proibição administrativa absoluta de encaminhar qualquer aluno à rede de saúde, mesmo diante de sofrimento psíquico grave.",
        "Redução de encaminhamentos descontextualizados combinada a fortalecimento pedagógico, diálogo docente coletivo e encaminhamentos qualificados/corresponsáveis quando realmente necessários.",
        "Transferência silenciosa dos alunos com dificuldades de alfabetização para outras escolas do bairro para melhorar estatísticas.",
        "Substituição de encaminhamentos médicos por atendimentos psicoterápicos individuais secretos conduzidos pela psicóloga escolar."
      ],
      correctIndex: 1,
      explanation: "Desmedicalizar não é 'proibir encaminhamentos à saúde' por decreto burocrático, o que geraria desassistência. O indicador real de transformação é a qualificação do olhar institucional: menos queixas patologizadas, mais intervenções pedagógicas e coletivas na escola e articulação intersetorial criteriosa nos casos que efetivamente demandam atenção do SUS/RAPS."
    }
  ]);

  // =========================================================================
  // 6. EDUCACAO INCLUSIVA & AEE (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("esc-problema-inclusao", [
    {
      id: "esc-problema-inclusao-e01",
      difficulty: "facil",
      question: "Segundo Maria Teresa Eglér Mantoan, qual diferença paradigmática fundamental distingue a 'integração escolar' da 'inclusão escolar'?",
      options: [
        "Na integração, exige-se que o estudante se adapte à escola intacta; na inclusão, a escola se transforma para acolher todos.",
        "Na integração, todos os alunos estudam na sala comum sem barreiras; na inclusão, criam-se classes especiais separadas.",
        "Na integração, o foco está no Desenho Universal; na inclusão, o foco está em selecionar alunos mais aptos por laudo.",
        "Os dois conceitos descrevem exatamente a mesma prática pedagógica, mudando apenas a nomenclatura oficial da lei."
      ],
      correctIndex: 0,
      explanation: "Mantoan (2003; 2015) explica que o paradigma da integração ('inserção parcial e condicional') transfere ao aluno o ônus de provar que está pronto para acompanhar a escola tradicional; já a inclusão escolar exige a transformação estrutural, pedagógica e atitudinal da escola para garantir a participação plena de todos."
    },
    {
      id: "esc-problema-inclusao-e02",
      difficulty: "facil",
      question: "Qual marco internacional da UNESCO, aprovado em 1994, impulsionou mundialmente o compromisso de que escolas regulares acolham todas as crianças independentemente de suas condições físicas, intelectuais, sociais ou linguísticas?",
      options: [
        "O Código de Menores de 1979.",
        "A Declaração de Salamanca sobre Princípios, Políticas e Práticas na Área das Necessidades Educativas Especiais.",
        "O Relatório Flexner sobre educação médica e triagem clínica nas universidades.",
        "A Convenção de Genebra sobre protocolos padronizados de avaliação de quociente intelectual."
      ],
      correctIndex: 1,
      explanation: "A Declaração de Salamanca (UNESCO, 1994) é marco histórico da Educação Inclusiva, afirmando que escolas regulares com orientação inclusiva constituem o meio mais eficaz de combater atitudes discriminatórias, construir sociedades inclusivas e alcançar educação para todos."
    },
    {
      id: "esc-problema-inclusao-e03",
      difficulty: "facil",
      question: "Qual status jurídico possui no Brasil a Convenção Internacional sobre os Direitos das Pessoas com Deficiência da ONU (promulgada pelo Decreto nº 6.949/2009), que fundamenta a LBI e a educação inclusiva?",
      options: [
        "Mera recomendação facultativa sem força vinculante para redes públicas ou privadas de ensino.",
        "Portaria administrativa temporária restrita exclusivamente às instituições federais de ensino superior.",
        "Status equivalente a Emenda Constitucional, obrigando o Estado brasileiro a garantir sistema educacional inclusivo.",
        "Diretriz aplicável somente a escolas especiais filantrópicas conveniadas com o setor de saúde."
      ],
      correctIndex: 2,
      explanation: "Aprovada pelo Congresso Nacional conforme o rito do art. 5º, §3º, da Constituição Federal e promulgada pelo Decreto nº 6.949/2009, a Convenção da ONU ingressou no ordenamento brasileiro com equivalência de Emenda Constitucional — consolidando o modelo social da deficiência e o direito irrenunciável à educação inclusiva (art. 24)."
    },
    {
      id: "esc-problema-inclusao-e04",
      difficulty: "facil",
      question: "Conforme o Decreto nº 7.611/2011 e a PNEEPEI (2008), em que horário deve ser ofertado preferencialmente o Atendimento Educacional Especializado (AEE) e qual é o seu espaço principal na escola?",
      options: [
        "Durante o horário das disciplinas básicas como substituição da aula comum, em clínica médica conveniada.",
        "Apenas nos fins de semana, ministrado exclusivamente por profissionais de saúde mental da atenção terciária.",
        "Em turno integral segregado, substituindo definitivamente a matrícula do estudante na turma regular.",
        "No contraturno escolar, na Sala de Recursos Multifuncionais (SRM) da própria escola ou de centro de AEE parceiro."
      ],
      correctIndex: 3,
      explanation: "O Decreto nº 7.611/2011 estabelece que o AEE é ofertado preferencialmente no contraturno, na Sala de Recursos Multifuncionais da escola ou em centro especializado, com caráter complementar (deficiência e TEA) ou suplementar (altas habilidades/superdotação) — nunca substitutivo à sala comum."
    },
    {
      id: "esc-problema-inclusao-e05",
      difficulty: "facil",
      question: "Na Lei Brasileira de Inclusão (LBI — Lei nº 13.146/2015, art. 3º, III), o que significa 'Tecnologia Assistiva' no contexto da educação inclusiva?",
      options: [
        "Produtos, recursos, metodologias e estratégias que promovem funcionalidade, autonomia e participação de pessoas com deficiência.",
        "Qualquer equipamento eletrônico caro usado exclusivamente para monitorar a disciplina dos alunos nos corredores.",
        "Softwares diagnósticos automatizados destinados a substituir a mediação pedagógica do professor em sala de aula.",
        "Sistemas de ensino a distância criados para afastar estudantes com deficiência do convívio presencial na escola."
      ],
      correctIndex: 0,
      explanation: "A LBI (art. 3º, III) define Tecnologia Assistiva como o conjunto abrangente de produtos, equipamentos, recursos, metodologias, estratégias e serviços — desde pranchas simples de comunicação alternativa e engrossadores de lápis até leitores de tela e softwares de acessibilidade — voltados à autonomia e inclusão plena."
    },
    {
      id: "esc-problema-inclusao-e06",
      difficulty: "facil",
      question: "O que estabelece a Lei nº 14.191/2021 ao alterar a LDB nº 9.394/1996 em relação à escolarização de estudantes surdos, surdocegos e com deficiência auditiva sinalizantes?",
      options: [
        "Determina que estudantes surdos aprendam exclusivamente pela leitura labial, proibindo Libras nas salas comuns.",
        "Institui a Educação Bilíngue de Surdos como modalidade independente de ensino, com Libras como primeira língua e português escrito como segunda.",
        "Restringe o ensino de Libras apenas a cursos livres de pós-graduação fora da educação básica obrigatória.",
        "Substitui a presença de tradutores e intérpretes de Libras por legendas automáticas sem mediação humana."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 14.191/2021 inseriu o Capítulo V-A na LDB, reconhecendo a Educação Bilíngue de Surdos como modalidade de educação escolar independente — ofertada em escolas bilíngues, classes bilíngues ou escolas comuns com garantia de Libras como L1 e Língua Portuguesa na modalidade escrita como L2."
    },
    {
      id: "esc-problema-inclusao-e07",
      difficulty: "facil",
      question: "No modelo dos Três Anéis de Joseph Renzulli, amplamente utilizado na identificação pedagógica de estudantes com Altas Habilidades/Superdotação (AH/SD), quais três agrupamentos de traços interagem?",
      options: [
        "Quociente intelectual acima de 150, obediência disciplinar exemplar e notas máximas em todas as provas.",
        "Habilidade puramente verbal, isolamento social voluntário e perfeccionismo rígido diante de tarefas escolares.",
        "Habilidade acima da média (geral ou específica), envolvimento com a tarefa e criatividade.",
        "Memória fotográfica literal, velocidade de cópia motora e interesse exclusivo por ciências exatas."
      ],
      correctIndex: 2,
      explanation: "A concepção de Renzulli (2004; Virgolim, 2007) supera a visão reducionista do 'gênio de QI altíssimo': caracteriza comportamentos de superdotação na interseção de habilidade acima da média (em qualquer área — acadêmica, artística, psicomotora, liderança), comprometimento com a tarefa e criatividade."
    },
    {
      id: "esc-problema-inclusao-e08",
      difficulty: "facil",
      question: "Na prática da inclusão de estudantes com deficiência visual (cegueira e baixa visão), qual recurso pedagógico e de tecnologia assistiva permite a aprendizagem autônoma de cálculos matemáticos por meio do tato?",
      options: [
        "Apenas a dispensa formal das aulas de matemática durante todo o ensino fundamental e médio.",
        "Exclusivamente a memorização oral passiva sem qualquer registro concreto ou espacial dos números.",
        "Pranchas pictográficas de comunicação alternativa criadas para transtornos severos da fala oral.",
        "O soroban (ábaco adaptado), articulado ao sistema Braille, materiais táteis em relevo e audiodescrição."
      ],
      correctIndex: 3,
      explanation: "O soroban adaptado é recurso clássico do AEE para estudantes cegos, possibilitando o raciocínio matemático concreto e autônomo; soma-se ao Sistema Braille, gráficos táteis, leitores de tela, orientação e mobilidade — e, na baixa visão, recursos ópticos, ampliação e alto contraste."
    },
    {
      id: "esc-problema-inclusao-e09",
      difficulty: "facil",
      question: "De acordo com a LBI (Lei nº 13.146/2015, art. 2º, §1º), quando for necessária a avaliação da deficiência para acesso a políticas e apoios, qual formato deve ser adotado?",
      options: [
        "Avaliação biopsicossocial realizada por equipe multiprofissional e interdisciplinar, considerando impedimentos, fatores ambientais e participação.",
        "Avaliação estritamente biomédica baseada somente em código CID isolado sem considerar barreiras contextuais.",
        "Avaliação disciplinar conduzida pela direção escolar com base no comportamento do aluno durante o recreio.",
        "Avaliação exclusivamente psicométrica baseada em um único teste de inteligência coletivo padronizado."
      ],
      correctIndex: 0,
      explanation: "Alinhada à CIF (Classificação Internacional de Funcionalidade) e ao modelo social da deficiência, a LBI (art. 2º, §1º) determina avaliação biopsicossocial multiprofissional que analisa impedimentos corporais em interação com fatores socioambientais, psicológicos, pessoais e restrições de participação."
    },
    {
      id: "esc-problema-inclusao-e10",
      difficulty: "medio",
      question: "É comum em escolas confundir o Atendimento Educacional Especializado (AEE) com 'aula de reforço escolar' dos conteúdos da sala comum. Qual explicação diferencia corretamente as duas práticas?",
      options: [
        "O AEE serve apenas para repetir a lista de exercícios da matéria em que o aluno tirou nota vermelha.",
        "O AEE identifica barreiras e oferece recursos, estratégias de acessibilidade e autonomia (Braille, Libras, CAA, enriquecimento), não mera repetição curricular.",
        "O reforço escolar é proibido pela LDB, motivo pelo qual o AEE deve substituir todas as atividades de recuperação paralela.",
        "O AEE atua exclusivamente como terapia psicológica clínica individual dentro da Sala de Recursos Multifuncionais."
      ],
      correctIndex: 1,
      explanation: "Conforme a Resolução CNE/CEB nº 4/2009 e o Decreto nº 7.611/2011, o AEE NÃO é reforço escolar nem psicoterapia: seu foco é eliminar barreiras de acesso ao currículo e à participação, ensinando e disponibilizando recursos de acessibilidade, tecnologia assistiva, comunicação e autonomia, articulado ao professor da sala comum."
    },
    {
      id: "esc-problema-inclusao-e11",
      difficulty: "medio",
      question: "Ao planejar com base no Desenho Universal para a Aprendizagem (DUA — Rose & Meyer / CAST), qual diferença metodológica distingue o DUA das 'adaptações curriculares feitas de última hora apenas para um aluno'?",
      options: [
        "O DUA elimina o planejamento prévio e reduz todos os objetivos pedagógicos ao nível mínimo possível para toda a turma.",
        "O DUA só funciona quando não existe nenhum estudante com deficiência matriculado naquela sala de aula.",
        "O DUA concebe proativamente múltiplos meios de engajamento, representação e expressão desde o início, beneficiando toda a diversidade da turma.",
        "O DUA proíbe expressamente qualquer apoio individualizado adicional (como PEI ou tecnologia assistiva) mesmo quando necessário."
      ],
      correctIndex: 2,
      explanation: "O DUA (CAST) atua de modo proativo no desenho da aula (variando formas de engajar, apresentar conteúdos e permitir que estudantes expressem o que aprenderam), reduzindo barreiras desde a origem para toda a turma — e combinando-se de forma complementar com adaptações razoáveis ou PEI quando apoios específicos ainda se fizerem necessários."
    },
    {
      id: "esc-problema-inclusao-e12",
      difficulty: "medio",
      question: "Na inclusão de crianças autistas não oralizadas ou com fala limitada, famílias e professores frequentemente temem introduzir Comunicação Aumentativa e Alternativa (CAA — como pranchas pictográficas ou aplicativos comunicadores) alegando que 'isso deixará a criança preguiçosa para falar'. O que demonstram as evidências científicas e a Psicologia Escolar?",
      options: [
        "O temor procede cientificamente: recursos visuais de CAA inibem o desenvolvimento da fala oral na maioria dos casos.",
        "A CAA só deve ser ofertada após os 14 anos de idade, caso todas as tentativas de oralização tenham falhado.",
        "A CAA serve apenas para comandos básicos de higiene, não podendo ser usada em conteúdos curriculares escolares.",
        "A CAA não inibe a fala oral — ao contrário, reduz frustração comunicativa, amplia interação simbólica e frequentemente facilita a emergência verbal."
      ],
      correctIndex: 3,
      explanation: "Revisões sistemáticas em fonoaudiologia e psicologia do desenvolvimento (como Millar, Light & Schlosser; Schlosser & Wendt) refutam cabalmente o mito de que a CAA atrasa a fala: ela garante direito imediato à comunicação, diminui comportamentos de angústia por incompreensão, sustenta participação pedagógica e pode estimular a fala oral."
    },
    {
      id: "esc-problema-inclusao-e13",
      difficulty: "medio",
      question: "Na elaboração colaborativa do Plano Educacional Individualizado (PEI) e do Plano de AEE (PAEE) para um estudante com deficiência intelectual, qual erro pedagógico costuma comprometer o direito à aprendizagem?",
      options: [
        "Rebaixar artificialmente as expectativas propondo apenas atividades infantilizadas de colorir, desconectadas dos conteúdos trabalhados com a turma.",
        "Definir objetivos claros e acessíveis vinculados ao mesmo eixo temático da turma, com mediações concretas e registro contínuo de avanços.",
        "Construir o plano em diálogo entre docente regente, professor do AEE, equipe escolar, família e o próprio estudante.",
        "Reavaliar periodicamente as metas e barreiras do plano ao longo do ano letivo conforme o desenvolvimento observado."
      ],
      correctIndex: 0,
      explanation: "A chamada 'inclusão de fachada' mantém o estudante fisicamente na sala comum executando tarefas infantilizadas e isoladas (como pintar desenhos repetitivos no 6º ano). Um PEI ético (Glat; Pletsch; Mantoan) preserva altas expectativas realistas, conecta o estudante aos temas da turma por vias acessíveis e documenta progressos concretos."
    },
    {
      id: "esc-problema-inclusao-e14",
      difficulty: "medio",
      question: "No movimento político das pessoas com deficiência e na Psicologia Escolar anticapacitista, o lema 'Nada sobre nós sem nós' tem qual implicação concreta para o cotidiano da escola inclusiva?",
      options: [
        "Impede que docentes sem deficiência participem da elaboração de estratégias de acessibilidade pedagógica.",
        "Exige reconhecer o estudante com deficiência como sujeito de voz e autonomia, consultando-o sobre barreiras, apoios e escolhas na escola.",
        "Determina que apenas familiares decidam integralmente a vida escolar do estudante, dispensando a escuta do próprio jovem.",
        "Significa que estudantes com deficiência não devem participar de avaliações escolares nem de assembleias estudantis."
      ],
      correctIndex: 1,
      explanation: "O lema 'Nada sobre nós sem nós' (consolidado na Convenção da ONU e no campo dos Disability Studies) combate o paternalismo capacitista. Na escola, orienta escutar diretamente estudantes com deficiência (respeitando suas formas de comunicação) sobre o que facilita ou bloqueia sua participação, promovendo protagonismo real."
    },
    {
      id: "esc-problema-inclusao-e15",
      difficulty: "medio",
      question: "Como o Decreto nº 7.611/2011 regulamentou o financiamento do Atendimento Educacional Especializado nas redes públicas por meio do mecanismo da 'dupla matrícula' no Fundeb?",
      options: [
        "Obriga a família a pagar duas mensalidades escolares distintas para custear o atendimento no contraturno.",
        "Autoriza a escola a retirar o aluno da turma comum caso ele se matricule na Sala de Recursos Multifuncionais.",
        "Permite computar duplamente no Fundeb o estudante público-alvo da Educação Especial matriculado na classe comum e no AEE.",
        "Restringe o repasse financeiro exclusivamente a instituições especializadas segregadas que não ofertam ensino regular."
      ],
      correctIndex: 2,
      explanation: "A política de dupla matrícula (Decreto nº 7.611/2011 e Fundeb) assegura financiamento adicional à rede pública quando o estudante público-alvo da Educação Especial está simultaneamente matriculado na classe comum do ensino regular e no AEE (contraturno), fortalecendo a sustentabilidade da escola inclusiva."
    },
    {
      id: "esc-problema-inclusao-e16",
      difficulty: "medio",
      question: "No planejamento de acomodações sensoriais e organizacionais para estudantes autistas (TEA) na sala de aula comum, qual princípio evita generalizações estereotipadas?",
      options: [
        "Aplicar exatamente o mesmo protocolo sensorial rígido a todos os estudantes autistas, pois todos possuem hipersensibilidade idêntica.",
        "Proibir o uso de abafadores de ruído ou pausas sensoriais sob a justificativa de que o aluno precisa se acostumar ao barulho.",
        "Retirar permanentemente o estudante autista das aulas de educação física, artes e recreio para evitar qualquer estímulo.",
        "Mapear singularmente gatilhos, interesses e apoios (como previsibilidade visual, pausas regulatórias ou fones) sem estereotipar o espectro."
      ],
      correctIndex: 3,
      explanation: "O espectro autista caracteriza-se por intensa heterogeneidade sensorial, comunicacional e cognitiva. A Psicologia Escolar auxilia a equipe a construir apoios personalizados (rotinas visuais claras, avisos prévios de transição, cantinho de autorregulação ou abafadores quando úteis) baseados na observação singular e escuta do estudante e da família."
    },
    {
      id: "esc-problema-inclusao-e17",
      difficulty: "medio",
      question: "O que determina o artigo 28, inciso XVII, da Lei Brasileira de Inclusão (LBI nº 13.146/2015) em conjunto com a Lei nº 7.853/1989 quando uma escola (pública ou privada) recusa, suspende ou cancela matrícula de um estudante em razão de sua deficiência?",
      options: [
        "Constitui violação de direito fundamental e crime punível por lei, sendo vedada qualquer recusa motivada por deficiência.",
        "É faculdade administrativa legítima de escolas privadas sempre que alegarem não possuir profissionais capacitados.",
        "É permitida mediante assinatura de termo de concordância informal pela coordenação pedagógica da escola.",
        "É autorizada exclusivamente para estudantes com deficiência intelectual ou TEA nos anos iniciais do ensino fundamental."
      ],
      correctIndex: 0,
      explanation: "A LBI atualizou a Lei nº 7.853/1989 (art. 8º, I), tipificando como crime punível com reclusão e multa recusar, cobrar valores adicionais, suspender, procrastinar ou cancelar inscrição de aluno em estabelecimento de ensino público ou privado por motivo derivado de deficiência — reafirmado pelo STF (ADI 5357)."
    },
    {
      id: "esc-problema-inclusao-e18",
      difficulty: "medio",
      question: "Na perspectiva de Maria Teresa Eglér Mantoan e de Rosana Glat sobre a relação entre Psicologia Escolar e formação docente para a Educação Inclusiva, qual foco de trabalho fortalece a escola comum?",
      options: [
        "Treinar professores para diagnosticarem síndromes raras antes de iniciar qualquer planejamento pedagógico.",
        "Construir espaços coletivos de estudo de caso, coensino, problematização de barreiras atitudinais e valorização das práticas inclusivas reais.",
        "Transferir integralmente o ensino dos alunos com deficiência para o psicólogo escolar e para estagiários individuais.",
        "Convencer os docentes de que basta boa vontade afetiva individual, dispensando recursos, AEE e redução de superlotação."
      ],
      correctIndex: 1,
      explanation: "A inclusão sustentável exige simultaneamente transformação cultural/pedagógica (desconstrução do capacitismo, trabalho colaborativo, DUA e coensino) e garantia de condições materiais e institucionais (AEE, formação continuada, apoios adequados). A Psicologia Escolar media esses coletivos sem culpabilizar docentes nem naturalizar a exclusão."
    },
    {
      id: "esc-problema-inclusao-e19",
      difficulty: "dificil",
      question: "Em uma turma do 6º ano, Pedro (11 anos, autista com sensibilidade auditiva intensa e grande interesse por astronomia) tapa os ouvidos e sai correndo da sala sempre que toca o sinal estridente de troca de aula e os colegas gritam. A direção propõe advertência disciplinar por 'fuga de sala'. Como a Psicologia Escolar analisa e intervém?",
      options: [
        "Valida a advertência disciplinar para ensinar regras comuns, pois adaptações ambientais prejudicam a igualdade formal.",
        "Propõe transferir Pedro para o ensino domiciliar para protegê-lo de todos os ruídos coletivos da escola.",
        "Identifica sobrecarga sensorial ambiental (barreira), pactua adaptações (sinal menos estridente, abafador, cartão de pausa combinada) e dialoga com a turma sobre convivência acessível.",
        "Encaminha Pedro ao psiquiatra solicitando aumento de medicação sedativa para suportar o volume atual do sinal escolar."
      ],
      correctIndex: 2,
      explanation: "Sob o modelo social da deficiência (LBI) e a leitura funcional-contextual, sair correndo não é 'desobediência intencional', mas resposta de proteção diante de dor/sobrecarga sensorial. Modificar barreiras ambientais (volume do sinal, previsibilidade, combinação prévia de espaço calmo e uso opcional de abafador) promove segurança, pertencimento e aprendizagem."
    },
    {
      id: "esc-problema-inclusao-e20",
      difficulty: "dificil",
      question: "Uma escola pública contrata um estagiário sem formação como 'profissional de apoio escolar' para uma estudante com paralisia cerebral e determina que ele 'faça todas as provas no lugar dela e não deixe os colegas se aproximarem para evitar quedas'. Quais distorções ético-legais (LBI) o psicólogo escolar precisa enfrentar?",
      options: [
        "A conduta está correta quanto à proteção física, precisando apenas que o estagiário receba um curso rápido de primeiros socorros.",
        "A LBI proíbe qualquer profissional de apoio escolar na rede pública, cabendo à família acompanhar o estudante em sala.",
        "O único ajuste necessário é transferir a aluna para a Sala de Recursos durante todo o turno regular com o estagiário.",
        "O apoio escolar existe para favorecer autonomia e participação (alimentação, higiene, locomoção e mediação), nunca para fazer tarefas pela aluna, substituir o professor ou gerar 'bolha' segregadora."
      ],
      correctIndex: 3,
      explanation: "Na LBI (art. 3º, XIII), o profissional de apoio escolar atua nas atividades de alimentação, higiene, locomoção e apoio em atividades escolares quando necessário, sempre promovendo autonomia e interação com pares — nunca assumindo a autoria pedagógica do professor regente nem criando uma 'ilha de isolamento' em torno do estudante."
    },
    {
      id: "esc-problema-inclusao-e21",
      difficulty: "dificil",
      question: "Em uma rede municipal, famílias de crianças com deficiência intelectual pressionam a escola por 'provas idênticas sem nenhuma flexibilização' com medo de estigma, enquanto parte dos professores defende 'aprovar automaticamente sem ensinar conteúdos acadêmicos'. Como a Psicologia Escolar media essa polarização com base na LBI e no DUA?",
      options: [
        "Esclarece que acessibilidade e flexibilização avaliativa não reduzem dignidade nem rigor: garante-se acesso ao currículo comum com múltiplos formatos de avaliação e metas reais de aprendizagem.",
        "Concorda com a aprovação automática sem avaliação, pois a escola regular serve apenas à socialização recreativa de alunos com deficiência intelectual.",
        "Aplica exatamente a mesma prova escrita extensa sem adaptações para demonstrar igualdade formal, mesmo gerando reprovações sucessivas.",
        "Recomenda encaminhar esses estudantes para classes especiais fora da escola regular onde não existem avaliações formais."
      ],
      correctIndex: 0,
      explanation: "Ambos os extremos violam o direito à aprendizagem: a rigidez formal ignora barreiras e produz exclusão, enquanto o assistencialismo paternalista ('só socializar e passar de ano') nega o direito ao conhecimento. Pelo DUA e pelo PEI, mantêm-se expectativas educativas genuínas com flexibilização de tempos, linguagens, apoios e critérios transparentes."
    },
    {
      id: "esc-problema-inclusao-e22",
      difficulty: "dificil",
      question: "Uma escola recebe uma estudante surda sinalizante de 12 anos em uma turma comum do 7º ano onde ninguém sabe Libras e o intérprete contratado só comparece dois dias por semana. Nos outros três dias, os docentes entregam textos escritos densos e se surpreendem por ela não responder às questões. Qual análise articula Lei 14.191/2021, LBI e Psicologia Escolar?",
      options: [
        "A dificuldade nas provas escritas confirma deficiência intelectual associada à surdez, exigindo avaliação neurológica urgente.",
        "Há grave barreira linguístico-comunicacional institucional (violando o direito ao intérprete integral e ao português como L2), que deve ser enfrentada garantindo acesso pleno à Libras e cultura bilíngue.",
        "A estudante deve ser obrigada a fazer treino intensivo de oralização na sala de recursos para dispensar o intérprete.",
        "Basta sentar a estudante na primeira carteira para que acompanhe todas as explicações por leitura labial."
      ],
      correctIndex: 1,
      explanation: "Para a pessoa surda usuária de Libras, a Língua Portuguesa escrita é segunda língua (L2), com estrutura sintática distinta da Libras (L1). A ausência de intérprete em tempo integral e de mediação bilíngue configura barreira comunicacional grave (LBI; Decreto 5.626/2005; Lei 14.191/2021) — frequentemente confundida, de forma capacitista, com déficit cognitivo."
    },
    {
      id: "esc-problema-inclusao-e23",
      difficulty: "dificil",
      question: "Na identificação de estudantes com Altas Habilidades/Superdotação (AH/SD) em escolas públicas periféricas, pesquisas brasileiras (Virgolim; Pérez; Freitas) apontam forte subnotificação entre meninas, estudantes negros e de baixa renda. Qual mecanismo institucional explica essa invisibilidade e como o psicólogo escolar atua?",
      options: [
        "A subnotificação prova estatisticamente menor incidência genética de altas habilidades em populações periféricas.",
        "Apenas estudantes que já possuem laudo particular de QI muito alto têm direito ao enriquecimento no AEE.",
        "Estereótipos de classe, gênero e raça associam 'superdotação' ao aluno branco silencioso de alto desempenho formal; o psicólogo amplia olhares pedagógicos para talentos plurais e suplementação no AEE.",
        "Estudantes com altas habilidades de escolas públicas não precisam de AEE porque já se destacam espontaneamente."
      ],
      correctIndex: 2,
      explanation: "Estudos de Susana Graciela Pérez e Angela Virgolim evidenciam que o viés elitista, racista e sexista reduz AH/SD ao perfil estereotipado de notas perfeitas em ciências exatas, invisibilizando talentos criativos, artísticos, musicais, motores, de liderança ou 'dupla excepcionalidade' (ex.: AH/SD com TEA ou dislexia) nas escolas públicas."
    },
    {
      id: "esc-problema-inclusao-e24",
      difficulty: "dificil",
      question: "Uma escola adota o conceito de 'dupla excepcionalidade' ao acompanhar Tiago (10 anos), que demonstra raciocínio científico brilhante e vocabulário oral sofisticado, mas apresenta séria dificuldade motora e ortográfica para escrever longos textos à mão — sendo ora chamado de 'preguiçoso', ora subestimado. Qual plano pedagógico inclusivo integra rigor e equidade?",
      options: [
        "Focar exclusivamente em copiar cadernos de caligrafia por horas diárias, suspendendo desafios científicos até a letra melhorar.",
        "Ignorar completamente suas dificuldades de escrita e exigir que faça todas as provas manuscritas no mesmo tempo da turma.",
        "Encaminhá-lo a uma turma mais atrasada para reduzir o ritmo das aulas de ciências e diminuir sua ansiedade.",
        "Articular enriquecimento/suplementação para suas potencialidades científicas com tecnologia assistiva (digitação, respostas orais, tempo flexível) para remover a barreira da escrita manual."
      ],
      correctIndex: 3,
      explanation: "Na dupla excepcionalidade (coocorrência de Altas Habilidades/Superdotação com uma deficiência ou transtorno específico), o estudante frequentemente sofre 'mascaramento mútuo' (a habilidade oculta a barreira ou a barreira oculta o talento). A intervenção ética combina enriquecimento desafiador no campo forte com recursos de acessibilidade/DUA nas barreiras."
    },
    {
      id: "esc-problema-inclusao-e25",
      difficulty: "dificil",
      question: "Em um debate no Conselho Escolar sobre a proposta de criar uma 'turma separada só para alunos com laudo para facilitar o trabalho dos professores', qual conjunto de argumentos éticos, legais e científicos sustenta a posição da Psicologia Escolar inclusiva?",
      options: [
        "A segregação viola a Constituição, a Convenção da ONU e a LBI, empobrece as interações na ZDP e priva todos os alunos da convivência democrática; o caminho é fortalecer AEE, DUA e condições docentes.",
        "Turmas segregadas são proibidas apenas no ensino médio, sendo recomendadas no ensino fundamental para acelerar a alfabetização.",
        "A segregação deve ser aceita temporariamente se a maioria dos pais de alunos sem deficiência votar favoravelmente em assembleia.",
        "A convivência inclusiva beneficia exclusivamente estudantes com deficiência, mesmo prejudicando o rendimento acadêmico dos demais."
      ],
      correctIndex: 0,
      explanation: "Direitos humanos fundamentais não são submetidos a plebiscito excludente: a Convenção da ONU (status constitucional) e a LBI asseguram educação inclusiva. Ademais, meta-análises internacionais (Hehir et al., 2016) mostram que ambientes inclusivos bem apoiados geram ganhos acadêmicos e sociais para estudantes com deficiência e resultados neutros ou positivos (nunca prejuízo) para pares sem deficiência."
    },
    {
      id: "esc-problema-inclusao-e26",
      difficulty: "dificil",
      question: "Em uma escola de Ensino Médio, um grupo de estudantes com e sem deficiência cria, com mediação da psicóloga escolar e do grêmio, uma comissão de acessibilidade para mapear barreiras arquitetônicas, comunicacionais e atitudinais e levar propostas ao Conselho Escolar. Por que essa iniciativa representa o estágio mais avançado da Educação Inclusiva?",
      options: [
        "Porque substitui o dever legal do Estado de investir em acessibilidade pela atuação voluntária dos estudantes.",
        "Porque articula anticapacitismo, protagonismo estudantil ('nada sobre nós sem nós'), gestão democrática e transformação contínua da cultura escolar.",
        "Porque dispensa a presença da Sala de Recursos Multifuncionais e do professor especializado em AEE no ensino médio.",
        "Porque restringe o debate da inclusão apenas a aspectos físicos prediais, evitando discutir avaliações docentes."
      ],
      correctIndex: 1,
      explanation: "Segundo Ainscow & Booth ('Index para a Inclusão') e Mantoan, a inclusão é um processo contínuo de construção de culturas, políticas e práticas inclusivas. Envolver estudantes com e sem deficiência na identificação participativa de barreiras concretiza cidadania, gestão democrática e luta anticapacitista no coração do PPP."
    }
  ]);

  // =========================================================================
  // 7. BULLYING, VIOLENCIA & PRATICAS RESTAURATIVAS (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("esc-problema-bullying", [
    {
      id: "esc-problema-bullying-e01",
      difficulty: "facil",
      question: "A Lei Federal nº 13.185/2015 (Programa de Combate à Intimidação Sistemática) classifica o bullying em oito modalidades conforme as ações praticadas. Qual exemplo corresponde corretamente à modalidade 'bullying material'?",
      options: [
        "Furtar, destruir, riscar ou arremessar repetidamente cadernos, mochilas e pertences pessoais de um colega.",
        "Espalhar calúnias e difamações em grupos de mensagens para prejudicar a reputação moral da vítima.",
        "Ignorar deliberadamente o colega na formação de grupos de trabalho para mantê-lo isolado no recreio.",
        "Proferir xingamentos constantes, apelidos depreciativos e insultos verbais durante a entrada na escola."
      ],
      correctIndex: 0,
      explanation: "O art. 3º da Lei nº 13.185/2015 enumera oito classificações do bullying: verbal, moral, sexual, social, psicológica, física, material (furtar, roubar ou destruir pertences) e virtual (cyberbullying). Identificar suas formas variadas ajuda a escola a não enxergar bullying apenas quando há agressão física explícita."
    },
    {
      id: "esc-problema-bullying-e02",
      difficulty: "facil",
      question: "Qual alteração relevante no ordenamento jurídico brasileiro foi introduzida pela Lei Federal nº 14.811/2024 no enfrentamento da intimidação sistemática escolar?",
      options: [
        "Revogou a Lei nº 13.185/2015 e retirou das escolas o dever de promover ações educativas preventivas.",
        "Tipificou no Código Penal os crimes de intimidação sistemática (bullying) e virtual (cyberbullying), prevendo medidas de proteção a crianças e adolescentes.",
        "Determinou a expulsão sumária e automática sem escuta de qualquer criança a partir dos sete anos acusada de apelidar colegas.",
        "Substituiu o Estatuto da Criança e do Adolescente por um código disciplinar unificado de punição escolar."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 14.811/2024 inseriu o art. 146-A no Código Penal tipificando bullying e cyberbullying (com penas mais severas na modalidade virtual, aplicando-se o ECA quando praticados por adolescentes como ato infracional) e instituiu medidas de proteção em estabelecimentos educacionais — que devem caminhar junto à prevenção pedagógica."
    },
    {
      id: "esc-problema-bullying-e03",
      difficulty: "facil",
      question: "Na clássica tipologia sociológica proposta por Bernard Charlot (2002) sobre a violência escolar, o que define a 'violência DA escola'?",
      options: [
        "Agressões que ocorrem no pátio entre estudantes motivadas por conflitos externos do bairro.",
        "Depredação de muros, janelas e equipamentos escolares praticada por invasores ou ex-alunos.",
        "Violência institucional e simbólica exercida pela própria escola por meio de humilhações, preconceito, exclusão e injustiça.",
        "Discussões pontuais entre dois colegas que disputam a vez na fila da merenda durante o intervalo."
      ],
      correctIndex: 2,
      explanation: "Bernard Charlot (2002) distingue três dimensões analíticas: violência NA escola (acontece no espaço escolar sem relação direta com a atividade educativa), violência CONTRA a escola (dirigida ao patrimônio ou aos profissionais) e violência DA escola (violência institucional/simbólica praticada pela própria instituição escolar)."
    },
    {
      id: "esc-problema-bullying-e04",
      difficulty: "facil",
      question: "Na definição clássica de Dan Olweus (1993), o critério de 'assimetria de poder' (desequilíbrio de forças) no bullying significa que:",
      options: [
        "O bullying só existe quando um aluno fisicamente mais alto agride outro aluno mais baixo de forma isolada.",
        "Apenas conflitos envolvendo professores contra alunos podem ser tecnicamente classificados como bullying.",
        "Todo desentendimento acirrado entre dois amigos com igual status social configura intimidação sistemática.",
        "Existe desigualdade física, numérica, psicológica, social ou simbólica que dificulta à vítima defender-se sozinha."
      ],
      correctIndex: 3,
      explanation: "Para Olweus (1993), a assimetria de poder no bullying não se limita à força física: pode derivar de superioridade numérica (grupo contra um), popularidade social, status institucional, posse de imagens constrangedoras ou vulnerabilidade ligada a preconceitos, impedindo que a vítima interrompa sozinha a agressão."
    },
    {
      id: "esc-problema-bullying-e05",
      difficulty: "facil",
      question: "Na perspectiva de Howard Zehr sobre a Justiça Restaurativa aplicada às escolas, qual mudança de perguntas fundamentais caracteriza a passagem da justiça retributiva para a justiça restaurativa?",
      options: [
        "Passa-se de 'qual regra foi violada e quem punir?' para 'quem foi prejudicado, quais suas necessidades e quem assume a reparação?'.",
        "Passa-se de 'como dialogar com o grupo?' para 'qual punição exemplar intimidará mais rapidamente toda a escola?'.",
        "Passa-se de 'como proteger a vítima?' para 'como perdoar automaticamente o agressor sem nenhuma responsabilização?'.",
        "Passa-se de 'qual foi o dano relacional?' para 'como transferir o aluno imediatamente para outra unidade escolar?'."
      ],
      correctIndex: 0,
      explanation: "Howard Zehr ('Trocando as Lentes') sintetiza a virada restaurativa: em vez de focar exclusivamente na norma infringida e no castigo ao culpado (retributiva), a Justiça Restaurativa centra-se nos danos sofridos pelas pessoas e relações, nas necessidades de cuidado e na responsabilização ativa voltada à reparação."
    },
    {
      id: "esc-problema-bullying-e06",
      difficulty: "facil",
      question: "No fenômeno do cyberbullying, qual conceito formulado por John Suler (2004) explica por que adolescentes frequentemente dizem ou postam agressões muito mais cruéis na internet do que diriam face a face?",
      options: [
        "Efeito de sobrejustificação digital.",
        "Efeito de desinibição online (favorecido por anonimato percebido, invisibilidade e ausência de feedback emocional imediato).",
        "Efeito Pigmalião tecnológico.",
        "Condicionamento operante de esquiva positiva."
      ],
      correctIndex: 1,
      explanation: "John Suler (2004) descreveu o 'efeito de desinibição online' (especialmente a desinibição tóxica): a distância física, o anonimato ou pseudônimo, a assincronicidade e a invisibilidade da dor facial da vítima reduzem freios empáticos habituais e amplificam agressões virtuais."
    },
    {
      id: "esc-problema-bullying-e07",
      difficulty: "facil",
      question: "Nos Círculos de Construção de Paz propostos por Kay Pranis no contexto escolar, qual é a função simbólica e prática do 'bastão de fala' (objeto da palavra)?",
      options: [
        "Servir como instrumento de autoridade exclusivo do diretor para encerrar imediatamente falas discordantes.",
        "Determinar quem será punido ao final da reunião caso não consiga responder às perguntas do grupo.",
        "Garantir escuta respeitosa sem interrupções, igualdade de voz e tempo de reflexão para cada participante do círculo.",
        "Substituir a mediação preparada do facilitador, dispensando combinados prévios ou preparação individual."
      ],
      correctIndex: 2,
      explanation: "Nos Círculos de Construção de Paz (Kay Pranis, 2010), o objeto da palavra assegura que quem o segura pode falar sem ser interrompido e que todos os demais exercitam escuta profunda — promovendo horizontalidade, respeito mútuo e segurança emocional tanto em círculos preventivos quanto restaurativos."
    },
    {
      id: "esc-problema-bullying-e08",
      difficulty: "facil",
      question: "No trabalho de Telma Vinha e Luciene Tognetta sobre convivência democrática nas escolas brasileiras, o que são as 'Equipes de Ajuda'?",
      options: [
        "Grupos de policiais escolares responsáveis por revistar mochilas na entrada do prédio escolar.",
        "Comissões de pais encarregadas de vigiar câmeras de segurança e aplicar suspensões mensais.",
        "Equipes médicas de pronto-socorro instaladas dentro das quadras para atender acidentes esportivos.",
        "Estudantes eleitos pelos pares e formados pela escola para acolher colegas isolados, ouvir conflitos e acionar adultos quando preciso."
      ],
      correctIndex: 3,
      explanation: "Inspiradas em experiências internacionais (como na Espanha) e sistematizadas no Brasil por Luciene Tognetta e Telma Vinha (GEPEM/Unicamp), as Equipes de Ajuda mobilizam o protagonismo ético de estudantes escolhidos pelos colegas para acolher, escutar, prevenir isolamento e articular apoio adulto — sem assumir papel de 'delatores' ou 'policiais'."
    },
    {
      id: "esc-problema-bullying-e09",
      difficulty: "facil",
      question: "De acordo com a tipologia de Bernard Charlot e os estudos de Éric Debarbieux sobre o cotidiano escolar, o que são as 'incivilidades'?",
      options: [
        "Pequenas agressões cotidianas, desrespeitos verbais, empurrões e quebras de pactos que desgastam o clima escolar e podem escalar.",
        "Apenas crimes graves com uso de armas de fogo tipificados no Código Penal como hediondos.",
        "Manifestações democráticas organizadas por grêmios estudantis para reivindicar melhorias na merenda.",
        "Dificuldades pontuais de aprendizagem ortográfica apresentadas por crianças no ciclo de alfabetização."
      ],
      correctIndex: 0,
      explanation: "Debarbieux e Charlot destacam que, além de violências físicas graves, o cotidiano escolar é fortemente corroído por 'incivilidades' — grosserias, desqualificações repetidas, interrupções hostis e descaso recíproco. Trabalhar convivência ética e clima escolar impede que incivilidades se naturalizem ou evoluam para bullying e agressões graves."
    },
    {
      id: "esc-problema-bullying-e10",
      difficulty: "medio",
      question: "Na análise de Christina Salmivalli (desenvolvedora do programa finlandês KiVa) sobre os papéis dos pares na cena de bullying, qual diferença distingue os espectadores 'reforçadores' dos 'defensores'?",
      options: [
        "Reforçadores participam apenas fora da escola; defensores atuam apenas como inspetores remunerados.",
        "Reforçadores dão audiência, riem ou incentivam o agressor ampliando seu status; defensores apoiam a vítima e confrontam a intimidação.",
        "Reforçadores são sempre as próprias vítimas; defensores são os colegas que permanecem em silêncio indiferente.",
        "Ambos os subpapéis possuem o mesmo efeito neutro sobre a continuidade da intimidação sistemática na turma."
      ],
      correctIndex: 1,
      explanation: "Salmivalli (2010) demonstrou que o bullying é um fenômeno grupal sustentado por busca de status social: assistentes ajudam diretamente o agressor, reforçadores fornecem risos/plateia que recompensam a agressão, alheios (outsiders) silenciam (sendo lidos como coniventes) e defensores apoiam o alvo — reduzindo drasticamente o bullying quando fortalecidos."
    },
    {
      id: "esc-problema-bullying-e11",
      difficulty: "medio",
      question: "No Programa de Prevenção ao Bullying de Dan Olweus (OBPP), por que as intervenções são estruturadas simultaneamente em quatro níveis (escola inteira, sala de aula, individual e comunidade)?",
      options: [
        "Para aumentar a burocracia escolar e transferir exclusivamente aos pais o controle do comportamento no recreio.",
        "Para garantir que apenas psicólogos externos intervenham, dispensando o envolvimento dos professores em sala.",
        "Porque o bullying é sustentado pela cultura institucional, normas de turma e dinâmicas relacionais — exigindo mudança ecológica ampla, não só foco no agressor.",
        "Porque intervenções em nível individual são proibidas pelo programa mesmo quando há agressão sistemática em curso."
      ],
      correctIndex: 2,
      explanation: "O Olweus Bullying Prevention Program (OBPP) é referência internacional baseada em evidências justamente por reestruturar o ambiente escolar em múltiplos níveis: diagnóstico institucional e supervisão de áreas críticas (escola), reuniões regulares e regras claras (turma), escuta e proteção de alvos e autores (individual) e parceria com famílias/rede (comunidade)."
    },
    {
      id: "esc-problema-bullying-e12",
      difficulty: "medio",
      question: "Na implementação de práticas de Justiça Restaurativa escolar (Zehr; Pranis), quais são as três etapas estruturadas que garantem cuidado ético ao conduzir um círculo restaurativo de conflito?",
      options: [
        "Acusação pública, votação da punição pela turma e arquivamento definitivo do caso na secretaria.",
        "Convocação surpresa imediata, confronto direto sem mediador e assinatura obrigatória de pedido de desculpas.",
        "Suspensão preventiva de cinco dias, boletim de ocorrência automático e transferência compulsória posterior.",
        "Pré-círculo (escuta individual, checagem de voluntariedade e preparo), Círculo (diálogo mediado e acordo) e Pós-círculo (acompanhamento do pactuado)."
      ],
      correctIndex: 3,
      explanation: "O rigor metodológico da Justiça Restaurativa exige o pré-círculo (escuta separada para avaliar segurança emocional, voluntariedade e disposição de responsabilização), o círculo restaurativo (conduzido com segurança para expressão de impactos e pactuação de reparações) e o pós-círculo (verificação do cumprimento dos acordos e cuidado contínuo)."
    },
    {
      id: "esc-problema-bullying-e13",
      difficulty: "medio",
      question: "Qual distinção fundamental deve orientar a equipe escolar ao analisar o conceito de 'violência simbólica' de Pierre Bourdieu dentro da categoria 'violência DA escola' de Bernard Charlot?",
      options: [
        "A violência simbólica impõe arbitrariamente valores e normas culturais dominantes como universais, desqualificando saberes, falas e corpos de grupos subalternizados.",
        "A violência simbólica refere-se apenas ao uso de desenhos agressivos pichados pelos estudantes nos banheiros escolares.",
        "A violência simbólica ocorre somente quando há agressão física com hematomas visíveis entre estudantes do ensino médio.",
        "A violência simbólica caracteriza-se pela ausência total de regras disciplinares ou avaliações na escola pública."
      ],
      correctIndex: 0,
      explanation: "Bourdieu e Passeron analisam a violência simbólica como a imposição naturalizada de um arbitrário cultural dominante que faz grupos marginalizados internalizarem sua própria desvalorização (por exemplo, ridicularizando variantes linguísticas populares ou estéticas negras/indígenas). Na escola, compõe a 'violência DA escola' descrita por Charlot."
    },
    {
      id: "esc-problema-bullying-e14",
      difficulty: "medio",
      question: "Nos estudos sobre clima escolar desenvolvidos por Telma Vinha e equipe (Unicamp), quais dimensões estruturam a avaliação e a melhoria do clima de uma instituição educativa?",
      options: [
        "Exclusivamente a altura dos muros externos, o número de câmeras de vigilância e a rigidez do uniforme escolar.",
        "Relações interpessoais, justiça nas regras/sanções, segurança física e emocional, qualidade do ensino, participação democrática e cuidado com espaços.",
        "Apenas a nota média obtida pela escola nos exames externos de matemática e língua portuguesa no final do ano.",
        "Somente a quantidade de ocorrências disciplinares registradas no livro negro da direção a cada bimestre."
      ],
      correctIndex: 1,
      explanation: "O instrumento e o referencial de clima escolar de Telma Vinha et al. (2016) avaliam oito dimensões interdependentes (aprendizagem, relações sociais/conflitos, regras/sanções/segurança, situações de intimidação, família-escola-comunidade, infraestrutura, gestão e participação), evidenciando que escolas justas, acolhedoras e participativas apresentam muito menos violências."
    },
    {
      id: "esc-problema-bullying-e15",
      difficulty: "medio",
      question: "Ao examinar a relação entre a nova tipificação penal da Lei nº 14.811/2024 e a atuação da Psicologia Escolar, qual equilíbrio técnico-ético deve orientar a escola diante de episódios de intimidação sistemática entre crianças e adolescentes?",
      options: [
        "Criminalizar imediatamente todo conflito infantil encaminhando crianças de 9 anos à delegacia em vez de educar.",
        "Ignorar completamente casos graves de cyberbullying e violência sexual escolar para evitar qualquer acionamento da rede de proteção.",
        "Não judicializar conflitos pedagógicos cotidianos, mas responsabilizar educativamente, proteger a vítima e acionar rede protetiva/legal em casos graves ou persistentes.",
        "Substituir integralmente projetos de convivência escolar por palestras policiais sobre código penal nas turmas."
      ],
      correctIndex: 2,
      explanation: "A Lei nº 14.811/2024 reforça a gravidade do bullying e do cyberbullying e a proteção contra violência escolar, mas não revoga o paradigma educativo da Lei nº 13.185/2015 nem a doutrina da proteção integral do ECA. Cabe à escola prevenir e educar cotidianamente, garantindo proteção firme às vítimas e acionamento intersetorial/legal proporcional à gravidade."
    },
    {
      id: "esc-problema-bullying-e16",
      difficulty: "medio",
      question: "No enfrentamento da violência extrema e de ameaças de ataques em escolas brasileiras, o relatório do Grupo de Trabalho Interministerial do MEC (2023) e pesquisadores como Miriam Abramovay e Telma Vinha destacam um cuidado crucial em relação à cobertura midiática e às redes sociais. Qual é esse cuidado?",
      options: [
        "Divulgar amplamente nome, fotos, manifestos e detalhes dos agressores para conscientizar os adolescentes sobre o perigo.",
        "Instalar armamento letal nas portarias escolares como única medida necessária para erradicar o fenômeno.",
        "Fechar os grêmios estudantis e proibir debates sobre emoções e pertencimento para não chamar atenção ao tema.",
        "Evitar espetacularização e divulgação de identidade/manifestos de autores para prevenir o 'efeito contágio' (imitação), investindo em pertencimento, escuta e rede."
      ],
      correctIndex: 3,
      explanation: "Pesquisas internacionais e o relatório do MEC (2023) demonstram que a espetacularização midiática dando fama a autores de ataques escolares alimenta o efeito contágio (copycat) em comunidades extremistas online. A prevenção estrutural exige políticas contínuas de convivência, equipes da Lei 13.935/2019, monitoramento qualificado de ameaças e educação midiática."
    },
    {
      id: "esc-problema-bullying-e17",
      difficulty: "medio",
      question: "Por que a literatura sobre Justiça Restaurativa escolar (Zehr; Pranis; Vinha) adverte contra a realização de 'mediação entre pares' ou 'círculos restaurativos' em casos de abuso sexual ou violência doméstica grave?",
      options: [
        "Porque envolve crime grave e severa assimetria de poder/violação de direitos, exigindo proteção imediata, rede de garantia de direitos e não revitimização.",
        "Porque a Justiça Restaurativa só pode ser utilizada em universidades e nunca na educação básica.",
        "Porque crianças e adolescentes não possuem capacidade de participar de nenhum diálogo sobre convivência escolar.",
        "Porque a escola não tem autorização legal para notificar o Conselho Tutelar em situações de abuso sexual."
      ],
      correctIndex: 0,
      explanation: "A Justiça Restaurativa não é panaceia aplicável a qualquer situação: em crimes graves contra crianças/adolescentes (como abuso sexual ou violência doméstica severa) ou quando há risco de intimidação e recusa de responsabilização, aplica-se o protocolo obrigatório de proteção integral (ECA e Lei nº 13.431/2017 — Escuta Protegida), jamais expondo a vítima a confronto."
    },
    {
      id: "esc-problema-bullying-e18",
      difficulty: "medio",
      question: "No manejo de conflitos escolares, qual é a diferença entre 'círculos preventivos / comunitários' e 'círculos restaurativos de conflito' segundo Kay Pranis?",
      options: [
        "Os preventivos servem para aplicar punições rápidas; os restaurativos servem apenas para festas escolares.",
        "Os preventivos constroem vínculos, valores e pertencimento cotidianamente; os restaurativos abordam danos específicos já ocorridos para buscar reparação.",
        "Os preventivos incluem somente a equipe gestora; os restaurativos incluem exclusivamente advogados externos.",
        "Não há distinção operacional, pois ambos só podem ocorrer depois de um ato de agressão física grave."
      ],
      correctIndex: 1,
      explanation: "Kay Pranis distingue os círculos de construção de comunidade/preventivos (que fortalecem laços, confiança, escuta e cultura de paz na rotina da turma) dos círculos restaurativos (acionados diante de danos e conflitos específicos). Escolas que cultivam círculos preventivos colhem resultados muito mais sólidos quando conflitos emergem."
    },
    {
      id: "esc-problema-bullying-e19",
      difficulty: "dificil",
      question: "Um vídeo íntimo de uma estudante de 14 anos é vazado sem consentimento em grupos de WhatsApp por um ex-namorado da mesma escola, gerando chacotas nos corredores e comentários de alguns funcionários dizendo que 'ela não devia ter mandado foto'. Qual leitura ético-legal e intervenção da Psicologia Escolar são rigorosas?",
      options: [
        "Repreender igualmente a menina e o ex-namorado em público para desestimular namoros dentro da escola.",
        "Arquivar o caso na coordenação porque a foto foi feita em casa no fim de semana, fora do horário letivo.",
        "Enfrentar a revitimização machista institucional, acolher e proteger a estudante, responsabilizar educativamente os envolvidos e acionar rede/autoridades (crime previsto no ECA art. 241-A/CP).",
        "Orientar a estudante a mudar de escola silenciosamente para preservar a imagem institucional da unidade."
      ],
      correctIndex: 2,
      explanation: "Compartilhar cena íntima de adolescente constitui crime gravíssimo (art. 241-A do ECA — pornografia infantojuvenil — além de cyberbullying/violência de gênero). Culpar a vítima ('não devia ter mandado') é violência institucional machista. A escola e o psicólogo devem protegê-la imediatamente, interromper o assédio nos corredores, acionar responsáveis e rede de proteção/autoridades e trabalhar educação em gênero e cidadania digital."
    },
    {
      id: "esc-problema-bullying-e20",
      difficulty: "dificil",
      question: "Após um episódio de ameaça de ataque em uma cidade vizinha, uma prefeitura propõe instalar cercas elétricas, detectores de metal, revistas diárias de mochilas por guardas armados e proibir mochilas opacas, alegando que 'isso resolverá a violência escolar'. Qual análise fundamentada nas evidências brasileiras e internacionais o psicólogo escolar apresenta?",
      options: [
        "Aprova a militarização integral do prédio como medida cientificamente suficiente para eliminar ataques e bullying.",
        "Propõe extinguir qualquer controle de portaria e recusar diálogo com a segurança pública em casos de ameaça real.",
        "Recomenda substituir toda a equipe pedagógica por monitores militares para garantir obediência silenciosa nos pátios.",
        "Demonstra que medidas puramente securitárias/punitivas degradam o clima escolar e não previnem ataques sem pertencimento, escuta, equipes multiprofissionais e protocolos intersetoriais."
      ],
      correctIndex: 3,
      explanation: "Estudos do MEC (2023), da UNESCO e pesquisas sobre tiroteios escolares (como Cornell; Borum) evidenciam que o foco isolado na 'fortaleza armada' agrava medo, desconfiança e estigmatização racial/social sem deter jovens em sofrimento radicalizados online. Segurança escolar efetiva combina controle razoável de acesso com clima acolhedor, avaliação intersetorial de ameaças (threat assessment) e equipes da Lei 13.935/2019."
    },
    {
      id: "esc-problema-bullying-e21",
      difficulty: "dificil",
      question: "Em uma turma do 7º ano, um aluno autista é constantemente alvo de risadas disfarçadas e manipulações ('desafios' humilhantes gravados no celular) por um grupo popular, enquanto a maioria dos 30 colegas observa calada com medo de virar o próximo alvo. Aplicando Salmivalli e Olweus, qual foco de intervenção transforma estruturalmente essa dinâmica?",
      options: [
        "Proteger imediatamente o estudante, responsabilizar os autores individualmente e trabalhar com toda a turma (espectadores) para deslegitimar o status da agressão e fortalecer defensores.",
        "Retirar o aluno autista do recreio e mantê-lo trancado na biblioteca com um inspetor até o fim do ano letivo.",
        "Aplicar um discurso moralista genérico na quadra para toda a escola sem intervir nas normas grupais do 7º ano.",
        "Pedir que o aluno autista aprenda habilidades de defesa física para revidar sozinho e conquistar respeito do grupo."
      ],
      correctIndex: 0,
      explanation: "Na pesquisa de Salmivalli (KiVa) e Olweus, a intimidação prospera porque o silêncio da maioria (outsiders) e os risos dos reforçadores validam o poder do agressor. Proteger o alvo sem segregá-lo, intervir firmemente com os autores e transformar as normas grupais da turma (empoderando espectadores éticos e enfrentando o capacitismo) desmonta a ecologia do bullying."
    },
    {
      id: "esc-problema-bullying-e22",
      difficulty: "dificil",
      question: "Em uma escola de Ensino Médio, a gestão reclama da 'violência CONTRA a escola' após estudantes picharem banheiros e quebrarem carteiras. Ao ouvir os jovens em rodas de diálogo, a psicóloga descobre que a gestão suspendeu o grêmio, trancou a quadra nos intervalos e profere ameaças constantes de reprovação coletiva. À luz de Bernard Charlot, o que essa escuta revela?",
      options: [
        "Que a depredação tem causa exclusivamente genética ou familiar, sem qualquer relação com o funcionamento da escola.",
        "Que há interdependência entre a 'violência DA escola' (autoritarismo e silenciamento institucional) e a 'violência CONTRA a escola', exigindo democratizar a gestão junto à responsabilização reparadora.",
        "Que os atos de vandalismo devem ser incentivados como forma legítima de participação política dos adolescentes.",
        "Que a única saída técnica é transferir os estudantes envolvidos e ampliar as punições disciplinares escritas."
      ],
      correctIndex: 1,
      explanation: "Charlot (2002) mostra que a violência CONTRA a escola frequentemente emerge como reação destrutiva a experiências de humilhação, injustiça e falta de voz produzidas pela própria violência DA escola. Não se trata de justificar depredação, mas de articular responsabilização reparadora com reconstrução de espaços democráticos (grêmio, assembleias e diálogo)."
    },
    {
      id: "esc-problema-bullying-e23",
      difficulty: "dificil",
      question: "Um professor relata à psicóloga escolar que notou um estudante de 15 anos, isolado e alvo frequente de zoações, desenhando símbolos neonazistas no caderno e comentando sobre comunidades online de ódio e armas. Qual conduta traduz com rigor um protocolo preventivo e protetivo (sem pânico nem omissão)?",
      options: [
        "Ignorar os sinais tratando-os como 'fase rebelde passageira' para evitar gerar alarme desnecessário na coordenação.",
        "Expor o caderno do estudante diante da turma e chamar a polícia armada na sala para dar exemplo aos colegas.",
        "Realizar acolhimento/avaliação de risco interdisciplinar em sigilo ético, acionar gestão, família e rede (saúde/proteção/segurança conforme gravidade) e intervir no isolamento e discurso de ódio.",
        "Expulsar imediatamente o jovem da rede escolar sem qualquer encaminhamento à família ou à rede de proteção."
      ],
      correctIndex: 2,
      explanation: "Protocolos baseados em evidências de avaliação comportamental de ameaça (threat assessment — Cornell; MEC 2023) evitam tanto a omissão quanto a expulsão estigmatizante (que empurra o jovem ainda mais para redes extremistas). Exigem análise séria de sinais de radicalização/risco, escuta qualificada, envolvimento familiar e plano intersetorial articulado (saúde, assistência e proteção)."
    },
    {
      id: "esc-problema-bullying-e24",
      difficulty: "dificil",
      question: "Em uma escola que implantou 'Círculos Restaurativos', a coordenação passou a obrigar todos os alunos advertidos por atraso ou uniforme a participarem do círculo sob ameaça de suspensão caso recusassem falar. Qual princípio estruturante da Justiça Restaurativa foi desvirtuado?",
      options: [
        "O princípio da punição retributiva imediata, que exige advertência escrita antes de qualquer diálogo.",
        "O princípio da exclusividade jurídica, pois escolas não podem realizar círculos sem presença de juiz.",
        "O princípio da homogeneidade etária, visto que círculos só funcionam entre estudantes da mesma sala.",
        "O princípio da voluntariedade e do propósito restaurativo: coagir participação transforma o círculo em novo dispositivo punitivo burocrático."
      ],
      correctIndex: 3,
      explanation: "Howard Zehr e Kay Pranis enfatizam que a voluntariedade genuína é pedra angular da Justiça Restaurativa. Quando a instituição burocratiza o círculo como 'castigo obrigatório' para infrações administrativas banais, esvazia a confiança, produz discursos fingidos e sabota a legitimidade das práticas restaurativas."
    },
    {
      id: "esc-problema-bullying-e25",
      difficulty: "dificil",
      question: "Na análise de programas antibullying no Brasil (Tognetta; Vinha), por que os autores destacam a importância do desenvolvimento da 'autonomia moral' e dos 'valores sociomorais' (respeito, justiça, generosidade) em vez de treinos superficiais de 'etiqueta e controle de raiva'?",
      options: [
        "Porque o bullying frequentemente envolve desconexão moral e busca de prestígio, exigindo construir legitimidade ética interna e empatia ativa na convivência cotidiana.",
        "Porque o desenvolvimento moral independe das relações na escola e ocorre somente na educação religiosa doméstica.",
        "Porque técnicas de respiração são prejudiciais à saúde física de crianças do ensino fundamental.",
        "Porque alunos que praticam bullying possuem sempre deficiência intelectual severa que impede aprender regras."
      ],
      correctIndex: 0,
      explanation: "Luciene Tognetta e Telma Vinha, dialogando com Piaget e Bandura (desengajamento moral), demonstram que autores de bullying muitas vezes conhecem perfeitamente as regras, mas operam desengajamento moral ('ele mereceu', 'foi só brincadeira') para manter status. Promover autonomia moral, assembleias, justiça nas relações e pertencimento ataca a raiz ética do problema."
    },
    {
      id: "esc-problema-bullying-e26",
      difficulty: "dificil",
      question: "Em uma escola pública, após meses de trabalho integrado com formação de professores e funcionários de apoio, revisão democrática das regras no PPP, Equipes de Ajuda estudantis e círculos preventivos, observa-se um fenômeno inicialmente surpreendente: o número de relatos de bullying levados à equipe AUMENTOU nos primeiros dois meses. Como a Psicologia Escolar interpreta tecnicamente esse dado?",
      options: [
        "Como fracasso imediato do programa, provando que falar sobre bullying incentiva os alunos a agredirem mais.",
        "Como possível efeito positivo da ruptura do 'pacto de silêncio': alunos passaram a confiar nos adultos e reconhecer violências antes naturalizadas — exigindo monitoramento longitudinal.",
        "Como prova de que as Equipes de Ajuda estão inventando conflitos para ganhar prestígio junto à direção.",
        "Como justificativa técnica para suspender o programa preventivo e retornar exclusivamente às suspensões disciplinares."
      ],
      correctIndex: 1,
      explanation: "A literatura avaliativa de programas antibullying (Olweus; Vinha; Tognetta) descreve esse padrão clássico: inicialmente, ao romper a naturalização ('é só brincadeira') e construir confiança institucional, aumentam as notificações e pedidos de ajuda (redução da subnotificação). A queda consistente na prevalência real aparece no acompanhamento longitudinal subsequente."
    }
  ]);

  // =========================================================================
  // 8. ORIENTACAO PROFISSIONAL, EVASAO & SAUDE DOCENTE (26 Q: 9F / 9M / 8D)
  // =========================================================================
  add("esc-problema-opc", [
    {
      id: "esc-problema-opc-e01",
      difficulty: "facil",
      question: "Na obra clássica de Rodolfo Bohoslavsky ('Orientação Vocacional: a estratégia clínica'), qual diferença fundamental opõe a 'modalidade atuarial' (estatística) à 'modalidade clínica'?",
      options: [
        "Na atuarial, o psicólogo mede aptidões por testes e prescreve a profissão; na clínica, o jovem é protagonista ativo na elaboração de sua escolha.",
        "Na atuarial, realizam-se oficinas dialógicas de autoconhecimento; na clínica, aplica-se apenas um teste rápido de personalidade.",
        "Na atuarial, prioriza-se a escuta das fantasias e lutos do adolescente; na clínica, determina-se o curso ideal por média de notas.",
        "Ambas consideram que o psicólogo deve decidir qual carreira gera maior prestígio financeiro para o orientando."
      ],
      correctIndex: 0,
      explanation: "Bohoslavsky (1977) contrapôs a modalidade atuarial (tradicional, baseada na combinação mecânica de testes para prever o 'encaixe certo') à modalidade clínica, na qual o orientador não escolhe pelo sujeito, mas cria condições operativas para que o jovem elabore conflitos, fantasias, medos e assuma a autoria de sua decisão."
    },
    {
      id: "esc-problema-opc-e02",
      difficulty: "facil",
      question: "Na Teoria da Construção de Carreira (Life Design) proposta por Mark Savickas, quais são as quatro dimensões (os '4 Cs') que compõem o construto central de 'adaptabilidade de carreira'?",
      options: [
        "Competição, conformismo, capital financeiro e certificação acadêmica.",
        "Preocupação (concern), controle (control), curiosidade (curiosity) e confiança (confidence).",
        "Carisma, cálculo estatístico, coerção externa e condicionamento profissional.",
        "Concentração, criatividade inata, cognição rígida e comodidade ocupacional."
      ],
      correctIndex: 1,
      explanation: "Mark Savickas (2013) estruturou a adaptabilidade de carreira — recursos psicossociais para lidar com transições em um mundo do trabalho instável — em quatro dimensões: Preocupação (planejar o futuro), Controle (responsabilizar-se pelas decisões), Curiosidade (explorar possibilidades) e Confiança (autoeficácia para superar obstáculos)."
    },
    {
      id: "esc-problema-opc-e03",
      difficulty: "facil",
      question: "Na abordagem sócio-histórica brasileira de Orientação Profissional (Silvio Bock), por que a escolha de uma profissão é concebida como uma síntese dialética entre determinantes objetivos e subjetivos?",
      options: [
        "Porque o desejo individual absoluto supera sem esforço qualquer desigualdade econômica, racial ou de gênero.",
        "Porque a origem social determina mecanicamente a ocupação futura, anulando qualquer agência do estudante.",
        "Porque o jovem escolhe de forma ativa a partir de seus interesses e valores, mas sempre situado em condições históricas, materiais e familiares concretas.",
        "Porque apenas estudantes de escolas privadas conseguem exercer escolhas subjetivas sobre seu futuro profissional."
      ],
      correctIndex: 2,
      explanation: "Silvio Bock (2002; 2010) supera tanto o voluntarismo meritocrático ('basta querer que você chega lá') quanto o determinismo econômico fatalista: o sujeito constitui seus projetos de vida e carreira na relação dialética entre suas singularidades afetivas e as condições concretas do mundo do trabalho e da estrutura social."
    },
    {
      id: "esc-problema-opc-e04",
      difficulty: "facil",
      question: "No modelo tipológico clássico de John Holland (RIASEC), frequentemente citado na história da Orientação Profissional, quais seis tipos de interesses e ambientes ocupacionais compõem o hexágono?",
      options: [
        "Racional, Intuitivo, Afetivo, Sensorial, Extrovertido e Crítico.",
        "Rigidificado, Impulsivo, Ansioso, Submisso, Egocêntrico e Controlador.",
        "Regional, Industrial, Agrícola, Sanitário, Educacional e Comercial.",
        "Realista, Investigativo, Artístico, Social, Empreendedor e Convencional."
      ],
      correctIndex: 3,
      explanation: "O modelo RIASEC de John Holland organiza interesses e ambientes de trabalho em seis perfis (Realista, Investigativo, Artístico, Social, Empreendedor e Convencional). Na prática contemporânea crítica (Lassance; Melo-Silva), pode servir como recurso disparador de exploração — jamais como rótulo determinista."
    },
    {
      id: "esc-problema-opc-e05",
      difficulty: "facil",
      question: "Na clássica pesquisa nacional sobre saúde docente no Brasil coordenada por Wanderley Codo ('Educação: Carinho e Trabalho', CNTE/UnB), qual metáfora ficou célebre para sintetizar a Síndrome de Burnout entre professores?",
      options: [
        "Síndrome da desistência: o educador perde o sentido e o investimento afetivo no trabalho, mesmo continuando fisicamente na escola.",
        "Síndrome da euforia pedagógica: o professor amplia o engajamento afetivo à medida que aumentam as jornadas exaustivas.",
        "Síndrome da vocação inata: o docente nasce biologicamente imune ao desgaste quando ama lecionar crianças.",
        "Síndrome da adaptação imediata: o organismo se ajusta sem sofrimento à superlotação e à desvalorização salarial."
      ],
      correctIndex: 0,
      explanation: "Wanderley Codo (1999) conduziu o maior estudo pioneiro sobre saúde mental de trabalhadores da educação no Brasil, descrevendo o burnout docente como 'síndrome da desistência': diante do conflito entre a exigência de vínculo afetivo ('carinho') e condições precarizadas, o docente desiste emocionalmente como defesa contra o esgotamento."
    },
    {
      id: "esc-problema-opc-e06",
      difficulty: "facil",
      question: "No modelo de Síndrome de Burnout de Christina Maslach e Susan Jackson aplicado ao magistério, o que caracteriza especificamente a dimensão de 'despersonalização' (ou cinismo/distanciamento)?",
      options: [
        "Apenas o cansaço físico passageiro sentido após uma semana de provas finais e fechamento de notas.",
        "O desenvolvimento de atitudes frias, irônicas, distanciadas ou endurecidas em relação aos estudantes, famílias e ao trabalho.",
        "A decisão planejada de mudar de área profissional por meio de pós-graduação sem sofrimento ocupacional.",
        "A alegria compartilhada com a equipe pedagógica ao observar avanços na alfabetização da turma."
      ],
      correctIndex: 1,
      explanation: "No modelo tridimensional de Maslach & Jackson (1981), o burnout compreende: exaustão emocional (esgotamento de recursos energéticos), despersonalização/cinismo (endurecimento afetivo e tratamento distanciado dos alunos como mecanismo defensivo) e redução da realização pessoal no trabalho."
    },
    {
      id: "esc-problema-opc-e07",
      difficulty: "facil",
      question: "Na teorização de José Manuel Esteve ('O Mal-Estar Docente', 1999), o que distingue os 'fatores primários' dos 'fatores secundários' na gênese do adoecimento dos professores?",
      options: [
        "Os primários são doenças genéticas familiares; os secundários são exclusivamente conflitos conjugais fora da escola.",
        "Os primários ocorrem somente no ensino superior; os secundários restringem-se à educação infantil municipal.",
        "Os primários incidem diretamente na sala de aula (recursos precários, sobrecarga, violência); os secundários referem-se ao contexto social amplo (desvalorização social e expectativas contraditórias).",
        "Não há distinção analítica entre fatores internos e externos no conceito de mal-estar docente proposto por Esteve."
      ],
      correctIndex: 2,
      explanation: "José Manuel Esteve (1999) diferencia fatores primários (condições diretas da ação docente em sala: escassez de recursos, violência, turmas cheias, sobrecarga) e fatores secundários ou contextuais (queda de prestígio social, mudanças aceleradas, acúmulo de funções sociais transferidas à escola sem suporte correspondente)."
    },
    {
      id: "esc-problema-opc-e08",
      difficulty: "facil",
      question: "Na metodologia da Busca Ativa Escolar (desenvolvida por UNICEF e UNDIME no Brasil), qual postura deve caracterizar a visita domiciliar ou o contato inicial com a família de um estudante fora da escola?",
      options: [
        "Postura policialesca e ameaçadora focada em aplicar multas imediatas aos pais por descumprimento da lei.",
        "Postura burocrática restrita ao envio de carta registrada comunicando o cancelamento automático da matrícula.",
        "Postura individualizante culpabilizando o jovem por 'preguiça' sem investigar barreiras materiais ou escolares.",
        "Postura acolhedora, escuta sem julgamento e levantamento intersetorial das barreiras (renda, transporte, saúde, vínculos) para garantir retorno e permanência."
      ],
      correctIndex: 3,
      explanation: "A Busca Ativa Escolar (UNICEF/UNDIME) é política pública intersetorial de garantia de direitos: identifica crianças e jovens fora da escola ou em risco de abandono, escuta suas realidades sem criminalizar famílias vulneráveis e aciona Educação, Saúde, Assistência Social e Conselho Tutelar para remover as causas concretas da exclusão."
    },
    {
      id: "esc-problema-opc-e09",
      difficulty: "facil",
      question: "Segundo a abordagem desenvolvimentista de carreira de Donald Super ('Arco-Íris da Carreira'), como a escolha profissional é compreendida ao longo da vida?",
      options: [
        "Como um processo contínuo de construção e implementação do autoconceito ao longo de estágios do ciclo vital e múltiplos papéis sociais.",
        "Como uma decisão única, definitiva e irreversível tomada aos dezessete anos que permanece fixa até a aposentadoria.",
        "Como reflexo exclusivo do resultado obtido em um único inventário psicométrico aplicado no 9º ano escolar.",
        "Como uma escolha independente dos papéis de estudante, cidadão, trabalhador, familiar e de lazer."
      ],
      correctIndex: 0,
      explanation: "Donald Super revolucionou a orientação vocacional ao deslocá-la do 'ato pontual de escolha' para o desenvolvimento de carreira ao longo de todo o ciclo vital (crescimento, exploração, estabelecimento, manutenção e desengajamento), integrando a carreira aos diversos papéis de vida que o sujeito desempenha."
    },
    {
      id: "esc-problema-opc-e10",
      difficulty: "medio",
      question: "Na estratégia clínica de Rodolfo Bohoslavsky, qual é a distinção conceitual entre 'identidade ocupacional' e 'identidade vocacional' no processo de orientação com adolescentes?",
      options: [
        "Identidade ocupacional refere-se apenas ao salário desejado; identidade vocacional refere-se à herança genética.",
        "Identidade ocupacional expressa 'o quê, quando e onde fazer' (papéis ocupacionais); identidade vocacional remete ao 'por quê e para quê' (sentido subjetivo e identificações).",
        "Identidade ocupacional existe somente após a formatura universitária; identidade vocacional desaparece aos 18 anos.",
        "Os dois termos significam a mesma coisa, referindo-se apenas ao nome oficial do diploma escolhido pelo aluno."
      ],
      correctIndex: 1,
      explanation: "Bohoslavsky (1977) distingue identidade ocupacional (autopercepção em termos de papéis ocupacionais concretos ao longo do tempo) de identidade vocacional (dimensão mais profunda das identificações, valores e sentidos — 'por quê' e 'para quê' assumir certos papéis), sendo a entrevista operativa o espaço para elaborá-las."
    },
    {
      id: "esc-problema-opc-e11",
      difficulty: "medio",
      question: "No campo da Orientação Profissional e de Carreira (OPC) brasileira contemporânea (Lucy Leal Melo-Silva; Maria Célia Lassance; Marcelo Afonso Ribeiro), qual princípio ético regula o uso de testes psicológicos de interesses ou aptidões na escola?",
      options: [
        "Os testes são sempre proibidos na OPC, mesmo quando aprovados pelo SATEPSI e integrados a processo reflexivo.",
        "O resultado numérico do teste deve encerrar a orientação definindo exatamente qual profissão o estudante precisa cursar.",
        "Testes (sempre favoráveis no SATEPSI) são recursos auxiliares e disparadores de reflexão dentro de um processo amplo — nunca sentenças deterministas.",
        "Qualquer professor ou coordenador pedagógico pode aplicar e corrigir testes psicológicos privativos vocacionais em sala."
      ],
      correctIndex: 2,
      explanation: "Na OPC ética e contemporânea (Lassance; Melo-Silva; Res. CFP nº 31/2022), testes psicológicos são privativos do psicólogo, exigem parecer favorável no SATEPSI e jamais operam como 'oráculo' prescritivo: quando utilizados, funcionam como mediadores reflexivos integrados à história, desejos e informações sobre o mundo do trabalho."
    },
    {
      id: "esc-problema-opc-e12",
      difficulty: "medio",
      question: "Na Psicodinâmica do Trabalho de Christophe Dejours aplicada à saúde docente, qual diferença analítica entre 'trabalho prescrito' e 'trabalho real' explica boa parte do desgaste cotidiano dos professores?",
      options: [
        "O trabalho prescrito refere-se somente às férias escolares; o trabalho real refere-se apenas ao salário mensal.",
        "Não existe distância entre ambos nas escolas públicas, pois o currículo oficial prevê perfeitamente cada imprevisto da sala.",
        "O trabalho prescrito é criado pelos estudantes; o trabalho real é imposto arbitrariamente pelos sindicatos docentes.",
        "O prescrito são normas, metas e programas oficiais; o real envolve imprevistos, precariedades e relações vivas — e negar essa distância gera sofrimento patogênico."
      ],
      correctIndex: 3,
      explanation: "Dejours mostra que sempre há um hiato entre o trabalho prescrito (metas, apostilas, protocolos) e o trabalho real (turmas heterogêneas, imprevistos afetivos, falta de recursos). Quando o professor tem autonomia e reconhecimento para inventar soluções, há sofrimento criativo; quando é rigidamente controlado e invisibilizado, instala-se o sofrimento patogênico."
    },
    {
      id: "esc-problema-opc-e13",
      difficulty: "medio",
      question: "Segundo a Teoria da Construção de Carreira (Mark Savickas) e a perspectiva da Justiça Social em Carreira (Marcelo Afonso Ribeiro; Blustein), por que falar em 'escolha livre de carreira' para jovens trabalhadores vulneráveis exige leitura crítica?",
      options: [
        "Porque desigualdades estruturais (precariedade laboral, racismo, falta de acesso) restringem a 'volição de trabalho', exigindo articular orientação a políticas públicas e trabalho decente.",
        "Porque jovens de baixa renda não possuem sonhos, valores ou capacidade narrativa para construir projetos futuros.",
        "Porque a Orientação Profissional deve se restringir a estudantes de escolas particulares que prestam vestibular de elite.",
        "Porque o mundo do trabalho contemporâneo oferece plena estabilidade empregatícia vitalícia a todos os formandos."
      ],
      correctIndex: 0,
      explanation: "David Blustein (Teoria da Psicologia do Trabalhar) e Marcelo Afonso Ribeiro no Brasil destacam que a 'volição' (liberdade real de escolha) é distribuída de modo desigual. A OPC comprometida socialmente reconhece restrições concretas, combate a culpa individualizada, amplia horizontes de informação (ensino técnico, bolsas, cotas, trabalho decente) e fortalece o protagonismo coletivo."
    },
    {
      id: "esc-problema-opc-e14",
      difficulty: "medio",
      question: "As pesquisas brasileiras sobre evasão e abandono no Ensino Médio (como estudos do IPEA, Instituto Unibanco e INEP) mostram um recorte relevante de gênero, raça e trabalho. Qual padrão é recorrentemente identificado?",
      options: [
        "A evasão distribui-se de maneira perfeitamente homogênea entre classes sociais, raças e regiões do país.",
        "Jovens negros e de baixa renda evadem mais: meninos frequentemente por pressão de trabalho/renda e desengajamento; meninas também por trabalho doméstico, gravidez e cuidados familiares.",
        "O único motivo estatisticamente relevante para a evasão no Brasil é a ausência de uniforme padronizado.",
        "Estudantes que nunca foram reprovados abandonam o Ensino Médio na mesma proporção dos que têm distorção idade-série."
      ],
      correctIndex: 1,
      explanation: "Dados do IBGE/PNAD e INEP evidenciam a interseccionalidade da evasão escolar brasileira: concentra-se em jovens pobres, negros e com distorção idade-série, combinando necessidade de trabalho remunerado (mais citada por rapazes), trabalho de cuidado não remunerado/maternidade (mais citada por moças) e falta de sentido pedagógico da escola."
    },
    {
      id: "esc-problema-opc-e15",
      difficulty: "medio",
      question: "Na Psicodinâmica do Trabalho (Christophe Dejours), como o conceito de 'estratégias defensivas' ajuda o psicólogo escolar a compreender professores que demonstram aparente frieza, ceticismo ou recusa em participar de novos projetos pedagógicos?",
      options: [
        "Revela invariavelmente má índole moral e descompromisso deliberado com a aprendizagem das crianças.",
        "Indica que tais docentes não sofrem qualquer desgaste emocional no trabalho escolar cotidiano.",
        "Permite ler certos distanciamentos como defesas construídas para suportar impotência, sobrecarga e falta de reconhecimento — exigindo criar espaços seguros de palavra e transformação.",
        "Comprova que a única solução gerencial eficaz é substituir rapidamente a equipe por profissionais recém-formados."
      ],
      correctIndex: 2,
      explanation: "Dejours analisa que, diante de organização do trabalho rígida e esgotante sem reconhecimento, trabalhadores constroem estratégias defensivas individuais ou coletivas (cinismo, anestesia afetiva, descrença) para não enlouquecerem. O psicólogo escolar evita moralizar essas defesas e trabalha coletivamente a reabertura da palavra e a melhoria das condições laborais."
    },
    {
      id: "esc-problema-opc-e16",
      difficulty: "medio",
      question: "No enfrentamento da evasão escolar no Ensino Médio brasileiro, qual análise a Psicologia Escolar faz de políticas financeiras de incentivo à permanência (como o programa federal Pé-de-Meia)?",
      options: [
        "Considera que transferências financeiras são totalmente inúteis, pois a evasão depende apenas da motivação intrínseca.",
        "Considera que o auxílio financeiro resolve isoladamente 100% da evasão, dispensando melhoria pedagógica e acolhimento.",
        "Defende restringir auxílios de permanência apenas aos alunos com notas acima de oito para estimular mérito.",
        "Reconhece sua relevância concreta para aliviar a urgência econômica de jovens pobres, mas aponta que permanência efetiva exige combiná-lo a acolhimento, sentido curricular e rede protetiva."
      ],
      correctIndex: 3,
      explanation: "Políticas de transferência de renda e poupança estudantil (como o Pé-de-Meia, Lei nº 14.818/2024) atacam uma barreira material decisiva da evasão (a urgência de renda juvenil). Contudo, pesquisas educacionais mostram que garantir permanência com aprendizagem demanda somar suporte financeiro a recomposição pedagógica, pertencimento, clima escolar seguro e Busca Ativa."
    },
    {
      id: "esc-problema-opc-e17",
      difficulty: "medio",
      question: "Em oficinas grupais de Orientação Profissional em escolas públicas de Ensino Médio, qual contribuição específica o dispositivo grupal oferece em comparação ao atendimento puramente individual?",
      options: [
        "Desindividualiza angústias ('não sou o único com medo'), amplia repertórios sobre o mundo do trabalho e fortalece identificação solidária entre pares.",
        "Serve apenas para reduzir custos financeiros da escola, tendo qualidade técnica inferior ao teste individual.",
        "Elimina a singularidade de cada adolescente, induzindo toda a turma a escolher exatamente a mesma carreira.",
        "Dispensa qualquer mediação qualificada do psicólogo, bastando distribuir folhetos publicitários de faculdades privadas."
      ],
      correctIndex: 0,
      explanation: "Na tradição de Bohoslavsky, Bock e Melo-Silva, a OPC em grupo na escola democratiza o acesso ao serviço e produz efeitos terapêutico-educativos próprios: o grupo funciona como espelho e continente para dúvidas, desnaturaliza pressões familiares/sociais, favorece troca de informações reais sobre profissões e amplia a autonomia coletiva."
    },
    {
      id: "esc-problema-opc-e18",
      difficulty: "medio",
      question: "Na análise de saúde docente na escola, por que a CID-11 — ao classificar a Síndrome de Burnout (código QD85) no capítulo de 'Fatores que influenciam o estado de saúde' como fenômeno ocupacional — representa um marco conceitual relevante para a Psicologia Escolar?",
      options: [
        "Porque nega que o burnout produza sofrimento psíquico real ou demande afastamento médico quando grave.",
        "Porque desloca o foco da 'fragilidade psiquiátrica individual' para o estresse crônico oriundo da organização e das condições do trabalho docente.",
        "Porque obriga professores em esgotamento a pagarem integralmente seu tratamento sem cobertura previdenciária.",
        "Porque classifica o burnout como transtorno exclusivamente infantil ligado à ansiedade de avaliações escolares."
      ],
      correctIndex: 1,
      explanation: "Na CID-11 (OMS), o Burnout (QD85) é definido especificamente como fenômeno ocupacional resultante de estresse crônico no local de trabalho que não foi gerenciado com sucesso (e no Brasil integra a Lista de Doenças Relacionadas ao Trabalho do Ministério da Saúde — Portaria GM/MS 1.999/2023). Isso fundamenta intervenções sobre a organização do trabalho escolar, não só sobre o indivíduo."
    },
    {
      id: "esc-problema-opc-e19",
      difficulty: "dificil",
      question: "Uma escola pública de Ensino Médio aplica um 'teste vocacional gratuito da internet' em todos os alunos do 3º ano e entrega um gráfico dizendo a cada jovem sua 'carreira definitiva'. Uma aluna interessada em Engenharia recebe resultado 'Pedagogia/Cuidado' e pensa em desistir do sonho. Qual crítica ético-técnica (CFP; Bohoslavsky; Bock) a psicóloga escolar precisa mobilizar?",
      options: [
        "Confirmar o resultado do site explicando que algoritmos estatísticos captam aptidões inconscientes melhor que a própria jovem.",
        "Substituir o site apenas por outro questionário fechado mais longo para indicar uma profissão exata sem diálogo.",
        "Problematizar a ausência de validade científica (SATEPSI), os vieses de gênero embutidos e o determinismo atuarial — propondo oficinas reflexivas de exploração, informação ocupacional e autoria.",
        "Proibir qualquer conversa sobre carreiras e projetos de vida na escola para evitar influenciar as escolhas dos jovens."
      ],
      correctIndex: 2,
      explanation: "Questionários comerciais ou de internet sem evidências de validade reproduzem estereótipos de gênero/classe e a lógica atuarial determinista criticada por Bohoslavsky e Bock. A Psicologia Escolar substitui o veredito de 'testes mágicos' por processos participativos de autoconhecimento, crítica aos estereótipos de gênero nas profissões e pesquisa ativa sobre cursos e trabalho."
    },
    {
      id: "esc-problema-opc-e20",
      difficulty: "dificil",
      question: "Em uma escola de periferia, uma adolescente de 16 anos deixa de frequentar o 2º ano após o nascimento do bebê por não conseguir vaga em creche próxima e sofrer olhares reprovadores de adultos na escola. Qual plano de ação articula Busca Ativa Escolar, ECA e garantia de direitos sem moralismo?",
      options: [
        "Registrar a aluna como 'evadida voluntária' no sistema, pois a maternidade precoce encerra a obrigação de busca ativa.",
        "Acionar o Conselho Tutelar para punir a adolescente e sua mãe por negligência escolar sem oferecer suporte concreto.",
        "Sugerir que ela aguarde a criança completar seis anos em casa para só então retomar os estudos na modalidade EJA.",
        "Articular rede intersetorial (prioridade de vaga em creche/Assistência Social/UBS), flexibilização pedagógica prevista em lei (Lei 6.202/75 — exercícios domiciliares no pós-parto) e acolhimento livre de estigma."
      ],
      correctIndex: 3,
      explanation: "A gravidez/maternidade adolescente não suspende o direito à educação (ECA art. 53; Lei nº 6.202/1975 sobre regime de exercícios domiciliares para gestantes). A Busca Ativa qualificada enfrenta o moralismo institucional, acolhe a jovem mãe na escola e articula políticas públicas de creche, saúde e assistência social para viabilizar sua permanência."
    },
    {
      id: "esc-problema-opc-e21",
      difficulty: "dificil",
      question: "Em uma escola estadual com alto índice de afastamentos docentes por transtornos de ansiedade e depressão, a direção pede à psicóloga escolar que 'faça sessões semanais de mindfulness obrigatório e avalie quais professores são emocionalmente frágeis'. Qual resposta sustenta rigor ético e saúde do trabalhador?",
      options: [
        "Recusar triagem punitiva de 'fragilidade' e propor diagnóstico participativo das condições de trabalho, rodas coletivas de escuta (Psicodinâmica) e diálogo com gestão/rede de saúde do trabalhador.",
        "Aceitar o pedido de mapear professores frágeis para ajudar a direção a remanejar os docentes mais sensíveis para outras escolas.",
        "Instituir sessões obrigatórias de psicoterapia individual dentro da escola para todos os professores com atestado médico recente.",
        "Informar à direção que saúde docente não possui relação alguma com a aprendizagem dos alunos nem com a Psicologia Escolar."
      ],
      correctIndex: 0,
      explanation: "Identificar 'professores frágeis' para gestão viola frontalmente o Código de Ética (uso da psicologia como controle/discriminação) e individualiza o adoecimento ocupacional (Codo; Dejours; Esteve). A intervenção ética protege o sigilo, atua sobre fatores organizacionais adoecedores, fortalece coletivos docentes e articula o cuidado clínico individual na rede externa (SUS/CEREST/convênios)."
    },
    {
      id: "esc-problema-opc-e22",
      difficulty: "dificil",
      question: "Na teoria da Construção de Carreira de Mark Savickas aplicada a jovens do Ensino Médio em contexto de plataformização e trabalho precário (entregas por aplicativo, contratos intermitentes), como a Entrevista de Construção de Carreira (Career Construction Interview) auxilia sem cair na ilusão neoliberal do 'empreendedorismo de si'?",
      options: [
        "Convence os jovens de que qualquer trabalho precário sem direitos é uma grande oportunidade empreendedora de sucesso.",
        "Explora histórias de vida, modelos de admiração e temas identitários para construir narrativas de sentido e adaptabilidade, articuladas à análise crítica realista do mercado e de direitos trabalhistas.",
        "Substitui toda informação concreta sobre cursos técnicos, universidades públicas e políticas de cotas por relatos puramente ficcionais.",
        "Recomenda abandonar qualquer planejamento de estudos porque o mercado contemporâneo tornou a qualificação irrelevante."
      ],
      correctIndex: 1,
      explanation: "A abordagem narrativa de Savickas (Life Design), quando apropriada criticamente na Psicologia Escolar brasileira (Ribeiro; Bock), ajuda o estudante a construir coerência identitária e recursos de adaptabilidade sem ocultar contradições reais do mundo do trabalho — integrando autoconhecimento, informação qualificada sobre direitos/formação e agência coletiva."
    },
    {
      id: "esc-problema-opc-e23",
      difficulty: "dificil",
      question: "Numa escola de Ensino Fundamental II, os dados mostram que 70% dos alunos que abandonam no 8º ano acumularam duas ou mais reprovações anteriores e frequentam turmas marcadas por apelidos de 'turma dos atrasados'. Qual análise articula prevenção à evasão, distorção idade-série e cultura escolar?",
      options: [
        "A reprovação reiterada comprova que esses adolescentes deveriam ser transferidos compulsoriamente para o turno noturno aos 13 anos.",
        "A segregação em 'turmas de atrasados' é pedagogicamente recomendada porque homogeneíza o ritmo lento dos estudantes.",
        "A combinação de cultura da reprovação, estigma etário e baixa expectativa docente produz expulsão simbólica antes da saída física — exigindo recomposição pedagógica, desestigmatização e pertencimento.",
        "A evasão nesse caso tem causa exclusivamente externa à escola, não cabendo revisão das práticas avaliativas internas."
      ],
      correctIndex: 2,
      explanation: "Pesquisas educacionais (Patto; Soares; IPEA) demonstram que a evasão raramente é um evento súbito: é o desfecho de um processo prolongado de desengajamento e 'expulsão branca' alimentado por reprovações sucessivas, distorção idade-série e estigmatização em turmas segregadas. Enfrentá-la exige recomposição das aprendizagens, avaliação formativa e pertencimento."
    },
    {
      id: "esc-problema-opc-e24",
      difficulty: "dificil",
      question: "Um estudante transmasculino de 17 anos procura a psicóloga escolar angustiado com o 3º ano e cogitando abandonar a escola: relata medo de enfrentar discriminação tanto no vestibular quanto em entrevistas de emprego futuras. Integrando OPC, justiça social e prevenção à evasão, qual condução é mais consistente?",
      options: [
        "Sugerir que oculte sua identidade de gênero em todos os espaços educacionais e profissionais para evitar conflitos.",
        "Concluir que a escolha profissional deve esperar até que ele termine a transição fora da escola, apoiando o trancamento.",
        "Tratar a angústia apenas como baixa autoeficácia individual, aplicando um inventário genérico de interesses ocupacionais.",
        "Acolher sua vivência, assegurar respeito ao nome social e clima seguro na escola (Res. CNE/CP 1/2018), informar sobre direitos/políticas afirmativas e construir projetos de carreira com rede de apoio."
      ],
      correctIndex: 3,
      explanation: "A evasão de jovens LGBTQIA+ está fortemente ligada à hostilidade institucional e à antecipação de barreiras no mundo do trabalho. Uma OPC comprometida com direitos humanos (Ribeiro; CFP) articula garantia imediata de permanência segura na escola, escuta afirmativa, informação sobre direitos (nome social no ENEM/universidades) e construção de redes de suporte."
    },
    {
      id: "esc-problema-opc-e25",
      difficulty: "dificil",
      question: "Em uma rede municipal, uma psicóloga escolar facilita um dispositivo coletivo quinzenal de 'espaço de palavra e análise da prática' com professores durante o horário de planejamento remunerado (HTPC/hora-atividade), inspirado na Psicodinâmica do Trabalho (Dejours). Por que realizá-lo dentro da jornada remunerada e com caráter coletivo faz diferença decisiva para a saúde docente?",
      options: [
        "Porque reconhece o cuidado como dimensão institucional do trabalho (não ônus extra pós-expediente), combate o isolamento e transforma queixas individuais em inteligência coletiva e pleitos concretos.",
        "Porque substitui integralmente a necessidade de reajuste salarial, redução de turmas e infraestrutura adequada na rede.",
        "Porque permite à psicóloga escolar conduzir psicoterapia de grupo clínica obrigatória com diagnóstico de cada docente.",
        "Porque reduz o tempo disponível para planejamento pedagógico, impedindo que professores discutam condições de trabalho."
      ],
      correctIndex: 0,
      explanation: "Na Psicodinâmica do Trabalho (Dejours) e na Psicologia Escolar crítica, oferecer 'autocuidado' fora do expediente sobrecarrega ainda mais o professor e privatiza o desgaste. Garantir espaços coletivos protegidos na jornada remunerada (hora-atividade) fortalece o coletivo de trabalho, promove reconhecimento pelos pares e gera propostas concretas de melhoria institucional."
    },
    {
      id: "esc-problema-opc-e26",
      difficulty: "dificil",
      question: "Ao articular os três eixos — Orientação Profissional crítica (Bohoslavsky; Bock; Savickas), prevenção à evasão escolar e cuidado à saúde docente (Esteve; Codo; Dejours) — dentro do Projeto Político-Pedagógico da escola pública, qual compreensão estrutural os integra?",
      options: [
        "São demandas clínicas totalmente desconectadas que devem ser terceirizadas a três consultorias privadas distintas.",
        "Todos expressam a qualidade do sentido do trabalho educativo na escola: docentes adoecidos e precarizados têm mais dificuldade em sustentar vínculos, e jovens sem horizonte e pertencimento tendem ao abandono.",
        "Apenas o desempenho em exames de larga escala consegue unificar orientação vocacional, permanência e bem-estar docente.",
        "A saúde mental docente melhora automaticamente quando os alunos em risco de evasão deixam voluntariamente a sala de aula."
      ],
      correctIndex: 1,
      explanation: "Na leitura institucional da Psicologia Escolar crítica (CREPOP/CFP; Codo; Patto; Bock), saúde docente, permanência estudantil e construção de projetos de futuro são faces interdependentes do sentido vivo da escola pública. Cuidar das condições do trabalho docente fortalece vínculos pedagógicos que sustentam o pertencimento, a permanência e os sonhos dos estudantes."
    }
  ]);
})();
