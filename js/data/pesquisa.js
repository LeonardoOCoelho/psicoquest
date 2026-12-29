(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};

  window.PsicoQuest.questionsByLevel["pes-teoria-metodos"] = [
    {
      id: "pes-teoria-metodos-01",
      difficulty: "facil",
      question: "Para Karl Popper em 'A Lógica da Pesquisa Científica', qual critério demarca uma hipótese científica de proposições dogmáticas?",
      options: [
        "A verificação indutiva reiterada de casos favoráveis que comprove definitivamente a universalidade da teoria.",
        "A falseabilidade, ou seja, formular previsões empíricas testáveis que possam ser refutadas por evidências.",
        "A obtenção de consenso paradigmático amplo entre grupos de pesquisa antes da testagem empírica inicial.",
        "A coerência lógica interna das premissas teóricas avaliada por dedução sem necessidade de contraexemplos."
      ],
      correctIndex: 1,
      explanation: "Popper (1934) propôs a falseabilidade: uma hipótese é científica se especifica observações capazes de refutá-la. A verificação indutiva acumula exemplos, mas nunca prova definitivamente uma lei universal."
    },
    {
      id: "pes-teoria-metodos-02",
      difficulty: "facil",
      question: "Em um experimento que testa se um protocolo de mindfulness reduz escores de ansiedade em universitários, como se classificam o protocolo e a ansiedade?",
      options: [
        "Variável independente (fator manipulado) e variável dependente (desfecho mensurado).",
        "Variável dependente (intervenção controlada) e variável independente (resposta observada).",
        "Variável mediadora (mecanismo causal) e variável moderadora (condição de contorno clínico).",
        "Variável confundidora (fator externo) e variável de controle (parâmetro mantido constante)."
      ],
      correctIndex: 0,
      explanation: "Na pesquisa experimental (Cozby & Bates, 2018), a variável independente (VI) é manipulada pelo pesquisador e a dependente (VD) registra seu efeito. Variáveis mediadoras explicam o mecanismo entre VI e VD."
    },
    {
      id: "pes-teoria-metodos-03",
      difficulty: "facil",
      question: "Na pesquisa quantitativa em Psicologia, o que significa formular uma definição operacional de um construto como estresse ou resiliência?",
      options: [
        "Apresentar a genealogia conceitual do construto segundo manuais clássicos de psicopatologia.",
        "Estabelecer a hipótese estatística nula que relaciona o construto ao nível de significância alfa.",
        "Especificar procedimentos concretos e mensuráveis usados para manipular ou avaliar o construto.",
        "Delimitar os critérios diagnósticos clínicos do construto sem traduzir indicadores em medidas."
      ],
      correctIndex: 2,
      explanation: "A definição operacional traduz construtos latentes em indicadores observáveis e replicáveis (Shadish, Cook & Campbell, 2002). Diferente da definição conceitual teórica, ela especifica como medir ou manipular."
    },
    {
      id: "pes-teoria-metodos-04",
      difficulty: "facil",
      question: "Qual combinação de procedimentos define o delineamento experimental verdadeiro e sustenta inferências causais robustas?",
      options: [
        "Amostragem probabilística nacional, aplicação de escalas validadas e regressão linear múltipla.",
        "Acompanhamento longitudinal de coorte natural, controle estatístico de covariáveis e entrevistas.",
        "Comparação entre duas turmas escolares intactas submetidas a pré-teste, intervenção e pós-teste.",
        "Manipulação da variável independente, grupo controle e alocação aleatória dos participantes."
      ],
      correctIndex: 3,
      explanation: "Campbell e Stanley (1963) definem o experimento verdadeiro pela manipulação da VI, grupo controle e randomização. Comparar turmas intactas caracteriza um quase-experimento, mais vulnerável ao viés de seleção."
    },
    {
      id: "pes-teoria-metodos-05",
      difficulty: "facil",
      question: "Qual diferença metodológica distingue um delineamento transversal de um delineamento longitudinal?",
      options: [
        "O transversal avalia diferentes grupos num único corte; o longitudinal segue os mesmos sujeitos.",
        "O transversal controla confundidores por randomização; o longitudinal dispensa medidas repetidas.",
        "O transversal analisa trajetórias individuais de mudança; o longitudinal compara gerações distintas.",
        "O transversal mensura apenas variáveis qualitativas; o longitudinal restringe-se a ensaios clínicos."
      ],
      correctIndex: 0,
      explanation: "Estudos transversais fotografam participantes em um único momento, enquanto longitudinais reavaliam a mesma coorte ao longo do tempo (Cozby & Bates, 2018). Só o longitudinal capta trajetórias intraindividuais."
    },
    {
      id: "pes-teoria-metodos-06",
      difficulty: "facil",
      question: "Em um Ensaio Clínico Randomizado (ECR), qual é a função metodológica central do procedimento duplo-cego?",
      options: [
        "Garantir a equivalência inicial das características sociodemográficas entre os grupos sorteados.",
        "Evitar a desistência diferencial de participantes nas avaliações de seguimento em longo prazo.",
        "Impedir que participantes e aplicadores/avaliadores saibam quem recebe a intervenção ou o controle.",
        "Assegurar que a amostra recrutada represente estatisticamente toda a população clínica nacional."
      ],
      correctIndex: 2,
      explanation: "O duplo-cegamento neutraliza expectativas dos participantes (placebo/nocebo) e vieses dos pesquisadores ou avaliadores (efeito Rosenthal). A equivalência inicial dos grupos é função da randomização, não do cegamento."
    },
    {
      id: "pes-teoria-metodos-07",
      difficulty: "facil",
      question: "Qual distinção diferencia corretamente uma variável mediadora de uma variável moderadora em modelos explicativos?",
      options: [
        "A mediadora altera a direção do efeito entre grupos, e a moderadora explica o mecanismo causal.",
        "A mediadora explica o mecanismo pelo qual VI afeta VD; a moderadora altera a força ou direção.",
        "A mediadora é sempre manipulada experimentalmente, e a moderadora é sempre um erro de medida.",
        "A mediadora distorce espuriamente a relação causal, e a moderadora substitui o grupo controle."
      ],
      correctIndex: 1,
      explanation: "A variável mediadora representa o processo intermediário pelo qual a VI produz mudança na VD (ex.: reestruturação cognitiva), enquanto a moderadora indica para quem ou sob qual condição o efeito varia."
    },
    {
      id: "pes-teoria-metodos-08",
      difficulty: "facil",
      question: "No planejamento experimental, qual é a diferença entre amostragem aleatória e alocação aleatória (randomização)?",
      options: [
        "A amostragem sorteia condições do tratamento; a alocação escolhe quais escalas serão aplicadas.",
        "Ambas garantem validade interna idêntica, dispensando grupo controle em estudos observacionais.",
        "A alocação aleatória promove generalização populacional; a amostragem aleatória elimina confundidores.",
        "A amostragem aleatória seleciona sujeitos da população; a alocação distribui sujeitos nos grupos."
      ],
      correctIndex: 3,
      explanation: "A amostragem aleatória fortalece a validade externa ao buscar representatividade populacional, enquanto a alocação aleatória (randomização) fortalece a validade interna ao equilibrar grupos na linha de base."
    },
    {
      id: "pes-teoria-metodos-09",
      difficulty: "medio",
      question: "Um pesquisador testa um novo método de estudo na turma da manhã e o método tradicional na turma da noite. Qual papel o horário assume nesse desenho?",
      options: [
        "Variável confundidora, pois varia sistematicamente com a VI e gera explicação rival para o efeito.",
        "Variável mediadora, pois demonstra o mecanismo cognitivo pelo qual o novo método melhora notas.",
        "Variável dependente secundária, pois quantifica a variação circadiana induzida pelo experimento.",
        "Variável moderadora controlada, pois assegura equivalência de fadiga entre as duas turmas testadas."
      ],
      correctIndex: 0,
      explanation: "Segundo Shadish, Cook e Campbell (2002), quando um fator estranho (horário/fadiga) varia em conjunto com a VI, atua como variável confundidora, impedindo isolar o efeito real do método e ameaçando a validade interna."
    },
    {
      id: "pes-teoria-metodos-10",
      difficulty: "medio",
      question: "Por que a randomização em um Ensaio Clínico Randomizado é superior ao pareamento manual de apenas duas variáveis (como idade e sexo)?",
      options: [
        "Porque garante que nenhum participante abandone o tratamento durante as fases de seguimento clínico.",
        "Porque aumenta a validade ecológica dos achados ao incluir amostras heterogêneas de serviços reais.",
        "Porque tende a equilibrar entre os grupos tanto confundidores conhecidos quanto variáveis não medidas.",
        "Porque elimina a necessidade de grupo controle ativo e reduz a variabilidade aleatória das medidas."
      ],
      correctIndex: 2,
      explanation: "O pareamento equilibra apenas fatores previamente conhecidos e medidos; já a alocação aleatória (Fisher; Campbell & Stanley, 1963) distribui de modo probabilístico também confundidores ocultos entre os braços."
    },
    {
      id: "pes-teoria-metodos-11",
      difficulty: "medio",
      question: "Uma psicóloga aplica um programa socioemocional na Escola A e usa a Escola B como comparação, sem sortear alunos entre as condições. Esse delineamento é:",
      options: [
        "Experimento verdadeiro em blocos aleatorizados, pois há pré-teste, pós-teste e escola controle.",
        "Quase-experimental com grupos não equivalentes, pois há intervenção sem alocação aleatória.",
        "Observacional longitudinal de coorte prospectiva, pois não ocorre manipulação ativa da variável.",
        "Delineamento correlacional transversal, pois compara medidas escolares sem controle temporal."
      ],
      correctIndex: 1,
      explanation: "Em Shadish, Cook e Campbell (2002), delineamentos com intervenção e grupo de comparação sem randomização são quase-experimentais. Como usam grupos intactos, exigem controle rigoroso contra viés de seleção."
    },
    {
      id: "pes-teoria-metodos-12",
      difficulty: "medio",
      question: "Por que delineamentos observacionais longitudinais e caso-controle permanecem essenciais na Psicologia apesar de menor força causal que ECRs?",
      options: [
        "Porque eliminam o problema da terceira variável quando a amostra ultrapassa quinhentos sujeitos.",
        "Porque substituem testes estatísticos inferenciais por análises descritivas de maior precisão clínica.",
        "Porque oferecem validade interna sempre superior à de ensaios randomizados conduzidos em hospitais.",
        "Porque muitas exposições psicológicas relevantes não podem ser manipuladas por limites éticos."
      ],
      correctIndex: 3,
      explanation: "Não é ético nem viável randomizar pessoas para sofrer trauma, luto ou vulnerabilidade socioeconômica. Estudos de coorte e caso-controle permitem investigar fatores de risco e trajetórias sob limites éticos."
    },
    {
      id: "pes-teoria-metodos-13",
      difficulty: "medio",
      question: "Um estudo transversal compara jovens de 20 anos e idosos de 75 em tarefas digitais e atribui a diferença ao declínio biológico da idade. Qual ameaça compromete essa inferência?",
      options: [
        "Efeito de coorte, pois experiências históricas geracionais se confundem com a idade cronológica.",
        "Atrito diferencial, pois idosos desistiram ao longo de décadas de acompanhamento da mesma amostra.",
        "Efeito de testagem, pois os participantes repetiram a mesma tarefa digital em múltiplas sessões.",
        "Regressão à média, pois escores extremos de fluência retornam ao centro em reavaliações futuras."
      ],
      correctIndex: 0,
      explanation: "Em estudos transversais, a idade confunde-se com o ano de nascimento e o acesso histórico à tecnologia (efeito de coorte). Diferente do atrito ou testagem, típicos de desenhos longitudinais, o efeito de coorte marca cortes únicos."
    },
    {
      id: "pes-teoria-metodos-14",
      difficulty: "medio",
      question: "Na taxonomia de Shadish, Cook e Campbell (2002), como se distinguem validade interna e validade de construto?",
      options: [
        "A interna avalia generalização populacional; a de construto verifica o tamanho amostral adequado.",
        "A interna avalia inferência causal livre de confundidores; a de construto, a fiel operacionalização.",
        "A interna mede a precisão estatística das estimativas; a de construto controla a perda amostral.",
        "A interna aplica-se apenas a estudos experimentais; a de construto restringe-se a escalas Likert."
      ],
      correctIndex: 1,
      explanation: "Shadish, Cook e Campbell (2002) distinguem quatro validades: a interna trata da causalidade entre VI e VD, enquanto a de construto verifica se procedimentos e medidas representam fielmente os conceitos teóricos."
    },
    {
      id: "pes-teoria-metodos-15",
      difficulty: "medio",
      question: "Em ensaios de intervenção psicológica, qual vantagem metodológica um grupo controle ativo oferece em relação a um controle de lista de espera?",
      options: [
        "Assegura representatividade probabilística da população clínica atendida em serviços públicos.",
        "Permite dispensar a alocação aleatória inicial por equalizar espontaneamente a gravidade basal.",
        "Controla fatores inespecíficos como atenção, expectativa e contato terapêutico, isolando o efeito.",
        "Elimina a necessidade de cegamento dos avaliadores e de análise estatística por intenção de tratar."
      ],
      correctIndex: 2,
      explanation: "O controle de lista de espera não isola expectativas e atenção — podendo até gerar efeito nocebo em quem aguarda. Controles ativos oferecem teste muito mais rigoroso dos mecanismos específicos da intervenção."
    },
    {
      id: "pes-teoria-metodos-16",
      difficulty: "medio",
      question: "Em um estudo longitudinal de 12 meses sobre psicoterapia, 40% dos casos mais graves abandonam apenas o grupo experimental antes do pós-teste. Que ameaça à validade interna ocorre?",
      options: [
        "Efeito de instrumentação, pela alteração involuntária dos critérios de correção do teste clínico.",
        "Efeito de história, pela ocorrência de evento social externo comum aos dois braços do estudo.",
        "Efeito de maturação, pela remissão natural dos sintomas associada apenas à passagem do tempo.",
        "Atrito diferencial, pois a perda seletiva quebra a equivalência inicial da randomização."
      ],
      correctIndex: 3,
      explanation: "O atrito diferencial (Campbell & Stanley, 1963) distorce comparações quando desistentes diferem sistematicamente entre grupos. Diferente de história ou maturação, ele corrói a equivalência basal da randomização."
    },
    {
      id: "pes-teoria-metodos-17",
      difficulty: "dificil",
      question: "No delineamento experimental de caso único A-B-A-B (reversão), qual é a lógica inferencial e por que às vezes prefere-se a linha de base múltipla?",
      options: [
        "Alterna linha de base e intervenção no mesmo sujeito; é inviável em efeitos irreversíveis ou arriscados.",
        "Sorteia quatro grupos independentes em sequência; exige grande tamanho amostral para inspeção visual.",
        "Mantém a intervenção contínua sem retirada prévia; falha em detectar mudanças rápidas no desempenho.",
        "Substitui medidas repetidas por pré e pós-teste único; depende de amostras homogêneas em laboratório."
      ],
      correctIndex: 0,
      explanation: "Kazdin (2019) destaca que no A-B-A-B o retorno à linha de base prova controle experimental, mas é inviável ou antiético retirar ganhos irreversíveis ou de risco (ex.: autolesão), optando-se pela linha de base múltipla."
    },
    {
      id: "pes-teoria-metodos-18",
      difficulty: "dificil",
      question: "Um serviço recruta apenas pacientes com escores extremos de angústia e os reavalia após 30 dias sem grupo controle, observando redução sintomática. Quais ameaças explicam esse resultado?",
      options: [
        "Efeito de coorte geracional, características de demanda e viés de publicação em periódicos clínicos.",
        "Regressão à média, maturação ou remissão espontânea e eventos históricos paralelos no período.",
        "Atrito diferencial entre braços randomizados, efeito teto da escala e erro de conclusão estatística.",
        "Viés de amostra WEIRD, baixa validade ecológica e perda de cegamento dos pesquisadores na análise."
      ],
      correctIndex: 1,
      explanation: "Sem grupo controle, participantes selecionados em picos extremos tendem estatisticamente a pontuar mais perto da média na reavaliação (regressão à média), somando-se à maturação e a eventos externos (Campbell & Stanley, 1963)."
    },
    {
      id: "pes-teoria-metodos-19",
      difficulty: "dificil",
      question: "Por que costuma haver uma tensão metodológica entre maximizar a validade interna e maximizar a validade externa/ecológica em estudos psicológicos?",
      options: [
        "Porque controles rígidos reduzem o poder estatístico ao diminuir artificialmente a variância dos erros.",
        "Porque validade externa exige amostras de conveniência pequenas e ausência de definições operacionais.",
        "Porque controles laboratoriais isolam causas, mas criam condições artificiais distantes do cotidiano.",
        "Porque estudos de efetividade clínica em serviços reais dispensam qualquer verificação de validade interna."
      ],
      correctIndex: 2,
      explanation: "Shadish, Cook e Campbell (2002) mostram que padronização extrema e exclusão de comorbidades elevam a validade interna (eficácia), mas reduzem a generalização para ambientes naturais (validade externa/efetividade)."
    },
    {
      id: "pes-teoria-metodos-20",
      difficulty: "dificil",
      question: "Em um ECR de psicoterapia, por que o duplo-cegamento clássico raramente é viável e qual estratégia preserva melhor a validade interna?",
      options: [
        "Psicoterapias não permitem grupo controle ativo; adota-se estudo transversal comparativo retrospectivo.",
        "Terapeutas não podem seguir manuais clínicos; substitui-se o sorteio por alocação conforme preferência.",
        "Escalas psicológicas são imunes a expectativas; mantém-se apenas avaliação aberta conduzida pelo terapeuta.",
        "Terapeutas e pacientes sabem a abordagem aplicada; empregam-se avaliadores cegos e controles ativos."
      ],
      correctIndex: 3,
      explanation: "Diferente de comprimidos idênticos, psicoterapeutas sabem qual técnica conduzem. Para proteger a validade interna, utilizam-se avaliadores de desfecho cegados, checagem de fidelidade e controles ativos comparáveis."
    },
    {
      id: "pes-teoria-metodos-21",
      difficulty: "dificil",
      question: "Um experimento de laboratório verifica que participantes adivinharam a hipótese do pesquisador e responderam para agradá-lo. Segundo Campbell e Cook, qual validade foi diretamente ameaçada?",
      options: [
        "Validade de construto, pela presença de características de demanda que contaminam a resposta medida.",
        "Validade externa, pela impossibilidade de replicar o protocolo com outros horários de coleta diária.",
        "Validade de conclusão estatística, pela violação da normalidade na distribuição dos escores obtidos.",
        "Validade interna por maturação, pela mudança desenvolvimental espontânea dos sujeitos no experimento."
      ],
      correctIndex: 0,
      explanation: "Características de demanda (Orne) e apreensão de avaliação ameaçam a validade de construto (Shadish, Cook & Campbell, 2002): o dado medido deixa de refletir o processo psicológico alvo e passa a refletir conformidade."
    },
    {
      id: "pes-teoria-metodos-22",
      difficulty: "dificil",
      question: "Como a filosofia da ciência de Thomas Kuhn e Imre Lakatos matizou o critério estrito de falseabilidade proposto inicialmente por Karl Popper?",
      options: [
        "Rejeitando o teste empírico de hipóteses e defendendo que teorias psicológicas independem de dados.",
        "Mostrando que cientistas examinam hipóteses auxiliares e anomalias dentro de paradigmas ou programas.",
        "Substituindo a refutação empírica pela verificação indutiva absoluta baseada em estudos de caso único.",
        "Demonstrando que toda anomalia observada invalida imediatamente o núcleo central de uma teoria ativa."
      ],
      correctIndex: 1,
      explanation: "Enquanto Popper enfatizava a refutação lógica, Kuhn (paradigmas) e Lakatos (programas de pesquisa com cinturão protetor) mostraram que cientistas verificam falhas de medida e hipóteses auxiliares antes de descartar uma teoria."
    },
    {
      id: "pes-teoria-metodos-23",
      difficulty: "dificil",
      question: "Em um delineamento quase-experimental de séries temporais interrompidas (STI) para avaliar uma política pública escolar, o que fortalece a inferência causal?",
      options: [
        "Aplicar apenas um pós-teste único logo após a implantação da política em uma amostra de conveniência.",
        "Substituir as medições periódicas por relatos retrospectivos coletados dois anos após a intervenção.",
        "Coletar múltiplas medidas antes e depois da intervenção para distinguir tendência prévia de mudança real.",
        "Eliminar qualquer escola de comparação externa para evitar interferência de variáveis contextuais."
      ],
      correctIndex: 2,
      explanation: "Nas séries temporais interrompidas (Shadish, Cook & Campbell, 2002), múltiplas observações pré e pós-intervenção controlam tendências de maturação e regressão à média; adicionar série controle ainda mitiga efeitos de história."
    },
    {
      id: "pes-teoria-metodos-24",
      difficulty: "dificil",
      question: "Por que a afirmação 'se uma teoria psicológica é falseável segundo Popper, então ela já foi demonstrada falsa' expressa um erro conceitual?",
      options: [
        "Porque Popper reservava a falseabilidade apenas para teorias já refutadas nas ciências físicas clássicas.",
        "Porque teorias falseáveis são aquelas imunes a contraexemplos por possuírem hipóteses ad hoc elásticas.",
        "Porque o critério de demarcação de Popper exige confirmação estatística prévia antes de testar hipóteses.",
        "Porque falseável significa testável e refutável por evidências; teorias fortes resistem aos testes."
      ],
      correctIndex: 3,
      explanation: "Popper (1934/1963) define falseabilidade como propriedade lógica de exposição ao risco empírico, nunca como sinônimo de falsidade. Teorias robustas são corroboradas ao sobreviverem a tentativas rigorosas de refutação."
    }
  ];

  window.PsicoQuest.questionsByLevel["pes-teoria-estatistica-pbep"] = [
    {
      id: "pes-teoria-estatistica-pbep-01",
      difficulty: "facil",
      question: "Um estudo encontra forte correlação positiva entre venda de sorvetes e afogamentos ao longo do ano. Qual explicação metodológica esclarece esse achado?",
      options: [
        "O aumento de afogamentos induz maior consumo calórico por estresse coletivo nas cidades litorâneas.",
        "Uma terceira variável (calor do verão) eleva ambos simultaneamente; correlação não implica causalidade.",
        "A correlação espúria ocorre apenas quando o coeficiente de Pearson assume valores negativos extremos.",
        "O resultado prova relação causal parcial que se torna definitiva ao aumentar o tamanho da amostra."
      ],
      correctIndex: 1,
      explanation: "Associação estatística entre duas variáveis pode resultar de uma terceira variável confundidora (temperatura/verão). Ampliar a amostra apenas torna a correlação mais precisa, mas jamais estabelece causalidade sozinha."
    },
    {
      id: "pes-teoria-estatistica-pbep-02",
      difficulty: "facil",
      question: "Considerando o coeficiente de correlação r de Pearson (de -1,00 a +1,00), qual opção indica corretamente a associação linear mais forte e sua interpretação?",
      options: [
        "r = -0,82, pois a força depende do valor absoluto e o sinal negativo indica apenas relação inversa.",
        "r = +0,64, pois apenas coeficientes positivos representam associações lineares fortes em Psicologia.",
        "r = +0,55, pois valores próximos de +0,50 refletem equilíbrio ótimo entre variância e erro amostral.",
        "r = -0,18, pois valores mais próximos de zero indicam menor dispersão dos escores em torno da média."
      ],
      correctIndex: 0,
      explanation: "No coeficiente r de Pearson (Dancey & Reidy, 2019), a magnitude é dada pelo módulo |r| e o sinal indica apenas direção (positiva ou negativa). Logo, r = -0,82 é mais forte que r = +0,64, apesar de ser inverso."
    },
    {
      id: "pes-teoria-estatistica-pbep-03",
      difficulty: "facil",
      question: "Ao resumir a renda mensal de uma comunidade onde poucos moradores ganham valores extremos muito acima dos demais (outliers), qual medida de tendência central é mais fiel?",
      options: [
        "A média aritmética, pois pondera proporcionalmente todos os valores sem sofrer influência de assimetria.",
        "O desvio-padrão, pois expressa o ponto central típico quando a distribuição apresenta forte assimetria.",
        "A mediana, pois divide os dados ordenados ao meio e resiste muito melhor à distorção por outliers.",
        "A variância amostral, pois neutraliza valores extremos ao elevar desvios ao quadrado antes da divisão."
      ],
      correctIndex: 2,
      explanation: "Em distribuições assimétricas com outliers, a média é puxada para a cauda extrema (Field, 2020). A mediana preserva a posição central típica, enquanto desvio-padrão e variância são medidas de dispersão, não de centro."
    },
    {
      id: "pes-teoria-estatistica-pbep-04",
      difficulty: "facil",
      question: "Em estatística descritiva aplicada a escalas psicológicas, o que o desvio-padrão informa sobre o conjunto de escores obtidos?",
      options: [
        "A diferença exata entre a mediana e a moda utilizada para verificar simetria na curva de distribuição.",
        "O valor mais frequente observado na amostra quando as variáveis são mensuradas em nível nominal.",
        "A probabilidade estatística de que a média amostral coincida exatamente com a média populacional.",
        "O grau médio de dispersão ou espalhamento dos escores individuais em torno da média do grupo."
      ],
      correctIndex: 3,
      explanation: "O desvio-padrão quantifica a variabilidade dos dados na mesma unidade da escala original (Field, 2020). Diferente da moda (valor mais frequente) ou do erro-padrão (precisão da média), ele mede heterogeneidade amostral."
    },
    {
      id: "pes-teoria-estatistica-pbep-05",
      difficulty: "facil",
      question: "Qual propriedade descreve corretamente uma distribuição normal (curva de Gauss) teórica ideal?",
      options: [
        "É simétrica, com média, mediana e moda coincidentes e cerca de 68% dos casos entre -1 e +1 DP.",
        "Apresenta cauda alongada à direita, com média sempre superior à mediana e cerca de 50% entre ±2 DP.",
        "Concentra 95% dos participantes entre -1 e +1 desvio-padrão e aplica-se apenas a escalas nominais.",
        "Possui variância obrigatoriamente igual a zero para garantir homogeneidade perfeita entre sujeitos."
      ],
      correctIndex: 0,
      explanation: "Na distribuição normal simétrica (Dancey & Reidy, 2019), média, mediana e moda coincidem no centro; cerca de 68% dos dados situam-se dentro de ±1 DP e cerca de 95% dentro de ±2 DP (e não ±1 DP, como sugere o distrator)."
    },
    {
      id: "pes-teoria-estatistica-pbep-06",
      difficulty: "facil",
      question: "No Teste de Significância da Hipótese Nula (NHST), o que formula tipicamente a hipótese nula (H0)?",
      options: [
        "A previsão teórica de que a nova intervenção produz tamanho de efeito clinicamente superior ao controle.",
        "A suposição inicial de ausência de diferença, efeito ou associação real entre variáveis na população.",
        "A probabilidade a posteriori de que o modelo teórico do pesquisador seja verdadeiro diante dos dados.",
        "A margem de erro aceitável para o poder estatístico mínimo exigido no cálculo amostral do estudo."
      ],
      correctIndex: 1,
      explanation: "A hipótese nula (H0) postula efeito ou diferença zero na população, contrastada à hipótese alternativa (H1). O teste avalia a compatibilidade dos dados com H0, não a probabilidade a posteriori da teoria."
    },
    {
      id: "pes-teoria-estatistica-pbep-07",
      difficulty: "facil",
      question: "Segundo o relatório da Força-Tarefa da APA (2006), a Prática Baseada em Evidências em Psicologia (PBEP) fundamenta-se na integração de qual tripé?",
      options: [
        "Manuais padronizados de terapia breve, avaliação neuropsicológica formal e acompanhamento psiquiátrico.",
        "Revisões sistemáticas de ensaios clínicos, aprovação ética em plataforma pública e medidas biomédicas.",
        "Melhor evidência de pesquisa disponível, expertise clínica e características, cultura e preferências.",
        "Aliança terapêutica empática, experiência acumulada em supervisão e adesão estrita a uma única teoria."
      ],
      correctIndex: 2,
      explanation: "A Força-Tarefa Presidencial da APA (2006) definiu a PBEP pela integração de três pilares inseparáveis: melhor pesquisa disponível, expertise clínica e características, cultura e preferências do paciente — indo além de manuais fixos."
    },
    {
      id: "pes-teoria-estatistica-pbep-08",
      difficulty: "facil",
      question: "Por que revisões sistemáticas e metanálises costumam figurar no topo da hierarquia de evidências para perguntas sobre eficácia de intervenções?",
      options: [
        "Porque dispensam a avaliação metodológica dos estudos primários ao combinar grandes tamanhos amostrais.",
        "Porque substituem ensaios clínicos randomizados por análises qualitativas de consenso entre especialistas.",
        "Porque selecionam apenas estudos com resultados estatisticamente significativos para aumentar a precisão.",
        "Porque sintetizam criticamente múltiplos estudos elegíveis, combinando estatisticamente seus efeitos."
      ],
      correctIndex: 3,
      explanation: "Revisões sistemáticas aplicam protocolo transparente para reunir toda a evidência elegível (inclusive achados nulos), e metanálises ponderam seus tamanhos de efeito, sempre exigindo avaliação de risco de viés."
    },
    {
      id: "pes-teoria-estatistica-pbep-09",
      difficulty: "medio",
      question: "Um estudo conclui que uma oficina reduz significativamente a insônia (rejeita H0), quando na realidade a técnica não possui efeito real na população. Que erro estatístico ocorreu?",
      options: [
        "Erro Tipo I (alfa), correspondente a um falso positivo ao rejeitar uma hipótese nula verdadeira.",
        "Erro Tipo II (beta), correspondente a um falso negativo ao deixar de rejeitar uma H0 falsa.",
        "Erro de magnitude (Tipo M), correspondente à subestimação do tamanho de efeito em amostras amplas.",
        "Erro de conclusão ecológica, correspondente à falha de generalização entre clínicas e hospitais."
      ],
      correctIndex: 0,
      explanation: "No arcabouço de Neyman-Pearson, rejeitar H0 quando ela é verdadeira constitui Erro Tipo I (falso positivo, taxa controlada por α). O Erro Tipo II (β) é o inverso: não detectar um efeito realmente existente."
    },
    {
      id: "pes-teoria-estatistica-pbep-10",
      difficulty: "medio",
      question: "Uma psicoterapia genuinamente eficaz é testada em amostra muito reduzida (n = 12 por grupo), resultando em p = 0,19 e não rejeição de H0. Que erro inferencial caracteriza esse cenário?",
      options: [
        "Erro Tipo I (falso positivo), provocado pela adoção de um limiar alfa excessivamente permissivo.",
        "Erro Tipo II (falso negativo), favorecido pelo baixo poder estatístico decorrente do N pequeno.",
        "Viés de correlação espúria, produzido pela presença de uma terceira variável oculta na amostra.",
        "Falácia da transposição condicional, gerada pela conversão indevida de médias em desvios-padrão."
      ],
      correctIndex: 1,
      explanation: "Jacob Cohen (1988) demonstrou que estudos subdimensionados possuem baixo poder estatístico (1 - β), elevando o risco de Erro Tipo II (β): falhar em detectar um efeito genuíno existente, diferindo do falso positivo (Tipo I)."
    },
    {
      id: "pes-teoria-estatistica-pbep-11",
      difficulty: "medio",
      question: "Ao ler em um artigo científico que a comparação entre grupo intervenção e controle resultou em p = 0,02, qual interpretação frequentista é tecnicamente exata?",
      options: [
        "Há 98% de probabilidade de que a hipótese alternativa do pesquisador seja verdadeira na população.",
        "Apenas 2% dos participantes do grupo intervenção deixaram de apresentar melhora clínica observável.",
        "Assumindo H0 verdadeira, há 2% de chance de obter dados ao menos tão extremos apenas pelo acaso.",
        "A probabilidade de o mesmo resultado replicar com significância estatística em novo estudo é de 98%."
      ],
      correctIndex: 2,
      explanation: "Conforme a American Statistical Association (Wasserstein & Lazar, 2016), o valor-p é a probabilidade condicional P(dados extremos | H0), e NÃO a probabilidade de H0 ser falsa nem a taxa de replicação."
    },
    {
      id: "pes-teoria-estatistica-pbep-12",
      difficulty: "medio",
      question: "Um estudo com 14.000 adultos encontra diferença com p < 0,001 a favor de um aplicativo de humor, mas a melhora média foi de 0,5 ponto em uma escala de 0 a 63 (d = 0,05). O que isso ilustra?",
      options: [
        "Que o aplicativo possui elevada relevância clínica por atingir um nível p muito inferior a 0,05.",
        "Que amostras muito extensas invalidam o cálculo do d de Cohen e exigem testes não paramétricos.",
        "Que houve Erro Tipo II severo porque a diferença observada em pontos brutos permaneceu abaixo de 1.",
        "Que significância estatística difere de significância clínica: N enorme gera p baixo para efeito trivial."
      ],
      correctIndex: 3,
      explanation: "Com amostras gigantescas, diferenças minúsculas e sem impacto perceptível na vida do paciente atingem p < 0,001 (Cohen, 1994). Por isso, a PBEP exige avaliar tamanho de efeito e significância clínica (Jacobson & Truax, 1991)."
    },
    {
      id: "pes-teoria-estatistica-pbep-13",
      difficulty: "medio",
      question: "Por que as diretrizes da APA exigem reportar medidas de tamanho de efeito (como d de Cohen ou r) junto ao valor-p na comunicação de resultados?",
      options: [
        "Porque quantificam a magnitude padronizada do efeito ou associação independentemente do tamanho amostral.",
        "Porque substituem o intervalo de confiança ao informarem a precisão exata da estimativa populacional.",
        "Porque provam causalidade direta mesmo em estudos transversais sem randomização nem grupo controle.",
        "Porque controlam automaticamente a inflação do Erro Tipo I decorrente de múltiplos testes simultâneos."
      ],
      correctIndex: 0,
      explanation: "Diferente do valor-p, que encolhe conforme N cresce, o d de Cohen expressa a diferença entre médias em desvios-padrão (Cohen, 1988). A precisão da estimativa é informada pelo intervalo de confiança, não pelo d isolado."
    },
    {
      id: "pes-teoria-estatistica-pbep-14",
      difficulty: "medio",
      question: "Qual vantagem informativa a chamada 'Nova Estatística' (Geoff Cumming) destaca ao apresentar o Intervalo de Confiança de 95% (IC 95%) em vez de apenas 'p < 0,05'?",
      options: [
        "Indica que exatamente 95% dos participantes individuais do estudo obtiveram escores naquela faixa.",
        "Comunica simultaneamente direção, magnitude estimada e precisão/incerteza do parâmetro populacional.",
        "Garante probabilidade bayesiana exata de 95% de que o intervalo contém o efeito real sem viés prévio.",
        "Elimina a necessidade de calcular o tamanho amostral a priori e corrige variáveis confundidoras ocultas."
      ],
      correctIndex: 1,
      explanation: "O IC 95% revela uma faixa plausível para o efeito e sua precisão (intervalos estreitos indicam maior precisão), superando a dicotomia pobre de 'p < 0,05' (Cumming; APA). Ele não descreve 95% dos escores individuais."
    },
    {
      id: "pes-teoria-estatistica-pbep-15",
      difficulty: "medio",
      question: "O que representa o poder estatístico (1 - β) de um estudo quantitativo e como o pesquisador o assegura eticamente no planejamento?",
      options: [
        "A probabilidade de evitar falsos positivos (Erro Tipo I), aumentada reduzindo o nível alfa para 0,001.",
        "A proporção de variância explicada pela VI, aumentada substituindo testes t por correlações simples.",
        "A probabilidade de detectar um efeito real, planejada por cálculo amostral a priori (power).",
        "O grau de generalização ecológica do experimento, maximizado pela exclusão de participantes extremos."
      ],
      correctIndex: 2,
      explanation: "Poder estatístico (tipicamente planejado em ≥ 0,80; Cohen, 1988) é a probabilidade de rejeitar uma H0 falsa. O cálculo amostral a priori estima o N necessário para um efeito esperado; baixar α reduz o poder, não aumenta."
    },
    {
      id: "pes-teoria-estatistica-pbep-16",
      difficulty: "medio",
      question: "Na pesquisa de resultados em psicoterapia e saúde mental, qual diferença conceitual separa estudos de 'eficácia' de estudos de 'efetividade'?",
      options: [
        "Eficácia avalia intervenções psicoterápicas breves; efetividade avalia tratamentos farmacológicos longos.",
        "Eficácia refere-se à significância estatística (p < 0,05); efetividade refere-se ao tamanho de efeito d.",
        "Eficácia mensura adesão e satisfação do usuário; efetividade mensura apenas a remissão de sintomas.",
        "Eficácia testa a intervenção em condições ideais controladas; efetividade, na prática clínica cotidiana."
      ],
      correctIndex: 3,
      explanation: "Estudos de eficácia (como ECRs estritos com amostras selecionadas) priorizam validade interna; estudos de efetividade (em CAPS, UBS e consultórios com comorbidades reais) avaliam validade externa e desempenho real."
    },
    {
      id: "pes-teoria-estatistica-pbep-17",
      difficulty: "dificil",
      question: "Por que equiparar a Prática Baseada em Evidências em Psicologia (PBEP) ao uso rígido de manuais únicos de uma só abordagem contraria o documento da APA (2006)?",
      options: [
        "Porque a PBEP integra múltiplas fontes de evidência à expertise clínica e à singularidade sociocultural.",
        "Porque a PBEP proíbe o uso de ensaios clínicos randomizados e prioriza apenas relatos qualitativos.",
        "Porque a PBEP substitui evidências empíricas pelo julgamento intuitivo exclusivo do psicólogo experiente.",
        "Porque a PBEP é idêntica à lista fechada de Tratamentos Empiricamente Sustentados (ESTs) da década de 90."
      ],
      correctIndex: 0,
      explanation: "A APA (2006) distingue PBEP dos antigos ESTs: ela reconhece pluralidade metodológica (eficácia, efetividade, processo e pesquisa qualitativa) e exige adaptação clínica sensível à cultura, valores e aliança terapêutica."
    },
    {
      id: "pes-teoria-estatistica-pbep-18",
      difficulty: "dificil",
      question: "Um estudo transversal identifica r = -0,48 entre qualidade do sono e sintomas depressivos. Quais dois obstáculos lógicos impedem inferir que dormir mal causa depressão?",
      options: [
        "A violação de normalidade bivariada e o risco de inflação de Erro Tipo I por amostra muito grande.",
        "A ambiguidade direcional (causalidade reversa/bidirecional) e a ação de terceiras variáveis confundidoras.",
        "A impossibilidade de usar o r de Pearson com sinais negativos e a falta de intervalo de confiança 99%.",
        "A presença de regressão à média no pós-teste e o efeito de atrito diferencial entre os grupos avaliados."
      ],
      correctIndex: 1,
      explanation: "Em desenhos correlacionais transversais, uma associação entre X e Y enfrenta sempre direcionalidade ambígua (depressão também gera insônia) e terceiras variáveis (estresse, dor), exigindo desenhos longitudinais/experimentais."
    },
    {
      id: "pes-teoria-estatistica-pbep-19",
      difficulty: "dificil",
      question: "Um artigo relata p = 0,04 e conclui: 'Há apenas 4% de chance de a hipótese nula ser verdadeira e 96% de chance de replicação'. Que falácia estatística foi cometida?",
      options: [
        "Falácia ecológica da agregação, ao inferir resultados individuais a partir de médias grupais agregadas.",
        "Falácia da taxa-base nula, ao ignorar o desvio-padrão populacional no cálculo do tamanho de efeito.",
        "Falácia da transposição da condicional, confundindo P(dados | H0) com P(H0 | dados) e replicabilidade.",
        "Falácia do erro Tipo II oculto, ao rejeitar indevidamente a hipótese alternativa sob alto poder amostral."
      ],
      correctIndex: 2,
      explanation: "Jacob Cohen (1994) e Wasserstein & Lazar (2016) apontam a falácia da transposição da condicional: o p-valor é P(dados | H0), e calcular P(H0 | dados) exigiria inferência bayesiana com probabilidade prévia."
    },
    {
      id: "pes-teoria-estatistica-pbep-20",
      difficulty: "dificil",
      question: "Na psicoterapia baseada em evidências, o que avaliam o Índice de Mudança Confiável e a Significância Clínica propostos por Jacobson e Truax (1991)?",
      options: [
        "Se a diferença média entre dois grupos randomizados supera o limiar convencional de alfa igual a 0,05.",
        "Se a variância interna de um teste psicométrico atende à premissa de equivalência tau do alfa de Cronbach.",
        "Se o poder estatístico a priori de um ensaio clínico é suficiente para evitar falsos negativos na análise.",
        "Se a mudança individual excede o erro de medida e desloca o paciente da faixa clínica para a funcional."
      ],
      correctIndex: 3,
      explanation: "Enquanto testes de média avaliam grupos, Jacobson e Truax (1991) criaram métricas individuais: a mudança confiável descarta flutuação por erro de medida, e a significância clínica verifica transição para funcionamento típico."
    },
    {
      id: "pes-teoria-estatistica-pbep-21",
      difficulty: "dificil",
      question: "Se um pesquisador torna o critério alfa muito mais rigoroso (de 0,05 para 0,001) mantendo fixos o tamanho amostral e o efeito esperado, qual consequência direta ocorre?",
      options: [
        "Reduz-se o risco de Erro Tipo I (falso positivo), mas eleva-se o Erro Tipo II (β) e cai o poder estatístico.",
        "Reduzem-se simultaneamente o Erro Tipo I e o Erro Tipo II, elevando o poder estatístico da comparação.",
        "Aumenta-se o tamanho de efeito padronizado d de Cohen e estreita-se automaticamente o intervalo IC 95%.",
        "Elimina-se a inflação de falsos positivos sem qualquer impacto sobre a detecção de efeitos verdadeiros."
      ],
      correctIndex: 0,
      explanation: "Com N e efeito fixos, existe um compromisso direto entre α e β (Cohen, 1988): exigir evidência muito mais extrema protege contra falsos positivos, mas dificulta detectar efeitos reais, derrubando o poder (1 - β)."
    },
    {
      id: "pes-teoria-estatistica-pbep-22",
      difficulty: "dificil",
      question: "Um ensaio de psicoterapia para ansiedade social obtém d de Cohen = 0,50 sobre o controle. Como um psicólogo guiado pela PBEP interpreta esse índice no cuidado individual?",
      options: [
        "Como garantia empírica de que exatamente 50% dos pacientes tratados alcançam remissão completa definitiva.",
        "Como diferença média de meio DP entre grupos, com ampla sobreposição que exige monitorar cada paciente.",
        "Como evidência de efeito nulo irrelevante, pois somente valores acima de d = 1,00 têm validade clínica.",
        "Como confirmação de que a intervenção é imune a abandono ou piora clínica em pacientes com comorbidades."
      ],
      correctIndex: 1,
      explanation: "Um d = 0,50 (moderado segundo Cohen, 1988) indica benefício médio consistente, mas as distribuições dos grupos ainda se sobrepõem amplamente (~80%). Por isso, a PBEP integra o monitoramento contínuo (ROM) caso a caso."
    },
    {
      id: "pes-teoria-estatistica-pbep-23",
      difficulty: "dificil",
      question: "Um estudo exploratório realiza 40 testes t independentes no mesmo banco mantendo α = 0,05 sem ajuste, encontrando dois achados com p = 0,03 e p = 0,04. Qual problema estatístico surge?",
      options: [
        "Aumento severo do Erro Tipo II por sobrecarga de graus de liberdade nos testes bicaudais sucessivos.",
        "Subestimação sistemática do d de Cohen causada pela sobreposição das variâncias dos subgrupos testados.",
        "Inflação da taxa familiar de Erro Tipo I: sob H0 global, esperam-se dois falsos positivos apenas ao acaso.",
        "Violação do teorema do limite central que invalida o uso de intervalos de confiança em amostras amplas."
      ],
      correctIndex: 2,
      explanation: "A taxa de falso positivo acumula-se em comparações múltiplas: em 40 testes sob H0 com α = 0,05, esperam-se em média 40 × 0,05 = 2 falsos positivos casuais. Exigem-se correções (Bonferroni/FDR) ou replicação."
    },
    {
      id: "pes-teoria-estatistica-pbep-24",
      difficulty: "dificil",
      question: "Uma paciente com depressão recusa extensos diários escritos fora da sessão por sobrecarga laboral, embora o protocolo com melhor evidência os utilize. Qual conduta expressa a PBEP?",
      options: [
        "Encerrar o atendimento por impossibilidade de cumprir fielmente todas as tarefas previstas no protocolo.",
        "Abandonar estratégias baseadas em evidência e conduzir sessões sem objetivos nem avaliação de progresso.",
        "Manter os registros escritos sem flexibilização, pois a evidência de pesquisa prevalece sobre preferências.",
        "Adaptar o formato das atividades preservando mecanismos ativos e monitorar sistematicamente os desfechos."
      ],
      correctIndex: 3,
      explanation: "Conforme a APA (2006), a PBEP articula evidência, expertise clínica e contexto do paciente: adaptar procedimentos (ex.: registros breves em áudio ou em sessão) sem perder os princípios ativos e monitorar resultados efetiva o tripé."
    }
  ];

  window.PsicoQuest.questionsByLevel["pes-problema-etica-replicacao"] = [
    {
      id: "pes-problema-etica-replicacao-01",
      difficulty: "facil",
      question: "No Brasil, qual procedimento ético-regulatório deve ser cumprido antes de iniciar qualquer coleta de dados em pesquisa psicológica com seres humanos?",
      options: [
        "Submeter o projeto via Plataforma Brasil e aguardar parecer de aprovação do Comitê de Ética (CEP).",
        "Iniciar a coleta com TCLE assinado e registrar o protocolo na Plataforma Brasil antes da publicação.",
        "Solicitar autorização exclusiva ao Conselho Regional de Psicologia dispensando apreciação do sistema CEP.",
        "Arquivar o projeto na biblioteca universitária e obter apenas anuência verbal dos participantes adultos."
      ],
      correctIndex: 0,
      explanation: "Pelas Resoluções CNS nº 466/2012 e nº 510/2016, pesquisas com seres humanos exigem submissão prévia à Plataforma Brasil e aprovação do sistema CEP/CONEP antes da coleta; o CEP não concede aprovação retroativa."
    },
    {
      id: "pes-problema-etica-replicacao-02",
      difficulty: "facil",
      question: "Qual é a finalidade ética primordial do Termo de Consentimento Livre e Esclarecido (TCLE) na pesquisa com seres humanos?",
      options: [
        "Transferir ao participante a responsabilidade por eventuais riscos emocionais decorrentes do estudo.",
        "Informar claramente objetivos, métodos, riscos e direitos para uma decisão autônoma e voluntária.",
        "Comprovar a representatividade estatística da amostra e formalizar a cessão irrevogável dos dados.",
        "Substituir a revisão do projeto pelo Comitê de Ética em pesquisas que envolvem apenas questionários."
      ],
      correctIndex: 1,
      explanation: "O TCLE concretiza o princípio bioético da autonomia (Resoluções CNS 466/2012 e 510/2016): assegura esclarecimento acessível sem coerção e jamais isenta o pesquisador de responsabilidade nem impede desistência futura."
    },
    {
      id: "pes-problema-etica-replicacao-03",
      difficulty: "facil",
      question: "Em pesquisas psicológicas envolvendo crianças ou adolescentes no Brasil, como se articulam o TCLE e o Termo de Assentimento Livre e Esclarecido (TALE)?",
      options: [
        "O TALE assinado pelo adolescente dispensa o TCLE dos pais quando o risco da pesquisa é mínimo.",
        "Apenas o TCLE dos responsáveis legais é exigido, cabendo informar a criança somente após a coleta.",
        "Responsáveis legais fornecem o consentimento (TCLE) e o menor manifesta concordância via TALE.",
        "O TALE aplica-se exclusivamente a ensaios clínicos biomédicos, sendo opcional em entrevistas escolares."
      ],
      correctIndex: 2,
      explanation: "As Resoluções CNS nº 466/2012 e nº 510/2016 exigem dupla proteção para menores de 18 anos: consentimento dos responsáveis legais (TCLE) e assentimento da própria criança/adolescente em linguagem adequada (TALE)."
    },
    {
      id: "pes-problema-etica-replicacao-04",
      difficulty: "facil",
      question: "Durante uma entrevista de pesquisa em um ambulatório público, um participante decide interromper sua participação na metade. Qual conduta ética é obrigatória?",
      options: [
        "Solicitar justificativa formal por escrito e manter os dados parciais já coletados no banco final.",
        "Esclarecer que a saída antecipada compromete o poder estatístico e incentivar a conclusão breve.",
        "Suspender o acompanhamento ambulatorial de rotina até que o participante finalize o questionário.",
        "Respeitar imediatamente a retirada sem qualquer ônus, constrangimento ou prejuízo ao atendimento."
      ],
      correctIndex: 3,
      explanation: "A voluntariedade contínua é garantia inegociável das Resoluções CNS 466/2012 e 510/2016: o participante pode retirar o consentimento em qualquer etapa sem justificativa, penalidade ou prejuízo assistencial."
    },
    {
      id: "pes-problema-etica-replicacao-05",
      difficulty: "facil",
      question: "Na proteção de dados e divulgação científica de pesquisas psicológicas, qual prática atende adequadamente ao sigilo e à confidencialidade?",
      options: [
        "Proteger identidades usando códigos ou pseudônimos e remover detalhes que permitam identificação indireta.",
        "Publicar iniciais reais e local exato de trabalho dos entrevistados para fortalecer a auditabilidade.",
        "Compartilhar transcrições brutas identificadas em repositórios abertos para cumprir a Ciência Aberta.",
        "Substituir o consentimento ético por anonimização posterior feita apenas na etapa de redação final."
      ],
      correctIndex: 0,
      explanation: "O Código de Ética Profissional do Psicólogo (art. 16) e a LGPD exigem confidencialidade ativa: além de omitir nomes, é preciso evitar combinações de detalhes contextuais que permitam reidentificação indireta."
    },
    {
      id: "pes-problema-etica-replicacao-06",
      difficulty: "facil",
      question: "Entre os quatro princípios bioéticos clássicos do Relatório Belmont incorporados à Resolução CNS nº 466/2012, o dever de evitar e minimizar danos previsíveis corresponde à:",
      options: [
        "Justiça distributiva na seleção equitativa de participantes.",
        "Não maleficência frente a riscos físicos, psíquicos ou morais.",
        "Autonomia decisória expressa pelo consentimento esclarecido.",
        "Beneficência voltada à maximização dos ganhos coletivos diretos."
      ],
      correctIndex: 1,
      explanation: "O Relatório Belmont (1979) e a CNS 466/2012 distinguem não maleficência (não causar dano e minimizar riscos) de beneficência (maximizar benefícios), autonomia (respeito à escolha) e justiça (equidade)."
    },
    {
      id: "pes-problema-etica-replicacao-07",
      difficulty: "facil",
      question: "Qual achado central do Reproducibility Project: Psychology (Open Science Collaboration, 2015), publicado na revista Science, catalisou a reforma da Ciência Aberta?",
      options: [
        "Quase todos os 100 estudos replicaram com significância, mas exibiram tamanhos de efeito dobrados.",
        "Apenas estudos qualitativos falharam na reprodução, enquanto experimentos laboratoriais atingiram 90%.",
        "Menos da metade das 100 replicações manteve significância na mesma direção, com efeitos reduzidos.",
        "Mais de 80% dos artigos avaliados apresentaram fraude deliberada confirmada por auditoria externa."
      ],
      correctIndex: 2,
      explanation: "A Open Science Collaboration (2015) replicou 100 estudos psicológicos: cerca de 36% a 39% atingiram significância similar, com tamanhos de efeito médios pela metade — atribuídos sobretudo a QRPs e baixo poder, não fraude maciça."
    },
    {
      id: "pes-problema-etica-replicacao-08",
      difficulty: "facil",
      question: "Na metaciência, o que caracteriza o viés de publicação — descrito por Robert Rosenthal (1979) como 'efeito gaveta' (file-drawer problem)?",
      options: [
        "A preferência de pesquisadores por publicar estudos qualitativos longos em revistas internacionais.",
        "O atraso editorial na tramitação de revisões sistemáticas submetidas a periódicos de acesso aberto.",
        "A rejeição sistemática de ensaios clínicos randomizados que utilizam pré-registro público prévio.",
        "A maior publicação de resultados estatisticamente significativos, deixando achados nulos inéditos."
      ],
      correctIndex: 3,
      explanation: "O efeito gaveta (Rosenthal, 1979) distorce o corpo de evidências: quando estudos com resultados nulos ou negativos permanecem inéditos, a literatura visível superestima efeitos reais e enviesa metanálises."
    },
    {
      id: "pes-problema-etica-replicacao-09",
      difficulty: "medio",
      question: "Por que a Resolução CNS nº 510/2016 representou um marco específico para a Psicologia e demais Ciências Humanas e Sociais frente à Resolução CNS nº 466/2012?",
      options: [
        "Reconheceu especificidades das Ciências Humanas, como métodos qualitativos e registros variados de aceite.",
        "Dispensou todos os projetos qualitativos de psicólogos da apreciação ética na Plataforma Brasil.",
        "Substituiu integralmente a Resolução nº 466/2012 em ensaios clínicos farmacológicos e neuropsicológicos.",
        "Estabeleceu que entrevistas semiestruturadas não apresentam riscos psíquicos nem exigem acolhimento."
      ],
      correctIndex: 0,
      explanation: "A CNS 510/2016 complementou a matriz biomédica da CNS 466/2012 ao contemplar pesquisas qualitativas, diferentes formas de registro do consentimento e tipificação de casos dispensados de CEP, sem isentar entrevistas."
    },
    {
      id: "pes-problema-etica-replicacao-10",
      difficulty: "medio",
      question: "Em situações excepcionais aprovadas pelo CEP em que o ocultamento temporário de parte do objetivo (deception) é metodologicamente indispensável, qual etapa ética é obrigatória?",
      options: [
        "Manter o sigilo permanente sobre as hipóteses reais para impedir vazamento a futuros voluntários.",
        "Conduzir debriefing imediato explicando objetivos reais, justificando a omissão e oferecendo retirada.",
        "Substituir o TCLE inicial por autorização institucional assinada apenas pela coordenação do laboratório.",
        "Compensar financeiramente o participante após o experimento para neutralizar eventual desconforto."
      ],
      correctIndex: 1,
      explanation: "Quando o ocultamento temporário é aprovado pelo CEP (por ausência de alternativa viável e risco mínimo), o esclarecimento posterior completo (debriefing) restaura a autonomia e permite ao participante retirar seus dados."
    },
    {
      id: "pes-problema-etica-replicacao-11",
      difficulty: "medio",
      question: "Um pesquisador exclui seletivamente participantes, testa várias covariáveis e encerra a coleta ao atingir p = 0,048, relatando só esse teste. Segundo Simmons et al. (2011), essa prática é:",
      options: [
        "Análise de sensibilidade pré-especificada para checar robustez estatística dos resultados principais.",
        "HARKing exploratório aplicado exclusivamente na redação teórica da seção de Introdução do artigo.",
        "p-hacking, explorando graus de liberdade pós-coleta para forçar significância estatística.",
        "Validação cruzada confirmatória voltada a reduzir o risco de Erro Tipo II em amostras pequenas."
      ],
      correctIndex: 2,
      explanation: "Simmons, Nelson e Simonsohn (2011) demonstraram que decisões analíticas flexíveis não declaradas (p-hacking) elevam falsos positivos de 5% para mais de 60%. Diferente do HARKing, atua diretamente sobre os testes estatísticos."
    },
    {
      id: "pes-problema-etica-replicacao-12",
      difficulty: "medio",
      question: "O que define a prática questionável conhecida como HARKing (Hypothesizing After the Results are Known), descrita por Norbert Kerr (1998)?",
      options: [
        "Alterar os critérios de exclusão de outliers no banco de dados até obter um valor-p inferior a 0,05.",
        "Registrar publicamente as hipóteses confirmatórias em plataforma aberta antes do início da coleta.",
        "Omitir estudos com resultados nulos durante a seleção de artigos em uma revisão sistemática clínica.",
        "Criar uma hipótese após ver os dados e apresentá-la no texto como se fosse prevista a priori."
      ],
      correctIndex: 3,
      explanation: "No HARKing (Kerr, 1998), descobertas exploratórias pós-hoc são apresentadas retrospectivamente como previsões confirmatórias, distorcendo a inferência. Diferente do p-hacking (manipular testes), o HARKing reescreve hipóteses."
    },
    {
      id: "pes-problema-etica-replicacao-13",
      difficulty: "medio",
      question: "O que expõe o acrônimo WEIRD formulado por Henrich, Heine e Norenzayan (2010) nos debates sobre validade externa na Psicologia?",
      options: [
        "A forte concentração de amostras ocidentais, escolarizadas, ricas e democráticas limita generalizações.",
        "A baixa confiabilidade de testes projetivos aplicados sem padronização psicométrica na atenção básica.",
        "A escassez de pesquisas experimentais com animais para modelar processos cognitivos superiores humanos.",
        "A superioridade estatística de amostras universitárias homogêneas para detectar leis universais da mente."
      ],
      correctIndex: 0,
      explanation: "Henrich, Heine e Norenzayan (2010) mostraram que populações WEIRD (Western, Educated, Industrialized, Rich, Democratic) são minoria global e frequentemente atípicas, restringindo a validade externa de generalizações."
    },
    {
      id: "pes-problema-etica-replicacao-14",
      difficulty: "medio",
      question: "De que maneira o pré-registro de hipóteses e do plano analítico (em plataformas como OSF ou AsPredicted) fortalece a integridade científica?",
      options: [
        "Assegura que o estudo atingirá significância estatística e aceitação automática pelo periódico científico.",
        "Cria registro público datado separando análises confirmatórias de exploratórias, coibindo QRPs.",
        "Substitui a apreciação ética pelo sistema CEP/CONEP ao tornar os instrumentos acessíveis à comunidade.",
        "Impede o pesquisador de realizar qualquer análise exploratória adicional caso surjam padrões novos."
      ],
      correctIndex: 1,
      explanation: "Promovido pelo Center for Open Science (Nosek), o pré-registro documenta hipóteses, N e plano estatístico antes dos dados, coibindo p-hacking e HARKing sem proibir análises exploratórias claramente declaradas."
    },
    {
      id: "pes-problema-etica-replicacao-15",
      difficulty: "medio",
      question: "Uma equipe aplica um protocolo estressante apenas em moradores de um abrigo por facilidade de acesso, embora os benefícios futuros visem executivos de alta renda. Qual princípio ético é violado?",
      options: [
        "Princípio da validade ecológica na seleção de amostras naturalísticas representativas.",
        "Princípio da confidencialidade no armazenamento seguro de registros psicológicos sensíveis.",
        "Princípio da justiça, por sobrecarregar grupo vulnerável com riscos sem equidade de benefícios.",
        "Princípio da transparência aberta no compartilhamento público de dados brutos da investigação."
      ],
      correctIndex: 2,
      explanation: "O princípio da justiça (Relatório Belmont; CNS 466/2012) proíbe recrutar populações vulneráveis por mera conveniência para suportar os riscos de pesquisas cujos benefícios se destinam a grupos privilegiados."
    },
    {
      id: "pes-problema-etica-replicacao-16",
      difficulty: "medio",
      question: "Na Ciência Aberta, como o compartilhamento de dados abertos (Open Data) deve compatibilizar-se com a ética em pesquisa e a LGPD?",
      options: [
        "Disponibilizando integralmente áudios e transcrições brutas para permitir auditoria literal de falas.",
        "Proibindo qualquer compartilhamento de bancos numéricos em Psicologia por risco intrínseco de sigilo.",
        "Publicando apenas os subconjuntos de dados correspondentes às hipóteses confirmadas na discussão.",
        "Compartilhando dados anonimizados e códigos conforme previsto no TCLE, preservando a privacidade."
      ],
      correctIndex: 3,
      explanation: "A Ciência Aberta segue a diretriz 'tão aberto quanto possível, tão fechado quanto necessário': compartilhar dados anonimizados e scripts exige previsão no TCLE e proteção rigorosa contra reidentificação."
    },
    {
      id: "pes-problema-etica-replicacao-17",
      difficulty: "dificil",
      question: "Uma pesquisadora realiza etnografia com pessoas em situação de rua que temem assinar documentos formais por receio institucional. À luz da Resolução CNS nº 510/2016, qual conduta é adequada?",
      options: [
        "Propor ao CEP registro alternativo do consentimento (oral ou testemunhado), mantendo esclarecimento.",
        "Conduzir a observação de forma oculta sem informar o estudo para evitar desconforto aos sujeitos.",
        "Dispensar a tramitação na Plataforma Brasil por tratar-se de etnografia sem intervenção clínica direta.",
        "Exigir assinatura formal em papel com documento oficial, pois a norma proíbe registros não escritos."
      ],
      correctIndex: 0,
      explanation: "A Resolução CNS nº 510/2016 distingue o processo de consentimento do seu registro, permitindo formatos sonoros, imagéticos ou testemunhados adequados à cultura e proteção do grupo, mediante justificativa aprovada pelo CEP."
    },
    {
      id: "pes-problema-etica-replicacao-18",
      difficulty: "dificil",
      question: "Em um estudo sobre memória infantil, os pais assinaram o TCLE, mas a criança de 9 anos afirma claramente que não deseja participar. Qual procedimento ético deve prevalecer?",
      options: [
        "Prosseguir com a aplicação sob supervisão dos pais, pois o consentimento legal supre a recusa infantil.",
        "Respeitar de imediato a recusa da criança, pois o TCLE dos pais é necessário, mas não substitui o TALE.",
        "Oferecer recompensas materiais crescentes até obter a adesão voluntária e evitar perda amostral.",
        "Aplicar apenas metade das tarefas previstas no protocolo para equilibrar o desejo dos pais e da criança."
      ],
      correctIndex: 1,
      explanation: "Conforme as Resoluções CNS 466/2012 e 510/2016, a participação de menores exige tanto o consentimento dos responsáveis (TCLE) quanto o assentimento da criança/adolescente (TALE). A recusa do menor é soberana."
    },
    {
      id: "pes-problema-etica-replicacao-19",
      difficulty: "dificil",
      question: "Qual mecanismo decisivo diferencia os Relatórios Registrados (Registered Reports) do pré-registro tradicional isolado no combate a vieses de publicação?",
      options: [
        "Eliminam a etapa de revisão por pares para acelerar a divulgação de preprints em repositórios abertos.",
        "Substituem o cálculo de poder estatístico por análises qualitativas descritivas de estudos de caso.",
        "Submetem teoria e método à revisão antes da coleta, dando aceite em princípio independente do resultado.",
        "Autorizam reescrever as hipóteses principais após a análise caso o valor-p permaneça acima de 0,05."
      ],
      correctIndex: 2,
      explanation: "Nos Relatórios Registrados (Chambers, 2017), o periódico avalia e aceita o manuscrito no Estágio 1 pela qualidade da pergunta e do método antes dos dados existirem, combatendo viés de publicação, p-hacking e HARKing."
    },
    {
      id: "pes-problema-etica-replicacao-20",
      difficulty: "dificil",
      question: "Um mestrando coletou escalas com 120 pacientes sem submeter o projeto ao CEP e meses depois solicita 'aprovação ética retroativa' na Plataforma Brasil. Qual será o desfecho?",
      options: [
        "Aprovação condicional mediante assinatura tardia de novos TCLEs pelos participantes já entrevistados.",
        "Aprovação direta sob a CNS 510/2016 caso os escores tenham sido anonimizados na planilha estatística.",
        "Encaminhamento automático ao CFP para emissão de parecer ético substitutivo ao do sistema CEP/CONEP.",
        "Indeferimento, pois a apreciação do CEP é preventiva e o sistema não concede aprovação retroativa."
      ],
      correctIndex: 3,
      explanation: "O sistema CEP/CONEP tem função preventiva de avaliação de riscos e garantias antes de expor participantes aos procedimentos; dados coletados sem aprovação prévia não podem receber chancela ética retroativa."
    },
    {
      id: "pes-problema-etica-replicacao-21",
      difficulty: "dificil",
      question: "Por que a afirmação 'combater o HARKing na Ciência Aberta proíbe análises exploratórias em bancos de dados psicológicos' está incorreta?",
      options: [
        "Porque análises exploratórias são valiosas para gerar hipóteses, desde que relatadas com transparência.",
        "Porque o HARKing refere-se apenas à cópia de hipóteses de outros artigos sem a devida citação APA.",
        "Porque análises exploratórias tornam-se confirmatórias sempre que atingem significância de p < 0,01.",
        "Porque a Ciência Aberta prioriza apenas exploração livre e desaconselha testes confirmatórios prévios."
      ],
      correctIndex: 0,
      explanation: "A exploração de dados é motor legítimo de novas descobertas; o erro do HARKing (Kerr, 1998) é disfarçar achados exploratórios pós-hoc como previsões confirmatórias prévias, distorcendo a interpretação do erro Tipo I."
    },
    {
      id: "pes-problema-etica-replicacao-22",
      difficulty: "dificil",
      question: "Como a interação entre baixo poder estatístico e viés de publicação gera a chamada 'maldição do vencedor' (inflação do tamanho de efeito) na Crise de Replicação?",
      options: [
        "Amostras pequenas produzem apenas efeitos próximos de zero que são rejeitados na revisão por pares.",
        "Com poder baixo, só efeitos inflados pelo acaso cruzam p < 0,05 e são publicados, encolhendo depois.",
        "O viés de publicação eleva o poder estatístico real dos estudos originais e elimina erros Tipo I.",
        "Estudos replicados com amostras amplas tendem a superestimar efeitos por maior variância amostral."
      ],
      correctIndex: 1,
      explanation: "Quando o poder é baixo e periódicos filtram por p < 0,05, apenas estimativas exageradas pelo ruído amostral (Erro Tipo M) são publicadas; replicações bem dimensionadas (Open Science Collaboration, 2015) revelam efeitos bem menores."
    },
    {
      id: "pes-problema-etica-replicacao-23",
      difficulty: "dificil",
      question: "Durante entrevista de pesquisa sobre estresse laboral, um participante relata plano suicida ativo iminente. Como articular sigilo, beneficência e não maleficência?",
      options: [
        "Manter sigilo absoluto sem intervir nem encaminhar, preservando a neutralidade científica da coleta.",
        "Interromper o estudo e excluir o registro sem oferecer orientação para evitar contaminação amostral.",
        "Acionar o protocolo de acolhimento e encaminhamento previsto no projeto e TCLE, protegendo a vida.",
        "Comunicar imediatamente o relato ao setor de recursos humanos da empresa sem conversar com o sujeito."
      ],
      correctIndex: 2,
      explanation: "Projetos aprovados pelo CEP (CNS 466/2012 e 510/2016) e o Código de Ética (CFP) preveem assistência imediata diante de sofrimento agudo ou risco iminente à vida, delimitando com transparência no TCLE os limites do sigilo."
    },
    {
      id: "pes-problema-etica-replicacao-24",
      difficulty: "dificil",
      question: "Um docente exige que alunos de sua disciplina participem como sujeitos de seu experimento sob pena de perderem 2 pontos na nota final. Qual falha ética central ocorre?",
      options: [
        "Ausência de duplo-cegamento entre os discentes da mesma turma na aplicação das tarefas cognitivas.",
        "Insuficiência de validade ecológica por recrutar apenas estudantes universitários de graduação.",
        "Falta de pré-registro público das hipóteses estatísticas antes do início do semestre letivo vigente.",
        "Violação da autonomia e voluntariedade por coerção em relação de poder assimétrica sem alternativa."
      ],
      correctIndex: 3,
      explanation: "Estudantes submetidos à avaliação de um professor configuram relação de dependência/assimetria (CNS 466/2012 e 510/2016). Vincular nota ou punição acadêmica à participação vicia o consentimento livre e esclarecido."
    }
  ];
})();
