(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. DELINEAMENTOS QUANTITATIVOS & EXPERIMENTAIS (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pes-teoria-metodos", [
    {
      id: "pes-teoria-metodos-e01",
      difficulty: "facil",
      question: "Em um experimento cognitivo sobre memória de trabalho, todos os mesmos participantes passam tanto pela condição silenciosa quanto pela condição com ruído urbano. Qual é a principal vantagem metodológica desse delineamento intrassujeitos?",
      options: [
        "Elimina completamente os efeitos de aprendizagem, fadiga e prática entre as sessões aplicadas.",
        "Controla diferenças individuais estáveis ao usar cada participante como seu próprio controle.",
        "Garante representatividade probabilística nacional mesmo com amostras pequenas de voluntários.",
        "Dispensa a manipulação ativa da variável independente ao observar apenas correlações naturais."
      ],
      correctIndex: 1,
      explanation: "Nos delineamentos intrassujeitos ou de medidas repetidas (Cozby & Bates, 2018), cada participante atua como seu próprio controle, reduzindo drasticamente a variância de erro ligada a diferenças individuais e exigindo menos sujeitos. Em contrapartida, tornam-se vulneráveis a efeitos de ordem, prática e fadiga."
    },
    {
      id: "pes-teoria-metodos-e02",
      difficulty: "facil",
      question: "Para evitar que o cansaço ou o aprendizado acumulado na primeira tarefa distorça sistematicamente os resultados da segunda condição em um experimento intrassujeitos, qual técnica o pesquisador deve empregar?",
      options: [
        "Contrapesamento (counterbalancing), variando sistematicamente a ordem de apresentação das condições.",
        "Amostragem por bola de neve, recrutando participantes indicados pelos voluntários mais experientes.",
        "Duplo-cegamento retrospectivo, ocultando a hipótese somente após a tabulação dos escores finais.",
        "Triangulação teórica, substituindo as tarefas experimentais por entrevistas abertas em profundidade."
      ],
      correctIndex: 0,
      explanation: "O contrapesamento (completo ou por quadrado latino; Cozby & Bates, 2018) distribui equilibradamente a sequência das condições experimentais entre os participantes. Assim, eventuais efeitos de prática, habituação ou fadiga ficam balanceados em vez de se confundirem com a variável independente."
    },
    {
      id: "pes-teoria-metodos-e03",
      difficulty: "facil",
      question: "Em um ensaio clínico que avalia uma cápsula de fitoterápico para redução de ansiedade leve, qual é o propósito metodológico de incluir um grupo controle placebo?",
      options: [
        "Assegurar que o grupo controle abandone o tratamento na mesma proporção do grupo experimental.",
        "Substituir a alocação aleatória dos participantes por seleção voluntária baseada em preferência clínica.",
        "Isolar o efeito específico da intervenção frente às expectativas, atenção e ritual terapêutico.",
        "Aumentar artificialmente a variância dos escores para facilitar o alcance de significância estatística."
      ],
      correctIndex: 2,
      explanation: "Segundo Shadish, Cook e Campbell (2002), o grupo placebo replica o contexto simbólico, a atenção clínica e a expectativa de melhora sem o princípio ativo investigado. Comparar o tratamento ativo ao placebo permite estimar o efeito específico acima de fatores inespecíficos."
    },
    {
      id: "pes-teoria-metodos-e04",
      difficulty: "facil",
      question: "Uma pesquisadora realiza um experimento fatorial 2 × 2 cruzando 'tipo de treino de atenção' (mindfulness vs. relaxamento) e 'formato' (presencial vs. online). O que esse desenho permite investigar além dos efeitos isolados de cada fator?",
      options: [
        "Apenas a consistência interna psicométrica de cada escala utilizada no pré-teste inicial.",
        "A equivalência histórica das gerações nascidas em décadas distintas dentro da amostra.",
        "A eliminação completa de qualquer necessidade de randomização dos participantes nos subgrupos.",
        "A interação entre as duas variáveis independentes, vendo se o efeito de uma muda segundo a outra."
      ],
      correctIndex: 3,
      explanation: "Delineamentos fatoriais manipulam simultaneamente duas ou mais variáveis independentes, avaliando tanto efeitos principais quanto interações (Cozby & Bates, 2018). Uma interação revela, por exemplo, se o mindfulness supera o relaxamento no formato presencial, mas se iguala no formato online."
    },
    {
      id: "pes-teoria-metodos-e05",
      difficulty: "facil",
      question: "Qual característica metodológica separa um delineamento correlacional puro de um delineamento experimental na investigação de fenômenos psicológicos?",
      options: [
        "No correlacional, o pesquisador mensura variáveis naturais sem manipulá-las nem sortear grupos.",
        "No correlacional, utilizam-se apenas entrevistas qualitativas sem qualquer medida numérica.",
        "No experimental, a amostra é sempre probabilística nacional e dispensa qualquer grupo controle.",
        "No experimental, avalia-se apenas uma variável isolada sem estabelecer relações entre construtos."
      ],
      correctIndex: 0,
      explanation: "No delineamento correlacional, observam-se associações entre variáveis conforme ocorrem naturalmente, sem manipulação ativa da VI nem alocação aleatória (Cozby & Bates, 2018). Por isso, ele é útil para predição e exploração inicial, mas insuficiente para estabelecer causalidade definitiva."
    },
    {
      id: "pes-teoria-metodos-e06",
      difficulty: "facil",
      question: "Em psicologia da saúde, um estudo acompanha durante 10 anos dois grupos inicialmente saudáveis — trabalhadores com turnos noturnos e trabalhadores diurnos — para registrar novos casos de insônia crônica. Como se classifica esse desenho?",
      options: [
        "Ensaio clínico randomizado cruzado com duplo-cegamento dos avaliadores.",
        "Estudo observacional de coorte prospectiva com acompanhamento longitudinal.",
        "Delineamento experimental de caso único com reversão em quatro fases.",
        "Estudo transversal descritivo de prevalência pontual sem seguimento temporal."
      ],
      correctIndex: 1,
      explanation: "Estudos de coorte prospectiva partem de participantes inicialmente livres do desfecho, classificados conforme a exposição natural, e os acompanham adiante no tempo para estimar incidência e risco relativo. Eles garantem precedência temporal, embora permaneçam vulneráveis a confundidores não medidos."
    },
    {
      id: "pes-teoria-metodos-e07",
      difficulty: "facil",
      question: "Para investigar fatores de risco precoces associados a um transtorno neuropsiquiátrico muito raro, uma equipe recruta pacientes já diagnosticados e controles semelhantes sem o diagnóstico, comparando exposições passadas. Esse delineamento é:",
      options: [
        "Quase-experimental de séries temporais interrompidas com grupo equivalente.",
        "Experimental fatorial em blocos aleatorizados com dupla mascaramento.",
        "Observacional do tipo caso-controle, eficiente para desfechos raros e retrospectivos.",
        "Longitudinal prospectivo de painel com mensuração repetida de coortes escolares."
      ],
      correctIndex: 2,
      explanation: "O delineamento caso-controle parte do desfecho já instalado (casos vs. controles) e olha retrospectivamente para exposições prévias. É especialmente viável e econômico para condições raras ou de longa latência, embora sujeito ao viés de memória (recall bias) e à seleção dos controles."
    },
    {
      id: "pes-teoria-metodos-e08",
      difficulty: "facil",
      question: "Na taxonomia metodológica clássica de Campbell e Stanley (1963), a que se refere especificamente a 'validade externa' de um estudo empírico?",
      options: [
        "À precisão estatística do intervalo de confiança calculado sobre a diferença entre médias.",
        "À ausência de variáveis confundidoras que ofereçam explicações rivais dentro do laboratório.",
        "Ao grau em que o instrumento psicométrico reproduz a estrutura fatorial teórica esperada.",
        "À extensão em que os achados podem ser generalizados a outras populações, contextos e tempos."
      ],
      correctIndex: 3,
      explanation: "Campbell e Stanley (1963) e Shadish, Cook e Campbell (2002) definem validade externa como a generalização das relações causais encontradas para além das unidades, tratamentos, desfechos e cenários específicos do estudo. A ausência de confundidores internos diz respeito à validade interna."
    },
    {
      id: "pes-teoria-metodos-e09",
      difficulty: "facil",
      question: "Em ensaios clínicos metodologicamente rigorosos, o que acrescenta o procedimento chamado 'triplo-cego' em relação ao duplo-cego tradicional?",
      options: [
        "Também o profissional que realiza a análise estatística desconhece quais códigos correspondem a cada grupo.",
        "Os participantes são informados da hipótese apenas na metade do ensaio para preservar a autonomia.",
        "Três pesquisadores independentes aplicam intervenções diferentes sem qualquer protocolo padronizado.",
        "Os resultados são ocultados permanentemente do periódico científico durante a etapa de revisão por pares."
      ],
      correctIndex: 0,
      explanation: "Enquanto o duplo-cego mascara participantes e aplicadores/avaliadores, o triplo-cego estende o mascaramento aos analistas de dados (e por vezes ao comitê de monitoramento), reduzindo decisões analíticas enviesadas até a abertura final dos códigos (Shadish, Cook & Campbell, 2002)."
    },
    {
      id: "pes-teoria-metodos-e10",
      difficulty: "medio",
      question: "Qual problema metodológico específico levou Campbell e Stanley (1963) a propor o 'delineamento de quatro grupos de Solomon', no qual dois grupos fazem pré-teste e dois não?",
      options: [
        "Corrigir a falta de alocação aleatória quando o pesquisador trabalha com escolas intactas.",
        "Substituir a necessidade de pós-teste em intervenções educacionais de longa duração.",
        "Detectar se o próprio pré-teste sensibiliza os participantes e altera a resposta ao tratamento.",
        "Eliminar o atrito longitudinal em coortes acompanhadas por mais de uma década."
      ],
      correctIndex: 2,
      explanation: "O delineamento de quatro grupos de Solomon combina dois braços com pré e pós-teste e dois braços apenas com pós-teste, todos randomizados (Campbell & Stanley, 1963). Isso permite isolar tanto o efeito principal da testagem quanto a interação entre pré-teste e tratamento, fortalecendo validade interna e externa."
    },
    {
      id: "pes-teoria-metodos-e11",
      difficulty: "medio",
      question: "Em um estudo pré e pós-teste sobre habilidades sociais infantis, os observadores ficam mais experientes e rigorosos na codificação dos comportamentos ao final do semestre, alterando o padrão de pontuação. Segundo Campbell e Stanley (1963), qual ameaça à validade interna ocorreu?",
      options: [
        "Efeito de história, provocado por eventos externos compartilhados pela comunidade escolar.",
        "Efeito de instrumentação, causado por mudanças no instrumento ou nos critérios dos avaliadores.",
        "Regressão estatística à média, decorrente da seleção de crianças com escores extremos.",
        "Efeito de coorte geracional, ligado às diferenças culturais entre anos distintos de nascimento."
      ],
      correctIndex: 1,
      explanation: "A ameaça de instrumentação ocorre quando o processo de medição muda entre o pré-teste e o pós-teste — seja por desgaste mecânico, troca de versão do teste ou mudança de calibração/fadiga dos observadores (Campbell & Stanley, 1963; Shadish, Cook & Campbell, 2002)."
    },
    {
      id: "pes-teoria-metodos-e12",
      difficulty: "medio",
      question: "Um hospital testa uma oficina de manejo do luto sem grupo controle durante 6 meses e observa melhora nos sintomas. Como distinguir as ameaças de 'história' e 'maturação' na interpretação desse resultado?",
      options: [
        "História envolve mudanças nos critérios dos entrevistadores; maturação envolve perda seletiva de sujeitos.",
        "História aplica-se apenas a estudos transversais; maturação ocorre somente em crianças pequenas.",
        "História decorre de eventos externos no período; maturação, de processos internos ao longo do tempo.",
        "Ambas designam a tendência estatística de escores extremos recuarem ao centro na reavaliação."
      ],
      correctIndex: 2,
      explanation: "Para Campbell e Stanley (1963), 'história' refere-se a acontecimentos externos concomitantes à intervenção (ex.: mudança econômica ou apoio comunitário), enquanto 'maturação' engloba processos biológicos ou psicológicos internos ligados à passagem do tempo, como elaboração natural do luto ou fadiga."
    },
    {
      id: "pes-teoria-metodos-e13",
      difficulty: "medio",
      question: "Em um ensaio clínico sobre depressão, verifica-se que a Terapia Cognitivo-Comportamental (X) reduz a ruminação cognitiva (M), e essa queda explica grande parte da redução nos sintomas depressivos (Y). Que papel a ruminação desempenha no modelo?",
      options: [
        "Variável moderadora de contorno, pois define para qual faixa etária a terapia apresenta efeito.",
        "Variável confundidora espúria, pois impede que a alocação aleatória equilibre os braços basais.",
        "Variável de controle fixa, mantida constante pelo pesquisador durante todas as sessões clínicas.",
        "Variável mediadora, pois representa o mecanismo explicativo intermediário pelo qual X afeta Y."
      ],
      correctIndex: 3,
      explanation: "Uma variável mediadora (Baron & Kenny; Hayes) situa-se na cadeia causal entre a variável independente e o desfecho, explicando 'como' ou 'por que' a intervenção funciona. Testar mediação em ensaios longitudinais fortalece teorias sobre mecanismos ativos de mudança."
    },
    {
      id: "pes-teoria-metodos-e14",
      difficulty: "medio",
      question: "Um estudo mostra que um programa de treinamento parental reduz fortemente problemas de comportamento em famílias com suporte conjugal moderado, mas tem efeito quase nulo em famílias sob violência doméstica ativa. Qual papel a violência doméstica assume?",
      options: [
        "Variável moderadora, pois altera a magnitude do efeito da intervenção conforme o contexto familiar.",
        "Variável mediadora completa, pois é produzida pela intervenção para gerar a melhora comportamental.",
        "Variável dependente primária, pois mensura o desfecho central esperado pelo treino parental.",
        "Efeito de testagem, pois resulta da aplicação repetida do inventário parental ao longo do programa."
      ],
      correctIndex: 0,
      explanation: "A variável moderadora especifica 'para quem' ou 'sob quais condições' a relação entre VI e VD muda de força ou direção, manifestando-se estatisticamente como interação. Diferente da mediadora, ela não é um efeito intermediário produzido pela intervenção."
    },
    {
      id: "pes-teoria-metodos-e15",
      difficulty: "medio",
      question: "Em uma clínica-escola, uma pesquisadora avalia uma intervenção comportamental para redução de autolesão em três adolescentes usando delineamento de linha de base múltipla entre participantes. O que demonstra controle experimental nesse desenho?",
      options: [
        "Retirar abruptamente a intervenção dos três jovens ao mesmo tempo para observar recaída imediata.",
        "Introduzir a intervenção em momentos escalonados e notar melhora apenas após cada início.",
        "Comparar a média final dos três adolescentes com a média normativa de uma amostra nacional.",
        "Aplicar um único pós-teste simultâneo sem registrar medidas repetidas durante a linha de base."
      ],
      correctIndex: 1,
      explanation: "Segundo Kazdin (2019), no delineamento de linha de base múltipla, a intervenção entra de forma defasada no tempo entre sujeitos, comportamentos ou ambientes. Se cada linha de base permanece estável até o momento exato da intervenção, descartam-se maturação e eventos históricos sem exigir reversão antiética."
    },
    {
      id: "pes-teoria-metodos-e16",
      difficulty: "medio",
      question: "Um psicólogo clínico-pesquisador utiliza um delineamento de caso único para ajudar um adulto a reduzir gradualmente o consumo diário de cigarros, estabelecendo metas sucessivas (20, 15, 10, 5 e 0 cigarros) mantidas estáveis a cada degrau. Que desenho experimental é esse?",
      options: [
        "Delineamento transversal correlacional de medidas repetidas em grupo único.",
        "Delineamento quase-experimental de grupos não equivalentes com pré-teste.",
        "Delineamento de critério móvel (changing-criterion design), típico de metas graduais.",
        "Delineamento de quatro grupos de Solomon adaptado para intervenções de saúde."
      ],
      correctIndex: 2,
      explanation: "No delineamento de critério móvel (Kazdin, 2019), após a linha de base, o comportamento é modelado em subfases com critérios progressivos. O controle experimental fica demonstrado quando o comportamento acompanha estreitamente cada novo patamar estabelecido pelo pesquisador."
    },
    {
      id: "pes-teoria-metodos-e17",
      difficulty: "medio",
      question: "Para investigar o desenvolvimento da regulação emocional dos 10 aos 20 anos sem esperar uma década inteira e separando efeitos de idade dos efeitos geracionais (coorte), qual estratégia delineamental é mais indicada?",
      options: [
        "Delineamento sequencial (longitudinal acelerado), acompanhando múltiplas coortes em paralelo.",
        "Delineamento transversal simples, avaliando crianças de 10 e jovens de 20 num único mês.",
        "Delineamento caso-controle retrospectivo, comparando jovens ansiosos e não ansiosos hoje.",
        "Delineamento pós-teste único sem grupo controle, aplicando uma escala em uma escola."
      ],
      correctIndex: 0,
      explanation: "O delineamento sequencial (Schaie; Cozby & Bates, 2018) acompanha longitudinalmente diferentes coortes etárias sobrepostas ao longo de alguns anos. Ele reduz o tempo total de pesquisa e permite comparar a mesma idade em diferentes gerações, desembaraçando idade, coorte e período histórico."
    },
    {
      id: "pes-teoria-metodos-e18",
      difficulty: "medio",
      question: "Em um Ensaio Clínico Randomizado com 60 pacientes deprimidos (30 por braço), a equipe teme que o acaso aloque muito mais casos graves em um dos grupos. Qual técnica de randomização previne esse desequilíbrio mantendo a aleatoriedade?",
      options: [
        "Alocação alternada por ordem de chegada no ambulatório para igualar o número de casos.",
        "Randomização estratificada em blocos por gravidade basal, sorteando dentro de cada estrato.",
        "Substituição do sorteio por escolha clínica do terapeuta com base na aliança terapêutica inicial.",
        "Exclusão de todos os pacientes moderados para restringir a amostra a um único escore idêntico."
      ],
      correctIndex: 1,
      explanation: "Em amostras pequenas ou moderadas, a randomização simples pode produzir desequilíbrios fortuitos em fatores prognósticos críticos. A randomização estratificada em blocos (por gravidade, centro ou sexo) assegura equilíbrio proporcional nos estratos-chave preservando o sorteio imprevisível."
    },
    {
      id: "pes-teoria-metodos-e19",
      difficulty: "dificil",
      question: "Uma política universitária oferece mentoria psicológica obrigatória a todos os ingressantes com escore de estresse acima de 70 pontos e controle usual aos que pontuam até 70. Segundo Shadish, Cook e Campbell (2002), por que o delineamento de regressão descontínua permite forte inferência causal nesse cenário?",
      options: [
        "Porque o ponto de corte transforma automaticamente o desenho em um ensaio clínico duplo-cego.",
        "Porque elimina qualquer diferença socioeconômica entre alunos acima e abaixo da nota de corte.",
        "Porque a regra de corte é totalmente conhecida; um salto abrupto no limiar evidencia efeito causal.",
        "Porque dispensa a modelagem da relação pré-pós e compara apenas médias globais dos dois grupos."
      ],
      correctIndex: 2,
      explanation: "Na regressão descontínua (Shadish, Cook & Campbell, 2002), a alocação não é aleatória, mas segue uma regra explícita e mensurada sem erro de atribuição. Como sujeitos logo acima e logo abaixo do corte são altamente comparáveis, uma descontinuidade (degrau) na linha de regressão exatamente no ponto de corte sustenta inferência causal próxima à de um ECR."
    },
    {
      id: "pes-teoria-metodos-e20",
      difficulty: "dificil",
      question: "Ao randomizar alunos individualmente dentro da mesma sala de aula para um treino socioemocional vs. controle, colegas trocam materiais entre si e professores do controle se esforçam extra para 'não ficar atrás'. Quais ameaças ocorreram e qual desenho as mitiga?",
      options: [
        "Efeito de coorte e maturação; mitigados por estudo transversal com amostragem por conveniência.",
        "Regressão à média e instrumentação; mitigados por eliminação do pré-teste nas turmas avaliadas.",
        "Atrito diferencial e efeito teto; mitigados por análise restrita aos estudantes mais assíduos.",
        "Difusão do tratamento e rivalidade compensatória; mitigados por randomização por conglomerados."
      ],
      correctIndex: 3,
      explanation: "Shadish, Cook e Campbell (2002) descrevem a difusão (contaminação entre braços próximos) e a rivalidade compensatória (efeito John Henry) como ameaças clássicas em contextos institucionais. A randomização por conglomerados (cluster RCT — sorteando escolas ou turmas inteiras) reduz a contaminação, exigindo ajuste multinível na análise."
    },
    {
      id: "pes-teoria-metodos-e21",
      difficulty: "dificil",
      question: "Por que delineamentos cruzados (crossover — nos quais o Grupo 1 recebe A depois B e o Grupo 2 recebe B depois A) são geralmente inadequados para comparar duas psicoterapias que ensinam habilidades duradouras?",
      options: [
        "Pelo efeito de arrasto (carryover): habilidades aprendidas na primeira fase não se apagam no washout.",
        "Porque o delineamento cruzado exige obrigatoriamente o triplo de participantes de um desenho paralelo.",
        "Porque psicoterapias não permitem mensuração quantitativa em mais de um ponto temporal seguido.",
        "Pela impossibilidade ética de oferecer duas intervenções psicológicas distintas à mesma população."
      ],
      correctIndex: 0,
      explanation: "Ensaios cruzados funcionam bem para intervenções de efeito rápido e reversível (como certos fármacos sintomáticos após período de washout). Em psicoterapias que geram aprendizagem cognitiva ou comportamental persistente, o efeito carryover contamina o segundo período e invalida a comparação limpa entre tratamentos."
    },
    {
      id: "pes-teoria-metodos-e22",
      difficulty: "dificil",
      question: "Em um quase-experimento com grupos não equivalentes, duas turmas escolares têm a mesma média de leitura no pré-teste, mas a Turma A (que recebe a intervenção) provém de famílias com maior estímulo literário e já evoluía em ritmo mais rápido antes do estudo. Que ameaça à validade interna explica ganhos maiores na Turma A?",
      options: [
        "Efeito de testagem simples, pois ambas as turmas responderam ao mesmo teste de leitura inicial.",
        "Interação seleção × maturação, pois os grupos intactos possuíam taxas prévias distintas de crescimento.",
        "Efeito de instrumentação pura, pois o teste de leitura apresentou erro de impressão no pós-teste.",
        "Viés de publicação seletiva, pois apenas resultados positivos de intervenções escolares são aceitos."
      ],
      correctIndex: 1,
      explanation: "Campbell e Stanley (1963) e Shadish, Cook e Campbell (2002) alertam que igualdade aparente no pré-teste não garante equivalência em quase-experimentos: na interação seleção × maturação, um grupo cresce naturalmente mais depressa que o outro, simulando efeito do tratamento. Medir múltiplos pontos pré-intervenção ajuda a diagnosticar essa ameaça."
    },
    {
      id: "pes-teoria-metodos-e23",
      difficulty: "dificil",
      question: "Em um Ensaio Clínico Randomizado, qual é a diferença metodológica entre 'ocultação da alocação' (allocation concealment) e 'cegamento' (blinding)?",
      options: [
        "São sinônimos exatos que descrevem o uso de cápsulas idênticas durante toda a fase de seguimento.",
        "A ocultação aplica-se apenas à análise estatística final; o cegamento ocorre antes do recrutamento.",
        "A ocultação impede prever o próximo braço antes da inclusão; o cegamento atua após a alocação.",
        "O cegamento é sempre viável em psicoterapia; a ocultação da alocação só é possível em fármacos."
      ],
      correctIndex: 2,
      explanation: "A ocultação da alocação (ex.: sistema eletrônico centralizado) protege a sequência aleatória *antes* de o paciente ser incluído, impedindo que recrutadores direcionem casos graves para um braço específico (viés de seleção). Já o cegamento ocorre *após* a alocação (viés de desempenho/detecção) — e a ocultação é sempre viável mesmo em ensaios abertos de psicoterapia."
    },
    {
      id: "pes-teoria-metodos-e24",
      difficulty: "dificil",
      question: "Um ensaio clínico randomizado de psicoterapia analisa os dados mantendo todos os participantes nos grupos para os quais foram originalmente sorteados, independentemente de quantas sessões concluíram. Qual princípio metodológico foi aplicado e por que ele protege a validade interna?",
      options: [
        "Análise por protocolo estrito, que exclui desistentes para medir o efeito máximo em condições ideais.",
        "Análise de casos completos, que remove registros faltantes para aumentar o poder estatístico real.",
        "Análise retrospectiva de subgrupos, que seleciona apenas os pacientes responsivos ao tratamento.",
        "Análise por intenção de tratar (ITT), que preserva a equivalência basal criada pela randomização."
      ],
      correctIndex: 3,
      explanation: "A análise por intenção de tratar (Intention-to-Treat — ITT; CONSORT) preserva os grupos tal como randomizados, prevenindo o viés de atrito gerado pela exclusão seletiva de desistentes ou não aderentes. Embora produza estimativas mais conservadoras, reflete melhor a efetividade real e protege a causalidade."
    },
    {
      id: "pes-teoria-metodos-e25",
      difficulty: "dificil",
      question: "Em um experimento sobre memória, aplicadores que sabem qual grupo recebeu a estratégia 'inovadora' sorriem mais, falam mais devagar e concedem segundos extras inadvertidamente. Esse viés e sua principal estratégia de controle correspondem a:",
      options: [
        "Efeito de expectativa do experimentador (efeito Rosenthal); controlado por aplicadores cegos e scripts.",
        "Efeito de regressão à média; controlado pela aplicação de testes não paramétricos no pós-teste.",
        "Efeito de coorte histórica; controlado pelo aumento do número de participantes em cada condição.",
        "Viés de sobrevivência amostral; controlado pela substituição do grupo controle por lista de espera."
      ],
      correctIndex: 0,
      explanation: "Robert Rosenthal demonstrou que expectativas sutis do pesquisador podem alterar o comportamento dos participantes por pistas verbais e não verbais (profecia autorrealizável), ameaçando validade interna e de construto. Padronizar protocolos automatizados e cegar aplicadores quanto às condições neutraliza esse viés."
    },
    {
      id: "pes-teoria-metodos-e26",
      difficulty: "dificil",
      question: "Um pesquisador precisa comparar rapidamente dois protocolos de manejo comportamental (A e B) no mesmo aluno autista dentro de três semanas, sem retirar o suporte em uma fase longa de reversão. Qual delineamento de caso único (Kazdin, 2019) atende melhor a essa demanda?",
      options: [
        "Delineamento de pré-teste e pós-teste único sem controle temporal entre sessões.",
        "Delineamento de tratamentos alternados, alternando rapidamente A e B com discriminação clara.",
        "Delineamento de regressão descontínua baseado em nota de corte escolar semestral.",
        "Delineamento de coorte prospectiva com seguimento observacional de cinco anos."
      ],
      correctIndex: 1,
      explanation: "No delineamento de tratamentos alternados (alternating treatments design; Kazdin, 2019), duas ou mais condições são alternadas rapidamente (ex.: manhã/tarde ou dias alternados) com estímulos discriminativos claros, permitindo comparar diretamente trajetórias sem exigir retorno à linha de base."
    }
  ]);

  // =========================================================================
  // 2. ESTATÍSTICA APLICADA & EVIDÊNCIAS PBEP (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pes-teoria-estatistica-pbep", [
    {
      id: "pes-teoria-estatistica-pbep-e01",
      difficulty: "facil",
      question: "Uma clínica universitária registra o principal motivo de encaminhamento dos usuários em categorias nominais (ansiedade, luto, conflito familiar, avaliação escolar). Qual medida de tendência central é adequada para sintetizar a categoria mais típica?",
      options: [
        "A média aritmética simples, calculada atribuindo pesos numéricos arbitrários às queixas.",
        "A mediana ordenada, pois separa exatamente metade das categorias clínicas em ordem alfabética.",
        "A moda, pois identifica o valor ou categoria de maior frequência em dados nominais.",
        "O desvio-padrão amostral, pois quantifica a média das distâncias entre motivos de consulta."
      ],
      correctIndex: 2,
      explanation: "A moda é a única medida de tendência central matematicamente válida para variáveis nominais puras, além de ser útil para identificar picos em distribuições bimodais ou multimodais (Dancey & Reidy, 2019; Field, 2020). Média e mediana exigem ao menos ordenação ou mensuração intervalar."
    },
    {
      id: "pes-teoria-estatistica-pbep-e02",
      difficulty: "facil",
      question: "Em uma distribuição fortemente assimétrica de tempo de espera (em dias) para atendimento em um CAPS, o pesquisador escolheu relatar a mediana. Qual medida de dispersão acompanha de forma mais coerente a mediana nesse caso?",
      options: [
        "A variância amostral quadrática, por ser completamente imune à presença de valores extremos.",
        "O coeficiente r de Pearson, por expressar o espalhamento univariado de tempos de espera.",
        "O erro-padrão da média, por dispensar o cálculo do desvio-padrão em distribuições assimétricas.",
        "A amplitude interquartil (AIQ/IQR), que expressa o intervalo entre o 1º e o 3º quartis."
      ],
      correctIndex: 3,
      explanation: "Assim como o desvio-padrão acompanha a média em distribuições aproximadamente simétricas, a amplitude interquartil (Q3 menos Q1, abrangendo os 50% centrais dos dados) acompanha a mediana porque ambas são estatísticas resistentes a outliers e assimetria severa (Field, 2020)."
    },
    {
      id: "pes-teoria-estatistica-pbep-e03",
      difficulty: "facil",
      question: "Um candidato obteve 78 pontos em um teste de raciocínio (média = 70, DP = 4) e 115 pontos em um teste verbal (média = 100, DP = 15). Qual transformação estatística permite comparar diretamente seu desempenho relativo nos dois testes?",
      options: [
        "O escore z (padronizado), que expressa quantos desvios-padrão cada nota dista da média.",
        "A moda populacional, que transforma médias distintas na mesma frequência absoluta.",
        "O teste Qui-quadrado, que nivela escalas métricas diferentes em tabelas de contingência.",
        "A amplitude total, que subtrai o menor escore observado do maior escore do candidato."
      ],
      correctIndex: 0,
      explanation: "O escore z = (X - Média) / DP coloca medidas de unidades e dispersões distintas na mesma escala padronizada (média 0, DP 1; Dancey & Reidy, 2019). No exemplo, o candidato está a z = +2,00 no raciocínio e z = +1,00 no verbal, revelando desempenho relativo bem superior no primeiro."
    },
    {
      id: "pes-teoria-estatistica-pbep-e04",
      difficulty: "facil",
      question: "Uma pesquisa encontra correlação de Pearson r = 0,50 entre apoio social percebido e bem-estar subjetivo. Ao elevar esse valor ao quadrado (coeficiente de determinação r²), qual interpretação é correta?",
      options: [
        "Exatamente 50% dos participantes com alto apoio social alcançam bem-estar clínico máximo.",
        "Cerca de 25% da variância entre apoio social e bem-estar é compartilhada na amostra.",
        "Há 25% de probabilidade de que a hipótese nula seja verdadeira na população brasileira.",
        "O apoio social causa diretamente metade da melhora observada no bem-estar dos sujeitos."
      ],
      correctIndex: 1,
      explanation: "O coeficiente de determinação r² (0,50² = 0,25, ou 25%) indica a proporção de variância comum compartilhada linearmente entre as duas variáveis (Field, 2020; Dancey & Reidy, 2019). Ele não implica causalidade direta nem corresponde à proporção de sujeitos beneficiados."
    },
    {
      id: "pes-teoria-estatistica-pbep-e05",
      difficulty: "facil",
      question: "Um pesquisador quer comparar os escores de ansiedade dos mesmos 40 pacientes medidos antes e depois de um programa de 8 semanas de manejo do estresse. Qual teste paramétrico é apropriado?",
      options: [
        "Teste t de Student para amostras independentes, pois há duas médias em momentos distintos.",
        "Teste Qui-quadrado de aderência, pois compara categorias nominais em medidas repetidas.",
        "Correlação parcial de Spearman, pois testa a igualdade entre médias de dois grupos separados.",
        "Teste t de Student para amostras pareadas (dependentes), que modela a diferença intrassujeito."
      ],
      correctIndex: 3,
      explanation: "Quando as duas medidas provêm dos mesmos participantes (pré e pós-teste) ou de pares combinados, as observações não são independentes; o teste t pareado analisa as diferenças individuais (Field, 2020), aproveitando a correlação intrassujeito para aumentar o poder estatístico."
    },
    {
      id: "pes-teoria-estatistica-pbep-e06",
      difficulty: "facil",
      question: "Uma equipe compara simultaneamente a eficácia de quatro protocolos psicológicos independentes (A, B, C e D) sobre sintomas de burnout. Por que a Análise de Variância (ANOVA de uma via) é preferível a realizar seis testes t separados?",
      options: [
        "Porque a ANOVA dispensa o pressuposto de normalidade e funciona com amostras de apenas dois sujeitos.",
        "Porque a ANOVA calcula diretamente o coeficiente de correlação de Pearson entre os quatro grupos.",
        "Porque a ANOVA testa a diferença global em um único teste F, contendo a inflação do Erro Tipo I.",
        "Porque a ANOVA elimina a necessidade de qualquer análise posterior para saber quais pares diferem."
      ],
      correctIndex: 2,
      explanation: "Realizar múltiplos testes t par a par com α = 0,05 infla rapidamente a taxa familiar de falsos positivos (Erro Tipo I; Field, 2020). A ANOVA de uma via realiza um teste global único (razão F entre variância entre grupos e intragrupos), preservando o controle de α antes de testes post-hoc."
    },
    {
      id: "pes-teoria-estatistica-pbep-e07",
      difficulty: "facil",
      question: "Uma psicóloga hospitalar investiga se há associação entre o tipo de vínculo empregatício (efetivo, temporário, autônomo) e a ocorrência de afastamento por saúde mental (sim vs. não). Qual teste estatístico é indicado para essas duas variáveis categóricas?",
      options: [
        "Teste t pareado, por comparar frequências absolutas entre categorias ocupacionais distintas.",
        "Teste Qui-quadrado (χ²) de independência, que compara frequências observadas e esperadas.",
        "Regressão linear simples de Pearson, por exigir variáveis mensuradas exclusivamente em razão.",
        "ANOVA fatorial de medidas repetidas, por analisar exclusivamente proporções nominais puras."
      ],
      correctIndex: 1,
      explanation: "O teste Qui-quadrado (χ²) de independência avalia associação entre duas variáveis categóricas organizadas em tabela de contingência, contrastando as frequências observadas às esperadas sob a hipótese nula de independência (Dancey & Reidy, 2019)."
    },
    {
      id: "pes-teoria-estatistica-pbep-e08",
      difficulty: "facil",
      question: "Jacob Cohen (1988) propôs pontos de referência clássicos para o tamanho de efeito d (0,20 pequeno; 0,50 médio; 0,80 grande). Qual advertência metodológica o próprio Cohen enfatizou sobre o uso desses referenciais?",
      options: [
        "São apenas convenções gerais e devem ser interpretados conforme o contexto clínico e a área.",
        "São limiares rígidos universais: qualquer efeito abaixo de 0,50 deve ser descartado como inútil.",
        "Aplicam-se exclusivamente a pesquisas laboratoriais com animais e nunca a ensaios clínicos.",
        "Substituem integralmente o cálculo de intervalos de confiança e de significância clínica."
      ],
      correctIndex: 0,
      explanation: "Cohen (1988) frisou que os cortes 0,20/0,50/0,80 são diretrizes operacionais de último recurso quando falta parâmetro na literatura específica. Em saúde pública ou prevenção de suicídio, um efeito estatisticamente 'pequeno' (d = 0,20) pode ter enorme impacto humano e clínico."
    },
    {
      id: "pes-teoria-estatistica-pbep-e09",
      difficulty: "facil",
      question: "No tripé da Prática Baseada em Evidências em Psicologia (APA, 2006), como deve ser compreendido o pilar 'características, cultura e preferências do paciente' na tomada de decisão clínica?",
      options: [
        "Como obrigação de aplicar qualquer técnica pedida pelo cliente, mesmo sem respaldo ou segurança.",
        "Como aspecto secundário que só entra em cena quando não existe nenhum ensaio clínico publicado.",
        "Como decisão compartilhada que adapta intervenções eficazes à identidade, valores e contexto.",
        "Como justificativa para dispensar evidências científicas sempre que o paciente vem de minoria social."
      ],
      correctIndex: 2,
      explanation: "A Força-Tarefa da APA (2006) define o paciente como agente ativo na decisão compartilhada: o psicólogo informa as opções com melhor evidência e as articula de modo culturalmente sensível aos valores, objetivos, contexto socioeconômico e preferências do indivíduo."
    },
    {
      id: "pes-teoria-estatistica-pbep-e10",
      difficulty: "medio",
      question: "Ao comparar duas amostras independentes pequenas (n = 14 por grupo) cujos escores de dor psicológica apresentam forte assimetria e outliers extremos, violando pressupostos paramétricos, qual teste não paramétrico substitui adequadamente o teste t independente?",
      options: [
        "Teste de postos sinalizados de Wilcoxon, específico para comparar medidas pareadas no mesmo grupo.",
        "Teste de Kruskal-Wallis, restrito obrigatoriamente a comparações entre duas variáveis nominais.",
        "Teste ANOVA de medidas repetidas, que corrige outliers elevando os desvios ao quadrado.",
        "Teste U de Mann-Whitney, que compara distribuições com base nos postos (rankings) dos escores."
      ],
      correctIndex: 3,
      explanation: "Quando pressupostos paramétricos (normalidade, homocedasticidade ou escala intervalar) são seriamente violados em amostras pequenas, recorre-se aos equivalentes não paramétricos baseados em postos (Field, 2020): U de Mann-Whitney para duas amostras independentes, Wilcoxon para pareadas e Kruskal-Wallis para 3+ grupos."
    },
    {
      id: "pes-teoria-estatistica-pbep-e11",
      difficulty: "medio",
      question: "Uma pesquisadora analisa a associação entre escolaridade em faixas ordinais (fundamental, médio, superior, pós-graduação) e um escore de ansiedade com outliers severos e curva monotônica não linear. Qual coeficiente é mais adequado?",
      options: [
        "Correlação por postos de Spearman (ρ), pois avalia relações monotônicas em dados ordinais.",
        "Correlação produto-momento de Pearson (r), pois é imune a outliers e captura curvas não lineares.",
        "Teste t de Student independente, pois quantifica a força de associação entre variáveis ordinais.",
        "Coeficiente d de Cohen, pois mensura correlações monotônicas sem exigir grupos comparativos."
      ],
      correctIndex: 0,
      explanation: "O coeficiente rho de Spearman (ρ) converte os valores brutos em postos (rankings) antes de correlacioná-los (Dancey & Reidy, 2019; Field, 2020). Por isso, é apropriado para variáveis ordinais, reduz o impacto de outliers extremos e detecta associações monotônicas mesmo quando não são estritamente retilíneas."
    },
    {
      id: "pes-teoria-estatistica-pbep-e12",
      difficulty: "medio",
      question: "Em um estudo sobre preditores de desempenho acadêmico, uma psicóloga usa regressão linear múltipla incluindo horas de sono, ansiedade de prova e apoio familiar. Qual é o valor analítico dos coeficientes parciais e que problema surge se dois preditores forem quase redundantes?",
      options: [
        "Estimam causalidade absoluta sem confundidores; redundância entre preditores eleva a precisão.",
        "Eliminam a necessidade de variável dependente contínua; redundância provoca efeito teto na escala.",
        "Estimam a contribuição única de cada preditor controlando os demais; redundância gera multicolinearidade.",
        "Substituem a normalidade dos resíduos por postos ordinais; redundância causa erro Tipo II nulo."
      ],
      correctIndex: 2,
      explanation: "A regressão múltipla (Field, 2020) estima o efeito parcial de cada variável preditora mantendo as outras constantes. Quando preditores são altamente correlacionados entre si (multicolinearidade, avaliada por VIF/tolerância), os erros-padrão dos coeficientes inflam, tornando instável atribuir importância individual a cada preditor."
    },
    {
      id: "pes-teoria-estatistica-pbep-e13",
      difficulty: "medio",
      question: "Em um levantamento sobre sintomas de pânico na população geral, a grande maioria das pessoas pontua próximo de zero e uma pequena minoria atinge escores muito altos, criando uma cauda longa à direita (assimetria positiva). Qual ordem típica espera-se entre média, mediana e moda?",
      options: [
        "Média < Mediana < Moda, pois valores extremos altos puxam a média em direção ao zero.",
        "Moda < Mediana < Média, pois a cauda longa à direita puxa a média para valores mais altos.",
        "Média = Mediana = Moda, pois a assimetria altera apenas a curtose sem deslocar a média.",
        "Mediana > Média > Moda, pois a mediana é mais sensível que a média aos valores extremos."
      ],
      correctIndex: 1,
      explanation: "Em distribuições unimodais com assimetria positiva (cauda estendida à direita), a moda situa-se no pico de valores baixos, a mediana no centro posicional e a média é arrastada para a direita pelos escores extremos elevados (Moda < Mediana < Média; Dancey & Reidy, 2019)."
    },
    {
      id: "pes-teoria-estatistica-pbep-e14",
      difficulty: "medio",
      question: "Um ensaio clínico relata que a diferença entre a média de depressão do grupo intervenção e do controle foi de -6,2 pontos, com Intervalo de Confiança de 95% (IC 95%) variando de -9,4 a -3,0. Sem visualizar o valor-p, o que se conclui no nível α = 0,05 bicaudal?",
      options: [
        "O resultado não é estatisticamente significativo porque ambos os limites do intervalo são negativos.",
        "É impossível inferir significância estatística pelo IC 95%, pois ambos medem propriedades desconexas.",
        "O valor-p é certamente maior que 0,05 porque a amplitude total do intervalo excede 5 pontos.",
        "O resultado é estatisticamente significativo (p < 0,05), pois o IC 95% não engloba o valor nulo (0)."
      ],
      correctIndex: 3,
      explanation: "Existe correspondência matemática direta entre o IC 95% e o teste de hipótese bicaudal com α = 0,05 (Cumming; Field, 2020): como toda a faixa plausível da diferença (-9,4 a -3,0) situa-se abaixo de zero sem incluir o valor nulo (0), rejeita-se H0 em p < 0,05."
    },
    {
      id: "pes-teoria-estatistica-pbep-e15",
      difficulty: "medio",
      question: "Em gráficos de barras de artigos científicos, leitores frequentemente confundem barras de Desvio-Padrão (DP) com barras de Erro-Padrão da Média (EPM). Qual diferença conceitual separa essas duas medidas?",
      options: [
        "O DP descreve a dispersão dos indivíduos na amostra; o EPM estima a precisão da média amostral.",
        "O EPM descreve a heterogeneidade entre participantes; o DP mede o risco de Erro Tipo I no teste.",
        "O DP diminui drasticamente quando N cresce; o EPM permanece constante independente do tamanho N.",
        "Ambos possuem o mesmo valor numérico em amostras superiores a trinta participantes randomizados."
      ],
      correctIndex: 0,
      explanation: "O desvio-padrão (DP) quantifica o quanto os escores individuais variam em torno da média, enquanto o erro-padrão da média (EPM = DP / √n) estima o desvio-padrão da distribuição amostral das médias (Field, 2020). Por isso, o EPM encolhe conforme N aumenta e não deve ser lido como variabilidade individual."
    },
    {
      id: "pes-teoria-estatistica-pbep-e16",
      difficulty: "medio",
      question: "Uma ANOVA de uma via comparando três terapias (A, B e C) produz F(2, 87) = 6,40, p = 0,003. Por que o pesquisador ainda precisa executar testes post-hoc (como Tukey ou Games-Howell) após esse resultado?",
      options: [
        "Porque o teste F apenas verifica se a distribuição dos escores nos três grupos é perfeitamente normal.",
        "Porque um p = 0,003 indica que todos os pares possíveis (A vs. B, A vs. C e B vs. C) diferem entre si.",
        "Porque a ANOVA é um teste global que detecta alguma diferença, sem apontar quais pares diferem.",
        "Porque testes post-hoc aumentam o nível de significância alfa para 0,15 para facilitar comparações."
      ],
      correctIndex: 2,
      explanation: "A razão F da ANOVA é um teste 'omnibus' (global): p = 0,003 informa que nem todas as médias populacionais são iguais, mas pode ser que apenas A difira de C enquanto A e B sejam semelhantes. Testes post-hoc comparam os pares mantendo controle sobre a inflação do Erro Tipo I (Field, 2020)."
    },
    {
      id: "pes-teoria-estatistica-pbep-e17",
      difficulty: "medio",
      question: "Na comunicação de evidências clínicas em PBEP, uma revisão relata que certa intervenção psicológica apresenta Número Necessário para Tratar (NNT) igual a 5 para remissão de depressão em relação ao controle. Como interpretar esse índice?",
      options: [
        "Apenas cinco participantes precisaram concluir o ensaio clínico para comprovar eficácia estatística.",
        "A intervenção requer exatamente cinco sessões semanais para eliminar os sintomas em qualquer paciente.",
        "Um em cada cinco pacientes tratados apresentou piora clínica adversa em comparação ao grupo controle.",
        "Em média, é preciso tratar cinco pacientes para obter uma remissão adicional além do controle."
      ],
      correctIndex: 3,
      explanation: "O NNT é o inverso da Redução Absoluta de Risco (NNT = 1 / RAR) e traduz a magnitude do benefício em termos clinicamente intuitivos: quanto menor o NNT (mais próximo de 1), mais potente é a intervenção. Um NNT = 5 representa efeito clínico expressivo em saúde mental."
    },
    {
      id: "pes-teoria-estatistica-pbep-e18",
      difficulty: "medio",
      question: "Dentro do pilar de 'expertise clínica' da PBEP (APA, 2006), qual é a contribuição empírica do Monitoramento Rotineiro de Resultados (ROM — Routine Outcome Monitoring, estudado por Michael Lambert)?",
      options: [
        "Substituir a escuta clínica por algoritmos que encerram automaticamente o tratamento após quatro sessões.",
        "Detectar precocemente clientes fora da trajetória de melhora para ajustar o plano e reduzir piora.",
        "Comprovar que o julgamento intuitivo isolado do terapeuta identifica com 95% de acerto quem piora.",
        "Garantir sigilo estatístico eliminando o diálogo direto com o paciente sobre seus objetivos de sessão."
      ],
      correctIndex: 1,
      explanation: "Pesquisas de Lambert e colaboradores mostraram que clínicos frequentemente falham em prever deterioração clínica apenas por intuição. O ROM utiliza medidas breves sistemáticas de progresso e aliança sessão a sessão para gerar feedback rápido, reduzindo abandonos e taxas de deterioração na prática real."
    },
    {
      id: "pes-teoria-estatistica-pbep-e19",
      difficulty: "dificil",
      question: "Qual vantagem metodológica central o uso do Fator de Bayes (BF10) oferece em comparação ao teste tradicional de hipótese nula frequentista (NHST) diante de resultados sem diferença aparente?",
      options: [
        "O Fator de Bayes elimina a necessidade de planejar tamanho amostral ou qualidade do delineamento.",
        "O Fator de Bayes garante que todo estudo com amostra pequena alcance evidência conclusiva rápida.",
        "O Fator de Bayes quantifica evidência relativa tanto para H1 quanto para H0, separando nulidade de incerteza.",
        "O Fator de Bayes converte automaticamente associações correlacionais em relações causais definitivas."
      ],
      correctIndex: 2,
      explanation: "No NHST tradicional, um p > 0,05 nunca prova H0 — apenas falha em rejeitá-la. O Fator de Bayes compara a verossimilhança dos dados sob H1 e sob H0 (ex.: BF10 < 1/3 apoia H0; BF10 próximo de 1 indica dados inconclusivos), diferenciando 'evidência de ausência' de 'ausência de evidência'."
    },
    {
      id: "pes-teoria-estatistica-pbep-e20",
      difficulty: "dificil",
      question: "Um estudo compara uma psicoterapia breve online com a versão presencial e obtém p = 0,41, concluindo que 'os dois formatos têm eficácia equivalente'. Por que essa conclusão falha e qual procedimento frequentista (Lakens, 2017) testa genuinamente equivalência?",
      options: [
        "Falha porque p > 0,05 não prova igualdade; exige teste de equivalência (TOST) com margem mínima definida.",
        "Falha porque equivalência só pode ser comprovada quando o p-valor resulta exatamente igual a 0,95.",
        "Falha porque comparações entre dois tratamentos ativos exigem substituir o teste t pelo Qui-quadrado.",
        "Falha porque p = 0,41 demonstra estatisticamente que o formato presencial é superior ao formato online."
      ],
      correctIndex: 0,
      explanation: "Conforme Daniël Lakens (2017), não rejeitar H0 (p > 0,05) não demonstra ausência de diferença relevante — pode refletir apenas baixo poder. O procedimento TOST (Two One-Sided Tests) testa se o efeito observado situa-se estatisticamente dentro de limites de equivalência pré-especificados (menor tamanho de efeito de interesse — SESOI)."
    },
    {
      id: "pes-teoria-estatistica-pbep-e21",
      difficulty: "dificil",
      question: "Uma universidade seleciona apenas os 10% melhores candidatos no vestibular e depois correlaciona a nota do vestibular com o rendimento no 1º ano apenas entre os aprovados, encontrando r = 0,14. Qual fenômeno estatístico explica a subestimação dessa correlação?",
      options: [
        "Inflação do Erro Tipo I provocada pelo excesso de variabilidade nas notas dos aprovados.",
        "Falácia ecológica da agregação decorrente de misturar turmas de cursos diferentes na regressão.",
        "Multicolinearidade severa causada por incluir duas variáveis perfeitamente idênticas no modelo.",
        "Restrição de amplitude (range restriction), pois cortar a variabilidade da amostra atenua o r."
      ],
      correctIndex: 3,
      explanation: "Na restrição de amplitude, analisar apenas uma fatia estreita de uma variável reduz drasticamente sua variância, comprimindo artificialmente o coeficiente r de Pearson observado em relação à correlação real na população total de candidatos (Field, 2020; Dancey & Reidy, 2019)."
    },
    {
      id: "pes-teoria-estatistica-pbep-e22",
      difficulty: "dificil",
      question: "Em um hospital, o Tratamento A apresenta maior taxa de recuperação que o Tratamento B tanto em casos leves quanto em casos graves separadamente; porém, ao somar todos os pacientes numa única tabela, o Tratamento B parece superior porque recebeu quase só casos leves. Como se denomina esse fenômeno?",
      options: [
        "Efeito teto psicométrico, decorrente da limitação superior do instrumento de avaliação clínica.",
        "Paradoxo de Simpson, no qual a agregação sem controlar um confundidor inverte a associação.",
        "Erro Tipo M de magnitude, decorrente do cálculo de tamanhos de efeito em amostras pequenas.",
        "Regressão à média diferencial, decorrente da variação aleatória no pós-teste dos casos leves."
      ],
      correctIndex: 1,
      explanation: "O Paradoxo de Simpson ilustra como ignorar uma variável confundidora de estratificação (aqui, a gravidade basal dos casos alocados a cada tratamento) pode reverter completamente a direção da associação observada nos dados agregados, exigindo estratificação ou ajuste estatístico."
    },
    {
      id: "pes-teoria-estatistica-pbep-e23",
      difficulty: "dificil",
      question: "Por que a comunidade metodológica em Psicologia adota testes bicaudais (two-tailed) como padrão e condena a troca para teste unicaudal (one-tailed) após inspecionar os dados (ex.: converter p = 0,07 bicaudal em p = 0,035 unicaudal)?",
      options: [
        "Porque testes unicaudais são matematicamente inválidos quando aplicados a médias de escalas Likert.",
        "Porque testes bicaudais possuem sempre poder estatístico superior aos testes unicaudais em qualquer direção.",
        "Porque trocar após ver os dados dobra a taxa real de Erro Tipo I e ignora efeitos adversos opostos.",
        "Porque testes bicaudais dispensam a formulação prévia de hipótese nula e de hipótese alternativa."
      ],
      correctIndex: 2,
      explanation: "Testes bicaudais detectam efeitos tanto benéficos quanto iatrogênicos (piora) em ambas as caudas (Field, 2020). Decidir por um teste unicaudal *após* observar a direção dos dados — prática de p-hacking — eleva o falso positivo efetivo para 10% sob aparência de α = 0,05."
    },
    {
      id: "pes-teoria-estatistica-pbep-e24",
      difficulty: "dificil",
      question: "Em um ensaio multicêntrico longitudinal onde 300 pacientes estão aninhados em 25 terapeutas e há faltas esporádicas em algumas semanas de avaliação, por que modelos lineares mistos (multinível) superam a ANOVA de medidas repetidas tradicional?",
      options: [
        "Porque substituem o nível de significância por médias descritivas livres de erro amostral.",
        "Porque exigem excluir inteiramente da análise qualquer paciente que tenha faltado a uma avaliação.",
        "Porque pressupõem que todos os pacientes atendidos pelo mesmo terapeuta são independentes entre si.",
        "Porque modelam a dependência hierárquica (efeitos aleatórios) e retêm casos com dados parciais."
      ],
      correctIndex: 3,
      explanation: "A ANOVA de medidas repetidas tradicional exige dados completos (listwise deletion) e ignora o aninhamento de pacientes em terapeutas ou clínicas (violando independência). Modelos lineares mistos estimam efeitos fixos e aleatórios (efeito do terapeuta/trajetórias individuais) usando máxima verossimilhança com todos os dados disponíveis."
    },
    {
      id: "pes-teoria-estatistica-pbep-e25",
      difficulty: "dificil",
      question: "Ao reportar o tamanho de efeito de uma ANOVA com amostra moderada, por que estatísticos como Andy Field (2020) recomendam frequentemente o ômega-quadrado (ω²) como alternativa menos enviesada ao eta-quadrado (η²)?",
      options: [
        "Porque o η² descreve a amostra e superestima o efeito populacional, enquanto o ω² corrige esse viés.",
        "Porque o ω² exige apenas dados nominais em tabela de contingência e dispensa variâncias grupais.",
        "Porque o η² só pode ser calculado quando o valor-p global da ANOVA resulta inferior a 0,001.",
        "Porque o ω² equivale exatamente ao d de Cohen e nunca pode assumir valores próximos de zero."
      ],
      correctIndex: 0,
      explanation: "O eta-quadrado (η² = SQ_efeito / SQ_total) tende a superestimar a proporção de variância explicada na população, especialmente em amostras pequenas e com vários grupos. O ômega-quadrado (ω²) ajusta o cálculo pelos graus de liberdade e variância de erro, oferecendo estimativa populacional menos enviesada (Field, 2020)."
    },
    {
      id: "pes-teoria-estatistica-pbep-e26",
      difficulty: "dificil",
      question: "Ao discutir hierarquias de evidência na PBEP, qual posicionamento metodológico adotado pela Força-Tarefa da APA (2006) evita o reducionismo de uma pirâmide única rígida?",
      options: [
        "Todos os desenhos de pesquisa possuem exatamente a mesma força causal para qualquer questão clínica.",
        "O delineamento mais forte depende da pergunta clínica: ECRs para eficácia, coortes para prognóstico e quali para vivências.",
        "Relatos de caso clínicos devem ocupar o topo da hierarquia sempre que envolverem psicoterapias longas.",
        "Metanálises devem ser substituídas por consenso de especialistas porque amostras clínicas são heterogêneas."
      ],
      correctIndex: 1,
      explanation: "A APA (2006) ressalta que evidências de pesquisa devem ser avaliadas conforme sua adequação à pergunta clínica: ECRs e metanálises lideram inferências de eficácia causal; estudos de coorte esclarecem prognóstico e fatores de risco; e pesquisas qualitativas iluminam significados, barreiras de acesso e experiência subjetiva."
    }
  ]);

  // =========================================================================
  // 3. PESQUISA QUALITATIVA, ENTREVISTAS & ANÁLISE TEMÁTICA (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pes-teoria-qualitativa", [
    {
      id: "pes-teoria-qualitativa-e01",
      difficulty: "facil",
      question: "Na sistematização de Virginia Braun e Victoria Clarke (2006/2022), a Análise Temática Reflexiva organiza-se em seis fases. Como o pesquisador deve percorrer essas etapas durante o trabalho analítico?",
      options: [
        "De maneira linear e irreversível, proibindo retornar aos códigos após iniciar a redação do relatório.",
        "De modo recursivo e iterativo — familiarização, codificação, geração, revisão, definição de temas e relato.",
        "Exclusivamente por meio de contagem automática de palavras antes de ler as entrevistas transcritas.",
        "Começando pela escolha fechada dos temas finais na literatura para depois coletar trechos ilustrativos."
      ],
      correctIndex: 1,
      explanation: "Braun e Clarke (2006; 2022) estruturam a Análise Temática Reflexiva em seis fases: familiarização com os dados, geração de códigos, construção de temas iniciais, revisão/desenvolvimento dos temas, refinamento/nomeação e produção do relatório. Elas destacam que o processo é recursivo, exigindo idas e vindas entre dados brutos, códigos e temas."
    },
    {
      id: "pes-teoria-qualitativa-e02",
      difficulty: "facil",
      question: "Em qual situação de pesquisa qualitativa em Psicologia a entrevista aberta (não estruturada ou em profundidade) mostra-se mais adequada do que um questionário estruturado?",
      options: [
        "Quando se deseja estimar a prevalência percentual exata de um sintoma em cinco mil habitantes.",
        "Quando é obrigatório manter exatamente a mesma sequência rígida de opções fechadas para todos.",
        "Quando o objetivo é testar psicometricamente a consistência interna de uma escala de ansiedade.",
        "Quando o tema é sensível, pouco explorado e busca-se acompanhar o fluxo narrativo do sujeito."
      ],
      correctIndex: 3,
      explanation: "A entrevista aberta parte de um convite amplo e permite que o entrevistado organize o relato segundo suas próprias relevâncias (Minayo, 2014). É especialmente valiosa em temáticas delicadas, biográficas ou emergentes, onde roteiros rígidos poderiam silenciar sentidos centrais."
    },
    {
      id: "pes-teoria-qualitativa-e03",
      difficulty: "facil",
      question: "Segundo Robert Yin e Robert Stake, qual traço metodológico define o delineamento de Estudo de Caso qualitativo em Psicologia?",
      options: [
        "Investigação aprofundada de um sistema delimitado em seu contexto real usando múltiplas fontes.",
        "Aplicação exclusiva de um inventário padronizado a um único paciente sem considerar seu contexto.",
        "Relato informal de impressões clínicas dispensando objetivos claros, registro sistemático e teoria.",
        "Comparação estatística entre dois grupos randomizados com cem participantes em laboratório."
      ],
      correctIndex: 0,
      explanation: "Para Yin (2015) e Stake (1995), o estudo de caso examina um fenômeno contemporâneo em profundidade dentro de seu contexto natural, especialmente quando os limites entre fenômeno e contexto não são nítidos, articulando entrevistas, observações e documentos."
    },
    {
      id: "pes-teoria-qualitativa-e04",
      difficulty: "facil",
      question: "Na pesquisa de campo etnográfica, qual diferença central separa a observação participante da observação sistemática não participante?",
      options: [
        "A observação participante dispensa o consentimento do grupo e o registro escrito em diário de campo.",
        "A observação não participante exige que o pesquisador resida durante anos com a comunidade estudada.",
        "Na participante o pesquisador envolve-se nas atividades cotidianas; na não participante mantém-se externo.",
        "Ambas proíbem combinar a observação direta com entrevistas qualitativas ou análise de documentos."
      ],
      correctIndex: 2,
      explanation: "Na observação participante, tradicional na etnografia (Geertz; Minayo, 2014), o pesquisador imerge no cotidiano do grupo para apreender significados práticos e simbólicos de dentro, registrando em diário de campo suas observações e reflexões. Na não participante, registra comportamentos sem integrar-se às rotinas do grupo."
    },
    {
      id: "pes-teoria-qualitativa-e05",
      difficulty: "facil",
      question: "Ao transcrever entrevistas gravadas em áudio para análise qualitativa, por que os manuais metodológicos recomendam a transcrição literal (verbatim) preservando pausas, hesitações e marcas coloquiais?",
      options: [
        "Porque silêncios, gírias e hesitações carregam sentidos afetivos e culturais relevantes à análise.",
        "Porque normas éticas proíbem resumir qualquer trecho da entrevista na seção de Resultados finais.",
        "Porque a gramática coloquial aumenta automaticamente o índice de saturação teórica do corpus.",
        "Porque apenas transcrições corrigidas para a norma culta violam o sigilo garantido pelo TCLE."
      ],
      correctIndex: 0,
      explanation: "Na pesquisa qualitativa (Braun & Clarke, 2022; Minayo, 2014), a forma como algo é dito — pausas, risos, silêncios, repetições e vocabulário próprio — integra o sentido da experiência vivida. 'Higienizar' a fala para a norma culta pode apagar marcas sociais e emocionais preciosas."
    },
    {
      id: "pes-teoria-qualitativa-e06",
      difficulty: "facil",
      question: "No modelo de rigor qualitativo de Yvonna Lincoln e Egon Guba (1985), qual estratégia fortalece diretamente o critério de 'credibilidade' (análogo à validade interna)?",
      options: [
        "Aplicar testes paramétricos com amostras probabilísticas superiores a mil participantes.",
        "Engajamento prolongado em campo, triangulação de fontes e exame de casos discrepantes.",
        "Ocultar no relatório final qualquer divergência encontrada entre os relatos dos entrevistados.",
        "Reduzir a descrição do contexto socioeconômico para garantir abstração universal dos temas."
      ],
      correctIndex: 1,
      explanation: "Lincoln e Guba (1985) propõem a credibilidade como confiança na veracidade interpretativa dos achados frente às experiências dos participantes. Ela é promovida por imersão prolongada, observação persistente, triangulação, revisão por pares (peer debriefing) e análise de casos negativos."
    },
    {
      id: "pes-teoria-qualitativa-e07",
      difficulty: "facil",
      question: "Uma psicóloga analisa atas de reuniões de uma equipe de CAPS e prontuários institucionais dos últimos cinco anos para compreender como decisões sobre alta são negociadas. Que estratégia de coleta caracteriza esse material?",
      options: [
        "Grupo focal retrospectivo conduzido por moderação diretiva sem roteiro.",
        "Entrevista narrativa biográfica mediada por estímulo gerativo aberto.",
        "Experimento naturalístico controlado com alocação aleatória de registros.",
        "Pesquisa documental, examinando registros preexistentes produzidos no contexto institucional."
      ],
      correctIndex: 3,
      explanation: "A pesquisa documental utiliza materiais que não foram criados especificamente para a investigação (prontuários, atas, cartas, políticas públicas, diários), permitindo acessar práticas institucionais reais sem reatividade imediata da coleta, embora sempre sujeita à ética, sigilo e contexto de produção dos documentos."
    },
    {
      id: "pes-teoria-qualitativa-e08",
      difficulty: "facil",
      question: "Na técnica de 'entrevista narrativa' sistematizada por Fritz Schütze e difundida por Jovchelovitch e Bauer, qual conduta do entrevistador caracteriza a fase principal de narração?",
      options: [
        "Interromper frequentemente o participante para confirmar datas e redirecionar a fala a hipóteses.",
        "Aplicar uma lista sequencial de trinta perguntas fechadas com escala de concordância de cinco pontos.",
        "Apresentar um tópico gerativo amplo e sustentar escuta ativa sem interrupções até o fechamento.",
        "Debater criticamente com o entrevistado possíveis contradições morais durante seu relato inicial."
      ],
      correctIndex: 2,
      explanation: "Na entrevista narrativa (Schütze; Jovchelovitch & Bauer), após a questão gerativa inicial, o pesquisador adota escuta atenta e sinais não verbais de apoio sem interromper o fio biográfico. Perguntas imanentes de esclarecimento ficam reservadas para a fase posterior, após o participante sinalizar o encerramento da narrativa."
    },
    {
      id: "pes-teoria-qualitativa-e09",
      difficulty: "facil",
      question: "Uma pesquisadora deseja entrevistar psicólogos que atuam clandestinamente ou pessoas que passaram por experiências altamente estigmatizadas sem cadastro institucional disponível. Qual estratégia de recrutamento qualitativo é especialmente indicada?",
      options: [
        "Amostragem aleatória simples a partir do cadastro eleitoral oficial do município.",
        "Amostragem em bola de neve (snowball), na qual participantes indicam novos contatos da rede.",
        "Randomização estratificada em blocos baseada em escores prévios de depressão.",
        "Seleção por cota fixa censitária sem critérios experienciais ligados ao fenômeno."
      ],
      correctIndex: 1,
      explanation: "A amostragem em bola de neve (cadeias de referência) é um recurso clássico da pesquisa qualitativa para acessar populações ocultas, dispersas ou estigmatizadas, aproveitando redes de confiança existentes. Exige atenção ética ao sigilo para que indicações não exponham terceiros sem consentimento."
    },
    {
      id: "pes-teoria-qualitativa-e10",
      difficulty: "medio",
      question: "Na Análise Temática Reflexiva (Braun & Clarke, 2006/2022), qual é a diferença entre 'codificação semântica' e 'codificação latente'?",
      options: [
        "A semântica capta significados explícitos na superfície da fala; a latente interpreta pressupostos subjacentes.",
        "A semântica aplica-se apenas a entrevistas de grupos focais; a latente restringe-se a diários escritos.",
        "A semântica dispensa qualquer leitura prévia do corpus; a latente exige software de contagem lexical.",
        "A semântica utiliza categorias criadas por Bardin; a latente utiliza apenas testes estatísticos fatoriais."
      ],
      correctIndex: 0,
      explanation: "Braun e Clarke (2006; 2022) distinguem códigos semânticos (próximos à linguagem explícita e manifesta dos participantes) de códigos latentes (que exploram ideias implícitas, normas culturais e estruturas conceituais subjacentes). Um mesmo estudo pode combinar ambos os níveis coerentemente com sua epistemologia."
    },
    {
      id: "pes-teoria-qualitativa-e11",
      difficulty: "medio",
      question: "Uma pesquisadora utiliza Análise Temática Reflexiva para estudar relatos de mães enlutadas. Em vez de encaixar as falas em categorias diagnósticas prévias, ela constrói códigos abertos partindo diretamente do conteúdo das entrevistas. Essa orientação analítica é predominantemente:",
      options: [
        "Dedutiva fechada (top-down), orientada por uma matriz teórica prévia imutável.",
        "Confirmacionista estatística, orientada por teste de hipótese nula pré-registrado.",
        "Indutiva (bottom-up), orientada aos dados para captar sentidos emergentes do corpus.",
        "Experimental contrapesada, orientada pela manipulação sequencial do roteiro de fala."
      ],
      correctIndex: 2,
      explanation: "Braun e Clarke (2006; 2022) diferenciam a abordagem indutiva (orientada pelos dados, sem grade teórica pré-fixada) da dedutiva (orientada por lentes teóricas prévias). Elas lembram, porém, que nenhuma codificação é 'pura' num vácuo teórico, pois o pesquisador sempre traz bagagem conceitual reflexivamente examinada."
    },
    {
      id: "pes-teoria-qualitativa-e12",
      difficulty: "medio",
      question: "Na Análise de Conteúdo clássica de Laurence Bardin (1977/2016), um sistema de categorias bem construído deve atender a critérios rigorosos. O que exige especificamente o critério da 'exclusão mútua'?",
      options: [
        "Que todas as entrevistas contraditórias sejam excluídas do corpus antes da pré-análise.",
        "Que apenas um pesquisador realize a categorização sem discutir critérios com a equipe.",
        "Que cada categoria tenha exatamente o mesmo número de frases registradas nas entrevistas.",
        "Que cada elemento ou unidade de registro não possa ser classificado em duas categorias ao mesmo tempo."
      ],
      correctIndex: 3,
      explanation: "Bardin (1977/2016) estabelece cinco qualidades de boas categorias: exclusão mútua (cada segmento pertence a uma só categoria dentro do mesmo critério), homogeneidade (único princípio classificatório), pertinência (adequação ao quadro teórico e objetivos), objetividade/fidelidade e produtividade (gerar inferências férteis)."
    },
    {
      id: "pes-teoria-qualitativa-e13",
      difficulty: "medio",
      question: "Na vertente straussiana da Teoria Fundamentada nos Dados (Strauss & Corbin), qual é a progressão funcional entre codificação aberta, codificação axial e codificação seletiva?",
      options: [
        "A aberta define a teoria final pronta; a axial exclui dados atípicos; a seletiva transcreve os áudios.",
        "A aberta fragmenta dados em conceitos; a axial relaciona categorias e contextos; a seletiva integra em torno da categoria central.",
        "A aberta calcula frequências lexicais; a axial aplica o kappa de Cohen; a seletiva redige o TCLE.",
        "A aberta entrevista gestores; a axial entrevista familiares; a seletiva compara médias entre hospitais."
      ],
      correctIndex: 1,
      explanation: "Na sistematização de Strauss e Corbin para a Grounded Theory, a codificação aberta decompõe e nomeia fenômenos iniciais; a codificação axial recompõe os dados conectando categorias, subcategorias, condições, ações e consequências; e a codificação seletiva refina e integra a teoria substantiva ao redor de uma categoria central (core category)."
    },
    {
      id: "pes-teoria-qualitativa-e14",
      difficulty: "medio",
      question: "Na Teoria Fundamentada nos Dados (Glaser & Strauss, 1967; Charmaz, 2009), qual é o papel analítico dos 'memorandos' (memos) redigidos ao longo de todo o estudo?",
      options: [
        "Capturar reflexões conceituais, comparações entre códigos e hipóteses que elevam códigos a categorias.",
        "Registrar apenas datas, horários e recibos de transporte da equipe para prestação de contas financeira.",
        "Substituir integralmente as transcrições das entrevistas para economizar espaço nos arquivos digitais.",
        "Enviar resumos avaliativos aos participantes pedindo aprovação formal de cada frase teórica criada."
      ],
      correctIndex: 0,
      explanation: "Os memorandos (memos) são o espaço analítico intermediário entre a codificação bruta e a redação teórica na Grounded Theory (Glaser & Strauss, 1967; Charmaz, 2009). Neles, o pesquisador compara casos, explora propriedades das categorias, identifica lacunas para amostragem teórica e documenta o raciocínio teórico."
    },
    {
      id: "pes-teoria-qualitativa-e15",
      difficulty: "medio",
      question: "Nos critérios de rigor de Lincoln e Guba (1985), qual estratégia prática sustenta simultaneamente a 'dependabilidade' (consistência do processo) e a 'confirmabilidade' (ancoragem das interpretações nos dados)?",
      options: [
        "Eliminação completa de citações diretas dos entrevistados para manter o texto impessoal.",
        "Padronização rígida do tempo de cada entrevista em exatos vinte minutos cronometrados.",
        "Construção de uma trilha de auditoria (audit trail) com registros de decisões, códigos e reflexões.",
        "Substituição de entrevistas qualitativas por escalas Likert de sete pontos com análise fatorial."
      ],
      correctIndex: 2,
      explanation: "A trilha de auditoria (audit trail; Lincoln & Guba, 1985) reúne registros transparentes — dados brutos, notas de campo, versões dos códigos, memorandos e justificativas metodológicas — permitindo que outro pesquisador acompanhe e avalie como as interpretações foram construídas a partir do corpus."
    },
    {
      id: "pes-teoria-qualitativa-e16",
      difficulty: "medio",
      question: "Robert Stake (1995) classifica estudos de caso qualitativos em intrínseco, instrumental e coletivo. Quando um psicólogo escolhe estudar um único CAPS de referência não apenas pela singularidade local, mas sobretudo para compreender os desafios gerais da reforma psiquiátrica no país, esse caso é:",
      options: [
        "Caso intrínseco puro, pois o interesse se esgota exclusivamente naquele serviço específico.",
        "Caso experimental reversível, pois alterna presença e ausência da política pública local.",
        "Caso quantitativo longitudinal, pois visa estimar taxas epidemiológicas municipais exatas.",
        "Caso instrumental, pois o caso específico serve de lente para iluminar uma questão mais ampla."
      ],
      correctIndex: 3,
      explanation: "Stake (1995) distingue o estudo de caso intrínseco (motivado pelo interesse particular naquele caso único), o instrumental (o caso é examinado para aprofundar a compreensão de um fenômeno ou teoria mais ampla) e o coletivo (múltiplos casos estudados em conjunto para apreender variações de um fenômeno)."
    },
    {
      id: "pes-teoria-qualitativa-e17",
      difficulty: "medio",
      question: "Durante uma entrevista semiestruturada sobre clima organizacional, o pesquisador pergunta: 'Você não acha que a falta de reconhecimento da chefia está acabando com a motivação da equipe?'. Que falha técnica de entrevista ocorreu?",
      options: [
        "Uso adequado da redução fenomenológica (epoché) para testar a hipótese inicial do estudo.",
        "Formulação de pergunta indutiva (leading question) fechada, que sugere a resposta desejada.",
        "Aplicação correta da dupla hermenêutica para estimular a reflexão crítica imediata do sujeito.",
        "Estratégia de triangulação discursiva voltada a elevar a dependabilidade da entrevista."
      ],
      correctIndex: 1,
      explanation: "Perguntas indutivas embutem pressupostos valorativos e pressionam o entrevistado a concordar ou defender-se, distorcendo a produção de dados (Minayo, 2014). Boas perguntas qualitativas são abertas e neutras (ex.: 'Como você vivencia o reconhecimento no seu trabalho cotidiano?')."
    },
    {
      id: "pes-teoria-qualitativa-e18",
      difficulty: "medio",
      question: "Ao planejar entrevistas sobre adaptação à aposentadoria, uma pesquisadora seleciona propositalmente idosos de diferentes faixas de renda, gêneros, profissões e arranjos familiares para captar tanto contrastes quanto padrões comuns. Essa estratégia (Patton) denomina-se:",
      options: [
        "Amostragem intencional de variação máxima, buscando diversidade deliberada para enriquecer padrões.",
        "Amostragem homogênea estrita, restringindo o perfil dos entrevistados a uma única profissão.",
        "Amostragem probabilística sistemática, sorteando cada décimo aposentado de um cadastro nacional.",
        "Amostragem por conveniência acidental, entrevistando apenas familiares próximos da pesquisadora."
      ],
      correctIndex: 0,
      explanation: "Na amostragem de variação máxima (Patton), o pesquisador busca heterogeneidade propositiva nos eixos teoricamente relevantes: assim, documenta singularidades ligadas a contextos diversos e identifica temas centrais que atravessam diferentes realidades sociais."
    },
    {
      id: "pes-teoria-qualitativa-e19",
      difficulty: "dificil",
      question: "Durante uma pesquisa qualitativa sobre luto perinatal, 14 mães relatam busca intensa por rituais de despedida, mas uma participante relata alívio ao evitar rituais formais. Qual conduta demonstra maior rigor qualitativo frente a esse 'caso negativo/discrepante'?",
      options: [
        "Excluir a entrevista discrepante do corpus para preservar a homogeneidade estatística das categorias.",
        "Ignorar o trecho divergente na redação dos resultados para não enfraquecer o tema predominante.",
        "Reentrevistar a participante insistindo para que ela reconheça a importância universal dos rituais.",
        "Analisar ativamente o caso discrepante para refinar limites, nuances e condições dos temas construídos."
      ],
      correctIndex: 3,
      explanation: "A análise de casos negativos ou discrepantes (Lincoln & Guba, 1985; Levitt et al., 2018) combate o viés confirmatório na pesquisa qualitativa: em vez de apagar exceções, integrá-las torna a explicação mais complexa, credível e fiel à diversidade das experiências humanas."
    },
    {
      id: "pes-teoria-qualitativa-e20",
      difficulty: "dificil",
      question: "Braun e Clarke (2022) mapeiam a Análise Temática como uma família de três grandes vertentes. Qual combinação descreve corretamente as diferenças entre Confiabilidade de Codificação, Livro de Códigos (Codebook) e Reflexiva?",
      options: [
        "Todas exigem múltiplos codificadores independentes e índice kappa acima de 0,80 para serem válidas.",
        "Confiabilidade usa livro fixo e kappa (pós-positivista); Codebook estrutura temas amplos; Reflexiva trata subjetividade como recurso.",
        "Apenas a vertente Reflexiva permite usar entrevistas semiestruturadas; as demais exigem questionários.",
        "Confiabilidade é puramente indutiva e construtivista; Reflexiva é dedutiva e orientada por escores."
      ],
      correctIndex: 1,
      explanation: "Braun e Clarke (2022) distinguem: (1) Coding reliability (pequeno q / pós-positivista, foco em acurácia e concordância entre juízes); (2) Codebook/Framework (estruturado e pragmático, útil em equipes aplicadas); e (3) Reflexiva (Big Q, codificação orgânica, temas como padrões interpretativos e subjetividade como recurso)."
    },
    {
      id: "pes-teoria-qualitativa-e21",
      difficulty: "dificil",
      question: "Nas diretrizes JARS-Qual da APA para relato de pesquisas qualitativas (Levitt et al., 2018), qual conceito integrador orienta a avaliação da qualidade metodológica em diferentes tradições epistemológicas?",
      options: [
        "Integridade metodológica, composta pela fidelidade ao objeto investigado e utilidade para os objetivos.",
        "Significância estatística ajustada, composta por valor-p corrigido e intervalo de confiança 95%.",
        "Neutralidade axiológica absoluta, composta pela eliminação da biografia e perspectiva dos autores.",
        "Padronização procedimental única, exigindo que todo estudo qualitativo siga Grounded Theory."
      ],
      correctIndex: 0,
      explanation: "Levitt et al. (2018) consolidaram o padrão JARS-Qual da APA em torno da 'integridade metodológica' (methodological integrity), avaliada por dois eixos interdependentes: fidelidade ao assunto/fenômeno estudado (adequação dos dados, manejo de perspectivas) e utilidade na consecução dos objetivos da pesquisa (contextualização, coerência e contribuições)."
    },
    {
      id: "pes-teoria-qualitativa-e22",
      difficulty: "dificil",
      question: "Qual divergência epistemológica central separa a Fenomenologia Descritiva (inspirada em Husserl e operacionalizada por Amedeo Giorgi) da Fenomenologia Hermenêutica/Interpretativa (inspirada em Heidegger, Gadamer e na IPA)?",
      options: [
        "A descritiva utiliza grupos focais amplos; a hermenêutica utiliza exclusivamente escalas psicométricas.",
        "A descritiva proíbe entrevistas individuais; a hermenêutica proíbe qualquer uso de transcrições literais.",
        "A descritiva busca suspender pressupostos (epoché) para descrever essências; a hermenêutica assume interpretação situada.",
        "A descritiva cria teorias por comparação constante; a hermenêutica calcula frequências lexicais exatas."
      ],
      correctIndex: 2,
      explanation: "Na fenomenologia descritiva husserliana (Giorgi), o pesquisador pratica a epoché (suspensão de pressupostos) para descrever a estrutura invariante da experiência vivida. Já na vertente hermenêutica (Heidegger, Gadamer, van Manen, Smith/IPA), o ser humano é sempre interpretativo e situado no mundo, de modo que os horizontes do pesquisador entram em diálogo reflexivo com o relato."
    },
    {
      id: "pes-teoria-qualitativa-e23",
      difficulty: "dificil",
      question: "Ao escolher entre a Análise de Conteúdo clássica (Bardin) e a Análise de Discurso (ex.: linha francesa de Pêcheux/Orlandi ou Psicologia Discursiva de Potter & Wetherell), qual mudança de concepção sobre a linguagem ocorre na Análise de Discurso?",
      options: [
        "A linguagem passa a ser reduzida a contagens frequenciais de substantivos livres de contexto histórico.",
        "A linguagem deixa de ser espelho neutro de conteúdos internos e é estudada como prática social construtiva.",
        "A linguagem é avaliada apenas quanto à correção gramatical e coerência lógica formal das frases.",
        "A linguagem é substituída por escalas de diferencial semântico para mensurar atitudes individuais."
      ],
      correctIndex: 1,
      explanation: "Enquanto a Análise de Conteúdo tradicional frequentemente trata o texto como veículo de mensagens/conteúdos classificáveis em categorias, a Análise de Discurso focaliza *como* a linguagem constrói realidades, identidades, posições de poder e efeitos ideológicos em condições sócio-históricas específicas."
    },
    {
      id: "pes-teoria-qualitativa-e24",
      difficulty: "dificil",
      question: "O conceito antropológico de 'descrição densa' (thick description), popularizado por Clifford Geertz, desempenha papel estratégico na pesquisa qualitativa psicológica. Como ele se conecta aos critérios de rigor de Lincoln e Guba (1985)?",
      options: [
        "Reduz relatos culturais a códigos numéricos sintéticos para viabilizar metanálises futuras.",
        "Elimina a necessidade de reflexividade ao listar fatos cronológicos sem interpretar significados locais.",
        "Garante que o estudo qualitativo atinja generalização estatística direta para todo o território nacional.",
        "Oferece detalhamento rico de contexto e sentidos que permite ao leitor julgar a transferibilidade."
      ],
      correctIndex: 3,
      explanation: "Para Geertz, descrever densamente significa explicitar as camadas simbólicas, relacionais e contextuais que dão sentido a um gesto ou fala (diferenciando uma piscadela involuntária de um piscar cúmplice). Nos critérios de Lincoln e Guba (1985), essa riqueza contextual é o que viabiliza a transferibilidade pelo leitor a outros cenários."
    },
    {
      id: "pes-teoria-qualitativa-e25",
      difficulty: "dificil",
      question: "Em bancas de TCC, afirma-se por vezes que 'a pesquisa qualitativa é inferior porque não permite nenhum tipo de generalização'. Qual contra-argumento epistemológico (Yin; Stake; Minayo) corrige essa visão?",
      options: [
        "Ela não busca generalização estatística populacional, mas produz generalização analítica/teórica e transferibilidade.",
        "Ela alcança exatamente a mesma generalização estatística probabilística sempre que usa mais de dez sujeitos.",
        "Ela dispensa qualquer diálogo com teorias ou outros contextos porque seus achados valem apenas por um dia.",
        "Ela substitui a generalização analítica pelo cálculo do intervalo de confiança de 95% sobre temas codificados."
      ],
      correctIndex: 0,
      explanation: "A crítica confunde toda generalização com generalização estatística (amostra → população). Yin (2015) mostra que estudos qualitativos e de caso realizam 'generalização analítica' (expandir, refinar ou tensionar teorias), além da transferibilidade (Lincoln & Guba) e da generalização naturalística (Stake)."
    },
    {
      id: "pes-teoria-qualitativa-e26",
      difficulty: "dificil",
      question: "Sobre o uso de softwares de apoio à análise qualitativa (CAQDAS, como NVivo, ATLAS.ti ou MAXQDA) em Psicologia, qual afirmação expressa uso metodologicamente rigoroso?",
      options: [
        "O software realiza automaticamente a interpretação fenomenológica dos dados, eliminando vieses humanos.",
        "O uso de CAQDAS é obrigatório para que uma Análise Temática Reflexiva tenha validade científica.",
        "O software organiza o corpus, facilita codificação e auditoria, mas a interpretação segue sendo humana.",
        "O software converte automaticamente entrevistas qualitativas em evidência causal equivalente a um ECR."
      ],
      correctIndex: 2,
      explanation: "Ferramentas CAQDAS aprimoram o gerenciamento de grandes corpora, a recuperação rápida de trechos, a organização de memorandos e a transparência da trilha de auditoria. Contudo, elas não pensam nem interpretam pelo pesquisador — a coerência epistemológica e a profundidade analítica dependem inteiramente da condução teórica e reflexiva humana."
    }
  ]);

  // =========================================================================
  // 4. REVISÃO SISTEMÁTICA, METANÁLISE & PRISMA (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pes-teoria-revisao", [
    {
      id: "pes-teoria-revisao-e01",
      difficulty: "facil",
      question: "Enquanto o acrônimo PICO estrutura perguntas quantitativas de intervenção (e o PICOS acrescenta o tipo de estudo), qual estratégia alternativa é frequentemente adotada para estruturar perguntas em revisões sistemáticas qualitativas ou de métodos mistos?",
      options: [
        "SPIDER (Sample, Phenomenon of Interest, Design, Evaluation, Research type).",
        "IMRaD (Introdução, Método, Resultados e Discussão de ensaios controlados).",
        "CONSORT (Consolidated Standards of Reporting Trials para ensaios clínicos).",
        "ANOVA (Analysis of Variance para comparação simultânea de três ou mais médias)."
      ],
      correctIndex: 0,
      explanation: "Proposto por Cooke, Smith e Booth (2012), o acrônimo SPIDER adapta a formulação da pergunta de busca para pesquisas qualitativas e mistas, onde termos como 'intervenção' e 'comparador' do PICO nem sempre se aplicam. Já o PICOS acrescenta o 'S' (Study design) para especificar desenhos elegíveis."
    },
    {
      id: "pes-teoria-revisao-e02",
      difficulty: "facil",
      question: "Qual característica distingue uma 'revisão integrativa' da literatura em relação a uma revisão sistemática clássica focada em eficácia de intervenção?",
      options: [
        "A revisão integrativa proíbe a busca em bases de dados eletrônicas e dispensa critérios explícitos.",
        "A revisão integrativa exige sempre o cálculo de um Forest Plot com modelo de efeitos fixos.",
        "A revisão integrativa permite combinar estudos empíricos diversos e textos teóricos numa síntese ampla.",
        "A revisão integrativa restringe-se exclusivamente a ensaios clínicos randomizados duplo-cegos."
      ],
      correctIndex: 2,
      explanation: "A revisão integrativa (Whittemore & Knafl, 2005) adota etapas sistemáticas de busca e análise, mas possui escopo mais inclusivo, permitindo integrar pesquisas experimentais, não experimentais, qualitativas e literatura teórica para construir uma visão abrangente de um conceito ou problema clínico."
    },
    {
      id: "pes-teoria-revisao-e03",
      difficulty: "facil",
      question: "Ao construir uma estratégia de busca sensível em bases como PubMed, PsycINFO e BVS/LILACS, por que os bibliotecários e metodólogos recomendam combinar descritores controlados (MeSH, DeCS, APA Thesaurus) com termos livres (título/resumo)?",
      options: [
        "Porque termos livres substituem integralmente os operadores booleanos AND e OR nas buscas.",
        "Porque descritores controlados funcionam apenas para artigos publicados antes do ano 2000.",
        "Porque combinar ambos reduz o número de registros recuperados para menos de vinte artigos.",
        "Porque descritores captam sinônimos padronizados e termos livres recuperam artigos novos ainda não indexados."
      ],
      correctIndex: 3,
      explanation: "Segundo o Cochrane Handbook (Higgins et al., 2019), vocabulários controlados (MeSH/DeCS/APA Thesaurus) reúnem termos sob conceitos padronizados, mas artigos recém-publicados podem demorar semanas para receber indexação; combinar descritores e palavras de texto com OR maximiza a sensibilidade da busca."
    },
    {
      id: "pes-teoria-revisao-e04",
      difficulty: "facil",
      question: "Na sintaxe de busca em bases científicas, para que serve o símbolo de truncamento asterisco (por exemplo, `psychotherap*`) e por que o operador booleano `NOT` deve ser usado com extrema cautela?",
      options: [
        "O truncamento exclui variações gramaticais; o operador NOT amplia a busca somando sinônimos raros.",
        "O truncamento recupera variações do radical; o operador NOT pode excluir por engano artigos relevantes.",
        "O truncamento limita a busca a artigos em inglês; o operador NOT elimina duplicatas automaticamente.",
        "Ambos servem exclusivamente para filtrar artigos que contenham dados estatísticos de metanálise."
      ],
      correctIndex: 1,
      explanation: "O truncamento (`psychotherap*` recupera psychotherapy, psychotherapies, psychotherapeutic) aumenta a sensibilidade da busca. Já o operador `NOT` (ex.: `NOT children`) pode eliminar indevidamente artigos elegíveis sobre adultos que mencionem 'crianças' no resumo ou na discussão (Higgins et al., 2019)."
    },
    {
      id: "pes-teoria-revisao-e05",
      difficulty: "facil",
      question: "De acordo com a diretriz PRISMA 2020 (Page et al., 2021), o que deve ser obrigatoriamente documentado no fluxograma durante a etapa de avaliação de textos completos (elegibilidade)?",
      options: [
        "O valor-p exato e o coeficiente alfa de Cronbach de cada instrumento citado nos artigos descartados.",
        "O fator de impacto da revista e o país de origem do primeiro autor de cada artigo selecionado.",
        "O número de relatos excluídos nessa etapa e as razões específicas de exclusão agrupadas por critério.",
        "A opinião subjetiva dos revisores sobre o estilo literário dos manuscritos rejeitados na triagem."
      ],
      correctIndex: 2,
      explanation: "O PRISMA 2020 (Page et al., 2021) exige transparência auditável no funil de seleção: na fase de leitura na íntegra (eligibility), devem-se reportar tanto o total excluído quanto o quantitativo por motivo (ex.: população inelegível, ausência de grupo controle, desfecho distinto), além da lista de estudos próximos excluídos."
    },
    {
      id: "pes-teoria-revisao-e06",
      difficulty: "facil",
      question: "Após selecionar os estudos elegíveis em uma revisão sistemática, qual prática assegura maior precisão e menor erro na etapa de extração de dados (amostra, médias, desvios-padrão, características da intervenção)?",
      options: [
        "Utilizar formulário padronizado previamente pilotado e extração independente por dois revisores.",
        "Confiar na memória do primeiro autor após leitura rápida das tabelas principais de cada artigo.",
        "Extrair apenas os números favoráveis à hipótese central e omitir desfechos secundários nulos.",
        "Permitir que cada revisor crie sua própria planilha com definições diferentes de variáveis."
      ],
      correctIndex: 0,
      explanation: "O Cochrane Handbook (Higgins et al., 2019) recomenda elaborar e testar (pilotar) um formulário padronizado de extração de dados, preenchido em duplicata de forma independente por dois revisores (com conferência de discrepâncias), minimizando erros de transcrição e interpretações enviesadas."
    },
    {
      id: "pes-teoria-revisao-e07",
      difficulty: "facil",
      question: "Uma revisão sistemática identifica 12 estudos sobre intervenções psicológicas em desastres naturais, mas os desenhos, populações e desfechos são radicalmente incompatíveis para agrupamento estatístico. Como a equipe deve proceder?",
      options: [
        "Abandonar a revisão sistemática, pois sem metanálise numérica o trabalho perde valor científico.",
        "Forçar uma metanálise de efeitos fixos ignorando as incompatibilidades clínicas dos desfechos.",
        "Converter o estudo em revisão narrativa informal removendo o fluxograma PRISMA 2020.",
        "Realizar uma síntese estruturada sem metanálise (diretriz SWiM), mantendo o rigor sistemático."
      ],
      correctIndex: 3,
      explanation: "Nem toda revisão sistemática deve ou pode realizar metanálise: combinar dados clinicamente incompatíveis gera 'maçãs e laranjas' sem sentido interpretativo. Nesses casos, adota-se síntese sem metanálise transparente e estruturada (como a diretriz SWiM — Synthesis Without Meta-analysis; Campbell et al., 2020)."
    },
    {
      id: "pes-teoria-revisao-e08",
      difficulty: "facil",
      question: "Ao inspecionar visualmente um Forest Plot de uma metanálise, o que indica um estudo representado por um quadrado muito pequeno atravessado por uma linha horizontal bastante comprida?",
      options: [
        "Um estudo com amostra muito grande, alta precisão estatística e grande peso na estimativa global.",
        "Um estudo com menor precisão (erro-padrão alto / intervalo de confiança amplo) e menor peso.",
        "Um estudo excluído do cálculo combinado final por apresentar alto risco de viés na escala RoB 2.",
        "Um estudo cujo tamanho de efeito padronizado superou o limite máximo da escala de Hedges."
      ],
      correctIndex: 1,
      explanation: "No Forest Plot (Borenstein et al., 2021), o tamanho do quadrado é proporcional ao peso estatístico do estudo e a linha horizontal representa o intervalo de confiança de 95%. Estudos menores apresentam ICs mais largos (maior incerteza) e quadrados menores (menor peso no diamante combinado)."
    },
    {
      id: "pes-teoria-revisao-e09",
      difficulty: "facil",
      question: "Além das buscas em bases eletrônicas indexadas (como PsycINFO, PubMed e SciELO), por que revisores sistemáticos realizam rastreamento de citações (citation chasing / busca manual nas listas de referências dos artigos incluídos)?",
      options: [
        "Para inflar artificialmente o número de referências bibliográficas ao final do manuscrito.",
        "Para dispensar a necessidade de registrar o protocolo da revisão sistemática no PROSPERO.",
        "Para resgatar estudos elegíveis que escaparam da string eletrônica por indexação ou terminologia atípica.",
        "Para garantir que a heterogeneidade I² da metanálise caia automaticamente abaixo de 15%."
      ],
      correctIndex: 2,
      explanation: "A busca complementar nas referências dos estudos incluídos (backward citation chasing) e nos artigos que os citaram (forward citation chasing) ajuda a capturar estudos relevantes que não empregaram os termos esperados no título ou resumo, elevando a abrangência da revisão (Page et al., 2021)."
    },
    {
      id: "pes-teoria-revisao-e10",
      difficulty: "medio",
      question: "Na versão atualizada da ferramenta Cochrane de Risco de Viés para ensaios clínicos randomizados (RoB 2 — Sterne et al., 2019), quais cinco domínios estruturam o julgamento de cada desfecho avaliado?",
      options: [
        "Fator de impacto, número de autores, idioma da publicação, tamanho amostral e ano de edição.",
        "Aprovação no CEP, número de sessões, custo financeiro, experiência do terapeuta e adesão.",
        "Normalidade estatística, homogeneidade de variâncias, valor-p, d de Cohen e poder amostral.",
        "Randomização, desvios das intervenções, dados ausentes, mensuração do desfecho e relato seletivo."
      ],
      correctIndex: 3,
      explanation: "A ferramenta RoB 2 (Sterne et al., 2019; Higgins et al., 2019) avalia o risco de viés em nível de resultado/desfecho por meio de cinco domínios estruturados com perguntas sinalizadoras: processo de randomização, desvios das intervenções pretendidas, dados de desfecho ausentes, mensuração do desfecho e seleção do resultado relatado."
    },
    {
      id: "pes-teoria-revisao-e11",
      difficulty: "medio",
      question: "Ao planejar uma revisão de escopo (scoping review) seguindo o manual do Joanna Briggs Institute (JBI) e a diretriz PRISMA-ScR, qual mnemônico substitui tipicamente o PICO na delimitação da pergunta e dos critérios de inclusão?",
      options: [
        "PCC (População, Conceito e Contexto), adequado para mapear campos amplos sem comparador fixo.",
        "TOST (Two One-Sided Tests), adequado para comprovar equivalência estatística entre terapias.",
        "FINER (Factível, Interessante, Novo, Ético e Relevante), usado apenas no cálculo de I².",
        "CONSORT (Consolidated Standards of Reporting Trials), voltado a ensaios farmacológicos."
      ],
      correctIndex: 0,
      explanation: "Como revisões de escopo mapeiam conceitos, tipos de evidência e lacunas em temas amplos (muitas vezes sem intervenção ou comparador único), o JBI recomenda o acrônimo PCC: População (quem), Conceito (fenômeno/intervenção/tema central) e Contexto (cenário geográfico, cultural ou institucional)."
    },
    {
      id: "pes-teoria-revisao-e12",
      difficulty: "medio",
      question: "Um psicólogo encontra duas revisões sistemáticas recentes com conclusões divergentes sobre uma terapia infantil e decide auditar a qualidade metodológica de ambas as revisões. Qual instrumento validado é específico para avaliar o rigor *da própria revisão sistemática*?",
      options: [
        "Cochrane RoB 2, desenvolvido para avaliar o risco de viés individual de ensaios clínicos primários.",
        "Sistema GRADE, destinado exclusivamente à formatação do fluxograma de busca nas bases.",
        "AMSTAR 2, ferramenta crítica de 16 itens que classifica a confiança metodológica de revisões sistemáticas.",
        "Teste de Egger, regressão estatística voltada exclusivamente à assimetria de gráficos de funil."
      ],
      correctIndex: 2,
      explanation: "O AMSTAR 2 (Shea et al., 2017) avalia criticamente a qualidade metodológica da própria revisão sistemática (protocolo prévio, busca abrangente, justificativa de exclusões, avaliação de risco de viés, método de metanálise etc.), distinguindo-se do RoB 2 (estudos primários) e do GRADE (certeza da evidência por desfecho)."
    },
    {
      id: "pes-teoria-revisao-e13",
      difficulty: "medio",
      question: "Segundo o Cochrane Handbook (Higgins et al., 2019), como se diferenciam heterogeneidade clínica, heterogeneidade metodológica e heterogeneidade estatística em uma revisão sistemática?",
      options: [
        "Todas são sinônimos exatos para a variabilidade aleatória causada apenas pelo pequeno tamanho amostral.",
        "Clínica refere-se a diferenças em sujeitos/intervenções/desfechos; metodológica, a desenhos e viés; estatística, à divergência dos efeitos.",
        "Estatística ocorre antes da coleta; clínica ocorre apenas na metanálise; metodológica mede o efeito gaveta.",
        "Clínica é mensurada pelo Funnel Plot; metodológica pelo g de Hedges; estatística pelo registro PROSPERO."
      ],
      correctIndex: 1,
      explanation: "Higgins et al. (2019) distinguem: diversidade clínica (variações em participantes, protocolos ou desfechos), diversidade metodológica (variações em delineamento, cegamento e risco de viés) e heterogeneidade estatística (variabilidade nos efeitos estimados maior que o esperado apenas pelo acaso, consequência das duas anteriores)."
    },
    {
      id: "pes-teoria-revisao-e14",
      difficulty: "medio",
      question: "Na análise de heterogeneidade em metanálises (Borenstein et al., 2021), qual limitação do teste Q de Cochran explica por que não se deve depender apenas de seu valor-p para concluir que os estudos são homogêneos?",
      options: [
        "O teste Q exige que todos os estudos incluídos utilizem a mesma escala psicométrica original.",
        "O teste Q mede apenas o viés de publicação e não captura dispersão entre tamanhos de efeito.",
        "O teste Q sempre resulta estatisticamente significativo quando há menos de cinco estudos incluídos.",
        "O teste Q tem baixo poder com poucos estudos (gerando falsos negativos) e excesso de poder com muitos."
      ],
      correctIndex: 3,
      explanation: "O valor-p do teste Q de Cochran depende fortemente do número de estudos k: com poucos estudos, um Q não significativo não garante homogeneidade; com dezenas de estudos, diferenças triviais tornam Q significativo. Por isso, reportam-se conjuntamente τ² (variância absoluta entre estudos), I² (proporção relativa) e intervalo de predição (Borenstein et al., 2021)."
    },
    {
      id: "pes-teoria-revisao-e15",
      difficulty: "medio",
      question: "Em uma metanálise de psicoterapia para TEPT, os autores reexecutam o modelo excluindo os ensaios classificados como 'alto risco de viés' na RoB 2 e também testam a remoção de um estudo de cada vez (leave-one-out). Como se denomina essa estratégia e qual é seu propósito?",
      options: [
        "Análise de p-hacking exploratório, usada para selecionar apenas os artigos com maior tamanho de efeito.",
        "Análise de triangulação qualitativa, usada para substituir o modelo estatístico de efeitos aleatórios.",
        "Análise de sensibilidade, usada para verificar se o efeito combinado é robusto frente a decisões e outliers.",
        "Análise por intenção de tratar, usada para imputar dados ausentes em pacientes individuais de um ECR."
      ],
      correctIndex: 2,
      explanation: "A análise de sensibilidade (Higgins et al., 2019) testa se as conclusões da metanálise se mantêm estáveis sob diferentes escolhas metodológicas (excluir alto risco de viés, remover outliers influentes via leave-one-out, alterar modelos ou imputações). Se o efeito despenca ao remover estudos frágeis, a cautela interpretativa aumenta."
    },
    {
      id: "pes-teoria-revisao-e16",
      difficulty: "medio",
      question: "Quando pesquisadores desejam sintetizar um campo vasto onde já existem dezenas de revisões sistemáticas e metanálises publicadas (por exemplo, intervenções psicológicas para depressão ao longo do ciclo vital), recorrem à 'revisão guarda-chuva' (umbrella review). Que armadilha metodológica precisa ser controlada nesse desenho?",
      options: [
        "A sobreposição (overlap) de estudos primários incluídos repetidamente em várias revisões analisadas.",
        "A proibição de avaliar a qualidade metodológica das revisões sistemáticas por meio do AMSTAR 2.",
        "A impossibilidade de incluir revisões sistemáticas que tenham sido registradas previamente no PROSPERO.",
        "A obrigação de excluir metanálises que tenham empregado o modelo estatístico de efeitos aleatórios."
      ],
      correctIndex: 0,
      explanation: "Em revisões guarda-chuva (overviews of reviews), diferentes revisões sistemáticas frequentemente incluem os mesmos ensaios clínicos primários. Se essa sobreposição não for mapeada e quantificada (ex.: Área Coberta Corrigida — CCA), um mesmo estudo acaba pesando múltiplas vezes, criando falsa impressão de convergência independente."
    },
    {
      id: "pes-teoria-revisao-e17",
      difficulty: "medio",
      question: "Uma revisão sistemática sobre intervenções psicossociais na América Latina decide incluir apenas artigos publicados em língua inglesa para facilitar a leitura da equipe. Qual viés específico ameaça a síntese resultante?",
      options: [
        "Viés de atrito diferencial, causado pela desistência dos participantes durante o seguimento.",
        "Viés de idioma (language bias), que pode omitir estudos locais e distorcer a representatividade.",
        "Viés de aquiescência, causado pela tendência de respondentes concordarem com itens Likert.",
        "Viés de instrumentação, causado pela descalibração de escalas entre pré-teste e pós-teste."
      ],
      correctIndex: 1,
      explanation: "O viés de idioma (por vezes chamado 'efeito Torre de Babel') ocorre porque pesquisadores de países não anglófonos tendem a enviar resultados estatisticamente significativos para periódicos internacionais em inglês e resultados nulos ou regionais para periódicos nacionais (em português ou espanhol). Restringir o idioma sem justificativa pode inflar o efeito estimado."
    },
    {
      id: "pes-teoria-revisao-e18",
      difficulty: "medio",
      question: "Na aplicação do sistema GRADE (Guyatt et al.) em uma revisão sistemática de intervenções, como funciona a avaliação inicial da certeza da evidência para ensaios clínicos randomizados versus estudos observacionais?",
      options: [
        "Ambos iniciam automaticamente no nível moderado e não podem ser rebaixados por inconsistência.",
        "Estudos observacionais iniciam no nível alto e ECRs iniciam no nível baixo por artificialidade.",
        "O nível de certeza depende exclusivamente de o valor-p combinado ser menor que 0,001.",
        "ECRs iniciam em certeza alta (podendo cair por 5 fatores); observacionais iniciam em baixa (podendo subir)."
      ],
      correctIndex: 3,
      explanation: "No sistema GRADE, corpos de evidência baseados em ECRs começam como 'certeza alta' e podem ser rebaixados por risco de viés, inconsistência, evidência indireta, imprecisão ou viés de publicação. Estudos observacionais começam em 'baixa', mas podem ser elevados (upgrade) diante de efeito muito grande, gradiente dose-resposta ou confundimento residual conservador."
    },
    {
      id: "pes-teoria-revisao-e19",
      difficulty: "dificil",
      question: "Uma metanálise de efeitos aleatórios encontra efeito médio g = 0,48 (IC 95%: 0,32 a 0,64), mas relata um Intervalo de Predição de 95% de -0,15 a +1,11. Segundo Borenstein et al. (2021), o que essa discrepância revela?",
      options: [
        "Houve erro de cálculo algébrico, pois o intervalo de predição deve ser sempre mais estreito que o IC 95%.",
        "Embora a média seja positiva, há heterogeneidade real ampla: em novos contextos, o efeito pode ser nulo ou grande.",
        "Apenas 5% dos pacientes individuais nos estudos incluídos apresentaram melhora superior a g = 0,48.",
        "O modelo estatístico de efeitos aleatórios falhou e deve ser trocado imediatamente por efeitos fixos."
      ],
      correctIndex: 1,
      explanation: "Borenstein et al. (2021) destacam que o IC 95% informa a precisão da *média* dos efeitos verdadeiros, enquanto o Intervalo de Predição incorpora a dispersão entre estudos (τ²) para estimar onde provavelmente cairá o efeito verdadeiro em um *novo* estudo ou serviço semelhante. Um intervalo de -0,15 a +1,11 alerta clínicos para variação substantiva entre contextos."
    },
    {
      id: "pes-teoria-revisao-e20",
      difficulty: "dificil",
      question: "Pesquisadores conduzem uma Metanálise em Rede (Network Meta-Analysis — NMA) para comparar simultaneamente seis psicoterapias para insônia, inclusive pares nunca comparados frente a frente em um mesmo ensaio. Qual pressuposto central sustenta a validade dessas comparações indiretas?",
      options: [
        "Homogeneidade absoluta de tamanho amostral em todos os braços incluídos na rede de ensaios.",
        "Ausência total de estudos com grupo controle ativo ou lista de espera dentro da rede clínica.",
        "Uso exclusivo de desfechos binários expressos em Razão de Chances (Odds Ratio) padronizada.",
        "Transitividade (distribuição comparável de modificadores de efeito) e consistência entre evidência direta e indireta."
      ],
      correctIndex: 3,
      explanation: "A Metanálise em Rede combina comparações diretas (ex.: A vs. C e B vs. C) para inferir comparações indiretas (A vs. B) e ranquear intervenções (ex.: SUCRA). Sua validade depende da transitividade (estudos que comparam A vs. C e B vs. C não devem diferir sistematicamente em gravidade basal ou moderadores) e da coerência/consistência estatística nos ciclos fechados."
    },
    {
      id: "pes-teoria-revisao-e21",
      difficulty: "dificil",
      question: "Um ensaio clínico relata três escalas diferentes de ansiedade aplicadas nos mesmos participantes. Se um revisor inserir os três tamanhos de efeito como se fossem três estudos independentes numa metanálise tradicional, qual erro ocorre e quais abordagens o corrigem?",
      options: [
        "Inflação artificial de precisão e Erro Tipo I por dependência; corrigida por metanálise multinível ou RVE.",
        "Subestimação do peso estatístico do estudo; corrigida duplicando o número de participantes na fórmula.",
        "Eliminação completa da heterogeneidade I²; corrigida trocando o g de Hedges pelo coeficiente r de Pearson.",
        "Ocorrência de erro de transcrição simples; corrigida aplicando apenas o fluxograma PRISMA-ScR."
      ],
      correctIndex: 0,
      explanation: "Inserir múltiplos efeitos correlacionados do mesmo estudo como se fossem independentes viola o pressuposto de independência, estreitando falsamente os ICs e superponderando esse estudo. As soluções metodológicas contemporâneas incluem metanálise multinível (3 níveis — efeito aninhado em estudo) e Estimativa de Variância Robusta (RVE; Pustejovsky & Tipton)."
    },
    {
      id: "pes-teoria-revisao-e22",
      difficulty: "dificil",
      question: "O método 'trim-and-fill' (Duval & Tweedie) é frequentemente aplicado para ajustar estimativas metanalíticas diante de suspeita de viés de publicação. Qual limitação metodológica exige cautela ao interpretar seus valores 'corrigidos'?",
      options: [
        "O método trim-and-fill só funciona quando todos os estudos incluídos têm exatamente o mesmo tamanho amostral.",
        "O método trim-and-fill não produz uma estimativa ajustada do efeito, limitando-se a desenhar o Forest Plot.",
        "Sob alta heterogeneidade verdadeira entre estudos, o algoritmo pode imputar estudos fictícios equivocados.",
        "O método trim-and-fill elimina automaticamente estudos com alto risco de viés avaliados pela RoB 2."
      ],
      correctIndex: 2,
      explanation: "O trim-and-fill pressupõe que toda assimetria no Funnel Plot decorre de viés de publicação em torno de um efeito homogêneo. Quando existe alta heterogeneidade real ou efeitos de estudos pequenos por razões clínicas/metodológicas, o trim-and-fill apresenta desempenho fraco, recomendando-se análises de sensibilidade com modelos de seleção (selection models; Carter et al., 2019)."
    },
    {
      id: "pes-teoria-revisao-e23",
      difficulty: "dificil",
      question: "Em uma metarregressão, os revisores testam se a 'idade média' dos participantes de cada estudo prediz a eficácia da psicoterapia e encontram associação significativa entre estudos. Por que concluir que 'a terapia funciona melhor em pacientes individuais mais velhos' pode configurar falácia ecológica?",
      options: [
        "Porque a metarregressão não aceita variáveis contínuas como moderadores em modelos de efeitos aleatórios.",
        "Porque o coeficiente angular da metarregressão mede exclusivamente o risco de viés de publicação.",
        "Porque a idade dos participantes nunca pode atuar como moderadora de resposta em psicoterapia.",
        "Porque relações entre médias em nível de estudo podem diferir das relações em nível individual por confundimento."
      ],
      correctIndex: 3,
      explanation: "Na metarregressão sobre dados agregados (Higgins et al., 2019), características médias dos estudos (como idade média ou proporção de sexo) podem estar confundidas com outros fatores do estudo (ex.: ambulatório geriátrico vs. universitário). Inferir efeitos individuais a partir de médias grupais constitui falácia ecológica (aggregation bias)."
    },
    {
      id: "pes-teoria-revisao-e24",
      difficulty: "dificil",
      question: "Em campos de evidência científica em rápida transformação (como intervenções digitais em saúde mental ou respostas psicológicas a crises sanitárias), qual inovação metodológica define uma 'Revisão Sistemática Viva' (Living Systematic Review)?",
      options: [
        "Uma revisão narrativa informal editada coletivamente em redes sociais sem protocolo pré-registrado.",
        "Uma revisão sistemática com vigilância contínua e atualizações periódicas pré-definidas ao surgir nova evidência.",
        "Uma metanálise que exclui permanentemente estudos publicados há mais de doze meses do cálculo global.",
        "Um ensaio clínico adaptativo de um único centro que dispensa a diretriz de relato PRISMA 2020."
      ],
      correctIndex: 1,
      explanation: "Revisões Sistemáticas Vivas (Elliott et al.; Cochrane) mantêm rigor protocolar completo, mas incorporam buscas contínuas (ex.: mensais ou trimestrais) e critérios pré-especificados para atualizar sínteses e metanálises à medida que novos estudos relevantes são publicados, evitando a rápida obsolescência de revisões estáticas."
    },
    {
      id: "pes-teoria-revisao-e25",
      difficulty: "dificil",
      question: "Qual vantagem metodológica decisiva uma Metanálise de Dados Individuais de Participantes (IPD — Individual Participant Data) oferece frente à metanálise convencional de dados agregados publicados?",
      options: [
        "Exige menos tempo, custo e cooperação internacional, dispensando compartilhamento de bancos de dados.",
        "Substitui completamente a necessidade de busca sistemática abrangente e de avaliação de risco de viés.",
        "Permite padronizar análises, checar integridade dos dados e testar moderadores individuais sem falácia ecológica.",
        "Garante que o índice de heterogeneidade I² seja reduzido a zero em qualquer população clínica."
      ],
      correctIndex: 2,
      explanation: "Na metanálise IPD (considerada padrão-ouro quando viável), os revisores obtêm os bancos brutos individuais de cada estudo original. Isso permite aplicar a mesma definição de desfecho e análise ITT, checar inconsistências nos dados e investigar com alto poder quem se beneficia mais do tratamento sem incorrer em falácia ecológica."
    },
    {
      id: "pes-teoria-revisao-e26",
      difficulty: "dificil",
      question: "Quando revisores realizam uma Síntese Qualitativa de Evidências (como síntese temática de Thomas & Harden ou meta-etnografia de Noblit & Hare) para entender barreiras de adesão à psicoterapia, qual ferramenta acompanha o rigor da síntese para avaliar a confiança em cada achado qualitativo?",
      options: [
        "GRADE-CERQual, avaliando limitações metodológicas, coerência, adequação dos dados e relevância.",
        "Teste Q de Cochran, avaliando a variância numérica ponderada pelo inverso do erro-padrão.",
        "Cochrane RoB 2, avaliando exclusivamente ocultação da alocação e duplo-cegamento em ECRs.",
        "Coeficiente g de Hedges, corrigindo o viés de pequenas amostras na diferença entre duas médias."
      ],
      correctIndex: 0,
      explanation: "O GRADE-CERQual (Confidence in the Evidence from Reviews of Qualitative research; Lewin et al., 2018) fornece estrutura transparente equivalente ao GRADE para sínteses qualitativas, graduando a confiança em cada achado sintetizado segundo quatro componentes: limitações metodológicas, coerência, adequação dos dados e relevância."
    }
  ]);

  // =========================================================================
  // 5. ESCALAS, QUESTIONÁRIOS & MÉTODOS MISTOS (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pes-teoria-instrumentos", [
    {
      id: "pes-teoria-instrumentos-e01",
      difficulty: "facil",
      question: "Na classificação clássica dos níveis de mensuração proposta por Stanley Stevens (1946), qual exemplo corresponde corretamente a uma variável mensurada em nível nominal?",
      options: [
        "Grau de severidade de sintomas depressivos classificado em leve, moderado e grave.",
        "Tempo de reação em milissegundos registrado durante uma tarefa de atenção seletiva.",
        "Temperatura corporal em graus Celsius aferida antes de uma sessão de biofeedback.",
        "Abordagem teórica principal de psicólogos (TCC, Psicanálise, Fenomenologia, Sistêmica)."
      ],
      correctIndex: 3,
      explanation: "Na escala nominal (Stevens, 1946), os números ou rótulos servem apenas para nomear e classificar categorias mutuamente exclusivas sem qualquer relação de grandeza ou ordem hierárquica. Severidade (leve/moderado/grave) é ordinal; Celsius é intervalar; e tempo de reação é de razão."
    },
    {
      id: "pes-teoria-instrumentos-e02",
      difficulty: "facil",
      question: "Em um questionário sociodemográfico, o nível de escolaridade é registrado em categorias ordenadas (fundamental, médio, superior, pós-graduação). Por que essa variável pertence ao nível ordinal segundo Stevens (1946)?",
      options: [
        "Porque possui um zero absoluto verdadeiro que permite afirmar que pós-graduação é o dobro de médio.",
        "Porque permite ranquear as categorias em ordem crescente sem garantir distâncias iguais entre elas.",
        "Porque classifica apenas rótulos qualitativos sem admitir qualquer relação de maior ou menor.",
        "Porque autoriza o cálculo direto de média aritmética e variância paramétrica sem restrições."
      ],
      correctIndex: 1,
      explanation: "Variáveis ordinais (Stevens, 1946) estabelecem ordenação hierárquica (maior/menor), mas não asseguram intervalos uniformes entre degraus consecutivos — a distância entre fundamental e médio não equivale necessariamente à distância entre superior e pós-graduação."
    },
    {
      id: "pes-teoria-instrumentos-e03",
      difficulty: "facil",
      question: "Qual propriedade matemática distingue uma escala de mensuração de 'razão' (como tempo de reação em milissegundos ou número de crises de pânico no mês) de uma escala 'intervalar' (como temperatura em Celsius)?",
      options: [
        "A escala de razão possui um zero absoluto real (ausência do atributo), permitindo proporções exatas.",
        "A escala intervalar não possui intervalos iguais entre pontos consecutivos da régua numérica.",
        "A escala de razão não admite operações de soma ou subtração entre dois escores observados.",
        "A escala intervalar aplica-se apenas a variáveis qualitativas nominais com rótulos arbitrários."
      ],
      correctIndex: 0,
      explanation: "Tanto escalas intervalares quanto de razão possuem unidades equidistantes (Stevens, 1946). Porém, apenas a escala de razão tem zero absoluto verdadeiro (0 crises significa ausência total de crises), permitindo afirmar legitimamente que 400 ms é o dobro de 200 ms — algo inválido para 20 °C vs. 10 °C."
    },
    {
      id: "pes-teoria-instrumentos-e04",
      difficulty: "facil",
      question: "Na avaliação clínica e em pesquisas sobre dor crônica ou ansiedade momentânea, o que caracteriza a Escala Visual Analógica (EVA)?",
      options: [
        "Uma bateria de cem afirmações dicotômicas verdadeiro/falso avaliadas em duas horas.",
        "Uma grade de entrevistas semiestruturadas analisadas por codificação axial aberta.",
        "Uma linha contínua ancorada por dois extremos na qual o sujeito marca a intensidade percebida.",
        "Um conjunto de pares de adjetivos bipolares somados para gerar escores fatoriais latentes."
      ],
      correctIndex: 2,
      explanation: "A Escala Visual Analógica (EVA/VAS) apresenta um segmento contínuo (geralmente de 10 cm ou barra digital deslizante) entre âncoras como 'nenhuma ansiedade' e 'pior ansiedade imaginável'. É rápida, intuitiva e sensível a mudanças sutis intrassujeito, embora exija boa compreensão instrucional."
    },
    {
      id: "pes-teoria-instrumentos-e05",
      difficulty: "facil",
      question: "Ao elaborar um questionário online para mil universitários, qual comparação descreve corretamente as vantagens de perguntas fechadas versus perguntas abertas?",
      options: [
        "Perguntas abertas padronizam instantaneamente os dados e dispensam qualquer codificação posterior.",
        "Perguntas fechadas facilitam tabulação comparativa; abertas captam nuances e sentidos imprevistos.",
        "Perguntas fechadas eliminam completamente o risco de viés de aquiescência e de desejabilidade social.",
        "Perguntas abertas são proibidas em levantamentos quantitativos e métodos mistos por normas da APA."
      ],
      correctIndex: 1,
      explanation: "Perguntas fechadas reduzem fadiga, aceleram a coleta em larga escala e garantem comparabilidade estatística, mas restringem respostas às opções previstas. Perguntas abertas preservam a espontaneidade e revelam significados novos, exigindo porém tempo e rigor de análise qualitativa."
    },
    {
      id: "pes-teoria-instrumentos-e06",
      difficulty: "facil",
      question: "Na construção de escalas do tipo Likert, qual dilema metodológico orienta a escolha entre um número ímpar de opções (ex.: 5 pontos, com ponto central 'neutro') e um número par (ex.: 4 ou 6 pontos, escolha forçada)?",
      options: [
        "O ponto central acolhe neutralidade genuína, mas pode favorecer refúgio por indecisão ou tendência central.",
        "Escalas de 4 pontos violam a definição original de Likert e impedem qualquer análise fatorial.",
        "Escalas de 7 pontos transformam automaticamente dados ordinais em escala de razão com zero absoluto.",
        "A ausência de ponto central elimina totalmente a necessidade de pré-teste e análise semântica."
      ],
      correctIndex: 0,
      explanation: "Incluir um ponto intermediário (ex.: 'nem concordo nem discordo') respeita respondentes genuinamente ambivalentes ou neutros, mas pode atrair respostas evasivas por fadiga ou desejabilidade social. Escalas pares (escolha forçada) evitam esse refúgio, mas podem frustrar quem realmente não tem posição definida."
    },
    {
      id: "pes-teoria-instrumentos-e07",
      difficulty: "facil",
      question: "Na psicometria clássica, utilizando a analogia do tiro ao alvo, qual relação conceitual conecta fidedignidade (precisão) e validade na mensuração de um construto psicológico?",
      options: [
        "Uma escala altamente fidedigna é automaticamente válida para qualquer finalidade clínica desejada.",
        "Validade refere-se à consistência dos escores repetidos; fidedignidade, à adequação teórica do construto.",
        "É plenamente possível obter elevada validade de mensuração mesmo com fidedignidade próxima de zero.",
        "Fidedignidade é condição necessária, porém insuficiente: um instrumento pode ser consistente e medir errado."
      ],
      correctIndex: 3,
      explanation: "A fidedignidade (precisão) equivale a tiros bem agrupados entre si (baixa variância de erro aleatório), enquanto a validade corresponde a acertar o centro do alvo teórico (Standards AERA/APA/NCME, 2014). Uma balança constantemente desregulada em +5 kg é muito precisa (fidedigna), mas inválida."
    },
    {
      id: "pes-teoria-instrumentos-e08",
      difficulty: "facil",
      question: "Uma pesquisadora aplica um inventário de traços de personalidade nos mesmos participantes com intervalo de três semanas e correlaciona os dois conjuntos de escores. Que tipo de evidência de precisão ela está avaliando e qual cuidado envolve o intervalo?",
      options: [
        "Consistência interna de metades; o intervalo deve ser de dez anos para eliminar qualquer correlação.",
        "Concordância entre avaliadores; o intervalo serve apenas para substituir o cálculo do ômega de McDonald.",
        "Fidedignidade teste-reteste (estabilidade temporal); intervalo curto sofre memória e longo sofre mudança real.",
        "Validade ecológica direta; o intervalo dispensa checar se o construto é um traço estável ou estado fugaz."
      ],
      correctIndex: 2,
      explanation: "A fidedignidade teste-reteste estima a estabilidade temporal de medidas de construtos relativamente estáveis (como traços). Intervalos curtos demais inflacionam a correlação pelo efeito de memória/prática, enquanto intervalos longos demais confundem instabilidade do teste com mudanças genuínas na vida do participante."
    },
    {
      id: "pes-teoria-instrumentos-e09",
      difficulty: "facil",
      question: "Em um estudo sobre estresse docente em escolas públicas, uma equipe combina aplicação de escala psicométrica de burnout, observação de reuniões pedagógicas e entrevistas em profundidade. Qual princípio metodológico fundamenta essa combinação?",
      options: [
        "Redução de custos operacionais, substituindo a validação estatística da escala por opiniões informais.",
        "Triangulação metodológica, articulando técnicas diversas para compensar limites de cada método isolado.",
        "Duplo-cegamento completo, impedindo que professores saibam que participam de uma investigação.",
        "Amostragem probabilística simples, assegurando generalização censitária para todo o país."
      ],
      correctIndex: 1,
      explanation: "A triangulação metodológica (Denzin; Creswell & Plano Clark, 2018) combina múltiplas estratégias de coleta e análise (autorrelato quantitativo, observação e narrativa) para iluminar dimensões distintas do fenômeno e reduzir vieses específicos de uma única técnica."
    },
    {
      id: "pes-teoria-instrumentos-e10",
      difficulty: "medio",
      question: "Segundo o protocolo amplamente adotado de Beaton et al. (2000) para adaptação transcultural de instrumentos de autorrelato em saúde e Psicologia, qual sequência de etapas precede a validação psicométrica em larga escala?",
      options: [
        "Traduções independentes, síntese, retrotradução (back-translation), comitê de especialistas e pré-teste.",
        "Tradução literal única pelo autor, aplicação imediata em mil sujeitos e exclusão dos itens difíceis.",
        "Aplicação direta do instrumento em inglês no Brasil seguida de análise fatorial confirmatória simples.",
        "Retrotradução direta por software automático seguida apenas de aprovação formal pelo Comitê de Ética."
      ],
      correctIndex: 0,
      explanation: "Beaton et al. (2000) — diretriz alinhada à ITC e a Borsa, Damásio e Bandeira (2012) — sistematizam cinco estágios rigorosos: (1) duas traduções independentes, (2) síntese consensual, (3) duas retrotraduções às cegas para o idioma original, (4) revisão por comitê multidisciplinar visando equivalências e (5) pré-teste (estudo-piloto) com a população-alvo."
    },
    {
      id: "pes-teoria-instrumentos-e11",
      difficulty: "medio",
      question: "Durante a adaptação brasileira de uma escala norte-americana de depressão, o item 'I feel blue' é traduzido por 'Sinto-me azul', causando estranhamento no pré-teste. Segundo Beaton et al. (2000), qual tipo de equivalência falhou prioritariamente?",
      options: [
        "Equivalência estatística fatorial, resolvida exclusivamente dobrando o número de pontos da escala Likert.",
        "Equivalência de razão absoluta, exigindo converter todos os itens em medidas cronometradas.",
        "Equivalência amostral probabilística, causada por recrutar participantes com escolaridade diversa.",
        "Equivalência idiomática e experiencial, pois expressões coloquiais exigem sentido cultural equivalente."
      ],
      correctIndex: 3,
      explanation: "Beaton et al. (2000) distinguem quatro equivalências: semântica (significado das palavras), idiomática (expressões coloquiais que não podem ser traduzidas literalmente, como 'feeling blue' -> 'sentir-se abatido/triste'), experiencial (situações vividas na cultura local) e conceitual (se o conceito tem o mesmo significado entre culturas)."
    },
    {
      id: "pes-teoria-instrumentos-e12",
      difficulty: "medio",
      question: "Há um debate clássico na psicometria e estatística sobre o nível de mensuração de escalas do tipo Likert. Qual posicionamento técnico distingue corretamente um item Likert isolado de uma escala Likert somada?",
      options: [
        "Um item Likert isolado é sempre de razão absoluta; a soma dos itens torna-se puramente nominal.",
        "Um item isolado é estritamente ordinal; escores somados de vários itens costumam aproximar-se de intervalares.",
        "Tanto itens isolados quanto escores totais proíbem qualquer uso de análise fatorial ou regressão.",
        "Apenas escalas de 3 pontos atingem nível intervalar perfeito graças à sua alta simplicidade cognitiva."
      ],
      correctIndex: 1,
      explanation: "Um único item Likert de 5 pontos é claramente ordinal (não se garante que a distância psicológica entre 'concordo' e 'concordo totalmente' iguale a distância até 'neutro'). Porém, a soma ou média de múltiplos itens (ou modelagem com matrizes policóricas na análise fatorial) produz medidas mais contínuas que frequentemente permitem análises paramétricas ou ordinais robustas."
    },
    {
      id: "pes-teoria-instrumentos-e13",
      difficulty: "medio",
      question: "Os *Standards for Educational and Psychological Testing* (AERA, APA & NCME, 2014) reformularam a concepção tradicional de 'tipos estanques de validade'. Como a validade é concebida contemporaneamente?",
      options: [
        "Como propriedade fixa e imutável de um teste, garantida para sempre após sua primeira publicação.",
        "Como sinônimo estrito do coeficiente alfa de Cronbach superior a 0,70 em qualquer população.",
        "Como conceito unitário apoiado em cinco fontes de evidência que sustentam interpretações para usos específicos.",
        "Como exigência burocrática restrita a testes projetivos, dispensada em escalas de autorrelato."
      ],
      correctIndex: 2,
      explanation: "Os *Standards* (AERA/APA/NCME, 2014) definem validade como um conceito unitário relativo às *interpretações propostas* dos escores para usos específicos — não uma propriedade inerente do teste — sustentado por cinco fontes de evidência: conteúdo, processo de resposta, estrutura interna, relação com variáveis externas e consequências da testagem."
    },
    {
      id: "pes-teoria-instrumentos-e14",
      difficulty: "medio",
      question: "Ao validar uma nova escala de exaustão emocional, a pesquisadora observa correlação alta com sintomas depressivos (r = 0,68) e correlação muito baixa com raciocínio lógico-matemático (r = 0,04). Na matriz proposta por Campbell e Fiske (1959), quais evidências de validade foram ilustradas?",
      options: [
        "Evidência convergente (associação com construto próximo) e discriminante (distinção de construto alheio).",
        "Evidência de conteúdo por juízes especialistas e evidência de consistência interna via teste-reteste.",
        "Evidência ecológica de campo e evidência de equivalência idiomática após retrotradução independente.",
        "Evidência de causalidade experimental e evidência de ausência absoluta de viés de desejabilidade social."
      ],
      correctIndex: 0,
      explanation: "Campbell e Fiske (1959) consolidaram a validade convergente (correlações substantivas com medidas de construtos teoricamente relacionados) e a validade discriminante (correlações fracas ou nulas com construtos teoricamente distintos), ambas integradas às evidências baseadas na relação com variáveis externas (AERA/APA/NCME, 2014)."
    },
    {
      id: "pes-teoria-instrumentos-e15",
      difficulty: "medio",
      question: "Em um Ensaio Clínico Randomizado sobre terapia em grupo para ansiedade, os pesquisadores incorporam entrevistas qualitativas com pacientes ao final do tratamento para entender quais exercícios foram mais aceitos e por que alguns desistiram. Na tipologia de Creswell e Plano Clark (2018), que desenho misto complexo é esse?",
      options: [
        "Delineamento puramente qualitativo etnográfico sem componente de avaliação quantitativa.",
        "Delineamento sequencial exploratório voltado exclusivamente à criação de novos itens Likert.",
        "Delineamento correlacional transversal sem integração entre as etapas clínica e narrativa.",
        "Delineamento de Métodos Mistos de Intervenção (embutido), integrando dados quali dentro do ECR."
      ],
      correctIndex: 3,
      explanation: "Nos delineamentos complexos de Métodos Mistos (Creswell & Plano Clark, 2018), o desenho de intervenção embute uma vertente qualitativa antes, durante ou após um experimento/ECR. Isso enriquece a compreensão sobre aceitabilidade, barreiras contextuais, fidelidade e mecanismos subjetivos que os números do ensaio sozinhos não revelam."
    },
    {
      id: "pes-teoria-instrumentos-e16",
      difficulty: "medio",
      question: "Segundo Fetters, Curry e Creswell (2013), a integração nos Métodos Mistos pode ocorrer por diferentes mecanismos nos métodos. Quando a análise dos resultados quantitativos iniciais define quais participantes extremos serão convidados para entrevistas qualitativas posteriores, qual mecanismo de integração está em operação?",
      options: [
        "Mesclagem (merging), combinando apenas tabelas finais após o encerramento de dois projetos isolados.",
        "Conexão (connecting), vinculando uma fase à outra por meio da estratégia de amostragem.",
        "Quantitização estrita, convertendo transcrições literais em médias e desvios-padrão contínuos.",
        "Ocultação paralela, mantendo as equipes quantitativa e qualitativa sem comunicação durante o estudo."
      ],
      correctIndex: 1,
      explanation: "Fetters, Curry e Creswell (2013) descrevem quatro mecanismos de integração no nível dos métodos: conexão (connecting — resultados de uma base orientam a amostra da outra, típico do sequencial explanatório), construção (building — dados de uma constroem o instrumento da outra, típico do exploratório), mesclagem (merging — convergente) e embutimento (embedding)."
    },
    {
      id: "pes-teoria-instrumentos-e17",
      difficulty: "medio",
      question: "Em vez de pedir aos participantes que lembrem no final do mês quantas vezes sentiram fissura por álcool, uma pesquisadora envia quatro notificações breves por dia no smartphone durante 14 dias perguntando sobre humor e contexto no momento exato. Qual método e qual benefício principal estão ilustrados?",
      options: [
        "Grupo focal assíncrono; elimina a necessidade de aprovação prévia do projeto pelo sistema CEP.",
        "Retrotradução ecológica; garante equivalência idiomática de escalas estrangeiras em tempo real.",
        "Avaliação Ecológica Momentânea (EMA); eleva a validade ecológica e reduz vieses de memória retrospectiva.",
        "Teste-reteste acelerado; demonstra estabilidade invariável de traços de personalidade ao longo da vida."
      ],
      correctIndex: 2,
      explanation: "A Avaliação Ecológica Momentânea (EMA) ou Método de Amostragem de Experiência (ESM; Shiffman, Stone & Hufford) coleta autorrelatos repetidos no ambiente natural e em tempo real, captando dinâmicas intrassujeito contextuais com alta validade ecológica e minimizando distorções retrospectivas."
    },
    {
      id: "pes-teoria-instrumentos-e18",
      difficulty: "medio",
      question: "Na metodologia de Pesquisa-Ação (Kurt Lewin, 1946; Kemmis & McTaggart; Thiollent, 2011), por que o processo é classicamente representado como uma espiral de ciclos em vez de uma linha reta única?",
      options: [
        "Porque cada ciclo de planejamento, ação, observação e reflexão gera novos achados que replanejam a ação.",
        "Porque os pesquisadores devem repetir exatamente a mesma intervenção sem ajustes até atingir p < 0,05.",
        "Porque a comunidade só participa da coleta inicial, cabendo aos pesquisadores decidir todas as etapas.",
        "Porque a espiral representa a obrigação de realizar retrotradução múltipla de todas as escalas aplicadas."
      ],
      correctIndex: 0,
      explanation: "Kurt Lewin concebeu a Pesquisa-Ação como espiral iterativa de diagnóstico, planejamento colaborativo, implementação da ação, monitoramento/observação sistemática e reflexão crítica coletiva. As aprendizagens de um ciclo alimentam continuamente o aperfeiçoamento do ciclo seguinte (Thiollent, 2011)."
    },
    {
      id: "pes-teoria-instrumentos-e19",
      difficulty: "dificil",
      question: "Antes de concluir que adolescentes brasileiros apresentam média superior de ansiedade à de adolescentes portugueses usando a mesma escala adaptada, qual teste psicométrico (via Análise Fatorial Confirmatória Multigrupo) é indispensável para legitimar essa comparação de médias?",
      options: [
        "Verificação isolada de que o coeficiente alfa de Cronbach ultrapassa 0,70 em apenas um dos países.",
        "Teste de invariância de mensuração (configural, métrica e escalar), garantindo que a escala mede igual nos grupos.",
        "Aplicação exclusiva de um teste Qui-quadrado entre o gênero dos participantes e o país de residência.",
        "Verificação de que o número de participantes em ambos os países é exatamente idêntico até a última unidade."
      ],
      correctIndex: 1,
      explanation: "Para comparar validamente médias latentes entre grupos culturais, etários ou de gênero, exige-se invariância de mensuração (Putnick & Bornstein, 2016): configural (mesma estrutura fatorial), métrica (mesmas cargas fatoriais) e escalar (mesmos interceptos/limiares). Sem invariância escalar, diferenças de médias podem ser mero viés do instrumento."
    },
    {
      id: "pes-teoria-instrumentos-e20",
      difficulty: "dificil",
      question: "Qual avanço teórico-metodológico diferencia a Teoria de Resposta ao Item (TRI) da Teoria Clássica dos Testes (TCT) na construção e calibração de escalas e testes psicológicos?",
      options: [
        "A TRI modela a probabilidade de resposta item a item em função do traço latente (θ), gerando parâmetros menos dependentes da amostra.",
        "A TRI dispensa qualquer análise de estrutura interna ou dimensionalidade ao somar apenas escores brutos.",
        "A TCT exige amostras muito maiores que a TRI e produz parâmetros completamente invariantes entre populações.",
        "A TRI aplica-se exclusivamente a entrevistas qualitativas abertas, enquanto a TCT aplica-se apenas a escalas Likert."
      ],
      correctIndex: 0,
      explanation: "Na TCT, índices de dificuldade e discriminação dependem fortemente da amostra específica testada, e o erro de medida é tratado como uniforme. Na TRI (Rasch, 2PL, GRM), estimam-se parâmetros intrínsecos do item (dificuldade, discriminação) e a precisão (função de informação) varia ao longo do contínuo do traço latente θ, viabilizando inclusive testes adaptativos computadorizados."
    },
    {
      id: "pes-teoria-instrumentos-e21",
      difficulty: "dificil",
      question: "Uma pesquisadora organizacional mede liderança percebida, clima de equipe e satisfação no trabalho no mesmo dia, com o mesmo formato de escala Likert e apenas por autorrelato dos funcionários, obtendo correlações infladas entre todos os construtos. Qual artefato (Podsakoff et al., 2003) explica parte dessas correlações e como mitigá-lo no desenho?",
      options: [
        "Efeito de maturação biológica; mitigado reduzindo a coleta a menos de trinta respondentes.",
        "Viés de retrotradução semântica; mitigado substituindo a escala por diferencial semântico único.",
        "Efeito teto diferencial; mitigado removendo os itens com maior carga fatorial da análise final.",
        "Viés de método comum (Common Method Bias); mitigado por separação temporal, fontes múltiplas e anonimato."
      ],
      correctIndex: 3,
      explanation: "Podsakoff et al. (2003) demonstraram que coletar preditores e desfechos pela mesma fonte, no mesmo momento e com o mesmo formato gera variância compartilhada espúria ligada ao método (humor momentâneo, aquiescência, consistência implícita). Separar temporalmente as coletas, usar múltiplas fontes (ex.: supervisor + colaborador + indicadores objetivos) e variar formatos reduz esse viés."
    },
    {
      id: "pes-teoria-instrumentos-e22",
      difficulty: "dificil",
      question: "Ao realizar uma Análise Fatorial Confirmatória (AFC) de uma nova escala psicológica composta por itens ordinais Likert de 5 pontos com distribuição assimétrica, qual decisão metodológica contemporânea (Li, 2016; Hu & Bentler, 1999) oferece estimativas mais precisas?",
      options: [
        "Aplicar máxima verossimilhança padrão (ML) sobre correlações de Pearson ignorando a natureza ordinal.",
        "Avaliar o ajuste exclusivamente pelo valor-p do Qui-quadrado sem reportar CFI, TLI, RMSEA ou SRMR.",
        "Empregar matriz de correlações policóricas com estimador robusto para dados ordinais (como WLSMV) e múltiplos índices de ajuste.",
        "Substituir a AFC por médias aritméticas simples para eliminar a necessidade de testar cargas fatoriais."
      ],
      correctIndex: 2,
      explanation: "Itens Likert de poucas categorias e assimétricos violam a normalidade multivariada contínua assumida pelo estimador ML clássico. O uso de correlações policóricas com estimadores robustos para dados categóricos/ordinais (como WLSMV) e a avaliação conjunta de múltiplos índices (CFI, TLI, RMSEA com IC 90%, SRMR) evitam distorções nas cargas e no ajuste."
    },
    {
      id: "pes-teoria-instrumentos-e23",
      difficulty: "dificil",
      question: "Durante o desenvolvimento de um questionário de saúde mental para idosos de baixa escolaridade, a pesquisadora pede que cada participante leia os itens em voz alta e verbalize como compreendeu a pergunta e como chegou à resposta escolhida ('pensar em voz alta' / think-aloud). Que técnica e qual fonte de evidência de validade (AERA/APA/NCME, 2014) estão sendo empregadas?",
      options: [
        "Análise fatorial exploratória; evidência baseada exclusivamente na estrutura interna numérica.",
        "Entrevista cognitiva; evidência de validade baseada no processo de resposta dos participantes.",
        "Grupo focal confirmatório; evidência baseada unicamente na validade de critério preditivo.",
        "Sondagem de aquiescência; evidência voltada apenas ao cálculo do coeficiente ômega de McDonald."
      ],
      correctIndex: 1,
      explanation: "A entrevista cognitiva (Willis, 2005) — usando *think-aloud* e sondagens verbais estruturadas — revela se os participantes interpretam os itens, recuperam informações e selecionam opções conforme o processo cognitivo teoricamente previsto, fornecendo evidência direta de validade baseada no processo de resposta (AERA/APA/NCME, 2014)."
    },
    {
      id: "pes-teoria-instrumentos-e24",
      difficulty: "dificil",
      question: "Nos Métodos Mistos (Teddlie & Tashakkori; Creswell & Plano Clark, 2018), alguns pesquisadores aplicam 'quantitização' — transformando códigos qualitativos em frequências numéricas para análise estatística. Qual cautela metodológica deve orientar essa prática?",
      options: [
        "A frequência de menções não equivale necessariamente à relevância experiencial e pode apagar nuances contextuais.",
        "A quantitização é proibida pelas normas da APA por violar os pressupostos de toda pesquisa mista.",
        "Converter entrevistas em contagens dispensa qualquer relato narrativo e prova causalidade experimental.",
        "A quantitização transforma automaticamente uma amostra intencional pequena em amostra probabilística."
      ],
      correctIndex: 0,
      explanation: "Embora a transformação de dados (quantitização de dados quali ou qualitização de perfis quanti) seja uma estratégia válida de integração nos Métodos Mistos, transformar falas ricas em contagens exige cuidado epistemológico: algo mencionado uma única vez por um participante em silêncio ou dor pode ser clinicamente central, e contagens em amostras intencionais não representam prevalências populacionais."
    },
    {
      id: "pes-teoria-instrumentos-e25",
      difficulty: "dificil",
      question: "Em um questionário, o pesquisador coloca primeiro dez perguntas detalhadas sobre dificuldades financeiras e logo em seguida pergunta 'De modo geral, quão satisfeito você está com sua vida?'. Que fenômeno psicométrico-cognitivo (Schwarz, 1999) pode distorcer a resposta ao item global e como mitigá-lo?",
      options: [
        "Efeito de fidedignidade teste-reteste; mitigado repetindo o bloco financeiro três vezes seguidas.",
        "Viés de invariância escalar; mitigado convertendo o item global em variável estritamente nominal.",
        "Viés de desejabilidade social reversa; mitigado removendo o anonimato do formulário online.",
        "Efeito de ordem e contexto (priming/assimilação); mitigado colocando perguntas gerais antes das específicas ou aleatorizando blocos."
      ],
      correctIndex: 3,
      explanation: "Norbert Schwarz (1999) mostrou que perguntas anteriores ativam informações e estados afetivos acessíveis na memória de trabalho, enviesando avaliações globais subsequentes (efeitos de ordem/contexto). Colocar itens globais antes dos blocos temáticos específicos (técnica do funil reverso) ou randomizar a ordem dos blocos controla essa contaminação."
    },
    {
      id: "pes-teoria-instrumentos-e26",
      difficulty: "dificil",
      question: "Um coordenador escolhe uma escala encontrada na internet apenas porque 'as perguntas parecem claramente falar sobre estresse no trabalho', afirmando que o instrumento possui 'alta validade ecológica'. Qual confusão conceitual ocorreu?",
      options: [
        "Confundiu validade ecológica com invariância métrica calculada por análise fatorial multigrupo.",
        "Confundiu validade de conteúdo por juízes especialistas com fidedignidade teste-reteste longitudinal.",
        "Confundiu validade aparente/facial (impressão superficial) com validade ecológica (correspondência ao cotidiano real).",
        "Confundiu validade convergente com validade discriminante na matriz multitraço-multimétodo."
      ],
      correctIndex: 2,
      explanation: "A validade facial ou aparente (face validity) refere-se apenas à impressão superficial de que os itens 'parecem' medir o construto aos olhos de leigos — útil para engajamento, mas insuficiente como evidência psicométrica. Já a validade ecológica refere-se ao grau em que medidas, tarefas e achados refletem o funcionamento real no ambiente cotidiano."
    }
  ]);

  // =========================================================================
  // 6. ÉTICA EM PESQUISA CEP & CRISE DE REPLICAÇÃO (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pes-problema-etica-replicacao", [
    {
      id: "pes-problema-etica-replicacao-e01",
      difficulty: "facil",
      question: "Formulado em 1947 após o julgamento das atrocidades cometidas sob o regime nazista, qual princípio absoluto inaugura o Código de Nuremberg como pedra angular da ética em pesquisa com seres humanos?",
      options: [
        "A obrigatoriedade de pré-registro público das hipóteses estatísticas antes da coleta.",
        "A exigência de pagamento financeiro proporcional ao nível de desconforto experimentado.",
        "O consentimento voluntário, livre, consciente e esclarecido do participante humano é essencial.",
        "A dispensa do consentimento sempre que o avanço científico beneficiar a maioria populacional."
      ],
      correctIndex: 2,
      explanation: "O Código de Nuremberg (1947) inaugurou a bioética moderna da pesquisa com dez diretrizes cujo primeiro artigo estabelece categoricamente que o consentimento voluntário do ser humano — sem força, fraude, coação ou engano — é absolutamente essencial, além de exigir benefício social e minimização de sofrimento."
    },
    {
      id: "pes-problema-etica-replicacao-e02",
      difficulty: "facil",
      question: "Promulgada originalmente em 1964 pela Associação Médica Mundial e revisada periodicamente, qual avanço central a Declaração de Helsinque acrescentou ao arcabouço ético da pesquisa com seres humanos?",
      options: [
        "A revisão prévia do protocolo por comitê independente e a primazia do bem-estar do sujeito sobre a ciência.",
        "A autorização para conduzir experimentos sem consentimento em grupos institucionalizados vulneráveis.",
        "A substituição dos comitês de ética locais por autoavaliação exclusiva do pesquisador responsável.",
        "A restrição da ética em pesquisa exclusivamente a ensaios cirúrgicos, excluindo a Psicologia."
      ],
      correctIndex: 0,
      explanation: "A Declaração de Helsinque consolidou a avaliação independente por comitês de ética, a proteção reforçada a grupos vulneráveis, a obrigação de divulgar resultados negativos e o princípio fundamental de que os direitos e interesses do participante prevalecem sempre sobre os objetivos da ciência ou da sociedade."
    },
    {
      id: "pes-problema-etica-replicacao-e03",
      difficulty: "facil",
      question: "No Brasil, como se organiza a composição dos Comitês de Ética em Pesquisa (CEPs) vinculados à Comissão Nacional de Ética em Pesquisa (CONEP) segundo as Resoluções CNS nº 466/2012 e nº 510/2016?",
      options: [
        "Colegiado formado exclusivamente por médicos especialistas em ensaios farmacológicos clínicos.",
        "Comissão temporária composta apenas pelos orientadores de TCC do próprio departamento de Psicologia.",
        "Órgão jurídico estatal incumbido de auditar exclusivamente o orçamento financeiro das universidades.",
        "Colegiado interdisciplinar e independente com participação de Representante de Participantes de Pesquisa."
      ],
      correctIndex: 3,
      explanation: "O Sistema CEP/CONEP é estruturado de modo multiprofissional, transdisciplinar e independente — incluindo obrigatoriamente Representantes de Participantes de Pesquisa (RPP) indicados por movimentos sociais/conselhos de saúde — para proteger os direitos, a dignidade e a segurança dos participantes."
    },
    {
      id: "pes-problema-etica-replicacao-e04",
      difficulty: "facil",
      question: "De acordo com a Resolução CNS nº 466/2012, como o pesquisador deve equacionar a relação entre riscos e benefícios de um estudo psicológico com seres humanos?",
      options: [
        "Exigir que o estudo apresente benefício financeiro direto imediato a todos os voluntários recrutados.",
        "Garantir que benefícios potenciais superem riscos previsíveis, prevendo assistência integral e indenização.",
        "Transferir os custos de eventual atendimento psicológico ao participante caso surja desconforto na coleta.",
        "Declarar no TCLE que riscos emocionais leves estão isentos de qualquer medida de acolhimento."
      ],
      correctIndex: 1,
      explanation: "A Resolução CNS nº 466/2012 determina ponderação rigorosa entre riscos e benefícios (atuais ou potenciais, individuais ou coletivos), assegurando medidas preventivas, assistência imediata e integral gratuita em caso de danos decorrentes da pesquisa e direito a buscar indenização sem renúncia no TCLE."
    },
    {
      id: "pes-problema-etica-replicacao-e05",
      difficulty: "facil",
      question: "Sobre questões financeiras envolvendo participantes de pesquisas psicológicas no Brasil (Resoluções CNS nº 466/2012 e nº 510/2016), qual regra ética diferencia 'ressarcimento' de 'remuneração'?",
      options: [
        "É obrigatório pagar cachê em dinheiro a cada entrevistado, mas é proibido cobrir passagens de ônibus.",
        "Tanto o ressarcimento de despesas quanto a remuneração comercial são integralmente proibidos no país.",
        "A participação não deve ser remunerada, mas despesas decorrentes da pesquisa (como transporte) devem ser ressarcidas.",
        "Pesquisadores podem oferecer brindes de alto valor para garantir que famílias de baixa renda aceitem."
      ],
      correctIndex: 2,
      explanation: "No arcabouço ético brasileiro (CNS 466/2012 e 510/2016), veda-se a remuneração financeira em pesquisas psicológicas para evitar indução indevida (especialmente em populações vulneráveis), garantindo-se porém o ressarcimento integral de despesas (transporte, alimentação) do participante e acompanhante."
    },
    {
      id: "pes-problema-etica-replicacao-e06",
      difficulty: "facil",
      question: "No debate contemporâneo sobre a Crise de Replicação em Psicologia, qual diferença conceitual separa uma 'replicação direta' de uma 'replicação conceitual'?",
      options: [
        "A replicação direta altera população e medidas; a conceitual copia exatamente o questionário original.",
        "A replicação direta usa apenas bancos já coletados; a conceitual dispensa qualquer coleta empírica.",
        "A replicação conceitual serve para comprovar fraude; a replicação direta serve apenas para qualitativas.",
        "A replicação direta reproduz fielmente o protocolo original; a conceitual testa a mesma hipótese com outros métodos."
      ],
      correctIndex: 3,
      explanation: "Na metaciência psicológica (Nosek & Errington; Open Science Collaboration, 2015), a replicação direta repete os procedimentos originais o mais fielmente possível para testar a confiabilidade do efeito, enquanto a replicação conceitual altera operacionalizações, estímulos ou contextos para avaliar a generalidade da teoria."
    },
    {
      id: "pes-problema-etica-replicacao-e07",
      difficulty: "facil",
      question: "Além do pré-registro e dos dados abertos anonimizados, qual contribuição específica oferecem os 'materiais abertos' e o 'código aberto' (Open Materials / Open Code) na Ciência Aberta?",
      options: [
        "Permitem que outros pesquisadores auditem instrumentos, estímulos e scripts, viabilizando replicações fiéis.",
        "Substituem a necessidade de aprovação ética no CEP ao publicar os questionários antes da coleta.",
        "Garantem que qualquer estudo com scripts em R ou Python esteja imune a erros de delineamento.",
        "Obrigam os autores a revelar a identidade civil dos participantes junto ao código estatístico."
      ],
      correctIndex: 0,
      explanation: "Compartilhar instrumentos, estímulos experimentais, manuais e scripts de análise (ex.: em repositórios como OSF ou GitHub) combate a opacidade metodológica: outros pesquisadores podem verificar a reprodutibilidade computacional dos resultados relatados e conduzir replicações diretas precisas."
    },
    {
      id: "pes-problema-etica-replicacao-e08",
      difficulty: "facil",
      question: "Os célebres experimentos de Stanley Milgram (1963) sobre obediência à autoridade (nos quais participantes acreditavam aplicar choques elétricos severos em outra pessoa) tornaram-se marco nos debates de ética em Psicologia sobretudo por evidenciarem:",
      options: [
        "A violação exclusiva do sigilo documental após a publicação dos nomes reais dos voluntários.",
        "Intenso sofrimento psíquico agudo, engano substancial e pressão coercitiva dificultando a desistência.",
        "A ausência completa de qualquer tipo de debriefing ou explicação aos participantes após o estudo.",
        "A falsificação deliberada das médias estatísticas para confirmar a hipótese de obediência cega."
      ],
      correctIndex: 1,
      explanation: "Embora Milgram tenha conduzido debriefing e seguimento posterior, a exposição a angústia psicológica intensa (tremores, sudorese, choro), o engano profundo e os comandos padronizados que pressionavam o voluntário a continuar ('o experimento exige que você prossiga') levaram ao endurecimento das normas éticas sobre bem-estar psíquico e liberdade real de retirada."
    },
    {
      id: "pes-problema-etica-replicacao-e09",
      difficulty: "facil",
      question: "O escândalo do Estudo de Sífilis de Tuskegee (1932–1972) — no qual centenas de homens negros pobres foram enganados e privados deliberadamente de penicilina eficaz para observar o curso natural da doença — desencadeou diretamente a formulação de qual documento bioético fundamental?",
      options: [
        "O Código de Ética Profissional do Psicólogo brasileiro publicado pelo Conselho Federal de Psicologia.",
        "As Diretrizes PRISMA 2020 para relato transparente de revisões sistemáticas e metanálises.",
        "O Protocolo de Reprodutibilidade em Psicologia da Open Science Collaboration publicado na Science.",
        "O Relatório Belmont (1979), que consolidou os princípios de respeito às pessoas, beneficência e justiça."
      ],
      correctIndex: 3,
      explanation: "A revelação pública das violações raciais e éticas em Tuskegee motivou a criação da Comissão Nacional norte-americana que publicou o Relatório Belmont (1979). Seus três princípios basilares — respeito às pessoas (autonomia), beneficência (incluindo não maleficência) e justiça — moldaram diretamente as normas internacionais e a CNS nº 466/2012."
    },
    {
      id: "pes-problema-etica-replicacao-e10",
      difficulty: "medio",
      question: "De acordo com o Art. 1º, parágrafo único, da Resolução CNS nº 510/2016, qual tipo de investigação em Psicologia e Ciências Humanas é formalmente dispensado de registro e avaliação pelo sistema CEP/CONEP?",
      options: [
        "Entrevistas semiestruturadas presenciais com pacientes de um CAPS sobre experiências traumáticas.",
        "Pesquisas de opinião pública com participantes não identificados e uso de dados agregados de domínio público.",
        "Questionários online coletando dados pessoais identificáveis sobre depressão em universitários.",
        "Estudos qualitativos etnográficos com adolescentes em escolas públicas que envolvam observação."
      ],
      correctIndex: 1,
      explanation: "A Resolução CNS nº 510/2016 (Art. 1º, parágrafo único) dispensa de tramitação no CEP/CONEP casos específicos, como pesquisas de opinião pública sem identificação dos participantes, estudos com informações de acesso público (Lei nº 12.527/2011), bancos agregados sem possibilidade de identificação individual e revisões exclusivamente teóricas. Entrevistas e questionários clínicos exigem CEP."
    },
    {
      id: "pes-problema-etica-replicacao-e11",
      difficulty: "medio",
      question: "No gerenciamento ético de bancos de dados de pesquisa psicológica sob a LGPD (Lei nº 13.709/2018) e as normas da CONEP, qual distinção técnica separa 'anonimização' de 'pseudonimização'?",
      options: [
        "Anonimização substitui nomes por siglas mantendo a lista-chave; pseudonimização destrói qualquer vínculo.",
        "Ambas são equivalentes jurídicas e permitem divulgar livremente CPF e prontuário em repositórios abertos.",
        "Na anonimização o vínculo com o sujeito é irreversivelmente removido; na pseudonimização existe chave protegida.",
        "A pseudonimização aplica-se somente a estudos quantitativos; a anonimização aplica-se apenas a entrevistas."
      ],
      correctIndex: 2,
      explanation: "Na pseudonimização, dados diretos são substituídos por códigos (ex.: P01), mantendo-se separadamente uma tabela-chave protegida (necessária, por exemplo, para parear ondas de um estudo longitudinal) — continuando sujeitos à LGPD. Na anonimização efetiva, os dados não podem mais ser associados ao indivíduo por meios técnicos razoáveis."
    },
    {
      id: "pes-problema-etica-replicacao-e12",
      difficulty: "medio",
      question: "Nas definições contemporâneas da metaciência (National Academies of Sciences, 2019; Nosek et al.), qual diferença precisa distingue 'reprodutibilidade' (reproducibility) de 'replicabilidade' (replicability)?",
      options: [
        "Reprodutibilidade obtém os mesmos resultados com os mesmos dados e código; replicabilidade, com novos dados.",
        "Reprodutibilidade exige coletar uma nova amostra em outro país; replicabilidade apenas reexecuta a planilha original.",
        "Reprodutibilidade aplica-se apenas à pesquisa qualitativa; replicabilidade aplica-se apenas a ensaios clínicos.",
        "Ambas designam a taxa percentual de artigos que alcançam valor-p inferior a 0,05 em uma revista."
      ],
      correctIndex: 0,
      explanation: "A reprodutibilidade computacional consiste em chegar aos mesmos resultados numéricos usando o *mesmo* conjunto de dados original e os mesmos scripts/procedimentos analíticos. A replicabilidade consiste em obter achados consistentes conduzindo um novo estudo com coleta de *novos* dados independentes."
    },
    {
      id: "pes-problema-etica-replicacao-e13",
      difficulty: "medio",
      question: "Andrew Gelman e Eric Loken (2013) cunharam a metáfora do 'Jardim dos Caminhos que se Bifurcam' (Garden of Forking Paths) para explicar a crise de replicação. Qual insight central essa metáfora acrescenta ao debate sobre p-hacking?",
      options: [
        "Que apenas pesquisadores que cometem fraude intencional de dados produzem resultados irreplicáveis.",
        "Que a crise de replicação desaparece quando se utilizam exclusivamente testes não paramétricos simples.",
        "Que o pré-registro deve ser evitado porque bloqueia o raciocínio estatístico em qualquer disciplina.",
        "Que mesmo sem má-fé, escolhas analíticas guiadas pelos dados já vistos inflam os falsos positivos."
      ],
      correctIndex: 3,
      explanation: "Gelman e Loken (2013) mostraram que um pesquisador sincero pode rodar apenas *um* teste final, mas se decidiu qual subgrupo, exclusão ou covariável usar *depois* de olhar os padrões dos dados, outros resultados teriam levado a outras escolhas. Essa análise dependente dos dados invalida o valor-p nominal exatamente como o p-hacking explícito."
    },
    {
      id: "pes-problema-etica-replicacao-e14",
      difficulty: "medio",
      question: "No estudo clássico de Leslie John, George Loewenstein e Drazen Prelec (2012) sobre integridade científica na Psicologia, como se caracterizam as Práticas Questionáveis de Pesquisa (QRPs) em contraste com a fraude explícita (FFP)?",
      options: [
        "As QRPs consistem exclusivamente em inventar participantes fictícios e copiar artigos inteiros.",
        "As QRPs são zonas cinzentas comuns (ex.: omitir medidas ou condições nulas) que distorcem fortemente a literatura.",
        "As QRPs são práticas estatísticas recomendadas para aumentar o poder em amostras universitárias pequenas.",
        "As QRPs têm impacto desprezível sobre o Erro Tipo I, afetando apenas a formatação APA do manuscrito."
      ],
      correctIndex: 1,
      explanation: "Enquanto a má conduta grave (FFP — fabricação, falsificação e plágio) é rara, John et al. (2012) mostraram que QRPs — como relatar apenas desfechos que funcionaram, omitir condições experimentais que falharam ou coletar mais dados após checar o p — tinham alta prevalência histórica e eram grandes motores da baixa replicabilidade."
    },
    {
      id: "pes-problema-etica-replicacao-e15",
      difficulty: "medio",
      question: "Um pesquisador planeja coletar 80 participantes, mas decide rodar o teste t a cada 10 novos voluntários; ao chegar a n = 40, obtém p = 0,042 e encerra a coleta imediatamente. Como se denomina essa prática e qual é sua consequência estatística?",
      options: [
        "Análise por intenção de tratar; reduz o risco de viés de atrito e eleva a precisão do intervalo de confiança.",
        "Amostragem teórica iterativa; garante saturação estatística precoce preservando o nível alfa em 5%.",
        "Parada opcional (optional stopping / data peeking); infla substancialmente a taxa real de Erro Tipo I.",
        "Validação cruzada sequencial; elimina a necessidade de calcular o tamanho de efeito padronizado."
      ],
      correctIndex: 2,
      explanation: "No NHST frequentista, testar repetidamente os dados em acumulação e parar assim que p < 0,05 (optional stopping; Simmons et al., 2011) multiplica as oportunidades de falso positivo muito além de 5%. Análises interinas legítimas exigem planejamento prévio com ajuste formal de fronteiras alfa (análise sequencial de grupos) ou abordagem bayesiana."
    },
    {
      id: "pes-problema-etica-replicacao-e16",
      difficulty: "medio",
      question: "Na Ciência Aberta, o que propõem os princípios FAIR (Wilkinson et al., 2016) ao orientar o compartilhamento responsável de dados de pesquisa anonimizados?",
      options: [
        "Que os dados sejam Localizáveis, Acessíveis, Interoperáveis e Reutilizáveis (com metadados e dicionário).",
        "Que os dados sejam sempre públicos sem qualquer anonimização ou controle de acesso ético.",
        "Que os dados sejam arquivados apenas no computador pessoal do orientador em formato proprietário.",
        "Que os dados sejam resumidos somente em médias no artigo, dispensando disponibilizar planilhas."
      ],
      correctIndex: 0,
      explanation: "Disponibilizar uma planilha críptica sem legendas não cumpre a Ciência Aberta. Os princípios FAIR (Findable, Accessible, Interoperable, Reusable) exigem identificadores persistentes (DOI), metadados claros, dicionário de variáveis (codebook), formatos abertos (como CSV) e licenças explícitas, respeitando sempre limites éticos e de privacidade."
    },
    {
      id: "pes-problema-etica-replicacao-e17",
      difficulty: "medio",
      question: "Ao examinar criticamente o famoso Experimento da Prisão de Stanford (Philip Zimbardo, 1971) sob a perspectiva da ética em pesquisa psicológica, qual falha estrutural agravou a escalada de danos aos participantes?",
      options: [
        "A aplicação rigorosa do duplo-cegamento, que impediu a equipe de saber quem era guarda ou prisioneiro.",
        "A realização de debriefing prematuro no primeiro dia, que inviabilizou o acompanhamento posterior.",
        "A exigência excessiva de aprovação prévia por dois Comitês de Ética independentes antes da simulação.",
        "O conflito de papéis do pesquisador ao atuar como 'superintendente', perdendo distanciamento ético protetivo."
      ],
      correctIndex: 3,
      explanation: "Além de críticas metodológicas recentes sobre características de demanda, o estudo de Stanford expôs o perigo grave do papel dual: ao assumir o papel de 'superintendente da prisão', Zimbardo envolveu-se na dinâmica simulada e retardou a interrupção diante do sofrimento agudo dos estudantes, só encerrando o experimento após intervenção crítica externa (Christina Maslach)."
    },
    {
      id: "pes-problema-etica-replicacao-e18",
      difficulty: "medio",
      question: "Após receber parecer consubstanciado de aprovação do CEP na Plataforma Brasil, uma pesquisadora decide adicionar um novo questionário sensível sobre histórico de abuso e ampliar a faixa etária para incluir adolescentes. Qual procedimento regulatório é obrigatório?",
      options: [
        "Aplicar os novos procedimentos imediatamente e relatar as mudanças apenas no relatório final após a defesa.",
        "Substituir informalmente o TCLE impresso sem notificar o sistema CEP/CONEP por já existir parecer prévio.",
        "Submeter uma Emenda via Plataforma Brasil com os novos instrumentos e TCLE/TALE e aguardar aprovação.",
        "Enviar apenas um e-mail pessoal ao coordenador do curso pedindo autorização provisória de coleta."
      ],
      correctIndex: 2,
      explanation: "Conforme as normas operacionais do Sistema CEP/CONEP (Resoluções CNS 466/2012 e 510/2016), alterações substanciais no protocolo aprovado (novos instrumentos, inclusão de menores/vulneráveis, mudança de desenho ou riscos) exigem submissão de Emenda na Plataforma Brasil e aprovação ética prévia antes de sua execução."
    },
    {
      id: "pes-problema-etica-replicacao-e19",
      difficulty: "dificil",
      question: "Iniciativas de 'ciência em grande equipe' (Big Team Science), como os projetos Many Labs (Klein et al.) e o Psychological Science Accelerator (PSA), emergiram em resposta à Crise de Replicação. Qual problema duplo essas redes internacionais atacam simultaneamente?",
      options: [
        "Baixo poder estatístico de laboratórios isolados e viés de amostras WEIRD, testando heterogeneidade cultural.",
        "Excesso de poder estatístico em ensaios pequenos e ausência de teorias qualitativas na psicologia clínica.",
        "Custo financeiro de periódicos de acesso aberto e necessidade de revisão por pares em relatórios registrados.",
        "Uso excessivo de pré-registro público e excesso de replicações diretas em detrimento de achados inéditos."
      ],
      correctIndex: 0,
      explanation: "Consórcios colaborativos como Many Labs e o Psychological Science Accelerator reúnem dezenas ou centenas de laboratórios em múltiplos continentes sob protocolos pré-registrados comuns. Eles alcançam amostras massivas com altíssimo poder estatístico e investigam sistematicamente a generalização transcultural para além de amostras WEIRD."
    },
    {
      id: "pes-problema-etica-replicacao-e20",
      difficulty: "dificil",
      question: "Para neutralizar a arbitrariedade na escolha de critérios de exclusão de outliers, covariáveis e codificações de dados que alimentam o p-hacking, Steegen et al. (2016) e Simonsohn et al. (2020) propuseram a 'Análise Multiverso' e a 'Curva de Especificação'. Como essas técnicas operam?",
      options: [
        "Escolhem automaticamente a única combinação analítica que gera o menor valor-p para publicação limpa.",
        "Substituem todos os testes estatísticos quantitativos por sínteses narrativas qualitativas sem números.",
        "Executam e reportam todas as especificações analíticas defensáveis para avaliar a robustez global do efeito.",
        "Excluem sistematicamente metade da amostra aleatoriamente para verificar se a média permanece constante."
      ],
      correctIndex: 2,
      explanation: "Na Análise Multiverso (Steegen et al., 2016) e na Specification Curve Analysis (Simonsohn et al., 2020), em vez de relatar um único caminho arbitrário no jardim dos caminhos que se bifurcam, o pesquisador mapeia e executa todas as decisões defensáveis de pré-processamento e modelagem, expondo se o achado é robusto ou frágil."
    },
    {
      id: "pes-problema-etica-replicacao-e21",
      difficulty: "dificil",
      question: "Durante a execução de um estudo pré-registrado no OSF, surge um imprevisto legítimo (uma escala prevista apresentou erro técnico em metade das coletas ou viola severamente a normalidade). Segundo defensores da Ciência Aberta (Nosek et al., 2018), como lidar corretamente com o pré-registro?",
      options: [
        "Ignorar o erro técnico e manter cegamente a análise quebrada, pois o pré-registro proíbe qualquer alteração.",
        "Executar o ajuste necessário, declarando e justificando transparentemente cada desvio do plano original.",
        "Apagar o pré-registro público antigo e criar um novo retrospectivamente para simular conformidade perfeita.",
        "Descartar integralmente o estudo, pois qualquer desvio imprevisto invalida toda evidência produzida."
      ],
      correctIndex: 1,
      explanation: "Como sintetiza o lema do Center for Open Science (Nosek et al., 2018), 'pré-registro é um plano, não uma prisão'. Quando problemas imprevistos ocorrem, a conduta íntegra consiste em documentar explicitamente os desvios do protocolo registrado, justificar o ajuste adotado e reportar análises de sensibilidade."
    },
    {
      id: "pes-problema-etica-replicacao-e22",
      difficulty: "dificil",
      question: "A ferramenta metanalítica 'p-curve' (Simonsohn, Nelson & Simmons, 2014) analisa a distribuição dos valores-p estatisticamente significativos (p < 0,05) de um conjunto de estudos. Que padrão na curva distingue um efeito genuíno de uma literatura fortemente contaminada por p-hacking?",
      options: [
        "Efeitos reais concentram-se quase todos entre 0,04 e 0,049; p-hacking produz maioria de valores p < 0,001.",
        "Efeitos reais formam curva perfeitamente uniforme entre 0 e 0,05; p-hacking gera curva exatamente simétrica.",
        "Tanto efeitos reais quanto p-hacking produzem a mesma curva exponencial, sendo indistinguíveis pelo p-curve.",
        "Efeitos reais geram forte assimetria à direita (muitos p < 0,01); p-hacking acumula valores perto de 0,05."
      ],
      correctIndex: 3,
      explanation: "Simonsohn, Nelson e Simmons (2014) demonstraram que, quando existe efeito verdadeiro, esperam-se muito mais valores p < 0,01 do que entre 0,04 e 0,05 (curva assimétrica à direita). Sob hipótese nula verdadeira a distribuição de p < 0,05 é plana, e sob p-hacking intenso observa-se acúmulo suspeito logo abaixo do corte de 0,05 (assimetria à esquerda)."
    },
    {
      id: "pes-problema-etica-replicacao-e23",
      difficulty: "dificil",
      question: "Uma psicóloga clínica pretende publicar em periódico científico um relato de caso detalhado sobre um atendimento psicoterápico raro já concluído no hospital. À luz da Carta Circular nº 166/2018 da CONEP, qual orientação ética regula essa situação no Brasil?",
      options: [
        "Relatos de caso destinados à publicação científica devem tramitar no sistema CEP/CONEP com TCLE e proteção de sigilo.",
        "Relatos de caso clínico são integralmente isentos de CEP e de consentimento por envolverem apenas um paciente.",
        "Apenas o diretor clínico do hospital precisa assinar autorização, dispensando consultar o paciente atendido.",
        "A CONEP proíbe a publicação científica de relatos de caso psicológico em qualquer periódico brasileiro."
      ],
      correctIndex: 0,
      explanation: "A Carta Circular nº 166/2018 da CONEP esclarece que estudos do tipo relato de caso (mesmo retrospectivos) com finalidade de divulgação científica integram o sistema CEP/CONEP, exigindo submissão prévia à publicação, obtenção de TCLE (e TALE se menor) ou justificativa robusta para dispensa quando impossível localizar o paciente, preservando anonimato estrito."
    },
    {
      id: "pes-problema-etica-replicacao-e24",
      difficulty: "dificil",
      question: "Casos de fraude grave em Psicologia (como a fabricação de dados por Diederik Stapel) impulsionaram ferramentas de auditoria científica como `statcheck` e `GRIM`, além de políticas de retratação (retraction). Qual é o papel ético de uma nota de retratação na ciência?",
      options: [
        "Apagar silenciosamente o PDF da internet sem deixar registro histórico para proteger a reputação do periódico.",
        "Aplicar punição editorial apenas em erros de formatação APA, nunca em dados fabricados ou falhas graves.",
        "Sinalizar publicamente na literatura que achados não são confiáveis, corrigindo o registro e citações futuras.",
        "Substituir a revisão por pares prévia pela publicação aberta de quaisquer dados sem verificação posterior."
      ],
      correctIndex: 2,
      explanation: "A retratação transparente (orientada por diretrizes como o COPE) mantém o registro visível e claramente marcado como retratado com justificativa (erro honesto grave ou má conduta FFP), prevenindo que clínicos, revisores sistemáticos e pesquisadores continuem fundamentando decisões em evidências inválidas."
    },
    {
      id: "pes-problema-etica-replicacao-e25",
      difficulty: "dificil",
      question: "Ao planejar uma pesquisa psicológica envolvendo pessoas com comprometimento cognitivo severo (como demência avançada) que reduz a capacidade de decisão autônoma, quais garantias cumulativas são exigidas pelas Resoluções CNS nº 466/2012 e nº 510/2016?",
      options: [
        "Apenas o consentimento do pesquisador principal e do médico assistente, dispensando familiares legais.",
        "Inclusão preferencial desse grupo por conveniência, mesmo quando a pergunta poderia ser testada em adultos saudáveis.",
        "Dispensa do processo de esclarecimento direto ao participante, limitando a comunicação ao representante legal.",
        "Justificativa de impossibilidade em não vulneráveis, TCLE do representante legal e respeito ao assentimento do sujeito."
      ],
      correctIndex: 3,
      explanation: "As normas éticas brasileiras e internacionais (Helsinque; CNS 466/2012 e 510/2016) exigem proteção especial a populações com autonomia reduzida: a pesquisa só se justifica se não puder ser feita com indivíduos plenamente autônomos, requer TCLE do representante legal e exige informar e respeitar o assentimento ou recusa manifesta do próprio participante."
    },
    {
      id: "pes-problema-etica-replicacao-e26",
      difficulty: "dificil",
      question: "Publicadas na revista Science por Brian Nosek et al. (2015), o que são as Diretrizes TOP (Transparency and Openness Promotion Guidelines) e como buscam transformar estruturalmente a cultura científica?",
      options: [
        "Um conjunto de regras técnicas restrito à normatização de margens, fontes e citações na APA 7ª edição.",
        "Oito padrões modulares em três níveis adotados por periódicos para incentivar dados abertos, pré-registro e replicação.",
        "Um ranking comercial de fator de impacto criado para restringir publicações em periódicos de acesso aberto.",
        "Uma legislação brasileira que substituiu integralmente as Resoluções CNS nº 466/2012 e nº 510/2016."
      ],
      correctIndex: 1,
      explanation: "As Diretrizes TOP (Nosek et al., 2015) estruturam oito normas (citação, transparência de dados, código analítico, materiais, desenho/análise, pré-registro de estudos, pré-registro de planos analíticos e replicação) em três níveis progressivos (divulgação, exigência e verificação), realinhando incentivos editoriais com rigor e abertura."
    }
  ]);

  // =========================================================================
  // 7. LEITURA CRÍTICA DE ARTIGOS & PSEUDOCIÊNCIAS (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pes-problema-leitura-critica", [
    {
      id: "pes-problema-leitura-critica-e01",
      difficulty: "facil",
      question: "Uma empresa testa uma música ambiente para elevar a produtividade dos funcionários sem grupo controle; nas primeiras semanas, o desempenho sobe porque os trabalhadores sabem que estão sendo observados por pesquisadores. Como se denomina esse fenômeno clássico?",
      options: [
        "Efeito Hawthorne, caracterizado pela mudança comportamental reativa ao fato de ser observado.",
        "Efeito nocebo, caracterizado pelo agravamento de sintomas causado por expectativas negativas.",
        "Efeito de coorte, caracterizado por diferenças geracionais entre funcionários de idades distintas.",
        "Efeito teto, caracterizado pela saturação das notas no limite máximo de uma escala psicométrica."
      ],
      correctIndex: 0,
      explanation: "Originado nos célebres estudos na fábrica Western Electric em Hawthorne (1924–1932), o efeito Hawthorne descreve a melhora ou modificação temporária do comportamento provocada pela própria consciência de estar participando de um estudo sob observação — exigindo grupos controle adequados para isolar o efeito real da intervenção."
    },
    {
      id: "pes-problema-leitura-critica-e02",
      difficulty: "facil",
      question: "Qual função crítica desempenha a revisão por pares (peer review) na comunicação científica em Psicologia, e qual limitação o leitor crítico deve manter em mente?",
      options: [
        "Garante que todo artigo publicado esteja livre de erros estatísticos, vieses ou resultados irreplicáveis.",
        "Substitui completamente a necessidade de replicação independente após a publicação em revista indexada.",
        "Atua como filtro técnico prévio por especialistas, mas é imperfeita e não dispensa leitura crítica própria.",
        "Consiste exclusivamente na correção ortográfica e diagramação visual executada pela equipe editorial."
      ],
      correctIndex: 2,
      explanation: "A revisão por pares (simples-cega, duplo-cega ou aberta) submete o manuscrito ao crivo metodológico e teórico de especialistas independentes antes da publicação. Embora eleve a qualidade média da literatura, não garante verdade absoluta nem detecta todas as falhas analíticas, exigindo sempre avaliação crítica ativa pelo leitor."
    },
    {
      id: "pes-problema-leitura-critica-e03",
      difficulty: "facil",
      question: "Um estudante argumenta que um artigo é automaticamente 'prova definitiva' apenas porque foi publicado em um periódico com Fator de Impacto (JIF) muito elevado. À luz da Declaração de São Francisco (DORA), por que esse raciocínio é equivocado?",
      options: [
        "Porque o Fator de Impacto mede a taxa de rejeição de revisores e não tem relação com citações.",
        "Porque o Fator de Impacto é uma média de citações do periódico, não uma medida de rigor de cada artigo.",
        "Porque periódicos de alto Fator de Impacto publicam exclusivamente artigos qualitativos de opinião.",
        "Porque o Fator de Impacto só existe para periódicos predatórios que não utilizam revisão por pares."
      ],
      correctIndex: 1,
      explanation: "O Journal Impact Factor (JIF) reflete a média de citações recebidas pelos artigos de uma revista num intervalo (tipicamente dois anos), altamente distorcida por poucos artigos muito citados. Como alerta a Declaração DORA, a qualidade e a validade de um estudo devem ser julgadas por seu próprio método e transparência, nunca pelo prestígio isolado do veículo."
    },
    {
      id: "pes-problema-leitura-critica-e04",
      difficulty: "facil",
      question: "Uma pesquisa sobre uso de redes sociais e ansiedade recruta apenas seguidores voluntários de um perfil de saúde mental que clicam num anúncio online e extrapola os resultados para toda a população jovem brasileira. Qual viés compromete diretamente essa generalização?",
      options: [
        "Viés de instrumento, provocado pela falha de calibração eletrônica do formulário digital.",
        "Viés de publicação, provocado pela rejeição editorial de resultados estatisticamente nulos.",
        "Viés de atrito longitudinal, provocado pela desistência após cinco anos de acompanhamento.",
        "Viés de seleção (autosseleção), pois a amostra voluntária difere sistematicamente da população-alvo."
      ],
      correctIndex: 3,
      explanation: "O viés de seleção ocorre quando o processo de recrutamento gera uma amostra sistematicamente distinta da população de interesse (ex.: pessoas já preocupadas com saúde mental e mais engajadas digitalmente tendem a apresentar taxas de ansiedade bem diferentes da população geral), comprometendo a validade externa."
    },
    {
      id: "pes-problema-leitura-critica-e05",
      difficulty: "facil",
      question: "Um instituto divulga que '94% dos clientes que concluíram nosso retiro terapêutico de 12 módulos relataram cura plena', mas omite que 70% dos inscritos desistiram insatisfeitos ou pioraram nas primeiras semanas. Qual viés clássico está oculto nesse anúncio?",
      options: [
        "Viés de sobrevivência, ao avaliar apenas quem permaneceu até o fim e ignorar os desistentes.",
        "Viés de confirmação retrospectiva, ao aplicar escalas padronizadas em amostra probabilística.",
        "Viés de desejabilidade neutra, ao manter o anonimato rigoroso dos participantes durante a coleta.",
        "Viés de idioma, ao excluir relatos escritos em língua estrangeira de uma revisão sistemática."
      ],
      correctIndex: 0,
      explanation: "O viés de sobrevivência (survivorship bias) concentra a análise exclusivamente nos casos que 'sobreviveram' a um processo de seleção ou permanência, invisibilizando fracassos e desistências. Na clínica e em avaliações de programas, ignorar abandonos (evitando análise por intenção de tratar) infla dramaticamente a eficácia aparente."
    },
    {
      id: "pes-problema-leitura-critica-e06",
      difficulty: "facil",
      question: "Na divulgação comercial de práticas pseudocientíficas em saúde mental, afirma-se com frequência: 'Este composto é 100% natural, portanto não faz mal e é superior aos tratamentos convencionais'. Qual falácia lógica fundamenta esse argumento?",
      options: [
        "Falácia do espantalho, por distorcer intencionalmente a tese do interlocutor antes de refutá-la.",
        "Falácia ad hominem, por atacar a reputação pessoal dos pesquisadores em vez de seus dados.",
        "Falácia do apelo à natureza, por equiparar indevidamente 'natural' a seguro, benéfico ou eficaz.",
        "Falácia da composição, por atribuir ao todo propriedades observadas apenas em uma parte isolada."
      ],
      correctIndex: 2,
      explanation: "O apelo à natureza (argumentum ad naturam) assume falsamente que tudo que é natural é benigno e eficaz (ignorando venenos naturais, interações tóxicas e doenças naturais) e que tudo que é sintetizado ou estruturado é nocivo. Segurança e eficácia dependem de evidências empíricas controladas, não da origem 'natural'."
    },
    {
      id: "pes-problema-leitura-critica-e07",
      difficulty: "facil",
      question: "Ao ser questionado sobre a falta de estudos clínicos controlados que respaldem sua técnica, um palestrante responde: 'Este método foi criado por um professor premiado internacionalmente com 40 anos de palco, logo funciona'. Que falácia lógica foi empregada?",
      options: [
        "Falácia post hoc ergo propter hoc, baseada na mera sequência cronológica entre dois eventos.",
        "Falácia do apelo à autoridade (ad verecundiam), substituindo evidência empírica por prestígio.",
        "Falácia ecológica, inferindo comportamentos individuais a partir de médias nacionais agregadas.",
        "Falácia da transposição condicional, invertendo a probabilidade condicional do valor-p obtido."
      ],
      correctIndex: 1,
      explanation: "Na ciência (Carl Sagan, 1995; Stanovich, 2019), a autoridade ou fama de um proponente não prova eficácia empírica — mesmo especialistas renomados cometem erros e sofrem vieses cognitivos. O apelo à autoridade (ad verecundiam) torna-se falacioso quando substitui dados replicáveis por credenciais ou carisma."
    },
    {
      id: "pes-problema-leitura-critica-e08",
      difficulty: "facil",
      question: "Em um debate sobre saúde mental, um influenciador contesta uma revisão sistemática com 5.000 pacientes dizendo: 'A ciência pode dizer o que quiser, mas meu primo usou essa técnica alternativa e melhorou na mesma semana'. Qual limitação metodológica caracteriza essa 'evidência anedótica'?",
      options: [
        "Relatos pessoais só têm validade científica quando são compartilhados em redes sociais com muitos seguidores.",
        "Depoimentos individuais são sempre mentirosos e nunca servem sequer para inspirar perguntas de pesquisa.",
        "A evidência anedótica anula automaticamente revisões sistemáticas sempre que o caso envolve um familiar.",
        "Casos isolados não controlam remissão espontânea, placebo, regressão à média nem vieses de memória."
      ],
      correctIndex: 3,
      explanation: "Segundo Stanovich (2019) e Lilienfeld et al. (2015), relatos anedóticos são úteis para gerar hipóteses iniciais e ilustrar experiências humanas, mas têm baixíssimo poder inferencial para eficácia causal porque misturam o efeito da prática com placebo, melhora natural, eventos paralelos e memória seletiva."
    },
    {
      id: "pes-problema-leitura-critica-e09",
      difficulty: "facil",
      question: "Um sistema pseudocientífico afirma que 'se o paciente melhora após o ritual, a energia foi desbloqueada; se piora, trata-se de crise de cura comprovando que a energia está agindo'. Sob o critério de demarcação de Karl Popper (1934/1963), qual defeito lógico invalida essa teoria como científica?",
      options: [
        "Ausência de falseabilidade: nenhum resultado empírico possível consegue refutar a afirmação.",
        "Excesso de falseabilidade: a hipótese pode ser testada por qualquer ensaio clínico randomizado.",
        "Dependência exclusiva de amostragem probabilística nacional para testar previsões individuais.",
        "Uso excessivo de operacionalizações mensuráveis sujeitas à revisão por pares independente."
      ],
      correctIndex: 0,
      explanation: "Para Karl Popper (1934/1963), uma teoria que 'explica' igualmente todos os desfechos possíveis (melhora, piora ou inalteração) não proíbe nenhum estado observável do mundo e, portanto, é infalseável — marca clássica de dogmas e pseudociências imunes à correção empírica."
    },
    {
      id: "pes-problema-leitura-critica-e10",
      difficulty: "medio",
      question: "Para justificar uma prática psicológica sem estudos controlados de eficácia ou segurança, um curso anuncia: 'Técnica milenar preservada há três mil anos pela sabedoria ancestral, dispensando testes modernos'. Qual falácia lógica opera nesse discurso?",
      options: [
        "Falácia do jogador, presumindo que eventos aleatórios passados alteram probabilidades futuras.",
        "Falácia do apelo à tradição/antiguidade (ad antiquitatem), confundindo longevidade com validade.",
        "Falácia da conjunção, julgando dois eventos simultâneos mais prováveis do que um evento isolado.",
        "Falácia do custo irrecuperável, mantendo uma terapia ineficaz apenas pelo dinheiro já gasto."
      ],
      correctIndex: 1,
      explanation: "O apelo à antiguidade ou tradição (argumentum ad antiquitatem) supõe que ideias antigas devem ser verdadeiras ou eficazes — esquecendo que práticas históricas como sangrias ou frenologia perduraram séculos sendo ineficazes ou nocivas. Valor cultural não dispensa verificação empírica quando se alegam efeitos clínicos."
    },
    {
      id: "pes-problema-leitura-critica-e11",
      difficulty: "medio",
      question: "Ao ler artigos científicos, um psicólogo aceita rapidamente sem checar o método um estudo frágil que elogia sua abordagem clínica preferida, mas analisa cada detalhe metodológico para rejeitar um ensaio rigoroso que favorece outra abordagem. Que viés cognitivo está em ação?",
      options: [
        "Viés de confirmação (e raciocínio motivado), buscando e privilegiando dados que reforçam crenças prévias.",
        "Viés de atrito diferencial, decorrente da desistência seletiva de participantes em estudos longitudinais.",
        "Viés de sobrevivência editorial, decorrente da exclusão de periódicos sem fator de impacto indexado.",
        "Viés de aquiescência psicométrica, decorrente da tendência de concordar com qualquer artigo lido."
      ],
      correctIndex: 0,
      explanation: "O viés de confirmação (Nickerson; Lilienfeld et al., 2015) leva humanos — inclusive cientistas e clínicos — a aplicar padrões de exigência assimétricos: escrutínio frouxo para evidências congruentes com nossas convicções e ceticismo seletivo extremo para evidências contrárias. Checklists estruturados de leitura crítica ajudam a neutralizá-lo."
    },
    {
      id: "pes-problema-leitura-critica-e12",
      difficulty: "medio",
      question: "Um teste de personalidade viral na internet entrega a todos os respondentes o mesmo texto: 'Você tem necessidade de ser apreciado, mas também é autocrítico; embora pareça disciplinado por fora, às vezes sente insegurança por dentro'. A maioria considera o resultado 'incrivelmente certeiro'. Que fenômeno psicológico explica essa ilusão?",
      options: [
        "Efeito Hawthorne, gerado pela consciência de estar sendo avaliado em ambiente organizacional.",
        "Efeito Rosenthal, gerado pela transmissão sutil de expectativas do aplicador presencial.",
        "Efeito de regressão à média, gerado por pontuações extremas que retornam ao escore típico.",
        "Efeito Barnum (ou Efeito Forer), a tendência de aceitar descrições vagas e universais como pessoais."
      ],
      correctIndex: 3,
      explanation: "Demonstrado experimentalmente por Bertram Forer (1949), o efeito Barnum/Forer explica a persuasão subjetiva de horóscopos, grafologia e tipologias pseudocientíficas de personalidade: declarações suficientemente amplas, ambíguas e lisonjeiras aplicam-se a quase qualquer pessoa, criando falsa impressão de acurácia diagnóstica."
    },
    {
      id: "pes-problema-leitura-critica-e13",
      difficulty: "medio",
      question: "Ao comparar duas metanálises sobre um novo protocolo psicoterápico, o leitor nota que os ensaios conduzidos pelo próprio criador do método reportam efeitos grandes (d = 0,95), enquanto ensaios conduzidos por equipes independentes encontram efeitos modestos (d = 0,25). Que tipo de conflito não financeiro ajuda a explicar essa discrepância?",
      options: [
        "Viés de publicação reverso, no qual periódicos rejeitam artigos assinados por autores conhecidos.",
        "Viés de retrotradução idiomática, restrito a escalas traduzidas sem comitê multidisciplinar.",
        "Viés de lealdade teórica do pesquisador (researcher allegiance), por entusiasmo e vínculo autoral.",
        "Viés de restrição de amplitude, causado pelo sorteio estratificado de pacientes em clínicas públicas."
      ],
      correctIndex: 2,
      explanation: "O viés de lealdade do pesquisador (researcher allegiance; Munder et al., 2013) é uma forma poderosa de conflito intelectual e financeiro na pesquisa em psicoterapia: criadores tendem a investir mais treinamento no braço favorito, escolher controles fracos e interpretar achados favoravelmente, tornando indispensáveis replicações independentes."
    },
    {
      id: "pes-problema-leitura-critica-e14",
      difficulty: "medio",
      question: "Durante a leitura crítica de um Ensaio Clínico Randomizado publicado, a psicóloga confere o registro original do ensaio no ClinicalTrials.gov e descobre que o desfecho originalmente cadastrado como primário (depressão) deu nulo e foi rebaixado, enquanto uma escala secundária (sono) com p = 0,04 foi promovida a 'desfecho principal'. Essa distorção denomina-se:",
      options: [
        "Análise por intenção de tratar, destinada a manter o equilíbrio inicial da randomização.",
        "Troca de desfecho (outcome switching / relato seletivo), que mascara achados nulos e infla falsos positivos.",
        "Análise de sensibilidade pré-especificada, destinada a checar a estabilidade do modelo estatístico.",
        "Triangulação metodológica convergente, destinada a integrar escalas quantitativas e narrativas."
      ],
      correctIndex: 1,
      explanation: "O outcome switching (troca não declarada de desfechos entre o protocolo registrado e o artigo publicado) é uma forma grave de relato seletivo auditada inclusive no domínio 5 da ferramenta Cochrane RoB 2. Confrontar artigos com registros públicos de ensaios é uma das ferramentas mais eficazes da leitura crítica."
    },
    {
      id: "pes-problema-leitura-critica-e15",
      difficulty: "medio",
      question: "Uma notícia afirma em destaque: 'Novo hábito alimentar reduz em 50% o risco de desenvolver certo transtorno raro!'. Ao abrir o artigo original, o leitor verifica que a incidência caiu de 2 casos em 1.000 pessoas para 1 caso em 1.000 pessoas. Qual distinção crítica desmascara o sensacionalismo da manchete?",
      options: [
        "A diferença entre Redução de Risco Relativo (50%) e Redução de Risco Absoluto (apenas 0,1% ou 1 em 1.000).",
        "A diferença entre coeficiente de correlação de Pearson e coeficiente de determinação ajustado.",
        "A diferença entre validade interna de um experimento e validade ecológica de uma etnografia.",
        "A diferença entre erro-padrão da média e amplitude interquartil em amostras assimétricas."
      ],
      correctIndex: 0,
      explanation: "Comunicar apenas riscos relativos (como 'redução de 50%' ou 'aumento de 100%') sem a taxa-base absoluta produz forte distorção perceptiva (Gigerenzer). Passar de 0,2% para 0,1% equivale a uma redução relativa de 50%, mas uma redução absoluta de apenas 0,1 ponto percentual (NNT = 1.000 pessoas)."
    },
    {
      id: "pes-problema-leitura-critica-e16",
      difficulty: "medio",
      question: "Além dos 'estilos de aprendizagem VAK', quais outras duas afirmações amplamente difundidas em cursos de treinamento e autoajuda foram categoricamente refutadas pela neurociência cognitiva como neuromitos (Dekker et al., 2012; Lilienfeld et al., 2015)?",
      options: [
        "Que o sono consolida memórias declarativas e que o cérebro preserva neuroplasticidade na vida adulta.",
        "Que a prática de recuperação ativa (testing effect) e o estudo espaçado aprimoram a retenção escolar.",
        "Que o estresse crônico severo afeta funções executivas pré-frontais e circuitos ligados ao hipocampo.",
        "Que 'usamos apenas 10% do cérebro' e que pessoas se dividem em 'cérebro esquerdo lógico vs. direito criativo'."
      ],
      correctIndex: 3,
      explanation: "Estudos de neuroimagem funcional e neuropsicologia mostram que praticamente todas as áreas cerebrais têm atividade integrada (não apenas 10%) e que criatividade e raciocínio lógico recrutam redes distribuídas em ambos os hemisférios, apesar de lateralizações funcionais específicas (Dekker et al., 2012; Lilienfeld et al., 2015)."
    },
    {
      id: "pes-problema-leitura-critica-e17",
      difficulty: "medio",
      question: "Na rede internacional EQUATOR, diferentes diretrizes de relato auxiliam leitores críticos e revisores a auditar a transparência de artigos conforme o delineamento. Qual associação entre diretriz e tipo de estudo está inteiramente correta?",
      options: [
        "CONSORT para revisões sistemáticas; PRISMA para estudos qualitativos; COREQ para ensaios clínicos.",
        "STROBE para ensaios clínicos randomizados; CONSORT para estudos transversais; CARE para metanálises.",
        "CONSORT para ensaios randomizados; STROBE para estudos observacionais; COREQ/SRQR para qualitativos.",
        "PRISMA para relatos de caso único; CARE para ensaios clínicos; STROBE para pesquisas etnográficas."
      ],
      correctIndex: 2,
      explanation: "As principais diretrizes da Rede EQUATOR são: CONSORT (ensaios clínicos randomizados), STROBE (estudos observacionais — coorte, caso-controle e transversal), PRISMA (revisões sistemáticas e metanálises), COREQ/SRQR/JARS-Qual (pesquisas qualitativas) e CARE (relatos de caso clínico)."
    },
    {
      id: "pes-problema-leitura-critica-e18",
      difficulty: "medio",
      question: "Um autor defende a eficácia de uma terapia controversa citando apenas dois estudos antigos com amostras de 15 pessoas que deram resultado positivo, enquanto ignora deliberadamente três metanálises recentes e dez ensaios bem dimensionados que mostraram efeito nulo. Essa prática retórica na argumentação científica denomina-se:",
      options: [
        "Triangulação teórica integrativa voltada a ampliar a diversidade metodológica do argumento.",
        "Cherry-picking (seleção enviesada de evidências), escolhendo apenas dados favoráveis e ocultando o conjunto.",
        "Amostragem teórica intencional, voltada a construir conceitos substantivos na Grounded Theory.",
        "Análise de sensibilidade leave-one-out, voltada a testar a estabilidade de um Forest Plot."
      ],
      correctIndex: 1,
      explanation: "O cherry-picking ('colher apenas as cerejas') viola o princípio científico da evidência total: em qualquer tópico com dezenas de estudos, sempre haverá alguns falsos positivos isolados para citar seletivamente. A leitura crítica e as revisões sistemáticas combatem isso avaliando o corpo integral de evidências."
    },
    {
      id: "pes-problema-leitura-critica-e19",
      difficulty: "dificil",
      question: "Filósofos da ciência contemporâneos (como Massimo Pigliucci e Maarten Boudry) e psicólogos como Scott Lilienfeld (2015) apontam que a falseabilidade isolada de Popper não captura todas as nuances da demarcação científica. Como a Psicologia Científica identifica hoje uma pseudociência?",
      options: [
        "Exclusivamente verificando se a prática surgiu antes do século XX ou utiliza linguagem acessível ao público.",
        "Apenas verificando se a hipótese foi alguma vez refutada, pois qualquer teoria refutada vira pseudociência.",
        "Por um conjunto convergente de alertas: hipóteses ad hoc, falta de autocorreção, isolamento científico e ônus invertido.",
        "Exclusivamente verificando se o método utiliza escalas quantitativas, descartando toda pesquisa qualitativa."
      ],
      correctIndex: 2,
      explanation: "Diferente de um único critério binário rígido (teorias científicas legítimas podem ser refutadas e corrigidas; hipóteses pseudocientíficas podem fazer previsões testáveis que falham e são salvas por desculpas), a abordagem contemporânea de 'semelhança de família' (Lilienfeld et al., 2015; Pigliucci & Boudry) avalia um aglomerado de indicadores de pseudociência."
    },
    {
      id: "pes-problema-leitura-critica-e20",
      difficulty: "dificil",
      question: "Um artigo divulga um novo teste de triagem para um transtorno raro (prevalência de 1% na população geral) com 90% de sensibilidade e 90% de especificidade, concluindo que 'quem testar positivo tem 90% de chance de ter o transtorno'. Qual erro de leitura probabilística (falácia da taxa-base) ocorreu?",
      options: [
        "Confundiu especificidade com desvio-padrão amostral, subestimando a taxa real de verdadeiros positivos.",
        "Ignorou a baixa prevalência (taxa-base): em 1.000 pessoas, há ~9 positivos reais e ~99 falsos positivos (VPP ≈ 8%).",
        "Aplicou o Teorema de Bayes corretamente, mas errou ao converter a porcentagem final para formato decimal.",
        "Subestimou o poder diagnóstico, pois com 90% de sensibilidade e especificidade o valor preditivo é 99%."
      ],
      correctIndex: 1,
      explanation: "Pela regra de Bayes, o Valor Preditivo Positivo (VPP) depende criticamente da prevalência (taxa-base): em 1.000 pessoas com 1% de prevalência, 10 têm o transtorno (9 testam positivo) e 990 não têm (99 testam falso positivo). Logo, apenas 9 de 108 positivos (≈ 8,3%) realmente têm a condição — ignorar isso é a falácia da taxa-base."
    },
    {
      id: "pes-problema-leitura-critica-e21",
      difficulty: "dificil",
      question: "Ao ler estudos observacionais longitudinais sobre fatores de risco psicossociais (como trauma infantil e depressão adulta), epidemiologistas utilizam os critérios clássicos de Austin Bradford Hill (1965) para ponderar causalidade. Qual critério de Hill é o único considerado estritamente indispensável (sine qua non) e como o conjunto deve ser usado?",
      options: [
        "A temporalidade (causa precede o efeito) é indispensável; os demais são diretrizes ponderadas, não checklist rígido.",
        "A especificidade absoluta (uma causa para um único transtorno) é indispensável em toda a psicopatologia.",
        "A significância estatística p < 0,001 é o único critério necessário e suficiente formulado por Bradford Hill.",
        "Todos os nove critérios precisam ser satisfeitos integralmente simultaneamente para admitir qualquer risco."
      ],
      correctIndex: 0,
      explanation: "Bradford Hill (1965) propôs nove pontos de vista (força, consistência, especificidade, temporalidade, gradiente biológico/dose-resposta, plausibilidade, coerência, experimento e analogia) enfatizando que NÃO constituem checklist mecânico. Apenas a temporalidade (a exposição anteceder o desfecho) é logicamente obrigatória — e em Psicologia a multifatorialidade faz com que a 'especificidade' raramente ocorra."
    },
    {
      id: "pes-problema-leitura-critica-e22",
      difficulty: "dificil",
      question: "Em um debate sobre PBEP, um debatedor afirma: 'Ou o psicólogo aplica manuais robóticos ignorando a subjetividade do paciente, ou rejeita a ciência empírica e atua apenas pela sua intuição livre'. Quais duas falácias argumentativas distorcem esse debate?",
      options: [
        "Apelo à natureza e regressão à média, por confundirem melhora natural com validação estatística.",
        "Falácia ecológica e erro Tipo II, por misturarem variáveis populacionais com amostras subdimensionadas.",
        "Post hoc ergo propter hoc e efeito Barnum, por atribuírem causalidade a descrições genéricas vagas.",
        "Falsa dicotomia (falso dilema) e falácia do espantalho, ao caricaturar a PBEP e excluir a integração clínica."
      ],
      correctIndex: 3,
      explanation: "A declaração constrói uma caricatura simplista da PBEP ('manuais robóticos', falácia do espantalho) e reduz o campo a apenas dois extremos incompatíveis (falsa dicotomia), ocultando exatamente a síntese proposta pela APA (2006): integrar pesquisa rigorosa, expertise clínica, aliança terapêutica e singularidade do paciente."
    },
    {
      id: "pes-problema-leitura-critica-e23",
      difficulty: "dificil",
      question: "No famoso debate sobre o 'veredito do pássaro Dodô' em psicoterapia (hipótese de que terapias bona fide têm eficácia média semelhante graças a fatores comuns), qual erro de leitura crítica ocorre quando alguém usa esse debate para legitimar práticas pseudocientíficas?",
      options: [
        "Ignora que o veredito do pássaro Dodô comprovou a superioridade estatística de práticas esotéricas.",
        "Ignora que a hipótese restringe-se a psicoterapias legítimas (bona fide) e ignora diferenças em quadros como TOC e fobias.",
        "Ignora que fatores comuns como aliança terapêutica não possuem nenhuma evidência empírica na Psicologia.",
        "Ignora que todas as revisões sistemáticas proíbem comparar duas modalidades de psicoterapia ativa."
      ],
      correctIndex: 1,
      explanation: "Mesmo defensores dos fatores comuns (como Bruce Wampold) restringem a equivalência média a psicoterapias estruturadas, teoricamente coerentes e empiricamente estudadas (*bona fide*), nunca a práticas pseudocientíficas ou danosas (Lilienfeld, 2007). Além disso, metanálises mostram superioridade de intervenções específicas em quadros como exposição no TOC e em fobias específicas."
    },
    {
      id: "pes-problema-leitura-critica-e24",
      difficulty: "dificil",
      question: "No estudo clássico de Deena Weisberg et al. (2008) sobre o 'fascínio sedutor das explicações neurocientíficas' (seductive allure of neuroscience), que viés na leitura de textos psicológicos foi empiricamente demonstrado?",
      options: [
        "Leitores rejeitam sistematicamente qualquer explicação psicológica que mencione estruturas cerebrais reais.",
        "Imagens de ressonância magnética eliminam o viés de confirmação em revisores experientes de periódicos.",
        "Inserir termos neurocientíficos irrelevantes faz explicações psicológicas ruins parecerem mais convincentes.",
        "Explicações comportamentais simples são sempre julgadas mais científicas do que explicações com jargão neural."
      ],
      correctIndex: 2,
      explanation: "Weisberg et al. (2008) demonstraram que adicionar informações neurocientíficas logicamente irrelevantes (ex.: 'estudos de fMRI mostram que o lobo frontal se ativa...') mascara explicações psicológicas circulares ou falhas, fazendo leigos e estudantes julgarem-nas muito mais satisfatórias — fenômeno amplamente explorado pelo 'neuro-marketing' e por pseudociências."
    },
    {
      id: "pes-problema-leitura-critica-e25",
      difficulty: "dificil",
      question: "Além das revistas predatórias óbvias, leitores críticos contemporâneos enfrentam fraudes sofisticadas oriundas de 'fábricas de artigos' (paper mills) e 'periódicos sequestrados' (hijacked journals). Qual combinação de indícios alerta para um artigo possivelmente fabricado por paper mill?",
      options: [
        "'Frases torturadas' (sinônimos bizarros para fugir de antiplágio), revisão em poucos dias e dados estatisticamente impossíveis.",
        "Publicação em acesso aberto diamante mantido por universidade pública com disponibilização do código em R.",
        "Uso de pré-registro público no OSF acompanhado de tabela detalhada de desvios metodológicos transparentes.",
        "Inclusão de seção extensa de limitações metodológicas e resultados estatisticamente não significativos (p > 0,05)."
      ],
      correctIndex: 0,
      explanation: "Paper mills produzem manuscritos fraudulentos em massa usando paráfrases automáticas que geram 'frases torturadas' (ex.: 'consciência contrafeita' no lugar de 'inteligência artificial'), imagens recicladas, tempos irreais de revisão e médias/DPs matematicamente incompatíveis (detectáveis por testes como GRIM). Periódicos sequestrados clonam o site de revistas legítimas."
    },
    {
      id: "pes-problema-leitura-critica-e26",
      difficulty: "dificil",
      question: "Pacientes que pagam quantias altíssimas e enfrentam sacrifícios intensos em terapias pseudocientíficas frequentemente defendem com fervor que o método 'mudou suas vidas', mesmo sem evidência objetiva de melhora. Qual mecanismo psicossocial clássico (Festinger; Lilienfeld et al., 2015) explica essa percepção distorcida?",
      options: [
        "Efeito de maturação desenvolvimental espontânea observado exclusivamente em amostras infantis.",
        "Efeito de contrapesamento intrassujeito decorrente da alternância rápida entre duas técnicas.",
        "Viés de invariância métrica causado por tradução literal de escalas de satisfação do consumidor.",
        "Justificação do esforço (dissonância cognitiva): alto investimento motiva a acreditar que valeu a pena."
      ],
      correctIndex: 3,
      explanation: "Baseado na teoria da dissonância cognitiva de Leon Festinger (e aplicado à clínica por Lilienfeld et al., 2015), o efeito de justificação do esforço mostra que investir muito dinheiro, tempo ou desgaste emocional cria forte desconforto em admitir que a prática foi ineficaz, levando o cliente a superestimar subjetivamente benefícios inexistentes."
    }
  ]);

  // =========================================================================
  // 8. PROJETOS DE PESQUISA, TCC & NORMAS APA (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pes-problema-projetos", [
    {
      id: "pes-problema-projetos-e01",
      difficulty: "facil",
      question: "Na seção de hipóteses de um projeto quantitativo em Psicologia, qual é a distinção conceitual entre hipótese nula (H0) e hipótese alternativa (H1)?",
      options: [
        "H0 descreve as crenças subjetivas do orientador; H1 lista os instrumentos psicométricos escolhidos.",
        "H0 postula ausência de efeito ou diferença populacional; H1 prevê a relação ou diferença pesquisada.",
        "H0 é formulada apenas em revisões bibliográficas; H1 restringe-se a estudos de caso qualitativos.",
        "H0 resume os resultados obtidos após a coleta; H1 substitui integralmente o problema de pesquisa."
      ],
      correctIndex: 1,
      explanation: "Nos projetos quantitativos confirmatórios (Creswell & Creswell, 2021; Field, 2020), a hipótese nula (H0) estabelece que não há diferença ou associação real na população, servindo de referência para o teste estatístico, enquanto a hipótese alternativa (H1) formula a diferença ou relação esperada teoricamente."
    },
    {
      id: "pes-problema-projetos-e02",
      difficulty: "facil",
      question: "Ao iniciar o planejamento de um TCC em Psicologia, qual diferença fundamental separa a escolha do 'tema' da formulação do 'problema de pesquisa'?",
      options: [
        "O tema indica um assunto geral amplo; o problema delimita uma pergunta específica e investigável.",
        "O tema deve ser redigido sempre como pergunta fechada; o problema apresenta apenas a bibliografia.",
        "O tema define os testes estatísticos do estudo; o problema corresponde somente ao título da capa.",
        "O tema restringe-se a pesquisas experimentais; o problema aplica-se exclusivamente a relatos clínicos."
      ],
      correctIndex: 0,
      explanation: "Conforme Gil (2022) e Marconi e Lakatos (2021), o tema é o recorte temático amplo (ex.: saúde mental universitária), enquanto o problema de pesquisa traduz esse recorte em uma questão precisa, articulando fenômeno, população e contexto de modo empiricamente investigável."
    },
    {
      id: "pes-problema-projetos-e03",
      difficulty: "facil",
      question: "Segundo a 7ª edição do Manual da APA (2020) adaptada ao português, qual regra diferencia a conjunção usada entre dois autores na citação narrativa e na citação parentética?",
      options: [
        "Emprega-se '&' obrigatoriamente na citação narrativa e 'e' exclusivamente dentro dos parênteses.",
        "Emprega-se 'et al.' sempre que houver dois autores, tanto na citação narrativa quanto parentética.",
        "Omite-se o segundo autor em ambas as formas, mantendo apenas o sobrenome do primeiro autor.",
        "Emprega-se 'e' na citação narrativa no texto e '&' dentro dos parênteses — ex.: (Silva & Costa, 2023)."
      ],
      correctIndex: 3,
      explanation: "Na APA 7ª ed. (2020), citações narrativas com dois autores integram os nomes à frase com a conjunção do idioma ('Silva e Costa (2023) apontam...'), ao passo que citações parentéticas (e a lista de Referências) utilizam o símbolo '&' — '(Silva & Costa, 2023)'."
    },
    {
      id: "pes-problema-projetos-e04",
      difficulty: "facil",
      question: "Qual é a função metodológica e gerencial do cronograma em um projeto de pesquisa de graduação ou pós-graduação?",
      options: [
        "Substituir o orçamento financeiro ao estimar o valor monetário de cada instrumento aplicado.",
        "Definir antecipadamente os valores-p que o estudante espera alcançar em cada mês da pesquisa.",
        "Distribuir realisticamente as etapas no tempo, respeitando pré-requisitos como aprovação no CEP.",
        "Registrar a frequência obrigatória do aluno nas disciplinas teóricas cursadas durante o semestre."
      ],
      correctIndex: 2,
      explanation: "O cronograma (Gil, 2022) demonstra a viabilidade temporal do estudo, sequenciando logicamente revisão de literatura, submissão e aguardo do parecer do CEP, coleta de dados (sempre posterior à aprovação ética), análise, redação e defesa."
    },
    {
      id: "pes-problema-projetos-e05",
      difficulty: "facil",
      question: "Na elaboração do orçamento de um projeto de pesquisa para TCC e para a Plataforma Brasil, qual cuidado é obrigatório?",
      options: [
        "Discriminar custos previstos e fonte pagadora, garantindo que o participante não arque com despesas.",
        "Declarar orçamento igual a zero mesmo quando houver gastos com impressão, deslocamento ou softwares.",
        "Incluir uma taxa de inscrição paga pelos voluntários para cobrir os materiais das escalas aplicadas.",
        "Omitir os gastos de custeio quando o financiamento for proveniente de recursos próprios do pesquisador."
      ],
      correctIndex: 0,
      explanation: "As diretrizes da Plataforma Brasil e da Resolução CNS nº 466/2012 exigem detalhamento realista de todos os custos (mesmo se custeados pelo pesquisador) e asseguram que a participação seja gratuita, prevendo ressarcimento de despesas eventuais geradas pela pesquisa."
    },
    {
      id: "pes-problema-projetos-e06",
      difficulty: "facil",
      question: "Na organização dos elementos pós-textuais de um projeto de pesquisa ou TCC, qual critério distingue corretamente 'Apêndice' de 'Anexo'?",
      options: [
        "Apêndice reúne tabelas estatísticas de resultados; Anexo contém apenas as referências bibliográficas.",
        "Apêndice é obrigatório em todos os TCCs; Anexo é proibido pelas normas acadêmicas em Psicologia.",
        "Apêndice inclui somente artigos publicados no exterior; Anexo guarda textos escritos em português.",
        "Apêndice contém materiais criados pelo próprio autor; Anexo reúne documentos elaborados por terceiros."
      ],
      correctIndex: 3,
      explanation: "Na normalização acadêmica brasileira (ABNT NBR 14724) frequentemente articulada à redação de TCCs em Psicologia, o Apêndice apresenta materiais de autoria do próprio pesquisador (como TCLE ou roteiro de entrevista criado para o estudo), enquanto o Anexo traz documentos de terceiros (como escalas validadas de outros autores)."
    },
    {
      id: "pes-problema-projetos-e07",
      difficulty: "facil",
      question: "No modelo IMRaD adotado pelo Manual da APA (2020), como deve ser estruturada logicamente a seção de 'Introdução' de um artigo empírico?",
      options: [
        "Apresentando primeiro as limitações da amostra e encerrando com a biografia dos autores citados.",
        "Em formato de funil: do contexto amplo à lacuna da literatura, culminando nos objetivos e hipóteses.",
        "Relatando em detalhes o cálculo amostral, os testes inferenciais e as médias encontradas na coleta.",
        "Reunindo cópias literais de resumos de artigos anteriores sem integrá-los em um argumento autoral."
      ],
      correctIndex: 1,
      explanation: "A Introdução no padrão IMRaD (APA, 2020; Bem, 1995) segue a lógica do funil: parte da relevância geral do fenômeno, sintetiza criticamente a literatura prévia, evidencia a lacuna específica que justifica o estudo e finaliza declarando claramente o objetivo e as hipóteses."
    },
    {
      id: "pes-problema-projetos-e08",
      difficulty: "facil",
      question: "Por que a 7ª edição das normas da APA (2020) determina que o DOI (Digital Object Identifier) seja sempre incluído nas referências quando disponível?",
      options: [
        "Porque o DOI substitui integralmente o nome dos autores e o ano de publicação do artigo científico.",
        "Porque o DOI certifica automaticamente que o estudo utilizou delineamento experimental randomizado.",
        "Porque o DOI fornece um identificador persistente que mantém acesso estável mesmo se a URL mudar.",
        "Porque o DOI é exigido apenas para livros impressos antigos que não possuem versão eletrônica."
      ],
      correctIndex: 2,
      explanation: "O DOI é uma sequência alfanumérica padronizada internacionalmente que aponta de forma permanente para um documento digital. Diferente de URLs comuns que podem quebrar ('link rot'), o formato https://doi.org/... garante localização duradoura do artigo."
    },
    {
      id: "pes-problema-projetos-e09",
      difficulty: "facil",
      question: "Na redação acadêmica segundo a APA 7ª edição (2020), o que diferencia a citação indireta (paráfrase) da citação direta literal?",
      options: [
        "A paráfrase dispensa mencionar autor e ano no texto, bastando listar o livro ao final do trabalho.",
        "A paráfrase reelabora a ideia com palavras próprias e cita autor e ano; a direta exige página e aspas/recuo.",
        "A paráfrase deve ser usada apenas para obras com mais de cinquenta anos; a direta, para artigos novos.",
        "A paráfrase só pode ser feita a partir de dicionários; a direta é obrigatória para artigos empíricos."
      ],
      correctIndex: 1,
      explanation: "O Manual da APA (2020) incentiva o uso predominante de paráfrases (citações indiretas) para sintetizar evidências com voz autoral clara, mantendo sempre autor e ano (com página opcional para facilitar localização); citações diretas reservam-se a definições exatas ou falas literais e exigem indicação obrigatória da página."
    },
    {
      id: "pes-problema-projetos-e10",
      difficulty: "medio",
      question: "Em um projeto quantitativo, quando o pesquisador deve optar por formular uma hipótese alternativa direcional (unilateral) em vez de não direcional (bilateral)?",
      options: [
        "Sempre que o tamanho amostral for pequeno e o pesquisador quiser facilitar artificialmente o p < 0,05.",
        "Exclusivamente após inspecionar os dados coletados para escolher a direção que apresentou maior média.",
        "Quando teoria robusta e estudos prévios consistentes justificam prever o sentido exato do efeito a priori.",
        "Apenas em estudos descritivos sem grupo controle que não empregam nenhum teste estatístico inferencial."
      ],
      correctIndex: 2,
      explanation: "Hipóteses direcionais (ex.: 'o grupo X terá escores menores que o grupo Y') exigem forte fundamentação teórica e empírica definida ANTES da coleta (Cozby & Bates, 2018). Na dúvida ou diante de achados conflitantes, a hipótese não direcional (bilateral) é mais conservadora e evita cegueira para efeitos opostos."
    },
    {
      id: "pes-problema-projetos-e11",
      difficulty: "medio",
      question: "De acordo com a 7ª edição do Manual da APA (2020), qual estrutura apresenta corretamente a referência de um capítulo em livro organizado?",
      options: [
        "Autor do capítulo (Ano). Título do capítulo. Em Iniciais Sobrenome (Org.), *Título do livro* (pp. xx–xx). Editora.",
        "Organizador do livro (Ano). *Título do capítulo*. Em Autor do capítulo, Título do livro (p. xx). Cidade: Editora.",
        "Autor do capítulo (Ano). *Título do capítulo*. In: ORGANIZADOR. Título do livro. Editora, Cidade, pp. xx–xx.",
        "Autor do capítulo (Ano). Título do livro (pp. xx–xx). Em Título do capítulo. Cidade: Editora, sem organizadores."
      ],
      correctIndex: 0,
      explanation: "Na APA 7ª ed. (2020), a referência de capítulo traz o autor e título do capítulo em fonte normal (sentence case), seguidos de 'Em' (ou 'In'), iniciais antes do sobrenome do organizador com '(Org.)' ou '(Orgs.)', título do livro em itálico, intervalo de páginas entre parênteses '(pp. xx–xx)' e a editora sem local."
    },
    {
      id: "pes-problema-projetos-e12",
      difficulty: "medio",
      question: "Ao citar três estudos diferentes dentro de um mesmo parêntese no corpo do texto segundo a APA 7ª edição (2020), qual critério de ordenação deve ser seguido?",
      options: [
        "Ordem estritamente cronológica do estudo mais antigo para o mais recente, separados por vírgulas.",
        "Ordem decrescente pelo fator de impacto do periódico onde cada artigo citado foi publicado.",
        "Ordem livre conforme a preferência estilística do autor, separados por barras transversais.",
        "Ordem alfabética pelo sobrenome do primeiro autor, separados por ponto e vírgula, igual às Referências."
      ],
      correctIndex: 3,
      explanation: "A APA 7ª ed. (2020) determina que múltiplas obras citadas juntas entre parênteses apareçam em ordem alfabética (ex.: '(Almeida, 2024; Costa & Lima, 2019; Souza et al., 2021)'), separadas por ponto e vírgula, espelhando exatamente a sequência da lista de Referências."
    },
    {
      id: "pes-problema-projetos-e13",
      difficulty: "medio",
      question: "Qual regra da 7ª edição da APA (2020) regula a listagem de artigos com grande número de autores na lista final de Referências?",
      options: [
        "Listam-se apenas os três primeiros autores seguidos da expressão 'et al.' em qualquer referência.",
        "Listam-se até 20 autores; com 21 ou mais, citam-se os 19 primeiros, reticências (...) e o último autor.",
        "Listam-se no máximo 6 autores; a partir de 7 autores, inserem-se reticências após o quinto nome.",
        "Listam-se obrigatoriamente todos os autores sem qualquer limite, mesmo quando superam cem nomes."
      ],
      correctIndex: 1,
      explanation: "Uma mudança importante da 6ª para a 7ª edição da APA (2020) ampliou o limite de autores na lista de Referências de 7 para 20 nomes completos; em obras com 21 ou mais autores, registram-se os 19 primeiros, seguidos de reticências (sem o símbolo '&') e do nome do último autor."
    },
    {
      id: "pes-problema-projetos-e14",
      difficulty: "medio",
      question: "Como devem ser tratadas 'comunicações pessoais' (como e-mails privados, entrevistas não publicadas ou notas de aula não gravadas) segundo a APA 7ª edição (2020)?",
      options: [
        "São listadas apenas nas Referências com o endereço eletrônico completo do remetente, sem citação no texto.",
        "São citadas no texto e obrigatoriamente incluídas na lista de Referências com o título da mensagem.",
        "São citadas somente no corpo do texto com iniciais, sobrenome, 'comunicação pessoal' e data exata.",
        "São formatadas como citações diretas em bloco recuado seguidas do número do CPF do entrevistado."
      ],
      correctIndex: 2,
      explanation: "Como comunicações pessoais não fornecem dados recuperáveis pelo leitor, o Manual da APA (2020) estabelece que elas devem ser citadas apenas no texto — ex.: '(M. R. Oliveira, comunicação pessoal, 14 de março de 2024)' — e NÃO entram na lista de Referências."
    },
    {
      id: "pes-problema-projetos-e15",
      difficulty: "medio",
      question: "Ao redigir os critérios de inclusão e exclusão da amostra em um projeto para a Plataforma Brasil, qual erro lógico deve ser evitado?",
      options: [
        "Tratar critérios de exclusão como mera negação dos critérios de inclusão, em vez de filtros adicionais.",
        "Definir faixa etária e escolaridade nos critérios de inclusão para delimitar a população-alvo do estudo.",
        "Indicar condições clínicas que comprometam a segurança do participante como critério de exclusão.",
        "Alinhar os critérios de elegibilidade amostral ao problema de pesquisa e aos instrumentos escolhidos."
      ],
      correctIndex: 0,
      explanation: "Metodologicamente (Hulley et al., 2015; CEP/CONEP), os critérios de inclusão definem quem pertence à população-alvo (ex.: universitários entre 18 e 30 anos), enquanto os de exclusão especificam fatores adicionais entre os elegíveis que impediriam participação segura ou válida (ex.: uso atual de sedativos em tarefa de atenção), não devendo repetir o oposto óbvio da inclusão."
    },
    {
      id: "pes-problema-projetos-e16",
      difficulty: "medio",
      question: "No padrão da APA 7ª edição (2020), qual princípio rege a correspondência entre as citações no corpo do texto e a lista de 'Referências' ao final do TCC?",
      options: [
        "A lista de Referências deve conter todos os livros lidos na graduação, mesmo os não citados no texto.",
        "Obras citadas apenas na seção de Discussão ficam dispensadas de constar na lista final de Referências.",
        "Obras clássicas recentes podem aparecer nas Referências sem citação no texto para ampliar o repertório.",
        "Deve haver correspondência exata: toda obra citada entra nas Referências e toda referência é citada."
      ],
      correctIndex: 3,
      explanation: "Diferentemente de uma 'Bibliografia' (leituras de fundo), a lista de 'Referências' na APA 7ª ed. (2020) exige correspondência biunívoca (1:1): cada citação no texto deve possuir entrada correspondente nas Referências (salvo exceções pontuais como comunicações pessoais) e nenhuma obra não citada deve constar na lista."
    },
    {
      id: "pes-problema-projetos-e17",
      difficulty: "medio",
      question: "Qual convenção de tempos verbais orienta a passagem de um 'projeto de pesquisa' para o 'relatório final ou artigo' segundo a APA 7ª edição (2020)?",
      options: [
        "Tanto o projeto quanto o relatório final devem ser redigidos integralmente no futuro do pretérito.",
        "O projeto usa futuro para procedimentos; o relatório usa passado no Método/Resultados e presente nas implicações.",
        "O relatório final exige tempo futuro na seção de Resultados para manter caráter de hipótese aberta.",
        "A seção de Método no artigo finalizado deve ser escrita no presente do indicativo e na voz imperativa."
      ],
      correctIndex: 1,
      explanation: "Enquanto o projeto descreve ações planejadas no futuro ('serão aplicados os questionários'), o artigo ou TCC concluído segue a APA 7ª ed. (2020): pretérito perfeito para revisão de estudos específicos, Método e Resultados ('os participantes responderam', 'observou-se diferença'), e presente do indicativo para discutir implicações atuais e conclusões."
    },
    {
      id: "pes-problema-projetos-e18",
      difficulty: "medio",
      question: "Conforme o Manual da APA 7ª edição (2020), como devem ser formatadas visualmente tabelas e figuras em artigos e TCCs em Psicologia?",
      options: [
        "Tabelas usam grade completa com linhas verticais escuras e título colocado abaixo da última linha.",
        "Tabelas e figuras compartilham uma única sequência numérica contínua chamada 'Ilustração 1, 2, 3'.",
        "Ambas trazem número em negrito e título em itálico acima, notas abaixo, e tabelas sem linhas verticais.",
        "Figuras dispensam legenda e título descritivo sempre que os eixos do gráfico contiverem números."
      ],
      correctIndex: 2,
      explanation: "A APA 7ª ed. (2020) unificou a apresentação de tabelas e figuras: ambas recebem numeração independente em negrito ('Tabela 1', 'Figura 1') seguida de título descritivo em itálico ACIMA do elemento e notas explicativas abaixo. Tabelas utilizam apenas linhas horizontais essenciais, evitando bordas verticais."
    },
    {
      id: "pes-problema-projetos-e19",
      difficulty: "dificil",
      question: "Após obter parecer consubstanciado de aprovação na Plataforma Brasil, uma pesquisadora decide adicionar um novo instrumento psicométrico e incluir uma segunda escola na coleta. Qual procedimento ético é obrigatório?",
      options: [
        "Submeter uma Emenda na Plataforma Brasil com a nova anuência e aguardar aprovação antes da mudança.",
        "Enviar apenas uma Notificação ao CEP após encerrar toda a coleta nas duas escolas para registro formal.",
        "Executar a ampliação imediatamente, desde que a orientadora aprove por escrito no diário de campo.",
        "Cancelar o projeto aprovado e excluir os dados já coletados da primeira escola sem comunicar o CEP."
      ],
      correctIndex: 0,
      explanation: "Pela Norma Operacional CNS nº 001/2013, qualquer alteração substancial no protocolo aprovado (novo instrumento, mudança amostral ou nova instituição coparticipante) exige submissão de Emenda via Plataforma Brasil, só podendo ser executada após parecer favorável; Notificação serve para relatórios e comunicados sem modificação do protocolo."
    },
    {
      id: "pes-problema-projetos-e20",
      difficulty: "dificil",
      question: "Segundo o Manual da APA (2020) e as diretrizes internacionais de integridade científica (ICMJE; taxonomia CRediT), o que distingue autoria legítima de 'autoria honorária' (gift authorship) e 'autoria fantasma' (ghost authorship)?",
      options: [
        "Autoria legítima pertence ao chefe do departamento; alunos que coletam e redigem entram só nos agradecimentos.",
        "Autoria honorária ocorre quando se citam autores clássicos falecidos; autoria fantasma refere-se a pseudônimos.",
        "Qualquer pessoa que revise a ortografia ou empreste uma sala de coleta adquire direito automático à coautoria.",
        "Autoria exige contribuição intelectual substancial; incluir quem não contribuiu é honorária e omitir redator é fantasma."
      ],
      correctIndex: 3,
      explanation: "A APA (2020) e o ICMJE exigem contribuição científica substancial (concepção, desenho, análise ou redação crítica) somada à aprovação da versão final para figurar como autor. Conceder crédito por hierarquia/cortesia sem contribuição configura autoria honorária; ocultar quem redigiu ou analisou substancialmente (comum em conflitos comerciais) configura autoria fantasma."
    },
    {
      id: "pes-problema-projetos-e21",
      difficulty: "dificil",
      question: "Na APA 7ª edição (2020), como se resolvem no texto duas situações de colisão: (1) dois artigos do mesmo autor no mesmo ano e (2) dois primeiros autores distintos que compartilham o mesmo sobrenome?",
      options: [
        "Usa-se o primeiro nome completo em ambos os casos e omite-se o ano de publicação dentro dos parênteses.",
        "No primeiro caso usam-se letras (2023a, 2023b) pela ordem alfabética do título; no segundo, incluem-se iniciais.",
        "No primeiro caso ordenam-se as letras pelo mês de leitura; no segundo, só se diferencia se o ano for igual.",
        "A APA exige excluir uma das fontes em caso de sobrenome idêntico para impedir ambiguidade nas Referências."
      ],
      correctIndex: 1,
      explanation: "Segundo a APA 7ª ed. (2020), obras de autoria idêntica no mesmo ano recebem sufixos 'a', 'b' conforme a ordem alfabética dos títulos na lista de Referências (ignorando artigos iniciais). Já quando dois primeiros autores diferentes têm o mesmo sobrenome, incluem-se suas iniciais em todas as citações no texto — ex.: '(A. Souza, 2021)' e '(R. Souza, 2024)' — mesmo em anos distintos."
    },
    {
      id: "pes-problema-projetos-e22",
      difficulty: "dificil",
      question: "Um projeto de TCC define como objetivo geral 'comprovar o efeito causal da terapia cognitiva na redução do estresse docente', mas seu Método prevê apenas um questionário transversal único com 40 professores sem grupo controle. Qual falha estrutural compromete esse projeto?",
      options: [
        "Ausência de referências clássicas da psicanálise para equilibrar o referencial teórico na introdução.",
        "Escolha de um número par de participantes, o que inviabiliza o cálculo da média aritmética simples.",
        "Incoerência metodológica entre objetivo causal e delineamento observacional transversal incapaz de testá-lo.",
        "Utilização de verbo no infinitivo no objetivo geral, procedimento contraindicado pelos manuais de TCC."
      ],
      correctIndex: 2,
      explanation: "O alinhamento interno ('fio condutor'; Creswell & Creswell, 2021; Gil, 2022) exige que o delineamento seja capaz de responder ao objetivo proposto. Inferir 'efeito causal' demanda delineamento experimental ou quase-experimental longitudinal com comparação controlada; um corte transversal único só sustenta objetivos descritivos ou correlacionais."
    },
    {
      id: "pes-problema-projetos-e23",
      difficulty: "dificil",
      question: "Por que as diretrizes JARS da APA (JARS-Quant, JARS-Qual e JARS-Mixed; Appelbaum et al., 2018; Levitt et al., 2018) representam um avanço para a redação de projetos e artigos além da formatação básica?",
      options: [
        "Porque definem padrões transparentes específicos por tradição metodológica, contemplando rigor e reflexividade.",
        "Porque padronizam todos os artigos qualitativos sob o mesmo formato estatístico de ensaios randomizados.",
        "Porque substituem o sistema de revisão por pares por um checklist automatizado de normas tipográficas.",
        "Porque limitam a extensão dos artigos em Psicologia a cinco páginas, eliminando a seção de Discussão."
      ],
      correctIndex: 0,
      explanation: "As diretrizes JARS da APA (incorporadas à 7ª edição) criaram padrões de relato distintos para pesquisas quantitativas (JARS-Quant), qualitativas (JARS-Qual, incluindo posicionamento/reflexividade e integridade metodológica) e mistas (JARS-Mixed), garantindo transparência adequada à epistemologia de cada estudo."
    },
    {
      id: "pes-problema-projetos-e24",
      difficulty: "dificil",
      question: "Diante das diretrizes editoriais contemporâneas (APA, COPE e SciELO) sobre o uso de Inteligência Artificial generativa na redação de projetos e artigos científicos, qual conduta é eticamente exigida?",
      options: [
        "Incluir o modelo de linguagem como coautor oficial na folha de rosto sempre que auxiliar na revisão textual.",
        "Utilizar referências bibliográficas geradas pela IA diretamente no texto sem checar sua existência nas bases.",
        "Omitir totalmente o uso de ferramentas de IA na seção de Método para evitar preconceito da banca avaliadora.",
        "Declarar transparentemente o uso auxiliar, nunca atribuir autoria à IA e responsabilizar-se por tudo no texto."
      ],
      correctIndex: 3,
      explanation: "As políticas da APA, COPE e SciELO convergem em três pontos: ferramentas de IA não podem ser autoras (não possuem agência moral nem responsabilidade legal); qualquer uso auxiliar relevante deve ser divulgado com transparência; e os autores humanos respondem integralmente pela veracidade dos dados, citações (verificando alucinações) e originalidade."
    },
    {
      id: "pes-problema-projetos-e25",
      difficulty: "dificil",
      question: "Em um projeto retrospectivo que analisa prontuários psicológicos arquivados há dez anos cujos pacientes não são mais localizáveis, qual procedimento ético é adequado na Plataforma Brasil?",
      options: [
        "Dispensar a submissão à Plataforma Brasil porque prontuários antigos são automaticamente de domínio público.",
        "Solicitar justificadamente dispensa do TCLE ao CEP e anexar Termo de Compromisso de Utilização de Dados (TCUD).",
        "Obter assinatura de dispensa do TCLE apenas com o orientador do TCC e iniciar a análise no mesmo dia.",
        "Publicar os nomes completos dos pacientes nos anexos do TCC para comprovar a autenticidade documental."
      ],
      correctIndex: 1,
      explanation: "Conforme as Resoluções CNS 466/2012 e 510/2016, a dispensa do TCLE em estudos retrospectivos com prontuários nunca é decisão unilateral do pesquisador: exige submissão ao CEP com justificativa fundamentada da inviabilidade de contato, anuência da instituição guardiã e assinatura de TCUD assegurando sigilo absoluto."
    },
    {
      id: "pes-problema-projetos-e26",
      difficulty: "dificil",
      question: "Ao reportar resultados estatísticos no corpo do texto segundo o Manual da APA 7ª edição (2020), qual exemplo respeita corretamente itálico de símbolos, precisão do valor-p e relato completo?",
      options: [
        "Símbolos latinos em itálico (M, DP, t, p, d), letras gregas sem itálico e p exato (até p < 0,001) com efeito e IC.",
        "Símbolos estatísticos sempre em negrito e maiúsculas, relatando apenas 'p < 0,05' sem graus de liberdade.",
        "Letras gregas obrigatoriamente em itálico e sublinhado, omitindo desvios-padrão e tamanhos de efeito do texto.",
        "Substituição de todos os valores numéricos exatos por expressões vagas como 'muito significativo' no relato."
      ],
      correctIndex: 0,
      explanation: "O Manual da APA 7ª ed. (2020) determina que símbolos estatísticos latinos (ex.: M, SD/DP, t, F, r, p, d) sejam grafados em itálico, enquanto letras gregas (α, η², χ²) permanecem em fonte regular; além disso, exige valores exatos de p (com 2 ou 3 casas, usando '< 0,001' apenas abaixo desse patamar) acompanhados de graus de liberdade, tamanho de efeito e intervalos de confiança."
    }
  ]);
})();
