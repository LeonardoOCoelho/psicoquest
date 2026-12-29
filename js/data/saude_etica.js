(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};

  // =========================================================================
  // 1. HISTORIA & EPISTEMOLOGIA DA PSICOLOGIA (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["sae-teoria-historia"] = [
    {
      id: "sae-teoria-historia-01",
      difficulty: "facil",
      question: "Qual acontecimento histórico é amplamente reconhecido como marco simbólico da fundação da Psicologia como ciência moderna autônoma?",
      options: [
        "A publicação da obra 'A Interpretação dos Sonhos', escrita por Sigmund Freud em Viena no ano de 1900.",
        "A fundação do laboratório de Psicologia Experimental por Wilhelm Wundt em Leipzig no ano de 1879.",
        "A divulgação do Manifesto Behaviorista publicado por John B. Watson nos Estados Unidos em 1913.",
        "A elaboração da escala métrica de inteligência infantil por Alfred Binet em Paris no ano de 1905."
      ],
      correctIndex: 1,
      explanation: "Embora reflexões sobre a psique existam desde a Antiguidade, o laboratório fundado por Wilhelm Wundt em Leipzig (1879) institucionalizou a Psicologia como ciência autônoma com método experimental próprio. Freud (1900), Binet (1905) e Watson (1913) representam marcos posteriores de áreas específicas."
    },
    {
      id: "sae-teoria-historia-02",
      difficulty: "facil",
      question: "Nas raízes filosóficas da Psicologia moderna, como o dualismo proposto por René Descartes estruturou a concepção de ser humano?",
      options: [
        "Mente pensante imaterial (res cogitans) distinta do corpo físico mecânico (res extensa).",
        "Inconsciente coletivo arquetípico herdado frente à consciência individual moldada na cultura.",
        "Temperamentos humorais biológicos articulados às virtudes éticas aprendidas na polis grega.",
        "Estímulos ambientais públicos associados a respostas observáveis mantidas por contingências."
      ],
      correctIndex: 0,
      explanation: "O dualismo interacionista de Descartes distinguiu a substância pensante (res cogitans) da matéria corporal extensa (res extensa), formulando o problema mente-corpo moderno. Temperamentos humorais remetem à medicina hipocrática antiga, enquanto arquétipos pertencem a Jung."
    },
    {
      id: "sae-teoria-historia-03",
      difficulty: "facil",
      question: "Na controvérsia epistemológica entre Empirismo e Racionalismo que antecedeu a Psicologia científica, qual tese caracteriza John Locke?",
      options: [
        "O ser humano nasce com ideias morais e lógicas inatas independentes de qualquer vivência sensorial.",
        "O saber científico deriva exclusivamente da dedução matemática pura, prescindindo dos sentidos.",
        "A mente nasce como folha em branco (tabula rasa), formando ideias pela sensação e pela reflexão.",
        "A consciência organiza-se por categorias universais a priori imutáveis desde o período pré-natal."
      ],
      correctIndex: 2,
      explanation: "Em oposição às ideias inatas do racionalismo cartesiano (e distinto das categorias a priori de Kant), o empirismo de John Locke sustentou que o conhecimento nasce da experiência — primeiro pela sensação externa e depois pela reflexão interna sobre essas impressões."
    },
    {
      id: "sae-teoria-historia-04",
      difficulty: "facil",
      question: "O Estruturalismo, sistematizado nos Estados Unidos por Edward B. Titchener, propunha decompor a experiência consciente utilizando qual método?",
      options: [
        "A associação livre de pensamentos conduzida sem censura no enquadre clínico do divã.",
        "A observação naturalística comparativa de espécies animais em contextos ecológicos reais.",
        "A análise fatorial psicométrica aplicada a inventários de traços em grandes populações.",
        "A introspecção experimental sistemática realizada por observadores rigorosamente treinados."
      ],
      correctIndex: 3,
      explanation: "Discípulo de Wundt, Edward Titchener batizou seu sistema de Estruturalismo, visando mapear os elementos básicos da consciência (sensações, imagens e sentimentos) via introspecção analítica treinada — método criticado depois por baixa replicabilidade pelo Funcionalismo e pelo Behaviorismo."
    },
    {
      id: "sae-teoria-historia-05",
      difficulty: "facil",
      question: "Em contraposição ao Estruturalismo, como o Funcionalismo de William James compreendia a consciência humana?",
      options: [
        "Como mosaico estático de átomos sensoriais que devem ser isolados separadamente em laboratório.",
        "Como fluxo contínuo, dinâmico e adaptativo que auxilia o organismo a responder ao ambiente.",
        "Como epifenômeno subjetivo sem valor explicativo que deve ser excluído da pesquisa científica.",
        "Como estrutura simbólica inconsciente regida por conflitos pulsionais originados na infância."
      ],
      correctIndex: 1,
      explanation: "Influenciado pelo evolucionismo de Darwin, William James descreveu em 'Princípios de Psicologia' (1890) o 'fluxo da consciência', perguntando para que servem os processos mentais na adaptação. Tratar a consciência como mosaico estático era justamente a proposta estruturalista."
    },
    {
      id: "sae-teoria-historia-06",
      difficulty: "facil",
      question: "A Psicologia da Gestalt alemã (Wertheimer, Köhler e Koffka) contestou o elementarismo associacionista com qual tese fundacional?",
      options: [
        "O todo organizado é diferente da simples soma mecânica de suas partes isoladas.",
        "A percepção visual reproduz passivamente pontos luminosos projetados sobre a retina.",
        "O comportamento complexo explica-se por cadeias lineares de reflexos condicionados.",
        "A aprendizagem ocorre exclusivamente por repetição mecânica sob controle de reforço."
      ],
      correctIndex: 0,
      explanation: "Os gestaltistas demonstraram que a mente organiza ativamente o campo perceptivo em totalidades estruturadas (leis de pregnância, proximidade e fechamento), nas quais o contexto altera o sentido das partes — rompendo com o associacionismo e o estruturalismo elementarista."
    },
    {
      id: "sae-teoria-historia-07",
      difficulty: "facil",
      question: "Qual lei federal regulamentou a profissão de psicólogo no Brasil e deu origem ao Dia do Psicólogo em 27 de agosto?",
      options: [
        "A Lei Federal nº 8.080/1990, que dispõe sobre a organização do Sistema Único de Saúde.",
        "A Lei Federal nº 10.216/2001, que estabelece a proteção de pessoas com transtornos mentais.",
        "A Lei Federal nº 4.119/1962, que regulamentou os cursos de formação e a profissão no país.",
        "A Lei Federal nº 5.766/1971, que instituiu o Conselho Federal e os Conselhos Regionais."
      ],
      correctIndex: 2,
      explanation: "Sancionada em 27 de agosto de 1962, a Lei nº 4.119 regulamentou a formação e o exercício profissional da Psicologia no Brasil. É comum confundi-la com a Lei nº 5.766/1971, que veio nove anos depois especificamente para criar o Sistema Conselhos (CFP e CRPs)."
    },
    {
      id: "sae-teoria-historia-08",
      difficulty: "facil",
      question: "Qual foi o marco institucional criado pela Lei Federal nº 5.766/1971 na história da Psicologia brasileira?",
      options: [
        "A fundação do Sistema Único de Saúde e da Rede de Atenção Psicossocial territorial.",
        "A aprovação das Diretrizes Curriculares Nacionais para os cursos de graduação atuais.",
        "A inserção obrigatória de psicólogos e assistentes sociais na rede pública de educação.",
        "A criação do Conselho Federal de Psicologia (CFP) e dos Conselhos Regionais (CRPs)."
      ],
      correctIndex: 3,
      explanation: "A Lei nº 5.766/1971 instituiu o Conselho Federal e os Conselhos Regionais de Psicologia com função legal de orientar, disciplinar e fiscalizar o exercício profissional. A educação básica foi contemplada décadas depois pela Lei nº 13.935/2019."
    },
    {
      id: "sae-teoria-historia-09",
      difficulty: "medio",
      question: "Antes do laboratório de Wundt (1879), quais contribuições de Hermann von Helmholtz e Gustav Fechner prepararam a Psicologia experimental?",
      options: [
        "Helmholtz mediu a velocidade do impulso nervoso e Fechner fundou a Psicofísica quantitativa.",
        "Helmholtz formulou a teoria dos reflexos condicionados e Fechner criou a primeira escala de QI.",
        "Helmholtz mapeou a afasia motora frontal e Fechner propôs a hierarquia de necessidades humanas.",
        "Helmholtz desenvolveu a frenologia craniana e Fechner descartou mensurar sensações subjetivas."
      ],
      correctIndex: 0,
      explanation: "Helmholtz demonstrou que a condução nervosa tem tempo mensurável (rompendo a tese de transmissão instantânea), e Fechner, em 'Elementos de Psicofísica' (1860), equacionou a relação entre intensidade física do estímulo e sensação subjetiva — bases diretas do laboratório de Leipzig."
    },
    {
      id: "sae-teoria-historia-10",
      difficulty: "medio",
      question: "O estudo de Max Wertheimer (1912) sobre o 'fenômeno phi' inaugura a Psicologia da Gestalt. O que esse fenômeno experimental evidencia?",
      options: [
        "A perda rápida de sílabas sem sentido nas primeiras horas posteriores à memorização serial.",
        "A percepção de movimento aparente contínuo quando luzes fixas piscam em intervalos precisos.",
        "A generalização de respostas condicionadas de medo a estímulos visualmente semelhantes.",
        "A limitação da atenção seletiva humana quando duas mensagens auditivas chegam ao mesmo tempo."
      ],
      correctIndex: 1,
      explanation: "No fenômeno phi não há deslocamento físico real das luzes, mas o sistema perceptivo constrói movimento puro — provando que a percepção organiza totalidades dinâmicas. Perda de sílabas sem sentido refere-se a Ebbinghaus, e escuta dicótica a Broadbent."
    },
    {
      id: "sae-teoria-historia-11",
      difficulty: "medio",
      question: "Na história do século XX, qual movimento surgiu nos anos 1950–1960 apresentando-se como 'terceira força' frente à Psicanálise e ao Behaviorismo?",
      options: [
        "O Estruturalismo analítico centrado na introspecção laboratorial de sensações elementares.",
        "O Funcionalismo pragmatista voltado à mensuração de diferenças individuais nas escolas.",
        "A Psicologia Humanista, associada a Carl Rogers e Abraham Maslow, focada na experiência vivida.",
        "A Psicologia Cognitiva computacional inaugurada por George Miller e Ulric Neisser nos EUA."
      ],
      correctIndex: 2,
      explanation: "A Psicologia Humanista (Maslow, Rogers, Rollo May) autodenominou-se 'terceira força' por criticar tanto o determinismo pulsional da Psicanálise clássica quanto o ambientalismo mecanicista do Behaviorismo inicial, enfatizando escolha, autenticidade e tendência ao crescimento."
    },
    {
      id: "sae-teoria-historia-12",
      difficulty: "medio",
      question: "Qual publicação de 1959 abalou a hegemonia behaviorista nos Estados Unidos e impulsionou a consolidação da Revolução Cognitiva?",
      options: [
        "O artigo clássico de George Miller sobre o limite de sete itens na memória de curto prazo.",
        "O livro 'Princípios de Psicologia' de William James sobre o fluxo dinâmico da consciência.",
        "A obra 'Ciência e Comportamento Humano' de B. F. Skinner sobre contingências operantes.",
        "A resenha crítica de Noam Chomsky ao livro 'Verbal Behavior' (Comportamento Verbal), de Skinner."
      ],
      correctIndex: 3,
      explanation: "Em 1959, Noam Chomsky publicou uma crítica influente a 'Verbal Behavior' (1957), sustentando que a produtividade sintática da linguagem não se explica apenas por associações e reforço — catalisando a Revolução Cognitiva (embora analistas do comportamento apontem leituras imprecisas na resenha)."
    },
    {
      id: "sae-teoria-historia-13",
      difficulty: "medio",
      question: "A Revolução Cognitiva (anos 1950–1960), com George Miller e Ulric Neisser, transformou a psicologia experimental ao adotar qual metáfora central?",
      options: [
        "A metáfora hidráulica de energia psíquica circulando e buscando descarga em sistemas fechados.",
        "A metáfora computacional da mente como sistema ativo que codifica, armazena e recupera dados.",
        "A metáfora do arco reflexo simples ligando estímulos externos diretamente a respostas motoras.",
        "A metáfora da mente como espelho passivo que apenas fotografa impressões do ambiente físico."
      ],
      correctIndex: 1,
      explanation: "Inspirados pela teoria da informação e pela computação nascente, Miller (1956) e Neisser ('Cognitive Psychology', 1967) estudaram atenção, memória e resolução de problemas como processamento de informação — superando o interdito behaviorista metodológico aos processos internos."
    },
    {
      id: "sae-teoria-historia-14",
      difficulty: "medio",
      question: "Antes da Lei nº 4.119/1962, em quais dois grandes campos institucionais emergiram as primeiras teses e práticas sistemáticas de Psicologia no Brasil?",
      options: [
        "Na Medicina (psiquiatria e higiene mental) e na Educação (Escolas Normais e psicologia pedagógica).",
        "Na Engenharia de produção industrial e no Direito penal voltado à criminologia restaurativa.",
        "Na Psicologia do Esporte de alto rendimento e nos serviços comunitários de saúde pública do SUS.",
        "Na Neuroimagem funcional clínica e na Psicometria informatizada aplicada a bancos públicos."
      ],
      correctIndex: 0,
      explanation: "No século XIX e início do século XX, os saberes psicológicos brasileiros consolidaram-se inicialmente nas teses das Faculdades de Medicina (Bahia e Rio de Janeiro) e nos laboratórios das Escolas Normais voltados à educação e testagem — antes mesmo dos primeiros cursos de graduação."
    },
    {
      id: "sae-teoria-historia-15",
      difficulty: "medio",
      question: "Qual mudança histórica caracterizou a 'virada do compromisso social' da Psicologia brasileira a partir da década de 1980?",
      options: [
        "A proibição da psicoterapia em consultórios privados para concentrar psicólogos nas universidades.",
        "A substituição dos currículos científicos por práticas integrativas voltadas ao bem-estar pessoal.",
        "A crítica ao modelo clínico elitista e a expansão para o SUS, SUAS, escolas e direitos humanos.",
        "A priorização da seleção psicométrica industrial como eixo exclusivo da formação em graduação."
      ],
      correctIndex: 2,
      explanation: "Durante a redemocratização nos anos 1980, a Psicologia brasileira questionou sua tradição elitista e classificatória (Patto, Silvia Lane, Ana Bock), inserindo-se de modo marcante no SUS, na Reforma Psiquiátrica, na assistência social (SUAS) e na defesa dos direitos humanos."
    },
    {
      id: "sae-teoria-historia-16",
      difficulty: "medio",
      question: "Ao contrário do rótulo posterior de 'estruturalista' popularizado por Titchener, como Wilhelm Wundt denominou seu sistema ao enfatizar a apercepção ativa?",
      options: [
        "Behaviorismo metodológico experimental.",
        "Associacionismo sensorial mecanicista.",
        "Funcionalismo adaptativo evolucionista.",
        "Voluntarismo (focado na síntese criativa)."
      ],
      correctIndex: 3,
      explanation: "Wundt nomeou sua psicologia de Voluntarismo (e não Estruturalismo, termo de Titchener), destacando que a atenção e a vontade organizam ativamente elementos conscientes por meio da apercepção em uma síntese criativa, e não por associação passiva."
    },
    {
      id: "sae-teoria-historia-17",
      difficulty: "dificil",
      question: "Por que Wilhelm Wundt dedicou os últimos vinte anos de sua carreira à obra 'Völkerpsychologie' (Psicologia dos Povos) paralelamente ao laboratório?",
      options: [
        "Porque funções superiores como linguagem, mitos e cultura exigem método histórico-comparativo.",
        "Porque concluiu que o método experimental de laboratório era inválido até para processos sensoriais.",
        "Porque buscava provar que fatores histórico-culturais não alteram as leis universais da percepção.",
        "Porque propôs substituir a psicologia científica pela antropologia filosófica especulativa clássica."
      ],
      correctIndex: 0,
      explanation: "Wundt distinguia a Psicologia Fisiológica experimental (adequada a sensação, percepção e tempos de reação) da Völkerpsychologie, de método histórico-comparativo, por reconhecer que linguagem, arte, mitos e costumes são produtos coletivos inacessíveis ao laboratório individual."
    },
    {
      id: "sae-teoria-historia-18",
      difficulty: "dificil",
      question: "Na distinção epistemológica de Wilhelm Dilthey que influenciou Karl Jaspers e a Psicologia, o que diferencia ciências naturais e ciências do espírito?",
      options: [
        "As ciências naturais usam apenas estudos longitudinais; as do espírito usam experimentos animais.",
        "As naturais explicam causas gerais (nomotético); as do espírito compreendem sentidos (idiográfico).",
        "As naturais rejeitam modelos matemáticos; as do espírito reduzem vivências a leis físico-químicas.",
        "Ambas compartilham o mesmo método positivista, diferindo apenas no tipo de laboratório empregado."
      ],
      correctIndex: 1,
      explanation: "Dilthey distinguiu 'Erklären' (explicar fenômenos por leis causais gerais nas ciências naturais) de 'Verstehen' (compreender vivências e significados históricos nas ciências humanas) — distinção retomada por Jaspers em 'Psicopatologia Geral' (1913) e central no debate epistemológico da Psicologia."
    },
    {
      id: "sae-teoria-historia-19",
      difficulty: "dificil",
      question: "Nos estudos de Wolfgang Köhler com chimpanzés em Tenerife, o que distinguiu a aprendizagem por 'insight' da Lei do Efeito de Edward Thorndike?",
      options: [
        "A solução surgia somente após centenas de tentativas aleatórias seguidas de reforço alimentar.",
        "Os primatas exigiam modelagem passo a passo pelo pesquisador para conectar duas varas simples.",
        "A solução emergia subitamente por reestruturação perceptiva do campo total, transferível depois.",
        "O desempenho demonstrava que relações espaciais visuais não interferem na resolução de problemas."
      ],
      correctIndex: 2,
      explanation: "Köhler observou que chimpanzés como Sultan solucionavam problemas complexos após pausa reflexiva e reestruturação súbita das relações do campo perceptivo (insight), transferindo a solução a novos contextos — em contraste direto com a tentativa e erro gradual de Thorndike."
    },
    {
      id: "sae-teoria-historia-20",
      difficulty: "dificil",
      question: "No debate filosófico sobre o problema mente-corpo, qual enunciado diferencia corretamente o dualismo interacionista do paralelismo psicofísico?",
      options: [
        "O interacionismo reduz a mente ao cérebro; o paralelismo nega a realidade do corpo biológico.",
        "Ambos definem mente e corpo como faces idênticas de uma única substância material indivisível.",
        "O paralelismo localiza a causalidade na glândula pineal; o interacionismo nega sincronia entre eles.",
        "O interacionismo afirma causalidade mútua; o paralelismo propõe concomitância sem causa direta."
      ],
      correctIndex: 3,
      explanation: "Descartes defendeu o interacionismo (mente e corpo exercem influência causal recíproca), ao passo que o paralelismo psicofísico (presente em Leibniz e em leituras de Fechner/Wundt) postulou correspondência ordenada entre eventos mentais e físicos sem causalidade direta entre si."
    },
    {
      id: "sae-teoria-historia-21",
      difficulty: "dificil",
      question: "Na consolidação da Psicologia no Brasil em torno de 1962, qual foi o papel histórico do ISOP (FGV, 1947), de Helena Antipoff e de Carolina Bori?",
      options: [
        "Estruturaram pesquisa, formação técnica e inclusão que pavimentaram a regulamentação e a ciência.",
        "Lideraram a oposição à Lei nº 4.119/1962 para manter a Psicologia vinculada às faculdades médicas.",
        "Restringiram os currículos nacionais à psicanálise clínica, vetando laboratórios experimentais.",
        "Formularam diretamente a Lei nº 10.216/2001, atuando apenas na Reforma Psiquiátrica recente."
      ],
      correctIndex: 0,
      explanation: "O ISOP (dirigido por Emílio Mira y López), o trabalho educacional pioneiro de Helena Antipoff em Minas Gerais e a liderança científica de Carolina Bori (USP/SBPC) foram pilares na institucionalização da pesquisa, do ensino e da regulamentação da Psicologia brasileira."
    },
    {
      id: "sae-teoria-historia-22",
      difficulty: "dificil",
      question: "Segundo o art. 13, § 1º da Lei nº 4.119/1962, o uso de métodos e técnicas psicológicas é função privativa do psicólogo para quais quatro objetivos legais?",
      options: [
        "Prescrição de psicofármacos, perícia balística forense, reabilitação cirúrgica e gestão escolar.",
        "Diagnóstico psicológico, orientação e seleção profissional, psicopedagógica e de ajustamento.",
        "Psicoterapia exclusiva no SUS, internação psiquiátrica, prescrição clínica e gestão hospitalar.",
        "Aconselhamento pastoral, mediação penal punitiva, auditoria trabalhista e diagnóstico médico."
      ],
      correctIndex: 1,
      explanation: "A redação histórica da Lei nº 4.119/1962 lista como privativo do psicólogo o uso de métodos e técnicas psicológicas com objetivos de: diagnóstico psicológico, orientação e seleção profissional, orientação psicopedagógica e solução de problemas de ajustamento."
    },
    {
      id: "sae-teoria-historia-23",
      difficulty: "dificil",
      question: "Qual autocrítica Ulric Neisser — pioneiro da Psicologia Cognitiva — apresentou em 'Cognition and Reality' (1976), antecipando a cognição situada?",
      options: [
        "Propôs abandonar experimentos cognitivos para resgatar integralmente a introspecção de Wundt.",
        "Sugeriu substituir o estudo da memória e atenção por modelos exclusivos de condicionamento clássico.",
        "Criticou o artificialismo computacional de laboratório, defendendo validade ecológica no mundo real.",
        "Afirmou que computadores digitais já reproduziam plenamente a intencionalidade e o afeto humano."
      ],
      correctIndex: 2,
      explanation: "Em 'Cognition and Reality' (1976), Neisser criticou a artificialidade de experimentos desconectados do cotidiano e defendeu maior validade ecológica — aproximando-se da psicologia ecológica de James Gibson e antecipando debates modernos sobre cognição incorporada e situada."
    },
    {
      id: "sae-teoria-historia-24",
      difficulty: "dificil",
      question: "Por que historiadores e epistemólogos contemporâneos frequentemente utilizam o termo 'Psicologias' (no plural) em vez de um paradigma único homogêneo?",
      options: [
        "Porque a área carece de métodos empíricos rigorosos e de reconhecimento científico internacional.",
        "Porque legislações nacionais proíbem que abordagens criadas no exterior sejam ensinadas em cursos.",
        "Porque a Psicologia contemporânea renunciou ao estudo da subjetividade para fundir-se à genética.",
        "Porque abriga matrizes epistemológicas distintas (naturalistas, compreensivas e sócio-históricas)."
      ],
      correctIndex: 3,
      explanation: "A pluralidade de matrizes (behaviorista, cognitiva, psicanalítica, fenomenológico-existencial, histórico-cultural) não indica falta de rigor, mas reflete a irredutibilidade do fenômeno humano, situado na interseção entre biologia, linguagem, inconsciente e história."
    }
  ];

  // =========================================================================
  // 2. CODIGO DE ETICA PROFISSIONAL (CFP) & DIREITOS HUMANOS (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["sae-teoria-etica"] = [
    {
      id: "sae-teoria-etica-01",
      difficulty: "facil",
      question: "Segundo o Princípio Fundamental I do Código de Ética Profissional do Psicólogo (Resolução CFP nº 10/2005), em qual marco o trabalho deve se basear?",
      options: [
        "Nos valores consagrados na Declaração Universal dos Direitos Humanos.",
        "Nas diretrizes comerciais internacionais de regulação de serviços privados.",
        "Nos critérios diagnósticos operacionais do Manual Diagnóstico e Estatístico.",
        "Nos códigos administrativos definidos livremente por clínicas e operadoras."
      ],
      correctIndex: 0,
      explanation: "O Princípio Fundamental I do CEPP (Resolução CFP nº 10/2005) ancora explicitamente a atuação psicológica no respeito à liberdade, dignidade, igualdade e integridade conforme a Declaração Universal dos Direitos Humanos — acima de interesses mercantis ou classificatórios."
    },
    {
      id: "sae-teoria-etica-02",
      difficulty: "facil",
      question: "Conforme o art. 2º do Código de Ética Profissional do Psicólogo, qual conduta é expressamente vedada diante das convicções pessoais do usuário?",
      options: [
        "Acolher com respeito as vivências religiosas ou valores culturais trazidos à sessão.",
        "Induzir convicções políticas, morais, filosóficas, religiosas ou de orientação sexual.",
        "Informar de maneira transparente qual abordagem teórica embasa o processo psicológico.",
        "Encaminhar o usuário a outro colega quando reconhecer limitação técnica diante do caso."
      ],
      correctIndex: 1,
      explanation: "A laicidade e a autonomia do usuário são balizas éticas centrais: o art. 2º veda induzir convicções políticas, filosóficas, morais, ideológicas, religiosas, de orientação sexual ou qualquer preconceito, distinguindo acolhimento respeitoso de proselitismo."
    },
    {
      id: "sae-teoria-etica-03",
      difficulty: "facil",
      question: "Entre os deveres fundamentais previstos no art. 1º do CEPP, qual postura é esperada do psicólogo em situações de calamidade pública ou emergência?",
      options: [
        "Suspender a atuação solidária até formalizar contrato prévio de honorários diferenciados.",
        "Restringir o suporte psicológico apenas a pacientes particulares atendidos antes do desastre.",
        "Prestar serviços profissionais em calamidade pública ou emergência sem visar benefício pessoal.",
        "Registrar e publicar imagens dos sobreviventes atendidos para comprovar atuação humanitária."
      ],
      correctIndex: 2,
      explanation: "O art. 1º estabelece como dever fundamental prestar serviços em calamidade pública ou emergência sem visar benefício pessoal, reafirmando o compromisso social da Psicologia — enquanto expor imagens de sobreviventes violaria gravemente o sigilo e a dignidade."
    },
    {
      id: "sae-teoria-etica-04",
      difficulty: "facil",
      question: "Ao iniciar uma prestação de serviço psicológico, qual dever ético orienta a pactuação das condições de trabalho e dos honorários profissionais?",
      options: [
        "Adiar a definição de regras de faltas e valores até concluir os três primeiros meses clínicos.",
        "Ajustar o valor dos honorários somente após investigar a renda patrimonial de toda a família.",
        "Delegar integralmente o contrato terapêutico e objetivos clínicos à secretaria administrativa.",
        "Informar previamente condições, objetivos, procedimentos e fixar honorários justos e claros."
      ],
      correctIndex: 3,
      explanation: "Os arts. 1º e 4º do CEPP exigem transparência desde o início do vínculo: cabe ao psicólogo esclarecer objetivos, condições de atendimento e honorários justos e compatíveis com o serviço, protegendo a autonomia e a confiança da relação profissional."
    },
    {
      id: "sae-teoria-etica-05",
      difficulty: "facil",
      question: "O que determina o art. 9º do Código de Ética Profissional do Psicólogo quanto ao sigilo no exercício da profissão?",
      options: [
        "Respeitar o sigilo para proteger a intimidade de pessoas, grupos e instituições atendidas.",
        "Adotar o sigilo de modo facultativo quando o paciente não solicitar cláusula formal escrita.",
        "Manter o sigilo apenas na clínica privada, dispensando-o em escolas públicas e hospitais.",
        "Considerar o sigilo encerrado automaticamente após o término do processo psicoterápico."
      ],
      correctIndex: 0,
      explanation: "O art. 9º consagra o sigilo profissional como dever central em qualquer campo de atuação (clínico, escolar, hospitalar, organizacional ou jurídico) para proteger a intimidade de pessoas, grupos e organizações, mantendo-se válido mesmo após o encerramento do atendimento."
    },
    {
      id: "sae-teoria-etica-06",
      difficulty: "facil",
      question: "Segundo o art. 20 do CEPP, ao divulgar serviços psicológicos ao público ou em redes sociais, qual prática é expressamente proibida?",
      options: [
        "Divulgar nome completo, número de inscrição ativa no CRP e qualificações técnicas reais.",
        "Fazer previsão taxativa de resultados, prometer cura ou usar preço como forma de propaganda.",
        "Apresentar modalidades de atendimento reconhecidas pelo CFP e informações educativas sóbrias.",
        "Informar endereço do consultório, público atendido e horários disponíveis para agendamento."
      ],
      correctIndex: 1,
      explanation: "O art. 20 proíbe sensacionalismo, autopromoção mercantilista, previsão taxativa de resultados (promessas de cura garantida) e o uso do preço do serviço como propaganda, exigindo comunicação sóbria e informativa com identificação do registro no CRP."
    },
    {
      id: "sae-teoria-etica-07",
      difficulty: "facil",
      question: "Qual diretriz ética histórica foi consolidada pela Resolução CFP nº 01/1999 sobre a atuação psicológica diante da orientação sexual?",
      options: [
        "Autorizar terapias de reorientação sexual desde que haja consentimento escrito da família.",
        "Classificar a homossexualidade como variação clínica leve sujeita a acompanhamento obrigatório.",
        "Proibir ações que patologizem práticas homoeróticas ou ofereçam suposta 'cura' ou reversão.",
        "Restringir o atendimento de pessoas LGBTQIAPN+ exclusivamente a serviços especializados do SUS."
      ],
      correctIndex: 2,
      explanation: "A Resolução CFP nº 01/1999 reconhece que a homossexualidade não constitui doença, distúrbio nem perversão, proibindo qualquer ação patologizante ou oferta de 'tratamento/reversão sexual' e garantindo acolhimento ético em qualquer serviço psicológico."
    },
    {
      id: "sae-teoria-etica-08",
      difficulty: "facil",
      question: "As Resoluções CFP nº 18/2002 e nº 01/2018 são marcos de Direitos Humanos na Psicologia brasileira por regularem a atuação frente a quê?",
      options: [
        "Disputas contratuais com planos de saúde (18/2002) e tabelas mínimas de honorários (01/2018).",
        "Critérios psicométricos do SATEPSI (18/2002) e guarda de prontuários digitais (01/2018).",
        "Regras de publicidade em mídias sociais (18/2002) e atendimento emergencial online (01/2018).",
        "Preconceito e discriminação racial (18/2002) e despatologização de identidades trans (01/2018)."
      ],
      correctIndex: 3,
      explanation: "A Res. CFP nº 18/2002 proíbe contribuir para discriminação racial ou patologizar o sofrimento gerado pelo racismo; a Res. CFP nº 01/2018 veda patologizar travestilidades e transexualidades, assegurando respeito à autodeterminação de gênero e ao nome social."
    },
    {
      id: "sae-teoria-etica-09",
      difficulty: "medio",
      question: "Segundo o art. 10 do CEPP, diante de um conflito ético grave que possa justificar a quebra excepcional de sigilo, qual critério orienta a decisão?",
      options: [
        "Basear-se na busca do menor prejuízo, limitando os dados revelados ao estritamente necessário.",
        "Compartilhar o histórico completo das sessões anteriores com toda a família e com o trabalho.",
        "Manter sigilo absoluto sob qualquer circunstância, mesmo diante de risco iminente de morte.",
        "Consultar informalmente colegas em redes sociais relatando o caso para votar a melhor conduta."
      ],
      correctIndex: 0,
      explanation: "O sigilo não é absoluto nem arbitrário: o art. 10 faculta a quebra excepcional diante de conflito com princípios fundamentais (como risco iminente à vida), exigindo fundamentação no critério do menor prejuízo e restrição rigorosa ao mínimo indispensável."
    },
    {
      id: "sae-teoria-etica-10",
      difficulty: "medio",
      question: "Qual das condutas abaixo configura infração direta ao art. 2º, alínea 'a' do Código de Ética Profissional do Psicólogo?",
      options: [
        "Buscar supervisão clínica contínua para qualificar o manejo técnico de casos complexos.",
        "Praticar ou ser conivente com negligência, discriminação, exploração, violência ou opressão.",
        "Recusar aplicar um instrumento psicológico cujo parecer no SATEPSI esteja desfavorável.",
        "Realizar encaminhamento responsável quando a demanda foge à própria formação técnica."
      ],
      correctIndex: 1,
      explanation: "O art. 2º, alínea 'a', proíbe expressamente praticar ou ser conivente com negligência, discriminação, exploração, violência, crueldade ou opressão — vedando de forma categórica qualquer participação ou omissão diante de práticas de tortura ou violação de direitos."
    },
    {
      id: "sae-teoria-etica-11",
      difficulty: "medio",
      question: "Um psicólogo anuncia 'Psicoterapia Quântica com Leitura Energética e Cura Garantida' vinculando seu número de CRP. À luz dos arts. 2º e 20 do CEPP, isso é:",
      options: [
        "Permitido, pois a autonomia clínica autoriza associar o CRP a qualquer técnica integrativa.",
        "Regular, desde que o paciente assine termo prévio declarando concordar com a metodologia.",
        "Vedado, por vincular o título a práticas não reconhecidas pela Psicologia e prometer resultados.",
        "Aceitável apenas em atendimentos privados que não utilizem recursos do Sistema Único de Saúde."
      ],
      correctIndex: 2,
      explanation: "O art. 2º, alínea 'f', proíbe vincular o título de psicólogo a técnicas e procedimentos não regulamentados ou sem reconhecimento científico pela profissão; somado à promessa de cura garantida (art. 20), caracteriza dupla violação ética independentemente de termo assinado."
    },
    {
      id: "sae-teoria-etica-12",
      difficulty: "medio",
      question: "Diante de atração mútua surgida durante a psicoterapia, o psicólogo considera namorar a paciente mantendo ou encerrando o processo para isso. Pelo art. 2º do CEPP, essa conduta é:",
      options: [
        "Permitida sempre que ambos sejam adultos capazes e expressem consentimento mútuo verbal.",
        "Tolerada caso o profissional interrompa a cobrança de honorários a partir do relacionamento.",
        "Compreendida na clínica humanista como sinal legítimo de congruência afetiva do terapeuta.",
        "Vedada, por proibir vínculos duais que interfiram negativamente nos objetivos do serviço."
      ],
      correctIndex: 3,
      explanation: "Pela assimetria de poder e vulnerabilidade emocional inerentes ao vínculo terapêutico, o art. 2º, alínea 'j', proíbe estabelecer relações duais (afetivo-sexuais, exploratórias ou comerciais) com a pessoa atendida ou familiares que comprometam a integridade ética do atendimento."
    },
    {
      id: "sae-teoria-etica-13",
      difficulty: "medio",
      question: "Conforme o art. 8º do CEPP, qual exigência ética orienta o atendimento não eventual de criança, adolescente ou pessoa interdita?",
      options: [
        "Obter autorização de ao menos um responsável legal, salvo urgência com comunicação cabível.",
        "Atender livremente sem ciência dos responsáveis sempre que o adolescente solicitar discrição.",
        "Exigir autorização judicial prévia mesmo quando ambos os genitores concordam com a terapia.",
        "Recusar qualquer acolhimento de menores em violência doméstica até atingirem a maioridade."
      ],
      correctIndex: 0,
      explanation: "O art. 8º exige autorização de ao menos um responsável legal para atendimento não eventual de crianças, adolescentes ou interditos; diante de impossibilidade e urgência protetiva, o psicólogo assume a responsabilidade ética do cuidado e aciona as instâncias cabíveis."
    },
    {
      id: "sae-teoria-etica-14",
      difficulty: "medio",
      question: "No atendimento psicológico mediado por Tecnologias Digitais (TDICs / online), normatizado pela Resolução CFP nº 09/2024, qual cuidado é indispensável?",
      options: [
        "Gravar automaticamente todas as videochamadas em nuvem comercial como garantia documental.",
        "Avaliar adequação clínica, proteger privacidade/dados (LGPD) e gerir limites em crises graves.",
        "Conduzir sessões em ambientes públicos movimentados desde que o profissional use fones.",
        "Substituir protocolos de emergência por respostas automáticas padronizadas via aplicativo."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 09/2024 exige avaliar se o formato digital é tecnicamente adequado ao caso, assegurar privacidade ambiental e proteção de dados (LGPD) e estabelecer protocolos de rede local para urgências e crises graves — sem dispensar o rigor do CEPP."
    },
    {
      id: "sae-teoria-etica-15",
      difficulty: "medio",
      question: "Ao atuar em equipe multiprofissional (hospital, UBS ou CAPS), qual regra do art. 6º do CEPP rege o compartilhamento de dados no prontuário?",
      options: [
        "Registrar todas as confidências íntimas e falas literais do paciente no prontuário coletivo.",
        "Recusar trocar informações técnicas com médicos e enfermeiros sob alegação de sigilo absoluto.",
        "Compartilhar somente o estritamente necessário ao cuidado integrado, preservando o restante.",
        "Entregar o dossiê completo de evoluções psicológicas ao setor administrativo da unidade."
      ],
      correctIndex: 2,
      explanation: "O art. 6º, alínea 'b' (em sintonia com a Res. CFP nº 01/2009), concilia interdisciplinaridade e sigilo: informa-se à equipe e ao prontuário compartilhado apenas o estritamente necessário para qualificar o cuidado do usuário, mantendo conteúdos íntimos em registro reservado."
    },
    {
      id: "sae-teoria-etica-16",
      difficulty: "medio",
      question: "Em caso de demissão, exoneração ou encerramento de atividades em uma instituição, o que determina o art. 15 do CEPP sobre o material sigiloso?",
      options: [
        "Descartar imediatamente os registros em lixo comum institucional para evitar leitura indevida.",
        "Retirar os prontuários originais da instituição e guardá-los na residência pessoal sem aviso.",
        "Entregar todo o material psicológico ao diretor administrativo para prosseguir com os casos.",
        "Repassar ao psicólogo substituto ou lacrar para futuro substituto ou recolhimento pelo CRP."
      ],
      correctIndex: 3,
      explanation: "O art. 15 protege simultaneamente o sigilo e a continuidade assistencial: ao desligar-se, o psicólogo transfere o material sigiloso ao psicólogo que o substituir ou, inexistindo substituto, lacra-o adequadamente para uso posterior por psicólogo ou recolhimento pelo CRP."
    },
    {
      id: "sae-teoria-etica-17",
      difficulty: "dificil",
      question: "Um paciente adulto revela de forma lúcida um plano concreto e iminente de suicídio para a mesma noite, recusando inicialmente avisar familiares. Pelos arts. 9º e 10º do CEPP, qual conduta é mais ética?",
      options: [
        "Sob o menor prejuízo, acionar rede/emergência dialogando com ele e revelando só o necessário.",
        "Sustentar sigilo absoluto e aguardar a sessão seguinte sem ativar nenhuma medida protetiva.",
        "Informar imediatamente o setor de recursos humanos da empresa e detalhar todo o prontuário.",
        "Encerrar o contrato terapêutico de imediato por risco elevado sem articular encaminhamento."
      ],
      correctIndex: 0,
      explanation: "Frente a risco grave e iminente à vida, o art. 10 fundamenta a quebra excepcional e proporcional do sigilo pelo princípio do menor prejuízo — acionando rede familiar ou serviço de urgência de modo transparente sempre que possível e restringindo a informação ao mínimo necessário para proteger a vida."
    },
    {
      id: "sae-teoria-etica-18",
      difficulty: "dificil",
      question: "Na concepção do Código de Ética Profissional do Psicólogo (2005), por que se adotou um texto baseado em princípios reflexivos em vez de regras casuísticas fechadas?",
      options: [
        "Porque o Sistema Conselhos delegou a fiscalização disciplinar à moral privada de cada clínico.",
        "Porque dilemas históricos exigem deliberação crítica em direitos humanos, não obediência cega.",
        "Porque a legislação federal impede conselhos profissionais de editar resoluções normativas.",
        "Porque os princípios éticos destinam-se apenas à pesquisa acadêmica, sem alcance sobre a clínica."
      ],
      correctIndex: 1,
      explanation: "Como explica a Apresentação do CEPP (2005), buscou-se superar códigos meramente corporativistas e prescritivos, construindo um instrumento reflexivo guiado por valores democráticos e direitos humanos capaz de orientar deliberações diante de dilemas sociais em transformação."
    },
    {
      id: "sae-teoria-etica-19",
      difficulty: "dificil",
      question: "Uma psicóloga que atendeu uma mãe em psicoterapia por dois anos é convidada pela advogada dela para atuar como perita judicial na guarda do filho. Pelo art. 2º, 'k' do CEPP, deve:",
      options: [
        "Aceitar o encargo pericial, pois o vínculo clínico longo oferece conhecimento mais profundo.",
        "Atuar como perita desde que formalize contrato e cobrança de honorários separados da terapia.",
        "Recusar a função pericial, pois vínculos anteriores comprometem a imparcialidade da avaliação.",
        "Enviar o prontuário psicoterápico integral ao juízo para dispensar nova avaliação pericial."
      ],
      correctIndex: 2,
      explanation: "O art. 2º, alínea 'k' (reforçado pela Res. CFP nº 08/2010), veda atuar como perito, avaliador ou parecerista quando vínculos pessoais ou profissionais anteriores — como o de psicoterapeuta de uma das partes — afetam a autonomia técnica e a imparcialidade exigidas."
    },
    {
      id: "sae-teoria-etica-20",
      difficulty: "dificil",
      question: "Em relação à antiga Resolução CFP nº 11/2018, qual mudança central foi introduzida pela Resolução CFP nº 09/2024 sobre serviços mediados por TDICs?",
      options: [
        "Passou a proibir atendimentos online em território nacional, limitando-os a brasileiros fora.",
        "Dispensou a exigência de inscrição regular ativa no CRP para psicoterapia por videochamada.",
        "Flexibilizou o dever de sigilo digital em plataformas gratuitas sem criptografia de ponta.",
        "Extinguiu o cadastro prévio no e-Psi, mantendo registro no CRP, segurança digital e gestão de risco."
      ],
      correctIndex: 3,
      explanation: "A Resolução CFP nº 09/2024 revogou as resoluções 11/2018 e 04/2020, abolindo a obrigação do cadastro prévio na plataforma e-Psi, mas manteve integralmente a exigência de inscrição ativa no CRP, adequação clínica, proteção de dados (LGPD) e manejo seguro de crises graves."
    },
    {
      id: "sae-teoria-etica-21",
      difficulty: "dificil",
      question: "Um paciente religioso vivencia culpa intensa ligada a normas de sua igreja e pede que o psicólogo ore com ele e indique 'a vontade de Deus'. Qual postura honra acolhimento e laicidade?",
      options: [
        "Acolher a fé como sentido subjetivo, explicitar o limite laico e trabalhar sua autonomia.",
        "Conduzir breve oração ecumênica e oferecer orientação teológica para fortalecer a aliança.",
        "Interpretar a crença religiosa como defesa neurótica e sugerir afastamento da comunidade.",
        "Encaminhá-lo compulsoriamente a uma liderança confessional da própria religião do clínico."
      ],
      correctIndex: 0,
      explanation: "A laicidade na Psicologia não significa hostilidade ou desqualificação da espiritualidade: o profissional acolhe a fé como parte relevante da subjetividade do paciente, mas recusa rituais confessionais ou direcionamento teológico, preservando o caráter técnico e autônomo do cuidado."
    },
    {
      id: "sae-teoria-etica-22",
      difficulty: "dificil",
      question: "Um psicólogo recusa-se a chamar uma paciente transexual pelo nome social alegando 'convicção pessoal' e propõe 'ajudá-la a aceitar o sexo biológico'. Pela Res. CFP nº 01/2018, tal conduta:",
      options: [
        "Encontra respaldo legal na cláusula de objeção de consciência religiosa do clínico privado.",
        "Constitui grave infração ética por discriminação, patologização e prática conversiva vedada.",
        "É admissível exclusivamente fora do SUS quando previamente esclarecida no contrato clínico.",
        "Resulta apenas em orientação informal da operadora de saúde, fora da alçada ética do CRP."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 01/2018 afirma que travestilidades e transexualidades não são patologias, veda terapias de conversão ou coerção e impõe o reconhecimento da autodeterminação de gênero e do nome social em qualquer espaço público ou privado, sob pena de infração disciplinar."
    },
    {
      id: "sae-teoria-etica-23",
      difficulty: "dificil",
      question: "Um psicólogo viraliza em redes sociais atribuindo diagnósticos psiquiátricos a celebridades à distância e comentando detalhes identificáveis de um paciente real. Quais deveres foram violados?",
      options: [
        "Nenhum dever, desde que adicione aviso informando tratar-se de análise educativa pessoal.",
        "Apenas o limite de propaganda de honorários, pois figuras públicas abrem mão de privacidade.",
        "O sigilo profissional (art. 9º), a sobriedade na mídia e o veto a diagnósticos sem avaliação.",
        "Exclusivamente os termos comerciais de direitos autorais da plataforma digital utilizada."
      ],
      correctIndex: 2,
      explanation: "Diagnosticar publicamente pessoas não avaliadas viola o rigor técnico-científico e o respeito à dignidade (arts. 1º, 2º e 20); já expor dados que permitam identificar um paciente real infringe diretamente o dever de sigilo profissional (art. 9º) e a proibição de sensacionalismo."
    },
    {
      id: "sae-teoria-etica-24",
      difficulty: "dificil",
      question: "A diretoria de uma empresa ordena que a psicóloga interna entregue as anotações integrais das entrevistas de acolhimento com trabalhadores afastados. Qual resposta respeita o CEPP?",
      options: [
        "Entregar as anotações imediatamente, pois o contrato CLT subordina o sigilo à hierarquia.",
        "Repassar apenas a lista dos trabalhadores mais vulneráveis para prevenir novos afastamentos.",
        "Destruir os registros documentais sem comunicação formal para encerrar o impasse hierárquico.",
        "Recusar a entrega (arts. 9º e 12º), explicar o sigilo e informar só o pertinente e autorizado."
      ],
      correctIndex: 3,
      explanation: "O vínculo empregatício não anula o Código de Ética: os arts. 9º e 12º obrigam o psicólogo a proteger documentos sigilosos contra acesso indevido de terceiros, esclarecendo os limites éticos à gestão e compartilhando apenas informações estritamente pertinentes e autorizadas."
    }
  ];

  // =========================================================================
  // 3. PSICOLOGIA DA SAUDE & ATENCAO PRIMARIA — UBS/ESF (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["sae-problema-hospitalar"] = [
    {
      id: "sae-problema-hospitalar-01",
      difficulty: "facil",
      question: "Em oposição ao modelo biomédico reducionista, qual paradigma proposto por George Engel (Science, 1977) fundamenta a Psicologia da Saúde na Atenção Primária?",
      options: [
        "O modelo higienista clássico centrado no controle disciplinar de hábitos individuais.",
        "O modelo biopsicossocial, que articula fatores biológicos, psicológicos e sociais.",
        "O modelo anatomopatológico estrito voltado exclusivamente a lesões orgânicas isoladas.",
        "O modelo determinista genético que desconsidera vínculos comunitários e meio social."
      ],
      correctIndex: 1,
      explanation: "Em seu clássico artigo na revista Science (1977), George Engel formulou o modelo biopsicossocial para superar o dualismo biomédico, mostrando que adoecimento, prevenção e adesão na APS dependem da interação entre biologia, subjetividade e condições sociais."
    },
    {
      id: "sae-problema-hospitalar-02",
      difficulty: "facil",
      question: "Como a Carta de Ottawa (1986) define o conceito de Promoção da Saúde que orienta o trabalho na Atenção Primária?",
      options: [
        "Capacitação da comunidade para atuar na melhoria de sua saúde e ampliar o controle social.",
        "Distribuição padronizada de fármacos preventivos dispensando a participação comunitária.",
        "Responsabilização individual por agravos decorrentes de pobreza e falta de saneamento.",
        "Substituição progressiva das Unidades Básicas por exames diagnósticos de alta densidade."
      ],
      correctIndex: 0,
      explanation: "A Carta de Ottawa (1986) amplia o horizonte além da ausência de doenças: define Promoção da Saúde como fortalecimento da autonomia comunitária, políticas públicas saudáveis e ambientes favoráveis — rejeitando a culpabilização isolada do indivíduo."
    },
    {
      id: "sae-problema-hospitalar-03",
      difficulty: "facil",
      question: "Segundo Barbara Starfield, quais são os quatro atributos essenciais de uma Atenção Primária à Saúde (APS) resolutiva?",
      options: [
        "Exclusividade médica, atendimento pontual por queixa, foco hospitalar e encaminhamento.",
        "Cobrança por procedimento, triagem restritiva, fragmentação por órgãos e isolamento local.",
        "Acesso de primeiro contato, longitudinalidade, integralidade e coordenação do cuidado.",
        "Internação precoce, especialização isolada, vigilância punitiva e vínculo temporário."
      ],
      correctIndex: 2,
      explanation: "Em 'Atenção Primária' (2002), Barbara Starfield sistematizou os quatro atributos essenciais da APS: porta de entrada acessível (primeiro contato), cuidado continuado no tempo (longitudinalidade), atenção abrangente (integralidade) e articulação do percurso na rede (coordenação)."
    },
    {
      id: "sae-problema-hospitalar-04",
      difficulty: "facil",
      question: "Na Estratégia Saúde da Família (ESF), o que significa compreender a área de abrangência da UBS como 'território vivo'?",
      options: [
        "Delimitar o bairro apenas como mapa cartográfico fixo de ruas, quadras e domicílios.",
        "Concentrar as ações da equipe exclusivamente no interior dos consultórios da unidade.",
        "Vincular o cadastro territorial apenas a moradores com comprovante formal de propriedade.",
        "Reconhecer o espaço dinâmico de relações, cultura, trabalho, redes e vulnerabilidades."
      ],
      correctIndex: 3,
      explanation: "Na saúde coletiva brasileira, 'território vivo' supera a geografia estática: representa o tecido concreto de modos de vida, vínculos comunitários, determinantes sociais e recursos locais que produzem saúde ou adoecimento e guiam a Psicologia na APS."
    },
    {
      id: "sae-problema-hospitalar-05",
      difficulty: "facil",
      question: "No acompanhamento de hipertensão e diabetes na UBS, qual enunciado traduz melhor o conceito atual de adesão ao tratamento (OMS)?",
      options: [
        "Processo colaborativo multifatorial pactuado com o usuário segundo crenças, rede e acesso.",
        "Obediência passiva às prescrições médicas cuja falha expressa falta de força de vontade.",
        "Uso intermitente de medicações apenas nos períodos em que surgem sintomas físicos agudos.",
        "Substituição do diálogo clínico por palestras corretivas mensais na sala de espera da UBS."
      ],
      correctIndex: 0,
      explanation: "A OMS distingue adesão de mera obediência passiva (compliance): aderir exige participação ativa do usuário na pactuação do plano de cuidado, considerando compreensão do tratamento, efeitos colaterais, renda, cultura, apoio familiar e vínculo com a equipe da ESF."
    },
    {
      id: "sae-problema-hospitalar-06",
      difficulty: "facil",
      question: "Na classificação clássica dos níveis de prevenção (Leavell & Clark), vacinação, grupos de atividade física e educação em saúde na UBS para pessoas sem doença instalada constituem:",
      options: [
        "Prevenção terciária voltada à redução de incapacidades após sequelas crônicas instaladas.",
        "Prevenção primária, destinada a promover saúde e reduzir a incidência antes do agravo.",
        "Prevenção secundária focada no rastreamento precoce de alterações subclínicas já presentes.",
        "Prevenção quaternária destinada exclusivamente a suspender procedimentos de alta complexidade."
      ],
      correctIndex: 1,
      explanation: "No modelo de Leavell & Clark, a prevenção primária atua antes da instalação da doença (promoção de saúde e proteção específica como vacinas); a secundária busca diagnóstico e tratamento precoces; a terciária limita sequelas; e a quaternária (Jamoulle) evita sobreintervenção."
    },
    {
      id: "sae-problema-hospitalar-07",
      difficulty: "facil",
      question: "Qual é a função estratégica das equipes multiprofissionais na Atenção Primária (eMulti — sucessoras da lógica dos NASF) no SUS?",
      options: [
        "Operar como ambulatórios isolados da UBS sem diálogo com as equipes de Saúde da Família.",
        "Substituir médicos e enfermeiros da ESF no atendimento direto de urgências clínicas agudas.",
        "Atuar em corresponsabilização com a ESF por ações compartilhadas, grupos e suporte técnico.",
        "Limitar a Psicologia na APS à triagem psicométrica padronizada na recepção da unidade."
      ],
      correctIndex: 2,
      explanation: "As equipes eMulti integram psicólogos e outros profissionais em parceria direta com a ESF, ampliando o escopo e a resolutividade da APS por meio de atendimentos compartilhados, grupos territoriais, visitas domiciliares e apoio técnico-pedagógico (matriciamento)."
    },
    {
      id: "sae-problema-hospitalar-08",
      difficulty: "facil",
      question: "O modelo dos Determinantes Sociais da Saúde (Dahlgren & Whitehead) orienta a Psicologia na APS ao mostrar que a saúde comunitária resulta:",
      options: [
        "Exclusivamente da predisposição genética herdada independentemente do contexto social.",
        "Apenas das decisões individuais cotidianas sobre alimentação equilibrada e exercício físico.",
        "Unicamente da oferta quantitativa de medicamentos essenciais nas farmácias da região.",
        "De camadas interligadas: estilos de vida, redes comunitárias, trabalho, moradia e políticas."
      ],
      correctIndex: 3,
      explanation: "O diagrama em camadas de Dahlgren & Whitehead mostra que características individuais articulam-se a redes sociais, condições de trabalho, moradia, educação, saneamento e estrutura socioeconômica — impedindo leituras reducionistas dos agravos na comunidade."
    },
    {
      id: "sae-problema-hospitalar-09",
      difficulty: "medio",
      question: "Um usuário hipertenso e tabagista diz na UBS: 'Sei que fumar faz mal e penso em parar nos próximos meses, mas temo ficar muito ansioso sem o cigarro'. Pelo Modelo Transteórico (Prochaska & DiClemente), está em:",
      options: [
        "Contemplação, marcada pela consciência do problema e ambivalência sobre mudar em breve.",
        "Pré-contemplação, fase em que o usuário nega riscos e não considera alterar o hábito atual.",
        "Preparação avançada, etapa em que já definiu data próxima e iniciou testes concretos de parada.",
        "Manutenção consolidada, quando já sustenta a mudança há meses prevenindo eventuais recaídas."
      ],
      correctIndex: 0,
      explanation: "No Modelo Transteórico (Prochaska & DiClemente), a contemplação define-se pela consciência do problema acompanhada de ambivalência entre prós e contras da mudança (em até 6 meses). Em pré-contemplação ainda não há intenção, e em preparação já existem passos práticos imediatos."
    },
    {
      id: "sae-problema-hospitalar-10",
      difficulty: "medio",
      question: "Ao atender na UBS uma usuária com diabetes que resiste a mudar a dieta, a psicóloga evita dar sermões, reflete a ambivalência e evoca motivações próprias dela. Essa técnica corresponde à:",
      options: [
        "Psicoeducação prescritiva diretiva, que transmite normas rígidas visando obediência imediata.",
        "Entrevista Motivacional (Miller & Rollnick), estilo colaborativo que evoca mudança intrínseca.",
        "Exposição com prevenção de resposta voltada a extinguir ansiedade frente a alimentos proibidos.",
        "Reestruturação cognitiva socrática estrita focada em refutar distorções sobre exames clínicos."
      ],
      correctIndex: 1,
      explanation: "A Entrevista Motivacional (Miller & Rollnick) abandona o 'reflexo de conserto' autoritário e adota parceria, aceitação, compaixão e evocação para ajudar o usuário a explorar sua ambivalência e fortalecer o próprio discurso de mudança — recurso altamente eficaz na APS."
    },
    {
      id: "sae-problema-hospitalar-11",
      difficulty: "medio",
      question: "Articulando o Modelo de Crenças em Saúde (Rosenstock/Becker) e a autoeficácia (Bandura), por que muitos usuários adiam exames preventivos mesmo conhecendo o risco?",
      options: [
        "Porque informação técnica correta gera mudança imediata apenas em doenças infecciosas agudas.",
        "Porque a percepção de suscetibilidade elimina o peso de barreiras práticas e medos emocionais.",
        "Porque a ação depende de barreiras e benefícios percebidos somados à crença na própria capacidade.",
        "Porque a autoeficácia influencia apenas o desempenho escolar, sem relação com autocuidado clínico."
      ],
      correctIndex: 2,
      explanation: "Informação isolada raramente muda hábitos: no Modelo de Crenças em Saúde combinado à Teoria Sociocognitiva de Bandura, custos percebidos (tempo, medo do resultado, acesso) e baixa autoeficácia bloqueiam o autocuidado mesmo quando o risco é conhecido."
    },
    {
      id: "sae-problema-hospitalar-12",
      difficulty: "medio",
      question: "Em um grupo de hipertensos e diabéticos na UBS, qual prática traduz a Educação Popular em Saúde (inspirada em Paulo Freire) em contraste com palestras tradicionais?",
      options: [
        "Expor slides técnicos por uma hora sem interrupções e distribuir listas de alimentos proibidos.",
        "Apontar publicamente os participantes com exames alterados para estimular disciplina no grupo.",
        "Vedar relatos sobre saberes culturais e finanças domésticas para manter foco estritamente médico.",
        "Conduzir rodas dialógicas partindo dos saberes locais e construindo soluções viáveis com o grupo."
      ],
      correctIndex: 3,
      explanation: "A Política Nacional de Educação Popular em Saúde (PNEPS-SUS), inspirada em Freire, substitui a transmissão vertical ('educação bancária') por diálogo horizontal, valorização dos saberes comunitários e construção compartilhada de estratégias reais de autocuidado."
    },
    {
      id: "sae-problema-hospitalar-13",
      difficulty: "medio",
      question: "Em visita domiciliar conjunta (psicóloga da eMulti e Agente Comunitária de Saúde) a uma idosa acamada, qual conduta preserva técnica e ética no lar?",
      options: [
        "Ler a dinâmica familiar sem fiscalismo, pactuar privacidade possível e adaptar o cuidado à casa.",
        "Inspecionar os cômodos sem autorização prévia para checar rigorosamente o padrão de higiene.",
        "Recusar a visita domiciliar por entender que a escuta psicológica exige consultório isolado.",
        "Conversar com vizinhos na rua sobre o quadro clínico e tensões familiares percebidas no lar."
      ],
      correctIndex: 0,
      explanation: "A visita domiciliar na ESF insere o profissional no espaço íntimo da família, exigindo postura não invasiva nem fiscalizadora, pactuação cuidadosa da privacidade possível e construção de estratégias adaptadas às condições concretas do domicílio."
    },
    {
      id: "sae-problema-hospitalar-14",
      difficulty: "medio",
      question: "Na organização do acesso à demanda espontânea na UBS, o que caracteriza o Acolhimento com Escuta Qualificada preconizado na Política Nacional de Atenção Básica?",
      options: [
        "Uma triagem rápida na recepção voltada a filtrar usuários sem consulta agendada previamente.",
        "Uma postura ética transversal que avalia vulnerabilidades e pactua respostas em equipe na rede.",
        "A oferta obrigatória de sessão psicoterápica completa de 50 minutos na chegada de cada usuário.",
        "Um procedimento exclusivo da enfermagem para classificação biomédica de sinais vitais agudos."
      ],
      correctIndex: 1,
      explanation: "Na APS, o acolhimento não é mera triagem excludente nem tarefa restrita à enfermagem: é tecnologia relacional presente em todos os encontros, combinando escuta sensível, avaliação de risco/vulnerabilidade biopsicossocial e pactuação responsável de cuidado."
    },
    {
      id: "sae-problema-hospitalar-15",
      difficulty: "medio",
      question: "Uma filha cuida sozinha há quatro anos da mãe acamada acompanhada pela UBS e apresenta insônia, dores difusas e culpa pelo cansaço. Qual ação na APS é mais adequada?",
      options: [
        "Reforçar que cuidar integralmente da mãe idosa é dever moral exclusivo dela, minimizando a dor.",
        "Encaminhar a cuidadora imediatamente à internação sem revisar a divisão familiar de tarefas.",
        "Acolher a sobrecarga sem culpa, mapear apoios (família, grupos, CRAS) e integrá-la à ESF.",
        "Prescrever afastamento total da cuidadora sem planejar com a equipe a assistência à idosa."
      ],
      correctIndex: 2,
      explanation: "A sobrecarga do cuidador informal constitui importante fator de risco à saúde física e mental. Na APS, 'cuidar de quem cuida' envolve validar sentimentos ambivalentes sem moralismo, acionar grupos de cuidadores e articular corresponsabilização familiar e intersetorial (CRAS/UBS)."
    },
    {
      id: "sae-problema-hospitalar-16",
      difficulty: "medio",
      question: "Na Psicologia da Saúde, o desgaste fisiológico cumulativo causado pela ativação crônica dos sistemas de resposta ao estresse (insegurança, jornadas e violências) denomina-se:",
      options: [
        "Homeostase estática inalterável do organismo.",
        "Habituamento sensorial periférico prolongado.",
        "Resiliência autonômica adaptativa de base.",
        "Carga alostática (conceito de Bruce McEwen)."
      ],
      correctIndex: 3,
      explanation: "Proposta por Bruce McEwen, a carga alostática descreve o custo biológico acumulado de adaptações repetidas ao estresse crônico (eixo HPA, inflamação, pressão arterial e sono), explicando o elo psicobiológico entre vulnerabilidades sociais e agravamento de doenças crônicas na APS."
    },
    {
      id: "sae-problema-hospitalar-17",
      difficulty: "dificil",
      question: "Formulada por Marc Jamoulle, a Prevenção Quaternária é diretriz central da Atenção Primária contemporânea. Como ela orienta o psicólogo na UBS?",
      options: [
        "Protegendo usuários de sobreintervenção, sobrediagnóstico e medicalização do viver cotidiano.",
        "Expandindo rastreios diagnósticos psiquiátricos em massa para pessoas assintomáticas no bairro.",
        "Substituindo prevenção primária e grupos comunitários por protocolos de atenção terciária.",
        "Encaminhando imediatamente todo luto ou tristeza situacional a ambulatórios especializados."
      ],
      correctIndex: 0,
      explanation: "A Prevenção Quaternária (Jamoulle) identifica pessoas em risco de hipermedicalização e iatrogenia, protegendo-as de diagnósticos excessivos e intervenções desproporcionais ao oferecer escuta longitudinal qualificada, vigilância ativa e recursos comunitários."
    },
    {
      id: "sae-problema-hospitalar-18",
      difficulty: "dificil",
      question: "Uma usuária procura a UBS semanalmente há um ano com cefaleia, palpitações e fadiga, mas exames vêm normais; parte da equipe a chama de 'poliqueixosa'. Qual manejo na APS é mais técnico?",
      options: [
        "Registrar simulação intencional no prontuário e restringir seu agendamento na unidade básica.",
        "Validar a dor sem dualismo, fazer consulta compartilhada e investigar estressores psicossociais.",
        "Solicitar baterias repetidas de exames invasivos para provar inexistência de doença orgânica.",
        "Informar à usuária que o sintoma é imaginário e encerrar seu vínculo com a equipe da ESF."
      ],
      correctIndex: 1,
      explanation: "Sintomas físicos persistentes sem lesão estrutural frequentemente traduzem sofrimento psicossocial real. A validação genuína, a consulta compartilhada entre médico/enfermeiro/psicólogo e encontros longitudinais programados reduzem exames iatrogênicos e qualificam o cuidado."
    },
    {
      id: "sae-problema-hospitalar-19",
      difficulty: "dificil",
      question: "Folhetos em uma campanha local contra hipertensão dizem que 'só adoece quem tem preguiça de treinar e comer orgânicos'. Pela Psicologia da Saúde crítica, qual viés isso reproduz?",
      options: [
        "Excesso de focalização estrutural em segurança alimentar e urbanismo em detrimento da clínica.",
        "Aplicação rigorosa do princípio da equidade do SUS na comunicação educativa comunitária.",
        "Culpabilização da vítima ('victim blaming'), ignorando renda, jornada e desertos alimentares.",
        "Valorização metodológica da Educação Popular em Saúde voltada à autonomia dos usuários."
      ],
      correctIndex: 2,
      explanation: "O 'victim blaming' reduz determinantes materiais (renda, tempo livre, acesso a alimentos frescos e espaços públicos seguros) a falhas morais individuais, produzindo estigma e afastamento da UBS. Promoção de saúde crítica articula autonomia pessoal e políticas públicas."
    },
    {
      id: "sae-problema-hospitalar-20",
      difficulty: "dificil",
      question: "Uma psicóloga da eMulti tranca-se na sala atendendo apenas seis casos por dia em psicoterapia individual de 50 minutos, gerando fila de dois anos e recusando grupos e reuniões. Qual análise (Dimenstein; CREPOP) explica o impasse?",
      options: [
        "Trata-se do padrão técnico recomendado pelo SUS para preservar o sigilo na Atenção Primária.",
        "O único ajuste necessário seria ampliar a duração das sessões para qualificar os resultados.",
        "A estratégia elimina a demanda reprimida ao concentrar o atendimento nos casos mais longos.",
        "Há transposição acrítica do consultório privado, ignorando território, coletivo e equipe na APS."
      ],
      correctIndex: 3,
      explanation: "Magda Dimenstein e as Referências Técnicas do CREPOP/CFP alertam que transpor mecanicamente o modelo liberal-privado à UBS produz filas crônicas e baixa resolutividade; a clínica na APS é ampliada, articulando atendimentos breves/compartilhados, grupos, visitas e matriciamento."
    },
    {
      id: "sae-problema-hospitalar-21",
      difficulty: "dificil",
      question: "Uma usuária com fibromialgia na UBS apresenta cinesiofobia (medo de se mover por receio da dor), isolamento e aumento de analgésicos. Qual manejo biopsicossocial na APS é mais fundamentado?",
      options: [
        "Educação em dor, manejo da catastrofização, ritmo gradual ('pacing') e grupos corporais na UBS.",
        "Recomendação de repouso absoluto no leito até o desaparecimento completo de qualquer desconforto.",
        "Orientação para ignorar o quadro clínico por não apresentar marcador inflamatório laboratorial.",
        "Encaminhamento exclusivo e recorrente a prontos-socorros sempre que a dor voltar a oscilar."
      ],
      correctIndex: 0,
      explanation: "O manejo baseado em evidências da dor crônica na APS combina validação do sofrimento, educação em neurociência da dor (separando dor persistente de lesão tecidual nova), redução da catastrofização, ritmo gradual de atividades ('pacing') e práticas coletivas com a equipe."
    },
    {
      id: "sae-problema-hospitalar-22",
      difficulty: "dificil",
      question: "No cuidado longitudinal de uma família vulnerabilizada acompanhada pela ESF/eMulti, qual é a função complementar do Genograma e do Ecomapa?",
      options: [
        "O Genograma substitui o prontuário clínico e o Ecomapa controla o orçamento territorial da UBS.",
        "O Genograma mapeia gerações e vínculos internos; o Ecomapa mapeia ligações com a rede local.",
        "Ambos funcionam como instrumentos projetivos destinados a classificar famílias como funcionais.",
        "O Ecomapa registra herança genética e o Genograma lista exclusivamente as receitas médicas."
      ],
      correctIndex: 1,
      explanation: "Na abordagem familiar da APS, o Genograma (McGoldrick & Gerson) visualiza estrutura, vínculos e padrões de adoecimento através das gerações, enquanto o Ecomapa (Hartman) mapeia relações e fluxos de energia da família com recursos e estressores do território (escola, CRAS, trabalho, vizinhança)."
    },
    {
      id: "sae-problema-hospitalar-23",
      difficulty: "dificil",
      question: "Uma mãe jovem com hipertensão descontrolada falta às consultas na UBS; em visita, descobre-se insegurança alimentar, violência psicológica doméstica e falta de creche. Qual estratégia traduz intersetorialidade?",
      options: [
        "Registrar abandono de tratamento hipertensivo, pois alimentação e violência não competem à UBS.",
        "Condicionar a entrega dos anti-hipertensivos ao comparecimento semanal presencial na unidade.",
        "Flexibilizar o cuidado na UBS e articular rede (CRAS, CREAS/proteção à mulher e creche) com segurança.",
        "Notificar negligência materna de imediato sem construir acolhimento nem suporte socioassistencial."
      ],
      correctIndex: 2,
      explanation: "Determinantes complexos não se resolvem só com receita: a intersetorialidade conecta saúde (UBS/eMulti), assistência social (CRAS/CREAS), proteção à mulher e educação, removendo barreiras concretas que bloqueiam o autocuidado e fortalecendo a autonomia da usuária."
    },
    {
      id: "sae-problema-hospitalar-24",
      difficulty: "dificil",
      question: "No cuidado às Doenças Crônicas Não Transmissíveis (DCNTs) na APS, qual prática sintetiza o Método Clínico Centrado na Pessoa (Stewart et al.) e o Autocuidado Apoiado?",
      options: [
        "Definir metas padronizadas apenas pelos exames laboratoriais sem investigar prioridades pessoais.",
        "Transferir toda a responsabilidade terapêutica ao usuário dispensando monitoramento longitudinal.",
        "Evitar explorar medos e sentidos subjetivos da doença para garantir consultas breves e objetivas.",
        "Integrar doença e experiência vivida no contexto, pactuando metas graduais com suporte contínuo."
      ],
      correctIndex: 3,
      explanation: "O Método Clínico Centrado na Pessoa (MCCP) e o Autocuidado Apoiado unem rigor clínico e compreensão da experiência singular do adoecer, construindo com o usuário metas viáveis, acompanhamento contínuo e desenvolvimento de autonomia sustentável no cotidiano."
    }
  ];

  // =========================================================================
  // 4. SUS, RAPS, CAPS & REFORMA PSIQUIATRICA (24 perguntas: 8F / 8M / 8D)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["sae-problema-sus"] = [
    {
      id: "sae-problema-sus-01",
      difficulty: "facil",
      question: "Quais são os três princípios doutrinários (éticos) que sustentam o Sistema Único de Saúde (SUS) na Constituição de 1988?",
      options: [
        "Universalidade, Integralidade e Equidade.",
        "Descentralização, Regionalização e Controle Social.",
        "Privatização, Coparticipação e Seletividade.",
        "Hospitalocentrismo, Especialização e Tutela."
      ],
      correctIndex: 0,
      explanation: "Os três princípios doutrinários do SUS são Universalidade (direito de todos), Integralidade (cuidado amplo e articulado) e Equidade (justiça social frente às desigualdades). Cuidado com a pegadinha clássica: Descentralização, Regionalização e Controle Social são princípios organizativos!"
    },
    {
      id: "sae-problema-sus-02",
      difficulty: "facil",
      question: "Entre os princípios organizativos do SUS (Leis nº 8.080/1990 e nº 8.142/1990), quais diretrizes estruturam sua operacionalização democrática?",
      options: [
        "Universalidade de acesso, integralidade clínica e equidade socioeconômica.",
        "Descentralização, Regionalização/Hierarquização e Participação/Controle Social.",
        "Centralização administrativa federal, seletividade de renda e gestão privada.",
        "Substituição das Unidades Básicas por hospitais especializados de alta densidade."
      ],
      correctIndex: 1,
      explanation: "Os princípios organizativos definem como o SUS se estrutura na prática: descentralização com direção única em cada esfera, organização regionalizada/hierarquizada da rede e participação popular (Controle Social via Conselhos e Conferências). Universalidade, Integralidade e Equidade são doutrinários."
    },
    {
      id: "sae-problema-sus-03",
      difficulty: "facil",
      question: "Uma UBS reorganiza sua agenda para garantir busca ativa e prioridade a gestantes adolescentes e pessoas em situação de rua. Qual princípio doutrinário do SUS orienta essa ação?",
      options: [
        "Universalidade restritiva por critério contributivo.",
        "Igualdade mecânica que trata a todos sem distinção.",
        "Equidade, ofertando mais cuidado a quem mais precisa.",
        "Regionalização hierárquica de encaminhamento rápido."
      ],
      correctIndex: 2,
      explanation: "A Equidade reconhece que pessoas e territórios enfrentam desigualdades estruturais distintas, orientando ofertar atenção proporcional às vulnerabilidades para promover justiça social — diferentemente de uma igualdade mecânica que ignoraria quem está mais desprotegido."
    },
    {
      id: "sae-problema-sus-04",
      difficulty: "facil",
      question: "Qual foi a contribuição histórica pioneira de Nise da Silveira para a transformação da saúde mental no Brasil?",
      options: [
        "Expandiu protocolos de eletroconvulsoterapia e lobotomia nos hospícios do Rio de Janeiro.",
        "Estruturou o primeiro manicômio judiciário de segurança máxima para isolamento prolongado.",
        "Substituiu atividades expressivas coletivas por contenção mecânica padronizada nas enfermarias.",
        "Recusou violências manicomiais, criou ateliês de arte, o Museu de Imagens e a Casa das Palmeiras."
      ],
      correctIndex: 3,
      explanation: "A partir dos anos 1940 no Engenho de Dentro, Nise da Silveira enfrentou os métodos violentos da psiquiatria tradicional, valorizando expressão simbólica, afeto catalisador (inclusive com animais coterapeutas) e acompanhamento pós-alta na Casa das Palmeiras — marco precursor da luta antimanicomial."
    },
    {
      id: "sae-problema-sus-05",
      difficulty: "facil",
      question: "A Reforma Psiquiátrica Brasileira inspirou-se fortemente na Psiquiatria Democrática Italiana de Franco Basaglia. Qual tese define o legado basagliano?",
      options: [
        "Desmontar a lógica manicomial de exclusão e construir serviços territoriais em liberdade.",
        "Reformar estruturalmente os grandes hospícios afastados para torná-los mais confortáveis.",
        "Manter o isolamento prolongado como medida clínica protetiva durante episódios psicóticos.",
        "Substituir as redes públicas de saúde mental por entidades beneficentes fechadas privadas."
      ],
      correctIndex: 0,
      explanation: "Em 'A Instituição Negada' (1968) e na experiência de Trieste (base da Lei 180 na Itália), Franco Basaglia propôs colocar 'a doença entre parênteses' para reencontrar o sujeito cidadão — mostrando que não basta humanizar o manicômio, é preciso substituí-lo por cuidado territorial aberto."
    },
    {
      id: "sae-problema-sus-06",
      difficulty: "facil",
      question: "Qual diretriz central está assegurada na Lei nº 10.216/2001 (Lei da Reforma Psiquiátrica Brasileira)?",
      options: [
        "A priorização da internação hospitalar longa como primeira resposta a transtornos graves.",
        "A garantia de direitos, cuidado preferencial comunitário e vedação a instituições asilares.",
        "A autorização de internação sem laudo médico mediante solicitação direta de familiares.",
        "A restrição do acesso do paciente às informações sobre seu diagnóstico e projeto terapêutico."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 10.216/2001 protege os direitos das pessoas com transtornos mentais, prioriza o tratamento em serviços comunitários abertos, condiciona a internação à insuficiência de recursos extra-hospitalares (sempre com laudo médico) e proíbe instituições de caráter asilar."
    },
    {
      id: "sae-problema-sus-07",
      difficulty: "facil",
      question: "Quais são as três modalidades de internação psiquiátrica previstas expressamente na Lei nº 10.216/2001?",
      options: [
        "Preventiva, disciplinar e punitiva.",
        "Ambulatorial, domiciliar e comunitária.",
        "Voluntária, involuntária e compulsória.",
        "Temporária, prolongada e asilar."
      ],
      correctIndex: 2,
      explanation: "O art. 6º da Lei nº 10.216/2001 define três modalidades — todas exigindo laudo médico circunstanciado e caráter excepcional: voluntária (com consentimento assinado do usuário), involuntária (sem consentimento, a pedido de terceiro) e compulsória (determinada pela Justiça)."
    },
    {
      id: "sae-problema-sus-08",
      difficulty: "facil",
      question: "Na Rede de Atenção Psicossocial (RAPS) do SUS, qual é a função estratégica dos Centros de Atenção Psicossocial (CAPS)?",
      options: [
        "Operar como instituições fechadas de longa permanência para afastar pacientes em crise.",
        "Funcionar como farmácias especializadas de dispensação de receitas sem oficinas coletivas.",
        "Substituir as Unidades Básicas de Saúde nos atendimentos gerais de vacinação e pré-natal.",
        "Atuar como serviços abertos territoriais para sofrimento psíquico grave e uso de substâncias."
      ],
      correctIndex: 3,
      explanation: "Os CAPS constituem serviços comunitários, abertos e de base territorial da RAPS, oferecendo cuidado clínico ampliado, oficinas e reabilitação psicossocial em liberdade para pessoas com sofrimento psíquico grave/persistente ou necessidades ligadas a álcool e outras drogas."
    },
    {
      id: "sae-problema-sus-09",
      difficulty: "medio",
      question: "Na organização das modalidades de CAPS dentro da RAPS, qual correspondência entre tipo de serviço e funcionamento/público está correta?",
      options: [
        "CAPS III opera 24h com acolhimento noturno; CAPSi atende infância/juventude; CAPSad álcool/drogas.",
        "CAPS I funciona em regime 24h com leitos; CAPSi atende idosos; CAPSad trata urgências clínicas.",
        "CAPS II destina-se exclusivamente a internações compulsórias judiciais de média permanência.",
        "CAPSi e CAPSad são clínicas privadas fechadas conveniadas que atuam fora da lógica territorial."
      ],
      correctIndex: 0,
      explanation: "Na RAPS, CAPS I e II diferem pelo porte populacional do município (funcionamento diurno); o CAPS III (e CAPSad III) opera 24 horas todos os dias com leitos breves de acolhimento noturno; o CAPSi atende crianças e adolescentes; e o CAPSad foca em álcool e outras drogas."
    },
    {
      id: "sae-problema-sus-10",
      difficulty: "medio",
      question: "Após esgotarem-se recursos extra-hospitalares, realiza-se uma internação psiquiátrica involuntária. Segundo o art. 8º da Lei nº 10.216/2001, qual obrigação legal deve ser cumprida?",
      options: [
        "Manter a admissão restrita ao prontuário interno da unidade para resguardar o sigilo familiar.",
        "Comunicar a internação ao Ministério Público Estadual em até 72 horas, bem como na ocasião da alta.",
        "Aguardar 30 dias de observação para emitir o primeiro laudo médico circunstanciado de admissão.",
        "Submeter a decisão de alta clínica exclusivamente à aprovação prévia da autoridade policial."
      ],
      correctIndex: 1,
      explanation: "Como salvaguarda contra internações arbitrárias ou cárcere privado, o art. 8º da Lei nº 10.216/2001 exige que o responsável técnico comunique a internação involuntária ao Ministério Público Estadual em até 72 horas, repetindo a comunicação obrigatória no momento da alta."
    },
    {
      id: "sae-problema-sus-11",
      difficulty: "medio",
      question: "Um homem de 64 anos passou 22 anos em um hospital psiquiátrico em desativação e perdeu os laços familiares. Qual dispositivo da RAPS assegura sua moradia na comunidade articulada ao CAPS?",
      options: [
        "A Unidade de Pronto Atendimento (UPA 24h) utilizada em caráter residencial contínuo.",
        "A comunidade terapêutica rural fechada mantida fora da malha urbana e sem visitas livres.",
        "O Serviço Residencial Terapêutico (SRT), casa inserida na cidade voltada à autonomia.",
        "O leito psiquiátrico de longa permanência instalado em hospital geral de alta complexidade."
      ],
      correctIndex: 2,
      explanation: "Os Serviços Residenciais Terapêuticos (SRTs) são moradias inseridas no espaço urbano — nunca mini-manicômios — destinadas a egressos de longas internações psiquiátricas sem suporte familiar, garantindo direito à habitação, cidadania e retaguarda do CAPS."
    },
    {
      id: "sae-problema-sus-12",
      difficulty: "medio",
      question: "No trabalho cotidiano de um CAPS ou UBS, como se estrutura o Projeto Terapêutico Singular (PTS)?",
      options: [
        "Como protocolo medicamentoso padronizado idêntico para todos os casos com o mesmo código CID.",
        "Como registro sigiloso preenchido unicamente pelo psiquiatra sem consulta à equipe ou família.",
        "Como contrato disciplinar que desliga o usuário do serviço caso falte às oficinas semanais.",
        "Como plano interdisciplinar pactuado com o sujeito em diagnóstico, metas, divisão e reavaliação."
      ],
      correctIndex: 3,
      explanation: "O PTS reconhece a singularidade de cada usuário, integrando saberes da equipe, família e território em quatro momentos dinâmicos — diagnóstico ampliado, definição de metas, divisão de responsabilidades (com técnico de referência) e reavaliação — sempre em cogestão com o sujeito."
    },
    {
      id: "sae-problema-sus-13",
      difficulty: "medio",
      question: "Uma psicóloga do CAPS realiza discussões de casos e atendimentos compartilhados regulares com médicos e enfermeiros da UBS. Qual metodologia de trabalho em rede é essa?",
      options: [
        "Apoio Matricial (matriciamento), unindo suporte assistencial e pedagógico em corresponsabilidade.",
        "Encaminhamento burocrático linear para transferir definitivamente casos da UBS ao CAPS.",
        "Triagem hospitalocêntrica destinada a selecionar usuários graves para internação prolongada.",
        "Auditoria administrativa externa para fiscalizar produtividade de consultas na Atenção Básica."
      ],
      correctIndex: 0,
      explanation: "Formulado por Gastão Wagner de Sousa Campos, o Apoio Matricial supera o encaminhamento que desresponsabiliza: combina retaguarda assistencial e troca técnico-pedagógica entre equipe de referência (UBS/ESF) e apoiadores especializados (CAPS/eMulti), ampliando a resolutividade."
    },
    {
      id: "sae-problema-sus-14",
      difficulty: "medio",
      question: "Nos CAPSad e Consultórios na Rua, qual princípio define a estratégia de Redução de Danos frente ao uso prejudicial de álcool e outras drogas?",
      options: [
        "Estimular o uso contínuo de substâncias psicoativas como expressão de autonomia individual.",
        "Cuidar e minimizar riscos físicos e sociais sem impor abstinência prévia como barreira de acesso.",
        "Condicionar o ingresso no acompanhamento psicológico à comprovação prévia de abstinência total.",
        "Priorizar a internação involuntária imediata de todos os usuários antes de ofertar cuidado aberto."
      ],
      correctIndex: 1,
      explanation: "A Redução de Danos é uma estratégia ética e baseada em evidências: não exclui a abstinência quando desejada e possível pelo sujeito, mas recusa torná-la pré-requisito excludente, priorizando vínculo, proteção à vida, dignidade e redução concreta de vulnerabilidades."
    },
    {
      id: "sae-problema-sus-15",
      difficulty: "medio",
      question: "Qual diretriz da Política Nacional de Humanização (PNH) busca deslocar o olhar exclusivo sobre a doença isolada para o sujeito concreto em sua história e território?",
      options: [
        "A clínica asilar protetiva fechada.",
        "O protocolo biomédico estritamente padronizado.",
        "A Clínica Ampliada, baseada em vínculo e autonomia.",
        "A triagem psicométrica classificatória isolada."
      ],
      correctIndex: 2,
      explanation: "A Clínica Ampliada (Campos; PNH/SUS) articula equipe multiprofissional, escuta qualificada, vínculo e compartilhamento de projetos terapêuticos para produzir saúde e ampliar a autonomia do sujeito — superando a redução da pessoa ao órgão doente ou ao sintoma."
    },
    {
      id: "sae-problema-sus-16",
      difficulty: "medio",
      question: "Dentro da Rede de Atenção Psicossocial (RAPS), qual é o papel específico dos Leitos de Saúde Mental em Hospital Geral?",
      options: [
        "Substituir os CAPS como espaço principal de convivência comunitária e moradia permanente.",
        "Reproduzir o isolamento prolongado dos antigos hospícios dentro de hospitais clínicos gerais.",
        "Acolher apenas pessoas sem transtorno psíquico em busca de repouso preventivo prolongado.",
        "Oferecer retaguarda breve em crises agudas ou comorbidades clínicas, integrada ao CAPS e UBS."
      ],
      correctIndex: 3,
      explanation: "Os leitos de saúde mental em Hospital Geral reduzem o estigma, garantem cuidado clínico-psíquico integrado durante crises agudas por curto período e mantêm comunicação constante com o CAPS e a UBS para assegurar o retorno seguro ao cuidado territorial."
    },
    {
      id: "sae-problema-sus-17",
      difficulty: "dificil",
      question: "Uma UBS encaminha ao CAPS II uma usuária em luto recente com tristeza e insônia leve, sem risco suicida, psicose ou perda grave de autonomia. À luz da RAPS e do matriciamento, qual conduta é mais coerente?",
      options: [
        "Discutir o caso em matriciamento e construir cuidado longitudinal na UBS, reservando o CAPS a graves.",
        "Admitir a usuária em regime intensivo diário no CAPS II e encerrar o vínculo com a equipe da UBS.",
        "Dispensar acolhimento na UBS e no CAPS por considerar que luto normativo não recebe cuidado no SUS.",
        "Indicar internação breve preventiva em hospital geral para evitar evolução para depressão grave."
      ],
      correctIndex: 0,
      explanation: "Na RAPS, a Atenção Básica (UBS/ESF apoiada por eMulti e matriciamento) é ordenadora do cuidado e resolve com qualidade sofrimentos comuns e situacionais, reservando os CAPS a transtornos graves/persistentes e crises — evitando filas e ruptura do vínculo comunitário."
    },
    {
      id: "sae-problema-sus-18",
      difficulty: "dificil",
      question: "Um juiz determina a internação psiquiátrica de um cidadão após grave crise com agressividade. Conforme a Lei nº 10.216/2001, como se classifica essa internação e qual papel cabe à RAPS?",
      options: [
        "Internação voluntária mediada, dispensando avaliação médica e articulação posterior com o CAPS.",
        "Internação compulsória; a equipe acompanha em rede, constrói PTS e articula alta segura oportuna.",
        "Internação involuntária simples, impedindo que a equipe técnica se manifeste sobre a alta clínica.",
        "Medida penal definitiva na qual a Psicologia fica impedida de manter vínculo com a família."
      ],
      correctIndex: 1,
      explanation: "Pelo art. 9º da Lei nº 10.216/2001, a internação determinada pela Justiça é a compulsória (distinta da involuntária, pedida por terceiro). Mesmo nesse caso, a equipe da RAPS mantém protagonismo clínico: elabora o PTS, evita cronificação asilar e articula a alta assistida no território."
    },
    {
      id: "sae-problema-sus-19",
      difficulty: "dificil",
      question: "Um homem em situação de rua usuário de crack recusa internação fechada, mas passa a ir ao CAPSad para tomar banho, cuidar de um ferimento e conversar com a psicóloga. Pela Redução de Danos, isso indica:",
      options: [
        "Fracasso do serviço por manter o uso da substância, justificando o desligamento administrativo.",
        "Desvio de finalidade assistencial, já que higiene básica não integra a clínica em saúde mental.",
        "Avanço terapêutico real: acolhimento de baixa exigência, garantia de direitos e construção de vínculo.",
        "Evidência de que apenas a internação compulsória produz adesão em pessoas em situação de rua."
      ],
      correctIndex: 2,
      explanation: "Na Redução de Danos e na Clínica Ampliada, o acolhimento de baixa exigência (sem impor abstinência como porta fechada) protege a saúde física, resgata dignidade e constrói o vínculo de confiança indispensável para pactuar metas graduais de cuidado."
    },
    {
      id: "sae-problema-sus-20",
      difficulty: "dificil",
      question: "Em um CAPS III, a equipe monta o PTS de uma usuária com esquizofrenia impondo horários rígidos e proibindo-a de estudar ou trabalhar, sem ouvi-la. Qual crítica da Reforma Psiquiátrica explica essa falha?",
      options: [
        "Trata-se de conduta protetiva recomendada para evitar sobrecarga decisória em quadros psicóticos.",
        "Trata-se apenas de falha burocrática de registro que não afeta os resultados da reabilitação.",
        "Trata-se de excesso de liberdade concedido à usuária antes da estabilização em leito hospitalar.",
        "Trata-se de captura tutelar do PTS, reproduzindo lógica manicomial mesmo em um serviço aberto."
      ],
      correctIndex: 3,
      explanation: "A Reforma Psiquiátrica (Amarante; Basaglia) alerta contra os 'manicômios mentais' dentro de serviços substitutivos: um PTS autêntico exige cogestão com o sujeito e valorização de seus projetos de vida (estudo, trabalho, moradia), jamais tutela tecnocrática unilateral."
    },
    {
      id: "sae-problema-sus-21",
      difficulty: "dificil",
      question: "Às 22h, um usuário acompanhado em CAPS III entra em crise psicótica aguda em casa com risco de autoagressão. Qual fluxo expressa o cuidado integrado da RAPS?",
      options: [
        "Acionar CAPS III 24h ou SAMU/UPA e eventual leito breve em Hospital Geral, articulado ao CAPS.",
        "Orientar a família a conter o usuário em casa até a consulta psiquiátrica agendada no mês seguinte.",
        "Recusar atendimento no SAMU e na UPA alegando que crises psíquicas são demanda apenas policial.",
        "Transferir o paciente diretamente para hospital psiquiátrico asilar distante sem avisar o CAPS."
      ],
      correctIndex: 0,
      explanation: "A atenção à crise na RAPS é corresponsabilidade de rede — articulando acolhimento noturno do CAPS III 24h, SAMU/UPA e, se clinicamente indicado, breve retaguarda em leito de Hospital Geral, mantendo vínculo contínuo com o técnico de referência para evitar ruptura territorial."
    },
    {
      id: "sae-problema-sus-22",
      difficulty: "dificil",
      question: "Na literatura da Reforma Psiquiátrica (Paulo Amarante; Franco Rotelli), qual é a diferença conceitual entre 'desospitalização' e 'desinstitucionalização'?",
      options: [
        "São sinônimos exatos voltados apenas à redução administrativa de custos com leitos psiquiátricos.",
        "Desospitalizar é só reduzir leitos; desinstitucionalizar constrói rede comunitária e nova cultura.",
        "Desinstitucionalizar significa extinguir serviços públicos de saúde mental deixando o cuidado à família.",
        "Desospitalizar cria residências terapêuticas; desinstitucionalizar reabre hospitais psiquiátricos."
      ],
      correctIndex: 1,
      explanation: "Amarante (2007) e Rotelli destacam que fechar leitos sem construir rede substitutiva (mera desospitalização) gera abandono e sobrecarga familiar; a desinstitucionalização exige implantar RAPS robusta (CAPS, SRT, De Volta para Casa) e transformar a cultura excludente em torno da loucura."
    },
    {
      id: "sae-problema-sus-23",
      difficulty: "dificil",
      question: "Um menino de 9 anos com histórico recente de violência doméstica chega ao CAPSi encaminhado pela escola exigindo 'laudo de TDAH e remédio urgente'. Qual manejo expressa a clínica ampliada?",
      options: [
        "Emitir o laudo de TDAH na triagem inicial e prescrever medicação para atender à demanda escolar.",
        "Devolver a criança à escola recusando escuta por considerar a agitação um tema só pedagógico.",
        "Fazer avaliação ampliada e articular escola, UBS, CRAS/CREAS e Conselho Tutelar sem medicalizar.",
        "Solicitar internação psiquiátrica prolongada para afastar a criança da escola até a adolescência."
      ],
      correctIndex: 2,
      explanation: "A atenção psicossocial infantojuvenil (CAPSi) recusa a medicalização simplista de sofrimentos produzidos por violência e instabilidade, realizando escuta singular e trabalho intersetorial com escola, Atenção Básica, SUAS (CRAS/CREAS) e Conselho Tutelar."
    },
    {
      id: "sae-problema-sus-24",
      difficulty: "dificil",
      question: "Como o princípio do Controle Social no SUS (Lei nº 8.142/1990) fortalece diretamente os objetivos da Luta Antimanicomial?",
      options: [
        "Ao concentrar deliberações sobre saúde mental exclusivamente nos gestores técnicos municipais.",
        "Ao impedir a participação de usuários de CAPS em assembleias sob alegação de incapacidade civil.",
        "Ao substituir o financiamento público estatal da RAPS por arrecadação voluntária comunitária.",
        "Ao assegurar 50% de usuários nos Conselhos e assembleias de CAPS, afirmando voz e cidadania."
      ],
      correctIndex: 3,
      explanation: "A Lei nº 8.142/1990 garante paridade de 50% para representantes dos usuários nos Conselhos e Conferências de Saúde. Somada às assembleias de usuários e familiares nos CAPS, essa participação afirma o protagonismo político e protege o cuidado em liberdade contra retrocessos asilares."
    }
  ];
})();
