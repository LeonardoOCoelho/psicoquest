(function () {
  if (typeof window === "undefined") return;
  window.PsicoQuest = window.PsicoQuest || {};
  var api = window.PsicoQuest.LibraryAPI;
  if (!api || typeof api.registerArea !== "function") return;

  /* =========================================================================
   * 1) PROCESSOS PSICOLÓGICOS BÁSICOS (ppb)
   * ========================================================================= */
  api.registerArea({
    id: "ppb",
    tagline: "A arquitetura experimental da mente: como percebemos, prestamos atenção, lembramos, aprendemos, decidimos e sentimos.",
    summary: "Os Processos Psicológicos Básicos (PPB) investigam as funções mentais fundamentais que sustentam toda a experiência humana, da captação sensorial inicial até o raciocínio complexo e a regulação emocional. Essa área abrange sensação, percepção, atenção, memória, aprendizagem, pensamento, linguagem, motivação, emoção, consciência e sono, oferecendo a gramática científica comum a praticamente todos os campos aplicados da Psicologia. Apoiada em experimentos controlados, modelos cognitivos e diálogo crescente com a neurociência, a disciplina explica por que frequentemente erramos em julgamentos cotidianos, esquecemos informações cruciais ou percebemos o mundo de maneira ativa e construtiva. Dominar os PPB permite ao estudante e ao profissional compreender tanto o funcionamento típico da mente quanto os mecanismos que se alteram em quadros clínicos, educacionais, organizacionais e forenses.",

    epistemology: {
      origin: "A constituição científica dos Processos Psicológicos Básicos remonta à segunda metade do século XIX, quando a filosofia da mente encontrou os métodos da fisiologia sensorial e da psicofísica. Em 1860, Gustav Fechner publicou 'Elemente der Psychophysik', formulando relações matemáticas entre a intensidade física de estímulos e a experiência subjetiva das sensações, a partir dos achados de Ernst Weber. O marco institucional decisivo ocorreu em 1879, quando Wilhelm Wundt fundou o primeiro laboratório de psicologia experimental na Universidade de Leipzig, na Alemanha, buscando decompor a consciência imediata em sensações e sentimentos por meio da introspecção treinada e da cronometria mental. Poucos anos depois, em 1885, Hermann Ebbinghaus publicou 'Sobre a Memória', provando que funções cognitivas superiores podiam ser quantificadas com rigor experimental ao medir a curva do esquecimento com sílabas sem sentido. Nos Estados Unidos, William James publicou 'Princípios de Psicologia' (1890), propondo uma leitura funcionalista da atenção, do fluxo de consciência, dos hábitos e das emoções. Na mesma transição de século, os psicólogos da Gestalt (Max Wertheimer, Wolfgang Köhler e Kurt Koffka) contestaram o elementarismo wundtiano a partir de 1912, demonstrando que a percepção organiza totalidades estruturadas em vez de somar sensações isoladas.",
      historicalContext: "Durante a primeira metade do século XX, o avanço do Behaviorismo nos Estados Unidos deslocou temporariamente o foco da psicologia experimental para o comportamento observável e as leis de aprendizagem, relegando processos mentais internos à chamada 'caixa-preta'. A partir da década de 1950, porém, uma convergência interdisciplinar envolvendo teoria da informação (Claude Shannon), computação (Alan Turing), linguística (Noam Chomsky) e ergonomia militar impulsionou a Revolução Cognitiva. Trabalhos fundacionais como o artigo de George Miller sobre a capacidade limitada da memória imediata (1956), o modelo de filtro atencional de Donald Broadbent (1958) e o livro 'Cognitive Psychology' de Ulric Neisser (1967) inauguraram o paradigma do processamento da informação. Nas décadas de 1970 e 1980, Alan Baddeley e Graham Hitch reformularam a memória de trabalho, Endel Tulving distinguiu memória episódica e semântica, Elizabeth Loftus revelou a maleabilidade reconstrutiva das lembranças e Daniel Kahneman e Amos Tversky desvendaram as heurísticas e vieses do julgamento humano. Desde os anos 1990 até o presente, a área integrou-se profundamente às neurociências cognitivas, à ciência computacional (modelos preditivos e bayesianos de percepção) e à psicologia ecológica, investigando cognição corporificada, emoção, sono e tomada de decisão em ambientes reais e digitais.",
      objectAndPurpose: "O objeto de estudo dos Processos Psicológicos Básicos são os mecanismos cognitivos, perceptivos, mnemônicos, motivacionais, afetivos e de consciência mediante os quais o organismo capta, seleciona, transforma, armazena e utiliza informações do ambiente interno e externo. Sua finalidade científica consiste em formular modelos explicativos testáveis sobre como essas funções operam em condições normais, sob sobrecarga, fadiga ou restrição de recursos. No plano prático, os PPB fundamentam intervenções baseadas em evidências na educação (como o efeito de testagem e a prática espaçada), na clínica (compreensão de vieses atencionais, memórias traumáticas e higiene do sono), no direito (limites da memória testemunhal) e no design de interfaces e segurança do trabalho. Em última instância, a área busca elucidar como a mente humana constrói modelos funcionais da realidade — simultaneamente poderosos e sistematicamente falíveis."
    },

    authors: [
      {
        name: "Wilhelm Wundt",
        period: "1832–1920",
        landmarkWorks: "Princípios de Psicologia Fisiológica (1874); Compêndio de Psicologia (1896); Psicologia dos Povos (1900–1920)",
        contribution: "Fundou o primeiro laboratório formal de psicologia experimental em Leipzig (1879), emancipando a psicologia da filosofia especulativa e da medicina fisiológica. Estruturou a pesquisa empírica de tempos de reação, atenção, percepção e sentimentos por meio de controle rigoroso de estímulos e introspecção experimental. Reconheceu ainda os limites do laboratório para fenômenos culturais e linguísticos complexos, desenvolvendo em paralelo a Völkerpsychologie (psicologia histórico-cultural dos povos)."
      },
      {
        name: "Hermann Ebbinghaus",
        period: "1850–1909",
        landmarkWorks: "Sobre a Memória: Uma Contribuição à Psicologia Experimental (1885)",
        contribution: "Foi o pioneiro na investigação experimental rigorosa de um processo mental superior — a memória — contrariando a crença de que apenas sensações elementares poderiam ser medidas em laboratório. Criou listas padronizadas de sílabas sem sentido para isolar associações prévias, quantificou a retenção pelo método da economia na reaprendizagem e descobriu a Curva do Esquecimento. Seus achados sobre efeito de espaçamento, superaprendizagem e posição serial permanecem pilares da psicologia cognitiva e da ciência da aprendizagem."
      },
      {
        name: "Alan Baddeley",
        period: "1934–presente",
        landmarkWorks: "Working Memory (1986); Working Memory, Thought, and Action (2007); artigo com Graham Hitch (1974) e revisão com Retentor Episódico (2000)",
        contribution: "Transformou a compreensão contemporânea da memória humana ao substituir o conceito de armazenador passivo de curto prazo pelo Modelo Multicomponente da Memória de Trabalho. Em parceria com Graham Hitch e em revisões posteriores, diferenciou o executivo central, a alça fonológica, o esboço visuoespacial e o retentor episódico como subsistemas que mantêm e manipulam informações ativamente. Sua teoria orienta pesquisas sobre compreensão leitora, raciocínio, aprendizagem escolar e reabilitação neuropsicológica."
      },
      {
        name: "Daniel Kahneman",
        period: "1934–2024",
        landmarkWorks: "Rápido e Devagar: Duas Formas de Pensar (2011); Judgment under Uncertainty (com Amos Tversky, 1974); Prospect Theory (com Amos Tversky, 1979)",
        contribution: "Em colaboração histórica com Amos Tversky, demonstrou que o julgamento e a tomada de decisão humanos desviam-se de forma previsível dos modelos clássicos de racionalidade econômica. Mapeou heurísticas mentais rápidas (como disponibilidade, representatividade e ancoragem), formulou a Teoria da Perspectiva (evidenciando a aversão à perda e o efeito de enquadramento) e popularizou a distinção entre Sistema 1 e Sistema 2. Seu trabalho lhe rendeu o Prêmio Nobel de Economia em 2002 e fundou a economia comportamental."
      },
      {
        name: "Elizabeth Loftus",
        period: "1944–presente",
        landmarkWorks: "Eyewitness Testimony (1979); Reconstruction of Automobile Destruction (com John Palmer, 1974); estudos sobre falsas memórias",
        contribution: "Revolucionou os estudos sobre memória episódica ao comprovar experimentalmente que recordar não equivale a reproduzir uma gravação fiel, mas a reconstruir ativamente o passado. Descreveu o efeito de desinformação, mostrando como perguntas sugestivas ou informações posteriores ao evento alteram detalhes — e até implantam memórias inteiramente falsas — com alta convicção subjetiva. Suas descobertas transformaram práticas forenses, protocolos de entrevista testemunhal e debates clínicos sobre memórias recuperadas."
      }
    ],

    deepConcepts: [
      {
        term: "Sensação, Psicofísica e Leis da Organização Perceptiva (Gestalt)",
        shortPlain: "Sensação é a captação física e transdução de estímulos pelos órgãos sensoriais; percepção é a interpretação ativa que o cérebro constrói sobre esses sinais. As leis da Gestalt mostram que o sistema visual organiza estímulos automaticamente em totalidades dotadas de sentido.",
        deepAnalysis: "O processamento sensorial inicia-se com a transdução: receptores especializados convertem energia física (luz, ondas sonoras, pressão mecânica ou moléculas químicas) em potenciais elétricos neurais. A psicofísica clássica quantificou essa interface por meio do limiar absoluto (intensidade mínima detectável em 50% das apresentações) e do limiar diferencial (menor diferença perceptível entre dois estímulos), regido pela Lei de Weber (a diferença perceptível é proporcional à magnitude do estímulo de base), pela Lei de Fechner e pela Lei de Potência de Stevens. Já a percepção combina fluxos bottom-up (guiados pelos dados sensoriais) e top-down (guiados por expectativas, contexto e memória prévia), garantindo constâncias perceptivas de tamanho, forma e cor mesmo quando a imagem na retina muda drasticamente. Contra a ideia de que percebemos 'átomos sensoriais' isolados, Max Wertheimer, Wolfgang Köhler e Kurt Koffka formularam na Psicologia da Gestalt o princípio da pregnância (Prägnanz): a mente tende a organizar o campo perceptivo na forma mais simples, estável e coerente possível. Esse princípio desdobra-se nas leis da figura-fundo (separar objeto principal do cenário), proximidade, semelhança, fechamento (completar lacunas mentais), boa continuidade e destino comum. Ilusões perceptivas como a de Müller-Lyer ou a sala de Ames não revelam 'defeitos' do olho, mas evidenciam as regras inferenciais que o cérebro aplica automaticamente para interpretar um mundo tridimensional.",
        clinicalOrPracticalIllustration: "Ao ler um texto com letras parcialmente borradas, as leis gestaltistas de fechamento e boa continuidade somadas ao processamento top-down permitem compreender a frase sem esforço consciente. Em contrapartida, no Transtorno de Ansiedade Social, expectativas top-down hipervigilantes levam a pessoa a interpretar uma expressão facial neutra na plateia como sinal inequívoco de reprovação."
      },
      {
        term: "Atenção Seletiva, Modelos de Filtro e Controle Cognitivo",
        shortPlain: "A atenção funciona como um sistema limitado de alocação de recursos mentais que seleciona informações relevantes e inibe distratores. Ela explica por que não conseguimos processar plenamente tudo o que entra pelos nossos sentidos ao mesmo tempo.",
        deepAnalysis: "A psicologia cognitiva diferencia modalidades complementares da atenção: seletiva (focar um estímulo ignorando concorrentes), sustentada ou vigilância (manter o foco ao longo do tempo), alternada (mudar o foco entre tarefas) e dividida (distribuir recursos simultaneamente entre demandas). O clássico fenômeno da festa (cocktail party effect), estudado por Colin Cherry em 1953 com tarefas de escuta dicótica, inspirou os primeiros modelos formais de seleção atencional. Donald Broadbent (1958) propôs o Modelo de Filtro Precoce, segundo o qual um gargalo descarta estímulos não atendidos antes da análise semântica, com base apenas em características físicas (tom de voz, localização). Contudo, ao observar que ouvimos o próprio nome vindo de uma conversa ignorada, Anne Treisman (1964) formulou a Teoria da Atenuação, propondo que o canal não atendido não é bloqueado totalmente, mas 'atenuado', permitindo que estímulos de baixo limiar subjetivo alcancem a consciência. Modelos posteriores incluíram a seleção tardia (Deutsch & Deutsch) e a Teoria da Carga Perceptiva de Nilli Lavie, mostrando que a profundidade da seleção varia conforme a exigência da tarefa principal. O efeito Stroop (dificuldade de nomear a cor da tinta quando a palavra escrita nomeia outra cor) ilustra a competição entre processamento automático e controle atencional executivo, enquanto experimentos de Daniel Simons e Christopher Chabris (1999) revelaram a cegueira por desatenção: quando focamos intensamente uma contagem, podemos deixar de ver até um 'gorila' atravessando o campo visual.",
        clinicalOrPracticalIllustration: "Usar o celular durante a condução de um veículo ilustra os limites reais da atenção dividida: mesmo com viva-voz, a carga cognitiva da conversa rouba recursos executivos e induz cegueira por desatenção a pedestres e sinais de trânsito. Na sala de aula, alternar notificações digitais durante a leitura fragmenta a codificação e derruba a retenção posterior."
      },
      {
        term: "Sistemas de Memória e Modelo Multicomponente da Memória de Trabalho (Baddeley & Hitch)",
        shortPlain: "A memória humana não é uma gaveta única, mas um conjunto de sistemas especializados (sensorial, de trabalho e de longo prazo declarativa e não declarativa). O modelo de Baddeley mostra como mantemos e manipulamos informações ativamente em tempo real.",
        deepAnalysis: "Em 1968, Richard Atkinson e Richard Shiffrin propuseram o modelo modal de três estágios: memória sensorial (registros icônico e ecoico de frações de segundo a poucos segundos), memória de curto prazo (capacidade limitada, originalmente estimada por George Miller em 7 ± 2 blocos e revisada por Nelson Cowan para cerca de 4 unidades de foco) e memória de longo prazo. Na década de 1970, Endel Tulving consolidou a divisão da memória de longo prazo explícita (declarativa) em episódica (eventos autobiográficos situados no tempo e espaço) e semântica (conhecimentos gerais, vocabulário e conceitos), distinguindo-as da memória implícita (não declarativa), que engloba habilidades motoras procedurais, condicionamento e priming. Em 1974, Alan Baddeley e Graham Hitch superaram a visão passiva da memória de curto prazo ao propor o Modelo Multicomponente da Memória de Trabalho, ampliado por Baddeley em 2000 para quatro componentes integrados. O executivo central coordena o controle atencional, inibe interferências e alterna estratégias; a alça fonológica mantém e recita informações verbais e acústicas (por meio do armazenador fonológico e da recapitulação subvocal); o esboço visuoespacial manipula imagens mentais e mapas espaciais; e o retentor episódico (episodic buffer, adicionado em 2000) integra informações multimodais em episódios coerentes ligados à memória de longo prazo. Além da estrutura, Fergus Craik e Robert Lockhart (1972) mostraram nos Níveis de Processamento que a codificação semântica profunda produz traços muito mais duradouros do que a repetição mecânica superficial.",
        clinicalOrPracticalIllustration: "Resolver uma conta mental de multiplicação exige a alça fonológica para segurar números intermediários, o esboço visuoespacial para alinhá-los mentalmente e o executivo central para coordenar as etapas. No estudo universitário, revisar ativamente explicando um conceito com as próprias palavras (codificação profunda e efeito de testagem de Roediger & Karpicke) produz retenção muito superior a reler grifos passivamente."
      },
      {
        term: "Esquecimento, Caráter Reconstrutivo e Falsas Memórias (Ebbinghaus, Bartlett & Loftus)",
        shortPlain: "Esquecemos rapidamente informações sem consolidação devido a interferências e falhas de pistas de recuperação, não apenas pela passagem do tempo. Além disso, cada recordação reconstrói a lembrança a partir de esquemas mentais, abrindo espaço para distorções e falsas memórias.",
        deepAnalysis: "Hermann Ebbinghaus (1885) demonstrou na Curva do Esquecimento que a perda de material recém-aprendido é abrupta nas primeiras horas e se estabiliza gradualmente, podendo ser drasticamente atenuada pela prática espaçada em vez do estudo concentrado de véspera. A psicologia cognitiva identifica múltiplos mecanismos de esquecimento: falha na codificação (por desatenção inicial), decaimento do traço, interferência proativa (memórias antigas atrapalham a aprendizagem de novas), interferência retroativa (informações novas sobrescrevem ou perturbam lembranças anteriores) e falha de recuperação por ausência de pistas compatíveis — princípio da especificidade da codificação de Tulving (memória dependente de contexto e de estado). Em 1932, Frederic Bartlett, no clássico estudo 'A Guerra dos Fantasmas', provou que a memória é profundamente reconstrutiva: ao recontar uma história culturalmente pouco familiar, os participantes a encurtavam e a remodelavam conforme seus próprios esquemas culturais. Décadas depois, Elizabeth Loftus demonstrou experimentalmente o efeito de desinformação: no estudo com John Palmer (1974), perguntar a que velocidade os carros 'esmagaram-se' em vez de 'encostaram' levou testemunhas a estimar velocidades maiores e até a relatar falsamente vidros quebrados inexistentes no vídeo. Somam-se a isso os erros de monitoramento da fonte (confundir se algo foi vivido, sonhado ou ouvido de terceiros) e o paradigma DRM (Deese-Roediger-McDermott), que induz falsas lembranças confiantes de palavras semanticamente associadas nunca apresentadas.",
        clinicalOrPracticalIllustration: "Em investigações policiais ou audiências judiciais, perguntas indutivas feitas repetidamente a uma testemunha podem contaminar de forma irreversível sua lembrança original do rosto de um suspeito. Na clínica, compreender a natureza reconstrutiva da memória evita práticas sugestivas indevidas e sustenta o trabalho ético com narrativas autobiográficas."
      },
      {
        term: "Pensamento Dual (Sistema 1 e Sistema 2), Heurísticas e Vieses Cognitivos (Kahneman & Tversky)",
        shortPlain: "A mente humana opera com dois modos complementares: o Sistema 1 (rápido, intuitivo e automático) e o Sistema 2 (lento, analítico e esforçado). Para economizar energia mental, usamos atalhos chamados heurísticas, que funcionam bem na rotina, mas geram vieses sistemáticos sob incerteza.",
        deepAnalysis: "As teorias de processamento dual, popularizadas por Daniel Kahneman em 'Rápido e Devagar' (2011) a partir de décadas de pesquisa com Amos Tversky, descrevem a cognição de julgamento por meio da interação entre dois modos funcionais. O Sistema 1 opera de forma automática, rápida, paralela e sem esforço consciente, gerando impressões, associações e intuições; o Sistema 2 mobiliza atenção deliberada e memória de trabalho para cálculos complexos, checagem lógica e autocontrole, mas tende à 'preguiça cognitiva' e frequentemente apenas racionaliza conclusões geradas pelo Sistema 1. No artigo seminal de 1974 na revista 'Science', Tversky e Kahneman identificaram três heurísticas centrais: disponibilidade (julgar a probabilidade de um evento pela facilidade com que exemplos vêm à mente, como superestimar acidentes aéreos após notícias dramáticas), representatividade (classificar algo pela semelhança com um estereótipo ignorando taxas-base estatísticas, origem da falácia da conjunção no famoso 'problema de Linda') e ancoragem e ajuste (deixar estimativas numéricas serem puxadas por valores iniciais arbitrários). Em 1979, a Teoria da Perspectiva demonstrou que as decisões sob risco são avaliadas em relação a um ponto de referência e que perdas pesam psicologicamente cerca de duas vezes mais do que ganhos equivalentes (aversão à perda), tornando escolhas vulneráveis ao efeito de enquadramento (framing: reagir diferentemente a '90% de sobrevida' versus '10% de mortalidade'). Embora autores como Gerd Gigerenzer destaquem que heurísticas rápidas e frugais podem ser ecologicamente adaptativas, reconhecer seus pontos cegos — como o viés de confirmação e o excesso de confiança — é essencial ao raciocínio crítico.",
        clinicalOrPracticalIllustration: "Um médico ou psicólogo que avalia apenas casos graves recentemente atendidos pode superestimar a prevalência de um diagnóstico raro por heurística da disponibilidade, ou buscar na entrevista apenas perguntas que confirmem sua hipótese inicial (viés de confirmação). Usar checklists estruturados e considerar taxas-base epidemiológicas ativa o Sistema 2 para reduzir erros de julgamento."
      },
      {
        term: "Teorias da Emoção, Motivação (Autodeterminação) e Arquitetura do Sono",
        shortPlain: "Emoções articulam respostas fisiológicas, avaliações cognitivas e expressões comportamentais que orientam a sobrevivência e a vida social, enquanto a motivação direciona e sustenta metas. O sono, longe de ser passivo, executa consolidação mnemônica e recalibração emocional vitais.",
        deepAnalysis: "O estudo científico das emoções evoluiu por debates clássicos sobre a relação entre corpo e mente: a teoria de James-Lange propôs que percebemos primeiro a reação fisiológica periférica e a interpretamos como emoção ('sentimos medo porque trememos'); Walter Cannon e Philip Bard contestaram essa sequência demonstrando que respostas fisiológicas são lentas e semelhantes entre emoções distintas, propondo disparo simultâneo talâmico-cortical; Stanley Schachter e Jerome Singer (1962) formularam a Teoria dos Dois Fatores, segundo a qual a emoção resulta de ativação fisiológica combinada a um rótulo cognitivo fornecido pelo contexto; e Richard Lazarus enfatizou o papel determinante da avaliação cognitiva (appraisal) primária e secundária. Paul Ekman investigou padrões transculturais de expressões faciais de emoções básicas (alegria, tristeza, medo, raiva, nojo e surpresa), hoje debatidos pela Teoria da Emoção Construída de Lisa Feldman Barrett, que enfatiza predição cerebral e categorização conceitual-cultural. No campo da motivação, Edward Deci e Richard Ryan formularam a Teoria da Autodeterminação (SDT), diferenciando motivação extrínseca e intrínseca e demonstrando que o engajamento sustentável depende da satisfação de três necessidades psicológicas básicas: autonomia, competência e pertencimento. Por fim, os estudos contemporâneos sobre consciência e ritmos circadianos (regulados pelo núcleo supraquiasmático e pela melatonina) revelam que o sono alterna ciclos de cerca de 90 minutos entre sono NREM (estágios N1, N2 com fusos de sono e N3 de ondas lentas, crucial para restauração física e consolidação declarativa) e sono REM (movimentos oculares rápidos, sonhos vívidos, atonia muscular e integração emocional e criativa).",
        clinicalOrPracticalIllustration: "Um estudante que vira a noite antes de uma prova prejudica drasticamente a consolidação sináptica dependente do sono NREM profundo e reduz o controle pré-frontal sobre a amígdala no dia seguinte, elevando ansiedade e lapsos atencionais. Da mesma forma, ambientes educacionais que oferecem escolha e feedback construtivo fortalecem autonomia e competência, elevando a motivação intrínseca."
      }
    ],

    methodology: {
      settingAndStance: "A investigação em Processos Psicológicos Básicos ocorre prioritariamente em laboratórios de psicologia experimental, laboratórios de cognição e sono e contextos ecológicos controlados (como simuladores, salas de aula e ambientes digitais). O pesquisador adota uma postura empirista rigorosa, operacionalizando construtos mentais invisíveis por meio de indicadores mensuráveis — como tempos de reação em milissegundos, taxas de acertos e falsos alarmes (Teoria da Detecção de Sinais), rastreamento ocular e curvas de aprendizagem. Busca-se isolar variáveis independentes, controlar fatores confundidores e testar previsões derivadas de modelos teóricos concorrentes. Contemporaneamente, a área combina experimentos comportamentais com medidas psicofisiológicas e neuroimagem para validar tanto o desempenho observável quanto os mecanismos subjacentes.",
      coreTechniques: [
        {
          name: "Cronometria Mental e Paradigmas Experimentais (Stroop, Posner, Escuta Dicótica)",
          howItWorks: "Mede diferenças de latência de resposta (em milissegundos) e taxas de erro entre condições congruentes e incongruentes para inferir etapas de processamento, competição atencional e automatismo cognitivo. Permite testar diretamente modelos de seleção precoce, atenuação, acesso lexical e controle executivo."
        },
        {
          name: "Métodos Psicofísicos e Teoria da Detecção de Sinais (TDS)",
          howItWorks: "Avalia limiares sensoriais pelos métodos dos limites, estímulos constantes e ajuste, enquanto a TDS separa matematicamente a sensibilidade perceptual real do observador (d') do seu critério subjetivo de resposta (tendência conservadora ou liberal frente a ruído e incerteza)."
        },
        {
          name: "Paradigmas de Memória, Prática Espaçada e Efeito de Testagem",
          howItWorks: "Emprega tarefas de recordação livre, recordação com pistas, reconhecimento, interferência e listas associativas (como o paradigma DRM) para mapear codificação, consolidação e recuperação. Em aplicações educacionais, estrutura ciclos de recuperação ativa (retrieval practice) e revisão espaçada para maximizar retenção de longo prazo."
        },
        {
          name: "Rastreamento Ocular (Eye-Tracking), Psicofisiologia e Polissonografia",
          howItWorks: "Registra fixações visuais, sacadas e dilatação pupilar para acompanhar a alocação atencional e a carga cognitiva em tempo real, sem depender apenas de autorrelato retrospectivo. Em pesquisas de emoção e sono, integra condutância da pele, variabilidade cardíaca e polissonografia (EEG/EOG/EMG) para mapear ativação afetiva e fases NREM/REM."
        }
      ],
      ethicalBoundaries: "A pesquisa e a aplicação dos Processos Psicológicos Básicos exigem rigorosa adesão ética para evitar a desumanização do sujeito experimental e o uso manipulativo de vieses cognitivos. Todo experimento com seres humanos deve passar por Comitê de Ética em Pesquisa, assegurar consentimento livre e esclarecido e, quando o protocolo exigir omissão temporária de hipóteses para preservar a validade (como em estudos sobre falsas memórias ou cegueira por desatenção), garantir esclarecimento integral posterior (debriefing) e proteção contra desconforto psicológico. No campo aplicado (marketing, interfaces digitais, direito e educação), o psicólogo não pode utilizar conhecimentos sobre heurísticas, atenção ou persuasão para induzir práticas abusivas, enganosas ou que violem a autonomia e a dignidade humana."
    },

    branches: [
      { name: "Sensação & Percepção", desc: "Transdução sensorial, psicofísica (Weber-Fechner), constâncias perceptivas, bottom-up/top-down e leis da Gestalt.", levelId: "ppb-teoria-sensopercepcao-atencao" },
      { name: "Atenção & Controle Cognitivo", desc: "Modalidades atencionais, modelos de filtro (Broadbent, Treisman), carga perceptiva, efeito Stroop e cegueira por desatenção.", levelId: "ppb-teoria-atencao" },
      { name: "Sistemas de Memória & Esquecimento", desc: "Atkinson-Shiffrin, Modelo Multicomponente de Baddeley & Hitch, Tulving, curva de Ebbinghaus e consolidação.", levelId: "ppb-teoria-memoria-aprendizagem" },
      { name: "Processos de Aprendizagem", desc: "Habituação, sensibilização, aprendizagem latente (Tolman), insight (Köhler), transferência e prática espaçada.", levelId: "ppb-teoria-aprendizagem" },
      { name: "Pensamento, Linguagem & Inteligência", desc: "Sistema 1 e 2, heurísticas e vieses (Kahneman & Tversky), resolução de problemas, linguagem e modelos de inteligência.", levelId: "ppb-teoria-pensamento-linguagem" },
      { name: "Motivação & Emoção", desc: "Teorias da emoção (James-Lange, Cannon-Bard, Schachter-Singer, Lazarus, Ekman) e Teoria da Autodeterminação (Deci & Ryan).", levelId: "ppb-teoria-motivacao-emocao" },
      { name: "Vieses Cognitivos & Falsas Memórias", desc: "Efeito de desinformação (Elizabeth Loftus), ilusões perceptivas, falácias probabilísticas e implicações forenses e clínicas.", levelId: "ppb-problema-vieses-esquecimento" },
      { name: "Sono, Ritmos Circadianos & Consciência", desc: "Arquitetura NREM/REM, privação de sono, higiene do sono, consolidação de memórias e níveis de consciência.", levelId: "ppb-problema-sono-consciencia" }
    ],

    everydayExample: {
      title: "Por que esquecemos onde deixamos a chave e caímos em 'promoções imperdíveis'?",
      scenario: "Após um dia exaustivo e duas noites dormindo apenas 5 horas, Camila chega em casa conversando por mensagem de voz, larga as chaves em uma prateleira incomum e depois compra online um produto de R$ 299 apenas porque o site exibia 'De R$ 699 por R$ 299 — últimas 2 unidades!'.",
      breakdown: [
        "Atenção dividida e falha de codificação: ao chegar mexendo no celular, a atenção executiva de Camila estava alocada na conversa, impedindo a codificação episódica do local onde colocou a chave.",
        "Privação de sono e queda do controle executivo: dormir 5 horas por noite reduz a eficiência do córtex pré-frontal (Sistema 2), aumentando impulsividade e lapsos de memória operacional.",
        "Heurística de ancoragem e escassez: o preço riscado de R$ 699 funcionou como âncora numérica para o Sistema 1, fazendo R$ 299 parecer um ganho imperdível mesmo sem avaliação real de necessidade.",
        "Aversão à perda e enquadramento: o aviso de 'últimas 2 unidades' ativou o medo de perder uma oportunidade, acelerando a decisão intuitiva antes da checagem deliberada."
      ]
    },

    clinicalView: {
      title: "Aplicações Práticas dos PPB na Psicologia",
      items: [
        {
          label: "Psicologia Clínica & Saúde",
          text: "Explica vieses atencionais para ameaças na ansiedade, memória autobiográfica supergeneralizada na depressão, distorções interpretativas e o papel da privação de sono na desregulação emocional."
        },
        {
          label: "Educação & Ciência da Aprendizagem",
          text: "Substitui hábitos ineficientes (como reler e sublinhar passivamente) por estratégias validadas experimentalmente: efeito de testagem, prática espaçada, intercalação de temas e gestão da carga cognitiva."
        },
        {
          label: "Direito, Ergonomia & Tecnologia",
          text: "Fundamenta protocolos de entrevista cognitiva não sugestiva para testemunhas, orienta o desenho seguro de cabines, alertas e interfaces digitais e ajuda a mitigar vieses decisórios em equipes."
        }
      ]
    },

    myths: [
      {
        myth: "Usamos apenas 10% da nossa mente ou da nossa capacidade cerebral.",
        reality: "Trata-se de um neuromito sem qualquer respaldo científico. Estudos comportamentais e de neuroimagem mostram que tarefas cotidianas simples recrutam redes distribuídas amplas em ambos os hemisférios ao longo do dia."
      },
      {
        myth: "Uma memória muito vívida e cheia de confiança é garantia de que o fato aconteceu exatamente assim.",
        reality: "As pesquisas de Elizabeth Loftus e outros cientistas cognitivos provam que a correlação entre confiança subjetiva e precisão factual é limitada: memórias emocionais ou contaminadas por sugestões podem ser extremamente vívidas e, ainda assim, conter distorções graves."
      },
      {
        myth: "Pessoas mais jovens conseguem fazer várias tarefas cognitivas complexas ao mesmo tempo sem perder desempenho (multitarefa perfeita).",
        reality: "O que chamamos de multitarefa em tarefas que exigem controle executivo é, na verdade, alternância rápida de atenção (task switching), que gera custos de tempo, eleva taxas de erro e prejudica a consolidação da memória."
      }
    ],

    critiquesAndDebates: "Um dos debates mais vigorosos nos Processos Psicológicos Básicos diz respeito à validade ecológica dos experimentos laboratoriais: críticas oriundas da psicologia ecológica (como James Gibson e Ulric Neisser) alertam que tarefas artificiais com sílabas sem sentido ou flashes em telas escuras nem sempre capturam a cognição situada em contextos reais e culturais. Outro ponto central envolve o viés amostral WEIRD (participantes majoritariamente ocidentais, escolarizados, industrializados, ricos e democráticos — Henrich, Heine & Norenzayan, 2010), que questiona a universalidade imediata de achados sobre percepção visual, emoção e tomada de decisão. Há também intensas controvérsias entre o programa de Heurísticas e Vieses de Kahneman e Tversky (que enfatiza erros sistemáticos) e a abordagem da Racionalidade Ecológica de Gerd Gigerenzer (que defende a eficiência adaptativa das heurísticas em ambientes incertos). No campo das emoções, o modelo das emoções básicas universais de Paul Ekman enfrenta o desafio construtivista de Lisa Feldman Barrett, que sustenta que emoções não possuem 'impressões digitais' biológicas fixas, mas são construídas dinamicamente pelo cérebro preditivo. Por fim, a crise de replicação da década de 2010 impulsionou forte autocrítica em áreas como priming social e depleção do ego, fortalecendo exigências de pré-registro, amostras maiores e modelos computacionais mais precisos.",

    studyQuestions: [
      "Como o Modelo Multicomponente da Memória de Trabalho de Baddeley e Hitch (1974/2000) supera a visão clássica de memória de curto prazo de Atkinson e Shiffrin?",
      "De que maneira as leis gestaltistas da percepção e o processamento top-down explicam por que duas pessoas diante do mesmo estímulo podem interpretá-lo de formas diferentes?",
      "Como as heurísticas de disponibilidade, representatividade e ancoragem (Kahneman & Tversky) e o efeito de desinformação (Loftus) podem afetar decisões clínicas, educacionais ou judiciais?"
    ],

    references: {
      books: [
        "Baddeley, A., Eysenck, M. W., & Anderson, M. C. (2020). Memory (3rd ed.). Routledge.",
        "Ebbinghaus, H. (1913). Memory: A contribution to experimental psychology (H. A. Ruger & C. E. Bussenius, Trans.). Teachers College, Columbia University. (Obra original publicada em 1885)",
        "Gazzaniga, M., Heatherton, T., & Halpern, D. (2018). Ciência psicológica (5ª ed.). Artmed.",
        "Kahneman, D. (2012). Rápido e devagar: Duas formas de pensar (C. A. L. Ribeiro, Trad.). Objetiva. (Obra original publicada em 2011)",
        "Sternberg, R. J., & Sternberg, K. (2017). Psicologia cognitiva (7ª ed.). Cengage Learning."
      ],
      articles: [
        "Baddeley, A. (2000). The episodic buffer: A new component of working memory? Trends in Cognitive Sciences, 4(11), 417–423.",
        "Roediger, H. L., III, & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.",
        "Simons, D. J., & Chabris, C. F. (1999). Gorillas in our midst: Sustained inattentional blindness for dynamic events. Perception, 28(9), 1059–1074.",
        "Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. Science, 185(4157), 1124–1131."
      ]
    }
  });

  /* =========================================================================
   * 2) PSICOLOGIA DO DESENVOLVIMENTO & CICLO VITAL (desenvolvimento)
   * ========================================================================= */
  api.registerArea({
    id: "desenvolvimento",
    tagline: "Continuidade, transformação e plasticidade da concepção à velhice: cognição, afetividade, vínculos e contextos socioculturais.",
    summary: "A Psicologia do Desenvolvimento estuda cientificamente os padrões de mudança e estabilidade que atravessam todo o ciclo vital humano, desde a concepção e o período pré-natal até o envelhecimento tardio e a finitude. Longe de restringir-se à infância, o paradigma contemporâneo do ciclo vital — sistematizado por Paul Baltes e consolidado no clássico manual 'Desenvolvimento Humano' de Diane Papalia e Gabriela Martorell — articula de modo indissociável três domínios (físico, cognitivo e psicossocial) ao longo de oito períodos evolutivos. A disciplina integra grandes matrizes teóricas complementares, incluindo a Epistemologia Genética de Jean Piaget, o sociointeracionismo histórico-cultural de Lev Vygotsky, os oito estágios psicossociais de Erik Erikson, a Teoria do Apego de John Bowlby e Mary Ainsworth, a psicogenética afetivo-motora de Henri Wallon e o Modelo Bioecológico de Urie Bronfenbrenner. Compreender essas trajetórias capacita psicólogos clínicos, escolares, hospitalares e de políticas públicas a promover saúde, reconhecer sinais precoces de risco e respeitar a diversidade cultural sem patologizar singularidades.",

    epistemology: {
      origin: "As raízes modernas da Psicologia do Desenvolvimento emergiram no final do século XIX sob forte impacto da teoria evolutiva de Charles Darwin, que em 1877 publicou um diário observacional do desenvolvimento inicial de seu próprio filho. Em 1882, Wilhelm Preyer publicou 'A Mente da Criança', considerado um dos primeiros estudos sistemáticos de desenvolvimento infantil, enquanto G. Stanley Hall fundou nos Estados Unidos o movimento de estudo da criança e publicou sua obra pioneira sobre a adolescência em 1904. No início do século XX, Alfred Binet e Théodore Simon (1905) criaram escalas voltadas à escolarização infantil, e Arnold Gesell mapeou normas maturacionais de bebês por meio de filmagens padronizadas. Entre as décadas de 1920 e 1930, três gigantes europeus revolucionaram o campo ao superar a visão passiva da criança: Jean Piaget iniciou suas investigações clínicas sobre o pensamento infantil na Suíça; Lev Vygotsky formulou na União Soviética a psicologia histórico-cultural da mediação simbólica; e Henri Wallon articulou na França o desenvolvimento da pessoa completa a partir da emoção, da motricidade e do meio social. Em meados do século XX, Erik Erikson (1950) ampliou radicalmente o horizonte temporal da área ao propor crises psicossociais que prosseguem durante toda a vida adulta e a velhice.",
      historicalContext: "Durante boa parte do século XX, o campo foi polarizado por debates clássicos — inato versus adquirido (nature vs. nurture), desenvolvimento contínuo versus descontínuo em estágios e papel ativo versus passivo do sujeito —, refletidos no confronto entre modelos maturacionais, behavioristas, psicanalíticos e construtivistas. Entre as décadas de 1950 e 1970, John Bowlby e Mary Ainsworth transformaram a compreensão dos vínculos precoces ao unir etologia e clínica na Teoria do Apego, demonstrando que a segurança afetiva é uma necessidade biológica primária e não mero subproduto da alimentação. Em 1979, Urie Bronfenbrenner lançou 'A Ecologia do Desenvolvimento Humano', rompendo com estudos descontextualizados de laboratório e demonstrando que o sujeito se desenvolve na interação dinâmica com múltiplos sistemas ambientais. Paralelamente, Paul Baltes (1987) e colaboradores alemães e norte-americanos consolidaram a Psicologia do Desenvolvimento do Ciclo Vital (Life-Span), provando que desenvolvimento implica ganhos e perdas em todas as idades e mantendo foco científico na meia-idade e na velhice. Na virada do século XXI, Jeffrey Arnett (2000) caracterizou a adultez emergente nas sociedades contemporâneas, a neurociência do desenvolvimento esclareceu a maturação prolongada do córtex pré-frontal na adolescência, e a obra 'Desenvolvimento Humano' de Diane Papalia e Gabriela Martorell consagrou-se como síntese internacional de referência ao integrar pesquisa empírica longitudinal, diversidade sociocultural e abordagem do ciclo vital completo.",
      objectAndPurpose: "O objeto de estudo da Psicologia do Desenvolvimento são os processos de continuidade, mudança, reorganização estrutural e adaptação que ocorrem nos domínios físico, cognitivo e psicossocial ao longo de toda a existência humana. Seu propósito científico é descrever trajetórias típicas e atípicas, explicar os mecanismos biológicos, relacionais e histórico-culturais que produzem essas transformações e identificar fatores de risco e de proteção que modulam a resiliência. Na prática profissional, esse conhecimento orienta o acompanhamento pré-natal e pediátrico, a educação infantil e escolar, o apoio à construção identitária na adolescência, as transições da vida adulta e a promoção do envelhecimento ativo e digno. Mais do que classificar pessoas por faixas etárias rígidas, a disciplina busca oferecer parâmetros compreensivos para potencializar o florescimento humano em cada contexto."
    },

    authors: [
      {
        name: "Jean Piaget",
        period: "1896–1980",
        landmarkWorks: "O Nascimento da Inteligência na Criança (1936); A Construção do Real na Criança (1937); A Epistemologia Genética (1970); A Equilibração das Estruturas Cognitivas (1975)",
        contribution: "Biólogo e epistemólogo suíço, fundou a Epistemologia Genética investigando como o ser humano passa de estados de menor conhecimento para estados de conhecimento mais complexo. Demonstrou que a criança é um sujeito epistêmico ativo que constrói estruturas lógicas por meio da interação com objetos e pessoas, via assimilação, acomodação e equilibração majorante. Sua teoria dos quatro estágios cognitivos transformou profundamente a psicologia cognitiva e a pedagogia contemporânea."
      },
      {
        name: "Lev Semenovich Vygotsky",
        period: "1896–1934",
        landmarkWorks: "Pensamento e Linguagem (1934); A Formação Social da Mente (1978, organização póstuma); Psicologia Pedagógica (1926)",
        contribution: "Principal expoente da psicologia histórico-cultural, sustentou que as funções psicológicas superiores (memória voluntária, atenção controlada, pensamento abstrato) têm origem social antes de tornarem-se individuais. Introduziu os conceitos fundamentais de mediação por instrumentos e signos, internalização da linguagem (da fala social à fala privada e interior) e Zona de Desenvolvimento Proximal (ZDP). Ao contrário da visão de que a maturação precede sempre o aprendizado, mostrou que o bom ensino adianta-se ao desenvolvimento e o impulsiona."
      },
      {
        name: "Erik Homburger Erikson",
        period: "1902–1994",
        landmarkWorks: "Infância e Sociedade (1950); Identidade, Juventude e Crise (1968); O Ciclo de Vida Completo (1982)",
        contribution: "Psicanalista de formação que deslocou a ênfase exclusiva da sexualidade infantil para a interação contínua entre o ego, a cultura e a história social. Formulou a teoria epigenética dos oito estágios psicossociais do ciclo vital, na qual cada fase apresenta uma crise normativa cujo equilíbrio saudável gera uma virtude básica (como esperança, competência, fidelidade, cuidado e sabedoria). Seu conceito de moratória psicossocial e identidade na adolescência inaugurou toda uma tradição de pesquisa, aprofundada posteriormente por James Marcia."
      },
      {
        name: "John Bowlby & Mary Ainsworth",
        period: "1907–1990 (Bowlby) / 1913–1999 (Ainsworth)",
        landmarkWorks: "Apego e Perda — Vols. 1, 2 e 3 (Bowlby, 1969–1980); Patterns of Attachment (Ainsworth, Blehar, Waters & Wall, 1978)",
        contribution: "Integraram psicanálise, etologia, teoria dos sistemas e observação empírica para formular a Teoria do Apego. Bowlby demonstrou que o bebê nasce predisposto a formar vínculos afetivos seletivos para garantir proteção e que essas experiências precoces moldam Modelos Internos de Funcionamento sobre si e sobre os outros. Ainsworth conferiu rigor empírico à teoria por meio de estudos longitudinais em Uganda e Baltimore e do paradigma da Situação Estranha, estabelecendo o conceito de base segura e os padrões de apego seguro, evitativo e ambivalente."
      },
      {
        name: "Paul Baltes, Urie Bronfenbrenner & Diane Papalia / Gabriela Martorell",
        period: "Baltes (1939–2006); Bronfenbrenner (1917–2005); Papalia & Martorell (contemporâneas)",
        landmarkWorks: "Theoretical Propositions of Life-Span Developmental Psychology (Baltes, 1987); A Ecologia do Desenvolvimento Humano (Bronfenbrenner, 1979); Desenvolvimento Humano (Papalia & Martorell, 14ª ed., 2022)",
        contribution: "Consolidaram a arquitetura científica contemporânea do desenvolvimento ao longo de toda a vida. Baltes formulou os sete princípios da abordagem do ciclo vital e o Modelo SOC (Seleção, Otimização e Compensação); Bronfenbrenner articulou o Modelo Bioecológico integrando contextos proximais, culturais e históricos; e Diane Papalia, em parceria com Gabriela Martorell (e anteriormente Sally Olds e Ruth Feldman), construiu o manual universitário de referência mundial que organiza todos os achados clássicos e modernos nos três domínios e oito períodos do ciclo vital."
      }
    ],

    deepConcepts: [
      {
        term: "Epistemologia Genética: Equilibração e os 4 Estágios Cognitivos (Jean Piaget)",
        shortPlain: "Para Piaget, o desenvolvimento cognitivo ocorre pela construção ativa de esquemas mentais mediante assimilação, acomodação e equilibração. Esse processo avança por quatro estágios sequenciais que transformam qualitativamente a forma como compreendemos a realidade.",
        deepAnalysis: "Na Epistemologia Genética de Jean Piaget (1970/1975), a inteligência é uma forma superior de adaptação biológica e psicológica baseada na organização contínua de esquemas (padrões organizados de ação ou pensamento). Diante de um evento novo, o sujeito aplica a assimilação (incorpora a novidade a esquemas já existentes) e, quando ocorre conflito cognitivo ou desequilíbrio, ativa a acomodação (modifica seus esquemas ou cria novos para responder às exigências do objeto). O motor central desse progresso é a equilibração majorante, autorregulação que produz estruturas progressivamente mais abrangentes e reversíveis. Esse percurso atravessa quatro estágios invariantes em ordem, embora flexíveis em ritmo: (1) Sensório-Motor (0–2 anos), em que o bebê coordena percepções e ações motoras, passa por reações circulares e conquista a permanência do objeto e a representação mental inicial; (2) Pré-Operatório (2–7 anos), marcado pela explosão da função simbólica (linguagem, faz de conta e desenho), mas ainda caracterizado por egocentrismo cognitivo, centração, animismo e ausência de conservação; (3) Operatório Concreto (7–11 anos), quando a criança domina operações lógicas reversíveis aplicadas a situações tangíveis, conquistando conservação de massa/líquido/número, classificação hierárquica, seriação e inferência transitiva; e (4) Operatório Formal (a partir de ~11–12 anos), que inaugura o raciocínio abstrato, hipotético-dedutivo e combinatório, capaz de operar sobre proposições e possibilidades ideais.",
        clinicalOrPracticalIllustration: "Se uma criança de 4 anos vê a mesma água passar de um copo baixo e largo para um copo alto e estreito e afirma que agora há 'mais água', ela não está 'desatenta': demonstra a centração típica do estágio pré-operatório. Na escola, ensinar frações ou ciências respeitando a necessidade de manipulação concreta na Terceira Infância evita bloqueios de aprendizagem e frustração."
      },
      {
        term: "Mediação Simbólica, Linguagem e Zona de Desenvolvimento Proximal (Lev Vygotsky)",
        shortPlain: "Vygotsky propôs que o desenvolvimento humano nasce nas interações sociais e na cultura, sendo mediado por instrumentos e signos como a linguagem. A Zona de Desenvolvimento Proximal (ZDP) define o espaço fértil onde a mediação de alguém mais experiente impulsiona novas capacidades.",
        deepAnalysis: "Para Lev Vygotsky (1934/1978), o ser humano difere das demais espécies porque seu psiquismo não se restringe às funções psicológicas elementares de base biológica, mas constitui funções psicológicas superiores (memória lógica, atenção voluntária, pensamento conceitual e autorregulação) por meio da apropriação da cultura. Pela Lei Genética Geral do Desenvolvimento Cultural, toda função superior aparece duas vezes: primeiro no plano social, entre pessoas (interpsicológico), e depois no interior da criança (intrapsicológico), num processo ativo de internalização mediado por instrumentos técnicos e signos simbólicos. A linguagem ocupa lugar central nessa arquitetura: inicialmente surge como fala social voltada à comunicação com o ambiente; por volta dos 3 aos 7 anos, desdobra-se em fala privada (ou egocêntrica, que para Vygotsky não desaparece como pensava Piaget, mas funciona como ferramenta de planejamento da ação); e posteriormente se internaliza como fala interior, estruturando o próprio pensamento verbal. O conceito mais célebre de Vygotsky é a Zona de Desenvolvimento Proximal (ZDP): a distância entre o nível de desenvolvimento real (o que o sujeito já realiza de modo independente) e o nível de desenvolvimento potencial (o que consegue realizar sob orientação de um adulto ou em colaboração com pares mais capazes). Pesquisadores neovygotskianos como Jerome Bruner, David Wood e Gail Ross complementaram essa noção com o conceito de andaime (scaffolding), que consiste em oferecer apoio calibrado e temporário que é retirado gradualmente à medida que a autonomia se consolida.",
        clinicalOrPracticalIllustration: "Quando uma criança de 5 anos fala sozinha em voz alta enquanto monta um quebra-cabeça ('agora o canto azul vai aqui em cima'), está usando a fala privada para autorregular sua cognição. Em uma intervenção pedagógica ou clínica, trabalhar dentro da ZDP significa oferecer pistas graduais em vez de fazer a tarefa pela criança ou deixá-la sem suporte diante de algo inacessível."
      },
      {
        term: "Os 8 Estágios Psicossociais e a Construção da Identidade (Erikson & Marcia)",
        shortPlain: "Erik Erikson descreveu o ciclo vital em oito estágios marcados por conflitos normativos que, quando bem integrados, geram virtudes psicológicas duradouras. Na adolescência, a busca de identidade ganha protagonismo e foi detalhada por James Marcia em quatro status de exploração e compromisso.",
        deepAnalysis: "Segundo o princípio epigenético formulado por Erik Erikson (1950/1982), a personalidade desenvolve-se ao longo de toda a vida em uma sequência de oito crises psicossociais, nas quais o ego precisa equilibrar um polo sintônico (adaptativo) e um polo distônico (desafiador), conquistando uma força ou virtude básica. Os quatro primeiros estágios abrangem a infância: Confiança Básica vs. Desconfiança (0–18 meses; virtude: esperança), Autonomia vs. Vergonha e Dúvida (18 meses–3 anos; virtude: vontade), Iniciativa vs. Culpa (3–6 anos; virtude: propósito) e Diligência/Indústria vs. Inferioridade (6–11 anos; virtude: competência). A adolescência inaugura a crise de Identidade vs. Confusão de Papéis (virtude: fidelidade), na qual o jovem precisa sintetizar valores, papéis vocacionais, afetivos e ideológicos; aprofundando Erikson, James Marcia (1966) identificou quatro status identitários com base na presença ou ausência de crise/exploração e compromisso: difusão (sem exploração nem compromisso), execução ou outorga (compromisso precoce herdado sem exploração própria), moratória (exploração ativa em curso) e identidade realizada (compromisso após exploração). A vida adulta segue por três crises decisivas: Intimidade vs. Isolamento no início da vida adulta (virtude: amor), Generatividade vs. Estagnação na vida adulta intermediária (virtude: cuidado pelas futuras gerações e pela comunidade) e Integridade do Ego vs. Desespero na vida adulta tardia (virtude: sabedoria diante da própria biografia e da finitude). Crucialmente, nenhuma crise se encerra de forma definitiva: temas como confiança, autonomia e identidade são renegociados diante de novas transições vitais.",
        clinicalOrPracticalIllustration: "Um jovem de 19 anos que escolheu cursar medicina exclusivamente para cumprir o sonho dos pais, sem jamais refletir sobre seus próprios interesses, exemplifica o status de outorga/execução de identidade de Marcia. Já uma pessoa de 55 anos que encontra novo sentido ao orientar estagiários e participar de projetos comunitários expressa a generatividade eriksoniana."
      },
      {
        term: "Teoria do Apego (Bowlby & Ainsworth) e Psicogenética da Pessoa Completa (Henri Wallon)",
        shortPlain: "Bowlby e Ainsworth mostraram que a responsividade do cuidador cria uma base segura que organiza a regulação emocional e os relacionamentos futuros. Em paralelo, Henri Wallon demonstrou que afetividade, motricidade e inteligência evoluem de modo integrado e alternado ao longo do desenvolvimento.",
        deepAnalysis: "John Bowlby (1969/1973/1980) revolucionou a psicologia do desenvolvimento ao demonstrar que o apego é um sistema comportamental inato e evolutivamente selecionado para manter proximidade física e emocional com cuidadores protetores diante de perigo ou estresse. As interações repetidas com essas figuras geram Modelos Internos de Funcionamento — representações afetivo-cognitivas sobre se o eu é digno de cuidado e se o outro é confiável e acessível. Mary Ainsworth (1978) operacionalizou essa teoria na Situação Estranha, protocolo laboratorial com episódios de separação e reencontro entre bebês de 12 a 18 meses e seus cuidadores, identificando três padrões organizados: apego seguro (o bebê usa o cuidador como base segura para explorar, protesta na saída e se acalma prontamente no reencontro), inseguro evitativo (minimiza sinais de sofrimento e evita proximidade no retorno) e inseguro ambivalente/resistente (sofre intensamente na separação e alterna busca de contato com raiva inconsolável no retorno). Posteriormente, Mary Main e Judith Solomon identificaram o padrão desorganizado-desorientado, frequentemente associado a ambientes assustadores ou gravemente inconsistentes. Em diálogo fecundo com essa ênfase afetiva, o médico e psicólogo francês Henri Wallon propôs a psicogenética da pessoa completa: o desenvolvimento ocorre por crises e descontinuidades envolvendo quatro campos funcionais integrados — afetividade, ato motor, conhecimento e pessoa — sob a lei da alternância funcional (ora predomina a orientação centrípeta/afetiva voltada à construção do eu, ora a centrífuga/cognitiva voltada à exploração do mundo externo), passando pelos estágios impulsivo-emocional, sensório-motor e projetivo, personalismo, categorial e puberdade/adolescência.",
        clinicalOrPracticalIllustration: "Na adaptação de um bebê à creche, oferecer acolhimento sensível e previsível por uma educadora de referência atua como base segura secundária, reduzindo o estresse de separação sem enfraquecer o vínculo familiar. Já na visão walloniana, a 'fase do não' por volta dos 3 anos (estágio do personalismo) não é mero desacato, mas movimento legítimo de diferenciação entre o eu e o outro."
      },
      {
        term: "Os 7 Princípios do Ciclo Vital (Baltes), Modelo SOC e a Arquitetura de Papalia & Martorell",
        shortPlain: "Paul Baltes consolidou a visão de que nos desenvolvemos continuamente do nascimento à morte, equilibrando ganhos e perdas por meio de plasticidade e adaptação. Diane Papalia e Gabriela Martorell sistematizam essa ciência em três domínios integrados ao longo de oito períodos da vida.",
        deepAnalysis: "A virada contemporânea da área sintetiza-se nos sete princípios da Psicologia do Desenvolvimento do Ciclo Vital formulados por Paul Baltes (1987) e adotados como eixo estruturante em 'Desenvolvimento Humano' de Diane Papalia e Gabriela Martorell (2022): (1) o desenvolvimento dura a vida toda; (2) é multidimensional (articula dimensões biológica, psicológica e social); (3) é multidirecional (enquanto certas capacidades declinam, outras se expandem, como vocabulário e sabedoria); (4) a influência relativa da biologia e da cultura varia ao longo da vida (o apoio cultural compensa declínios biológicos na velhice); (5) envolve alocação variável de recursos entre crescimento, manutenção e regulação de perdas; (6) apresenta plasticidade (habilidades podem ser treinadas e aprimoradas em qualquer idade, dentro de limites); e (7) é moldado pelo contexto histórico e cultural (efeitos de coorte e eventos não normativos). Para explicar como pessoas prosperam mesmo diante de limitações crescentes, Baltes propôs o Modelo SOC: Seleção (priorizar metas mais significativas), Otimização (investir treino e recursos nessas metas) e Compensação (adotar estratégias alternativas ou tecnologias assistivas diante de perdas). Sobre esse alicerce, Papalia e Martorell organizam o estudo universitário em três domínios interligados — desenvolvimento físico, cognitivo e psicossocial — atravessando oito períodos construídos social e biologicamente: Pré-Natal (concepção ao nascimento, sensível a teratógenos), Primeira Infância (0–3 anos), Segunda Infância (3–6 anos, auge da Teoria da Mente, do brincar de Parten e dos estilos parentais de Baumrind), Terceira Infância (6–11 anos), Adolescência (11–20 anos), Início da Vida Adulta e Adultez Emergente de Jeffrey Arnett (20–40 anos, pensamento pós-formal e modelos de Schaie/Sternberg), Vida Adulta Intermediária (40–65 anos, geração sanduíche e meia-idade) e Vida Adulta Tardia (65+ anos).",
        clinicalOrPracticalIllustration: "Um pianista idoso que reduz seu repertório às peças que mais ama (Seleção), pratica-as com regularidade focada (Otimização) e usa contraste rítmico mais marcante antes das passagens rápidas para manter a expressividade apesar da menor velocidade motora (Compensação) ilustra o Modelo SOC de Baltes em ação. Da mesma forma, compreender a adultez emergente de Arnett evita rotular jovens de 24 anos em exploração profissional como 'imaturos'."
      },
      {
        term: "Modelo Bioecológico (Bronfenbrenner), Cérebro Adolescente e Envelhecimento Saudável",
        shortPlain: "Urie Bronfenbrenner mostrou que o desenvolvimento nasce da interação contínua entre a pessoa e camadas ambientais que vão da família às políticas públicas e ao tempo histórico. Essa lente contextual também ilumina desafios críticos como a neurobiologia adolescente e a distinção entre senescência e senilidade.",
        deepAnalysis: "Em seu Modelo Bioecológico (1979 e formulações posteriores PPCT — Processo, Pessoa, Contexto e Tempo), Urie Bronfenbrenner propôs que o desenvolvimento é impulsionado por processos proximais regulares e bidirecionais dentro de cinco sistemas interligados: o microssistema (ambientes imediatos de contato direto, como família, escola e pares), o mesossistema (relações entre microssistemas, como o diálogo família-escola), o exossistema (contextos que afetam o sujeito indiretamente, como a jornada de trabalho dos pais ou políticas municipais de transporte), o macrossistema (valores culturais, leis, desigualdades socioeconômicas e crenças coletivas) e o cronossistema (dimensão do tempo biográfico e histórico, como divórcios, pandemias ou transformações digitais). Aplicada à adolescência, essa visão contextual soma-se aos achados neurodesenvolvimentais destacados por Papalia & Martorell e Laurence Steinberg: ocorre uma maturação assincrônica entre a rápida hiper-reatividade do sistema socioemocional/límbico (sensível a recompensas e aprovação de pares) e o amadurecimento mais gradual do córtex pré-frontal (controle inibitório e planejamento), processo acompanhado pelo egocentrismo adolescente descrito por David Elkind (audiência imaginária e fábula pessoal) e pelos níveis de desenvolvimento moral de Lawrence Kohlberg. No extremo oposto do ciclo vital, a psicologia do desenvolvimento distingue rigorosamente senescência (envelhecimento biológico natural, no qual a inteligência fluida tende a desacelerar enquanto a inteligência cristalizada de Cattell e Horn se mantém ou cresce) de senilidade (adoecimento patológico, como demências). Além disso, a Teoria da Seletividade Socioemocional de Laura Carstensen (1999) explica que, ao perceber o tempo futuro como mais finito, pessoas idosas priorizam deliberadamente vínculos afetivamente significativos em vez de redes extensas e superficiais, sustentando notável estabilidade emocional.",
        clinicalOrPracticalIllustration: "Quando uma criança apresenta dificuldades escolares após os pais sofrerem precarização laboral e corte de creche no bairro, a análise bioecológica revela o impacto do exossistema e do macrossistema no desempenho do microssistema escolar. Na atenção à pessoa idosa, diferenciar esquecimentos leves da senescência de sinais de declínio cognitivo patológico combate o etarismo e assegura encaminhamento ético."
      }
    ],

    methodology: {
      settingAndStance: "Pesquisadores e profissionais da Psicologia do Desenvolvimento atuam em laboratórios de observação, escolas, creches, hospitais, clínicas, serviços de assistência social e centros de convivência para idosos. A postura metodológica exige olhar longitudinal e sensível ao contexto, evitando transformar fotografias momentâneas de comportamento em veredictos definitivos sobre o potencial de uma pessoa. Para separar mudanças reais ligadas à idade de diferenças geracionais ou de aprendizado repetido, a área utiliza delineamentos sofisticados e avaliação multimétodo com múltiplos informantes (criança/sujeito, cuidadores, professores e observação direta). Sempre que avalia marcos evolutivos, o psicólogo considera simultaneamente fatores neurobiológicos, qualidade dos vínculos afetivos e condições socioeconômicas e culturais.",
      coreTechniques: [
        {
          name: "Delineamentos Transversais, Longitudinais e Sequenciais (Baltes/Schaie)",
          howItWorks: "Estudos transversais comparam idades distintas no mesmo momento (rápidos, mas vulneráveis ao efeito de coorte), enquanto estudos longitudinais acompanham o mesmo grupo ao longo de anos (sensíveis a atrição e efeito de prática). O delineamento sequencial combina ambas as estratégias, acompanhando múltiplas coortes simultaneamente para isolar maturação etária, geração e momento histórico."
        },
        {
          name: "Método Clínico-Crítico Piagetiano e Avaliação de Marcos do Desenvolvimento",
          howItWorks: "O método clínico-crítico investiga a lógica subjacente às respostas infantis por meio de tarefas manipulativas e contra-argumentações flexíveis, interessando-se mais pelo raciocínio do que pelo acerto isolado. Complementarmente, escalas padronizadas de rastreio do desenvolvimento mapeiam domínios motor, linguístico, cognitivo e socioemocional para identificar necessidades de estimulação precoce."
        },
        {
          name: "Observação Naturalística, Estruturada (Situação Estranha) e Hora do Jogo",
          howItWorks: "Registra interações espontâneas em casa, creche ou escola (alta validade ecológica) ou em contextos padronizados como a Situação Estranha de Ainsworth e tarefas de falsa crença (Teoria da Mente). Na clínica infantil, a observação lúdica permite acessar simbolização, regulação afetiva e relações objetais de forma respeitosa à etapa evolutiva."
        },
        {
          name: "Mapeamento Bioecológico, Orientação Parental e Planos de Envelhecimento Ativo",
          howItWorks: "Articula avaliação de redes familiares, escolares e comunitárias (Bronfenbrenner) com psicoeducação sobre estilos parentais democráticos/autoritativos (Diana Baumrind), limites afetivos e promoção de autonomia. Com adultos e idosos, utiliza o Modelo SOC e a revisão de vida para apoiar transições de carreira, aposentadoria, lutos e preservação de protagonismo."
        }
      ],
      ethicalBoundaries: "A prática ética em Psicologia do Desenvolvimento impõe firme postura antipatologizante diante de variações culturais, socioeconômicas e ritmos individuais: marcos de desenvolvimento servem como bússolas de cuidado e prevenção, jamais como réguas normativas excludentes que transformam diferenças de classe, cultura ou temperamento em 'déficits'. O profissional deve respeitar integralmente os direitos da criança e do adolescente (Estatuto da Criança e do Adolescente — ECA) e da pessoa idosa (Estatuto da Pessoa Idosa), combatendo tanto o adultocentrismo quanto o etarismo/idadismo. Em pesquisa e clínica com menores ou pessoas com vulnerabilidade cognitiva, exige-se não apenas o consentimento dos responsáveis legais, mas também o assentimento esclarecido e a escuta ativa do próprio sujeito, em linguagem acessível à sua fase vital."
    },

    branches: [
      { name: "Jean Piaget — Epistemologia Genética", desc: "Assimilação, acomodação, equilibração majorante, método clínico-crítico e os 4 estágios cognitivos.", levelId: "des-teoria-piaget" },
      { name: "Lev Vygotsky — Sociointeracionismo", desc: "Funções psicológicas superiores, mediação simbólica, fala privada/interior, ZDP e papel da cultura.", levelId: "des-teoria-vygotsky" },
      { name: "Erik Erikson — 8 Estágios Psicossociais", desc: "Princípio epigenético, crises normativas da infância à velhice, identidade (Marcia), generatividade e integridade.", levelId: "des-teoria-erikson" },
      { name: "John Bowlby & Mary Ainsworth — Teoria do Apego", desc: "Sistema de apego, base segura, modelos internos de funcionamento e padrões da Situação Estranha.", levelId: "des-teoria-bowlby" },
      { name: "Henri Wallon & Urie Bronfenbrenner", desc: "Afetividade-motricidade e alternância funcional (Wallon) integradas ao Modelo Bioecológico PPCT (Bronfenbrenner).", levelId: "des-teoria-wallon-bronf" },
      { name: "Pré-Natal & Primeira Infância (0–3 anos)", desc: "Papalia & Martorell: 7 princípios de Baltes, teratógenos, reflexos neonatais, apego e primeiros marcos da linguagem.", levelId: "des-fase-prenatal-primeira" },
      { name: "Segunda Infância (3–6 anos)", desc: "Papalia & Martorell: função simbólica, Teoria da Mente, tipos de brincar (Parten) e estilos parentais (Baumrind).", levelId: "des-fase-segunda-infancia" },
      { name: "Terceira Infância / Idade Escolar (6–11 anos)", desc: "Papalia & Martorell: operações concretas, metamemória, funções executivas escolares, autoestima e grupo de pares.", levelId: "des-fase-terceira-infancia" },
      { name: "Adolescência (11–20 anos)", desc: "Papalia & Martorell: puberdade, cérebro adolescente, Elkind, desenvolvimento moral (Kohlberg) e identidade.", levelId: "des-fase-adolescencia" },
      { name: "Início da Vida Adulta & Adultez Emergente (20–40)", desc: "Papalia & Martorell: Jeffrey Arnett, pensamento pós-formal, Schaie, amor (Sternberg) e escolhas de vida.", levelId: "des-fase-adultez-jovem" },
      { name: "Vida Adulta Intermediária (40–65) & Tardia (65+)", desc: "Papalia & Martorell: inteligência fluida vs. cristalizada, geração sanduíche, Modelo SOC de Baltes, seletividade socioemocional e finitude.", levelId: "des-fase-meia-idade-tardia" }
    ],

    everydayExample: {
      title: "Três gerações na mesma casa: desenvolvimento em ação no almoço de domingo",
      scenario: "Na mesma mesa de almoço estão Sofia (4 anos), que tapa os olhos achando que ninguém a vê; seu irmão Pedro (15 anos), irritado porque acredita que todos no shopping repararam em uma espinha no seu rosto; e a avó Dona Lúcia (74 anos), que reduziu seus compromissos sociais para dedicar tempo de qualidade à família e a um grupo de coral.",
      breakdown: [
        "Segunda Infância (Sofia, 4 anos): acreditar que os outros deixam de vê-la quando ela tapa os olhos expressa o egocentrismo cognitivo pré-operatório (Piaget) e o amadurecimento gradual da Teoria da Mente.",
        "Adolescência (Pedro, 15 anos): a sensação intensa de estar sob holofotes constantes ilustra a audiência imaginária descrita por David Elkind, associada à alta sensibilidade socioemocional do cérebro adolescente.",
        "Vida Adulta Tardia (Dona Lúcia, 74 anos): escolher conscientemente poucos vínculos profundos e uma atividade significativa reflete a Teoria da Seletividade Socioemocional (Carstensen) e o Modelo SOC de Baltes.",
        "Leitura Bioecológica (Bronfenbrenner): o clima afetivo desse microssistema familiar intergeracional protege o desenvolvimento de todos os membros ao combinar acolhimento, troca simbólica e pertencimento."
      ]
    },

    clinicalView: {
      title: "Aplicações Práticas do Desenvolvimento no Ciclo Vital",
      items: [
        {
          label: "Infância, Intervenção Precoce & Escola",
          text: "Permite distinguir comportamentos normativos (como birras de diferenciação ou erros construtivos de linguagem) de sinais de alerta no neurodesenvolvimento, orientando famílias e escolas sem medicalizar a infância."
        },
        {
          label: "Adolescência & Adultez Emergente",
          text: "Ajuda a conduzir escuta clínica e orientação vocacional respeitando a moratória psicossocial, a construção identitária, a regulação emocional e as pressões socioeconômicas contemporâneas."
        },
        {
          label: "Meia-Idade, Envelhecimento & Políticas Públicas",
          text: "Sustenta intervenções de promoção de autonomia, prevenção de isolamento, enfrentamento do etarismo, apoio a cuidadores da geração sanduíche e garantia de direitos em todas as idades."
        }
      ]
    },

    myths: [
      {
        myth: "O desenvolvimento psicológico termina na adolescência ou no início da vida adulta; depois disso só existe declínio.",
        reality: "O paradigma do ciclo vital (Paul Baltes; Papalia & Martorell) comprova que o desenvolvimento é vitalício e multidirecional: competências como regulação emocional, inteligência cristalizada, julgamento pragmático e sabedoria podem continuar crescendo na meia-idade e na velhice."
      },
      {
        myth: "Dar colo e atender prontamente ao choro de um bebê recém-nascido o deixa 'mimado' e dependente.",
        reality: "A Teoria do Apego (Bowlby e Ainsworth) demonstra exatamente o oposto: responder de modo sensível e consistente ao sofrimento do bebê constrói uma base segura que favorece maior independência, exploração e autorregulação no futuro."
      },
      {
        myth: "Se uma criança ainda não atingiu um marco exatamente na idade média dos livros, ela certamente tem um transtorno.",
        reality: "Os marcos descritos em manuais como Papalia & Martorell representam médias estatísticas com amplas faixas de variação normal moldadas por biologia, estimulação e cultura; atrasos persistentes justificam avaliação cuidadosa, mas nunca rótulos precipitados."
      }
    ],

    critiquesAndDebates: "A Psicologia do Desenvolvimento contemporânea revisita criticamente diversas premissas de seus fundadores sem descartar seu valor heurístico. Estudos pós-piagetianos e de cognição infantil (como os de Renée Baillargeon e Karen Wynn) indicaram que Piaget subestimou capacidades precoces de bebês — como noções iniciais de permanência do objeto e de número — devido à exigência motora ou verbal de suas tarefas, além de questionarem a rigidez universal de estágios globais em favor de desenvolvimentos específicos por domínio. A teoria do desenvolvimento moral de Lawrence Kohlberg sofreu crítica histórica de Carol Gilligan (1982), que apontou viés androcêntrico em suas amostras iniciais e propôs a ética do cuidado ao lado da ética da justiça. Da mesma forma, modelos clássicos de apego e estilos parentais de Diana Baumrind vêm sendo reavaliados em pesquisas transculturais que demonstram como práticas de cuidado coletivo e significados de autoridade variam entre culturas ocidentais e não ocidentais. Na adolescência e na adultez emergente, sociólogos e psicólogos debatem se a adultez emergente de Jeffrey Arnett é um estágio universal ou um fenômeno fortemente condicionado por classe social e escolarização prolongada. Por fim, o campo enfrenta o desafio contemporâneo de investigar o impacto das telas, das redes sociais e das crises climáticas no neurodesenvolvimento, na identidade e na saúde mental intergeracional sem cair em pânico moral nem em negligência científica.",

    studyQuestions: [
      "Quais são as principais diferenças epistemológicas entre Piaget e Vygotsky quanto à relação entre aprendizagem, desenvolvimento e função da fala egocêntrica/privada?",
      "Como os sete princípios do ciclo vital de Paul Baltes e o Modelo SOC articulam os três domínios e oito períodos apresentados por Papalia e Martorell?",
      "De que modo a Teoria do Apego (Bowlby e Ainsworth) e o Modelo Bioecológico (Bronfenbrenner) se complementam para compreender o desenvolvimento de uma criança em situação de vulnerabilidade?"
    ],

    references: {
      books: [
        "Bowlby, J. (2002). Apego e perda: Vol. 1. Apego: A natureza do vínculo (3ª ed., Á. Cabral, Trad.). Martins Fontes. (Obra original publicada em 1969)",
        "Bronfenbrenner, U. (1996). A ecologia do desenvolvimento humano: Experimentos naturais e planejados (M. A. V. Veronese, Trad.). Artes Médicas. (Obra original publicada em 1979)",
        "Erikson, E. H. (1998). O ciclo de vida completo (M. A. V. Veronese, Trad.). Artmed. (Obra original publicada em 1982)",
        "Papalia, D. E., & Martorell, G. (2022). Desenvolvimento humano (14ª ed., F. Veronese & C. Monteiro, Trads.). AMGH.",
        "Piaget, J. (1978). A epistemologia genética (N. C. Caixeiro, Trad.). Abril Cultural. (Obra original publicada em 1970)",
        "Vygotsky, L. S. (2007). A formação social da mente: O desenvolvimento dos processos psicológicos superiores (7ª ed., J. Cipolla Neto, L. S. M. Barreto & S. C. Afeche, Trads.). Martins Fontes. (Obra original publicada em 1978)"
      ],
      articles: [
        "Ainsworth, M. D. S., & Bell, S. M. (1970). Attachment, exploration, and separation: Illustrated by the behavior of one-year-olds in a strange situation. Child Development, 41(1), 49–67.",
        "Arnett, J. J. (2000). Emerging adulthood: A theory of development from the late teens through the twenties. American Psychologist, 55(5), 469–480.",
        "Baltes, P. B. (1987). Theoretical propositions of life-span developmental psychology: On the dynamics between growth and decline. Developmental Psychology, 23(5), 611–626.",
        "Carstensen, L. L., Isaacowitz, D. M., & Charles, S. T. (1999). Taking time seriously: A theory of socioemotional selectivity. American Psychologist, 54(3), 165–181."
      ]
    }
  });

  /* =========================================================================
   * 3) NEUROPSICOLOGIA, NEUROCIÊNCIAS & PSICOFARMACOLOGIA BÁSICA (neuropsicologia)
   * ========================================================================= */
  api.registerArea({
    id: "neuropsicologia",
    tagline: "Cérebro, redes funcionais, neuroplasticidade, reabilitação cognitiva e bases da psicofarmacologia na interface interdisciplinar.",
    summary: "A Neuropsicologia investiga as relações bidirecionais entre a organização e o funcionamento do sistema nervoso central e as expressões cognitivas, emocionais e comportamentais do ser humano, tanto em condições típicas quanto após lesões, transtornos do neurodesenvolvimento ou doenças neurodegenerativas. Integrada às neurociências contemporâneas e à psicofarmacologia básica, a área supera tanto o reducionismo biológico ingênuo quanto o dualismo mente-corpo, compreendendo o cérebro como um sistema dinâmico, plástico e moldado pela experiência sociocultural. Seu campo de atuação abrange a avaliação neuropsicológica de funções como atenção, memória, linguagem, praxias, gnosias e funções executivas, bem como a reabilitação cognitiva voltada à autonomia funcional em quadros como TDAH, TEA, afasias, AVC, traumatismo cranioencefálico e demências. Ademais, o domínio dos fundamentos da psicofarmacologia capacita o psicólogo a dialogar com psiquiatras e neurologistas, realizar psicoeducação ética e acompanhar a adesão e os impactos comportamentais dos tratamentos medicamentosos respeitando rigorosamente os limites legais de sua profissão.",

    epistemology: {
      origin: "As origens científicas da Neuropsicologia consolidaram-se no século XIX a partir de correlações anatomoclínicas entre lesões cerebrais focais e perdas cognitivas específicas, superando a pseudociência da frenologia de Franz Joseph Gall. Em 1848, o célebre acidente de Phineas Gage — que sobreviveu à perfuração dos lobos frontais por uma barra de ferro, sofrendo drástica alteração de personalidade e controle social — forneceu o primeiro indício contundente do papel pré-frontal na regulação comportamental. Em 1861, Paul Broca descreveu o paciente 'Tan' (Louis Victor Leborgne), associando o giro frontal inferior esquerdo à produção da fala (afasia de Broca), e em 1874 Carl Wernicke identificou a região temporal superior posterior esquerda ligada à compreensão linguística (afasia de Wernicke). No início do século XX, o debate polarizou-se entre localizacionistas estritos e holistas como Karl Lashley, que defendeu o princípio da equipotencialidade cortical. A grande síntese fundadora da neuropsicologia moderna surgiu com o neuropsicólogo soviético Alexander Luria, que, avaliando milhares de feridos da Segunda Guerra Mundial em diálogo com Lev Vygotsky, formulou o conceito de sistemas funcionais complexos e as três unidades funcionais do cérebro (sistematizadas em 'Fundamentos de Neuropsicologia', 1973).",
      historicalContext: "Na segunda metade do século XX, a neuropsicologia desenvolveu-se em duas tradições complementares: a clínica luriana qualitativa e a abordagem psicométrica-experimental anglo-americana, impulsionada por nomes como Brenda Milner, Arthur Benton e Muriel Lezak. Em 1957, o estudo de William Scoville e Brenda Milner sobre o paciente H.M. (Henry Molaison) inaugurou a neuropsicologia cognitiva da memória ao provar que estruturas do lobo temporal medial são indispensáveis para consolidar novas memórias declarativas, mas não para habilidades motoras procedurais. Paralelamente, nos anos 1950, a descoberta acidental da clorpromazina, da imipramina, do lítio e dos benzodiazepínicos revolucionou a psiquiatria e deu origem à psicofarmacologia moderna, hoje sistematizada em modelos de circuitos e receptores por autores como Stephen Stahl. A partir das décadas de 1980 e 1990, o advento da tomografia, da ressonância magnética funcional (fMRI) e da tratografia deslocou o papel da neuropsicologia: em vez de apenas 'localizar lesões', ela passou a mapear perfis funcionais ecológicos, reserva cognitiva e programas de reabilitação holística (liderados por Barbara Wilson e George Prigatano). Contemporaneamente, a neurociência das redes (conectoma) e trabalhos como os de António Damásio sobre emoção e decisão consolidaram uma visão integrativa na qual redes cerebrais de larga escala, corpo, ambiente e história biográfica operam em constante coconstrução.",
      objectAndPurpose: "O objeto de estudo da Neuropsicologia é a organização cerebral das funções mentais superiores e suas alterações frente a lesões adquiridas, disfunções neurodesenvolvimentais, processos neurodegenerativos ou modulações farmacológicas. Seu propósito diagnóstico é traçar o perfil detalhado de potencialidades preservadas e déficits específicos — indo muito além de um escore global de QI — para auxiliar diagnósticos diferenciais (como distinguir depressão de demência inicial ou dificuldades pedagógicas de TDAH). Seu propósito interventivo consiste em planejar programas individualizados de reabilitação e estimulação cognitiva que restaurem funções quando possível ou ensinem estratégias compensatórias voltadas à qualidade de vida do paciente e de sua família. No campo da psicofarmacologia básica, sua finalidade para o psicólogo é compreender mecanismos sinápticos, latência terapêutica e efeitos colaterais para qualificar o cuidado interdisciplinar integrado."
    },

    authors: [
      {
        name: "Alexander Romanovich Luria",
        period: "1902–1977",
        landmarkWorks: "Higher Cortical Functions in Man (1966); Fundamentos de Neuropsicologia (1973); A Mente e a Memória (1968)",
        contribution: "Considerado o pai da neuropsicologia moderna, superou o impasse entre localizacionismo rígido e holismo difuso ao formular a teoria dos sistemas funcionais complexos: nenhuma função mental superior reside em um único ponto isolado, mas emerge da cooperação dinâmica entre zonas corticais e subcorticais especializadas. Sistematizou as Três Unidades Funcionais do cérebro e desenvolveu o método de avaliação qualitativa sindrômica voltado a identificar o fator primário lesado para orientar a reabilitação. Em diálogo com Vygotsky, evidenciou que a cultura e a linguagem reorganizam os próprios sistemas cerebrais."
      },
      {
        name: "Brenda Milner",
        period: "1918–presente",
        landmarkWorks: "Loss of Recent Memory After Bilateral Hippocampal Lesions (com William Scoville, 1957); estudos sobre memória procedural e lobos frontais",
        contribution: "Pioneira da neuropsicologia cognitiva experimental no Instituto Neurológico de Montreal, conduziu o estudo longitudinal mais famoso da história das neurociências com o paciente H.M. Demonstrou que a memória não é um sistema unitário, comprovando a dupla dissociação entre memória declarativa episódica (severamente prejudicada após ressecção hipocampal bilateral) e aprendizagem motora implícita (plenamente preservada no teste de desenho em espelho). Contribuiu ainda de modo decisivo para a compreensão das funções executivas do córtex pré-frontal e da especialização hemisférica."
      },
      {
        name: "António Damásio",
        period: "1944–presente",
        landmarkWorks: "O Erro de Descartes (1994); O Mistério da Consciência (1999); Em Busca de Espinosa (2003); E o Cérebro Criou o Homem (2010)",
        contribution: "Neurologista e neurocientista português que demoliu a oposição clássica entre razão 'fria' e emoção 'irracional'. Estudando pacientes com lesões no córtex pré-frontal ventromedial — que preservavam inteligência e lógica abstrata, mas tomavam decisões pessoais e financeiras catastróficas — formulou a Hipótese do Marcador Somático. Suas pesquisas com o Iowa Gambling Task demonstraram que sinais emocionais corporais funcionam como guias neurobiológicos indispensáveis para a deliberação racional e a vida social."
      },
      {
        name: "Barbara A. Wilson",
        period: "1941–presente",
        landmarkWorks: "Neuropsychological Rehabilitation: Theory, Models, Therapy and Outcome (2009); Reabilitação da Memória (2011); modelo holístico de reabilitação",
        contribution: "Principal referência mundial contemporânea em reabilitação neuropsicológica, fundou o Centro Oliver Zangwill no Reino Unido e desenvolveu instrumentos ecológicos de avaliação como o Teste Comportamental de Memória de Rivermead (RBMT). Defendeu que nenhuma teoria isolada basta para reabilitar um cérebro lesionado, integrando neuropsicologia cognitiva, análise do comportamento, psicoterapia e apoio familiar. Popularizou técnicas baseadas em evidências como a aprendizagem sem erros (errorless learning) e o uso estruturado de auxílios externos de memória."
      },
      {
        name: "Stephen M. Stahl",
        period: "1951–presente",
        landmarkWorks: "Psicofarmacologia: Bases Neurocientíficas e Aplicações Práticas (5ª ed., 2021); Guia do Prescritor (7ª ed., 2020)",
        contribution: "Psiquiatra e neurocientista cuja obra didática tornou-se o principal padrão internacional para compreender como psicofármacos modulam circuitos neurais, neurotransmissores e receptores específicos. Sua abordagem baseada em sintomas e circuitos explica por que antidepressivos exigem semanas de latência terapêutica (adaptação de receptores e expressão gênica/BDNF), como atuam antipsicóticos, estabilizadores de humor e estimulantes e por que efeitos colaterais ocorrem. Fornece aos psicólogos uma base científica clara para psicoeducação e comunicação interdisciplinar qualificada."
      }
    ],

    deepConcepts: [
      {
        term: "As Três Unidades Funcionais de Luria e Sistemas Funcionais Complexos",
        shortPlain: "Para Alexander Luria, o cérebro opera como três grandes unidades funcionais interdependentes que regulam vigília, processamento sensorial e planejamento executivo. Cada função psicológica resulta de uma rede distribuída, e não de um único 'centro' isolado.",
        deepAnalysis: "Em 'Fundamentos de Neuropsicologia' (1973/1981), Alexander Luria superou o dilema histórico entre o localizacionismo estrito (que atribuía cada habilidade a uma única área fixa) e o equipotencialismo difuso (que tratava o córtex como massa homogênea). Ele propôs que atividades mentais complexas como ler, escrever ou resolver problemas dependem de sistemas funcionais complexos: redes dinâmicas nas quais distintas regiões cerebrais contribuem com fatores específicos, podendo inclusive reorganizar-se diante de lesões. Essa arquitetura divide-se em três unidades funcionais hierárquicas. A Primeira Unidade (tronco encefálico, formação reticular ativadora ascendente e estruturas diencefálicas/límbicas) regula o tônus cortical, a vigília e o estado de alerta básico indispensável a qualquer processamento. A Segunda Unidade (lobos occipital, temporal e parietal) recebe, analisa e armazena informações sensoriais organizadas em áreas primárias (projeção sensorial bruta), secundárias (síntese gnósica modal) e terciárias (integração multimodal e simbólica, como a junção temporo-parieto-occipital). A Terceira Unidade (lobos frontais e, em especial, o córtex pré-frontal) programa, regula e verifica a atividade consciente dirigida a metas. Um método central decorrente dessa visão na neuropsicologia cognitiva é a busca pela dupla dissociação: quando o paciente A perde a função X preservando Y, e o paciente B perde Y preservando X, demonstra-se que X e Y dependem de subsistemas neurais parcialmente independentes.",
        clinicalOrPracticalIllustration: "Dois pacientes podem apresentar dificuldade para ler por razões inteiramente diferentes: um por lesão na Segunda Unidade (falha no reconhecimento visual de letras), outro por lesão na Terceira Unidade (impulsividade e perda do monitoramento da frase). A análise luriana permite direcionar a reabilitação ao mecanismo específico comprometido, em vez de aplicar exercícios genéricos."
      },
      {
        term: "Funções Executivas, Circuitos Pré-Frontais e Modelo de Miyake",
        shortPlain: "As funções executivas são os processos de controle de alto nível liderados pelo córtex pré-frontal que nos permitem inibir impulsos, manter metas na mente e adaptar estratégias. Elas combinam componentes cognitivos 'frios' e dimensões socioemocionais 'quentes'.",
        deepAnalysis: "As funções executivas constituem um conjunto de processos de controle cognitivo top-down recrutados sempre que o comportamento automático é insuficiente ou inadequado diante de situações novas, complexas ou conflitantes (Diamond, 2013). O influente modelo de unidade e diversidade formulado por Akira Miyake e colaboradores (2000) identificou três componentes nucleares parcialmente correlacionados, mas distintos: o controle inibitório (suprimir respostas impulsivas e filtrar interferências), a atualização da memória operacional (updating — monitorar e substituir informações ativamente) e a flexibilidade cognitiva (shifting — alternar entre regras, tarefas ou perspectivas). Sobre esses três pilares constroem-se funções executivas de ordem superior, como planejamento, tomada de decisão, resolução de problemas e metacognição. Neuroanatomicamente, os circuitos fronto-subcorticais dividem-se funcionalmente em redes 'frias' — centradas no córtex pré-frontal dorsolateral (CPFDL), responsáveis pelo raciocínio lógico, planejamento abstrato e memória operacional — e redes 'quentes' — centradas no córtex orbitofrontal e pré-frontal ventromedial, implicadas na avaliação de recompensas, regulação afetiva, empatia e tomada de decisão social —, além do córtex cingulado anterior, essencial para monitoramento de erros e motivação. Lesões ou disfunções fronto-estriatais originam síndromes disexecutivas (perseveração, desinibição ou apatia) e estão fortemente associadas a quadros como TDAH, traumatismos cranianos e demência frontotemporal.",
        clinicalOrPracticalIllustration: "Um adolescente com TDAH frequentemente sabe exatamente que precisa entregar um trabalho escolar, mas falha em iniciar a tarefa, fracionar etapas e inibir distrações imediatas devido à disfunção das redes fronto-estriatais executivas. Intervenções eficazes externalizam o tempo e as etapas com cronogramas visuais, lembretes imediatos e treino de autorregulação."
      },
      {
        term: "Neurobiologia da Memória (Hipocampo / Caso H.M.) e Redes da Linguagem",
        shortPlain: "O caso clássico do paciente H.M. revelou que o hipocampo é essencial para consolidar novas memórias de fatos e eventos, mas não para habilidades motoras aprendidas. De forma análoga, a linguagem depende de redes integradas entre produção (Broca), compreensão (Wernicke) e conexões de substância branca.",
        deepAnalysis: "Em 1953, para tratar uma epilepsia intratável, Henry Molaison (conhecido por décadas como H.M.) passou por uma ressecção cirúrgica bilateral do lobo temporal medial, incluindo grande parte dos hipocampos e das amígdalas. Os estudos clássicos de William Scoville e Brenda Milner (1957) revelaram um padrão extraordinário: H.M. manteve inteligência preservada, memória de trabalho imediata intacta (enquanto não fosse distraído) e memórias remotas da infância, mas desenvolveu uma amnésia anterógrada profunda, tornando-se incapaz de formar novas memórias declarativas episódicas ou semânticas. Ainda mais surpreendente, H.M. melhorava dia após dia em tarefas motoras complexas como o desenho observado em espelho, mesmo jurando nunca ter visto o aparelho — prova definitiva de que a memória procedural depende de circuitos dos gânglios da base e do cerebelo, e não do hipocampo. A consolidação mnemônica de longo prazo envolve potencialização sináptica de longo prazo (LTP) e transferência gradual da dependência hipocampal para redes neocorticais distribuídas. No domínio da linguagem — predominantemente lateralizada no hemisfério esquerdo na maioria dos destros e também na maior parte dos canhotos —, os modelos clássicos de Broca (produção fluente e gramática; afasia não fluente com compreensão relativamente preservada) e Wernicke (compreensão semântica; afasia fluente com fala parafásica e compreensão prejudicada), conectados pelo fascículo arqueado (cuja lesão gera afasia de condução com falha na repetição), foram expandidos hoje pelo modelo de dupla via (Hickok & Poeppel): via dorsal para mapeamento auditivo-motor e via ventral para mapeamento som-significado.",
        clinicalOrPracticalIllustration: "Na Doença de Alzheimer típica, a degeneração precoce do córtex entorrinal e do hipocampo explica por que o paciente esquece o que almoçou hoje (amnésia anterógrada episódica), enquanto recorda canções antigas da juventude e mantém por mais tempo rotinas motoras procedurais conhecidas."
      },
      {
        term: "Hipótese do Marcador Somático e Neurobiologia das Emoções (António Damásio)",
        shortPlain: "António Damásio demonstrou que emoções e sinais corporais não atrapalham a razão, mas são indispensáveis para tomar boas decisões cotidianas. Lesões no córtex pré-frontal ventromedial desconectam o cálculo lógico das consequências emocionais futuras.",
        deepAnalysis: "A neurobiologia das emoções articula estruturas subcorticais rápidas — especialmente a amígdala (detecção de saliência emocional e ameaça, com via rápida tálamo-amígdala e via cortical refinada descritas por Joseph LeDoux), o hipotálamo e o tronco encefálico — com áreas corticais integradoras como a ínsula anterior (interocepção dos estados internos do corpo), o córtex cingulado anterior e o córtex pré-frontal ventromedial (CPFvm). A partir da análise histórica de Phineas Gage e de pacientes contemporâneos com lesões no CPFvm (como 'Elliot'), António Damásio formulou em 'O Erro de Descartes' (1994) a Hipótese do Marcador Somático. Segundo essa teoria, ao longo da vida associamos cenários e escolhas a estados corporais prazerosos ou aversivos (alterações viscerais, musculares e autonômicas), que passam a ser reativados — seja pelo corpo real, seja pelo 'circuito como-se' no cérebro — sempre que contemplamos opções semelhantes no futuro. Esses marcadores somáticos funcionam como filtros rápidos e intuitivos que eliminam alternativas perigosas e estreitam o leque de escolhas antes que a deliberação consciente se perca em cálculos intermináveis. No experimento clássico do Iowa Gambling Task (Bechara, Damasio, Damasio & Anderson, 1994), participantes saudáveis desenvolviam respostas antecipatórias de condutância da pele antes mesmo de conseguir explicar conscientemente quais baralhos eram arriscados, enquanto pacientes com lesão no CPFvm não produziam esse alarme fisiológico e persistiam em escolhas ruinosas ('miopia para o futuro').",
        clinicalOrPracticalIllustration: "Após um traumatismo craniano orbitofrontal, um adulto pode obter pontuações excelentes em testes tradicionais de inteligência e lógica no consultório, mas arruinar suas finanças e relações sociais na vida real por insensibilidade às consequências emocionais futuras — razão pela qual avaliações ecológicas e entrevistas com familiares são indispensáveis."
      },
      {
        term: "Neuroplasticidade, Reserva Cognitiva e Reabilitação Neuropsicológica",
        shortPlain: "O cérebro conserva capacidade de reorganização estrutural e funcional ao longo de toda a vida, embora mais intensa na infância. A reserva cognitiva protege contra expressões precoces de lesões e demências, enquanto a reabilitação neuropsicológica traduz essa ciência em autonomia cotidiana.",
        deepAnalysis: "A neuroplasticidade refere-se à capacidade do sistema nervoso de modificar a força de suas sinapses (plasticidade sináptica hebbiana), formar novas conexões dendríticas e reorganizar mapas funcionais em resposta à aprendizagem, ao ambiente e a lesões cerebrais. Embora existam períodos sensíveis de plasticidade exacerbada na infância — caracterizados por intensa sinaptogênese seguida de poda sináptica guiada pela experiência e mielinização progressiva —, o cérebro adulto e idoso permanece significativamente plástico. Nesse horizonte, Yakov Stern (2002/2009) distinguiu reserva cerebral (características estruturais quantitativas, como volume e densidade sináptica) de reserva cognitiva (eficiência e flexibilidade no uso de redes neurais construídas ao longo da vida por escolaridade, ocupações intelectualmente estimulantes, bilinguismo, atividade física e engajamento social), explicando por que dois idosos com grau semelhante de neuropatologia de Alzheimer podem exibir quadros clínicos completamente diferentes. Na prática clínica, a reabilitação neuropsicológica (Barbara Wilson) vai muito além de 'treinos de jogos de memória': ela define metas funcionais personalizadas junto ao paciente e à família, combinando estratégias de restauração (treino intensivo quando há potencial de recuperação parcial), compensação interna (mnemônicos, associação visual) e compensação externa (agendas estruturadas, alarmes digitais, organização ambiental). Em pacientes com amnésia severa, destaca-se a técnica de aprendizagem sem erros (errorless learning), que impede a pessoa de adivinhar e consolidar respostas erradas em sua memória implícita preservada.",
        clinicalOrPracticalIllustration: "Para um paciente com sequela amnésica pós-AVC que esquece compromissos médicos, ensinar o uso automatizado de um aplicativo de lembretes estruturados (compensação externa) combinado com treino sem erros e psicoeducação da família gera impacto muito maior na independência diária do que realizar apenas listas de palavras abstratas no consultório."
      },
      {
        term: "Psicofarmacologia Básica: Sinapse, Neurotransmissores e Grandes Classes",
        shortPlain: "Os psicofármacos modulam a comunicação química nas sinapses — atuando em sistemas como serotonina, dopamina, noradrenalina, GABA e glutamato — para reduzir sintomas intensos e viabilizar o funcionamento. Conhecer classes, latência terapêutica e efeitos adversos qualifica o trabalho do psicólogo sem invadir o ato médico.",
        deepAnalysis: "A comunicação neuronal ocorre majoritariamente em sinapses químicas, onde o potencial de ação desencadeia a liberação de neurotransmissores na fenda sináptica para ligarem-se a receptores pós-sinápticos, sendo depois removidos por bombas de recaptura ou degradação enzimática. Os psicofármacos atuam como agonistas, antagonistas, agonistas parciais ou inibidores de recaptura/enzimas sobre circuitos específicos (Stahl, 2021). Os antidepressivos de primeira linha — como os Inibidores Seletivos da Recaptação de Serotonina (ISRS: fluoxetina, sertralina, escitalopram) e os Inibidores da Recaptação de Serotonina e Noradrenalina (IRSN: venlafaxina, duloxetina) — elevam rapidamente a disponibilidade sináptica, mas exibem latência terapêutica de 2 a 4 semanas porque a melhora clínica depende de dessensibilização de autorreceptores, cascatas intracelulares e expressão de fatores neurotróficos (como o BDNF). Os estabilizadores de humor (carbonato de lítio, valproato, lamotrigina) previnem oscilações extremas no Transtorno Bipolar; os antipsicóticos típicos (bloqueio potente de receptores D2, com maior risco de efeitos extrapiramidais) e atípicos (antagonismo D2 e 5-HT2A, com atenção a efeitos metabólicos) tratam psicoses e quadros graves; os ansiolíticos benzodiazepínicos potencializam o neurotransmissor inibitório GABA-A (alívio rápido, mas com risco de sedação, prejuízo cognitivo, tolerância e dependência se usados cronicamente); e os psicoestimulantes (metilfenidato, lisdexanfetamina) modulam dopamina e noradrenalina nas vias fronto-estriatais do TDAH. Igualmente essencial é reconhecer a síndrome de descontinuação (tontura, irritabilidade, náuseas e 'choques') quando um medicamento é interrompido abruptamente sem supervisão médica, bem como a forte evidência de sinergia entre farmacoterapia e psicoterapia em transtornos moderados a graves.",
        clinicalOrPracticalIllustration: "Quando um paciente em terapia relata desânimo após 10 dias tomando um ISRS porque 'o remédio não fez efeito' e pensa em parar por conta própria, o psicólogo oferece psicoeducação sobre a latência terapêutica e sobre os riscos da descontinuação abrupta, orientando-o a conversar com seu psiquiatra antes de qualquer alteração."
      }
    ],

    methodology: {
      settingAndStance: "O neuropsicólogo atua em consultórios, hospitais gerais e neurológicos, clínicas de reabilitação, centros de referência em envelhecimento e equipes de neurodesenvolvimento, em diálogo constante com neurologistas, psiquiatras, fonoaudiólogos, terapeutas ocupacionais e educadores. Sua postura combina rigor psicométrico com raciocínio clínico qualitativo: um escore rebaixado em um teste isolado nunca define um diagnóstico por si só, devendo ser interpretado à luz da escolaridade, cultura, história pré-mórbida, estado emocional, sono, uso de medicações e impacto funcional real. A avaliação busca desvendar 'como' e 'por que' o paciente erra ou acerta (análise de processos), e não apenas quantificar pontos. Na interface com a psicofarmacologia, o psicólogo mantém postura colaborativa e baseada em evidências, integrando psicoterapia e reabilitação ao tratamento médico quando indicado.",
      coreTechniques: [
        {
          name: "Anamnese Neuropsicológica Detalhada e Entrevista com Informantes",
          howItWorks: "Investiga história do desenvolvimento, escolaridade, ocupação, início e curso dos sintomas (agudo como em AVC/TCE ou insidioso como em demências), uso de medicações e funcionalidade nas atividades da vida diária (AVDs). Em casos de baixa consciência do déficit (anosognosia) ou infância/velhice, a escuta de familiares e professores é indispensável."
        },
        {
          name: "Bateria de Testes Padronizados (SATEPSI) e Análise Qualitativa de Processos",
          howItWorks: "Seleciona instrumentos com evidências de validade e normas brasileiras adequadas à idade e escolaridade para examinar atenção, memória, linguagem, funções executivas, visoconstrução e cognição social. Combina a análise quantitativa (escores Z, T e percentis) com a observação qualitativa de estratégias, fadiga, impulsividade e dissociações."
        },
        {
          name: "Reabilitação Cognitiva Holística, Compensação e Aprendizagem Sem Erros",
          howItWorks: "Estrutura planos terapêuticos centrados em objetivos significativos da vida real (retornar ao trabalho, gerir medicações, organizar estudos), combinando treino de habilidades, modificação ambiental, uso de dispositivos compensatórios externos e suporte emocional ao luto pelas perdas cognitivas."
        },
        {
          name: "Psicoeducação sobre Psicofármacos e Interlocução Interdisciplinar",
          howItWorks: "Esclarece dúvidas gerais sobre adesão, latência terapêutica e efeitos cotidianos do tratamento medicamentoso, monitora mudanças comportamentais e cognitivas durante a psicoterapia e, com autorização do paciente, compartilha informações técnicas com o psiquiatra ou neurologista responsável."
        }
      ],
      ethicalBoundaries: "No Brasil, a interface com a psicofarmacologia possui uma fronteira legal e ética inegociável estabelecida pela Lei nº 12.842/2013 (Lei do Ato Médico) e pelo Código de Ética Profissional do Psicólogo: psicólogos NÃO prescrevem medicamentos, NÃO ajustam dosagens, NÃO indicam substâncias específicas e NÃO orientam pacientes a iniciar ou suspender psicofármacos por conta própria. O papel ético do psicólogo limita-se à psicoeducação, ao acolhimento de barreiras de adesão, à observação de efeitos comportamentais/adversos e ao encaminhamento ou diálogo interprofissional com o médico assistente. Na avaliação neuropsicológica, exige-se uso exclusivo de testes favoráveis no SATEPSI (Resolução CFP nº 31/2022), elaboração rigorosa de laudos conforme a Resolução CFP nº 06/2019 e vigilância constante contra o neuroreducionismo que reduz sofrimento subjetivo e determinantes sociais a meras alterações cerebrais."
    },

    branches: [
      { name: "Lobos Cerebrais, Luria & Neuroplasticidade", desc: "As 3 unidades funcionais de Alexander Luria, sistemas funcionais complexos, lateralização e reserva cognitiva.", levelId: "neu-teoria-funcoes" },
      { name: "Funções Executivas & Córtex Pré-Frontal", desc: "Controle inibitório, memória operacional, flexibilidade cognitiva (Miyake), circuitos frios/quentes e síndrome disexecutiva.", levelId: "neu-teoria-executivas" },
      { name: "Neurobiologia da Memória, Linguagem & Emoção", desc: "Hipocampo e caso H.M. (Brenda Milner), redes da linguagem (Broca/Wernicke) e Marcador Somático (António Damásio).", levelId: "neu-teoria-memoria-emocao" },
      { name: "Psicofarmacologia Básica: Classes & Sinapses", desc: "Neurotransmissores, ISRS/IRSN, estabilizadores de humor, antipsicóticos, benzodiazepínicos, estimulantes e latência terapêutica.", levelId: "neu-teoria-psicofarmacologia" },
      { name: "TDAH & TEA na Neuropsicologia", desc: "Redes fronto-estriatais, perfil executivo, cognição social, avaliação diferencial e estratégias ecológicas de manejo.", levelId: "neu-problema-tdah" },
      { name: "Doença de Alzheimer, Demências & Reserva Cognitiva", desc: "Comprometimento cognitivo leve (CCL), Alzheimer, demência vascular/frontotemporal e proteção pela reserva cognitiva.", levelId: "neu-problema-alzheimer" },
      { name: "Afasias, AVC, TCE & Reabilitação Cognitiva", desc: "Afasias, heminegligência, síndromes frontais, aprendizagem sem erros e reabilitação holística (Barbara Wilson).", levelId: "neu-problema-tce-avc" },
      { name: "Adesão, Efeitos Colaterais & Interface Psiquiatria", desc: "Síndrome de descontinuação, limites legais (Lei 12.842/2013), psicoterapia combinada e trabalho em rede.", levelId: "neu-problema-psicofarmacos" }
    ],

    everydayExample: {
      title: "Por que a mudança de rotina após um AVC exige mais do que 'força de vontade'?",
      scenario: "Seu Antônio, 64 anos, sofreu um AVC isquêmico envolvendo o hemisfério frontal direito e, após alta hospitalar, a família reclama que ele se tornou 'teimoso e desorganizado': começa a cozinhar sem desligar o fogão, repete a mesma pergunta várias vezes e diz não ter nenhum problema.",
      breakdown: [
        "Síndrome disexecutiva (3ª Unidade de Luria): a lesão pré-frontal comprometeu o planejamento sequencial, o monitoramento de erros e a flexibilidade cognitiva, não se tratando de 'teimosia moral'.",
        "Anosognosia (redução da autopercepção do déficit): frequente em lesões do hemisfério direito, faz o paciente genuinamente não perceber suas limitações recém-adquiridas.",
        "Avaliação neuropsicológica direcionada: mapeia quais capacidades estão preservadas (como linguagem oral e memória remota) para usá-las como âncora na reabilitação.",
        "Reabilitação compensatória (Barbara Wilson) e orientação familiar: adaptar a cozinha com sinalizações visuais seguras, rotinas escritas e psicoeducação da família reduz conflitos e preserva dignidade."
      ]
    },

    clinicalView: {
      title: "Aplicações Práticas da Neuropsicologia & Psicofarmacologia",
      items: [
        {
          label: "Diagnóstico Diferencial Complexo",
          text: "Auxilia equipes médicas e psicológicas a diferenciar pseudodemência depressiva de demência inicial, atrasos pedagógicos de transtornos específicos da aprendizagem, e TDAH de quadros ansiosos ou privação de sono."
        },
        {
          label: "Reabilitação Funcional & Inclusão",
          text: "Traduz resultados de testes em adaptações escolares, laborais e domésticas concretas para pessoas com TEA, TDAH, sequelas de AVC/TCE, epilepsia ou demências em estágio inicial."
        },
        {
          label: "Cuidado Integrado com a Psiquiatria",
          text: "Fortalece a adesão terapêutica e a segurança do paciente por meio de psicoeducação sobre latência, efeitos colaterais e sinais de alerta, articulando psicoterapia e medicação sem sobrepor competências."
        }
      ]
    },

    myths: [
      {
        myth: "O cérebro adulto não muda mais; após uma lesão cerebral ou na velhice não há nada a fazer.",
        reality: "A neuroplasticidade persiste por toda a vida. Embora a recuperação total nem sempre seja possível após lesões extensas, a reabilitação neuropsicológica baseada em compensação e reorganização funcional gera ganhos expressivos de autonomia e qualidade de vida."
      },
      {
        myth: "Existem pessoas de 'cérebro esquerdo' (lógicas) e pessoas de 'cérebro direito' (criativas).",
        reality: "Embora existam especializações funcionais relativas (como redes da linguagem frequentemente dominantes à esquerda), estudos de neuroimagem provam que criatividade, matemática e emoção dependem de redes integradas que recrutam ambos os hemisférios continuamente via corpo caloso."
      },
      {
        myth: "Antidepressivos causam vício imediato, mudam a personalidade da pessoa ou podem ser suspensos assim que ela se sente melhor.",
        reality: "Antidepressivos como os ISRS não geram dependência química nos moldes de substâncias de abuso nem 'apagam' a personalidade, mas exigem uso contínuo conforme prescrição médica e desmame gradual para evitar recaídas e síndrome de descontinuação."
      }
    ],

    critiquesAndDebates: "O crescimento acelerado das neurociências nas últimas décadas trouxe avanços notáveis, mas também críticas epistemológicas e éticas essenciais. Filósofos da ciência e psicólogos críticos alertam para o risco do neurocentrismo e do neuroreducionismo — a tendência de explicar fenômenos sociais, educacionais e subjetivos complexos exclusivamente por imagens cerebrais ou desequilíbrios químicos simplificados (como a popular, porém cientificamente superada, hipótese reducionista de que a depressão seria causada por uma simples 'falta de serotonina'). Na avaliação neuropsicológica, persiste o debate sobre a validade ecológica dos testes tradicionais de lápis e papel: um paciente pode ir bem em tarefas estruturadas de consultório e ainda assim falhar severamente nas demandas desestruturadas da vida cotidiana, o que impulsiona o desenvolvimento de medidas ecológicas e em realidade virtual. Outro desafio crucial no Brasil é a escassez de normas psicométricas ajustadas para populações de baixa escolaridade, contextos rurais e diversidade cultural, sob risco de falsos positivos diagnósticos. No campo da psicofarmacologia, intensos debates envolvem a hipermedicalização do sofrimento cotidiano, a inflação diagnóstica infantil, o financiamento da indústria farmacêutica em ensaios clínicos e a necessidade de ampliar o acesso a psicoterapias baseadas em evidências e políticas públicas de saúde mental como primeira linha ou complemento indispensável.",

    studyQuestions: [
      "Como o conceito de sistemas funcionais complexos e as Três Unidades Funcionais de Luria superam tanto o localizacionismo rígido quanto o holismo difuso?",
      "De que modo o caso H.M. (Scoville & Milner) e a Hipótese do Marcador Somático (Damásio) transformaram nossa compreensão sobre memória e tomada de decisão racional?",
      "Qual é o limite legal e ético do psicólogo brasileiro (Lei nº 12.842/2013) em relação aos psicofármacos, e como ele pode contribuir de forma decisiva no cuidado conjunto com o psiquiatra?"
    ],

    references: {
      books: [
        "Damásio, A. R. (2012). O erro de Descartes: Emoção, razão e o cérebro humano (3ª ed., D. Vicente & G. Segurado, Trads.). Companhia das Letras. (Obra original publicada em 1994)",
        "Fuentes, D., Malloy-Diniz, L. F., Camargo, C. H. P., & Cosenza, R. M. (Orgs.). (2014). Neuropsicologia: Teoria e prática (2ª ed.). Artmed.",
        "Kandel, E. R., Koester, J. D., Mack, S. H., & Siegelbaum, S. A. (2021). Principles of neural science (6th ed.). McGraw-Hill.",
        "Luria, A. R. (1981). Fundamentos de neuropsicologia (J. A. Ricardo, Trad.). Livros Técnicos e Científicos; Edusp. (Obra original publicada em 1973)",
        "Stahl, S. M. (2021). Stahl's essential psychopharmacology: Neuroscientific basis and practical applications (5th ed.). Cambridge University Press."
      ],
      articles: [
        "Bechara, A., Damasio, A. R., Damasio, H., & Anderson, S. W. (1994). Insensitivity to future consequences following damage to human prefrontal cortex. Cognition, 50(1–3), 7–15.",
        "Diamond, A. (2013). Executive functions. Annual Review of Psychology, 64, 135–168.",
        "Miyake, A., Friedman, N. P., Emerson, M. J., Witzki, A. H., Howerter, A., & Wager, T. D. (2000). The unity and diversity of executive functions and their contributions to complex 'frontal lobe' tasks: A latent variable analysis. Cognitive Psychology, 41(1), 49–100.",
        "Scoville, W. B., & Milner, B. (1957). Loss of recent memory after bilateral hippocampal lesions. Journal of Neurology, Neurosurgery & Psychiatry, 20(1), 11–21."
      ]
    }
  });

  /* =========================================================================
   * 4) METODOLOGIA DE PESQUISA & PRÁTICA BASEADA EM EVIDÊNCIAS (pesquisa)
   * ========================================================================= */
  api.registerArea({
    id: "pesquisa",
    tagline: "Rigor científico, pluralidade metodológica (quanti, quali e mista), leitura crítica, ética em pesquisa e Prática Baseada em Evidências (PBEP).",
    summary: "A Metodologia de Pesquisa e a Prática Baseada em Evidências em Psicologia (PBEP) constituem a espinha dorsal científica da profissão, capacitando estudantes, pesquisadores e clínicos a produzir, avaliar criticamente e aplicar conhecimento confiável. Longe de restringir a ciência a um único método, a área integra com rigor epistemológico delineamentos quantitativos experimentais e quase-experimentais, investigações qualitativas aprofundadas, métodos mistos, revisões sistemáticas e metanálises. Seu estudo oferece ferramentas indispensáveis para distinguir correlação de causalidade, interpretar corretamente tamanhos de efeito e intervalos de confiança, conduzir análises temáticas reflexivas, estruturar projetos e TCCs segundo as normas APA e identificar pseudociências e vieses de pesquisa. Orientada pela integridade ética (sistema CEP/CONEP) e pelo movimento contemporâneo de Ciência Aberta, a disciplina conecta a produção acadêmica à tomada de decisão clínica e institucional responsável.",

    epistemology: {
      origin: "A metodologia científica em Psicologia nasceu do esforço de transformar questões filosóficas sobre a mente em hipóteses empiricamente testáveis desde a fundação do laboratório de Wilhelm Wundt em Leipzig (1879). No início do século XX, avanços decisivos da estatística inferencial conduzidos por Karl Pearson, Ronald Fisher (planejamento experimental, randomização e análise de variância) e Jerzy Neyman e Egon Pearson (testes de hipótese e erros Tipo I e II) moldaram o modelo quantitativo clássico da pesquisa psicológica. No plano epistemológico, Karl Popper publicou 'A Lógica da Pesquisa Científica' (1934), propondo o critério da falseabilidade como fronteira entre afirmações científicas e dogmas infalseáveis, enquanto Thomas Kuhn (1962) mostrou como paradigmas científicos evoluem histórica e comunitariamente. Paralelamente, tradições fenomenológicas, etnográficas e hermenêuticas consolidaram metodologias qualitativas dedicadas à compreensão dos significados humanos — sistematizadas em obras seminais como 'Análise de Conteúdo' de Laurence Bardin (1977) e a Grounded Theory de Barney Glaser e Anselm Strauss (1967). Em 1963, Donald Campbell e Julian Stanley publicaram o clássico tratado sobre delineamentos experimentais e quase-experimentais, definindo o vocabulário moderno de validade interna e externa nas ciências sociais e comportamentais.",
      historicalContext: "Nas décadas de 1970 e 1980, diante do acúmulo exponencial de estudos com resultados conflitantes, Gene Glass cunhou o termo 'metanálise' (1976) — inicialmente justamente para avaliar a eficácia das psicoterapias — inaugurando a era das sínteses quantitativas de evidências, posteriormente padronizadas por iniciativas como a Colaboração Cochrane e o protocolo PRISMA. Na década de 1990, a Medicina Baseada em Evidências (David Sackett e colaboradores) inspirou debates intensos na Psicologia sobre eficácia terapêutica, culminando no documento histórico da Força-Tarefa Presidencial da American Psychological Association (APA, 2006), que estabeleceu a Prática Baseada em Evidências em Psicologia (PBEP) em um tripé equilibrado e pluralista. No campo qualitativo, Virginia Braun e Victoria Clarke publicaram em 2006 o artigo 'Using Thematic Analysis in Psychology', revolucionando a transparência metodológica da pesquisa qualitativa contemporânea, enquanto John Creswell sistematizou a integração rigorosa dos métodos mistos. A partir de 2011–2015, a chamada Crise de Replicação — simbolizada pelo Reproducibility Project: Psychology publicado na revista 'Science' (Open Science Collaboration, 2015) — expôs vulnerabilidades graves como viés de publicação, p-hacking e amostras subdimensionadas, catalisando a maior reforma metodológica da história recente da área: o movimento de Ciência Aberta.",
      objectAndPurpose: "O objeto de estudo da Metodologia de Pesquisa em Psicologia são os princípios lógicos, epistemológicos, procedimentais e éticos pelos quais o conhecimento psicológico é planejado, coletado, analisado, sintetizado e criticamente avaliado. Sua finalidade científica consiste em minimizar vieses cognitivos e sistemáticos — tanto do pesquisador quanto dos instrumentos — para aproximar-se de inferências válidas, replicáveis ou hermeneuticamente densas e transparentes. No cotidiano profissional, essa formação capacita o psicólogo a ser um consumidor crítico de artigos científicos, evitando modismos sem respaldo empírico, integrando evidências atualizadas à sua expertise clínica e às singularidades culturais de cada paciente. Em última análise, pesquisar com rigor e ética é uma forma concreta de proteção social à população atendida."
    },

    authors: [
      {
        name: "Karl Raimund Popper",
        period: "1902–1994",
        landmarkWorks: "A Lógica da Pesquisa Científica (1934/1959); Conjecturas e Refutações (1963)",
        contribution: "Filósofo da ciência que criticou o indutivismo ingênuo e propôs a falseabilidade (refutabilidade) como critério de demarcação científica. Segundo Popper, nenhuma coleção de observações favoráveis 'prova' definitivamente uma teoria universal, mas uma teoria só é científica se formular previsões arriscadas capazes de serem refutadas por evidências empíricas. Sua epistemologia orienta o pensamento crítico contra teorias ad hoc, raciocínios circulares e práticas pseudocientíficas na psicologia."
      },
      {
        name: "Donald T. Campbell",
        period: "1916–1996",
        landmarkWorks: "Experimental and Quasi-Experimental Designs for Research (com Julian Stanley, 1963); Experimental and Quasi-Experimental Designs for Generalized Causal Inference (Shadish, Cook & Campbell, 2002)",
        contribution: "Psicólogo social e metodólogo que estruturou a gramática da inferência causal nas ciências humanas e comportamentais. Sistematizou os tipos de validade (interna, externa, de construto e de conclusão estatística) e catalogou ameaças específicas que distorcem resultados de pesquisas aplicadas, como maturação, regressão à média e viés de seleção. Desenvolveu delineamentos quase-experimentais rigorosos que permitem avaliar políticas públicas, escolas e intervenções clínicas onde a randomização plena não é viável."
      },
      {
        name: "Laurence Bardin",
        period: "1945–presente",
        landmarkWorks: "Análise de Conteúdo (1977/2016)",
        contribution: "Professora da Universidade de Paris V cuja obra tornou-se o manual mais influente da pesquisa qualitativa nas ciências humanas e da saúde no Brasil. Definiu a Análise de Conteúdo como um conjunto de técnicas sistemáticas de análise das comunicações voltadas a produzir inferências sobre as condições de produção e recepção das mensagens. Organizou o procedimento em três polos rigorosos — pré-análise (leitura flutuante e constituição do corpus), exploração do material (codificação e categorização) e tratamento/interpretação inferencial dos resultados."
      },
      {
        name: "Virginia Braun & Victoria Clarke",
        period: "Contemporâneas",
        landmarkWorks: "Using Thematic Analysis in Psychology (2006); Thematic Analysis: A Practical Guide (2022)",
        contribution: "Psicólogas críticas da Nova Zelândia e do Reino Unido que sistematizaram a Análise Temática Reflexiva em um guia acessível e epistemologicamente rigoroso. Diferenciaram temas (padrões compartilhados de significado ancorados em um conceito organizador central) de meros 'resumos de tópicos' de entrevista, estruturando seis fases recursivas de análise. Destacaram que a subjetividade reflexiva do pesquisador não é um 'viés a eliminar' na pesquisa qualitativa, mas um recurso analítico que exige transparência teórica e autocrítica contínua."
      },
      {
        name: "John W. Creswell & Força-Tarefa da APA para PBEP",
        period: "Creswell (1945–presente); APA Presidential Task Force (2006)",
        landmarkWorks: "Projeto de Pesquisa: Métodos Qualitativo, Quantitativo e Misto (Creswell & Creswell, 2021); Evidence-Based Practice in Psychology (APA, 2006)",
        contribution: "John Creswell consolidou o ensino mundial de projetos de pesquisa integrando tradições quantitativas, qualitativas e delineamentos de métodos mistos (convergente, sequencial explanatório e sequencial exploratório), enfatizando a coerência entre concepção filosófica, pergunta de pesquisa e técnica. Em paralelo, a Força-Tarefa Presidencial da APA (2006) definiu oficialmente a Prática Baseada em Evidências em Psicologia (PBEP), conciliando ciência rigorosa, julgamento clínico qualificado e respeito à diversidade cultural e às preferências do paciente."
      }
    ],

    deepConcepts: [
      {
        term: "Falseabilidade (Popper), Variáveis e Delineamentos Experimentais (Campbell)",
        shortPlain: "Uma hipótese científica precisa ser falseável, isto é, especificar que tipo de evidência a refutaria. Os delineamentos experimentais de Campbell organizam grupos, variáveis e controles para testar relações de causa e efeito com alta validade interna.",
        deepAnalysis: "Pelo critério de falseabilidade de Karl Popper (1934), uma teoria que 'explica' retrospectivamente qualquer resultado possível — tanto A quanto o oposto de A — não produz conhecimento científico testável. Para submeter hipóteses a testes empíricos rigorosos, a pesquisa quantitativa operacionaliza variáveis independentes (VI — o fator manipulado ou preditor), variáveis dependentes (VD — o desfecho mensurado) e variáveis confundidoras (fatores externos que podem oferecer explicações alternativas). No topo da capacidade de inferência causal situam-se os delineamentos experimentais verdadeiros, como os Ensaios Clínicos Randomizados (ECR), caracterizados por manipulação da VI, grupo controle (lista de espera, tratamento usual ou controle ativo), alocação aleatória (randomização que equilibra variáveis conhecidas e desconhecidas entre grupos) e, quando possível, cegamento de avaliadores. Donald Campbell e colaboradores (1963/2002) diferenciaram quatro validades cruciais: validade interna (grau de segurança de que a VI realmente causou a mudança na VD, ameaçada por história, maturação, testagem, regressão à média e atrição), validade externa (generalização dos resultados para outras populações e contextos ecológicos), validade de construto (adequação da operacionalização teórica) e validade de conclusão estatística. Quando a randomização é ética ou logisticamente inviável, utilizam-se delineamentos quase-experimentais (como séries temporais interrompidas e grupos não equivalentes) ou estudos observacionais (transversais, caso-controle e coortes longitudinais), sempre reconhecendo seus limites de causalidade.",
        clinicalOrPracticalIllustration: "Se pacientes com sintomas severos melhoram após uma terapia alternativa sem grupo controle, essa melhora pode dever-se à regressão à média, à remissão espontânea ou ao efeito placebo — e não ao método testado. Um ECR com controle ativo e avaliação cega isola o efeito específico da intervenção."
      },
      {
        term: "Estatística Inferencial: Correlação vs. Causalidade, Valor-p e Tamanho de Efeito",
        shortPlain: "Duas variáveis caminharem juntas (correlação) não prova que uma cause a outra, pois pode haver causalidade reversa ou uma terceira variável oculta. Além disso, um resultado 'estatisticamente significativo' (p < 0,05) não informa sozinho se o efeito é grande ou clinicamente relevante.",
        deepAnalysis: "A leitura crítica em Psicologia exige distinguir rigorosamente associação estatística de causalidade: uma correlação elevada (como o coeficiente r de Pearson, entre -1 e +1) indica covariância, mas nunca descarta causalidade reversa nem o problema da terceira variável confundidora. No teste de significância da hipótese nula (NHST), confronta-se a hipótese nula (H0 — ausência de efeito ou diferença) com a hipótese alternativa (H1), controlando o Erro Tipo I (falso positivo, rejeitar H0 quando ela é verdadeira, geralmente limitado a alfa = 0,05) e o Erro Tipo II (falso negativo, falhar em detectar um efeito real, inversamente ligado ao poder estatístico, desejavelmente >= 0,80). Um erro conceitual gravíssimo e frequente é interpretar o valor-p como 'a probabilidade de a hipótese nula ser verdadeira': tecnicamente, o valor-p é apenas a probabilidade de observar dados tão extremos quanto os obtidos (ou mais) assumindo que H0 seja verdadeira. Com amostras gigantescas, diferenças minúsculas e sem utilidade clínica tornam-se 'estatisticamente significativas'; inversamente, em amostras muito pequenas, efeitos reais importantes passam despercebidos. Por essa razão, as normas contemporâneas da APA exigem reportar sempre medidas de tamanho de efeito (como o d de Cohen para diferenças entre médias, r para associações ou eta quadrado para variância explicada) acompanhadas de intervalos de confiança (ex.: IC 95%), permitindo avaliar tanto a magnitude prática quanto a precisão da estimativa.",
        clinicalOrPracticalIllustration: "Uma pesquisa pode encontrar correlação significativa entre maior tempo em redes sociais e sintomas depressivos em adolescentes, mas sem acompanhamento longitudinal ou experimento não se sabe se as redes causam depressão, se jovens deprimidos usam mais redes ou se conflitos familiares impulsionam ambos. Da mesma forma, uma intervenção com p = 0,001 mas tamanho de efeito d = 0,08 pode ter impacto quase imperceptível na vida real do paciente."
      },
      {
        term: "O Tripé da Prática Baseada em Evidências em Psicologia (PBEP — APA, 2006)",
        shortPlain: "A PBEP não é aplicar protocolos engessados de forma mecânica, mas integrar três pilares inseparáveis: a melhor evidência científica disponível, a expertise clínica do profissional e as características, cultura e preferências do paciente.",
        deepAnalysis: "Em 2006, a Força-Tarefa Presidencial da APA definiu oficialmente a Prática Baseada em Evidências em Psicologia (PBEP) como 'a integração da melhor pesquisa disponível com a expertise clínica no contexto das características, da cultura e das preferências do paciente'. O primeiro pilar — melhor evidência de pesquisa — valoriza a pluralidade metodológica conforme a pergunta clínica: ensaios clínicos randomizados e metanálises respondem melhor sobre eficácia de intervenções, estudos naturalísticos avaliam efetividade em serviços reais, e pesquisas qualitativas esclarecem a experiência subjetiva do cuidado e barreiras de adesão. O segundo pilar — expertise clínica — abrange a competência do psicólogo para realizar avaliação e formulação de caso rigorosas, construir aliança terapêutica empática, adaptar decisões em tempo real, monitorar sistematicamente o progresso do paciente (Routine Outcome Monitoring — ROM) e reconhecer os próprios vieses. O terceiro pilar — características, cultura e preferências do paciente — considera valores pessoais, identidade racial e de gênero, espiritualidade, condições socioeconômicas, prontidão para mudança e escolhas informadas. Assim concebida, a PBEP rejeita tanto o 'vale-tudo' anticientífico baseado apenas em intuição pessoal quanto o manualismo rígido que ignora a singularidade histórica e relacional da pessoa atendida.",
        clinicalOrPracticalIllustration: "Ao atender um paciente com TOC, a PBEP aponta a Exposição e Prevenção de Resposta (EPR) como intervenção de altíssima evidência, mas cabe à expertise clínica construir a hierarquia de exposições em colaboração sensível com os valores culturais, o ritmo e as prioridades concretas daquele paciente."
      },
      {
        term: "Pesquisa Qualitativa: Análise de Conteúdo (Bardin) e Análise Temática Reflexiva (Braun & Clarke)",
        shortPlain: "A pesquisa qualitativa investiga sentidos, vivências e processos simbólicos em profundidade, sem buscar generalização numérica, mas compreensão densa e rigorosa. A Análise de Conteúdo (Bardin) e a Análise Temática Reflexiva (Braun & Clarke) são dois dos métodos analíticos mais consagrados na área.",
        deepAnalysis: "Diferentemente da lógica estatístico-amostral quantitativa, a pesquisa qualitativa parte de tradições interpretativas, fenomenológicas, construtivistas ou críticas para explorar como sujeitos e grupos produzem significados em seus contextos históricos e culturais. Entre seus delineamentos mais influentes figuram a Fenomenologia (descrição da experiência vivida), a Teoria Fundamentada nos Dados (Grounded Theory, voltada à geração indutiva de modelos teóricos), a Etnografia, o Estudo de Caso em profundidade e a Pesquisa-Ação participativa. Para analisar corpora textuais (entrevistas, grupos focais, diários de campo e documentos), Laurence Bardin (1977/2016) estruturou a Análise de Conteúdo em três fases: pré-análise (leitura flutuante, escolha dos documentos, hipóteses e indicadores), exploração do material (recorte em unidades de registro e classificação em categorias mutuamente exclusivas e pertinentes) e tratamento/inferência dos resultados. Complementando e renovando esse campo, Virginia Braun e Victoria Clarke (2006/2022) formularam a Análise Temática Reflexiva em seis fases não lineares: (1) familiarização com os dados, (2) geração de códigos iniciais, (3) construção de temas preliminares, (4) revisão dos temas em relação aos dados e ao conjunto, (5) definição e nomeação dos temas e (6) produção do relatório analítico. O rigor qualitativo não é medido por p-valor, mas por critérios próprios de confiabilidade (Lincoln & Guba): credibilidade, reflexividade explícita do pesquisador, descrição densa para transferibilidade, auditoria metodológica, triangulação de fontes e saturação teórica (ou poder de informação de Malterud).",
        clinicalOrPracticalIllustration: "Um estudo sobre o luto de familiares de pacientes em UTI utiliza entrevistas semiestruturadas e Análise Temática Reflexiva para compreender sentidos de desamparo e acolhimento que escalas numéricas fechadas não captariam, registrando em diário reflexivo como a própria vivência da pesquisadora dialoga com a interpretação."
      },
      {
        term: "Revisão Sistemática, Metanálise, Estratégia PICO e Protocolo PRISMA",
        shortPlain: "Uma revisão sistemática reúne toda a evidência disponível sobre uma pergunta específica usando critérios transparentes e reproduzíveis para evitar a seleção enviesada de artigos. Quando combina estatisticamente os resultados dos estudos incluídos, realiza uma metanálise.",
        deepAnalysis: "Ao contrário de uma revisão narrativa tradicional — útil para introduções conceituais, mas vulnerável à escolha subjetiva dos artigos que confirmam a opinião do autor —, a revisão sistemática segue um protocolo prévio e auditável (frequentemente registrado na base PROSPERO). O processo inicia-se com a formulação clara da pergunta clínica pela estratégia PICO: População/Problema, Intervenção/Exposição, Comparador e Desfecho (Outcome) — existindo variações como PICo ou SPIDER para revisões qualitativas. A partir da pergunta, constroem-se strings de busca com descritores controlados e operadores booleanos (AND, OR, NOT) aplicados a múltiplas bases (como PsycINFO, PubMed, SciELO, Web of Science e Scopus), com triagem independente por pelo menos dois revisores. O protocolo PRISMA 2020 (Page et al., 2021) padroniza o relato em um checklist de 27 itens e em um fluxograma que documenta exatamente quantos artigos foram identificados, duplicados, excluídos e incluídos com suas respectivas justificativas. Todo estudo incluído passa por avaliação formal de risco de viés; quando os dados são suficientemente comparáveis, conduz-se uma metanálise que calcula o efeito combinado ponderado (exibido no gráfico de floresta ou forest plot), mede a inconsistência entre estudos pela estatística de heterogeneidade (I²) e investiga indícios de viés de publicação por meio do gráfico de funil (funnel plot).",
        clinicalOrPracticalIllustration: "Antes de escolher um protocolo para prevenção de burnout docente em uma rede municipal, um psicólogo consulta uma revisão sistemática com metanálise estruturada via PRISMA, verificando no forest plot o tamanho de efeito combinado das intervenções organizacionais versus individuais e checando o risco de viés dos estudos originais."
      },
      {
        term: "Crise de Replicação, Práticas Questionáveis (QRPs) e Ciência Aberta",
        shortPlain: "Na década de 2010, grandes projetos de replicação revelaram que muitos achados clássicos publicados em Psicologia não se repetiam em novos testes rigorosos. Em resposta, o movimento de Ciência Aberta criou ferramentas como pré-registro e compartilhamento de dados para blindar a credibilidade científica.",
        deepAnalysis: "Em 2015, a Open Science Collaboration publicou na revista 'Science' o marco Reproducibility Project: Psychology, tentando replicar 100 estudos de três periódicos de alto prestígio: apenas cerca de 36% a 39% das replicações alcançaram significância estatística na mesma direção, com tamanhos de efeito médios reduzidos aproximadamente à metade dos originais. Essa crise de replicação não significou o fracasso da psicologia como ciência, mas revelou incentivos acadêmicos distorcidos ('publique resultados inéditos e significativos ou pereça') que alimentavam Práticas Questionáveis de Pesquisa (QRPs — Questionable Research Practices). Entre as principais QRPs figuram o p-hacking (testar múltiplas variáveis, excluir participantes seletivamente ou parar a coleta de dados no exato momento em que p cruza 0,05), o HARKing (Hypothesizing After the Results are Known — apresentar uma descoberta exploratória como se fosse hipótese prévia), o viés de publicação ou efeito gaveta (estudos com resultados nulos ficam engavetados) e amostras com baixo poder estatístico que inflacionam falsos positivos. A resposta construtiva da comunidade científica consolidou-se no movimento de Ciência Aberta: pré-registro público de hipóteses, cálculo amostral e plano analítico antes da coleta de dados (em plataformas como OSF ou AsPredicted); Relatórios Registrados (Registered Reports), nos quais o periódico avalia e aceita o artigo pela qualidade teórica e metodológica antes de conhecer os resultados; compartilhamento ético e anonimizado de bancos de dados, materiais e scripts estatísticos; e valorização de estudos colaborativos multicêntricos (como o Psychological Science Accelerator).",
        clinicalOrPracticalIllustration: "Um mestrando que pré-registra na Open Science Framework suas hipóteses, critérios de exclusão e plano de análise antes de aplicar seus questionários protege sua pesquisa contra o autoengano do p-hacking e distingue claramente análises confirmatórias de descobertas exploratórias no TCC ou dissertação."
      }
    ],

    methodology: {
      settingAndStance: "O pesquisador e o profissional orientado por evidências atuam em universidades, laboratórios, serviços públicos de saúde e educação, clínicas e instituições de políticas públicas, mantendo postura de ceticismo construtivo, transparência e humildade epistêmica. Em vez de buscar provas para confirmar crenças prévias, o método científico exige formular perguntas claras, escolher o delineamento (quantitativo, qualitativo ou misto) mais adequado ao fenômeno investigado e explicitar abertamente limitações e conflitos de interesse. A qualidade de uma pesquisa é julgada pela coerência entre problema, teoria, método, análise e ética — nunca pelo apelo midiático de sua conclusão. No consultório ou na instituição, essa mesma postura traduz-se em atualização contínua, leitura crítica de fontes primárias e avaliação sistemática dos resultados das próprias intervenções.",
      coreTechniques: [
        {
          name: "Formulação PICO, Busca em Bases Científicas e Fluxograma PRISMA",
          howItWorks: "Traduz dúvidas clínicas ou acadêmicas em perguntas pesquisáveis estruturadas (PICO), constrói estratégias de busca reproduzíveis com descritores e operadores booleanos em bases indexadas e documenta a triagem e a avaliação crítica de risco de viés de forma transparente."
        },
        {
          name: "Planejamento Experimental/Misto e Cálculo Prévio de Poder Amostral",
          howItWorks: "Define variáveis, controles, randomização ou integração quanti-quali (Creswell) antes do início da coleta, estimando o tamanho amostral necessário (ex.: via análise de poder) para evitar estudos subdimensionados e inconclusivos."
        },
        {
          name: "Entrevistas Semiestruturadas, Diário Reflexivo e Análise Temática (Braun & Clarke / Bardin)",
          howItWorks: "Conduz escutas qualitativas abertas que preservam a voz dos participantes sem induzir respostas, articulando transcrição fiel, codificação sistemática, revisão iterativa de temas e registro reflexivo contínuo do posicionamento do pesquisador."
        },
        {
          name: "Pré-Registro, Leitura Crítica de Artigos e Monitoramento de Desfechos (ROM)",
          howItWorks: "Registra publicamente hipóteses e planos de análise antes da coleta (Ciência Aberta), avalia criticamente artigos verificando amostra, controle, tamanho de efeito e conflitos de interesse, e utiliza escalas breves de acompanhamento em clínica para verificar se o paciente realmente melhora."
        }
      ],
      ethicalBoundaries: "Toda pesquisa envolvendo seres humanos no Brasil deve ser submetida previamente ao sistema CEP/CONEP via Plataforma Brasil, obedecendo à Resolução CNS nº 466/2012 (normas gerais de ética em pesquisa com seres humanos) e à Resolução CNS nº 510/2016 (específica para pesquisas em Ciências Humanas e Sociais), além do artigo 16 do Código de Ética Profissional do Psicólogo (Resolução CFP nº 10/2005). Os pilares éticos incluem autonomia e registro de consentimento livre e esclarecido (TCLE — ou assentimento TALE para crianças e adolescentes, em linguagem compreensível), beneficência, não maleficência, justiça, sigilo absoluto de dados identificáveis e devolutiva ética aos participantes. Constituem violações gravíssimas à integridade científica o plágio, a fabricação ou falsificação de dados, o p-hacking deliberado, a autoria indevida e a omissão de conflitos de interesse financeiros ou institucionais."
    },

    branches: [
      { name: "Delineamentos Quantitativos & Experimentais", desc: "Falseabilidade (Popper), variáveis (VI/VD), grupo controle, randomização e validades de Campbell.", levelId: "pes-teoria-metodos" },
      { name: "Estatística Aplicada & PBEP", desc: "Correlação vs. causalidade, valor-p, tamanho de efeito, poder estatístico e o tripé da PBEP (APA, 2006).", levelId: "pes-teoria-estatistica-pbep" },
      { name: "Pesquisa Qualitativa, Entrevistas & Análise Temática", desc: "Análise de Conteúdo (Bardin), Análise Temática Reflexiva (Braun & Clarke), fenomenologia, Grounded Theory e reflexividade.", levelId: "pes-teoria-qualitativa" },
      { name: "Revisão Sistemática, Metanálise & Protocolo PRISMA", desc: "Estratégia PICO, busca em bases, triagem PRISMA 2020, avaliação de viés, heterogeneidade e forest plot.", levelId: "pes-teoria-revisao" },
      { name: "Instrumentos, Escalas & Métodos Mistos", desc: "Escalas Likert, validade ecológica, triangulação quanti-quali (Creswell) e pesquisa-ação.", levelId: "pes-teoria-instrumentos" },
      { name: "Ética em Pesquisa (CEP) & Crise de Replicação", desc: "TCLE, Resoluções CNS 466/2012 e 510/2016, p-hacking, HARKing, viés de publicação e Ciência Aberta.", levelId: "pes-problema-etica-replicacao" },
      { name: "Leitura Crítica de Artigos & Pseudociências", desc: "Identificação de falácias, amostras enviesadas, conflitos de interesse e critérios de demarcação científica.", levelId: "pes-problema-leitura-critica" },
      { name: "Projetos de Pesquisa, TCC & Normas APA", desc: "Problema de pesquisa, objetivos, hipóteses, escrita acadêmica (APA 7ª ed.) e submissão à Plataforma Brasil.", levelId: "pes-problema-projetos" }
    ],

    everydayExample: {
      title: "Manchete viral nas redes: 'Novo estudo prova que técnica X cura ansiedade em 7 dias!'",
      scenario: "Um vídeo viral divulga uma técnica cara prometendo 'cura comprovada cientificamente da ansiedade em uma semana', citando um artigo recém-publicado em um periódico pouco conhecido.",
      breakdown: [
        "Checagem do delineamento (Campbell): ao abrir o artigo original, nota-se que tinha apenas 18 participantes voluntários, sem grupo controle e sem randomização — impossível inferir causalidade ou descartar efeito placebo.",
        "Análise estatística e QRPs: o artigo mediu 12 escalas diferentes e destacou apenas uma subescala com p = 0,048 e tamanho de efeito mínimo (forte indício de p-hacking e inflação de falsos positivos).",
        "Conflito de interesses e fonte: os autores eram proprietários da marca comercial que vende o curso da técnica e não havia pré-registro nem revisão sistemática independente confirmando o achado.",
        "Filtro da PBEP e pensamento crítico: aplicar leitura crítica protege pacientes de gastos abusivos, falsas promessas e atraso na busca por tratamentos realmente eficazes."
      ]
    },

    clinicalView: {
      title: "Aplicações Práticas de Pesquisa & PBEP na Psicologia",
      items: [
        {
          label: "Decisão Clínica Responsável (PBEP)",
          text: "Permite escolher intervenções sustentadas por evidências sólidas, monitorar sistematicamente se o paciente está evoluindo (ROM) e ajustar a conduta de forma colaborativa e culturalmente sensível."
        },
        {
          label: "Produção de TCC, Iniciação Científica & Pós-Graduação",
          text: "Fornece o roteiro completo para delimitar problemas de pesquisa relevantes, escolher delineamentos quanti, quali ou mistos coerentes, tramitar projetos no CEP e redigir manuscritos em padrão APA 7ª edição."
        },
        {
          label: "Combate a Pseudociências & Avaliação de Políticas Públicas",
          text: "Capacita psicólogos a avaliar programas sociais, escolares e de saúde no SUS/SUAS com indicadores rigorosos e a orientar o público contra terapias sem fundamento empírico ou eticamente danosas."
        }
      ]
    },

    myths: [
      {
        myth: "Pesquisa qualitativa é 'menos científica' ou 'mera opinião subjetiva' porque não usa estatística.",
        reality: "A pesquisa qualitativa possui epistemologia, métodos sistemáticos (como Bardin e Braun & Clarke) e critérios próprios de rigor (reflexividade, transparência, triangulação e credibilidade) indispensáveis para responder a perguntas sobre significados, cultura e vivências subjetivas."
      },
      {
        myth: "A Prática Baseada em Evidências (PBEP) significa seguir um manual único e frio que ignora a singularidade do paciente.",
        reality: "A definição oficial da APA (2006) posiciona a expertise clínica e as características, cultura e preferências do paciente em pé de igualdade com a melhor evidência científica; aplicar protocolos sem adaptação clínica viola a própria PBEP."
      },
      {
        myth: "Se um artigo foi publicado em revista científica e apresenta p < 0,05, sua conclusão está definitivamente provada.",
        reality: "A ciência é autocorretiva e cumulativa: um único estudo pode conter baixo poder amostral, vieses metodológicos ou p-hacking. Confiabilidade robusta nasce da avaliação crítica da qualidade do estudo, de replicações independentes e de revisões sistemáticas."
      }
    ],

    critiquesAndDebates: "O campo da Metodologia de Pesquisa e da PBEP é atravessado por debates epistemológicos altamente produtivos. Uma crítica recorrente aos modelos tradicionais de hierarquia de evidências — que colocam ensaios clínicos randomizados (ECR) no topo absoluto — argumenta que ECRs frequentemente excluem pacientes com comorbidades complexas e vulnerabilidades sociais típicas dos serviços públicos reais, gerando lacuna entre eficácia de laboratório e efetividade ecológica. Representantes de abordagens psicodinâmicas, humanistas e sistêmicas também apontam historicamente o risco de confundir 'ausência de financiamento para ECRs de longo prazo' com 'ausência de evidência de efetividade', reforçando a importância de estudos de processo terapêutico, estudos de caso sistemáticos e pesquisa qualitativa. No interior da própria pesquisa quantitativa, estatísticos e metodólogos debatem a abolição ou reforma radical do limiar binário de p < 0,05 (Wasserstein et al., ASA), propondo maior adoção de estatística bayesiana, modelos multinível e intervalos de confiança. Outra crítica central envolve a sub-representação global na produção psicológica: grande parte das revisões sistemáticas privilegia artigos em inglês de países ricos (viés linguístico e WEIRD), desafiando pesquisadores latino-americanos a fortalecer bases abertas como a SciELO e a adaptar instrumentos com rigor transcultural. Por fim, o surgimento de ferramentas de inteligência artificial na escrita científica e na triagem de revisões impõe novos debates sobre transparência, autoria intelectual, privacidade de participantes e integridade acadêmica.",

    studyQuestions: [
      "Por que um valor-p menor que 0,05 não garante relevância clínica nem prova causalidade, e quais informações complementares devem sempre ser examinadas em um artigo quantitativo?",
      "Como os três pilares da Prática Baseada em Evidências em Psicologia (APA, 2006) dialogam com a pesquisa qualitativa e evitam o engessamento mecânico da clínica?",
      "De que forma as Resoluções CNS nº 466/2012 e nº 510/2016 e as práticas de Ciência Aberta (pré-registro e relato transparente) protegem tanto os participantes quanto a credibilidade científica da Psicologia?"
    ],

    references: {
      books: [
        "Bardin, L. (2016). Análise de conteúdo (L. A. Reto & A. Pinheiro, Trads.). Edições 70. (Obra original publicada em 1977)",
        "Braun, V., & Clarke, V. (2022). Thematic analysis: A practical guide. SAGE.",
        "Creswell, J. W., & Creswell, J. D. (2021). Projeto de pesquisa: Métodos qualitativo, quantitativo e misto (5ª ed., D. R. F. Rosa, Trad.). Penso.",
        "Popper, K. R. (2013). A lógica da pesquisa científica (2ª ed., L. Hegenberg & O. S. da Mota, Trads.). Cultrix. (Obra original publicada em 1934)",
        "Shadish, W. R., Cook, T. D., & Campbell, D. T. (2002). Experimental and quasi-experimental designs for generalized causal inference. Houghton Mifflin."
      ],
      articles: [
        "APA Presidential Task Force on Evidence-Based Practice. (2006). Evidence-based practice in psychology. American Psychologist, 61(4), 271–285.",
        "Braun, V., & Clarke, V. (2006). Using thematic analysis in psychology. Qualitative Research in Psychology, 3(2), 77–101.",
        "Open Science Collaboration. (2015). Estimating the reproducibility of psychological science. Science, 349(6251), aac4716.",
        "Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T. C., Mulrow, C. D., Shamseer, L., Tetzlaff, J. M., Akl, E. A., Brennan, S. E., Chou, R., Glanville, J., Grimshaw, J. M., Hróbjartsson, A., Lalu, M. M., Li, T., Loder, E. W., Mayo-Wilson, E., McDonald, S., ... Moher, D. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. BMJ, 372, n71."
      ]
    }
  });
})();
