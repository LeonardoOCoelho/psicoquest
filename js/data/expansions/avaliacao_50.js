(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. PSICOMETRIA: VALIDADE, PRECISAO & NORMAS (20 Q: 7F, 7M, 6D)
  // =========================================================================
  add("ava-teoria-psicometria", [
    {
      id: "ava-teoria-psicometria-e01",
      difficulty: "facil",
      question: "Segundo os Standards da AERA, APA e NCME (2014), quantas fontes principais de evidências de validade sustentam a interpretação dos escores de um teste psicológico?",
      options: [
        "Cinco fontes: conteúdo, processo de resposta, estrutura interna, relação com variáveis externas e consequências.",
        "Três fontes fixas e independentes: validade aparente, validade estatística bruta e validade de tradução literal.",
        "Duas fontes exclusivas: concordância entre aplicadores clínicos e tamanho total da amostra normativa nacional.",
        "Quatro fontes operacionais: tempo de aplicação, formato gráfico, estabilidade mensal e aprovação editorial."
      ],
      correctIndex: 0,
      explanation: "Os Standards da AERA, APA e NCME (2014), amplamente adotados por Hutz et al. (2015) e pelo SATEPSI, abandonaram a visão fragmentada de 'tipos' estanques de validade e organizaram o conceito unitário em cinco fontes complementares de evidência. Essas fontes reúnem argumentos teóricos e empíricos específicos para o uso pretendido dos escores."
    },
    {
      id: "ava-teoria-psicometria-e02",
      difficulty: "facil",
      question: "Na Psicometria (Anastasi & Urbina), qual conceito designa o conjunto de tabelas construídas a partir de uma amostra representativa que permite situar o desempenho de um avaliando em relação a seus pares?",
      options: [
        "Padronização procedimental das instruções verbais e do cronômetro durante a sessão.",
        "Normatização, que converte escores brutos em medidas relativas como percentis ou escores padronizados.",
        "Consistência interna calculada a partir das intercorrelações entre os itens da mesma dimensão.",
        "Validade aparente baseada na impressão inicial do respondente sobre a relevância superficial do teste."
      ],
      correctIndex: 1,
      explanation: "A normatização (Anastasi & Urbina, 2000; Urbina, 2007) estabelece referenciais estatísticos derivados de uma amostra normativa comparável (idade, escolaridade, região), dando significado psicológico ao escore bruto. Diferencia-se da padronização, que trata da uniformidade de aplicação e correção."
    },
    {
      id: "ava-teoria-psicometria-e03",
      difficulty: "facil",
      question: "Em uma escala de inteligência baseada no conceito de QI de desvio (Wechsler; Anastasi & Urbina), qual é a média aritmética e o desvio-padrão convencionais da distribuição normativa?",
      options: [
        "Média igual a 50 pontos e desvio-padrão igual a 10 pontos na curva normal.",
        "Média igual a 0 pontos e desvio-padrão igual a 1 ponto na curva padronizada.",
        "Média igual a 100 pontos e desvio-padrão igual a 15 pontos na distribuição normal.",
        "Média igual a 10 pontos e desvio-padrão igual a 3 pontos para o escore composto global."
      ],
      correctIndex: 2,
      explanation: "O QI de desvio substituiu o antigo QI de razão (idade mental/idade cronológica) por uma métrica padronizada com média 100 e desvio-padrão 15 (Anastasi & Urbina, 2000). Média 50 e DP 10 caracterizam o escore T, média 0 e DP 1 o escore Z, e média 10 e DP 3 os escores ponderados de subtestes."
    },
    {
      id: "ava-teoria-psicometria-e04",
      difficulty: "facil",
      question: "Um psicólogo deseja estimar a fidedignidade de um teste de raciocínio aplicando duas versões distintas, porém equivalentes em conteúdo, dificuldade e formato, ao mesmo grupo de participantes. Esse método é denominado:",
      options: [
        "Fidedignidade por formas paralelas ou alternadas.",
        "Fidedignidade por concordância interavaliadores.",
        "Validade consequencial de impacto educacional.",
        "Normatização referenciada a critério externo."
      ],
      correctIndex: 0,
      explanation: "O método das formas paralelas ou alternadas (Pasquali, 2017; Urbina, 2007) avalia a equivalência entre duas versões distintas do mesmo instrumento, reduzindo o efeito de memorização direta dos itens presente no teste-reteste simples. Sua principal dificuldade prática é construir formas verdadeiramente equivalentes."
    },
    {
      id: "ava-teoria-psicometria-e05",
      difficulty: "facil",
      question: "Na avaliação de um teste de rastreio para depressão, o que indica a propriedade psicométrica denominada 'sensibilidade'?",
      options: [
        "A capacidade de excluir corretamente pessoas sem depressão, produzindo poucos falsos positivos.",
        "A proporção de sujeitos com depressão corretamente identificados como positivos pelo ponto de corte.",
        "A estabilidade dos escores quando a mesma escala é reaplicada após seis meses sem tratamento.",
        "O grau de empatia demonstrado pelo avaliador durante a aplicação das instruções iniciais."
      ],
      correctIndex: 1,
      explanation: "Em psicometria diagnóstica e epidemiologia clínica (Hutz et al., 2015), sensibilidade é a taxa de verdadeiros positivos (identificar corretamente quem possui a condição), enquanto especificidade é a taxa de verdadeiros negativos (identificar corretamente quem não possui a condição). Instrumentos de triagem geralmente priorizam alta sensibilidade."
    },
    {
      id: "ava-teoria-psicometria-e06",
      difficulty: "facil",
      question: "Em contrapartida à sensibilidade, o que expressa a 'especificidade' de um ponto de corte diagnóstico em uma escala clínica padronizada?",
      options: [
        "A probabilidade de o teste gerar um resultado positivo entre pessoas que possuem o transtorno avaliado.",
        "A quantidade total de itens específicos necessários para alcançar consistência interna superior a 0,80.",
        "A proporção de indivíduos sem a condição avaliada corretamente classificados como negativos pelo teste.",
        "A facilidade de aplicação coletiva do instrumento em ambientes escolares e organizacionais amplos."
      ],
      correctIndex: 2,
      explanation: "A especificidade mensura a capacidade do teste de identificar corretamente os casos sem a condição (verdadeiros negativos), minimizando falsos positivos (Urbina, 2007). Em geral, elevar o ponto de corte aumenta a especificidade e reduz a sensibilidade, exigindo equilíbrio conforme o objetivo clínico."
    },
    {
      id: "ava-teoria-psicometria-e07",
      difficulty: "facil",
      question: "O que significa a afirmação de que os percentis constituem uma escala de medida de nível ordinal, e não intervalar?",
      options: [
        "Que o percentil 50 representa sempre ausência completa do atributo avaliado pelo instrumento.",
        "Que os percentis só podem ser calculados em amostras com menos de cem participantes avaliados.",
        "Que percentis não permitem saber se um sujeito ficou acima ou abaixo da mediana normativa.",
        "Que diferenças iguais em percentis não correspondem a distâncias iguais em escores brutos ao longo da curva."
      ],
      correctIndex: 3,
      explanation: "Na distribuição normal, há grande concentração de casos próximos à média; portanto, a diferença real entre os percentis 50 e 60 é muito menor em unidades de traço do que entre os percentis 89 e 99 (Anastasi & Urbina, 2000). Por serem ordinais, percentis não devem ser somados ou submetidos a médias aritméticas diretas."
    },
    {
      id: "ava-teoria-psicometria-e08",
      difficulty: "medio",
      question: "Para investigar evidências de validade baseadas no 'processo de resposta' (AERA/APA/NCME, 2014) em um teste de resolução de problemas lógicos, qual procedimento empírico é o mais diretamente indicado?",
      options: [
        "Aplicar protocolos de pensar em voz alta (think-aloud) e rastreamento ocular para verificar as estratégias cognitivas usadas.",
        "Calcular o coeficiente alfa de Cronbach sobre o escore total da amostra normativa de validação nacional.",
        "Correlacionar o escore final do teste com a renda familiar mensal e a região geográfica dos participantes.",
        "Comparar as tabelas percentílicas obtidas na capital com as tabelas coletadas em municípios do interior."
      ],
      correctIndex: 0,
      explanation: "As evidências baseadas no processo de resposta (AERA/APA/NCME, 2014; Primi, Muniz & Nunes, 2009) verificam se os mecanismos psicológicos efetivamente acionados pelos examinandos correspondem ao construto teórico proposto. Entrevistas cognitivas, protocolos verbais (think-aloud) e análise de tempos de resposta são métodos clássicos dessa fonte."
    },
    {
      id: "ava-teoria-psicometria-e09",
      difficulty: "medio",
      question: "Ao dividir um teste único de 60 itens em duas metades (itens pares e itens ímpares) para estimar fidedignidade em uma única aplicação, por que se aplica a fórmula de profecia de Spearman-Brown?",
      options: [
        "Para converter automaticamente os escores brutos das metades em escores padronizados de QI de desvio.",
        "Para corrigir a subestimação da precisão causada pelo fato de cada metade conter apenas metade dos itens.",
        "Para eliminar eventuais vieses culturais entre diferentes regiões socioeconômicas da amostra piloto.",
        "Para testar se o instrumento possui validade preditiva longitudinal após o intervalo de doze meses."
      ],
      correctIndex: 1,
      explanation: "No método das duas metades (split-half), correlacionar apenas 30 itens com 30 itens estima a precisão de um teste de tamanho reduzido pela metade (Pasquali, 2017; Urbina, 2007). A fórmula de Spearman-Brown projeta qual seria a fidedignidade do instrumento completo de 60 itens."
    },
    {
      id: "ava-teoria-psicometria-e10",
      difficulty: "medio",
      question: "Um pesquisador avalia um teste de conhecimento com 40 itens dicotômicos (certo = 1; errado = 0) e deseja calcular sua consistência interna. Qual coeficiente clássico é matematicamente equivalente ao alfa de Cronbach para itens dicotômicos?",
      options: [
        "Coeficiente Kappa ponderado de Cohen.",
        "Coeficiente de correlação intraclasse (ICC).",
        "Fórmula 20 de Kuder-Richardson (KR-20).",
        "Índice de validade de conteúdo (IVC)."
      ],
      correctIndex: 2,
      explanation: "A fórmula KR-20 (Kuder-Richardson 20) calcula a consistência interna especificamente para itens dicotômicos, sendo o caso particular a partir do qual Lee Cronbach generalizou o coeficiente alfa para itens politômicos (Anastasi & Urbina, 2000; Pasquali, 2017). Já Kappa e ICC estimam concordância entre avaliadores."
    },
    {
      id: "ava-teoria-psicometria-e11",
      difficulty: "medio",
      question: "Qual distinção diferencia a 'validade concorrente' da 'validade preditiva', ambas pertencentes às evidências baseadas na relação com variáveis externas (AERA/APA/NCME, 2014)?",
      options: [
        "A concorrente usa análise de juízes; a preditiva usa análise fatorial exploratória da estrutura interna.",
        "A concorrente associa escores a um critério externo medido no mesmo momento; a preditiva a um desfecho futuro.",
        "A concorrente aplica-se somente a testes projetivos; a preditiva aplica-se apenas a escalas de autorrelato.",
        "A concorrente mede a estabilidade temporal do teste; a preditiva mede a equivalência entre formas paralelas."
      ],
      correctIndex: 1,
      explanation: "Nas evidências baseadas na relação com critérios externos (Urbina, 2007; Hutz et al., 2015), a validade concorrente correlaciona o teste a um critério já disponível (ex.: diagnóstico clínico atual), enquanto a preditiva avalia a capacidade de antecipar um critério posterior (ex.: desempenho ocupacional após um ano)."
    },
    {
      id: "ava-teoria-psicometria-e12",
      difficulty: "medio",
      question: "Em um estudo de normatização de um teste cognitivo para adultos universitários, 78% dos participantes atingiram a pontuação máxima possível da escala. Que fenômeno psicométrico ocorreu e qual sua consequência?",
      options: [
        "Efeito de chão (floor effect), impossibilitando distinguir os níveis de desempenho na extremidade inferior.",
        "Restrição de variância por erro aleatório puro, que eleva artificialmente a discriminação nos níveis altos.",
        "Efeito de teto (ceiling effect), reduzindo a variabilidade e impedindo discriminar quem possui níveis mais altos.",
        "Validade convergente excessiva, demonstrando que o instrumento mede o traço com erro padrão nulo."
      ],
      correctIndex: 2,
      explanation: "O efeito de teto ocorre quando os itens são fáceis demais para a população-alvo, concentrando escores no limite superior da escala (Anastasi & Urbina, 2000). Isso comprime a variância, rebaixa estimativas de correlação e impede diferenciar indivíduos de alto e altíssimo desempenho."
    },
    {
      id: "ava-teoria-psicometria-e13",
      difficulty: "medio",
      question: "Na interpretação de testes educacionais e clínicos, qual é a diferença conceitual entre 'interpretação referenciada à norma' e 'interpretação referenciada a critério'?",
      options: [
        "A referenciada à norma compara o sujeito a um grupo de pares; a referenciada a critério compara a um padrão de domínio.",
        "A referenciada à norma dispensa padronização de aplicação; a referenciada a critério exige percentis nacionais.",
        "A referenciada à norma é exclusiva de testes qualitativos; a referenciada a critério é exclusiva de testes de QI.",
        "A referenciada a critério proíbe pontos de corte objetivos; a referenciada à norma define metas pedagógicas fixas."
      ],
      correctIndex: 0,
      explanation: "Na interpretação referenciada à norma (norm-referenced), o sentido do escore provém da posição relativa frente ao grupo normativo (ex.: percentil 75). Na referenciada a critério (criterion-referenced), avalia-se se o sujeito atingiu um domínio ou padrão pré-estabelecido (ex.: domínio de leitura mínima; Anastasi & Urbina, 2000)."
    },
    {
      id: "ava-teoria-psicometria-e14",
      difficulty: "medio",
      question: "Em uma curva normal padronizada, qual relação matemática define o Erro Padrão de Medida (EPM) de um teste na Teoria Clássica, conhecendo-se o desvio-padrão dos escores (DP) e o coeficiente de fidedignidade (r)?",
      options: [
        "EPM = DP × r, indicando que quanto maior a fidedignidade, maior será a amplitude do erro de medida.",
        "EPM = DP / (1 − r), mostrando que o erro cresce linearmente conforme aumenta o número de itens do teste.",
        "EPM = r × √DP, sendo independente da escala métrica em que os escores do instrumento são expressos.",
        "EPM = DP × √(1 − r), evidenciando que quanto maior a fidedignidade, menor o erro padrão em torno do escore."
      ],
      correctIndex: 3,
      explanation: "A fórmula clássica EPM = DP × √(1 − r) (Anastasi & Urbina, 2000; Pasquali, 2017) mostra que, quando r se aproxima de 1,00, o termo (1 − r) tende a zero e o EPM diminui. Com o EPM, constroem-se intervalos de confiança (ex.: escore ± 1,96 × EPM para 95%) para interpretar resultados sem ilusão de precisão pontual."
    },
    {
      id: "ava-teoria-psicometria-e15",
      difficulty: "dificil",
      question: "Por que a literatura psicométrica contemporânea (McDonald, 1999; Dunn, Baguley & Brunsden, 2014; Hutz et al., 2015) recomenda reportar o coeficiente ômega de McDonald (ω) em vez de depender exclusivamente do alfa de Cronbach (α)?",
      options: [
        "Porque o alfa subestima a precisão apenas quando o teste possui erros correlacionados entre itens semanticamente repetitivos.",
        "Porque o alfa de Cronbach não pode ser calculado em escalas Likert de cinco pontos, aplicando-se apenas a itens dicotômicos.",
        "Porque o ômega de McDonald elimina a necessidade de testar a dimensionalidade do instrumento via análise fatorial.",
        "Porque o alfa exige pressuposto de tau-equivalência (cargas fatoriais iguais), frequentemente violado, podendo enviesar a estimativa."
      ],
      correctIndex: 3,
      explanation: "O alfa de Cronbach assume essencialmente tau-equivalência (todas as cargas fatoriais iguais) e ausência de erros correlacionados; quando esses pressupostos falham — o que é comum em dados psicológicos — o alfa pode subestimar ou superestimar a precisão real. O ômega de McDonald baseia-se em modelo fatorial congenérico, oferecendo estimativa mais robusta."
    },
    {
      id: "ava-teoria-psicometria-e16",
      difficulty: "dificil",
      question: "Na avaliação da acurácia diagnóstica de uma escala de rastreio cognitivo por meio da Curva ROC (Receiver Operating Characteristic), o que representa uma Área Sob a Curva (AUC) igual a 0,50?",
      options: [
        "Acurácia diagnóstica excelente, equivalente a uma especificidade de 95% com taxa mínima de falsos negativos.",
        "Desempenho discriminativo equivalente ao acaso (jogar uma moeda), indicando ausência de poder classificatório.",
        "Indicação de que exatamente metade dos itens do instrumento apresenta funcionamento diferencial por escolaridade.",
        "Consistência interna limítrofe que exige dobrar o número de itens pela equação de profecia de Spearman-Brown."
      ],
      correctIndex: 1,
      explanation: "A Curva ROC plota sensibilidade (eixo Y) contra 1 − especificidade (eixo X) ao longo de todos os possíveis pontos de corte. Uma AUC de 1,00 indica discriminação perfeita, enquanto AUC = 0,50 corresponde à diagonal do acaso, mostrando que o teste não separa casos de não casos melhor que um sorteio aleatório."
    },
    {
      id: "ava-teoria-psicometria-e17",
      difficulty: "dificil",
      question: "Um teste de triagem para um transtorno neurológico raro (prevalência de 1% na população) possui sensibilidade de 90% e especificidade de 90%. Ao aplicá-lo em rastreio populacional amplo, o que ocorrerá com o Valor Preditivo Positivo (VPP)?",
      options: [
        "O VPP será exatamente igual a 90%, pois depende exclusivamente da sensibilidade intrínseca do instrumento.",
        "O VPP ultrapassará 95% devido à combinação sinérgica de alta sensibilidade e alta especificidade.",
        "O VPP será surpreendentemente baixo (em torno de 8%), pois a baixa prevalência gera muitos falsos positivos.",
        "O VPP não pode ser afetado pela prevalência populacional desde que a fidedignidade teste-reteste exceda 0,85."
      ],
      correctIndex: 2,
      explanation: "Enquanto sensibilidade e especificidade são propriedades do teste, os Valores Preditivos (VPP e VPN) dependem criticamente da taxa base (prevalência). Em 1.000 pessoas com prevalência de 1% (10 casos e 990 não casos), 90% de sensibilidade detectam 9 verdadeiros positivos, mas 10% de falsos positivos entre 990 geram 99 falsos positivos — logo, VPP = 9 / (9 + 99) ≈ 8,3%."
    },
    {
      id: "ava-teoria-psicometria-e18",
      difficulty: "dificil",
      question: "Em um estudo de validade preditiva para seleção de pilotos, apenas os candidatos com escores altíssimos no teste cognitivo foram contratados e tiveram seu desempenho no trabalho avaliado. Que artefato estatístico tende a ocorrer na correlação calculada?",
      options: [
        "Inflação artificial da validade devido ao aumento da heterogeneidade da amostra selecionada.",
        "Eliminação completa do erro padrão de medida nos escores dos candidatos aprovados na triagem.",
        "Inversão do sinal da correlação por violação da independência local dos itens do instrumento.",
        "Restrição de amplitude (range restriction), que atenua e subestima a correlação real entre o teste e o critério."
      ],
      correctIndex: 3,
      explanation: "Quando apenas uma faixa estreita dos escores é observada no critério (restrição de amplitude), a variância do preditor diminui drasticamente, atenuando a correlação observada entre teste e critério (Anastasi & Urbina, 2000; Thorndike). Existem fórmulas de correção para restrição de amplitude quando se conhece o desvio-padrão da população irrestrita."
    },
    {
      id: "ava-teoria-psicometria-e19",
      difficulty: "dificil",
      question: "Na psicometria clássica, se o Teste X tem fidedignidade de 0,64 e o critério Y tem fidedignidade de 0,81, qual é o limite teórico máximo (teto de atenuação) para a correlação observada entre X e Y?",
      options: [
        "Exatamente 1,00, pois erros aleatórios de medida se anulam mutuamente no cálculo do coeficiente de Pearson.",
        "Aproximadamente 0,52, correspondente ao produto direto das duas fidedignidades (0,64 × 0,81).",
        "Aproximadamente 0,90, definido exclusivamente pela raiz quadrada da fidedignidade do critério mais preciso.",
        "Exatamente 0,72, correspondente à raiz quadrada do produto das duas fidedignidades (√(0,64 × 0,81))."
      ],
      correctIndex: 3,
      explanation: "O teorema da atenuação de Spearman demonstra que o erro aleatório de medida impõe um teto à correlação observada: r_xy ≤ √(r_xx × r_yy). Logo, √(0,64 × 0,81) = 0,8 × 0,9 = 0,72 (Pasquali, 2017; Urbina, 2007). Isso ilustra matematicamente por que a fidedignidade restringe a validade empírica observável."
    },
    {
      id: "ava-teoria-psicometria-e20",
      difficulty: "dificil",
      question: "Um teste de atenção de velocidade pura (todos os itens são muito fáceis, com limite rígido de tempo) tem sua precisão estimada pelo método das duas metades (pares vs. ímpares) em uma única aplicação. Por que esse procedimento é metodologicamente falho?",
      options: [
        "Porque em testes de velocidade a consistência interna superestima artificialmente a fidedignidade, exigindo teste-reteste ou formas paralelas.",
        "Porque em testes de velocidade o alfa de Cronbach resulta sempre em valores negativos abaixo de zero.",
        "Porque itens fáceis impedem o cálculo de percentis normativos estratificados por faixa etária.",
        "Porque a fórmula de Spearman-Brown só pode ser aplicada em testes de personalidade do tipo Likert."
      ],
      correctIndex: 0,
      explanation: "Em testes puros de velocidade (speed tests), os sujeitos acertam quase tudo até o ponto onde o tempo acaba; assim, o número de acertos pares e ímpares será quase idêntico, inflando artificialmente a correlação duas metades ou alfa próximo a 1,00 (Anastasi & Urbina, 2000; Urbina, 2007). A precisão real exige duas administrações separadas (teste-reteste ou formas paralelas)."
    }
  ]);

  // =========================================================================
  // 2. TCT VS. TRI & CONSTRUCAO DE TESTES (32 Q: 11F, 11M, 10D)
  // =========================================================================
  add("ava-teoria-tri-tct", [
    {
      id: "ava-teoria-tri-tct-e01",
      difficulty: "facil",
      question: "Na Teoria Clássica dos Testes (TCT), como é calculado o índice clássico de dificuldade (p) de um item dicotômico de raciocínio?",
      options: [
        "Pela proporção de respondentes da amostra que acertaram o item (variando de 0,00 a 1,00).",
        "Pela correlação negativa entre o tempo de resposta e a escolaridade média dos participantes.",
        "Pelo ponto de inflexão logístico da curva característica na métrica padronizada de theta.",
        "Pela diferença entre o maior e o menor escore bruto obtido no teste completo pela turma."
      ],
      correctIndex: 0,
      explanation: "Na TCT (Pasquali, 2017; Anastasi & Urbina, 2000), o índice de dificuldade 'p' é a proporção de acertos: paradoxalmente, quanto maior o valor de 'p' (ex.: 0,90), mais fácil é o item, e quanto menor (ex.: 0,15), mais difícil. Na TRI, ao contrário, valores maiores de 'b' indicam itens mais difíceis."
    },
    {
      id: "ava-teoria-tri-tct-e02",
      difficulty: "facil",
      question: "No modelo logístico de 1 parâmetro (1PL ou modelo de Rasch) da Teoria de Resposta ao Item (TRI), qual parâmetro varia livremente entre os diferentes itens do teste?",
      options: [
        "Apenas o parâmetro de acerto ao acaso (c), assumindo dificuldade igual para todos os itens.",
        "Apenas o parâmetro de dificuldade ou localização (b), assumindo discriminação constante e chute nulo.",
        "Simultaneamente os parâmetros de discriminação (a), dificuldade (b) e assíntota superior de fadiga.",
        "Apenas a inclinação individual de cada item (a), fixando todas as dificuldades na média zero."
      ],
      correctIndex: 1,
      explanation: "O modelo de Rasch / 1PL (Pasquali, 2017) modela a probabilidade de acerto exclusivamente em função da diferença entre a habilidade do sujeito (θ) e a dificuldade do item (b), mantendo a discriminação constante entre itens e desconsiderando o parâmetro de chute (c = 0)."
    },
    {
      id: "ava-teoria-tri-tct-e03",
      difficulty: "facil",
      question: "Na representação gráfica da Teoria de Resposta ao Item (TRI), o que descreve a Curva Característica do Item (CCI)?",
      options: [
        "A distribuição de frequências das idades dos participantes que compõem a amostra normativa.",
        "A queda progressiva do rendimento cognitivo do examinando ao longo dos minutos finais da prova.",
        "A relação crescente entre o nível de traço latente (theta) e a probabilidade de acerto ou endosso do item.",
        "O histograma dos escores brutos totais convertidos diretamente em notas escolares de zero a dez."
      ],
      correctIndex: 2,
      explanation: "A Curva Característica do Item (CCI) é uma curva sigmoide (em formato de 'S') que expressa a probabilidade de uma resposta positiva/correta ao item em função de cada valor contínuo do traço latente θ (Pasquali, 2017; Andrade, Tavares & Valle, 2000). Sua posição horizontal reflete 'b' e sua inclinação central reflete 'a'."
    },
    {
      id: "ava-teoria-tri-tct-e04",
      difficulty: "facil",
      question: "No modelo de construção de instrumentos de Luiz Pasquali, em que consiste a 'definição constitutiva' de um construto psicológico?",
      options: [
        "Na formulação conceitual e teórica do construto em termos de outros conceitos da teoria psicológica.",
        "Na lista final de comportamentos observáveis e itens redigidos para a aplicação em sala de coleta.",
        "No cálculo dos escores fatoriais padronizados após a aplicação piloto em amostra representativa.",
        "Na escolha do formato de folha de respostas e do tempo limite cronometrado de administração."
      ],
      correctIndex: 0,
      explanation: "No polo teórico de Pasquali (2010; 2017), primeiro delimita-se a definição constitutiva (o conceito teórico abstrato situado na rede nomológica da área) e, em seguida, a definição operacional, que traduz esse conceito em comportamentos concretos e itens observáveis."
    },
    {
      id: "ava-teoria-tri-tct-e05",
      difficulty: "facil",
      question: "Ainda no polo teórico de Pasquali, qual é a finalidade específica da 'análise semântica' realizada antes da coleta empírica ampla?",
      options: [
        "Substituir o comitê de doutores especialistas na verificação da pertinência teórica dos fatores.",
        "Traduzir o instrumento do português brasileiro para o inglês visando publicação internacional.",
        "Calcular o índice de ajuste confirmatório RMSEA e os parâmetros logísticos de discriminação.",
        "Verificar se os itens e instruções são compreensíveis para o estrato de menor escolaridade da população-alvo."
      ],
      correctIndex: 3,
      explanation: "A análise semântica (Pasquali, 2010) avalia a inteligibilidade dos itens junto a pequenos grupos do público-alvo — especialmente o estrato mais baixo de habilidade/escolaridade — para garantir que falhas de leitura não gerem erro de medida, e também junto ao estrato mais alto para evitar itens infantis ou pouco sofisticados."
    },
    {
      id: "ava-teoria-tri-tct-e06",
      difficulty: "facil",
      question: "Durante a redação de itens para um inventário psicológico, um autor escreve: 'Sinto-me ansioso em festas e durmo mal aos domingos'. Qual critério de Pasquali esse enunciado viola frontalmente?",
      options: [
        "Critério da variedade lexical, pois utiliza palavras excessivamente raras e técnicas.",
        "Critério da simplicidade, pois reúne duas ideias distintas (item duplo) em uma única frase.",
        "Critério da modalidade, pois emprega advérbios extremos como 'sempre' ou 'nunca'.",
        "Critério da credibilidade, pois aborda temas inverossímeis para participantes adultos."
      ],
      correctIndex: 1,
      explanation: "O critério da simplicidade (Pasquali, 2010) exige que cada item expresse uma única ideia. Itens duplos (double-barreled) geram ambiguidade insolúvel: quem sente ansiedade em festas, mas dorme bem aos domingos, não sabe se concorda ou discorda da afirmação."
    },
    {
      id: "ava-teoria-tri-tct-e07",
      difficulty: "facil",
      question: "Nas diretrizes da International Test Commission (ITC) e de Borsa, Damásio & Bandeira (2012) para adaptação transcultural de testes, qual é a primeira etapa técnica após obter autorização dos autores originais?",
      options: [
        "A publicação imediata de tabelas normativas brasileiras usando os pontos de corte do manual estrangeiro.",
        "A aplicação da versão original em inglês em estudantes universitários brasileiros bilíngues.",
        "A tradução independente do instrumento para o idioma-alvo por, no mínimo, dois tradutores bilíngues.",
        "A execução da análise fatorial confirmatória para eliminar itens com baixa carga fatorial."
      ],
      correctIndex: 2,
      explanation: "Segundo Borsa, Damásio & Bandeira (2012) e as diretrizes da ITC, a adaptação inicia-se com pelo menos duas traduções independentes para o idioma-alvo (por profissionais com perfis distintos, um ligado ao construto e outro ao uso cotidiano da língua), seguidas de síntese, avaliação por juízes, público-alvo, retrotradução e estudo-piloto."
    },
    {
      id: "ava-teoria-tri-tct-e08",
      difficulty: "facil",
      question: "Na Teoria Clássica dos Testes (TCT), o que avalia o 'índice de discriminação' (D ou correlação item-total) de um item?",
      options: [
        "O nível de preconceito cultural existente no vocabulário escolhido pelo autor do instrumento.",
        "O percentual de participantes que deixaram o item em branco por falta de tempo na aplicação.",
        "A capacidade do item de distinguir respondentes com altos escores totais daqueles com baixos escores totais.",
        "A concordância entre dois juízes sobre a pertinência teórica do enunciado antes da coleta."
      ],
      correctIndex: 2,
      explanation: "Na TCT, a discriminação do item indica o quanto ele separa pessoas com maior nível do atributo daquelas com menor nível — estimada pela diferença de acertos entre grupos extremos (27% superiores vs. 27% inferiores) ou pela correlação ponto-bisserial entre o item e o escore total corrigido (Pasquali, 2017)."
    },
    {
      id: "ava-teoria-tri-tct-e09",
      difficulty: "facil",
      question: "Qual diferença operacional caracteriza o modelo logístico de 2 parâmetros (2PL) da TRI em relação ao modelo de 1 parâmetro (1PL/Rasch)?",
      options: [
        "O modelo 2PL acrescenta o parâmetro de acerto ao acaso (c) e remove o parâmetro de dificuldade (b).",
        "O modelo 2PL substitui a métrica contínua de theta pela contagem simples de escores brutos.",
        "O modelo 2PL aplica-se exclusivamente a escalas projetivas gráficas sem pontuação objetiva.",
        "O modelo 2PL estima tanto a dificuldade (b) quanto a discriminação individual (a) de cada item."
      ],
      correctIndex: 3,
      explanation: "Enquanto o modelo 1PL/Rasch assume discriminação igual para todos os itens (curvas paralelas), o modelo 2PL (Birnbaum) permite que cada item tenha sua própria inclinação/discriminação (a) além da localização (b), permitindo que curvas características se cruzem."
    },
    {
      id: "ava-teoria-tri-tct-e10",
      difficulty: "facil",
      question: "Na Análise Fatorial, o que indica a 'carga fatorial' (factor loading) de um item em determinado fator?",
      options: [
        "O tempo médio em segundos necessário para que um participante leia e responda ao item.",
        "A magnitude da correlação ou saturação entre o item observado e o fator latente subjacente.",
        "O número mínimo de participantes exigidos para validar a versão adaptada do instrumento.",
        "A diferença média entre as pontuações obtidas por homens e mulheres no mesmo questionário."
      ],
      correctIndex: 1,
      explanation: "A carga fatorial expressa quão fortemente um item representa (satura em) uma dimensão latente (Damásio, 2012; Pasquali, 2017). Cargas elevadas (geralmente acima de 0,30 ou 0,40) indicam boa representatividade comportamental do fator, enquanto cargas cruzadas altas sugerem ambiguidade do item."
    },
    {
      id: "ava-teoria-tri-tct-e11",
      difficulty: "facil",
      question: "Qual critério de elaboração de itens de Pasquali recomenda evitar expressões absolutas como 'sempre', 'nunca' ou 'totalmente' em inventários de atitudes ou personalidade?",
      options: [
        "Critério da amplitude conceitual.",
        "Critério da precisão numérica.",
        "Critério da modalidade ou moderação.",
        "Critério da tipicidade gramatical."
      ],
      correctIndex: 2,
      explanation: "O critério da modalidade (Pasquali, 2010) alerta para evitar termos extremos ('sempre', 'jamais', 'absolutamente') em frases declarativas, pois quase todos os respondentes tendem a discordar de extremos rígidos, reduzindo a variância e o poder discriminativo do item."
    },
    {
      id: "ava-teoria-tri-tct-e12",
      difficulty: "medio",
      question: "No modelo logístico de 3 parâmetros (3PL) da TRI, se um item apresenta parâmetro c = 0,25, qual será a probabilidade de acerto para um examinando cujo nível de habilidade (theta) seja exatamente igual à dificuldade do item (theta = b)?",
      options: [
        "Exatamente 50%, pois o ponto de inflexão independe da assíntota inferior do modelo.",
        "Exatamente 25%, igualando-se à probabilidade basal de acerto ao acaso.",
        "Exatamente 62,5%, correspondendo ao ponto médio entre c (0,25) e 1,00.",
        "Exatamente 75%, resultante da soma direta de 50% com o valor do parâmetro c."
      ],
      correctIndex: 2,
      explanation: "Nos modelos 1PL e 2PL (c = 0), quando θ = b a probabilidade de acerto é 0,50. No modelo 3PL, a fórmula P(θ = b) = c + (1 − c) × 0,5 = (1 + c) / 2; logo, para c = 0,25, tem-se (1 + 0,25) / 2 = 0,625 (62,5%), o ponto de inclinação máxima da CCI (Pasquali, 2017)."
    },
    {
      id: "ava-teoria-tri-tct-e13",
      difficulty: "medio",
      question: "Um psicometrista deseja modelar pela TRI um inventário de personalidade com respostas ordenadas em escala Likert de 5 pontos (de 'discordo totalmente' a 'concordo totalmente'). Qual família de modelos da TRI é adequada?",
      options: [
        "Modelos dicotômicos 1PL ou 3PL aplicados diretamente sobre as cinco categorias sem agrupamento.",
        "Modelos binários de correção de chute aleatório desenvolvidos para provas de múltipla escolha.",
        "Exclusivamente a fórmula KR-20, pois a TRI não admite escalas politômicas de personalidade.",
        "Modelos politômicos para respostas graduadas, como o GRM (Samejima) ou o GPCM (Muraki)."
      ],
      correctIndex: 3,
      explanation: "Para itens politômicos ordenados (como escalas Likert), empregam-se modelos específicos da TRI: Modelo de Resposta Graduada (GRM, Samejima), Modelo de Créditos Parciais Generalizado (GPCM, Muraki) ou Modelo de Escala Graduada (RSM, Andrich), que estimam limiares (thresholds) entre categorias adjacentes."
    },
    {
      id: "ava-teoria-tri-tct-e14",
      difficulty: "medio",
      question: "Na Análise Fatorial Exploratória (AFE) de constructos psicológicos cujas dimensões teoricamente se correlacionam (como fatores de ansiedade e depressão), qual tipo de rotação fatorial é metodologicamente mais adequado?",
      options: [
        "Rotação ortogonal (ex.: Varimax), porque impõe matematicamente correlação zero entre todos os fatores.",
        "Rotação oblíqua (ex.: Promax ou Oblimin), porque permite que os fatores se correlacionem entre si.",
        "Ausência total de rotação, mantendo sempre a solução inicial de componentes principais sem interpretação.",
        "Rotação determinística fixa que iguala a variância explicada por todos os fatores extraídos."
      ],
      correctIndex: 1,
      explanation: "Conforme Damásio (2012) e Costello & Osborne (2005), fenômenos psicológicos raramente são completamente ortogonais (independentes). A rotação oblíqua (Oblimin, Promax, Geomin) permite correlação realista entre fatores — e, se os fatores forem de fato independentes, a própria solução oblíqua revelará correlação próxima de zero."
    },
    {
      id: "ava-teoria-tri-tct-e15",
      difficulty: "medio",
      question: "Por que a literatura psicométrica recente (Damásio, 2012; Timmerman & Lorenzo-Seva) recomenda a 'Análise Paralela' (de Horn) em substituição ao critério clássico de Kaiser (autovalor > 1) para decidir o número de fatores na AFE?",
      options: [
        "Porque o critério de Kaiser frequentemente superestima o número de fatores retidos por capitalizar no erro amostral.",
        "Porque a Análise Paralela exige amostras menores que vinte sujeitos e dispensa matriz de correlação.",
        "Porque o critério de Kaiser só funciona em análises confirmatórias com variáveis perfeitamente contínuas.",
        "Porque a Análise Paralela fixa automaticamente a solução em dois fatores independentemente dos dados."
      ],
      correctIndex: 0,
      explanation: "O critério de Kaiser (eigenvalue > 1) é sabidamente impreciso e tende a extrair fatores espúrios demais. A Análise Paralela compara os autovalores reais com autovalores gerados a partir de matrizes aleatórias simuladas (ou permutadas) de mesma dimensão, retendo apenas fatores que superam o acaso."
    },
    {
      id: "ava-teoria-tri-tct-e16",
      difficulty: "medio",
      question: "Na Análise Fatorial Confirmatória (AFC), quais valores dos índices de ajuste CFI, TLI e RMSEA costumam indicar um bom ajuste do modelo teórico aos dados empíricos (Hu & Bentler; Brown)?",
      options: [
        "CFI e TLI abaixo de 0,50, acompanhados de RMSEA superior a 0,25.",
        "CFI próximo de 0,05, TLI negativo e RMSEA superior a 0,95 para confirmar baixa discrepância.",
        "CFI e TLI iguais ou superiores a 0,95 (ou > 0,90 aceitável) e RMSEA igual ou inferior a 0,06 (ou < 0,08).",
        "Apenas o teste de qui-quadrado não significativo em amostras de dez mil participantes, ignorando demais índices."
      ],
      correctIndex: 2,
      explanation: "Na AFC (Hu & Bentler, 1999; Brown, 2015), índices incrementais (CFI e TLI) próximos ou acima de 0,95 e índices de erro de aproximação (RMSEA e SRMR) abaixo de 0,06–0,08 sustentam o ajuste do modelo. Como o qui-quadrado é muito sensível a amostras grandes, recomenda-se avaliar múltiplos índices em conjunto."
    },
    {
      id: "ava-teoria-tri-tct-e17",
      difficulty: "medio",
      question: "Em uma Testagem Adaptativa Computadorizada (CAT) fundamentada na TRI, quais são os três componentes algorítmicos centrais que regulam o fluxo de aplicação após a calibração do banco de itens?",
      options: [
        "Regra de sorteio aleatório simples, soma de escores brutos e classificação fixa por percentil.",
        "Regra de início (primeiro item), regra de seleção/atualização de theta (máxima informação) e critério de parada.",
        "Regra de retrotradução automática, validação por juízes em tempo real e correção por curva ROC.",
        "Regra de tempo fixo por questão, aplicação obrigatória de todos os itens e cálculo de alfa de Cronbach."
      ],
      correctIndex: 1,
      explanation: "Um sistema CAT operacionaliza-se sobre um banco de itens calibrados via TRI e executa iterativamente: (1) critério de início (geralmente θ inicial = 0), (2) regra de seleção do item mais informativo no θ estimado atual (com controle de exposição), reestimando θ a cada resposta, e (3) regra de parada (erro padrão mínimo atingido ou limite máximo de itens)."
    },
    {
      id: "ava-teoria-tri-tct-e18",
      difficulty: "medio",
      question: "No processo de adaptação transcultural (Borsa, Damásio & Bandeira, 2012; Herdman et al.), o que distingue a 'equivalência idiomática' da 'equivalência experiencial'?",
      options: [
        "A idiomática adapta expressões coloquiais/coloquialismos sem tradução literal; a experiencial verifica se a situação existe na cultura-alvo.",
        "A idiomática compara as médias estatísticas entre países; a experiencial exige que todos os participantes falem dois idiomas.",
        "A idiomática aplica-se apenas a testes não verbais; a experiencial aplica-se exclusivamente a inventários infantis.",
        "Ambas significam traduzir palavra por palavra preservando exatamente a ordem sintática do idioma original."
      ],
      correctIndex: 0,
      explanation: "Na adaptação transcultural, a equivalência idiomática busca correspondentes naturais para gírias e expressões figuradas (ex.: 'feeling blue'), enquanto a equivalência experiencial substitui situações ou objetos estranhos ao cotidiano local (ex.: 'esquiar na neve' em um país tropical) por atividades funcionalmente equivalentes."
    },
    {
      id: "ava-teoria-tri-tct-e19",
      difficulty: "medio",
      question: "Qual recurso da TRI permite que diferentes cadernos de prova (como edições anuais do ENEM) com itens distintos produzam pontuações diretamente comparáveis na mesma escala métrica?",
      options: [
        "Aplicação do mesmo teste exato todos os anos para garantir estabilidade teste-reteste.",
        "Uso exclusivo de questões dissertativas corrigidas por um único avaliador treinado.",
        "Conversão independente de cada prova em percentis anuais sem nenhum item compartilhado.",
        "Equalização (equating) por meio de itens comuns (itens-âncora) calibrados na mesma métrica de theta."
      ],
      correctIndex: 3,
      explanation: "Graças à invariância dos parâmetros na TRI, a presença de um conjunto de itens comuns (itens-âncora) entre diferentes cadernos ou edições permite colocar todos os itens e examinandos na mesma escala de proficiência (equalização/equating), viabilizando comparações longitudinais válidas (Andrade, Tavares & Valle, 2000)."
    },
    {
      id: "ava-teoria-tri-tct-e20",
      difficulty: "medio",
      question: "Na análise de itens sob a Teoria Clássica dos Testes (TCT), por que se deve calcular a 'correlação item-total corrigida' em vez da correlação simples do item com o escore total?",
      options: [
        "Porque incluir o próprio item no escore total inflaciona artificialmente a correlação (contaminação item-total), sobretudo em escalas curtas.",
        "Porque a correlação simples só pode ser calculada quando o instrumento possui mais de duzentos itens dicotômicos.",
        "Porque a correlação item-total corrigida substitui integralmente a análise fatorial na verificação da dimensionalidade.",
        "Porque a correlação simples gera valores sempre negativos para itens redigidos na direção direta do construto."
      ],
      correctIndex: 0,
      explanation: "Como o item integra a soma total, correlacioná-lo diretamente com o escore total inclui a variância do próprio item consigo mesmo (correlação espúria parte-todo), inflando artificialmente a discriminação — efeito particularmente severo em testes curtos. A correlação item-total corrigida correlaciona o item com a soma de todos os demais itens."
    },
    {
      id: "ava-teoria-tri-tct-e21",
      difficulty: "medio",
      question: "No polo teórico de Pasquali (2010), ao avaliar o acordo entre juízes especialistas sobre a pertinência teórica e clareza dos itens construídos, qual indicador quantitativo é amplamente empregado na psicometria brasileira?",
      options: [
        "Coeficiente de Validade de Conteúdo (CVC, Hernández-Nieto) ou Índice de Validade de Conteúdo (IVC).",
        "Índice de erro quadrático médio de aproximação (RMSEA) obtido por equações estruturais.",
        "Coeficiente de determinação ajustado (R²) de regressão múltipla preditiva longitudinal.",
        "Função de informação máxima (FIM) derivada da inclinação logística de três parâmetros."
      ],
      correctIndex: 0,
      explanation: "O CVC (Hernández-Nieto, 2002) e o IVC (ou Kappa de Fleiss/AC1) são amplamente usados na psicometria brasileira (Hutz et al., 2015; Pasquali, 2010) para quantificar a concordância dos juízes quanto à clareza de linguagem, pertinência prática e relevância teórica dos itens, adotando-se geralmente ponto de corte ≥ 0,80."
    },
    {
      id: "ava-teoria-tri-tct-e22",
      difficulty: "medio",
      question: "Em um teste construído via TCT, um item cognitivo apresenta índice de discriminação (D) negativo (−0,18), significando que participantes de baixo escore total acertaram o item com mais frequência do que os de alto escore. Qual ação psicométrica é indicada?",
      options: [
        "Manter o item sem alterações, pois itens com discriminação negativa aumentam a consistência interna.",
        "Revisar ou eliminar o item, pois discriminação negativa indica erro de gabarito, ambiguidade ou distração dos mais hábeis.",
        "Multiplicar o peso desse item por dois para equilibrar a média geral do grupo avaliado.",
        "Classificar o item como o melhor indicador de criatividade divergente dentro da escala normativa."
      ],
      correctIndex: 1,
      explanation: "Um índice de discriminação negativo revela comportamento anômalo do item: ou a chave de correção está trocada, ou o enunciado contém ambiguidade técnica que leva respondentes mais habilidosos a escolherem um distrator mais sofisticado (Anastasi & Urbina, 2000). O item deve ser investigado, reformulado ou descartado."
    },
    {
      id: "ava-teoria-tri-tct-e23",
      difficulty: "dificil",
      question: "Ao executar uma AFE ou AFC com itens dicotômicos ou escalas Likert ordinais de 4 pontos com forte assimetria, por que a psicometria contemporânea (Holgado-Tello et al., 2010; Damásio, 2012) contraindica o uso da matriz de correlação de Pearson com estimador de Máxima Verossimilhança (ML) padrão?",
      options: [
        "Porque matrizes de Pearson subestimam associações entre variáveis ordinais/assimétricas, devendo-se preferir matrizes policóricas/tetracóricas e estimador WLSMV/DWLS.",
        "Porque o estimador de Máxima Verossimilhança não funciona quando o instrumento possui mais de dez itens em uma única dimensão.",
        "Porque correlações policóricas reduzem artificialmente as cargas fatoriais a zero para garantir modelos parcimoniosos.",
        "Porque a matriz de Pearson só pode ser utilizada quando os dados derivam de técnicas projetivas gráficas."
      ],
      correctIndex: 0,
      explanation: "Variáveis dicotômicas ou ordinais (especialmente com poucas categorias e assimetria) violam a continuidade e normalidade multivariada exigidas por Pearson/ML, atenuando cargas fatoriais e gerando fatores espúrios de dificuldade. Matrizes tetracóricas (dicotômicos) ou policóricas (ordinais) aliadas a estimadores robustos como WLSMV/ULS oferecem estimativas muito mais precisas."
    },
    {
      id: "ava-teoria-tri-tct-e24",
      difficulty: "dificil",
      question: "Antes de comparar legitimamente as médias de depressão entre homens e mulheres (ou entre regiões do Brasil) por meio de uma escala fatorial, qual sequência hierárquica de 'invariância de medida' deve ser testada via AFC multigrupo (Putnick & Bornstein, 2016)?",
      options: [
        "Invariância normativa (percentis iguais), invariância de tempo de resposta e invariância de escolaridade.",
        "Invariância de conteúdo (mesmos juízes), invariância de tradução literal e invariância de alfa de Cronbach.",
        "Invariância configural (mesma estrutura), invariância métrica (cargas iguais) e invariância escalar (interceptos/limiares iguais).",
        "Invariância de variância residual, invariância de médias latentes e invariância de desvios-padrão brutos."
      ],
      correctIndex: 2,
      explanation: "Na AFC multigrupo (Putnick & Bornstein, 2016; Damásio, 2013), a invariância configural verifica se a estrutura fatorial é igual nos grupos; a invariância métrica testa se as cargas fatoriais são equivalentes (permitindo comparar correlações); e a invariância escalar testa se interceptos/limiares são iguais — condição indispensável para comparar legitimamente médias latentes entre grupos."
    },
    {
      id: "ava-teoria-tri-tct-e25",
      difficulty: "dificil",
      question: "Na análise de Funcionamento Diferencial do Item (DIF) pela TRI, qual é a distinção matemática e gráfica entre DIF uniforme e DIF não uniforme?",
      options: [
        "No DIF uniforme, o erro ocorre por má tradução; no não uniforme, o erro ocorre apenas em aplicações remotas.",
        "No DIF uniforme, apenas itens fáceis apresentam viés; no não uniforme, apenas itens com parâmetro c superior a 0,30 apresentam viés.",
        "No DIF uniforme, há diferença legítima de médias entre os grupos; no não uniforme, as médias populacionais são idênticas.",
        "No DIF uniforme, um grupo tem vantagem constante ao longo de todo o contínuo theta (diferença em 'b'); no não uniforme, as CCIs se cruzam (diferença em 'a')."
      ],
      correctIndex: 3,
      explanation: "No DIF uniforme, as Curvas Características do Item dos dois grupos correm aproximadamente paralelas (diferem na dificuldade 'b', favorecendo sempre o mesmo grupo em qualquer nível de θ). No DIF não uniforme, há interação entre grupo e nível de traço (diferem na discriminação 'a'): as curvas se cruzam, favorecendo um grupo em níveis baixos de θ e o outro em níveis altos."
    },
    {
      id: "ava-teoria-tri-tct-e26",
      difficulty: "dificil",
      question: "Em um teste cognitivo calibrado pela TRI, quatro itens baseiam-se na leitura de um mesmo texto longo e complexo, de modo que errar a interpretação inicial do texto faz o candidato errar todos os quatro itens. Qual pressuposto da TRI unidimensional clássica está sendo violado?",
      options: [
        "O pressuposto da monotonicidade estrita da curva logística de dois parâmetros.",
        "O pressuposto da independência local condicional, criando dependência residual entre os itens do bloco (testlet).",
        "O pressuposto da normalidade dos escores brutos na população normativa nacional.",
        "O pressuposto da equivalência idiomática exigido nas diretrizes de adaptação transcultural."
      ],
      correctIndex: 1,
      explanation: "A independência local exige que, controlado o nível de traço latente θ, as respostas a diferentes itens sejam estatisticamente independentes. Blocos de itens dependentes de um estímulo comum (testlets) ou itens em cadeia geram dependência local, inflacionando artificialmente o parâmetro 'a' e superestimando a função de informação; exigem modelos específicos (como modelos de testlets ou bifator)."
    },
    {
      id: "ava-teoria-tri-tct-e27",
      difficulty: "dificil",
      question: "Em uma escala clínica de risco de suicídio calibrada pela TRI, observa-se que o pico da Função de Informação do Teste (FIT) situa-se em torno de theta = +2,0, com informação muito baixa em torno de theta = −1,0. Como interpretar essa característica?",
      options: [
        "O teste possui defeito grave, pois toda escala clínica deve apresentar informação perfeitamente plana em todo o contínuo.",
        "O erro padrão de medida do instrumento é máximo justamente na região de theta = +2,0.",
        "O teste discrimina muito melhor pessoas saudáveis do que pacientes em crise aguda de risco elevado.",
        "O teste mede com altíssima precisão sujeitos com risco elevado (onde a decisão clínica é crítica) e com baixa precisão sujeitos sem sintomas."
      ],
      correctIndex: 3,
      explanation: "Na TRI, o erro padrão condicional é EP(θ) = 1 / √I(θ): maior informação equivale a menor erro padrão. Em escalas clínicas de sintomas severos (como risco de suicídio ou psicose), concentrar informação na cauda superior (+1,5 a +2,5) é altamente desejável, pois é ali que a precisão diagnóstica mais importa (Reise & Waller, 2009)."
    },
    {
      id: "ava-teoria-tri-tct-e28",
      difficulty: "dificil",
      question: "Em um teste construído pelo modelo de Rasch (1PL), dois examinandos acertam exatamente 15 dos 30 itens, mas o primeiro acertou os 15 itens mais fáceis e o segundo acertou os 15 mais difíceis. No modelo 1PL vs. modelo 2PL, o que ocorre com suas estimativas de theta?",
      options: [
        "No modelo 1PL (Rasch), ambos recebem a mesma estimativa de theta (escore total é estatística suficiente); no 2PL/3PL, o padrão específico de respostas gera thetas diferentes.",
        "No modelo 1PL, o segundo examinando recebe theta muito maior; no 2PL, ambos recebem exatamente o mesmo theta.",
        "Em ambos os modelos (1PL e 2PL), a estimativa de theta depende exclusivamente da ordem temporal em que os itens foram respondidos.",
        "No modelo 3PL, o escore total bruto é sempre estatística suficiente para estimar theta com precisão exata."
      ],
      correctIndex: 0,
      explanation: "Uma propriedade matemática notável do modelo de Rasch (1PL) é que o escore bruto total é uma estatística suficiente para estimar θ (todos com 15 acertos recebem o mesmo θ, variando a verossimilhança/fit do padrão). Nos modelos 2PL e 3PL, como os itens diferem em discriminação 'a' e chute 'c', o padrão de quais itens foram acertados altera diretamente o valor estimado de θ."
    },
    {
      id: "ava-teoria-tri-tct-e29",
      difficulty: "dificil",
      question: "Ao modelar uma escala de funções executivas que possui um fator geral compartilhado e três subdimensões específicas (memória de trabalho, inibição e flexibilidade), qual especificação de AFC separa diretamente a variância comum da variância específica de cada domínio?",
      options: [
        "Modelo unidimensional estrito forçando todas as covariâncias residuais a serem iguais a zero.",
        "Modelo de análise de componentes principais com rotação ortogonal Varimax aplicada duas vezes.",
        "Modelo bifator (bifactor model), no qual cada item carrega simultaneamente no fator geral e em um fator específico ortogonal.",
        "Modelo de regressão linear simples usando apenas a soma dos três subtestes como variável dependente."
      ],
      correctIndex: 2,
      explanation: "No modelo bifator (Reise, 2012), cada item satura simultaneamente em um fator geral (G) e em um fator de grupo específico, ortogonais entre si. Isso permite calcular índices como o ômega hierárquico (ωH) e a variância comum explicada (ECV), verificando se faz sentido reportar um escore total global, subescores específicos ou ambos."
    },
    {
      id: "ava-teoria-tri-tct-e30",
      difficulty: "dificil",
      question: "Na adaptação transcultural de um inventário estrangeiro, pesquisadores obtiveram excelente tradução e retrotradução, mas na coleta brasileira a AFC rejeitou o modelo de 4 fatores do manual original e revelou apenas 2 fatores. Qual conclusão metodológica é a mais rigorosa?",
      options: [
        "A retrotradução fiel comprova automaticamente que o construto tem 4 fatores no Brasil, devendo-se manter o gabarito estrangeiro.",
        "A equivalência linguística não garante equivalência estrutural/psicométrica; é necessário investigar diferenças culturais do construto e reavaliar o modelo.",
        "Deve-se apagar aleatoriamente metade dos participantes brasileiros até que os índices CFI e TLI superem 0,95.",
        "Deve-se manter os 4 fatores originais no manual brasileiro citando apenas os dados psicométricos publicados no exterior."
      ],
      correctIndex: 1,
      explanation: "As diretrizes da ITC e de Borsa, Damásio & Bandeira (2012) ressaltam que equivalência de tradução é etapa inicial e não substitui validação empírica. Se a estrutura interna diverge na cultura-alvo, pode haver diferenças reais na organização do construto ou itens culturalmente mal adaptados, vedando a simples importação acrítica da estrutura original."
    },
    {
      id: "ava-teoria-tri-tct-e31",
      difficulty: "dificil",
      question: "Na análise de um item pelo modelo 3PL da TRI, um pesquisador observa que o parâmetro de discriminação 'a' é igual a 0,15 (muito próximo de zero). Qual é o formato da Curva Característica desse item e qual sua utilidade no teste?",
      options: [
        "Curva quase vertical (degrau), conferindo altíssima informação em um ponto específico da escala theta.",
        "Curva deslocada para a direita com alta discriminação exclusiva para o percentil 99 da população.",
        "Curva em formato de 'U' invertido, indicando que apenas respondentes na média acertam o item.",
        "Curva praticamente horizontal/plana, fornecendo informação quase nula e falhando em diferenciar níveis de traço."
      ],
      correctIndex: 3,
      explanation: "Na TRI, a informação do item no modelo 2PL/3PL cresce proporcionalmente ao quadrado da discriminação (a²). Um item com a = 0,15 gera uma CCI quase achatada: pessoas com θ muito baixo e θ muito alto têm probabilidades muito parecidas de acertar, tornando o item praticamente inútil (informatividade próxima de zero) e candidato à exclusão."
    },
    {
      id: "ava-teoria-tri-tct-e32",
      difficulty: "dificil",
      question: "Em um estudo de validação de uma nova escala psicométrica, o pesquisador utilizou os índices de modificação (Modification Indices) da AFC para correlacionar livremente 14 pares de erros residuais sem justificativa teórica até alcançar CFI = 0,96. Qual problema metodológico ocorreu?",
      options: [
        "Aprimoramento teórico legítimo que garante automaticamente a replicabilidade do modelo em novas amostras independentes.",
        "Aumento legítimo da validade de conteúdo sem necessidade de nova revisão semântica dos enunciados.",
        "Eliminação completa do erro padrão de medida nos escores fatoriais calculados para os participantes.",
        "Sobreajuste (overfitting) guiado pelos dados (data-driven), que mascara problemas estruturais e raramente se replica em outra amostra."
      ],
      correctIndex: 3,
      explanation: "Correlacionar erros residuais na AFC apenas para perseguir pontos de corte de ajuste (especification search ateórico) capitaliza ruído específico da amostra (Brown, 2015). Covariâncias de erro só se justificam excepcionalmente com forte fundamento substantivo ou metodológico (ex.: itens com redação quase idêntica ou efeito de método), exigindo validação cruzada."
    }
  ]);

  // =========================================================================
  // 3. SATEPSI, RESOLUCAO CFP 31/2022 & ETICA (32 Q: 11F, 11M, 10D)
  // =========================================================================
  add("ava-teoria-satepsi-etica", [
    {
      id: "ava-teoria-satepsi-etica-e01",
      difficulty: "facil",
      question: "Qual é o nome do órgão colegiado técnico vinculado ao Conselho Federal de Psicologia responsável por conduzir as análises científicas dos testes submetidos ao SATEPSI?",
      options: [
        "Comissão Consultiva em Avaliação Psicológica (CCAP), composta por especialistas da área.",
        "Conselho Nacional de Editoras Psicométricas (CNEP), formado por representantes comerciais.",
        "Câmara Federal de Perícias Médicas e Psicológicas (CFPMP), ligada ao Ministério da Saúde.",
        "Comitê Permanente de Psicoterapia Clínica (CPPC), voltado a técnicas de consultório privado."
      ],
      correctIndex: 0,
      explanation: "A Comissão Consultiva em Avaliação Psicológica (CCAP), regulamentada pela Resolução CFP nº 31/2022, reúne especialistas e pareceristas ad hoc para avaliar os requisitos técnico-científicos dos testes submetidos ao SATEPSI, subsidiando as decisões do Plenário do CFP."
    },
    {
      id: "ava-teoria-satepsi-etica-e02",
      difficulty: "facil",
      question: "No portal oficial do SATEPSI, além das listas de testes psicológicos 'favoráveis', 'desfavoráveis' e 'não avaliados', qual outra lista é disponibilizada para orientação da categoria?",
      options: [
        "Lista de testes estrangeiros em idioma original liberados automaticamente sem tradução.",
        "Lista de testes psicológicos não privativos (instrumentos que não são de uso exclusivo do psicólogo).",
        "Lista de questionários de revistas populares aprovados para triagem rápida em empresas.",
        "Lista de laudos psicológicos públicos já emitidos em processos judiciais de vara de família."
      ],
      correctIndex: 1,
      explanation: "O SATEPSI mantém a relação de testes psicológicos favoráveis, desfavoráveis, não avaliados e também a lista de testes não privativos do psicólogo (que podem ser utilizados por outras profissões e como fontes complementares pelos psicólogos, conforme a Res. CFP nº 31/2022)."
    },
    {
      id: "ava-teoria-satepsi-etica-e03",
      difficulty: "facil",
      question: "Segundo a Resolução CFP nº 31/2022, quais requisitos técnico-científicos mínimos um teste psicológico precisa comprovar em seu manual para receber parecer favorável no SATEPSI?",
      options: [
        "Apenas tradução revisada para o português, capa registrada e recomendação de duas editoras.",
        "Exclusivamente alta aceitação clínica em consultórios particulares durante pelo menos cinco anos.",
        "Fundamentação teórica, evidências de validade, precisão, sistema de correção/interpretação e normas brasileiras.",
        "Aprovação prévia pelo Ministério da Educação e validação exclusivamente em amostras europeias ou norte-americanas."
      ],
      correctIndex: 2,
      explanation: "Os requisitos mínimos da Resolução CFP nº 31/2022 (alinhados aos Standards da AERA/APA/NCME e a Pasquali) exigem fundamentação teórica consistente, evidências empíricas de validade e precisão, sistema claro de correção/interpretação e estudos normativos representativos da realidade brasileira."
    },
    {
      id: "ava-teoria-satepsi-etica-e04",
      difficulty: "facil",
      question: "Qual dispositivo legal brasileiro estabelece que constitui função privativa do psicólogo a utilização de métodos e técnicas psicológicas com objetivos de diagnóstico psicológico, orientação, seleção profissional e solução de problemas de ajustamento?",
      options: [
        "A Lei nº 8.080/1990 (Lei Orgânica da Saúde).",
        "A Lei nº 10.216/2001 (Lei da Reforma Psiquiátrica).",
        "A Lei nº 13.146/2015 (Lei Brasileira de Inclusão).",
        "A Lei nº 4.119/1962, especificamente em seu Art. 13, § 1º."
      ],
      correctIndex: 3,
      explanation: "A Lei nº 4.119/1962 regulamentou a profissão de psicólogo no Brasil e definiu no Art. 13, § 1º as funções privativas da categoria quanto ao uso de métodos e técnicas psicológicas para diagnóstico, orientação/seleção profissional, orientação psicopedagógica e solução de problemas de ajustamento."
    },
    {
      id: "ava-teoria-satepsi-etica-e05",
      difficulty: "facil",
      question: "Um cursinho preparatório contrata um psicólogo para ministrar aulas ensinando candidatos a responder testes psicológicos específicos e burlar o exame psicotécnico de um concurso. À luz do Código de Ética (Res. CFP nº 10/2005) e da Res. CFP nº 31/2022, essa prática é:",
      options: [
        "Infração ética grave, pois veda-se induzir, treinar ou ensinar respostas para fraudar testes psicológicos.",
        "Atividade educacional legítima, desde que o curso seja oferecido apenas a maiores de dezoito anos.",
        "Permitida pela liberdade de cátedra sempre que o psicólogo utilizar testes antigos já fora de linha.",
        "Admitida em concursos públicos policiais caso o edital não mencione o nome da editora do instrumento."
      ],
      correctIndex: 0,
      explanation: "O Código de Ética Profissional do Psicólogo (Art. 2º e Art. 18º) e a Resolução CFP nº 31/2022 proíbem expressamente ensinar, treinar ou divulgar respostas/estímulos de testes com o intuito de burlar avaliações psicológicas, pois isso compromete a validade científica dos instrumentos e expõe a sociedade a riscos."
    },
    {
      id: "ava-teoria-satepsi-etica-e06",
      difficulty: "facil",
      question: "No âmbito da Resolução CFP nº 31/2022, qual atitude ética é vedada ao psicólogo em relação a grupos historicamente vulnerabilizados durante a Avaliação Psicológica?",
      options: [
        "Considerar variáveis culturais, linguísticas e socioeconômicas na escolha dos instrumentos e normas.",
        "Utilizar a avaliação psicológica como instrumento de discriminação, opressão, estigmatização ou violação de direitos.",
        "Documentar adaptações de acessibilidade realizadas para assegurar equidade a pessoas com deficiência.",
        "Recusar a aplicação de tabelas normativas culturalmente incompatíveis com o sujeito avaliado."
      ],
      correctIndex: 1,
      explanation: "O capítulo de Justiça e Proteção dos Direitos Humanos da Resolução CFP nº 31/2022 (articulado aos princípios fundamentais do CEPP) proíbe o uso da avaliação psicológica para induzir ou reforçar práticas discriminatórias ligadas a raça, etnia, gênero, orientação sexual, deficiência, religião ou classe social."
    },
    {
      id: "ava-teoria-satepsi-etica-e07",
      difficulty: "facil",
      question: "Qual é o objetivo central da exigência de atualização periódica das tabelas normativas (15 anos) e dos estudos de validade e precisão (20 anos) no SATEPSI?",
      options: [
        "Garantir faturamento recorrente às editoras por meio da reimpressão obrigatória de capas coloridas.",
        "Restringir o número de instrumentos disponíveis no país a no máximo vinte testes psicológicos.",
        "Assegurar que as interpretações dos escores permaneçam cientificamente válidas frente a mudanças sociais e geracionais.",
        "Impedir que testes clássicos internacionais sejam submetidos a pesquisas de adaptação nas universidades."
      ],
      correctIndex: 2,
      explanation: "Mudanças educacionais, tecnológicas, linguísticas e populacionais alteram o desempenho médio ao longo das décadas (como o Efeito Flynn) e podem tornar itens obsoletos. Os prazos de 15 e 20 anos (Res. CFP nº 31/2022) asseguram que o psicólogo trabalhe com evidências atualizadas e socialmente justas."
    },
    {
      id: "ava-teoria-satepsi-etica-e08",
      difficulty: "facil",
      question: "Um psicólogo encontra na internet uma cópia escaneada gratuita (pirateada) de um teste psicológico favorável no SATEPSI e decide imprimi-la em baixa resolução para aplicar em pacientes. Essa prática:",
      options: [
        "É permitida quando o atendimento é gratuito ou realizado em clínica-escola universitária.",
        "É aceita pelo CFP desde que o profissional possua registro ativo e conheça o manual de memória.",
        "É indiferente à validade dos escores, pois a qualidade gráfica não interfere na percepção visual.",
        "É irregular por violar direitos autorais, comprometer a padronização do estímulo e gerar falta ética."
      ],
      correctIndex: 3,
      explanation: "Reproduzir ilegalmente cadernos ou estímulos viola a Lei de Direitos Autorais e destrói a padronização psicométrica (contraste, cor, proporção e diagramação alteram diretamente a percepção e os escores), infringindo o CEPP e a Resolução CFP nº 31/2022."
    },
    {
      id: "ava-teoria-satepsi-etica-e09",
      difficulty: "facil",
      question: "Quando um teste psicológico estrangeiro renomado ainda não foi submetido nem avaliado pelo SATEPSI (constando como 'não avaliado'), o psicólogo brasileiro pode utilizá-lo:",
      options: [
        "Exclusivamente em pesquisa científica aprovada eticamente ou no ensino acadêmico, nunca na prática profissional.",
        "Livremente em consultório privado, bastando traduzir as perguntas oralmente durante a entrevista.",
        "Como fonte fundamental em laudos judiciais sempre que houver solicitação expressa de um advogado.",
        "Em processos seletivos de empresas multinacionais cuja matriz utilize o mesmo teste no exterior."
      ],
      correctIndex: 0,
      explanation: "Segundo a Resolução CFP nº 31/2022, apenas testes psicológicos com parecer favorável vigente no SATEPSI podem ser empregados na prática profissional em qualquer contexto. Testes não avaliados ou desfavoráveis restringem-se à pesquisa científica e ao ensino."
    },
    {
      id: "ava-teoria-satepsi-etica-e10",
      difficulty: "facil",
      question: "O que exige o Código de Ética Profissional do Psicólogo (Art. 1º) quanto à competência técnica do profissional antes de utilizar um novo teste favorável no SATEPSI?",
      options: [
        "Apenas possuir o diploma de graduação, que habilita automaticamente ao domínio imediato de qualquer técnica.",
        "Assumir responsabilidades profissionais somente para atividades para as quais esteja pessoal, teórica e tecnicamente capacitado.",
        "Obter autorização escrita individual do CRP para cada paciente atendido com o novo instrumento.",
        "Ter cursado obrigatoriamente doutorado em Psicometria antes de aplicar escalas cognitivas simples."
      ],
      correctIndex: 1,
      explanation: "A aprovação de um teste no SATEPSI atesta a qualidade do instrumento, mas não dispensa o domínio técnico do aplicador. O Art. 1º, alínea 'b' do CEPP exige capacitação teórica e técnica adequada (estudo aprofundado do manual, treino de aplicação, correção e interpretação) antes do uso profissional."
    },
    {
      id: "ava-teoria-satepsi-etica-e11",
      difficulty: "facil",
      question: "Em uma avaliação psicológica com criança ou adolescente, qual requisito ético-legal é indispensável antes de iniciar a aplicação de procedimentos avaliativos?",
      options: [
        "Autorização informal da escola, dispensando a ciência prévia dos responsáveis legais.",
        "Apenas o consentimento verbal da criança, sem necessidade de registro escrito no prontuário.",
        "Consentimento formal de ao menos um responsável legal e assentimento esclarecido da criança/adolescente em linguagem acessível.",
        "Ordem judicial obrigatória emitida pela Vara da Infância para qualquer psicodiagnóstico particular."
      ],
      correctIndex: 2,
      explanation: "O Art. 8º do Código de Ética Profissional (Res. CFP nº 10/2005) determina que, para atender crianças e adolescentes, exige-se autorização de ao menos um responsável legal (observadas exceções de proteção/urgência), somada ao respeito ético pelo assentimento informado do jovem em linguagem apropriada à idade."
    },
    {
      id: "ava-teoria-satepsi-etica-e12",
      difficulty: "medio",
      question: "Durante a avaliação de um candidato surdo usuário de Libras em processo seletivo, qual conduta atende à Lei Brasileira de Inclusão (Lei nº 13.146/2015) e às diretrizes de justiça da Res. CFP nº 31/2022?",
      options: [
        "Aplicar um teste verbal complexo em português escrito sem adaptações e atribuir o baixo escore a déficit intelectual.",
        "Reprovar preventivamente o candidato na triagem inicial alegando ausência de normas específicas no manual.",
        "Solicitar que um colega de trabalho sem formação traduza informalmente as questões durante a prova cronometrada.",
        "Garantir acessibilidade comunicacional (ex.: intérprete de Libras qualificado/instrumentos não verbais adequados) sem distorcer o construto avaliado."
      ],
      correctIndex: 3,
      explanation: "Os Standards da AERA/APA/NCME (2014), a LBI e a Res. CFP nº 31/2022 diferenciam acomodação (ajuste que remove barreiras irrelevantes ao construto, como intérprete de Libras nas instruções ou ampliação de fonte) de modificação (que altera o construto medido). Garantir acessibilidade comunicacional e escolher medidas não enviesadas assegura equidade."
    },
    {
      id: "ava-teoria-satepsi-etica-e13",
      difficulty: "medio",
      question: "No fluxo de avaliação do SATEPSI (Res. CFP nº 31/2022), o que ocorre quando um teste psicológico submetido recebe inicialmente parecer desfavorável pela CCAP?",
      options: [
        "Os autores ou editoras podem apresentar recurso ou reapresentar o instrumento após sanar as pendências psicométricas apontadas.",
        "O teste fica banido permanentemente do território brasileiro e nunca mais pode ser objeto de pesquisa acadêmica.",
        "O instrumento passa automaticamente para a lista de testes não privativos liberados a outras profissões.",
        "Os autores ficam autorizados a comercializar e recomendar o uso clínico provisório por dois anos enquanto recorrem."
      ],
      correctIndex: 0,
      explanation: "O processo no SATEPSI garante ampla transparência e contraditório técnico: diante de parecer desfavorável, o proponente recebe relatório detalhado das lacunas (ex.: amostra normativa insuficiente ou baixa precisão) e pode interpor recurso ou realizar novos estudos para nova submissão — permanecendo vedado o uso profissional até eventual aprovação."
    },
    {
      id: "ava-teoria-satepsi-etica-e14",
      difficulty: "medio",
      question: "A Resolução CFP nº 31/2022 prevê que, ao utilizar um teste psicológico em contexto específico com pessoas que possuam deficiência ou singularidade cultural, caso seja necessária uma adaptação pontual não prevista no manual, o psicólogo deve:",
      options: [
        "Omitir a adaptação no documento final para que o parecer mantenha aparência de padronização integral.",
        "Registrar explicitamente a adaptação realizada, fundamentá-la tecnicamente e ponderar seus limites sobre as normas.",
        "Recalcular arbitrariamente os pontos brutos somando um bônus fixo de vinte por cento ao escore final.",
        "Substituir integralmente o relato da avaliação por uma declaração médica sobre o grau da deficiência."
      ],
      correctIndex: 1,
      explanation: "A transparência metodológica exigida pela Res. CFP nº 31/2022 e pelos Standards (AERA/APA/NCME, 2014) determina que qualquer afastamento da padronização do manual por necessidade de acessibilidade deve ser documentado no procedimento e analisado criticamente quanto ao impacto na comparabilidade normativa."
    },
    {
      id: "ava-teoria-satepsi-etica-e15",
      difficulty: "medio",
      question: "Um teste psicológico aprovado originalmente para aplicação presencial em papel e lápis passa a ser oferecido por uma plataforma online. O que a Res. CFP nº 31/2022 exige para que o formato informatizado/remoto seja usado profissionalmente?",
      options: [
        "Basta que a versão em papel tenha parecer favorável, estendendo-se automaticamente a qualquer aplicativo web.",
        "Apenas que o avaliando assine termo declarando possuir conexão estável de internet e computador próprio.",
        "Estudos de equivalência entre os formatos e aprovação específica dessa modalidade de aplicação no SATEPSI.",
        "Autorização informal da editora por e-mail dispensando nova submissão técnica à CCAP/CFP."
      ],
      correctIndex: 2,
      explanation: "A migração do papel para a tela (e da aplicação presencial supervisionada para a remota síncrona ou assíncrona) pode alterar propriedades psicométricas, velocidade motora, fadiga e segurança dos itens. Por isso, a Res. CFP nº 31/2022 exige estudos de equivalência e avaliação específica pelo SATEPSI."
    },
    {
      id: "ava-teoria-satepsi-etica-e16",
      difficulty: "medio",
      question: "Em uma clínica multidisciplinar, o diretor administrativo (não psicólogo) pede acesso à senha do sistema informatizado de correção de testes psicológicos e aos protocolos arquivados para 'auditoria interna'. Qual conduta ética é obrigatória?",
      options: [
        "Fornecer a senha temporariamente sob compromisso verbal de confidencialidade do diretor da clínica.",
        "Imprimir apenas os perfis gráficos das escalas de personalidade e entregá-los à administração para conferência.",
        "Compartilhar os protocolos ocultando apenas o sobrenome completo dos pacientes atendidos no mês.",
        "Negar acesso a protocolos e sistemas privativos, preservando o sigilo e a guarda exclusiva sob responsabilidade técnica do psicólogo."
      ],
      correctIndex: 3,
      explanation: "Pelo Código de Ética (Arts. 9º e 15º), Res. CFP nº 01/2009 e Res. CFP nº 31/2022, materiais privativos de avaliação psicológica, protocolos preenchidos e credenciais de plataformas de testes são de acesso e guarda exclusiva do psicólogo, sendo vedado o compartilhamento com gestores ou outros profissionais."
    },
    {
      id: "ava-teoria-satepsi-etica-e17",
      difficulty: "medio",
      question: "Um professor universitário deseja utilizar um teste psicológico com parecer desfavorável no SATEPSI (por normas vencidas) em uma disciplina prática de graduação em Psicologia. À luz da Res. CFP nº 31/2022, como essa atividade deve ser conduzida?",
      options: [
        "Pode ocorrer para fins estritamente didáticos e críticos, esclarecendo o status no SATEPSI e vedando emissão de laudos ou atendimento real.",
        "É absolutamente proibida até mesmo a exibição do nome do teste em sala de aula após o vencimento das normas.",
        "É permitida inclusive na clínica-escola para emissão de laudos à comunidade visando economizar verba pública.",
        "Exige que os estudantes comprem protocolos originais e entreguem diagnósticos formais aos colegas voluntários."
      ],
      correctIndex: 0,
      explanation: "A Res. CFP nº 31/2022 permite o uso de testes desfavoráveis ou não avaliados em contextos de pesquisa e ensino, desde que respeitados os cuidados éticos (preservação do material, clareza sobre o status técnico e vedação absoluta de uso profissional ou emissão de documentos psicológicos)."
    },
    {
      id: "ava-teoria-satepsi-etica-e18",
      difficulty: "medio",
      question: "Qual situação caracteriza violação direta da proibição ética de banalização e uso de técnicas sem reconhecimento científico (CEPP Art. 2º e Res. CFP nº 31/2022)?",
      options: [
        "Combinar entrevista clínica semiestruturada, observação comportamental e um inventário favorável no SATEPSI.",
        "Empregar mapas astrais, grafologia sem evidências ou testes de internet para fundamentar parecer psicológico profissional.",
        "Utilizar uma escala de rastreio não privativa com fortes evidências científicas como fonte complementar.",
        "Recusar a aplicação de testes quando a demanda pode ser respondida com rigor por entrevistas e observações."
      ],
      correctIndex: 1,
      explanation: "O CEPP (Art. 2º, alíneas 'f' e 'g') e a Res. CFP nº 31/2022 proíbem vincular a prática psicológica a técnicas sem fundamentação científica reconhecida (como astrologia, quiromancia ou questionários recreativos). Fontes complementares devem obrigatoriamente possuir respaldo na literatura científica."
    },
    {
      id: "ava-teoria-satepsi-etica-e19",
      difficulty: "medio",
      question: "No tocante à diversidade regional brasileira, por que o SATEPSI avalia criteriosamente a composição geográfica e sociodemográfica das amostras normativas dos testes?",
      options: [
        "Para exigir que todos os testes tenham exatamente o mesmo número de participantes em cada um dos 5.570 municípios.",
        "Para impedir que pesquisadores de universidades do Norte e Nordeste desenvolvam novos instrumentos psicológicos.",
        "Para evitar que normas restritas a um único estrato urbano privilegiado distorçam interpretações em outras realidades do país.",
        "Para substituir completamente as normas estratificadas por idade e escolaridade por uma única média nacional."
      ],
      correctIndex: 2,
      explanation: "Em um país continental e desigual como o Brasil, escolaridade, acesso cultural e variações regionais influenciam fortemente desempenhos cognitivos e estilos de resposta. O SATEPSI cobra caracterização transparente da amostra normativa e, quando há restrições regionais ou de escolaridade, exige que o manual explicite esses limites de generalização."
    },
    {
      id: "ava-teoria-satepsi-etica-e20",
      difficulty: "medio",
      question: "Quando um psicólogo constata que um estudante ou leigo está aplicando e interpretando testes psicológicos privativos para emitir laudos em uma empresa, qual postura coaduna-se com o Código de Ética e a Lei nº 4.119/1962?",
      options: [
        "Assinar os laudos elaborados pelo leigo para regularizar formalmente a documentação da empresa.",
        "Ignorar o fato, pois a decisão do STF na ADI 3481 extinguiu o exercício ilegal da profissão em testagem.",
        "Treinar informalmente o leigo para que ele corrija os protocolos com menos erros aritméticos.",
        "Não ser conivente, recusar coassinatura e representar a situação de exercício irregular ao CRP competente."
      ],
      correctIndex: 3,
      explanation: "O CEPP (Art. 2º) proíbe ser conivente com erros, faltas éticas ou exercício ilegal da profissão, bem como assinar documentos produzidos por terceiros não habilitados. Mesmo após a ADI 3481, aplicar e interpretar testes psicológicos profissionalmente segue sendo prerrogativa exclusiva de psicólogos (Lei nº 4.119/1962)."
    },
    {
      id: "ava-teoria-satepsi-etica-e21",
      difficulty: "medio",
      question: "O que determina o Art. 15º do Código de Ética Profissional do Psicólogo em relação aos protocolos de testes e prontuários quando ocorre o falecimento ou o encerramento definitivo das atividades do profissional?",
      options: [
        "Comunicação ao CRP para orientar a destinação sigilosa, lacre ou repasse ético, preservando a guarda legal mínima.",
        "Entrega automática de todos os protocolos preenchidos diretamente aos familiares de cada paciente avaliado.",
        "Doação imediata dos protocolos preenchidos com nomes dos pacientes para arquivos abertos de bibliotecas universitárias.",
        "Descarte imediato em lixo comum reciclável no prazo máximo de trinta dias após o encerramento do consultório."
      ],
      correctIndex: 0,
      explanation: "O Art. 15º do CEPP estabelece que, em caso de interrupção ou extinção do serviço psicológico, o material sigiloso deve ser repassado ao psicólogo substituto ou lacrado sob ciência e orientação do CRP para destinação adequada, impedindo vazamento de dados pessoais e exposição de testes."
    },
    {
      id: "ava-teoria-satepsi-etica-e22",
      difficulty: "medio",
      question: "Em uma avaliação psicológica solicitada por empresa para promoção interna, o psicólogo aplica testes favoráveis no SATEPSI, mas o gestor exige que os resultados fiquem afixados no mural interno para 'transparência'. Essa exigência:",
      options: [
        "Deve ser atendida se os colaboradores tiverem assinado previamente contrato de trabalho com cláusula ampla.",
        "Deve ser recusada frontalmente por violar o sigilo profissional, a dignidade dos avaliados e o CEPP.",
        "Pode ser cumprida parcialmente publicando apenas os percentis abaixo da média sem os nomes completos.",
        "É admissível exclusivamente em empresas de economia mista vinculadas à administração pública."
      ],
      correctIndex: 1,
      explanation: "O sigilo profissional (CEPP Art. 9º) e a proteção da dignidade humana (Res. CFP nº 31/2022) vedam exposição pública de resultados psicológicos. Informações ao solicitante devem restringir-se ao estritamente necessário à finalidade (princípio da parcimônia) e tramitar de modo confidencial."
    },
    {
      id: "ava-teoria-satepsi-etica-e23",
      difficulty: "dificil",
      question: "Após o julgamento da ADI 3481 pelo STF (2021), que liberou a comercialização de manuais de testes psicológicos ao público em geral, qual desafio técnico-ético passou a exigir vigilância redobrada dos psicólogos avaliadores?",
      options: [
        "A impossibilidade legal de o CFP continuar avaliando a qualidade psicométrica dos testes pelo SATEPSI.",
        "A obrigatoriedade de publicar as chaves de correção de todos os testes nos editais de concursos públicos.",
        "O aumento do risco de exposição prévia de itens e treinamento prévio de candidatos, exigindo checagem clínica e renovação de instrumentos.",
        "A revogação automática do caráter privativo do uso profissional de testes previsto na Lei nº 4.119/1962."
      ],
      correctIndex: 2,
      explanation: "A ADI 3481 não revogou a Lei nº 4.119/1962 nem o SATEPSI, mas ampliou o risco de que candidatos acessem manuais e gabaritos antes da avaliação (ameaça à validade de construto por exposição de itens). Isso reforça a importância da avaliação multimétodo, de bancos de itens informatizados/adaptativos e da fiscalização contra exercício ilegal."
    },
    {
      id: "ava-teoria-satepsi-etica-e24",
      difficulty: "dificil",
      question: "Uma psicóloga deseja incluir em sua bateria clínica um questionário aberto de sintomas desenvolvido por médicos psiquiatras (instrumento não privativo, amplamente validado na literatura, sem registro como teste privativo no SATEPSI). Conforme a Res. CFP nº 31/2022, qual uso é tecnicamente correto?",
      options: [
        "Usá-lo como única fonte avaliativa do laudo psicológico, dispensando entrevistas e testes privativos.",
        "Abster-se totalmente de consultá-lo, pois psicólogos só podem ler escalas criadas exclusivamente por psicólogos.",
        "Submetê-lo pessoalmente ao SATEPSI antes de ler os escores trazidos pelo paciente encaminhado.",
        "Empregá-lo como fonte complementar, articulado obrigatoriamente a fontes fundamentais (entrevista, observação e/ou testes favoráveis)."
      ],
      correctIndex: 3,
      explanation: "A Res. CFP nº 31/2022 classifica técnicas e instrumentos não psicológicos com respaldo científico como fontes complementares. Eles podem enriquecer a compreensão clínica e o diálogo interdisciplinar, desde que jamais substituam as fontes fundamentais da avaliação psicológica."
    },
    {
      id: "ava-teoria-satepsi-etica-e25",
      difficulty: "dificil",
      question: "Na distinção proposta pelos Standards da AERA/APA/NCME (2014) e incorporada às discussões éticas da Res. CFP nº 31/2022 sobre acessibilidade para pessoas com deficiência, qual diferença técnica separa 'acomodação' de 'modificação' na aplicação de um teste?",
      options: [
        "Acomodação remove barreiras irrelevantes preservando o construto e a comparabilidade normativa; modificação altera o construto medido e limita o uso direto das normas.",
        "Acomodação só se aplica a deficiências motoras leves; modificação aplica-se apenas a pessoas idosas sem deficiência.",
        "Acomodação invalida automaticamente todo o escore normativo; modificação mantém intactas todas as tabelas originais do manual.",
        "Acomodação refere-se à compra de móveis ergonômicos; modificação refere-se à tradução de um teste para outro país."
      ],
      correctIndex: 0,
      explanation: "Nos Standards (2014), acomodações (ex.: fonte ampliada em teste de raciocínio lógico para pessoa com baixa visão) eliminam variância irrelevante ao construto sem alterar o que se mede; já modificações (ex.: ler em voz alta um teste que avalia justamente decodificação de leitura) alteram o construto, exigindo interpretação qualitativa cautelosa."
    },
    {
      id: "ava-teoria-satepsi-etica-e26",
      difficulty: "dificil",
      question: "Um teste psicológico aprovado no SATEPSI teve seus estudos de validade publicados há 18 anos e seus estudos de normatização publicados há 12 anos. Qual é o status regular esperado desse instrumento hoje frente aos prazos da Res. CFP nº 31/2022 e o que precisará ser atualizado primeiro?",
      options: [
        "Já está vencido em ambos os critérios, pois o prazo máximo unificado do SATEPSI é de dez anos.",
        "Encontra-se dentro dos prazos vigentes (15 anos para normas e 20 anos para validade/precisão), precisando atualizar validade/precisão em até 2 anos e normas em até 3 anos.",
        "Encontra-se irregular apenas nas normas, que vencem a cada dez anos, enquanto a validade é permanente.",
        "Permanece favorável por tempo indeterminado porque foi aprovado antes da entrada em vigor da Resolução nº 31/2022."
      ],
      correctIndex: 1,
      explanation: "Pela Res. CFP nº 31/2022, estudos de normatização valem por até 15 anos (faltam 3 anos) e estudos de fundamentação, validade e precisão valem por até 20 anos (faltam 2 anos). Portanto, o instrumento ainda está dentro de ambos os prazos, mas exigirá atualização de validade/precisão antes do vencimento das normas."
    },
    {
      id: "ava-teoria-satepsi-etica-e27",
      difficulty: "dificil",
      question: "Um psicólogo desenvolve um novo instrumento psicológico em sua tese de doutorado com excelentes índices de validade e precisão publicados em revista científica internacional, mas ainda não o submeteu ao SATEPSI. Ele pode utilizá-lo em sua clínica particular para emitir laudos?",
      options: [
        "Sim, pois a publicação em revista internacional revisada por pares substitui legalmente a avaliação do SATEPSI.",
        "Sim, desde que anexe o artigo científico publicado ao final do laudo na seção de referências bibliográficas.",
        "Não, pois a publicação acadêmica não substitui o parecer favorável do SATEPSI para o uso profissional do teste psicológico.",
        "Sim, mas exclusivamente para adultos universitários com perfil idêntico ao da amostra coletada na tese."
      ],
      correctIndex: 2,
      explanation: "Artigos científicos são excelentes para a ciência e para instruir o manual técnico, mas a Res. CFP nº 31/2022 estabelece que nenhum teste psicológico pode ser utilizado na prática profissional sem parecer favorável formal no SATEPSI — que verifica também manual técnico completo, sistema de correção e normas."
    },
    {
      id: "ava-teoria-satepsi-etica-e28",
      difficulty: "dificil",
      question: "Em uma avaliação neuropsicológica de um adulto imigrante recém-chegado do Haiti, falante de crioulo haitiano e com português básico, o psicólogo aplica um teste verbal padronizado em português e conclui haver 'déficit grave de compreensão verbal e inteligência limítrofe'. Qual falha ética e psicométrica central ocorreu?",
      options: [
        "Erro exclusivamente ortográfico na redação da seção de identificação do laudo psicológico.",
        "Aplicação correta da padronização rígida, que exige manter o idioma oficial independentemente da fluência.",
        "Uso adequado das normas brasileiras, já que o sujeito reside atualmente em território nacional.",
        "Confusão entre barreira linguística/cultural (variância irrelevante ao construto) e déficit cognitivo, ferindo a justiça avaliativa."
      ],
      correctIndex: 3,
      explanation: "Nos termos dos Standards (2014) e da Res. CFP nº 31/2022, aplicar testes dependentes da língua a quem não domina o idioma introduz massiva variância irrelevante ao construto, produzindo falsos diagnósticos graves e injustiça social. Deve-se recorrer a recursos não verbais adequados, mediação linguística qualificada e análise contextual crítica."
    },
    {
      id: "ava-teoria-satepsi-etica-e29",
      difficulty: "dificil",
      question: "Durante a avaliação psicológica remota síncrona com teste informatizado aprovado pelo SATEPSI para essa modalidade, a conexão de vídeo cai por dez minutos em meio a um subteste cronometrado e familiares entram na sala do avaliando. Qual conduta técnica é exigida?",
      options: [
        "Interromper/invalidar a coleta daquele procedimento, documentar a quebra de padronização e privacidade e replanejar a avaliação.",
        "Estimar mentalmente os acertos que o avaliando teria feito nos minutos perdidos e ajustar o escore bruto.",
        "Prosseguir normalmente sem registrar o incidente no prontuário para não atrasar a entrega do documento.",
        "Solicitar ao familiar que entrou na sala para ajudar o avaliando a recuperar o ritmo da tarefa cronometrada."
      ],
      correctIndex: 0,
      explanation: "A avaliação mediada por TDICs (Res. CFP nº 31/2022 e nº 09/2024) exige garantia de privacidade ambiental, integridade técnica e padronização. Interrupções tecnológicas em tarefas cronometradas ou presença de terceiros comprometem a validade e o sigilo, exigindo registro transparente e replanejamento ético."
    },
    {
      id: "ava-teoria-satepsi-etica-e30",
      difficulty: "dificil",
      question: "Uma editora oferece um 'software de inteligência artificial' que gera automaticamente laudos psicológicos completos a partir de respostas a testes online, bastando o psicólogo clicar em 'assinar digitalmente'. À luz das normativas do CFP, essa prática:",
      options: [
        "É recomendada como padrão-ouro de objetividade atuarial pela Resolução CFP nº 31/2022.",
        "É antiética e tecnicamente inadequada, pois a análise clínica integrativa e a autoria do laudo são indelegáveis do psicólogo.",
        "É permitida em avaliações de seleção de pessoal, desde que o algoritmo tenha sido treinado em bancos nacionais.",
        "Substitui legalmente a necessidade de entrevista psicológica e devolutiva quando o teste tem alta precisão."
      ],
      correctIndex: 1,
      explanation: "Sistemas informatizados podem auxiliar na correção e geração de escores/gráficos (desde que aprovados no SATEPSI), mas a Resolução CFP nº 31/2022, a nº 06/2019 e o CEPP estabelecem que a interpretação contextualizada, a integração multimétodo e a responsabilidade pelo documento são atos técnicos indelegáveis do psicólogo."
    },
    {
      id: "ava-teoria-satepsi-etica-e31",
      difficulty: "dificil",
      question: "A Resolução CFP nº 31/2022 incorporou o 'Formulário de Avaliação da Qualidade de Testes Psicológicos' (baseado em modelos internacionais como o da EFPA) para qual finalidade no SATEPSI?",
      options: [
        "Classificar os testes exclusivamente por ordem de preço comercial e popularidade entre clínicas privadas.",
        "Permitir que pacientes avaliem por votação aberta na internet quais testes consideram mais agradáveis.",
        "Aprimorar a avaliação criteriosa de evidências psicométricas, fundamentação teórica, normas e justiça, fornecendo transparência técnica.",
        "Substituir a obrigatoriedade de estudos empíricos brasileiros por pareceres puramente opinativos de editores."
      ],
      correctIndex: 2,
      explanation: "O modelo de avaliação da qualidade dos testes no SATEPSI (inspirado no modelo europeu da EFPA e nos Standards da AERA/APA/NCME) organiza critérios explícitos e graduados de qualidade psicométrica, fundamentação, padronização, normas e equidade, elevando o rigor científico da avaliação psicológica no Brasil."
    },
    {
      id: "ava-teoria-satepsi-etica-e32",
      difficulty: "dificil",
      question: "Em um município pequeno, uma psicóloga é procurada para realizar avaliação psicológica de sua própria irmã para uma disputa judicial de guarda de filhos. Mesmo utilizando testes favoráveis no SATEPSI, qual princípio ético impede essa atuação?",
      options: [
        "Nenhum impedimento, pois o uso de testes objetivos computadorizados elimina qualquer viés afetivo.",
        "Apenas o impedimento financeiro, podendo atuar normalmente caso o serviço seja prestado de forma gratuita.",
        "A vedação aplica-se somente se a irmã já tiver sido paciente de psicoterapia da psicóloga no passado.",
        "A proibição de estabelecer vínculo avaliativo/pericial com pessoas de relação pessoal/familiar, por comprometer a isenção e a qualidade técnica (CEPP Art. 2º)."
      ],
      correctIndex: 3,
      explanation: "O Art. 2º, alínea 'j' do Código de Ética Profissional veda estabelecer com a pessoa atendida relação que possa interferir negativamente nos objetivos do serviço prestado; somado às normas periciais (Res. CFP nº 08/2010), vínculos familiares ou afetivos comprometem radicalmente a imparcialidade e a credibilidade da avaliação."
    }
  ]);

  // =========================================================================
  // 4. TESTES OBJETIVOS VS. PROJETIVOS & OBSERVACAO (32 Q: 11F, 11M, 10D)
  // =========================================================================
  add("ava-teoria-tecnicas", [
    {
      id: "ava-teoria-tecnicas-e01",
      difficulty: "facil",
      question: "Entre os testes de desempenho máximo, qual é a distinção clássica estabelecida por Anastasi & Urbina entre 'testes de velocidade' (speed) e 'testes de nível ou poder' (power)?",
      options: [
        "Testes de velocidade têm itens fáceis sob tempo rígido; testes de nível têm itens de dificuldade crescente com tempo amplo.",
        "Testes de velocidade avaliam traços de personalidade; testes de nível avaliam exclusivamente percepção visual.",
        "Testes de velocidade dispensam cronômetro; testes de nível exigem resolução de cem itens em sessenta segundos.",
        "Testes de velocidade são sempre individuais e verbais; testes de nível são obrigatoriamente coletivos e não verbais."
      ],
      correctIndex: 0,
      explanation: "Anastasi & Urbina (2000) distinguem testes puros de velocidade (nos quais a diferença individual reflete rapidez em itens simples sob limite rigoroso de tempo) de testes de nível/poder (nos quais os itens aumentam progressivamente em dificuldade e o tempo é suficiente para tentar resolvê-los). Muitos testes reais combinam ambos os aspectos."
    },
    {
      id: "ava-teoria-tecnicas-e02",
      difficulty: "facil",
      question: "Na classificação clássica dos métodos projetivos/expressivos (Frank; Anzieu; Villemor-Amaral), instrumentos que solicitam ao examinando contar uma história diante de cenas ou figuras humanas relativamente ambíguas pertencem à categoria:",
      options: [
        "Técnicas estruturais baseadas em manchas de tinta simétricas.",
        "Técnicas temáticas ou aperceptivas de elaboração narrativa.",
        "Inventários objetivos de autorrelato em escala Likert politômica.",
        "Testes de desempenho máximo de velocidade de processamento."
      ],
      correctIndex: 1,
      explanation: "As técnicas temáticas/aperceptivas (classificação de Anzieu e Frank; Villemor-Amaral & Werlang, 2008) apresentam estímulos figurativos com algum grau de ambiguidade para suscitar narrativas, investigando dinâmicas interpessoais, conflitos, necessidades e mecanismos defensivos."
    },
    {
      id: "ava-teoria-tecnicas-e03",
      difficulty: "facil",
      question: "Na mesma taxonomia das técnicas projetivas/expressivas, procedimentos que solicitam a produção livre ou dirigida de desenhos sobre papel em branco (como figuras humanas, árvores ou famílias) são classificados como:",
      options: [
        "Técnicas de escolha forçada ipsativa.",
        "Escalas de diferencial semântico bipolar.",
        "Técnicas expressivas ou gráficas.",
        "Entrevistas diagnósticas totalmente estruturadas."
      ],
      correctIndex: 2,
      explanation: "Técnicas expressivas/gráficas (Anzieu; Villemor-Amaral & Werlang, 2008) valorizam a expressão psicomotora e simbólica no espaço gráfico. Na avaliação contemporânea, sua interpretação legítima depende de sistemas estruturados, conjuntos de indicadores convergentes e evidências empíricas aprovadas no SATEPSI."
    },
    {
      id: "ava-teoria-tecnicas-e04",
      difficulty: "facil",
      question: "Qual característica distingue uma 'entrevista totalmente estruturada' (como entrevistas diagnósticas padronizadas) de uma 'entrevista livre' (não diretiva)?",
      options: [
        "A entrevista estruturada proíbe anotações escritas; a entrevista livre exige preenchimento de gabarito binário.",
        "A entrevista estruturada aplica-se somente a crianças; a entrevista livre aplica-se apenas a perícias forenses.",
        "A entrevista livre possui maior concordância entre avaliadores; a estruturada impede qualquer padronização.",
        "A estruturada segue perguntas, ordem e critérios de codificação fixos; a livre prioriza a associação espontânea do sujeito."
      ],
      correctIndex: 3,
      explanation: "Entrevistas estruturadas maximizam a fidedignidade interavaliadores e reduzem viés de omissão por seguirem roteiro e pontuação rigorosamente padronizados, mas oferecem pouca flexibilidade. Entrevistas livres favorecem a emergência espontânea da subjetividade e do vínculo, porém têm menor comparabilidade padronizada (Hutz et al., 2016)."
    },
    {
      id: "ava-teoria-tecnicas-e05",
      difficulty: "facil",
      question: "O que caracteriza uma escala de 'diferencial semântico' (Charles Osgood) utilizada em avaliação psicológica de atitudes e autopercepção?",
      options: [
        "Pares de adjetivos bipolares antônimos (ex.: calmo–agitado) separados por uma régua graduada de pontos.",
        "Frases incompletas em que o avaliado escreve livremente o final de cada sentença emocional.",
        "Manchas abstratas sem contorno definido para investigar percepção de forma e movimento.",
        "Problemas aritméticos progressivos cronometrados para estimar memória operacional auditiva."
      ],
      correctIndex: 0,
      explanation: "Desenvolvido por Osgood, Suci e Tannenbaum (1957), o diferencial semântico avalia o significado conotativo de um conceito (ex.: 'Eu mesmo', 'Meu trabalho') posicionando-o em escalas graduadas ancoradas em adjetivos opostos, frequentemente organizadas nas dimensões avaliação, potência e atividade."
    },
    {
      id: "ava-teoria-tecnicas-e06",
      difficulty: "facil",
      question: "Por que os testes não verbais de raciocínio (que empregam matrizes geométricas ou figuras abstratas) são frequentemente chamados de instrumentos de 'cultura reduzida' (culture-reduced) e não 'livres de cultura' (culture-free)?",
      options: [
        "Porque foram criados exclusivamente para uso em populações rurais sem acesso à alfabetização.",
        "Porque reduzem a dependência da linguagem verbal, mas nenhum teste é totalmente imune à escolaridade e à cultura.",
        "Porque possuem validade inferior aos testes verbais em qualquer faixa etária ou condição linguística.",
        "Porque exigem obrigatoriamente que o examinador fale o idioma materno do avaliado durante a correção."
      ],
      correctIndex: 1,
      explanation: "Anastasi & Urbina (2000) destacam que o ideal antigo de testes totalmente 'livres de cultura' mostrou-se ilusório: familiaridade com figuras geométricas, lápis/tela, pressa cronometrada e raciocínio escolar abstrato são culturalmente mediados. Por isso, usa-se o termo mais preciso 'cultura reduzida'."
    },
    {
      id: "ava-teoria-tecnicas-e07",
      difficulty: "facil",
      question: "Na observação sistemática do comportamento, o que significa definir uma categoria de observação de maneira 'operacional'?",
      options: [
        "Usar adjetivos subjetivos amplos como 'criança agressiva' ou 'aluno desmotivado' na folha de registro.",
        "Anotar as interpretações inconscientes que o observador supõe motivarem a conduta observada.",
        "Descrever o comportamento em termos concretos, visíveis e mensuráveis, permitindo acordo entre observadores.",
        "Delegar o registro comportamental exclusivamente ao relato retrospectivo feito pelos pais ao fim do mês."
      ],
      correctIndex: 2,
      explanation: "A definição operacional (Danna & Matos, 2011; Hutz et al., 2016) especifica exatamente quais atos observáveis contam como ocorrência (ex.: 'empurrar ou golpear colega com as mãos' em vez de 'ser agressivo'), viabilizando fidedignidade entre observadores e separando observação de inferência."
    },
    {
      id: "ava-teoria-tecnicas-e08",
      difficulty: "facil",
      question: "Qual é uma vantagem operacional importante dos testes de aplicação coletiva em relação aos testes de aplicação estritamente individual?",
      options: [
        "Permitem observar detalhadamente cada microexpressão facial e latência individual de todos os examinandos.",
        "Eliminam completamente a possibilidade de fadiga, distração ambiental ou compreensão parcial das instruções.",
        "Substituem a necessidade de normas populacionais brasileiras por comparações internas imediatas na sala.",
        "Possibilitam avaliar grande número de pessoas simultaneamente com menor custo e tempo, sendo úteis em triagens."
      ],
      correctIndex: 3,
      explanation: "Testes coletivos otimizam tempo e recursos em contextos de larga escala (seleções, concursos, rastreios escolares), embora percam a riqueza da observação comportamental individualizada, do estabelecimento de rapport estreito e do manejo imediato de ansiedade típicos da aplicação individual (Anastasi & Urbina, 2000)."
    },
    {
      id: "ava-teoria-tecnicas-e09",
      difficulty: "facil",
      question: "Na articulação entre fontes fundamentais e fontes complementares da Resolução CFP nº 31/2022, qual conjunto de técnicas representa exclusivamente fontes fundamentais?",
      options: [
        "Testes psicológicos favoráveis no SATEPSI, entrevistas/anamneses psicológicas e protocolos de observação comportamental.",
        "Laudos neurológicos médicos, boletins de notas escolares e questionários de triagem desenvolvidos por pedagogos.",
        "Testes psicológicos ainda não avaliados no SATEPSI, relatórios de RH e dinâmicas motivacionais livres.",
        "Escalas médicas hospitalares, registros de assistência social e entrevistas conduzidas por gestores da empresa."
      ],
      correctIndex: 0,
      explanation: "Conforme o Art. 2º da Resolução CFP nº 31/2022, as fontes fundamentais são métodos/técnicas da Psicologia: testes aprovados no SATEPSI, entrevistas psicológicas/anamneses e protocolos ou registros de observação comportamental. Relatórios médicos, boletins escolares e instrumentos não privativos compõem as fontes complementares."
    },
    {
      id: "ava-teoria-tecnicas-e10",
      difficulty: "facil",
      question: "Na entrevista psicológica, o que designa o conceito técnico de 'rapport'?",
      options: [
        "O documento escrito final entregue ao solicitante contendo a síntese dos escores psicométricos.",
        "O clima relacional de acolhimento, confiança e cooperação que favorece comunicação autêntica e engajamento.",
        "A técnica estatística usada para verificar a concordância entre dois codificadores de protocolos.",
        "O conjunto de perguntas fechadas aplicadas ao final da anamnese para checar consistência de datas."
      ],
      correctIndex: 1,
      explanation: "Estabelecer bom rapport (Cunha, 2000; Hutz et al., 2016) significa criar um ambiente respeitoso, seguro e claro desde os primeiros minutos, reduzindo ansiedade defensiva e viabilizando que o avaliando expresse seu funcionamento real tanto na entrevista quanto nas testagens subsequentes."
    },
    {
      id: "ava-teoria-tecnicas-e11",
      difficulty: "facil",
      question: "Qual característica diferencia uma 'escala de heterorrelato' (como inventários respondidos por pais e professores sobre o comportamento de uma criança) de uma 'observação direta sistemática'?",
      options: [
        "O heterorrelato dispensa instrumentos padronizados; a observação direta proíbe protocolos de registro.",
        "O heterorrelato ocorre apenas em clínicas particulares; a observação direta só ocorre em laboratórios.",
        "O heterorrelato baseia-se na percepção retrospectiva de terceiros sobre o cotidiano; a observação registra condutas in loco.",
        "Ambos eliminam totalmente qualquer influência subjetiva do informante ou do ambiente avaliado."
      ],
      correctIndex: 2,
      explanation: "Escalas de heterorrelato capturam a síntese perceptiva de cuidadores ou docentes acumulada ao longo de semanas ou meses em ambientes naturais (com risco de vieses perceptivos do informante), enquanto a observação sistemática direta registra comportamentos em tempo real com categorias operacionais definidas."
    },
    {
      id: "ava-teoria-tecnicas-e12",
      difficulty: "medio",
      question: "Nos inventários de personalidade ou interesses com formato de 'escolha forçada' (em que o respondente deve escolher qual de duas ou três frases igualmente desejáveis mais se aplica a si), qual distinção surge entre escores 'ipsativos' e escores 'normativos'?",
      options: [
        "Escores ipsativos comparam o sujeito com a população geral; escores normativos comparam apenas os traços do sujeito entre si.",
        "Escores ipsativos eliminam completamente a possibilidade de avaliar interesses profissionais ou valores pessoais.",
        "Escores normativos proíbem o cálculo de percentis; escores ipsativos exigem sempre aplicação coletiva cronometrada.",
        "Escores ipsativos indicam a força relativa das dimensões dentro do próprio sujeito (soma fixa), dificultando comparações interindividuais diretas."
      ],
      correctIndex: 3,
      explanation: "Medidas de escolha forçada clássicas reduzem a desejabilidade social, mas geram dados ipsativos (se um traço sobe, outro obrigatoriamente desce, mantendo soma constante), o que dificulta comparar dois candidatos entre si (Anastasi & Urbina, 2000). Modelos modernos de TRI multidimensional (como o modelo Thurstoniano de Brown & Maydeu-Olivares) vêm superando essa limitação."
    },
    {
      id: "ava-teoria-tecnicas-e13",
      difficulty: "medio",
      question: "Em observação sistemática de sala de aula, o psicólogo deseja registrar o tempo que um estudante permanece sentado e engajado na tarefa contínua durante 30 minutos. Qual medida observacional é tecnicamente mais adequada do que a simples contagem de frequência?",
      options: [
        "Registro de duração (ou amostragem por intervalo total/momentânea), pois trata-se de comportamento contínuo de extensão variável.",
        "Registro exclusivo de latência entre o sinal de entrada e o primeiro bocejo observado na sala.",
        "Contagem de frequência simples, pois permanecer engajado por trinta segundos ou vinte minutos tem o mesmo valor.",
        "Entrevista retrospectiva anual com o diretor da escola para estimar a média de foco do estudante."
      ],
      correctIndex: 0,
      explanation: "A contagem de frequência (amostragem de eventos) funciona bem para condutas discretas e breves; para comportamentos contínuos cuja relevância clínica reside no tempo de manutenção (como engajamento na tarefa ou episódios de choro), o registro de duração ou amostragem temporal por intervalos (total ou momentânea) é muito mais informativo (Danna & Matos, 2011)."
    },
    {
      id: "ava-teoria-tecnicas-e14",
      difficulty: "medio",
      question: "Na observação por 'amostragem de intervalos de tempo', qual é a diferença técnica entre o registro de 'intervalo parcial' e o registro de 'intervalo total'?",
      options: [
        "No intervalo parcial registra-se apenas o último segundo; no intervalo total registra-se o primeiro segundo de cada bloco.",
        "No intervalo parcial marca-se ocorrência se o comportamento surgir em qualquer instante do bloco; no total exige-se presença durante todo o bloco.",
        "O intervalo parcial aplica-se apenas a comportamentos verbais; o intervalo total aplica-se apenas a movimentos motores.",
        "O intervalo parcial sempre subestima a duração real; o intervalo total sempre superestima a frequência do comportamento."
      ],
      correctIndex: 1,
      explanation: "No registro de intervalo parcial (útil para comportamentos breves ou problemáticos que se quer reduzir), basta o ato ocorrer em parte do intervalo para ser marcado (tende a superestimar a duração). No intervalo total (útil para condutas que se quer manter, como atenção na tarefa), só se marca se o ato persistir durante 100% do intervalo (tende a subestimar)."
    },
    {
      id: "ava-teoria-tecnicas-e15",
      difficulty: "medio",
      question: "Qual distinção metodológica caracteriza os testes de desempenho de personalidade (como métodos de manchas de tinta com sistemas codificados empíricos) frente aos inventários objetivos de autorrelato segundo Meyer et al. (2001) e Bornstein (2017)?",
      options: [
        "Os testes de desempenho possuem sempre maior fidedignidade teste-reteste que qualquer inventário objetivo.",
        "Os inventários objetivos avaliam apenas inteligência fluida; os testes de desempenho avaliam apenas memória.",
        "Autorrelatos acessam o autoconceito consciente e deliberado; testes de desempenho observam estilos perceptivo-afetivos em ato sob menor estrutura.",
        "Ambos produzem sempre correlações acima de 0,85 entre si, tornando redundante combiná-los em baterias clínicas."
      ],
      correctIndex: 2,
      explanation: "A meta-análise clássica de Meyer et al. (2001) e o modelo de Bornstein (2017) mostram que correlações entre autorrelatos e testes de desempenho de personalidade são modestas justamente porque eles captam processos psicológicos distintos (esquemas autorreferenciais explícitos vs. processamento perceptivo-associativo em situações menos estruturadas), oferecendo valiosa validade incremental quando integrados."
    },
    {
      id: "ava-teoria-tecnicas-e16",
      difficulty: "medio",
      question: "No modelo das 'Operações Convergentes' proposto por Andres De Los Reyes et al. (2015) para a avaliação multi-informante, como devem ser interpretadas as discrepâncias sistemáticas entre os relatos de pais, professores e adolescentes?",
      options: [
        "Como mero erro aleatório de medida que deve ser eliminado descartando-se o informante menos escolarizado.",
        "Como evidência de que questionários de heterorrelato não possuem validade clínica em psicologia do desenvolvimento.",
        "Como obrigação técnica de calcular a média aritmética simples entre todos os informantes para obter um valor único.",
        "Como fonte de informação válida sobre como o comportamento varia segundo demandas contextuais e perspectivas dos observadores."
      ],
      correctIndex: 3,
      explanation: "O Operations Triad Model de De Los Reyes et al. (2015) reformulou a interpretação de dados multi-informante: divergências sistemáticas frequentemente refletem especificidade contextual genuína (ex.: sintomas internalizantes percebidos só pelo adolescente; desatenção evidente só na sala de aula), devendo ser analisadas clinicamente em vez de tratadas automaticamente como ruído."
    },
    {
      id: "ava-teoria-tecnicas-e17",
      difficulty: "medio",
      question: "Ao escolher entre uma 'observação naturalística' na escola e uma 'observação análoga/estruturada' no consultório (como uma tarefa planejada de interação pai-filho), qual é a principal troca metodológica (trade-off) envolvida?",
      options: [
        "A naturalística oferece maior validade ecológica e menor controle; a estruturada oferece maior padronização e menor espontaneidade.",
        "A naturalística dispensa ética e consentimento dos pais; a estruturada exige aprovação judicial prévia.",
        "A naturalística garante sempre alta frequência do comportamento-alvo; a estruturada impede observar interações sociais.",
        "A estruturada elimina completamente o fenômeno da reatividade; a naturalística impede qualquer registro quantitativo."
      ],
      correctIndex: 0,
      explanation: "Na observação naturalística ganha-se validade ecológica (ambiente real), mas o comportamento de interesse pode demorar a ocorrer e há variáveis ambientais incontroláveis. Na observação estruturada/análoga (ex.: tarefa padronizada de resolução de problema em díade), o avaliador evoca diretamente o comportamento-alvo com controle padronizado, ao custo de menor naturalidade."
    },
    {
      id: "ava-teoria-tecnicas-e18",
      difficulty: "medio",
      question: "Em entrevistas clínicas semiestruturadas voltadas à avaliação diagnóstica, por que se recomenda iniciar com perguntas abertas e afunilar progressivamente para perguntas mais fechadas e específicas?",
      options: [
        "Porque perguntas fechadas são proibidas pelo Código de Ética nos primeiros trinta minutos de qualquer sessão.",
        "Porque perguntas abertas favorecem narrativa espontânea e reduzem indução, enquanto perguntas fechadas checam lacunas e critérios específicos.",
        "Porque iniciar com perguntas abertas elimina a necessidade de realizar anamnese desenvolvimental posterior.",
        "Porque perguntas fechadas impedem o estabelecimento de empatia mesmo quando aplicadas ao final do encontro."
      ],
      correctIndex: 1,
      explanation: "A técnica do funil na entrevista psicológica (Cunha, 2000; Hutz et al., 2016) inicia com questões amplas para observar a organização espontânea do discurso, prioridades afetivas e vocabulário do sujeito sem sugestioná-lo; só depois emprega perguntas diretivas/fechadas para precisar cronologia, frequência, intensidade e diagnósticos diferenciais."
    },
    {
      id: "ava-teoria-tecnicas-e19",
      difficulty: "medio",
      question: "Qual critério psicométrico e clínico fundamental deve orientar o psicólogo ao decidir se vale a pena acrescentar um terceiro instrumento a uma bateria avaliativa já composta por entrevista e dois testes?",
      options: [
        "O aumento proporcional do valor dos honorários e da extensão em páginas do laudo psicológico.",
        "A garantia de que o terceiro teste meça exatamente a mesma faceta do segundo para redundância total.",
        "A validade incremental do novo instrumento frente às hipóteses clínicas, ponderando custo, tempo e fadiga do avaliando.",
        "A preferência pessoal do psicólogo por aplicar sempre a mesma bateria completa em todos os clientes."
      ],
      correctIndex: 2,
      explanation: "Hunsley & Meyer (2003) enfatizam o princípio da validade incremental e da parcimônia: cada técnica incluída precisa responder a uma hipótese específica e agregar informação nova além das fontes já coletadas. Baterias inchadas e redundantes aumentam fadiga, custo e chance estatística de falsos positivos."
    },
    {
      id: "ava-teoria-tecnicas-e20",
      difficulty: "medio",
      question: "Em uma avaliação da atenção sustentada, o avaliando apresenta desempenho excelente nos primeiros dois minutos de uma tarefa computadorizada, mas acumula omissões acentuadas nos últimos dez minutos. Que característica técnica da tarefa permitiu captar esse padrão?",
      options: [
        "O formato de autorrelato retrospectivo baseado na percepção subjetiva do avaliado sobre sua concentração.",
        "A natureza projetiva pouco estruturada do estímulo visual utilizado para evocar associações livres.",
        "A aplicação coletiva sem controle de tempo que permitiu ao examinando pausar sempre que desejou.",
        "A mensuração objetiva de desempenho contínuo ao longo do tempo (vigilância), registrando flutuações, omissões e comissões."
      ],
      correctIndex: 3,
      explanation: "Tarefas objetivas de desempenho contínuo (paradigma CPT — Continuous Performance Test) avaliam diretamente atenção sustentada, discriminação e controle inibitório ao longo do tempo, distinguindo erros por omissão (desatenção/queda de vigilância) de erros por comissão (impulsividade), dados que o autorrelato isolado frequentemente não discrimina."
    },
    {
      id: "ava-teoria-tecnicas-e21",
      difficulty: "medio",
      question: "Na avaliação psicológica de crianças pequenas ou adultos com escolaridade muito reduzida, por que inventários escritos de autorrelato longos exigem cautela técnica especial?",
      options: [
        "Porque exigem nível adequado de compreensão leitora, abstração verbal e autopercepção, sob risco de invalidar os escores.",
        "Porque o SATEPSI proíbe integralmente qualquer inventário de autorrelato para menores de dezoito anos.",
        "Porque pessoas com baixa escolaridade apresentam obrigatoriamente viés de simulação deliberada.",
        "Porque inventários escritos possuem fidedignidade sempre menor que a de entrevistas livres não estruturadas."
      ],
      correctIndex: 0,
      explanation: "Inventários de autorrelato pressupõem competência de leitura, compreensão de negações e metacognição compatíveis com a população normativa (Anastasi & Urbina, 2000). Quando esses requisitos não estão presentes, erros de compreensão distorcem os escores, exigindo priorizar entrevista adaptada, observação, heterorrelato e técnicas adequadas ao perfil."
    },
    {
      id: "ava-teoria-tecnicas-e22",
      difficulty: "medio",
      question: "Ao utilizar uma técnica expressiva/projetiva contemporânea aprovada no SATEPSI, qual regra de boa prática (Villemor-Amaral & Werlang, 2008) impede interpretações selvagens ou pseudocientíficas?",
      options: [
        "Interpretar o conteúdo simbólico de forma totalmente livre, ignorando tabelas normativas para valorizar a intuição.",
        "Seguir estritamente a padronização de aplicação, codificação empírica, normas brasileiras e convergência com outras fontes.",
        "Emitir diagnóstico nosológico definitivo a partir de um único indicador gráfico ou verbal isolado no protocolo.",
        "Substituir a anamnese clínica pela aplicação isolada da técnica projetiva para não contaminar a leitura simbólica."
      ],
      correctIndex: 1,
      explanation: "A tradição contemporânea baseada em evidências nos métodos projetivos/de desempenho (Villemor-Amaral & Werlang, 2008; Meyer et al., 2011) exige rigorosa padronização na aplicação e no inquérito, sistemas confiáveis de codificação com estudos de acordo entre juízes, referência normativa brasileira e integração multimétodo."
    },
    {
      id: "ava-teoria-tecnicas-e23",
      difficulty: "dificil",
      question: "Em um estudo comparativo sobre validade de métodos, verifica-se que duas medidas diferentes de ansiedade aplicadas ambas por autorrelato correlacionam-se em r = 0,68, enquanto uma medida de autorrelato e uma medida observacional de ansiedade correlacionam-se em r = 0,24. Qual fenômeno metodológico clássico (Campbell & Fiske, 1959) explica parte dessa diferença?",
      options: [
        "Invariância escalar perfeita entre todos os métodos de coleta comportamental.",
        "Efeito Flynn sobre os escores de ansiedade coletados em décadas diferentes.",
        "Variância compartilhada de método (monomethod bias), que infla correlações entre instrumentos do mesmo formato.",
        "Erro de Spearman-Brown causado pela divisão do inventário em itens pares e ímpares."
      ],
      correctIndex: 2,
      explanation: "Na Matriz Multitraço-Multimétodo (MTMM) de Campbell & Fiske (1959), instrumentos que compartilham o mesmo método (ex.: dois autorrelatos) compartilham também vieses específicos desse formato (desejabilidade social, aquiescência, estilo verbal), inflando artificialmente suas correlações em comparação com correlações heterométodo."
    },
    {
      id: "ava-teoria-tecnicas-e24",
      difficulty: "dificil",
      question: "Na avaliação da fidedignidade de uma observação sistemática conduzida por dois psicólogos independentes que registram a ocorrência (sim/não) de um comportamento raro em 100 intervalos de 10 segundos, por que o simples percentual bruto de concordância pode enganar?",
      options: [
        "Porque o percentual bruto só pode ser calculado quando o comportamento ocorre em exatamente 50% dos intervalos.",
        "Porque o percentual bruto exige distribuição perfeitamente normal dos escores de intervalo.",
        "Porque o percentual bruto tende a subestimar gravemente o acordo quando o comportamento é muito raro.",
        "Porque comportamentos muito raros geram alto acordo bruto por acaso nos intervalos vazios (não ocorrência), exigindo Kappa de Cohen."
      ],
      correctIndex: 3,
      explanation: "Se um comportamento ocorre em apenas 3% dos intervalos, dois observadores que simplesmente marquem 'ausente' quase sempre alcançarão ~94% de concordância bruta mesmo discordando nos casos críticos. O coeficiente Kappa de Cohen (ou índices específicos de ocorrência) desconta a concordância esperada ao acaso, oferecendo medida muito mais fidedigna."
    },
    {
      id: "ava-teoria-tecnicas-e25",
      difficulty: "dificil",
      question: "No modelo de avaliação da personalidade proposto por Robert Bornstein (2011; 2017), como a 'dissociação baseada em processos' explica que um paciente relate baixa dependência interpessoal no inventário objetivo, mas apresente altos indicadores de busca de apoio no teste de desempenho de personalidade?",
      options: [
        "Autorrelatos refletem traços autoatribuídos conscientes, enquanto métodos de desempenho ativam necessidades implícitas em tarefas menos estruturadas.",
        "O teste de desempenho necessariamente sofreu erro de codificação, pois traços de personalidade são sempre idênticos em qualquer nível de consciência.",
        "O inventário objetivo de autorrelato mede exclusivamente traços biológicos herdados sem influência da autoimagem.",
        "A discrepância prova tecnicamente que o paciente cometeu simulação deliberada para enganar o avaliador clínico."
      ],
      correctIndex: 0,
      explanation: "Bornstein (2011; 2017) demonstrou que motivos autoatribuídos (acessados por autorrelato, filtrados pela autoimagem consciente) e motivos implícitos (acessados por testes de desempenho) são construtos distintos que preveem comportamentos em situações diferentes — e sua divergência (ex.: negação consciente de dependência implícita) é um dado clínico riquíssimo."
    },
    {
      id: "ava-teoria-tecnicas-e26",
      difficulty: "dificil",
      question: "Na aplicação de testes cognitivos padronizados com tarefas cronometradas e registro de erros, qual abordagem clínica contemporânea conhecida como 'Abordagem de Processos de Boston' (Edith Kaplan) enriquece a leitura puramente quantitativa dos escores?",
      options: [
        "Substituir integralmente as normas populacionais por interpretações simbólicas livres sem pontuação.",
        "Analisar qualitativamente como o sujeito resolve ou falha na tarefa (estratégias, tipos de erro e benefício de pistas), além do escore normativo.",
        "Interromper qualquer teste padronizado antes do tempo previsto para evitar frustração do examinando.",
        "Utilizar exclusivamente tarefas de autorrelato para mensurar funções executivas e memória episódica."
      ],
      correctIndex: 1,
      explanation: "A Abordagem de Processos de Boston (Kaplan; Milberg et al.) mostra que dois pacientes podem obter o mesmo escore numérico baixo por razões neuropsicológicas completamente distintas (ex.: falha de atenção, déficit visuoespacial ou rigidez executiva). Preservar a padronização normativa e analisar também as estratégias e erros (testando limites ao final, se indicado) maximiza a precisão clínica."
    },
    {
      id: "ava-teoria-tecnicas-e27",
      difficulty: "dificil",
      question: "Em um teste objetivo de autorrelato com escala Likert, o construto avaliado tem 10 itens redigidos na direção direta e 10 itens redigidos na direção invertida (negativa) para controlar aquiescência. Na análise fatorial, surge um segundo fator composto apenas pelos itens invertidos. O que isso frequentemente representa?",
      options: [
        "Prova definitiva de que o construto psicológico é sempre bidimensional com dois fatores substantivos opostos.",
        "Falha fatal que obriga a descartar todos os inventários de autorrelato da prática psicológica.",
        "Um 'fator de método' (method effect) induzido pela redação negativa/complexa dos itens invertidos, exigindo modelagem específica.",
        "Evidência de alta validade discriminante entre inteligência verbal e estabilidade emocional."
      ],
      correctIndex: 2,
      explanation: "Na psicometria de autorrelatos (Podsakoff et al., 2003; Marsh), itens invertidos reduzem a aquiescência, mas frequentemente geram um fator espúrio de método devido a distrações de leitura ou processamento cognitivo de duplas negações. Modelos bifator ou de traço-método (CTCM-1) permitem separar esse efeito de método da dimensionalidade real do construto."
    },
    {
      id: "ava-teoria-tecnicas-e28",
      difficulty: "dificil",
      question: "Ao aplicar entrevistas diagnósticas totalmente estruturadas (como módulos baseados no DSM/CID) em pesquisas epidemiológicas versus entrevistas semiestruturadas conduzidas por clínicos experientes, qual é a vantagem distintiva da semiestruturada na prática clínica?",
      options: [
        "A semiestruturada dispensa treinamento clínico prévio, podendo ser aplicada por entrevistadores leigos.",
        "A semiestruturada elimina totalmente qualquer julgamento clínico do entrevistador ao usar perguntas fechadas rígidas.",
        "A semiestruturada proíbe investigar diagnósticos diferenciais médicos ou uso de substâncias psicoativas.",
        "A semiestruturada permite ao clínico esclarecer termos ambíguos, sondar exemplos concretos e julgar se o sintoma atinge limiar clínico."
      ],
      correctIndex: 3,
      explanation: "Em entrevistas totalmente estruturadas, a resposta 'sim' do respondente é aceita literalmente mesmo se ele interpretou mal o termo (ex.: confundindo nervosismo passageiro com ataque de pânico). Entrevistas semiestruturadas (como a SCID-5-CV) combinam cobertura sistemática de critérios com sondagem clínica qualificada, reduzindo falsos positivos."
    },
    {
      id: "ava-teoria-tecnicas-e29",
      difficulty: "dificil",
      question: "Na psicometria das técnicas observacionais, o que caracteriza o fenômeno de 'deriva do observador' (observer drift) ao longo de um projeto ou processo avaliativo prolongado?",
      options: [
        "A mudança gradual e não intencional na forma como o observador interpreta ou aplica as categorias de codificação ao longo do tempo.",
        "O deslocamento físico do observador para outro cômodo visando diminuir a reatividade da criança observada.",
        "A melhora espontânea do comportamento do sujeito avaliado após a terceira sessão de observação.",
        "A perda de validade de conteúdo causada pela troca do manual normativo após quinze anos de uso."
      ],
      correctIndex: 0,
      explanation: "A deriva do observador (observer drift; Kazdin, 2011) ocorre quando, com o passar das sessões, os observadores vão sutilmente alterando seus limiares decisórios em relação às definições operacionais originais, comprometendo a fidedignidade temporal dos registros. Recalibrações periódicas e checagens cegas de acordo interobservadores previnem esse viés."
    },
    {
      id: "ava-teoria-tecnicas-e30",
      difficulty: "dificil",
      question: "Na escolha de testes de desempenho máximo para avaliar raciocínio fluido (Gf) em uma bateria baseada no modelo CHC (Cattell-Horn-Carroll), qual característica define com maior rigor esse fator amplo?",
      options: [
        "Amplitude de vocabulário adquirido, conhecimentos culturais acumulados e domínio da linguagem formal escolar.",
        "Capacidade de resolver problemas novos e abstratos por indução e dedução, com mínima dependência de conhecimentos previamente memorizados.",
        "Velocidade motora pura para copiar símbolos simples sob estrito limite de sessenta segundos.",
        "Habilidade exclusiva de recordar listas de palavras ouvidas vinte minutos antes após interferência."
      ],
      correctIndex: 1,
      explanation: "No modelo psicométrico CHC (Schneider & McGrew, 2018; Primi, 2003), a Inteligência Fluida (Gf) refere-se ao raciocínio deliberado frente a tarefas novas (indução, raciocínio sequencial e quantitativo), diferenciando-se da Inteligência Cristalizada (Gc — conhecimentos e linguagem acumulados), da Velocidade de Processamento (Gs) e da Memória de Longo Prazo (Glr)."
    },
    {
      id: "ava-teoria-tecnicas-e31",
      difficulty: "dificil",
      question: "Por que a literatura em avaliação infantil recomenda cautela ao usar exclusivamente a 'observação momentânea' (amostragem de tempo momentânea, registrando o comportamento apenas no instante final de cada intervalo) para condutas breves e de baixa frequência, como agressões físicas súbitas?",
      options: [
        "Porque a amostragem momentânea superestima drasticamente a frequência de eventos raros e instantâneos.",
        "Porque a amostragem momentânea exige obrigatoriamente gravação em vídeo com três câmeras simultâneas.",
        "Porque eventos muito breves e raros tendem a ocorrer entre as marcações pontuais e passar despercebidos, gerando subestimação severa.",
        "Porque a amostragem momentânea só é válida para registrar respostas verbais em entrevistas clínicas individuais."
      ],
      correctIndex: 2,
      explanation: "A amostragem temporal momentânea (momentary time sampling) é prática para estados contínuos de média/alta frequência (ex.: engajamento em sala de aula), pois o observador checa o sujeito apenas ao soar o sinal do intervalo. Contudo, para eventos discretos, raros e rápidos (ex.: bater num colega), tende a perder ocorrências críticas; nesses casos, usa-se amostragem de eventos."
    },
    {
      id: "ava-teoria-tecnicas-e32",
      difficulty: "dificil",
      question: "Em uma avaliação multimétodo para diagnóstico diferencial de transtorno de personalidade, qual combinação de técnicas exemplifica melhor o princípio da complementaridade metodológica (Hutz et al., 2016; Meyer et al., 2001)?",
      options: [
        "Aplicar três inventários diferentes de autorrelato de personalidade no mesmo dia sem realizar anamnese.",
        "Aplicar apenas um método projetivo gráfico e concluir o diagnóstico sem checar o funcionamento cotidiano.",
        "Entrevistar exclusivamente um familiar próximo, dispensando o contato direto com o avaliando.",
        "Integrar entrevista semiestruturada longitudinal, inventário objetivo de autorrelato (SATEPSI), teste de desempenho de personalidade e informações contextuais."
      ],
      correctIndex: 3,
      explanation: "A complementaridade multimétodo (Meyer et al., 2001; Hutz et al., 2016) busca cruzar fontes com forças e limitações distintas: história longitudinal (entrevista/anamnese), percepção consciente estruturada (autorrelato), processamento afetivo-perceptivo em ato (teste de desempenho) e dados ecológicos/heterorrelato, evitando a redundância monométodo."
    }
  ]);

  // =========================================================================
  // 5. PSICODIAGNOSTICO & ENTREVISTA CLINICA (20 Q: 7F, 7M, 6D)
  // =========================================================================
  add("ava-problema-pratica", [
    {
      id: "ava-problema-pratica-e01",
      difficulty: "facil",
      question: "Na obra clássica de Jurema Alcides Cunha (2000) e de Hutz et al. (2016), qual característica define o psicodiagnóstico clínico frente a um processo psicoterapêutico de longo prazo?",
      options: [
        "É um processo científico, interventivo/compreensivo e limitado no tempo, voltado a investigar demandas e subsidiar encaminhamentos.",
        "É um processo terapêutico sem previsão de encerramento focado exclusivamente na elaboração livre de sonhos.",
        "É uma triagem administrativa automática que dispensa vínculo clínico e formulação de hipóteses diagnósticas.",
        "É um exame puramente neurológico conduzido sem entrevista prévia nem devolução dos resultados ao paciente."
      ],
      correctIndex: 0,
      explanation: "Cunha (2000) e Hutz et al. (2016) definem o psicodiagnóstico como processo científico com início, meio e fim definidos (limitado no tempo), que utiliza métodos e técnicas psicológicas para compreender problemas à luz de pressupostos teóricos, testar hipóteses, avaliar forças/vulnerabilidades e orientar intervenções."
    },
    {
      id: "ava-problema-pratica-e02",
      difficulty: "facil",
      question: "No estabelecimento do contrato e do enquadre (setting) do psicodiagnóstico (Ocampo, Arzeno & Piccolo; Cunha), quais elementos devem ser combinados com clareza logo nos encontros iniciais?",
      options: [
        "Apenas o diagnóstico preliminar fechado e a lista secreta de todos os itens dos testes que serão aplicados.",
        "Objetivos da avaliação, estimativa de encontros, horários, honorários, papéis, sigilo e previsão de devolutiva.",
        "Exclusivamente o compromisso do cliente de concordar integralmente com todas as conclusões do psicólogo.",
        "A dispensa do pagamento de sessões faltosas em troca da autorização para publicar o caso em redes sociais."
      ],
      correctIndex: 1,
      explanation: "O enquadre no psicodiagnóstico (Ocampo et al., 1981; Hutz et al., 2016) estabelece constantes espaciais, temporais e éticas — esclarecendo demanda, papéis, previsão de sessões, sigilo (e seus limites, especialmente com crianças/adolescentes ou terceiros) e entrevista devolutiva — criando segurança e reduzindo ansiedades persecutórias."
    },
    {
      id: "ava-problema-pratica-e03",
      difficulty: "facil",
      question: "Na teoria da entrevista clínica diagnóstica (Ocampo, Arzeno & Piccolo; Arzeno, 1995), qual é a diferença entre 'motivo manifesto' e 'motivo latente' da consulta?",
      options: [
        "O motivo manifesto é trazido pelos testes projetivos; o motivo latente é trazido pela escola da criança.",
        "O motivo manifesto refere-se a sintomas médicos orgânicos; o motivo latente refere-se apenas a problemas financeiros.",
        "O motivo manifesto é a queixa explícita inicialmente declarada; o motivo latente envolve conflitos ou angústias subjacentes menos conscientes.",
        "O motivo manifesto é sempre falso e deve ser descartado; o motivo latente é o único foco legítimo da anamnese."
      ],
      correctIndex: 2,
      explanation: "Ocampo et al. (1981) e Arzeno (1995) diferenciam o motivo manifesto (aquilo que o paciente ou a família verbalizam conscientemente ao buscar ajuda, muitas vezes o mais aceitável socialmente) do motivo latente (ansiedades, conflitos vinculares ou fantasias de doença e cura subjacentes que emergem ao longo do processo)."
    },
    {
      id: "ava-problema-pratica-e04",
      difficulty: "facil",
      question: "Na classificação dos objetivos do psicodiagnóstico sistematizada por Jurema Alcides Cunha (2000), o que caracteriza o objetivo denominado 'diagnóstico diferencial'?",
      options: [
        "Descrever apenas o nível de inteligência geral sem investigar aspectos emocionais ou comportamentais.",
        "Encaminhar o paciente diretamente para a escola sem comparar alternativas diagnósticas possíveis.",
        "Estimar exclusivamente a gravidade estatística do sintoma por meio de um único questionário de triagem.",
        "Investigar irregularidades e nuances sintomáticas para distinguir entre dois ou mais quadros clínicos com apresentações semelhantes."
      ],
      correctIndex: 3,
      explanation: "Cunha (2000) sistematiza múltiplos objetivos do psicodiagnóstico (classificação simples, descrição, classificação nosológica, diagnóstico diferencial, avaliação compreensiva, entendimento dinâmico, prevenção, prognóstico e perícia). O diagnóstico diferencial discrimina entre hipóteses concorrentes que compartilham sinais superficiais (ex.: TDAH vs. transtorno de ansiedade)."
    },
    {
      id: "ava-problema-pratica-e05",
      difficulty: "facil",
      question: "Na Hora de Jogo Diagnóstica com crianças (Efron, Fainberg, Kleiner, Sigal & Woscoboinik em Ocampo et al.), qual é o papel da 'caixa lúdica' oferecida à criança?",
      options: [
        "Disponibilizar materiais estruturados e pouco estruturados variados que permitam expressar simbolização, afetos e recursos.",
        "Fornecer exclusivamente jogos pedagógicos de matemática e ortografia para medir desempenho escolar direto.",
        "Oferecer apenas brinquedos eletrônicos padronizados para avaliar velocidade de reação motora infantil.",
        "Restringir o brincar a um único boneco de plástico para padronizar rigidamente o conteúdo temático da sessão."
      ],
      correctIndex: 0,
      explanation: "Segundo Efron et al. (em Ocampo et al., 1981) e Krug, Trentini & Bandeira (em Hutz et al., 2016), a caixa lúdica reúne materiais estruturados (bonecos, animais, carrinhos, utensílios) e pouco estruturados (papel, lápis, massinha, tesoura, cola, barbante) em uma caixa aberta, permitindo observar a escolha, organização, simbolização e manejo emocional da criança."
    },
    {
      id: "ava-problema-pratica-e06",
      difficulty: "facil",
      question: "Por que a literatura contemporânea de psicodiagnóstico (Cunha; Hutz et al., 2016) rejeita o uso de uma 'bateria fixa padrão' aplicada indistintamente a todos os pacientes?",
      options: [
        "Porque o uso de qualquer bateria de testes psicológicos foi abolido no psicodiagnóstico clínico atual.",
        "Porque a seleção de técnicas deve derivar das hipóteses clínicas específicas, da demanda e das características do avaliando.",
        "Porque baterias flexíveis dispensam o levantamento prévio de hipóteses e a realização de entrevista inicial.",
        "Porque aplicar menos de dez instrumentos no mesmo processo impede qualquer integração clínica válida."
      ],
      correctIndex: 1,
      explanation: "O psicodiagnóstico segue o raciocínio hipotético-dedutivo (Cunha, 2000; Hutz et al., 2016): a bateria é planejada sob medida para testar as hipóteses surgidas na entrevista inicial e na anamnese, considerando idade, escolaridade, estado emocional e fadiga do sujeito — evitando excessos desnecessários ou lacunas críticas."
    },
    {
      id: "ava-problema-pratica-e07",
      difficulty: "facil",
      question: "Durante a anamnese infantil realizada com os pais, por que o psicólogo investiga cuidadosamente os marcos do desenvolvimento neuropsicomotor, linguagem, sono, alimentação e histórico escolar?",
      options: [
        "Para substituir integralmente a consulta pediátrica e prescrever medicações neurológicas quando necessário.",
        "Para provar culpabilidade parental pela queixa atual e justificar o encerramento precoce da avaliação.",
        "Para situar a queixa atual na linha temporal do desenvolvimento, diferenciando quadros precoces de alterações reativas recentes.",
        "Para preencher páginas obrigatórias do prontuário sem que esses dados interfiram na escolha dos testes."
      ],
      correctIndex: 2,
      explanation: "A anamnese desenvolvimental fornece o eixo longitudinal indispensável para compreender o caso (Hutz et al., 2016): identificar se dificuldades de atenção ou linguagem estiveram presentes desde a primeira infância ou surgiram após um evento estressor recente muda radicalmente as hipóteses diagnósticas e o plano de cuidado."
    },
    {
      id: "ava-problema-pratica-e08",
      difficulty: "medio",
      question: "Na técnica clássica da Hora de Jogo Diagnóstica (Efron et al. em Ocampo et al.), qual conjunto reúne indicadores técnicos observados sistematicamente pelo psicólogo durante o brincar infantil?",
      options: [
        "Apenas velocidade de leitura oral, precisão ortográfica e escore bruto de vocabulário receptivo.",
        "Exclusivamente o tempo que a criança leva para guardar os brinquedos ao final dos cinquenta minutos.",
        "Somente o número de vezes em que a criança solicita a presença dos pais fora da sala de atendimento.",
        "Escolha de brinquedos, modalidade de brincadeira, personificação, motricidade, criatividade, capacidade simbólica e tolerância à frustração."
      ],
      correctIndex: 3,
      explanation: "Efron et al. (em Ocampo et al., 1981) sistematizaram oito indicadores centrais para analisar a Hora de Jogo Diagnóstica: escolha de brinquedos e brincadeiras, modalidade de brincadeira (plasticidade, rigidez ou estereotipia), personificação, motricidade, criatividade, capacidade simbólica, tolerância à frustração e adequação à realidade."
    },
    {
      id: "ava-problema-pratica-e09",
      difficulty: "medio",
      question: "No planejamento da sequência de aplicação dos instrumentos ao longo das sessões de psicodiagnóstico (Ocampo et al.; Cunha), qual critério clínico orienta a ordem das técnicas?",
      options: [
        "Começar por técnicas menos ansiogênicas e mais estruturadas, deixando técnicas mais mobilizadoras para após a consolidação do vínculo e encerrando de modo continente.",
        "Aplicar sempre a técnica mais ansiogênica e emocionalmente desorganizadora nos primeiros dez minutos da sessão inicial.",
        "Concentrar todos os testes cognitivos e projetivos em uma única maratona de quatro horas sem intervalos para evitar reflexão.",
        "Seguir estritamente a ordem alfabética dos nomes das editoras independentemente do estado emocional do paciente."
      ],
      correctIndex: 0,
      explanation: "A organização sequencial da bateria (Ocampo et al., 1981; Cunha, 2000) respeita a economia emocional e cognitiva do avaliando: inicia-se com tarefas menos ameaçadoras que consolidam o rapport, intercala-se o esforço cognitivo para evitar fadiga e evita-se encerrar a sessão deixando o paciente em desorganização afetiva sem acolhimento."
    },
    {
      id: "ava-problema-pratica-e10",
      difficulty: "medio",
      question: "Na condução da entrevista inicial com pais que trazem um adolescente de 15 anos contra a sua vontade ('ele só joga videogame e não obedece'), qual manejo de contrato e enquadre favorece o engajamento ético do jovem?",
      options: [
        "Alinhar-se totalmente aos pais e prometer relatar a eles cada palavra confidenciada pelo adolescente nas sessões.",
        "Pactuar limites claros de sigilo com pais e adolescente, dar voz própria ao jovem desde o início e construir objetivos que façam sentido para ele.",
        "Dispensar integralmente a entrevista com os pais para demonstrar lealdade exclusiva ao adolescente.",
        "Iniciar diretamente aplicando testes de personalidade sem explicar ao jovem quem solicitou a avaliação."
      ],
      correctIndex: 1,
      explanation: "No psicodiagnóstico com adolescentes (Hutz et al., 2016; Arzeno, 1995), a aliança exige transparência sobre o sigilo (o que é confidencial vs. situações de risco que exigem compartilhamento) e reconhecimento do jovem como sujeito ativo — não mero objeto da queixa dos pais — evitando colocá-lo em posição persecutória."
    },
    {
      id: "ava-problema-pratica-e11",
      difficulty: "medio",
      question: "Durante a etapa de integração clínica dos dados no psicodiagnóstico (Hutz et al., 2016), o psicólogo observa que, além de sintomas ansiosos relevantes, o paciente apresenta excelente rede de apoio familiar, alta metacognição e forte preservação funcional no trabalho. Por que registrar esses aspectos é tecnicamente essencial?",
      options: [
        "Apenas para suavizar artificialmente o texto da entrevista devolutiva e agradar ao paciente.",
        "Porque fatores protetivos invalidam automaticamente a presença de qualquer transtorno de ansiedade.",
        "Porque uma avaliação compreensiva integra vulnerabilidades e recursos/forças, sendo esses fatores decisivos para o prognóstico e o plano terapêutico.",
        "Porque o psicodiagnóstico moderno foca exclusivamente aspectos positivos e omite dificuldades clínicas."
      ],
      correctIndex: 2,
      explanation: "Hutz et al. (2016) e Cunha (2000) sublinham que o psicodiagnóstico não é um inventário de déficits: mapear recursos cognitivos, estratégias de enfrentamento saudáveis e suportes ambientais (fatores protetivos) é fundamental para estimar prognóstico, formular intervenções realistas e promover uma devolutiva fortalecedora."
    },
    {
      id: "ava-problema-pratica-e12",
      difficulty: "medio",
      question: "No planejamento da entrevista devolutiva infantil (Ocampo et al.; Arzeno; Hutz et al., 2016), como se recomenda organizar a devolução das informações para a criança e para os responsáveis legais?",
      options: [
        "Realizar a devolutiva exclusivamente com os pais e orientá-los a não contar nada à criança sobre o processo.",
        "Entregar o laudo escrito cheio de termos técnicos para a criança de sete anos ler sozinha em casa.",
        "Comunicar primeiro à escola e ao pediatra, deixando os pais por último para evitar questionamentos.",
        "Realizar devolutiva dialogada com os responsáveis e também uma sessão devolutiva adaptada (lúdica/acessível) com a própria criança."
      ],
      correctIndex: 3,
      explanation: "Ocampo et al. (1981) e Hutz et al. (2016) defendem que a criança também é protagonista da avaliação: após o diálogo aprofundado com os pais (respeitando seu papel protetor e de decisão), conduz-se uma devolutiva com a criança em linguagem acessível ou lúdica, ajudando-a a dar sentido à experiência, reduzir fantasias persecutórias e encerrar o vínculo."
    },
    {
      id: "ava-problema-pratica-e13",
      difficulty: "medio",
      question: "Durante a entrevista de anamnese com um adulto que busca psicodiagnóstico por 'perda de memória e esgotamento', o avaliador percebe incongruência entre o discurso otimista verbalizado e sinais não verbais acentuados (choro contido, lentificação psicomotora e tremor fino). Qual conduta técnica é mais apropriada?",
      options: [
        "Registrar objetivamente a discrepância verbal/não verbal como hipótese clínica a explorar com acolhimento, sem confronto abrupto.",
        "Desconsiderar completamente a expressão não verbal e anotar apenas o que foi declarado verbalmente.",
        "Confrontar imediatamente o paciente acusando-o de estar ocultando informações relevantes na primeira sessão.",
        "Interromper a entrevista de anamnese e emitir imediatamente diagnóstico de transtorno depressivo maior."
      ],
      correctIndex: 0,
      explanation: "Na entrevista psicológica clínica (Tavares em Cunha, 2000; Hutz et al., 2016), a comunicação não verbal e as incongruências entre afeto e discurso são dados semiológicos preciosos. Devem ser registrados descritivamente e investigados com tato e empatia ao longo do processo, articulados às demais fontes."
    },
    {
      id: "ava-problema-pratica-e14",
      difficulty: "medio",
      question: "No método hipotético-dedutivo do psicodiagnóstico (Cunha, 2000; Bandeira, Trentini & Krug em Hutz et al., 2016), qual é o papel da 'formulação de hipóteses iniciais' logo após as primeiras entrevistas?",
      options: [
        "Fechar precocemente o diagnóstico definitivo antes de aplicar qualquer instrumento para economizar sessões.",
        "Orientar de modo lógico e flexível a escolha de instrumentos e observações capazes tanto de corroborar quanto de refutar cada hipótese.",
        "Impedir que novas hipóteses surjam ao longo da testagem, mantendo inalterada a impressão da primeira hora.",
        "Substituir a etapa de integração clínica pela simples soma de acertos obtidos na primeira entrevista."
      ],
      correctIndex: 1,
      explanation: "As hipóteses iniciais são provisórias e falseáveis (raciocínio científico hipotético-dedutivo): servem como bússola para planejar a bateria avaliativa e devem ser continuamente revisadas, refinadas ou descartadas conforme emergem dados convergentes ou divergentes nas etapas seguintes."
    },
    {
      id: "ava-problema-pratica-e15",
      difficulty: "dificil",
      question: "Em um psicodiagnóstico adulto, o paciente mostra excelente desempenho nos testes de inteligência e memória, mas apresenta forte desorganização executiva e sofrimento intenso no relato cotidiano, sem correspondência nos testes objetivos de consultório. À luz da integração clínica (Hutz et al., 2016; Gioia & Isquith), qual explicação é mais consistente?",
      options: [
        "Os testes objetivos invalidam o relato cotidiano, comprovando que as queixas diárias do paciente são inexistentes.",
        "O avaliador deve reaplicar os mesmos testes na sessão seguinte esperando que o desempenho caia para a faixa deficitária.",
        "O ambiente estruturado e silencioso do consultório pode compensar momentaneamente falhas executivas que emergem em demandas reais abertas e emocionais.",
        "A divergência obriga a suspender a entrevista devolutiva até que o paciente realize exames de neuroimagem funcional."
      ],
      correctIndex: 2,
      explanation: "A avaliação ecológica das funções executivas (Gioia & Isquith; Malloy-Diniz et al.; Hutz et al., 2016) destaca que o consultório oferece estrutura externa, metas claras e baixo ruído — funcionando como 'prótese executiva'. Assim, escores preservados em tarefas estruturadas não invalidam queixas funcionais em ambientes complexos; a integração deve cruzar testes, escalas ecológicas e história de vida."
    },
    {
      id: "ava-problema-pratica-e16",
      difficulty: "dificil",
      question: "Durante a entrevista devolutiva de um psicodiagnóstico clínico, os pais de uma criança reagem com forte negação e raiva diante da hipótese de transtorno do neurodesenvolvimento, afirmando que 'é apenas preguiça estimulada pela escola'. Qual manejo clínico-ético é mais adequado (Ocampo et al.; Hutz et al., 2016)?",
      options: [
        "Insistir rigidamente nos desvios-padrão dos testes até que os pais admitam o diagnóstico na mesma hora.",
        "Retirar a hipótese clínica do laudo para evitar conflito interpessoal e preservar a relação com a família.",
        "Encerrar a sessão de imediato e encerrar qualquer disponibilidade de diálogo futuro por falta de colaboração.",
        "Acolher o impacto emocional e o luto simbólico, validar recursos da criança, traduzir achados em exemplos concretos e oferecer espaço de retorno."
      ],
      correctIndex: 3,
      explanation: "Na entrevista devolutiva (Ocampo et al., 1981; Arzeno, 1995; Hutz et al., 2016), resistências e negação frequentemente expressam dor, medo de estigma ou culpa parental. O manejo ético exige empatia sem renunciar à verdade técnica: regular o ritmo, ancorar os achados em comportamentos observados pela própria família, destacar potencialidades e, se necessário, desdobrar a devolutiva em mais de um encontro."
    },
    {
      id: "ava-problema-pratica-e17",
      difficulty: "dificil",
      question: "No modelo de 'Psicodiagnóstico Interventivo' desenvolvido na clínica brasileira (Ancona-Lopez, 1995; Barbieri, 2010; Paulo & Tardivo), o que diferencia essa modalidade do psicodiagnóstico tradicional estritamente classificatório?",
      options: [
        "Integra intervenções compreensivas e devolutivas parciais ao longo do próprio processo avaliativo, promovendo ressignificações desde as primeiras sessões.",
        "Elimina o uso de instrumentos psicológicos padronizados e substitui a entrevista inicial por dinâmicas grupais.",
        "Proíbe a formulação de hipóteses diagnósticas e o encaminhamento para psicoterapia ou outros especialistas.",
        "Restringe-se exclusivamente a avaliações compulsórias judiciais em varas criminais de grande complexidade."
      ],
      correctIndex: 0,
      explanation: "O Psicodiagnóstico Interventivo (tradição brasileira liderada por Marília Ancona-Lopez, Valéria Barbieri e outros, em diálogo com a Avaliação Terapêutica de Finn) articula investigação rigorosa e escuta transformadora durante o próprio processo, realizando devoluções e intervenções pontuais ao longo dos encontros em vez de concentrar toda a compreensão apenas no encerramento."
    },
    {
      id: "ava-problema-pratica-e18",
      difficulty: "dificil",
      question: "Na análise clínica da Hora de Jogo Diagnóstica (Efron et al. em Ocampo et al.), uma criança de 6 anos manipula repetitivamente dois blocos de maneira mecânica e rígida por 40 minutos, sem enredo simbólico, sem variações frente a frustrações e ignorando a presença do avaliador. Qual leitura clínica rigorosa corresponde a esse achado?",
      options: [
        "Esse recorte isolado confirma definitivamente o diagnóstico de transtorno do espectro autista sem necessidade de outras fontes.",
        "Evidencia modalidade lúdica empobrecida/estereotipada e baixa plasticidade simbólica, constituindo indicador clínico a integrar com anamnese, escola e demais técnicas.",
        "Indica simplesmente alta concentração acadêmica e excelente tolerância à frustração típica dos seis anos.",
        "Comprova falha na composição da caixa lúdica, devendo-se desconsiderar o encontro no processo avaliativo."
      ],
      correctIndex: 1,
      explanation: "Na leitura técnica de Efron et al. (em Ocampo et al., 1981), rigidez, ausência de enredo simbólico e desconexão relacional são indicadores relevantes de modalidade lúdica estereotipada e restrição na capacidade simbólica/comunicativa. Contudo, nenhum achado de sessão única fecha diagnóstico sozinho: deve ser triangulado com história desenvolvimental, observação em outros contextos e instrumentos pertinentes."
    },
    {
      id: "ava-problema-pratica-e19",
      difficulty: "dificil",
      question: "Ao revisar todos os protocolos antes da síntese final de um psicodiagnóstico, o psicólogo percebe uma contradição marcante: na anamnese e na escola a criança aparece extremamente inibida, mas em um teste cognitivo de linguagem e em entrevista lúdica individual mostrou-se expansiva, criativa e segura. Qual é o procedimento de integração mais rigoroso?",
      options: [
        "Eliminar do laudo os dados da entrevista lúdica para apresentar um perfil coerente e homogêneo à escola.",
        "Declarar que a professora exagerou os sintomas escolares e recomendar troca imediata de instituição de ensino.",
        "Analisar o contraste sob a ótica da especificidade contextual (ex.: ansiedade social em grupo vs. segurança na relação diádica), formulando hipóteses de manejo.",
        "Reaplicar todos os testes cognitivos até obter escores rebaixados compatíveis com a queixa inicial escolar."
      ],
      correctIndex: 2,
      explanation: "A integração clínica madura (Cunha, 2000; Hutz et al., 2016) valoriza divergências situacionais em vez de apagá-las: a criança que floresce em relação um-a-um segura, mas se retrai em grupo amplo, aponta hipóteses como ansiedade social, inibição frente à exposição coletiva ou dinâmica específica da sala de aula, direcionando intervenções altamente precisas."
    },
    {
      id: "ava-problema-pratica-e20",
      difficulty: "dificil",
      question: "Em um psicodiagnóstico clínico com adulto que revela ideação suicida estruturada com plano concreto na terceira entrevista de testagem, qual conduta ética e clínica deve prevalecer imediatamente?",
      options: [
        "Manter sigilo absoluto e continuar aplicando a bateria planejada até o encerramento previsto em duas semanas.",
        "Encerrar o contrato de imediato e solicitar que o paciente procure outro profissional sem oferecer encaminhamento.",
        "Ignorar o relato naquele momento para não contaminar a padronização do inventário de personalidade programado.",
        "Priorizar a proteção à vida: pausar a testagem, realizar manejo imediato de crise, acionar rede de apoio/saúde conforme Art. 10º do CEPP e replanejar o processo."
      ],
      correctIndex: 3,
      explanation: "O compromisso clínico e ético com a vida supera o cronograma de testagem. Diante de risco iminente de autoextermínio, impõe-se acolhimento imediato, avaliação de risco, plano de segurança e, quando estritamente necessário à proteção do sujeito, quebra fundamentada de sigilo no limite mínimo necessário (CEPP, Art. 10º), suspendendo ou replanejando o psicodiagnóstico."
    }
  ]);

  // =========================================================================
  // 6. DOCUMENTOS & LAUDOS - RES. CFP 06/2019 (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("ava-problema-laudos", [
    {
      id: "ava-problema-laudos-e01",
      difficulty: "facil",
      question: "De acordo com o Art. 9º da Resolução CFP nº 06/2019, quais informações objetivas PODEM constar em uma Declaração emitida pela(o) psicóloga(o)?",
      options: [
        "Comparecimento do atendido e/ou acompanhante, acompanhamento psicológico realizado ou em realização, dias e horários.",
        "Sintomas emocionais observados nas últimas três sessões e hipótese diagnóstica provisória pela CID-11.",
        "Análise clínica da dinâmica familiar e recomendações psicoterapêuticas detalhadas para a chefia do trabalho.",
        "Resultados percentílicos obtidos em testes de atenção e parecer sobre aptidão definitiva para o cargo."
      ],
      correctIndex: 0,
      explanation: "O Art. 9º da Resolução CFP nº 06/2019 define a Declaração como documento sucinto de informações objetivas sobre a prestação do serviço (comparecimento, tempo de acompanhamento, dias e horários), proibindo expressamente o registro de sintomas, situações psicológicas ou diagnósticos."
    },
    {
      id: "ava-problema-laudos-e02",
      difficulty: "facil",
      question: "Qual modalidade documental da Resolução CFP nº 06/2019 tem por finalidade específica certificar uma determinada situação ou estado psicológico para justificar faltas, sugerir afastamento ou atestar aptidão/inaptidão?",
      options: [
        "Declaração de comparecimento.",
        "Atestado Psicológico.",
        "Relatório Multiprofissional.",
        "Parecer Psicológico técnico."
      ],
      correctIndex: 1,
      explanation: "Conforme o Art. 10º da Resolução CFP nº 06/2019, o Atestado Psicológico certifica uma situação, estado ou funcionamento psicológico resultante de avaliação psicológica prévia, visando afirmar condições específicas (justificar faltas/impedimentos, solicitar afastamento ou dispensa, ou atestar aptidão/inaptidão)."
    },
    {
      id: "ava-problema-laudos-e03",
      difficulty: "facil",
      question: "Segundo o Art. 11º da Resolução CFP nº 06/2019, quais são os cinco itens obrigatórios que compõem a estrutura formal do Relatório Psicológico?",
      options: [
        "Identificação, Anamnese familiar, Protocolos de testes, Diagnóstico CID e Referências.",
        "Capa, Queixa manifesta, Resultados psicométricos, Prognóstico e Assinatura de testemunha.",
        "Identificação, Descrição da demanda, Procedimento, Análise e Conclusão.",
        "Identificação, Descrição da demanda, Análise, Conclusão e Referências (sem Procedimento)."
      ],
      correctIndex: 2,
      explanation: "O Art. 11º da Resolução CFP nº 06/2019 estabelece cinco itens obrigatórios para o Relatório Psicológico: Identificação, Descrição da demanda, Procedimento, Análise e Conclusão (sendo as Referências facultativas no Relatório, obrigatórias no Laudo e no Parecer)."
    },
    {
      id: "ava-problema-laudos-e04",
      difficulty: "facil",
      question: "Na Resolução CFP nº 06/2019, por que o prontuário ou registro documental de atendimento (regido pela Res. CFP nº 01/2009) NÃO está listado entre as seis modalidades de documentos psicológicos?",
      options: [
        "Porque prontuários psicológicos foram abolidos e substituídos inteiramente por declarações simples.",
        "Porque apenas psicólogos hospitalares são obrigados a manter prontuário escrito dos atendimentos.",
        "Porque prontuários podem ser descartados após seis meses sem necessidade de guarda sigilosa.",
        "Porque o registro documental/prontuário é instrumento contínuo de guarda e acompanhamento técnico, distinto dos documentos emitidos a demandantes."
      ],
      correctIndex: 3,
      explanation: "A Res. CFP nº 01/2009 regula o registro documental (ou prontuário multiprofissional), obrigatório em toda atuação para registrar a história e evolução do serviço; já a Res. CFP nº 06/2019 disciplina os seis tipos de documentos escritos produzidos para comunicar informações a usuários, solicitantes ou instituições."
    },
    {
      id: "ava-problema-laudos-e05",
      difficulty: "facil",
      question: "Conforme o Art. 13º da Resolução CFP nº 06/2019, qual seção obrigatória do Laudo Psicológico diferencia sua estrutura formal de seis itens da estrutura de cinco itens do Relatório Psicológico?",
      options: [
        "A seção de Referências, obrigatória no Laudo (e no Parecer) para explicitar o lastro científico adotado.",
        "A seção de Identificação, exigida apenas no Laudo e dispensada no Relatório Psicológico.",
        "A seção de Conclusão, obrigatória no Laudo e proibida em Relatórios de psicoterapia.",
        "A seção de Anexos Brutos, exigida no Laudo para incluir folhas de respostas dos testes."
      ],
      correctIndex: 0,
      explanation: "No Art. 13º da Res. CFP nº 06/2019, o Laudo Psicológico possui seis itens obrigatórios: Identificação, Descrição da demanda, Procedimento, Análise, Conclusão e Referências. A exigência de Referências no Laudo (e no Parecer) reforça o rigor científico e metodológico da avaliação."
    },
    {
      id: "ava-problema-laudos-e06",
      difficulty: "facil",
      question: "Na seção 'Descrição da demanda' de um Relatório ou Laudo Psicológico (Res. CFP nº 06/2019), o que a(o) psicóloga(o) deve apresentar?",
      options: [
        "A interpretação final dos escores dos testes e as recomendações de encaminhamento clínico.",
        "As informações sobre o que motivou a busca pelo processo, quem solicitou e a justificativa da escolha dos procedimentos.",
        "A lista em ordem alfabética de todos os livros e artigos científicos consultados durante a formação.",
        "Os dados pessoais sigilosos de familiares não envolvidos diretamente na questão avaliada."
      ],
      correctIndex: 1,
      explanation: "A Descrição da demanda (Res. CFP nº 06/2019, Arts. 11º e 13º) narra as informações referentes à problemática apresentada e aos motivos, razões e expectativas que produziram o pedido do documento, fundamentando tecnicamente o porquê dos procedimentos adotados em seguida."
    },
    {
      id: "ava-problema-laudos-e07",
      difficulty: "facil",
      question: "Qual princípio ético-redacional da Resolução CFP nº 06/2019 proíbe a utilização de expressões como 'sujeito dissimulado por natureza', 'mãe tóxica' ou 'aluno preguiçoso e incapaz' em documentos psicológicos?",
      options: [
        "Princípio da neutralidade estatística absoluta, que proíbe descrever comportamentos observáveis.",
        "Princípio da confidencialidade editorial, que restringe o vocabulário a siglas psicométricas.",
        "Princípio técnico e ético de linguagem fundamentada, objetiva e não estigmatizante, alinhada aos direitos humanos.",
        "Princípio da brevidade máxima, que limita qualquer laudo psicológico a exatamente uma folha."
      ],
      correctIndex: 2,
      explanation: "A Res. CFP nº 06/2019 (Arts. 4º a 7º) determina que documentos psicológicos devem adotar linguagem técnica, clara, precisa e fundamentada, livre de juízos morais, preconceitos, rótulos estigmatizantes ou afirmações sem lastro empírico nos procedimentos realizados."
    },
    {
      id: "ava-problema-laudos-e08",
      difficulty: "facil",
      question: "De acordo com a Resolução CFP nº 06/2019, ao emitir um Atestado Psicológico recomendando afastamento temporário do trabalho por adoecimento psíquico, qual requisito prévio é indispensável?",
      options: [
        "Apenas o pedido verbal do paciente por mensagem de texto sem realização de atendimento avaliativo.",
        "A assinatura conjunta obrigatória de um médico do trabalho da empresa empregadora.",
        "A inclusão obrigatória da transcrição integral de todas as sessões de psicoterapia no corpo do atestado.",
        "A realização prévia de avaliação psicológica fundamentada que sustente tecnicamente a condição certificada."
      ],
      correctIndex: 3,
      explanation: "O Art. 10º da Res. CFP nº 06/2019 estabelece expressamente que o Atestado Psicológico resulta sempre de uma avaliação psicológica (com registro mantido em arquivo por no mínimo 5 anos), vedando emitir atestados graciosos ou desprovidos de fundamentação técnica."
    },
    {
      id: "ava-problema-laudos-e09",
      difficulty: "facil",
      question: "Ao entregar um Laudo Psicológico ao avaliado (ou responsável legal), qual cuidado documental previsto na Resolução CFP nº 06/2019 comprova o recebimento e protege o profissional?",
      options: [
        "Registrar protocolo de entrega assinado pelo destinatário (ou comprovante equivalente) aliado à entrevista devolutiva.",
        "Enviar o laudo aberto em grupo de aplicativo de mensagens para que vários familiares confirmem a leitura.",
        "Reter o único exemplar do laudo na clínica, permitindo apenas que o paciente tire foto da página final.",
        "Dispensar qualquer registro de entrega, bastando anotar na agenda pessoal o dia em que imprimiu o arquivo."
      ],
      correctIndex: 0,
      explanation: "A Res. CFP nº 06/2019 (Art. 17º) prevê que a entrega de Relatórios e Laudos deve ser acompanhada de entrevista devolutiva e registro formal de protocolo de entrega/recebimento, garantindo transparência, sigilo na tramitação e respaldo ético-jurídico para ambas as partes."
    },
    {
      id: "ava-problema-laudos-e10",
      difficulty: "medio",
      question: "Um paciente solicita ao seu psicoterapeuta um documento relatando a evolução clínica dos últimos oito meses de psicoterapia para entregar ao seu médico psiquiatra. Não foi conduzido um processo formal de avaliação psicológica. Qual modalidade da Res. CFP nº 06/2019 é a mais adequada?",
      options: [
        "Laudo Psicológico completo, pois toda comunicação dirigida a médicos exige formato de laudo.",
        "Relatório Psicológico, pois comunica atuação profissional e evolução clínica decorrentes de acompanhamento psicoterápico.",
        "Parecer Psicológico, pois responde a uma controvérsia científica sobre o diagnóstico psiquiátrico.",
        "Declaração simples, inserindo nela a descrição dos sintomas depressivos e da evolução terapêutica."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 06/2019 distingue com precisão: quando o documento comunica atuação profissional (como acompanhamento psicoterápico, evolução e encaminhamento) sem decorrer de processo formal de Avaliação Psicológica, a modalidade cabível é o Relatório Psicológico (Art. 11º). A Declaração proíbe sintomas."
    },
    {
      id: "ava-problema-laudos-e11",
      difficulty: "medio",
      question: "Na estrutura formal do Atestado Psicológico prevista no Art. 10º da Resolução CFP nº 06/2019, quais informações obrigatórias devem figurar no documento?",
      options: [
        "Apenas o nome do paciente, o código CID obrigatório e a rubrica simples da recepcionista da clínica.",
        "Seis seções idênticas às do Laudo Psicológico, incluindo Referências bibliográficas e descrição dos testes.",
        "Título, identificação do atendido, solicitante, finalidade, descrição das condições psicológicas resultantes da avaliação, local, data, assinatura e CRP.",
        "Exclusivamente a afirmação de que o cliente compareceu às consultas, sem mencionar condição psicológica."
      ],
      correctIndex: 2,
      explanation: "O Art. 10º da Res. CFP nº 06/2019 dispõe que o Atestado Psicológico deve conter título, nome da pessoa/instituição atendida, nome do solicitante, finalidade, descrição das condições psicológicas resultantes da avaliação (que justifiquem o pedido, podendo usar CID se pertinente), local, data, nome, CRP e assinatura — sem se dividir nas seções do Laudo."
    },
    {
      id: "ava-problema-laudos-e12",
      difficulty: "medio",
      question: "De acordo com o Art. 17º da Resolução CFP nº 06/2019, em quais modalidades documentais a entrevista devolutiva é formalmente obrigatória na entrega (ressalvadas impossibilidades justificadas) e em quais modalidades ela não é exigida como regra geral?",
      options: [
        "É obrigatória apenas na Declaração e no Atestado; é dispensada em Relatórios e Laudos Psicológicos.",
        "É obrigatória exclusivamente em perícias judiciais criminais, sendo opcional na clínica particular.",
        "É proibida no Relatório Multiprofissional para evitar sobreposição de falas entre as profissões.",
        "É obrigatória na entrega de Relatório Psicológico e Laudo Psicológico (e cabível no Multiprofissional); não é obrigatória em Declaração e Parecer."
      ],
      correctIndex: 3,
      explanation: "O Art. 17º da Res. CFP nº 06/2019 estabelece a obrigatoriedade da entrevista devolutiva para a entrega do Relatório Psicológico e do Laudo Psicológico (devendo o profissional registrar justificativa se houver impossibilidade concreta, como recusa do interessado ou trâmite judicial específico)."
    },
    {
      id: "ava-problema-laudos-e13",
      difficulty: "medio",
      question: "Um psicólogo elabora um documento em conjunto com uma fonoaudióloga e uma terapeuta ocupacional em um centro de reabilitação infantil (Relatório Multiprofissional — Art. 12º da Res. CFP nº 06/2019). Como deve ser redigida a seção 'Conclusão' desse documento?",
      options: [
        "Pode ser elaborada em conjunto pela equipe, integrando encaminhamentos comuns, desde que a seção 'Análise' tenha sido feita separadamente por cada categoria.",
        "Deve obrigatoriamente ser assinada apenas pelo coordenador médico da unidade, dispensando o CRP do psicólogo.",
        "É expressamente proibida de mencionar encaminhamentos integrados, restringindo-se a uma linha por profissional.",
        "Deve fundir previamente a Análise e a Conclusão em um texto único sem identificar a autoria psicológica."
      ],
      correctIndex: 0,
      explanation: "O Art. 12º da Res. CFP nº 06/2019 estabelece que, no Relatório Multiprofissional, Identificação, Descrição da demanda e Procedimentos podem ser descritos em conjunto ou separadamente; a Análise DEVE ser elaborada em separado por cada profissional (garantindo sigilo e autonomia); e a Conclusão PODE ser realizada em conjunto, sobretudo em intervenções interdisciplinares."
    },
    {
      id: "ava-problema-laudos-e14",
      difficulty: "medio",
      question: "Segundo o Art. 14º da Resolução CFP nº 06/2019, quando um psicólogo é contratado para redigir um Parecer Psicológico respondendo a uma questão-problema específica (ex.: análise crítica de um documento técnico), quais são os cinco itens obrigatórios de sua estrutura?",
      options: [
        "Identificação, Descrição da demanda, Procedimento, Análise e Conclusão.",
        "Identificação, Descrição da demanda, Análise, Conclusão e Referências.",
        "Identificação, Histórico desenvolvimental, Protocolos de testes, Conclusão e Referências.",
        "Título, Certificação de estado psicológico, Código CID, Local/Data e Assinatura."
      ],
      correctIndex: 1,
      explanation: "O Parecer Psicológico (Art. 14º da Res. CFP nº 06/2019) não resulta de avaliação psicológica direta do sujeito, mas de análise técnica focalizada sobre questão-problema ou documento psicológico. Por isso, não contém o item 'Procedimento' e estrutura-se em 5 itens: Identificação, Descrição da demanda, Análise, Conclusão e Referências."
    },
    {
      id: "ava-problema-laudos-e15",
      difficulty: "medio",
      question: "Ao mencionar informações obtidas de terceiros (como relato de um professor ou de um familiar) na redação de um Laudo Psicológico, qual cuidado técnico-linguístico é exigido pela Res. CFP nº 06/2019?",
      options: [
        "Apresentar os relatos de terceiros como fatos objetivamente comprovados pelo psicólogo na seção Conclusão.",
        "Omitir totalmente quem forneceu a informação para preservar o anonimato de todas as fontes na seção Análise.",
        "Explicitar claramente a autoria e a natureza da fonte (ex.: 'segundo relato da docente...'), distinguindo relato de observação direta.",
        "Transcrever integralmente gravações de áudio de terceiros sem síntese técnica nem filtragem de pertinência."
      ],
      correctIndex: 2,
      explanation: "Distinguir fatos diretamente observados pelo psicólogo, resultados de instrumentos e relatos referidos por terceiros é regra essencial de rigor técnico e ético (Res. CFP nº 06/2019; Shine, 2005). Apresentar o 'ouvir dizer' como fato verificado induz erros graves, especialmente em contextos escolares e judiciais."
    },
    {
      id: "ava-problema-laudos-e16",
      difficulty: "medio",
      question: "Em relação ao prazo de validade do conteúdo de um Atestado ou Laudo Psicológico (Art. 18º da Res. CFP nº 06/2019), qual afirmação expressa corretamente a diretriz normativa do CFP?",
      options: [
        "O psicólogo deve sempre fixar validade padrão de trinta dias para todo e qualquer documento escrito.",
        "A indicação de validade é proibida em documentos clínicos para não limitar direitos futuros do paciente.",
        "Laudos elaborados com testes aprovados no SATEPSI adquirem validade vitalícia para fins previdenciários.",
        "Deve-se indicar o prazo considerando normativas específicas da área e o caráter dinâmico e não definitivo dos fenômenos psicológicos."
      ],
      correctIndex: 3,
      explanation: "O Art. 18º da Res. CFP nº 06/2019 orienta que a validade do conteúdo do documento deve observar a legislação específica (quando houver, ex.: trânsito ou armas) e explicitar a natureza dinâmica, processual e não permanente do funcionamento psicológico, evitando cristalização diagnóstica."
    },
    {
      id: "ava-problema-laudos-e17",
      difficulty: "medio",
      question: "Na seção 'Referências' de um Laudo Psicológico (Art. 13º da Res. CFP nº 06/2019), o que deve ser citado adequadamente pelo profissional?",
      options: [
        "Os manuais técnicos dos testes aplicados, obras teóricas, artigos científicos e normativas que fundamentaram a avaliação e a análise.",
        "Os nomes completos, endereços residenciais e telefones de contato de todos os familiares entrevistados.",
        "Apenas o número do CPF do paciente e o CNPJ da clínica onde os atendimentos foram realizados.",
        "Links genéricos de sites de busca e enciclopédias colaborativas abertas sem autoria científica."
      ],
      correctIndex: 0,
      explanation: "As Referências (obrigatórias no Laudo e no Parecer pela Res. CFP nº 06/2019) dão rastreabilidade científica ao documento: devem citar os manuais dos testes utilizados, literatura técnico-científica que sustenta a análise teórica e eventuais resoluções ou manuais nosológicos consultados."
    },
    {
      id: "ava-problema-laudos-e18",
      difficulty: "medio",
      question: "Uma psicóloga emite um documento psicológico em formato inteiramente eletrônico (PDF) para envio sigiloso a uma instituição. Conforme a Res. CFP nº 06/2019, qual mecanismo confere validade formal e integridade equivalente à assinatura manuscrita e rubricas em todas as páginas?",
      options: [
        "Colar uma imagem escaneada simples da assinatura sem proteção criptográfica no rodapé do documento.",
        "Utilizar assinatura eletrônica qualificada com certificado digital padrão ICP-Brasil (ou meio eletrônico legalmente válido equivalente).",
        "Digitar o nome completo em fonte itálica colorida acompanhado apenas do número de telefone celular.",
        "Enviar o documento sem assinatura e confirmar a autoria posteriormente por mensagem de voz."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 06/2019 exige rubrica da primeira à penúltima página e assinatura na última nos documentos físicos; no formato eletrônico, a assinatura com certificação digital no padrão ICP-Brasil (ou assinatura digital juridicamente válida que garanta autenticidade e integridade do arquivo) dispensa rubricas manuais e protege contra adulteração."
    },
    {
      id: "ava-problema-laudos-e19",
      difficulty: "dificil",
      question: "Após entregar um Laudo Psicológico, a psicóloga percebe que cometeu um erro factual relevante na data de nascimento e em um escore transcrito na seção Análise. Qual conduta ética e documental é a mais correta?",
      options: [
        "Fingir que o erro não ocorreu, pois documentos psicológicos jamais podem ser retificados após a assinatura.",
        "Pedir ao paciente que corrija o número à caneta diretamente sobre o laudo impresso para economizar papel.",
        "Emitir novo documento retificador identificando expressamente a retificação, realizar esclarecimento ao interessado e arquivar ambos com registro.",
        "Destruir a via arquivada no prontuário e emitir novo laudo com data retroativa omitindo a existência da primeira versão."
      ],
      correctIndex: 2,
      explanation: "Pela boa prática documental e integridade ética (CEPP; Res. CFP nº 06/2019 e nº 01/2009), erros factuais devem ser corrigidos de modo transparente por meio de documento retificado/adendo claramente datado e assinado, mantendo histórico auditável no arquivo sigiloso (nunca adulterando registros retroativamente)."
    },
    {
      id: "ava-problema-laudos-e20",
      difficulty: "dificil",
      question: "Um paciente adulto em psicoterapia há dois anos pede um Relatório Psicológico detalhando aspectos íntimos de sua história traumática para anexar a um processo trabalhista contra a antiga empresa. Qual cuidado ético (CEPP e Res. CFP nº 06/2019) a psicóloga deve tomar antes de redigir o documento?",
      options: [
        "Atender literalmente ao pedido transcrevendo todas as memórias traumáticas das sessões para fortalecer a ação judicial.",
        "Recusar qualquer documento, pois psicoterapeutas são proibidos de emitir Relatório Psicológico sobre seus pacientes.",
        "Emitir um Laudo Pericial trabalhista concluindo categoricamente pelo nexo causal jurídico e valor da indenização.",
        "Esclarecer os riscos da circulação processual de dados íntimos e aplicar o princípio da parcimônia, registrando só o pertinente ao acompanhamento."
      ],
      correctIndex: 3,
      explanation: "Um documento juntado aos autos torna-se acessível a advogados, juiz, parte contrária e terceiros. A Res. CFP nº 06/2019 orienta dialogar com o paciente sobre essa exposição e redigir o Relatório Psicológico com estrita parcimônia (limitando-se ao acompanhamento clínico realizado, sem atuar como perito nem expor intimidades desnecessárias)."
    },
    {
      id: "ava-problema-laudos-e21",
      difficulty: "dificil",
      question: "Na redação da seção 'Análise' de um Laudo Psicológico, uma profissional copia e cola parágrafos prontos gerados por três softwares de correção de testes, um após o outro, sem articulá-los nem mencionar a entrevista ou o contexto sociocultural. Que vício técnico-documental caracteriza essa prática?",
      options: [
        "Laudo fragmentado/mecânico ('colcha de retalhos'), que viola a exigência de análise integrada, contextualizada e autoral da Res. CFP nº 06/2019.",
        "Cumprimento exemplar do padrão objetivo da Res. CFP nº 06/2019 por preservar integralmente a literalidade dos manuais.",
        "Aplicação avançada da predição atuarial recomendada para eliminar vieses subjetivos na redação de laudos.",
        "Modelo estruturado exigido obrigatoriamente nos relatórios multiprofissionais de hospitais públicos."
      ],
      correctIndex: 0,
      explanation: "O Art. 13º da Res. CFP nº 06/2019 e a literatura de avaliação (Hutz et al., 2016; Cunha, 2000) criticam veementemente laudos estruturados 'teste por teste' ou copiados de relatórios informatizados sem síntese clínica. A Análise deve ser descritiva, explicativa e integradora, articulando as fontes por domínios psicológicos à luz da demanda e do contexto."
    },
    {
      id: "ava-problema-laudos-e22",
      difficulty: "dificil",
      question: "Em um serviço público de saúde (CAPS), um psicólogo faz parte da equipe que acompanha um usuário e precisa emitir documento para o juízo que pediu informações sobre o tratamento. Um colega sugere anexar cópia integral das evoluções do prontuário em vez de redigir um Relatório. Por que a sugestão do colega é inadequada segundo as Resoluções CFP nº 01/2009 e nº 06/2019?",
      options: [
        "Porque juízes não têm competência legal para receber Relatórios Psicológicos de serviços do SUS.",
        "Porque o prontuário contém registros brutos e informações de terceiros/equipe que violam a parcimônia e o sigilo; deve-se emitir Relatório sintético pertinente.",
        "Porque evoluções de prontuário não precisam ser guardadas por cinco anos após a alta hospitalar.",
        "Porque o único documento aceito pelo Poder Judiciário em qualquer circunstância é o Parecer Psicológico."
      ],
      correctIndex: 1,
      explanation: "As Resoluções CFP nº 01/2009 e nº 06/2019 (e o Art. 9º do CEPP) estabelecem que comunicações externas devem ocorrer por meio de documento psicológico apropriado (como Relatório Psicológico ou Multiprofissional), selecionando apenas o estritamente necessário à demanda e protegendo o sigilo dos registros internos."
    },
    {
      id: "ava-problema-laudos-e23",
      difficulty: "dificil",
      question: "Ao elaborar um Laudo Psicológico para uma criança avaliada em clínica particular, os pais (divorciados, ambos com poder familiar) disputam o acesso ao documento. O pai que não acompanhou as sessões solicita uma cópia do laudo. Qual princípio ético-legal orienta a conduta do psicólogo?",
      options: [
        "Negar terminantemente o documento ao pai sem fundamentação, pois apenas quem pagou os honorários tem direito de acesso.",
        "Entregar ao pai as folhas de respostas brutas dos testes para compensar sua ausência nas entrevistas.",
        "Respeitar o direito de acesso de ambos os detentores do poder familiar (salvo restrição judicial), ofertando devolutiva e protegendo o sigilo da mãe.",
        "Destruir o laudo e orientar ambos os pais a buscarem decisão criminal antes de qualquer devolutiva."
      ],
      correctIndex: 2,
      explanation: "Salvo decisão judicial que restrinja o poder familiar ou situação comprovada de risco à criança, ambos os responsáveis legais têm direito à informação sobre o atendimento do filho (ECA; CEPP; Res. CFP nº 06/2019). O psicólogo deve zelar pelo melhor interesse da criança, preservar informações íntimas exclusivas do outro genitor e oferecer devolutiva técnica."
    },
    {
      id: "ava-problema-laudos-e24",
      difficulty: "dificil",
      question: "Qual erro conceitual frequente ocorre quando um psicólogo usa o título 'Laudo Psicológico' para um documento em que NÃO houve avaliação psicológica, mas apenas análise teórica de dois documentos trazidos por um advogado?",
      options: [
        "Nenhum erro: Laudo e Parecer são sinônimos perfeitos na Resolução CFP nº 06/2019.",
        "Erro irrelevante de formatação, desde que o profissional inclua cinco páginas de referências bibliográficas.",
        "Erro sanável caso o profissional acrescente um código da CID ao final da seção de conclusão.",
        "Confusão de modalidade documental: análise de questão-problema ou de documentos sem avaliação direta exige Parecer Psicológico, não Laudo."
      ],
      correctIndex: 3,
      explanation: "A Res. CFP nº 06/2019 atribui rigor técnico ao título e à finalidade de cada modalidade: o Laudo (Art. 13º) decorre obrigatoriamente de processo de Avaliação Psicológica conduzido pelo autor; já a resposta fundamentada a uma questão focal ou análise crítica de documento alheio caracteriza o Parecer Psicológico (Art. 14º)."
    },
    {
      id: "ava-problema-laudos-e25",
      difficulty: "dificil",
      question: "Na guarda documental determinada pela Resolução CFP nº 06/2019 (Art. 16º) e pela Resolução CFP nº 01/2009, qual conjunto completo de materiais deve permanecer sob guarda sigilosa da(o) psicóloga(o) pelo prazo mínimo de cinco anos?",
      options: [
        "Cópia dos documentos psicológicos emitidos e todo o material técnico que os fundamentou (prontuário, registros, protocolos de testes e recibo de entrega).",
        "Exclusivamente a última folha assinada do Laudo Psicológico, podendo descartar os protocolos de testes após a devolutiva.",
        "Apenas as notas fiscais dos honorários recebidos e o termo de consentimento inicial assinado pelo cliente.",
        "Somente os protocolos de testes projetivos, sendo os inventários objetivos dispensados de arquivamento."
      ],
      correctIndex: 0,
      explanation: "A guarda mínima de 5 anos abrange tanto os documentos psicológicos emitidos quanto toda a base técnica que os sustenta (registros de entrevistas, observações, protocolos de aplicação/correção dos testes e comprovante de entrega), viabilizando rastreabilidade, defesa ética e continuidade de cuidado — podendo o prazo ser maior por lei (ex.: prontuário em saúde, Lei nº 13.787/2018, 20 anos)."
    },
    {
      id: "ava-problema-laudos-e26",
      difficulty: "dificil",
      question: "Um solicitante institucional (escola) recebe um Laudo Psicológico e telefona ao psicólogo exigindo que ele 'mude a conclusão para confirmar deficiência intelectual e liberar verba de apoio'. Qual postura expressa a autonomia técnico-ética prevista na Res. CFP nº 06/2019 e no Código de Ética?",
      options: [
        "Ajustar a conclusão conforme solicitado pela escola, visando garantir o benefício financeiro ao estudante.",
        "Manter integralmente a independência técnica das conclusões fundamentadas nos dados, esclarecendo os limites éticos e sugerindo apoios pedagógicos pertinentes.",
        "Inserir um código provisório da CID sem evidências clínicas apenas na via destinada à secretaria de educação.",
        "Delegar à diretoria da escola a redação final do parágrafo conclusivo mediante assinatura conjunta."
      ],
      correctIndex: 1,
      explanation: "O psicólogo tem autonomia técnica e responsabilidade ética indelegável (CEPP Arts. 1º e 2º; Res. CFP nº 06/2019): jamais pode falsear diagnósticos ou ceder a pressões institucionais para enquadramento administrativo. Pode, contudo, descrever claramente as necessidades funcionais observadas e recomendar estratégias educacionais de apoio reais."
    }
  ]);

  // =========================================================================
  // 7. CONTEXTOS: FORENSE, TRANSITO, ARMAS & RH (32 Q: 11F, 11M, 10D)
  // =========================================================================
  add("ava-problema-contextos", [
    {
      id: "ava-problema-contextos-e01",
      difficulty: "facil",
      question: "Qual normativa específica do Conselho Federal de Psicologia estabelece as diretrizes e procedimentos para a avaliação psicológica no contexto do trânsito no Brasil?",
      options: [
        "A Resolução CFP nº 01/2019, em articulação com o Código de Trânsito Brasileiro e normativas do CONTRAN.",
        "A Resolução CFP nº 06/2019, que regula exclusivamente a emissão de atestados médicos de trânsito.",
        "A Resolução CFP nº 01/2022, dedicada especificamente à renovação da Carteira Nacional de Habilitação.",
        "A Resolução CFP nº 08/2010, que normatiza o credenciamento de clínicas médicas junto ao DETRAN."
      ],
      correctIndex: 0,
      explanation: "A Resolução CFP nº 01/2019 institui normas e procedimentos para a perícia/avaliação psicológica no contexto do trânsito (articulada ao CTB e às resoluções do CONTRAN), definindo competências, estrutura física adequada, uso de instrumentos aprovados no SATEPSI e direitos do candidato."
    },
    {
      id: "ava-problema-contextos-e02",
      difficulty: "facil",
      question: "Qual resolução vigente do Conselho Federal de Psicologia regulamenta especificamente a avaliação psicológica para a concessão de registro e/ou porte de arma de fogo?",
      options: [
        "A Resolução CFP nº 02/2016 (concursos públicos e processos seletivos).",
        "A Resolução CFP nº 01/2022 (avaliação psicológica para manuseio de arma de fogo).",
        "A Resolução CFP nº 01/2009 (registro documental e prontuário clínico).",
        "A Resolução CFP nº 12/2011 (atuação psicológica no sistema prisional)."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 01/2022 regulamenta a atuação da(o) psicóloga(o) na avaliação psicológica para registro, posse e porte de arma de fogo (em consonância com a Lei nº 10.826/2003 e normas da Polícia Federal), estabelecendo critérios técnicos, composição avaliativa e deveres éticos."
    },
    {
      id: "ava-problema-contextos-e03",
      difficulty: "facil",
      question: "Na avaliação psicológica no contexto do trânsito (Res. CFP nº 01/2019 e CONTRAN), quais grandes áreas do funcionamento psicológico devem ser investigadas para aferir aptidão à condução segura?",
      options: [
        "Exclusivamente o nível de escolaridade formal e o histórico de multas financeiras do motorista.",
        "Apenas o desempenho em provas teóricas de legislação viária e mecânica automotiva básica.",
        "Processos cognitivos (atenção, memória, inteligência), processos de tomada de decisão/julgamento e comportamento/personalidade.",
        "Somente a acuidade visual periférica e a força muscular dos membros inferiores do condutor."
      ],
      correctIndex: 2,
      explanation: "Segundo a Res. CFP nº 01/2019 e as normas do CONTRAN, a avaliação psicológica para o trânsito contempla a tomada de informação e processamento (atenção concentrada, dividida, alternada, memória, inteligência), julgamento/tomada de decisão e traços comportamentais/de personalidade compatíveis com a segurança viária."
    },
    {
      id: "ava-problema-contextos-e04",
      difficulty: "facil",
      question: "Em um processo seletivo organizacional (RH), qual é a função técnica da 'análise do trabalho' ou 'perfil profissiográfico' antes da escolha dos instrumentos psicológicos?",
      options: [
        "Aumentar o tempo de duração do processo seletivo para justificar maior custo operacional ao contratante.",
        "Permitir que o psicólogo aplique a mesma bateria clínica usada em hospitais para qualquer cargo da empresa.",
        "Substituir integralmente as entrevistas estruturadas por questionários de personalidade de uso recreativo.",
        "Identificar as atribuições reais, demandas cognitivas, comportamentais e contextuais do cargo para fundamentar critérios válidos."
      ],
      correctIndex: 3,
      explanation: "A análise do trabalho (perfil profissiográfico) é o alicerce da validade relacionada ao cargo em seleção de pessoas e concursos (Res. CFP nº 02/2016 e nº 31/2022): define quais competências e construtos realmente importam para o desempenho seguro e eficaz da função, evitando exigências arbitrárias ou discriminatórias."
    },
    {
      id: "ava-problema-contextos-e05",
      difficulty: "facil",
      question: "Na avaliação psicológica pré-operatória para cirurgia bariátrica no contexto hospitalar/clínico, qual é o objetivo técnico-clínico central do psicólogo?",
      options: [
        "Avaliar prontidão para mudanças de hábitos, expectativas realistas, suporte social e presença de transtornos não tratados que comprometam a adesão.",
        "Emitir autorização cirúrgica definitiva substituindo integralmente o parecer do cirurgião e do endocrinologista.",
        "Aprovar automaticamente todos os candidatos que atingirem índice de massa corporal elevado sem investigar saúde mental.",
        "Realizar terapia psicanalítica de cinco anos obrigatória antes de permitir qualquer avaliação pré-cirúrgica."
      ],
      correctIndex: 0,
      explanation: "A avaliação psicológica pré-bariátrica (Sociedade Brasileira de Cirurgia Bariátrica e Metabólica; Hutz et al., 2016) não visa punir ou barrar arbitrariamente o paciente, mas investigar compreensão dos riscos, expectativas, relação com a comida, rede de apoio, abuso de substâncias ou transtornos psiquiátricos descompensados, preparando intervenções que protejam o pós-operatório."
    },
    {
      id: "ava-problema-contextos-e06",
      difficulty: "facil",
      question: "Qual característica do enquadre diferencia decisivamente uma avaliação psicológica compulsória (ex.: perícia judicial ou exame para porte de arma) de uma avaliação clínica voluntária?",
      options: [
        "Na avaliação compulsória, o psicólogo fica dispensado de manter registro documental por cinco anos.",
        "Na avaliação compulsória, o solicitante é uma autoridade/instituição terceira, exigindo informar previamente os limites do sigilo.",
        "Na avaliação voluntária, o psicólogo não precisa utilizar instrumentos favoráveis no SATEPSI.",
        "Na avaliação compulsória, o Código de Ética Profissional suspende o direito à entrevista devolutiva."
      ],
      correctIndex: 1,
      explanation: "Em avaliações compulsórias, há assimetria de poder e o destinatário principal do documento é um terceiro (juiz, Polícia Federal, DETRAN, banca). Por isso, o esclarecimento inicial transparente sobre objetivo, procedimentos e limites do sigilo (o que constará no documento enviado à autoridade) é dever ético inegociável."
    },
    {
      id: "ava-problema-contextos-e07",
      difficulty: "facil",
      question: "No âmbito da Psicologia Jurídica brasileira, em qual contexto o psicólogo realiza avaliação pericial para subsidiar o magistrado sobre a capacidade de convivência, proteção e vínculos parentais envolvendo crianças?",
      options: [
        "Exclusivamente em juntas recursais administrativas do Departamento Estadual de Trânsito.",
        "Exclusivamente em processos seletivos de empresas privadas de segurança patrimonial.",
        "Em varas de família e da infância e juventude (ações de guarda, regulamentação de convivência, adoção ou medida protetiva).",
        "Em exames admissionais periódicos realizados por serviços de medicina ocupacional industrial."
      ],
      correctIndex: 2,
      explanation: "Nas Varas de Família e da Infância e Juventude (Rovinski, 2004; Shine, 2005; Res. CFP nº 08/2010), o psicólogo perito avalia dinâmicas familiares, competências parentais, vínculos afetivos e necessidades de proteção integral da criança/adolescente, fornecendo subsídios técnicos ao juízo sem usurpar a decisão judicial."
    },
    {
      id: "ava-problema-contextos-e08",
      difficulty: "facil",
      question: "Na avaliação psicológica para concessão de porte ou registro de arma de fogo (Res. CFP nº 01/2022 e normas da PF), quais procedimentos mínimos devem integrar o processo avaliativo?",
      options: [
        "Apenas preenchimento remoto de um questionário de autoavaliação sem encontro presencial.",
        "Apenas uma entrevista livre de quinze minutos, dispensando testes psicológicos padronizados.",
        "Exclusivamente um teste de coordenação motora fina para medir a precisão no disparo.",
        "Entrevista psicológica semiestruturada e bateria de testes favoráveis no SATEPSI abrangendo personalidade, inteligência/raciocínio, atenção e memória."
      ],
      correctIndex: 3,
      explanation: "A Res. CFP nº 01/2022 e as instruções normativas da Polícia Federal exigem avaliação presencial estruturada combinando entrevista psicológica e testes com parecer favorável no SATEPSI que investiguem aspectos cognitivos (inteligência, atenção, memória) e de personalidade/controle emocional e impulsividade."
    },
    {
      id: "ava-problema-contextos-e09",
      difficulty: "facil",
      question: "Qual é o objetivo central da avaliação neuropsicológica clínica no contexto da saúde e da reabilitação?",
      options: [
        "Mapear funções cognitivas preservadas e comprometidas em articulação com emoções, funcionalidade cotidiana e história neurológica para subsidiar diagnóstico e reabilitação.",
        "Substituir exames de ressonância magnética estrutural para localizar tumores cerebrais em milímetros.",
        "Aplicar apenas testes projetivos temáticos para investigar conflitos inconscientes sem avaliar memória ou atenção.",
        "Classificar o paciente em um único número global de QI sem descrever forças compensatórias ou impacto funcional."
      ],
      correctIndex: 0,
      explanation: "A avaliação neuropsicológica clínica (Lezak et al., 2012; Malloy-Diniz et al., 2018) investiga as relações cérebro-comportamento em múltiplos domínios (atenção, memória, linguagem, funções executivas, percepção, humor e funcionalidade diária), destacando tanto déficits quanto funções preservadas para diagnóstico diferencial e planejamento de reabilitação."
    },
    {
      id: "ava-problema-contextos-e10",
      difficulty: "facil",
      question: "Em um concurso público regido pela Resolução CFP nº 02/2016, qual atitude em relação ao edital de abertura é exigida para assegurar legalidade e transparência à etapa de avaliação psicológica?",
      options: [
        "Publicar no edital os cadernos de questões e as chaves de correção exatas de todos os testes psicológicos.",
        "Especificar previamente no edital os critérios objetivos e o perfil profissiográfico exigidos para o cargo, sem expor os instrumentos.",
        "Omitir totalmente do edital a existência da etapa psicológica para surpreender os candidatos na fase final.",
        "Estabelecer no edital que a reprovação psicológica é sigilosa e não admite pedido de revisão ou devolutiva."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 02/2016 exige previsão objetiva no edital das características/competências psicológicas requeridas pelo cargo (baseadas em estudo científico profissiográfico) e das regras de devolutiva e recurso, preservando simultaneamente o sigilo sobre quais testes específicos serão aplicados."
    },
    {
      id: "ava-problema-contextos-e11",
      difficulty: "facil",
      question: "Conforme a Resolução CFP nº 01/2019 (trânsito), qual exigência ética recai sobre o ambiente físico da clínica credenciada onde ocorre a avaliação psicológica de candidatos à CNH?",
      options: [
        "Pode ser realizada em balcões abertos de autoescolas com circulação livre de outros candidatos.",
        "Pode ser conduzida dentro do automóvel de instrução prática logo após a aula de baliza.",
        "Deve oferecer espaço privativo, silencioso, iluminado, ergonomicamente adequado e livre de interferências que comprometam sigilo e padronização.",
        "Dispensa sala de atendimento individual caso todos os testes sejam aplicados em formato coletivo."
      ],
      correctIndex: 2,
      explanation: "A Res. CFP nº 01/2019 e as normas do CONTRAN exigem condições físicas adequadas (acústica, iluminação, ventilação, mobiliário e privacidade para entrevistas individuais e testagem) para proteger o sigilo profissional e garantir a padronização psicométrica das medidas."
    },
    {
      id: "ava-problema-contextos-e12",
      difficulty: "medio",
      question: "Quando um candidato à CNH é considerado 'inapto temporário' ou 'inapto' na avaliação psicológica do trânsito e discorda do resultado, qual direito administrativo lhe é assegurado pela regulamentação do CONTRAN e do CFP?",
      options: [
        "Exigir a alteração imediata do resultado para 'apto' caso apresente atestado de boa conduta pessoal.",
        "Refazer imediatamente os mesmos testes em outra clínica credenciada no dia seguinte sem informar o DETRAN.",
        "Retirar as folhas de resposta corrigidas da clínica para recontar os pontos em casa com familiares.",
        "Receber entrevista devolutiva ética e requerer instauração de Junta Psicológica Especial junto ao DETRAN em grau de recurso."
      ],
      correctIndex: 3,
      explanation: "As normativas do CONTRAN e a Res. CFP nº 01/2019 asseguram ao candidato considerado inapto ou inapto temporário o direito à entrevista devolutiva e ao recurso administrativo via Junta Psicológica composta por três psicólogos credenciados (distintos do avaliador original), garantindo ampla defesa e controle técnico."
    },
    {
      id: "ava-problema-contextos-e13",
      difficulty: "medio",
      question: "Conforme a Resolução CFP nº 01/2022 (avaliação psicológica para arma de fogo), o psicólogo credenciado na Polícia Federal é procurado por um paciente que ele atende em psicoterapia há dois anos para realizar o exame de porte de arma. Qual conduta é obrigatória?",
      options: [
        "Declarar-se impedido e recusar a avaliação compulsória por conflito de papéis entre vínculo terapêutico e isenção avaliativa.",
        "Realizar a avaliação normalmente, pois o vínculo psicoterápico longo garante maior confiabilidade ao laudo para a PF.",
        "Aplicar apenas os testes objetivos de atenção e dispensar a entrevista psicológica por já conhecer o paciente.",
        "Realizar o exame mediante assinatura de um termo em que o paciente declara isentar o psicólogo de responsabilidade."
      ],
      correctIndex: 0,
      explanation: "A Res. CFP nº 01/2022 (em sintonia com o CEPP e a Res. nº 08/2010) veda expressamente ao psicólogo avaliar para manuseio de arma de fogo pessoas com quem mantenha ou tenha mantido vínculo terapêutico, familiar ou pessoal que comprometa a imparcialidade. O interessado deve ser encaminhado a outro profissional credenciado."
    },
    {
      id: "ava-problema-contextos-e14",
      difficulty: "medio",
      question: "Na área da Psicologia do Trabalho e Perícia Trabalhista/Previdenciária, qual é o papel do psicólogo perito ao investigar uma alegação de transtorno mental relacionado ao trabalho (ex.: síndrome de burnout ou depressão pós-assédio moral)?",
      options: [
        "Decidir o valor financeiro da indenização por danos morais e condenar diretamente a empresa empregadora.",
        "Avaliar o quadro psicológico atual, o histórico longitudinal e os fatores organizacionais/extra-laborais para analisar subsídios de nexo técnico ou concausalidade.",
        "Acatar automaticamente o relato do trabalhador sem entrevistar contexto ocupacional nem utilizar métodos padronizados.",
        "Concluir invariavelmente que adoecimentos psíquicos decorrem apenas de vulnerabilidade genética prévia, sem relação com o trabalho."
      ],
      correctIndex: 1,
      explanation: "Na perícia trabalhista (Cruz, 2010; Rovinski & Cruz, 2009), o psicólogo investiga de modo imparcial a história clínica pregressa, o funcionamento atual e a organização do trabalho, avaliando evidências de nexo causal ou concausal (agravamento/desencadeamento) sem confundir papel técnico com julgamento jurídico."
    },
    {
      id: "ava-problema-contextos-e15",
      difficulty: "medio",
      question: "À luz da Lei Brasileira de Inclusão (Lei nº 13.146/2015 — Estatuto da Pessoa com Deficiência), qual mudança paradigmática reorientou a avaliação psicológica em ações judiciais de curatela (antiga interdição)?",
      options: [
        "Passou a presumir incapacidade civil absoluta para qualquer pessoa diagnosticada com transtorno mental grave.",
        "Proibiu que psicólogos participem de perícias multidisciplinares em varas cíveis e de família.",
        "Consolidou a curatela como medida extraordinária, proporcional e focada em atos patrimoniais/negociais, avaliando funcionalidade e apoios em vez de rótulo nosológico.",
        "Substituiu integralmente a entrevista pericial por um único escore numérico de quociente intelectual como corte legal."
      ],
      correctIndex: 2,
      explanation: "Com a LBI (Lei nº 13.146/2015), a deficiência não afeta a plena capacidade civil como regra: a curatela tornou-se medida extraordinária, temporária e restrita a atos de natureza patrimonial e negocial (valorizando também a Tomada de Decisão Apoiada). O psicólogo perito avalia autonomia funcional concreta e necessidades de suporte, jamais reduzindo capacidade civil a um código CID."
    },
    {
      id: "ava-problema-contextos-e16",
      difficulty: "medio",
      question: "Em uma avaliação psicológica pré-operatória para cirurgia bariátrica, a psicóloga identifica episódio depressivo grave atual com compulsão alimentar descontrolada e ausência de acompanhamento psiquiátrico ou psicoterápico. Qual conduta clínica-ética é mais indicada?",
      options: [
        "Proibir definitivamente a cirurgia para o resto da vida do paciente, encerrando o contato sem encaminhamentos.",
        "Aprovar a cirurgia imediatamente sem ressalvas, pois a perda de peso resolve espontaneamente depressões graves.",
        "Omitir o episódio depressivo do relatório ao cirurgião para proteger a vontade imediata do paciente de operar.",
        "Emitir parecer técnico sugerindo adiamento temporário do procedimento até estabilização clínica, com encaminhamento terapêutico e plano de reavaliação."
      ],
      correctIndex: 3,
      explanation: "Na psicologia hospitalar/bariátrica, transtornos psiquiátricos graves não tratados, abuso ativo de substâncias ou compulsão severa sem manejo elevam riscos pós-operatórios (baixa adesão nutricional, risco de autoextermínio, transferência de compulsão). A recomendação ética é o adiamento temporário com foco no cuidado e reavaliação posterior — não exclusão definitiva."
    },
    {
      id: "ava-problema-contextos-e17",
      difficulty: "medio",
      question: "Na seleção de pessoas em organizações privadas (RH), quando um candidato não é aprovado para a vaga após avaliação psicológica e solicita esclarecimentos sobre seu desempenho, como deve agir o psicólogo?",
      options: [
        "Oferecer entrevista devolutiva ética, respeitosa e compreensível focada nas competências avaliadas em relação ao cargo, sem entregar protocolos brutos.",
        "Negar a devolutiva alegando que o cliente pagante é a empresa e o candidato não tem direito a informações sobre si.",
        "Informar apenas 'você foi reprovado por problemas emocionais graves' sem detalhar recursos nem limitações.",
        "Enviar ao candidato a lista comparativa com as notas nominais de todos os concorrentes aprovados na vaga."
      ],
      correctIndex: 0,
      explanation: "Tanto o Código de Ética (Art. 1º, alínea 'f') quanto as Resoluções CFP nº 06/2019 e nº 31/2022 asseguram ao avaliando o direito à devolução dos resultados obtidos sobre si, mesmo em seleção organizacional — sempre de modo acolhedor, contextualizado ao perfil do cargo, sem expor protocolos de testes nem dados de terceiros."
    },
    {
      id: "ava-problema-contextos-e18",
      difficulty: "medio",
      question: "Na atuação do psicólogo como Assistente Técnico contratado por uma das partes em processo judicial (Res. CFP nº 08/2010), qual limite ético deve pautar seu parecer crítico sobre o laudo do perito judicial?",
      options: [
        "Defender incondicionalmente a tese jurídica do contratante mesmo distorcendo dados científicos para vencer a causa.",
        "Manter rigor técnico-científico, analisar aspectos metodológicos e conceituais do laudo sem ataques pessoais e sem diagnosticar quem não avaliou.",
        "Entrevistar sigilosamente a parte contrária sem autorização judicial e aplicar bateria completa à revelia do juiz.",
        "Recusar-se a apontar falhas metodológicas evidentes do laudo pericial por corporativismo profissional."
      ],
      correctIndex: 1,
      explanation: "Embora contratado por uma parte, o assistente técnico permanece integralmente vinculado ao Código de Ética e à ciência psicológica (Res. CFP nº 08/2010; Shine, 2005): deve examinar criticamente o rigor técnico-metodológico da perícia com urbanidade (sem ataques pessoais nem corporativismo), vedado emitir conclusões sobre pessoas não examinadas."
    },
    {
      id: "ava-problema-contextos-e19",
      difficulty: "medio",
      question: "Em avaliações psicológicas para condutores que exercem atividade remunerada (EAR — motoristas profissionais de ônibus, caminhões ou aplicativos), qual exigência específica caracteriza o contexto do trânsito (CTB e Res. CFP nº 01/2019)?",
      options: [
        "Dispensa de avaliação psicológica na renovação da CNH em razão da ampla experiência prática nas rodovias.",
        "Realização exclusiva de avaliação médica oftalmológica sem intervenção de psicólogos credenciados.",
        "Exigência legal de avaliação psicológica periódica a cada renovação da habilitação devido à maior exposição e responsabilidade viária.",
        "Aplicação obrigatória de bateria forense criminal completa idêntica à de porte de arma de fogo."
      ],
      correctIndex: 2,
      explanation: "O Código de Trânsito Brasileiro (art. 147, § 5º) estabelece que o condutor que exerce atividade remunerada ao veículo deve submeter-se à avaliação psicológica a cada renovação da CNH (e não apenas na primeira habilitação), visando monitorar atenção, julgamento e aspectos emocionais sob desgaste ocupacional contínuo."
    },
    {
      id: "ava-problema-contextos-e20",
      difficulty: "medio",
      question: "Na avaliação psicológica para fins de habilitação à adoção (Varas da Infância e Juventude; ECA), qual foco técnico orienta o trabalho do psicólogo judicial?",
      options: [
        "Selecionar apenas pretendentes com renda financeira altíssima e modelo familiar tradicional homogêneo.",
        "Aplicar somente um teste de inteligência para classificar os pretendentes por ordem decrescente de QI.",
        "Substituir o curso obrigatório de preparação psicossocial por uma entrevista breve de dez minutos.",
        "Investigar motivações para a adoção, elaboração do luto biológico (quando houver), expectativas sobre a criança real, rede de apoio e capacidade protetiva."
      ],
      correctIndex: 3,
      explanation: "Na habilitação à adoção (ECA; Shine; Rovinski), a avaliação psicossocial vai muito além de triagem de patologias: busca compreender o projeto adotivo, a abertura à história pregressa da criança/adolescente (criança real vs. idealizada), a flexibilidade afetiva e a proteção integral, combatendo preconceitos contra arranjos familiares diversos."
    },
    {
      id: "ava-problema-contextos-e21",
      difficulty: "medio",
      question: "Na avaliação psicológica para registro/porte de arma de fogo (Res. CFP nº 01/2022 e normas da PF), quando um interessado é considerado inapto, qual regra técnica fundamenta a exigência de um prazo mínimo (interstício regulamentar) antes de nova testagem?",
      options: [
        "Evitar o efeito de aprendizagem/prática imediata nos testes e permitir tempo real para eventual revisão ou cuidado das dificuldades identificadas.",
        "Punir financeiramente o cidadão reprovado impedindo que ele exerça seu direito de defesa administrativa.",
        "Aguardar o vencimento completo das tabelas normativas de quinze anos do sistema SATEPSI.",
        "Permitir que o mesmo psicólogo memorize as respostas do candidato para aprová-lo na segunda tentativa."
      ],
      correctIndex: 0,
      explanation: "O interstício regulamentar (previsto nas normas da PF/CFP, tipicamente 30 dias mínimos ou prazo normativo vigente na reavaliação/reteste) protege a validade psicométrica contra o efeito de prática e aprendizagem imediata, além de dar sentido técnico à superação ou reavaliação criteriosa dos indicadores observados."
    },
    {
      id: "ava-problema-contextos-e22",
      difficulty: "medio",
      question: "Em avaliações psicológicas no contexto da saúde para procedimentos eletivos com impacto reprodutivo ou cirúrgico (ex.: transplante de órgãos ou cirurgias de grande porte), qual papel desempenha a avaliação psicológica?",
      options: [
        "Fiscalizar a vida moral do paciente para decidir se ele merece receber atendimento no sistema público de saúde.",
        "Avaliar compreensão do procedimento, adesão terapêutica prevista, suporte sociofamiliar e estratégias de enfrentamento para qualificar o cuidado multiprofissional.",
        "Substituir o termo de consentimento médico-cirúrgico pelo laudo psicológico conclusivo.",
        "Restringir-se a aplicar um inventário de interesses profissionais padronizado no SATEPSI."
      ],
      correctIndex: 1,
      explanation: "Na Psicologia Hospitalar (Simonetti; Romano; Hutz et al., 2016), a avaliação psicológica pré-transplante ou pré-cirúrgica integra a equipe multiprofissional para identificar vulnerabilidades emocionais, barreiras de adesão medicamentosa, suporte familiar e expectativas, visando intervenções preventivas e maior sucesso clínico."
    },
    {
      id: "ava-problema-contextos-e23",
      difficulty: "dificil",
      question: "Em uma ação judicial de disputa de guarda litigiosa, o perito judicial ouviu apenas a mãe e a criança (pois o pai residia em outro estado e não pôde comparecer), mas concluiu no laudo que 'o pai possui personalidade narcisista e é inapto para a guarda compartilhada'. Quais infrações técnico-éticas graves foram cometidas?",
      options: [
        "Nenhuma infração, pois o relato detalhado da mãe e da criança basta tecnicamente para diagnosticar o genitor ausente.",
        "Apenas erro gramatical na seção de referências, sem impacto sobre a validade pericial do documento.",
        "Emissão de diagnóstico e juízo sobre pessoa não avaliada diretamente, quebra de imparcialidade e extrapolação dos limites dos dados (Res. CFP nº 06/2019 e nº 08/2010).",
        "Uso adequado da avaliação multi-informante, que autoriza inferir traços clínicos de terceiros ausentes."
      ],
      correctIndex: 2,
      explanation: "Uma regra basilar da Psicologia Jurídica e das Resoluções CFP nº 06/2019 e nº 08/2010 é a proibição absoluta de diagnosticar ou emitir juízos psicológicos sobre pessoas que não foram diretamente avaliadas. Quando uma parte não pôde ser ouvida, o perito deve explicitar essa limitação metodológica no laudo e restringir suas conclusões ao que foi efetivamente investigado."
    },
    {
      id: "ava-problema-contextos-e24",
      difficulty: "dificil",
      question: "Na atuação do psicólogo no sistema prisional e no debate sobre o 'exame criminológico' (Res. CFP nº 12/2011 e diretrizes do CFP em direitos humanos), qual crítica científico-ética central o Conselho e a literatura forense contemporânea formulam?",
      options: [
        "Defendem que o exame criminológico deve usar apenas testes projetivos antigos para prever reincidência com 100% de certeza.",
        "Afirmam que psicólogos não devem realizar nenhuma forma de atendimento ou garantia de direitos dentro de unidades prisionais.",
        "Propõem substituir a avaliação psicológica por entrevistas conduzidas exclusivamente por agentes penitenciários.",
        "Criticam a pretensão determinista e estigmatizante de prever 'periculosidade futura' ou reincidência a partir de exames pontuais descontextualizados, violando direitos humanos."
      ],
      correctIndex: 3,
      explanation: "A produção técnica do CFP e da Psicologia Jurídica crítica (Rauter; Kolker; Res. CFP nº 12/2011 e notas técnicas) questiona o caráter determinista e punitivista do exame criminológico voltado a prognosticar 'periculosidade' futura — construto sem respaldo psicométrico absoluto — defendendo a atuação comprometida com direitos humanos, reintegração social e avaliação contextualizada."
    },
    {
      id: "ava-problema-contextos-e25",
      difficulty: "dificil",
      question: "Em uma avaliação neuropsicológica forense cível após traumatismo cranioencefálico leve (TCE leve) em acidente de trânsito, o periciando busca indenização milionária e apresenta falhas extremas em tarefas de reconhecimento muito simples, incompatíveis com sua autonomia preservada (dirige sozinho e gerencia negócios). Qual procedimento técnico é crucial?",
      options: [
        "Integrar Testes de Validade de Desempenho (PVTs), consistência longitudinal dos registros médicos e funcionalidade ecológica para avaliar credibilidade do esforço.",
        "Aceitar literalmente os escores baixos dos testes de memória e concluir imediatamente por demência pós-traumática grave.",
        "Acusar verbalmente o periciando de fraude durante a sessão e encerrar a perícia sem redigir laudo ao juízo.",
        "Descartar todos os testes neuropsicológicos e basear o laudo unicamente em uma escala breve de autorrelato."
      ],
      correctIndex: 0,
      explanation: "Na neuropsicologia forense (Sweet et al., 2021; Bush et al.), discrepâncias marcantes entre escores catastróficos em tarefas simples, gravidade objetiva da lesão (TCE leve) e alta funcionalidade cotidiana exigem avaliar a validade do desempenho (PVTs) e dos sintomas (SVTs), descrevendo no laudo de modo objetivo a inconsistência/esforço não credível sem juízos moralizantes."
    },
    {
      id: "ava-problema-contextos-e26",
      difficulty: "dificil",
      question: "Em um concurso público para agente de segurança (Res. CFP nº 02/2016), um candidato é considerado 'inapto' na fase psicológica. Na entrevista devolutiva de recurso, seu psicólogo assistente técnico verifica que a banca aplicou um teste cujo parecer no SATEPSI estava vencido há 6 meses. Qual consequência técnico-jurídica decorre dessa constatação?",
      options: [
        "Nenhuma consequência, pois a autonomia das bancas de concurso público prevalece sobre o SATEPSI.",
        "Grave irregularidade técnica e ética que compromete a validade do resultado avaliativo, fundamentando recurso administrativo/judicial e representação ao CRP.",
        "O assistente técnico deve aplicar imediatamente o mesmo teste vencido para conferir se o resultado se repete.",
        "A banca pode regularizar retroativamente o concurso apenas enviando uma carta de justificativa ao candidato."
      ],
      correctIndex: 1,
      explanation: "Pelas Resoluções CFP nº 02/2016 e nº 31/2022, todos os testes psicológicos empregados em concursos públicos devem possuir parecer favorável vigente no SATEPSI na data da aplicação. O uso de teste desfavorável/vencido constitui falta ética e vício técnico grave passível de anulação/revisão da etapa avaliativa."
    },
    {
      id: "ava-problema-contextos-e27",
      difficulty: "dificil",
      question: "Uma empresa multinacional solicita a uma psicóloga organizacional que aplique testes de personalidade para 'identificar e eliminar candidatos com propensão a sindicalização ou depressão futura'. À luz da Res. CFP nº 31/2022, da legislação trabalhista e do CEPP, qual conduta é eticamente obrigatória?",
      options: [
        "Atender à solicitação discretamente usando nomes genéricos de competências no relatório enviado à diretoria.",
        "Aplicar apenas questionários gratuitos de internet para evitar vincular testes do SATEPSI à solicitação.",
        "Recusar expressamente a demanda discriminatória e orientar a organização sobre avaliação ética baseada exclusivamente em competências legítimas do cargo.",
        "Realizar a seleção conforme pedido e apenas omitir esse critério na entrevista devolutiva aos candidatos."
      ],
      correctIndex: 2,
      explanation: "O CEPP (Princípios Fundamentais e Art. 2º) e o capítulo de Justiça e Direitos Humanos da Res. CFP nº 31/2022 proíbem categoricamente que o psicólogo utilize a avaliação psicológica para fins discriminatórios, controle ideológico/sindical ou triagem excludente sem nexo técnico-legal com o trabalho."
    },
    {
      id: "ava-problema-contextos-e28",
      difficulty: "dificil",
      question: "Na avaliação psicológica no contexto do trânsito (Res. CFP nº 01/2019), um motorista profissional apresenta histórico recente de crises convulsivas não controladas e relata sonolência diurna severa na entrevista, mas atinge escores limítrofes nos testes de atenção. Como o psicólogo deve conduzir sua decisão?",
      options: [
        "Aprovar automaticamente o motorista porque os escores numéricos dos testes ficaram exatamente na linha de corte.",
        "Prescrever medicação estimulante para controlar a sonolência diurna antes de emitir o resultado final.",
        "Ignorar o relato da entrevista, pois no exame do DETRAN apenas as tabelas percentílicas dos testes possuem peso decisório.",
        "Integrar os dados clínicos da entrevista aos resultados psicométricos, emitir resultado coerente com a segurança viária (inapto temporário) e encaminhar para avaliação médica."
      ],
      correctIndex: 3,
      explanation: "A avaliação psicológica no trânsito não é uma soma mecânica de testes (Res. CFP nº 01/2019 e nº 31/2022): integra entrevista, observação e instrumentos psicológicos. Sinais clínicos graves que comprometem a segurança coletiva (como sonolência severa e risco neurológico sem controle) exigem articulação com a perícia médica e decisão responsável (inaptidão temporária até estabilização)."
    },
    {
      id: "ava-problema-contextos-e29",
      difficulty: "dificil",
      question: "Em uma perícia judicial cível para avaliar dano psíquico decorrente de grave erro médico, por que a literatura forense (Rovinski, 2004; Lago et al., 2009) destaca a diferença entre 'sofrimento emocional esperado' e 'dano psíquico juridicamente caracterizável'?",
      options: [
        "Porque o dano psíquico pressupõe alteração psicopatológica ou prejuízo funcional significativo e duradouro vinculado ao evento, distinguindo-se de aborrecimentos transitórios.",
        "Porque o psicólogo forense está proibido de avaliar sintomas de transtorno de estresse pós-traumático em varas cíveis.",
        "Porque qualquer tristeza breve de poucos dias configura automaticamente dano psíquico permanente irreversível.",
        "Porque dano psíquico só pode ser constatado por exames laboratoriais sanguíneos, nunca por avaliação psicológica."
      ],
      correctIndex: 0,
      explanation: "Na psicologia forense cível (Rovinski, 2004), o dano psíquico envolve alteração clínica relevante (psicopatologia ou comprometimento funcional persistente) com relação causal ou concausal com o evento lesivo, distinguindo-se de respostas emocionais adaptativas transitórias e preservando rigor técnico frente ao conceito jurídico de dano moral."
    },
    {
      id: "ava-problema-contextos-e30",
      difficulty: "dificil",
      question: "No contexto da avaliação psicológica para manuseio de arma de fogo (Res. CFP nº 01/2022), um candidato que foi reprovado há 4 meses em um estado procura um novo psicólogo credenciado em outro estado e omite a reprovação anterior durante a entrevista. Qual recurso institucional e postura técnica protegem a integridade desse processo?",
      options: [
        "Nenhuma medida é possível, pois psicólogos credenciados não consultam normas nem registros da Polícia Federal.",
        "Checar os trâmites e sistemas regulamentares da Polícia Federal (incluindo histórico/interstício de inaptidão), conduzir avaliação multimétodo rigorosa e sustentar decisão independente nos dados atuais.",
        "Reprovar automaticamente o candidato pelo resto da vida apenas por ter sido inapto anteriormente, sem aplicar a bateria atual.",
        "Aprovar o candidato por já terem se passado mais de noventa dias, dispensando a entrevista psicológica."
      ],
      correctIndex: 1,
      explanation: "A avaliação para arma de fogo articula o sistema regulamentar da Polícia Federal (que controla interstícios e registros de aptidão/inaptidão) com a autonomia técnica do avaliador atual (Res. CFP nº 01/2022). Omitir histórico relevante é indicador comportamental importante de gerenciamento de impressão a ser ponderado na integração multimétodo, sem jamais dispensar avaliação técnica completa."
    },
    {
      id: "ava-problema-contextos-e31",
      difficulty: "dificil",
      question: "Durante uma avaliação neuropsicológica de um adulto de 45 anos após acidente vascular cerebral (AVC) no hemisfério esquerdo, o paciente apresenta afasia expressiva importante (dificuldade de fala), mas compreensão preservada. Qual estratégia de seleção de instrumentos garante validade nessa avaliação?",
      options: [
        "Aplicar uma bateria estritamente verbal para confirmar que todos os domínios cognitivos foram destruídos.",
        "Suspender qualquer avaliação neuropsicológica, pois pacientes com afasia não podem ser avaliados cognitivamente.",
        "Utilizar tarefas não verbais/motoras e formatos de resposta por apontamento para avaliar raciocínio, memória visual e atenção sem contaminar pela afasia.",
        "Pedir ao cônjuge que responda verbalmente às perguntas de raciocínio lógico em nome do paciente."
      ],
      correctIndex: 2,
      explanation: "Na avaliação neuropsicológica clínica (Lezak et al., 2012), um déficit focal específico (como afasia expressiva) pode produzir falso rebaixamento generalizado se o avaliador insistir em testes que exigem resposta oral elaborada. Selecionar instrumentos não verbais e modalidades de resposta acessíveis permite dissociar a alteração de linguagem das funções preservadas."
    },
    {
      id: "ava-problema-contextos-e32",
      difficulty: "dificil",
      question: "Em um processo judicial de destituição do poder familiar, o psicólogo perito observa pobreza extrema da família, moradia precária e falta de acesso a creche pública, mas vínculo afetivo preservado e ausência de violência ou negligência intencional. Qual posicionamento técnico-ético alinha-se ao ECA e às diretrizes do CFP?",
      options: [
        "Recomendar a destituição imediata do poder familiar usando a precariedade socioeconômica como prova de incapacidade psicológica.",
        "Aplicar um teste de inteligência nos pais e vincular baixa escolaridade diretamente a risco de maus-tratos.",
        "Omitir do laudo as condições sociais da família e focar apenas em falhas pontuais de vocabulário na entrevista.",
        "Diferenciar vulnerabilidade socioeconômica de negligência/violência (conforme Art. 23 do ECA), destacando vínculos preservados e indicando inclusão em políticas públicas de apoio."
      ],
      correctIndex: 3,
      explanation: "O Art. 23 do Estatuto da Criança e do Adolescente (ECA) estabelece expressamente que a falta ou carência de recursos materiais não constitui motivo suficiente para perda ou suspensão do poder familiar. A avaliação psicológica ética no Judiciário (Res. CFP nº 31/2022 e nº 08/2010) evita criminalizar a pobreza e diferencia vulnerabilidade estrutural de negligência ou violência."
    }
  ]);

  // =========================================================================
  // 8. VIESES AVALIATIVOS & AVALIACAO TERAPEUTICA (32 Q: 11F, 11M, 10D)
  // =========================================================================
  add("ava-problema-vieses", [
    {
      id: "ava-problema-vieses-e01",
      difficulty: "facil",
      question: "Como se denomina o fenômeno psicométrico e populacional descoberto por James Flynn que descreve o aumento gradual das pontuações médias em testes de inteligência (especialmente raciocínio fluido) ao longo das gerações?",
      options: [
        "Efeito Flynn, que explica por que tabelas normativas envelhecidas tendem a superestimar escores cognitivos atuais.",
        "Efeito Halo, que descreve a contaminação de impressões clínicas a partir de um único atributo saliente.",
        "Efeito Barnum, que explica a aceitação acrítica de descrições genéricas e elogiosas em horóscopos ou laudos.",
        "Efeito Hawthorne, que corresponde à mudança transitória de comportamento quando o sujeito sabe estar observado."
      ],
      correctIndex: 0,
      explanation: "Documentado por James Flynn (1984; 2007), o Efeito Flynn revela ganhos geracionais médios de cerca de 3 pontos de QI por década em diversas populações (ligados à escolarização, nutrição, estímulo visual e pensamento abstrato). Por isso, normas antigas tornam-se obsoletas — razão central do limite de 15 anos para normas no SATEPSI."
    },
    {
      id: "ava-problema-vieses-e02",
      difficulty: "facil",
      question: "Ao contrário do Efeito Halo positivo, quando um único aspecto desfavorável inicial (como atraso de cinco minutos ou aparência desleixada) leva o avaliador a julgar negativamente a competência intelectual e ética do avaliando, ocorre o:",
      options: [
        "Efeito de leniência generalizada.",
        "Efeito Horn (ou efeito halo negativo).",
        "Viés de aquiescência sistemática.",
        "Efeito Flynn reverso intrapessoal."
      ],
      correctIndex: 1,
      explanation: "O Efeito Horn é o reverso negativo do Efeito Halo (Thorndike, 1920): uma característica inicial desfavorável ou antipatia imediata contamina a avaliação de dimensões completamente independentes. Entrevistas estruturadas, escalas ancoradas em comportamentos e checagem multimétodo reduzem esse viés."
    },
    {
      id: "ava-problema-vieses-e03",
      difficulty: "facil",
      question: "Na avaliação psicológica e psicossocial, em que consiste o 'Erro Fundamental de Atribuição' (Lee Ross, 1977) cometido por um avaliador?",
      options: [
        "Atribuir os resultados baixos de um teste exclusivamente a defeitos gráficos da folha de respostas.",
        "Concluir que todos os sintomas relatados pelo paciente decorrem unicamente de fatores econômicos externos.",
        "Superestimar características internas/disposicionais do avaliando e subestimar influências situacionais e contextuais do comportamento.",
        "Errar a conversão aritmética entre o escore bruto de um subteste e o percentil correspondente na tabela."
      ],
      correctIndex: 2,
      explanation: "Descrito por Lee Ross (1977), o erro fundamental de atribuição leva o observador a interpretar comportamentos como traços fixos da pessoa (ex.: 'é hostil e inflexível') ignorando o contexto (ex.: estar sob perícia litigiosa estressante ou privação de sono). Na avaliação psicológica, gera patologização descontextualizada."
    },
    {
      id: "ava-problema-vieses-e04",
      difficulty: "facil",
      question: "Um avaliador de RH entrevista três candidatos muito fracos em sequência; o quarto candidato apresenta desempenho apenas mediano, mas recebe nota máxima por parecer excepcional em comparação aos anteriores. Que viés avaliativo ocorreu?",
      options: [
        "Viés de confirmação de hipótese prévia.",
        "Efeito Barnum de generalização verbal.",
        "Negligência da taxa base populacional.",
        "Efeito de contraste sequencial entre avaliandos."
      ],
      correctIndex: 3,
      explanation: "O efeito de contraste ocorre quando o julgamento sobre um avaliado é distorcido pelo desempenho imediatamente anterior de outros sujeitos, em vez de ancorar-se em critérios objetivos predefinidos. Rubricas padronizadas de pontuação por competência mitigam esse erro."
    },
    {
      id: "ava-problema-vieses-e05",
      difficulty: "facil",
      question: "Qual estilo de resposta em inventários de autorrelato é o oposto exato da aquiescência, caracterizando-se pela tendência sistemática a discordar ('não' / 'discordo') das afirmações independentemente de seu conteúdo?",
      options: [
        "Disaquiescência (ou nay-saying / negativismo de resposta).",
        "Desejabilidade social por autoengano positivo.",
        "Efeito de primazia mnêmica na recordação de itens.",
        "Correlação ilusória de sinais gráficos expressivos."
      ],
      correctIndex: 0,
      explanation: "Enquanto a aquiescência (yea-saying) é a tendência a concordar com qualquer afirmação, a disaquiescência (nay-saying) é a tendência a discordar sistematicamente — distorcendo igualmente os escores quando a escala não equilibra itens diretos e invertidos (Urbina, 2007)."
    },
    {
      id: "ava-problema-vieses-e06",
      difficulty: "facil",
      question: "Na avaliação de desempenho ou correção subjetiva de entrevistas, o que caracteriza o 'erro de leniência' (ou indulgência) em contraste com o 'erro de severidade'?",
      options: [
        "Na leniência o avaliador usa sempre a nota mínima; na severidade ele evita atribuir notas extremas.",
        "Na leniência o avaliador atribui sistematicamente notas favoráveis demais a quase todos; na severidade, notas excessivamente rígidas.",
        "Na leniência há uso exclusivo de testes objetivos; na severidade há uso exclusivo de técnicas projetivas.",
        "Ambos referem-se apenas a erros de cálculo do coeficiente de consistência interna alfa de Cronbach."
      ],
      correctIndex: 1,
      explanation: "Erros de distribuição de julgamento por avaliadores incluem leniência (concentrar avaliações no polo positivo por desconforto em criticar), severidade (concentrar no polo negativo por exigência desproporcional) e tendência central (concentrar na média para evitar comprometimento)."
    },
    {
      id: "ava-problema-vieses-e07",
      difficulty: "facil",
      question: "Na Avaliação Terapêutica colaborativa de Stephen Finn (2007/2017), qual é o papel assumido pelo cliente durante o processo avaliativo?",
      options: [
        "Objeto passivo de exame que permanece alheio aos objetivos dos testes até receber o diagnóstico pronto.",
        "Responsável técnico encarregado de corrigir os próprios protocolos utilizando as tabelas do manual.",
        "Co-investigador e colaborador ativo que formula perguntas sobre si e ajuda a interpretar os achados no contexto de sua vida.",
        "Observador silencioso que apenas assiste à discussão técnica entre o psicólogo e seus familiares."
      ],
      correctIndex: 2,
      explanation: "Diferentemente do modelo tradicional de coleta de informações (em que o avaliador atua como perito distante que extrai dados), Stephen Finn (2007/2017) posiciona o cliente como colaborador ativo ('co-pesquisador' da própria história), o que fortalece a aliança, reduz defesas e amplifica o efeito terapêutico da avaliação."
    },
    {
      id: "ava-problema-vieses-e08",
      difficulty: "facil",
      question: "Na sequência clássica das seis etapas da Avaliação Terapêutica proposta por Stephen Finn, qual documento escrito personalizado costuma ser entregue ao cliente após a Sessão de Resumo e Discussão?",
      options: [
        "Uma cópia lacrada de todas as folhas de respostas brutas e gabaritos dos testes aplicados.",
        "Um atestado padronizado de duas linhas contendo apenas códigos numéricos da CID-11.",
        "Um manual psicométrico impresso explicando as fórmulas matemáticas da Teoria de Resposta ao Item.",
        "Uma carta de feedback escrita em linguagem acolhedora, pessoal e acessível, respondendo às perguntas de avaliação do cliente."
      ],
      correctIndex: 3,
      explanation: "A quinta etapa da Avaliação Terapêutica (Finn, 2007/2017) consiste no envio de uma carta escrita diretamente ao cliente (em primeira/segunda pessoa, empática e livre de jargão estigmatizante), consolidando as descobertas construídas juntos em resposta às suas perguntas — podendo coexistir com laudo formal quando exigido por terceiros."
    },
    {
      id: "ava-problema-vieses-e09",
      difficulty: "facil",
      question: "Qual heurística cognitiva descrita por Tversky & Kahneman faz um psicólogo superestimar a probabilidade de um transtorno raro simplesmente porque atendeu dois casos semelhantes na semana anterior ou viu o tema em destaque na mídia?",
      options: [
        "Heurística da disponibilidade, na qual a facilidade de recordar exemplos distorce o julgamento de frequência real.",
        "Heurística da ancoragem numérica, que ocorre somente em tarefas de cálculo aritmético financeiro.",
        "Efeito Flynn geracional, que altera as normas populacionais de testes de memória episódica.",
        "Viés de disaquiescência, que faz o examinando discordar de todos os itens do questionário."
      ],
      correctIndex: 0,
      explanation: "A heurística da disponibilidade (Tversky & Kahneman, 1974; Garb, 1998) faz com que hipóteses diagnósticas vivas, recentes ou emocionalmente marcantes na memória do clínico pareçam muito mais prováveis do que realmente são, gerando sobrediagnóstico de quadros 'da moda' em detrimento de hipóteses mais frequentes."
    },
    {
      id: "ava-problema-vieses-e10",
      difficulty: "facil",
      question: "Como se denomina a etapa da Avaliação Terapêutica (Stephen Finn) realizada alguns meses após o encerramento (em geral 2 a 4 meses depois) para revisar como o cliente integrou as descobertas no cotidiano e acolher novas dúvidas?",
      options: [
        "Sessão de Triagem Inicial de Contrato.",
        "Sessão de Acompanhamento (Follow-up).",
        "Sessão de Padronização Coletiva de Testes.",
        "Sessão de Perícia Contraditória Judicial."
      ],
      correctIndex: 1,
      explanation: "A sexta etapa do modelo completo de Stephen Finn é a Sessão de Acompanhamento (Follow-up), realizada meses após a devolutiva e a entrega da carta: permite consolidar ganhos terapêuticos, verificar como as mudanças se sustentaram na vida real e ajustar eventuais encaminhamentos."
    },
    {
      id: "ava-problema-vieses-e11",
      difficulty: "facil",
      question: "No estudo de vieses clínicos em avaliação psicológica, o que caracteriza o 'viés retrospectivo' (hindsight bias ou fenômeno do 'eu já sabia')?",
      options: [
        "A tendência de esquecer completamente os dados da entrevista inicial após corrigir o primeiro teste.",
        "A preferência sistemática por aplicar apenas instrumentos criados antes da década de 1970.",
        "A ilusão, após conhecer o desfecho de um caso, de que aquele resultado era óbvio e altamente previsível desde o início.",
        "O aumento real da acurácia preditiva quando o avaliador revisa seus escores sem consulta normativa."
      ],
      correctIndex: 2,
      explanation: "O viés retrospectivo (Fischhoff, 1975; Garb, 1998) cria falsa sensação de previsibilidade passada e alimenta o excesso de confiança (overconfidence) clínico, impedindo que o avaliador perceba as reais incertezas probabilísticas presentes no momento da decisão original."
    },
    {
      id: "ava-problema-vieses-e12",
      difficulty: "medio",
      question: "No modelo bidimensional da desejabilidade social formulado por Delroy Paulhus (1984; 2002), quais dois componentes distintos compõem o responder socialmente desejável em inventários de autorrelato?",
      options: [
        "Simulação de psicose grave e resposta aleatória por fadiga visual extrema.",
        "Efeito Flynn geracional e negligência estatística da taxa base clínica.",
        "Aquiescência linguística pura e erro de tendência central em escalas de cinco pontos.",
        "Gerenciamento de impressão (esforço consciente voltado a terceiros) e autoengano positivo (visão genuinamente idealizada de si)."
      ],
      correctIndex: 3,
      explanation: "Paulhus (1984; 2002) distinguiu Impression Management (gerenciamento deliberado da imagem frente a um público, muito sensível a contextos seletivos/forenses) de Self-Deceptive Enhancement (autoengano positivo, uma crença honesta embora inflada sobre próprias virtudes, mais estável como estilo de personalidade)."
    },
    {
      id: "ava-problema-vieses-e13",
      difficulty: "medio",
      question: "No clássico estudo empírico de Loren e Jean Chapman (1967) sobre técnicas de avaliação clínica, o que demonstrou o fenômeno da 'correlação ilusória'?",
      options: [
        "Que avaliadores frequentemente percebem associações fortes entre sinais específicos e diagnósticos mesmo quando os dados reais não apresentam correlação alguma.",
        "Que correlações calculadas pelo coeficiente de Pearson são sempre ilusórias quando a amostra supera cem sujeitos.",
        "Que inventários objetivos de personalidade não apresentam nenhuma correlação empírica com comportamento observado.",
        "Que clínicos experientes são totalmente imunes a associações estereotipadas quando analisam desenhos expressivos."
      ],
      correctIndex: 0,
      explanation: "Chapman & Chapman (1967; 1969) mostraram que tanto leigos quanto clínicos experientes relataram ver fortes associações entre detalhes específicos de desenhos (ex.: olhos grandes e paranoia) mesmo em protocolos artificialmente construídos com correlação estatística zero, guiados por associações semânticas intuitivas. Isso reforça a necessidade de validação empírica rigorosa."
    },
    {
      id: "ava-problema-vieses-e14",
      difficulty: "medio",
      question: "Qual diferença clínica e diagnóstica fundamental separa a 'simulação' (malingering) do 'transtorno factício' (DSM-5-TR / CID-11) durante uma avaliação psicológica ou médica?",
      options: [
        "Na simulação os sintomas são produzidos inconscientemente; no transtorno factício existe busca consciente por indenização financeira.",
        "Na simulação há produção/exagero intencional motivado por ganho externo concreto (financeiro, legal); no transtorno factício o falseamento ocorre sem incentivo externo óbvio.",
        "O transtorno factício ocorre exclusivamente em crianças pequenas; a simulação ocorre apenas em idosos institucionalizados.",
        "Ambos constituem diagnósticos de transtorno mental grave que exigem internação compulsória imediata."
      ],
      correctIndex: 1,
      explanation: "Enquanto a simulação (que não é um transtorno mental, mas foco de atenção clínica/forense) envolve produção ou exagero intencional de sintomas visando recompensa externa clara (benefício previdenciário, afastamento, atenuação penal), no transtorno factício há falsificação intencional de sintomas buscando assumir o papel de doente mesmo na ausência de ganho externo tangível."
    },
    {
      id: "ava-problema-vieses-e15",
      difficulty: "medio",
      question: "Na psicometria da detecção de distorções de resposta, qual distinção separa os 'Testes de Validade de Desempenho' (PVTs) dos 'Testes/Escalas de Validade de Sintomas' (SVTs)?",
      options: [
        "PVTs medem apenas traços de personalidade; SVTs medem exclusivamente velocidade de processamento motor.",
        "PVTs só podem ser aplicados em entrevistas livres; SVTs exigem equipamentos de eletroencefalograma.",
        "PVTs avaliam a credibilidade do esforço em tarefas cognitivas de desempenho máximo; SVTs avaliam a credibilidade do relato de sintomas em inventários de autorrelato.",
        "PVTs e SVTs são siglas sinônimas que designam a validade de conteúdo avaliada por juízes especialistas."
      ],
      correctIndex: 2,
      explanation: "Conforme Larrabee (2012) e Sweet et al. (2021), PVTs (Performance Validity Tests) verificam se o examinando empenhou esforço válido em tarefas cognitivas (memória, atenção), enquanto SVTs (Symptom Validity Tests — como escalas de infrequência, exagero ou defensividade) verificam a credibilidade do autorrelato de sintomas psicológicos/somáticos."
    },
    {
      id: "ava-problema-vieses-e16",
      difficulty: "medio",
      question: "Na segunda etapa da Avaliação Terapêutica de Stephen Finn ('Sessões de Testes Padronizados'), o que caracteriza o procedimento denominado 'Inquérito Estendido' (Extended Inquiry)?",
      options: [
        "Interromper o teste padronizado no meio da aplicação para conversar livremente sobre a infância do paciente, abandonando as normas.",
        "Reaplicar integralmente o mesmo teste três vezes seguidas na mesma semana para verificar consistência interna.",
        "Aplicar um questionário secreto aos familiares do cliente sem que este tome conhecimento das respostas.",
        "Após concluir a aplicação rigorosamente padronizada do teste, convidar o cliente a refletir sobre sua experiência e associar respostas marcantes às suas perguntas de avaliação."
      ],
      correctIndex: 3,
      explanation: "Na Avaliação Terapêutica (Finn, 2007/2017), o rigor psicométrico é preservado integralmente durante a administração padronizada do instrumento; somente DEPOIS de concluída a coleta normativa realiza-se o Inquérito Estendido, explorando colaborativamente o que o cliente sentiu ou pensou em itens/estímulos significativos, sem jamais contaminar os escores."
    },
    {
      id: "ava-problema-vieses-e17",
      difficulty: "medio",
      question: "Durante uma avaliação clínica, o psicólogo lê um encaminhamento psiquiátrico prévio contendo a hipótese 'Transtorno Bipolar' e, sem perceber, interpreta toda flutuação de humor do paciente ao longo da avaliação a partir desse ponto de referência inicial. Qual viés cognitivo (Tversky & Kahneman) está em ação?",
      options: [
        "Viés de ancoragem (anchoring), no qual uma informação ou diagnóstico inicial serve de âncora e restringe o ajustamento frente a novos dados.",
        "Efeito de recência puro, em que apenas o último minuto da entrevista final determina a conclusão.",
        "Efeito Flynn reverso, causado pela mudança na escolaridade média dos pacientes psiquiátricos.",
        "Viés de resposta extrema em escalas politômicas de sete pontos."
      ],
      correctIndex: 0,
      explanation: "A ancoragem (Tversky & Kahneman, 1974; Kahneman, 2011) faz o avaliador fixar-se em um valor, rótulo ou hipótese inicial (como um encaminhamento prévio) e ajustar insuficientemente seu julgamento mesmo diante de evidências discrepantes — interagindo frequentemente com o viés de confirmação."
    },
    {
      id: "ava-problema-vieses-e18",
      difficulty: "medio",
      question: "No modelo de Avaliação Terapêutica aplicado com crianças e famílias (Stephen Finn; Deborah Tharinger), qual recurso criativo e empático costuma ser empregado como devolutiva escrita para a própria criança?",
      options: [
        "Um boletim numérico com gráficos de desvios-padrão e escores Z para a criança estudar com a professora.",
        "Uma fábula ou história terapêutica individualizada (metáfora narrativa) que traduz os achados em linguagem simbólica acessível e acolhedora.",
        "Uma cópia integral do laudo técnico dirigido ao médico neurologista com códigos da CID-11 destacados.",
        "A entrega das lâminas originais dos testes aplicados para a criança levar para casa como recordação."
      ],
      correctIndex: 1,
      explanation: "Na Avaliação Terapêutica Infantil (Tharinger et al., 2008; Finn, 2007/2017), além da participação ativa dos pais como observadores/colaboradores, costuma-se elaborar uma fábula individualizada cujos personagens representam simbolicamente forças, dilemas e novos caminhos para a criança, facilitando a assimilação sem vergonha ou estigma."
    },
    {
      id: "ava-problema-vieses-e19",
      difficulty: "medio",
      question: "No debate sobre julgamento clínico vs. atuarial, o que significa o conceito de 'Julgamento Profissional Estruturado' (Structured Professional Judgment — SPJ), amplamente utilizado em avaliações contemporâneas de risco e decisão clínica?",
      options: [
        "Confiar exclusivamente na intuição espontânea do profissional sem listas de verificação nem protocolos.",
        "Substituir o psicólogo por um cálculo aritmético rígido que proíbe qualquer análise contextual do caso.",
        "Guiar a avaliação clínica por diretrizes empíricas explícitas e fatores validados, mantendo flexibilidade fundamentada para integrar especificidades do caso.",
        "Emitir pareceres colegiados por votação simples sem utilizar instrumentos validados nem entrevistas."
      ],
      correctIndex: 2,
      explanation: "O Julgamento Profissional Estruturado (Douglas et al.; Hart) busca equilibrar o rigor científico das variáveis empiricamente validadas (reduzindo os vieses do julgamento clínico não estruturado) com a sensibilidade clínica para fatores dinâmicos, protetivos e situacionais relevantes para manejo e prevenção."
    },
    {
      id: "ava-problema-vieses-e20",
      difficulty: "medio",
      question: "Em entrevistas clínicas e seletivas, o que distingue o 'efeito de primazia' do 'efeito de recência' na formação de impressões sobre o avaliando?",
      options: [
        "Ambos referem-se apenas à ordem numérica de correção dos subtestes de memória verbal.",
        "O efeito de primazia ocorre só em testes projetivos; o efeito de recência ocorre só em inventários objetivos.",
        "O efeito de primazia supervaloriza informações finais; o efeito de recência supervaloriza a primeira impressão.",
        "O efeito de primazia dá peso desproporcional às primeiras informações recebidas; o efeito de recência dá peso excessivo às informações finais."
      ],
      correctIndex: 3,
      explanation: "Os efeitos de ordem (primazia e recência) distorcem a síntese mnêmica do entrevistador: primeiras impressões podem cristalizar julgamentos precoces (primazia), enquanto acontecimentos dos últimos minutos podem ofuscar todo o restante da sessão (recência). Registros estruturados ao longo do processo protegem contra ambos."
    },
    {
      id: "ava-problema-vieses-e21",
      difficulty: "medio",
      question: "Por que a literatura científica e o próprio Stephen Finn alertam que o modelo completo de Avaliação Terapêutica colaborativa possui limites ou contraindicações importantes em contextos forenses adversariais (como perícias criminais ou de guarda litigiosa)?",
      options: [
        "Porque o papel pericial exige imparcialidade frente ao juízo e não permite aliança terapêutica interventiva com uma das partes.",
        "Porque a Avaliação Terapêutica proíbe integralmente o uso de testes padronizados com normas populacionais.",
        "Porque juízes brasileiros proíbem qualquer entrevista devolutiva em processos psicológicos clínicos.",
        "Porque a Avaliação Terapêutica só possui evidências empíricas de eficácia com crianças menores de cinco anos."
      ],
      correctIndex: 0,
      explanation: "O modelo de Finn exige postura terapêutica empática, confidencialidade voltada ao cliente e objetivo explícito de mudança clínica — o que conflita com a neutralidade e o dever pericial para com o juízo (Res. CFP nº 08/2010). Ainda assim, princípios de respeito, clareza e humanidade na comunicação permanecem éticos em qualquer contexto."
    },
    {
      id: "ava-problema-vieses-e22",
      difficulty: "medio",
      question: "Na psicometria de inventários de personalidade com escalas de validade integradas, qual padrão é detectado especificamente por escalas de 'inconsistência de resposta variável' (como o paradigma VRIN)?",
      options: [
        "Tendência a concordar com todas as frases negativas apenas por perfeccionismo moral.",
        "Padrão aleatório, descuidado ou falta de compreensão leitora, evidenciado por respostas contraditórias a pares de itens de conteúdo semelhante.",
        "Habilidade superior de raciocínio lógico demonstrada pela rapidez no preenchimento da folha.",
        "Presença inequívoca de transtorno delirante persistente com comprometimento do juízo de realidade."
      ],
      correctIndex: 1,
      explanation: "Escalas de inconsistência variável (como VRIN — Variable Response Inconsistency) comparam pares de itens com significados equivalentes ou opostos espalhados pelo inventário: se o respondente concorda e discorda de afirmações praticamente idênticas, sinaliza-se resposta aleatória, desatenção severa, fadiga ou dificuldade de leitura (Urbina, 2007)."
    },
    {
      id: "ava-problema-vieses-e23",
      difficulty: "dificil",
      question: "Qual consequência prática severa o Efeito Flynn pode produzir em perícias judiciais ou avaliações de deficiência intelectual quando um psicólogo utiliza tabelas normativas desatualizadas (com mais de 15–20 anos)?",
      options: [
        "As normas antigas tornam o teste excessivamente rígido, fazendo quase todos os avaliandos parecerem deficientes intelectuais.",
        "As normas antigas não alteram os pontos de corte de QI, afetando apenas inventários projetivos gráficos.",
        "As normas antigas inflacionam artificialmente os escores de QI (superestimando o desempenho), podendo negar direitos, apoios ou reconhecimento legítimo de deficiência intelectual.",
        "As normas antigas reduzem a fidedignidade teste-reteste a zero, embora preservem exatamente a média populacional."
      ],
      correctIndex: 2,
      explanation: "Com o Efeito Flynn (~+0,3 ponto de QI por ano), comparar um examinando atual a uma amostra normativa de 20 anos atrás eleva artificialmente seu escore em cerca de 6 pontos. Em casos limítrofes (ex.: ponto de corte de QI ~70 para deficiência intelectual ou benefícios/direitos legais), normas obsoletas podem gerar falsos negativos graves (Flynn, 2007; Res. CFP nº 31/2022)."
    },
    {
      id: "ava-problema-vieses-e24",
      difficulty: "dificil",
      question: "Na teoria clássica de Paul Meehl (1954; 1957) sobre predição clínica vs. atuarial, o que ilustra o célebre exemplo do 'caso da perna quebrada' (broken-leg case)?",
      options: [
        "A demonstração de que clínicos sempre erram mesmo diante de eventos físicos evidentes e inequívocos.",
        "A prova de que algoritmos atuariais nunca devem ser usados em nenhum contexto da Psicologia aplicada.",
        "A constatação de que testes ortopédicos devem integrar todas as baterias de avaliação psicológica.",
        "A exceção legítima em que uma informação rara, altamente preditiva e não contemplada pelo algoritmo justifica o clínico sobrepor-se à fórmula estatística."
      ],
      correctIndex: 3,
      explanation: "Meehl (1957) propôs o exemplo de um algoritmo que prevê com 90% de acerto que um professor irá ao cinema na sexta-feira — mas o clínico sabe que ele acabou de quebrar a perna hoje. 'Casos perna quebrada' mostram que o clínico deve sobrepor-se à regra atuarial apenas diante de eventos raros, objetivos e de impacto decisivo não previstos no modelo — e com muita parcimônia, pois clínicos tendem a superestimar exceções."
    },
    {
      id: "ava-problema-vieses-e25",
      difficulty: "dificil",
      question: "A fundamentação teórica da gradação de feedback em Níveis 1, 2 e 3 na Avaliação Terapêutica de Stephen Finn apoia-se diretamente na 'Teoria da Autoverificação' (Self-Verification Theory) de William Swann. Qual mecanismo psicológico explica por que apresentar informações de Nível 3 precocemente costuma fracassar?",
      options: [
        "Pessoas tendem a rejeitar ou sentir ameaça/desorganização diante de informações radicalmente discrepantes de seus esquemas de si, mesmo quando positivas.",
        "Clientes possuem capacidade limitada de memória de curto prazo e esquecem automaticamente a terceira frase dita pelo psicólogo.",
        "Informações de Nível 3 correspondem sempre a erros estatísticos de cálculo cometidos na correção do teste.",
        "A Teoria da Autoverificação afirma que clientes só aceitam elogios absolutos e rejeitam qualquer conversa sobre dificuldades."
      ],
      correctIndex: 0,
      explanation: "Segundo Swann (1997) e Finn (2007/2017), manter coerência do autoconceito provê sensação psicológica de previsibilidade e segurança. Por isso, confirmar primeiro aspectos reconhecidos (Nível 1) cria base segura para assimilar novas compreensões moderadamente desafiadoras (Nível 2), enquanto confrontar bruscamente o núcleo identitário (Nível 3) ativa defesas rígidas ou rejeição da avaliação."
    },
    {
      id: "ava-problema-vieses-e26",
      difficulty: "dificil",
      question: "Meta-análises sobre excesso de confiança clínico (overconfidence) e experiência profissional em avaliação psicológica (Garb, 1998; Spengler et al., 2009) revelaram um achado contraintuitivo importante. Qual é esse achado?",
      options: [
        "Cada ano adicional de prática clínica sem feedback estruturado elimina automaticamente todos os vieses cognitivos.",
        "A confiança subjetiva do avaliador cresce muito mais com os anos de experiência do que sua acurácia real quando não há feedback objetivo sobre acertos e erros.",
        "Estudantes sem nenhuma formação em Psicologia sempre superam psicólogos experientes em diagnóstico diferencial complexo.",
        "O excesso de confiança clínico ocorre exclusivamente quando se utilizam modelos atuariais computadorizados."
      ],
      correctIndex: 1,
      explanation: "Como destacam Kahneman (2011), Garb (1998) e Dawes, Faust & Meehl (1989), a experiência clínica só aprimora a calibração decisória em ambientes de aprendizagem válida com feedback rápido, claro e sistemático sobre os desfechos. Sem esse feedback (comum na clínica privada isolada), a confiança cresce descolada da acurácia — exigindo supervisão, métodos estruturados e checagem crítica."
    },
    {
      id: "ava-problema-vieses-e27",
      difficulty: "dificil",
      question: "Na investigação de simulação cognitiva via PVTs (Testes de Validade de Desempenho), um examinando acerta 44% em uma tarefa de escolha forçada de duas opções, abaixo do ponto de corte empírico de esforço (ex.: < 85%), mas NÃO estatisticamente abaixo do nível do acaso (50%). Como o psicólogo deve interpretar rigorosamente esse resultado?",
      options: [
        "Como desempenho perfeitamente válido e credível, já que apenas pontuações abaixo de 10% indicam esforço inválido.",
        "Como prova matemática irrefutável de fraude consciente deliberada planejada com advogado.",
        "Como desempenho cognitivo não credível/inválido (falha no PVT que impede interpretar os testes como capacidade real), mas sem inferir intenção consciente apenas por esse escore isolado.",
        "Como evidência conclusiva de lesão cortical bilateral grave no hipocampo e no lobo frontal."
      ],
      correctIndex: 2,
      explanation: "Na neuropsicologia forense (Slick et al., 1999; Sherman, Slick & Iverson, 2020), falhar em PVTs abaixo do corte empírico demonstra desempenho não credível/inválido, mas apenas desempenho significativamente abaixo do acaso (probabilidade binomial < 0,05) aponta diretamente para escolha ativa de respostas erradas. Ainda assim, concluir por 'simulação' exige critérios convergentes (incentivo externo substancial, múltiplas falhas em PVTs/SVTs e descarte de causas clínicas graves)."
    },
    {
      id: "ava-problema-vieses-e28",
      difficulty: "dificil",
      question: "Um avaliador clínico precisa avaliar um paciente de origem socioeconômica muito distinta da sua e percebe que tende a julgar o silêncio cauteloso do paciente como 'resistência paranoide'. Qual prática sistemática de 'debiasing' (redução de vieses) mostra maior respaldo empírico na literatura de julgamento clínico (Garb; Croskerry; Lilienfeld)?",
      options: [
        "Confiar na autodeclaração interna de que, por ser psicólogo formado, é totalmente imune a vieses culturais.",
        "Apenas lembrar a si mesmo 'não vou ter preconceito' durante a sessão, mantendo entrevista inteiramente livre.",
        "Eliminar todas as entrevistas clínicas e substituir toda a avaliação por uma única escala traduzida literalmente.",
        "Adotar estratégias estruturais: formular hipóteses alternativas (inclusive culturais/contextuais), usar protocolos padronizados, adiar conclusões até coletar todos os dados e buscar supervisão."
      ],
      correctIndex: 3,
      explanation: "Pesquisas sobre debiasing (Kahneman, 2011; Croskerry et al., 2013; Lilienfeld & Lynn, 2014) demonstram que a mera 'consciência do viés' (força de vontade introspectiva) tem efeito fraco devido ao ponto cego do viés. O que funciona de fato são mudanças no processo: coleta estruturada, técnica de considerar o oposto (hipóteses rivais), pausas diagnósticas e revisão por pares."
    },
    {
      id: "ava-problema-vieses-e29",
      difficulty: "dificil",
      question: "A heurística da 'representatividade' (Tversky & Kahneman, 1974) frequentemente interage com a negligência da taxa base no raciocínio avaliativo. Qual exemplo clínico ilustra exatamente a atuação da heurística da representatividade?",
      options: [
        "Diagnosticar um transtorno raríssimo só porque o paciente corresponde vivamente ao protótipo estereotipado descrito no manual, ignorando explicações comuns muito mais prevalentes.",
        "Recusar qualquer diagnóstico clínico até que todos os exames laboratoriais hospitalares estejam concluídos.",
        "Aplicar um teste com normas representativas da população brasileira estratificadas por região e escolaridade.",
        "Dividir uma amostra clínica aleatoriamente em dois grupos independentes para testar invariância fatorial."
      ],
      correctIndex: 0,
      explanation: "Na heurística da representatividade, o julgamento de probabilidade é substituído pelo grau de semelhança com um protótipo mental. Se um paciente tem dois traços que lembram o estereótipo de um transtorno raro (taxa base 0,1%), o clínico tende a considerá-lo muito provável, ignorando que um quadro comum (taxa base 15%) explica os mesmos sinais com probabilidade bayesiana muito maior."
    },
    {
      id: "ava-problema-vieses-e30",
      difficulty: "dificil",
      question: "Em um estudo empírico sobre resultados da Avaliação Terapêutica (Poston & Hanson, 2010 — meta-análise de 17 estudos controlados), o que demonstraram as evidências comparando a avaliação psicológica colaborativa/terapêutica ao modelo tradicional sem feedback colaborativo?",
      options: [
        "Que a Avaliação Terapêutica anulou a validade psicométrica dos testes aplicados e piorou a adesão à psicoterapia.",
        "Que modelos colaborativos com feedback personalizado produziram efeitos positivos significativos em aliança terapêutica, redução de sintomas e engajamento em tratamentos subsequentes.",
        "Que não houve nenhuma diferença observável em engajamento, satisfação ou processos terapêuticos em nenhum estudo.",
        "Que os resultados positivos ocorreram apenas quando todos os testes padronizados foram excluídos da avaliação."
      ],
      correctIndex: 1,
      explanation: "A meta-análise de Poston & Hanson (2010), revisada posteriormente por Durosini & Aschieri (2021), encontrou tamanhos de efeito clinicamente significativos (especialmente em processo terapêutico, aliança e adesão ao tratamento) quando a avaliação psicológica incorpora feedback colaborativo e personalizado, confirmando o potencial interventivo da avaliação rigorosa."
    },
    {
      id: "ava-problema-vieses-e31",
      difficulty: "dificil",
      question: "Durante a avaliação de um adulto em perícia previdenciária, uma escala de validade de sintomas (SVT) acusa endosso muito elevado de sintomas incomuns (escala de infrequência). Qual raciocínio diferencial rigoroso (Rogers, 2018; Ben-Porath) o avaliador deve percorrer antes de concluir pela causa dessa elevação?",
      options: [
        "Concluir automaticamente em menos de um minuto que o avaliando está mentindo para fraudar o INSS.",
        "Ignorar totalmente o alerta da escala de validade e interpretar normalmente todas as escalas clínicas do inventário.",
        "Investigar hipóteses concorrentes: resposta aleatória/baixa leitura, psicopatologia aguda severa genuína, pedido desesperado de ajuda ('cry for help') ou exagero intencional por ganho secundário.",
        "Anular a perícia e solicitar que um médico psiquiatra aplique testes psicológicos privativos no lugar do psicólogo."
      ],
      correctIndex: 2,
      explanation: "Rogers (2018) e Ben-Porath ressaltam que escalas de infrequência/sobre-relato detectam atipicidade estatística no padrão de resposta, não a intenção subjetiva isolada. Primeiro descarta-se inconsistência/leitura deficiente; depois diferencia-se sofrimento psíquico severo real, pedido exagerado de cuidado ('cry for help') e simulação deliberada, cruzando com histórico, entrevista e comportamento observado."
    },
    {
      id: "ava-problema-vieses-e32",
      difficulty: "dificil",
      question: "Na síntese entre as contribuições de Paul Meehl (rigor científico/atuarial e combate a vieses) e Stephen Finn (humanismo colaborativo na Avaliação Terapêutica), qual formulação melhor expressa o padrão-ouro contemporâneo da Avaliação Psicológica baseada em evidências?",
      options: [
        "Escolher radicalmente um dos polos, pois rigor psicométrico e empatia colaborativa são epistemologicamente incompatíveis.",
        "Abandonar testes padronizados em favor da intuição relacional pura na clínica, reservando normas apenas para pesquisas.",
        "Eliminar entrevistas e vínculo empático na clínica, entregando exclusivamente relatórios estatísticos gerados por algoritmos.",
        "Unir rigor psicométrico, integração estruturada anti-vieses e validação empírica com postura ética, contextualizada e dialógica na compreensão e devolução ao sujeito."
      ],
      correctIndex: 3,
      explanation: "A Avaliação Psicológica contemporânea (Meyer et al., 2001; Hutz et al., 2016; Finn, 2017; Res. CFP nº 31/2022) supera a falsa dicotomia entre 'objetividade fria' e 'subjetividade sem método': emprega instrumentos cientificamente válidos e estratégias estruturadas de redução de vieses a serviço de uma escuta ética, humana, contextualizada e transformadora."
    }
  ]);
})();
