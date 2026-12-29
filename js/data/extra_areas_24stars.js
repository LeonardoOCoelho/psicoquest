(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  var q = (window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {});

  // =========================================================================
  // 1. AVALIACAO: PSICOMETRIA, TCT, TRI & CONSTRUCAO DE TESTES (18: 6F/6M/6D)
  // =========================================================================
  q["ava-teoria-tri-tct"] = [
    {
      id: "ava-teoria-tri-tct-01",
      difficulty: "facil",
      question: "Na Teoria Clássica dos Testes (TCT), a equação fundamental X = V + E relaciona três grandezas. O que representa cada termo?",
      options: [
        "X indica o traço latente estimado, V indica a variância populacional e E indica a escolaridade do avaliado.",
        "X indica o índice de dificuldade, V indica a discriminação do item e E indica o efeito de teto amostral.",
        "X indica o escore normativo final, V indica a validade de critério e E indica a especificidade diagnóstica.",
        "X indica o escore observado no teste, V indica o escore verdadeiro e E indica o erro aleatório de medida."
      ],
      correctIndex: 3,
      explanation: "Na Teoria Clássica dos Testes (Spearman; Pasquali), o escore observado (X) compõe-se do escore verdadeiro hipotético (V) somado ao erro aleatório de medida (E), assumindo que a média dos erros tende a zero em infinitas aplicações."
    },
    {
      id: "ava-teoria-tri-tct-02",
      difficulty: "facil",
      question: "Qual é a unidade central de modelagem na Teoria de Resposta ao Item (TRI), em contraste com o foco no escore total da TCT?",
      options: [
        "A soma bruta de acertos de todos os participantes agrupados em uma única aplicação coletiva padronizada.",
        "O tempo cronometrado que o examinando dispende para ler instruções e preencher toda a folha de respostas.",
        "Cada item isoladamente e sua relação probabilística com o nível de traço latente (theta) do respondente.",
        "A média ponderada das impressões qualitativas de examinadores sobre a postura corporal do avaliado."
      ],
      correctIndex: 2,
      explanation: "Enquanto a TCT concentra-se no escore total do instrumento, a TRI (Lord; Birnbaum; Pasquali) modela a probabilidade de acerto ou endosso em cada item específico em função do nível do construto latente (θ) do sujeito."
    },
    {
      id: "ava-teoria-tri-tct-03",
      difficulty: "facil",
      question: "Nos modelos logísticos da Teoria de Resposta ao Item (TRI), o que representa o parâmetro 'b' de um item?",
      options: [
        "O grau de inclinação da curva característica que expressa a capacidade discriminativa do item avaliado.",
        "O nível de dificuldade (ou localização) do item na mesma escala do traço latente (theta) dos sujeitos.",
        "A probabilidade residual de acerto ao acaso por um respondente com nível mínimo de habilidade no traço.",
        "O coeficiente de correlação linear entre o escore total do teste e um critério clínico externo independente."
      ],
      correctIndex: 1,
      explanation: "Na TRI, o parâmetro 'b' localiza o item na escala do traço latente (θ): em modelos 1PL e 2PL, corresponde exatamente ao valor de θ em que a probabilidade de acerto é de 50% (ponto de inflexão da Curva Característica do Item)."
    },
    {
      id: "ava-teoria-tri-tct-04",
      difficulty: "facil",
      question: "No modelo clássico de construção de instrumentos psicológicos proposto por Luiz Pasquali, quais três grandes polos estruturam o processo?",
      options: [
        "Polo diagnóstico individual, polo terapêutico intervencionista e polo jurídico pericial regulamentado.",
        "Polo teórico (construto e itens), polo empírico (coleta) e polo analítico (estatística e validação).",
        "Polo projetivo expressivo, polo comportamental observacional e polo neurobiológico por neuroimagem.",
        "Polo editorial comercial, polo de divulgação midiática e polo de comercialização restrita em livrarias."
      ],
      correctIndex: 1,
      explanation: "Luiz Pasquali (2010) sistematizou a construção de testes em três polos complementares: teórico (definição do construto e elaboração de itens), empírico (planejamento e coleta piloto/amostral) e analítico (evidências de validade, precisão e normas)."
    },
    {
      id: "ava-teoria-tri-tct-05",
      difficulty: "facil",
      question: "Durante a adaptação transcultural de um instrumento psicológico estrangeiro (Borsa, Damásio & Bandeira), o que é a retrotradução (back-translation)?",
      options: [
        "A substituição literal das normas estatísticas estrangeiras pelas médias obtidas em um grupo piloto local.",
        "A tradução reversa da versão adaptada de volta ao idioma original para checar equivalência semântica.",
        "A aplicação repetida do teste original em inglês para avaliar a fluência linguística dos participantes.",
        "A inversão da ordem numérica das alternativas Likert para controlar vieses de aquiescência na amostra."
      ],
      correctIndex: 1,
      explanation: "A retrotradução (tradução da versão em português de volta ao idioma de origem por tradutor independente) permite comparar a versão retrotraduzida ao original, identificando distorções semânticas ou conceituais antes dos testes empíricos."
    },
    {
      id: "ava-teoria-tri-tct-06",
      difficulty: "facil",
      question: "Qual é o objetivo central da análise de juízes (especialistas) durante a construção ou adaptação de um teste psicológico?",
      options: [
        "Definir os pontos de corte normativos populacionais sem necessidade de coletar dados empíricos em campo.",
        "Avaliar evidências de validade de conteúdo quanto à clareza, pertinência e representatividade dos itens.",
        "Calcular o índice de estabilidade teste-reteste aplicando o instrumento duas vezes nos próprios especialistas.",
        "Aprovar formalmente a comercialização do manual no mercado brasileiro substituindo o parecer do SATEPSI."
      ],
      correctIndex: 1,
      explanation: "Na análise de juízes (evidência baseada no conteúdo — AERA/APA/NCME), especialistas na área avaliam se os itens representam adequadamente o construto definido, verificando pertinência teórica, clareza e concordância (ex.: CVC ou IVC)."
    },
    {
      id: "ava-teoria-tri-tct-07",
      difficulty: "medio",
      question: "No modelo logístico de 3 parâmetros (ML3 / 3PL) da TRI, como se distinguem conceitualmente os parâmetros 'a' e 'c'?",
      options: [
        "O parâmetro 'a' mede o acerto casual em itens difíceis; o 'c' indica o tempo máximo de resposta permitido.",
        "O parâmetro 'a' indica discriminação (inclinação da curva); o 'c' estima a probabilidade de acerto ao acaso.",
        "O parâmetro 'a' representa a média amostral de acertos; o 'c' representa a confiabilidade alfa do teste.",
        "O parâmetro 'a' expressa o viés cultural do item; o 'c' quantifica o número de fatores latentes extraídos."
      ],
      correctIndex: 1,
      explanation: "No modelo 3PL (Birnbaum), 'a' (discriminação) indica quão bem o item diferencia respondentes abaixo e acima do nível 'b', enquanto 'c' (assíntota inferior) modela o 'chute' ou acerto casual esperado em itens de múltipla escolha."
    },
    {
      id: "ava-teoria-tri-tct-08",
      difficulty: "medio",
      question: "Por que a 'dependência da amostra' é apontada como limitação clássica dos índices de dificuldade e discriminação na TCT?",
      options: [
        "Porque a TCT exige obrigatoriamente amostras com mais de dez mil sujeitos para calcular médias simples.",
        "Porque os índices dos itens mudam conforme o nível de habilidade do grupo avaliado, confundindo item e amostra.",
        "Porque a TCT impede o cálculo de consistência interna em escalas de personalidade com formato politômico.",
        "Porque testes calibrados na TCT nunca podem ser aplicados em populações clínicas ou contextos educacionais."
      ],
      correctIndex: 1,
      explanation: "Na TCT, um item parece 'fácil' numa amostra de alta habilidade e 'difícil' numa amostra de baixa habilidade, e o escore do indivíduo depende do conjunto específico de itens. A TRI supera essa limitação estimando parâmetros invariantes."
    },
    {
      id: "ava-teoria-tri-tct-09",
      difficulty: "medio",
      question: "Em psicometria aplicada, qual vantagem operacional distingue a Testagem Adaptativa Computadorizada (TAC / CAT) baseada em TRI?",
      options: [
        "Aplica exatamente os mesmos itens fixos na mesma ordem a todos os candidatos, apenas em tela digital.",
        "Seleciona dinamicamente cada próximo item conforme a resposta anterior, ganhando precisão com menos itens.",
        "Dispensa qualquer banco prévio de itens calibrados porque o algoritmo inventa perguntas inéditas ao vivo.",
        "Elimina a necessidade de evidências de validade, uma vez que a correção automatizada remove o erro."
      ],
      correctIndex: 1,
      explanation: "Na TAC baseada em TRI, após cada resposta o algoritmo recalcula a estimativa de θ e escolhe do banco calibrado o item mais informativo naquela região do traço, reduzindo extensão da prova e efeitos de teto/chão com alta precisão."
    },
    {
      id: "ava-teoria-tri-tct-10",
      difficulty: "medio",
      question: "Qual diferença metodológica central distingue a Análise Fatorial Exploratória (AFE) da Análise Fatorial Confirmatória (AFC)?",
      options: [
        "A AFE serve somente para testes projetivos gráficos; a AFC destina-se exclusivamente a escalas de inteligência.",
        "A AFE identifica dimensões subjacentes sem modelo fixo prévio; a AFC testa o ajuste de uma estrutura teorizada.",
        "A AFE exige correlações perfeitas entre itens; a AFC dispensa qualquer hipótese teórica anterior à coleta.",
        "A AFE verifica exclusivamente estabilidade temporal; a AFC avalia apenas a concordância entre juízes clínicos."
      ],
      correctIndex: 1,
      explanation: "A AFE explora quantos fatores emergem e como os itens se agrupam nos dados empíricos; já a AFC (via Modelagem de Equações Estruturais) especifica a priori relações entre itens e fatores e avalia o ajuste por índices como CFI, TLI e RMSEA."
    },
    {
      id: "ava-teoria-tri-tct-11",
      difficulty: "medio",
      question: "No polo teórico de Luiz Pasquali, ao redigir itens de um instrumento psicológico, o que exige o critério comportamental?",
      options: [
        "Que o item descreva um comportamento claro e específico, e não abstrações vagas ou rótulos genéricos.",
        "Que todos os itens utilizem exclusivamente terminologia técnica da Análise do Comportamento Radical.",
        "Que cada item combine duas ou três ideias simultâneas na mesma frase para economizar espaço no caderno.",
        "Que os enunciados evitem descrever ações cotidianas, priorizando conceitos filosóficos amplos e abertos."
      ],
      correctIndex: 0,
      explanation: "Nos critérios de Pasquali (comportamental, objetividade, simplicidade, clareza, relevância, precisão, variedade, modalidade, tipicidade e credibilidade), o item deve expressar uma ação/manifestação concreta do traço, evitando ambiguidade e itens duplos."
    },
    {
      id: "ava-teoria-tri-tct-12",
      difficulty: "medio",
      question: "Na adaptação transcultural de um teste psicológico para o Brasil (ITC; Borsa et al.), por que a tradução estritamente literal é inadequada?",
      options: [
        "Porque palavras estrangeiras não possuem tradução jurídica válida em documentos oficiais de conselhos.",
        "Porque expressões idiomáticas e referências culturais podem alterar o significado e a equivalência do construto.",
        "Porque a tradução literal eleva artificialmente a fidedignidade do teste acima dos limites permitidos.",
        "Porque instrumentos adaptados exigem sempre reescrever do zero um construto totalmente distinto do original."
      ],
      correctIndex: 1,
      explanation: "Adaptar transcende traduzir: requer equivalência semântica, idiomática, experiencial e conceitual, seguida de análise de juízes, avaliação pelo público-alvo e novos estudos psicométricos e normativos na população brasileira."
    },
    {
      id: "ava-teoria-tri-tct-13",
      difficulty: "dificil",
      question: "Num teste de raciocínio calibrado via TRI (3PL), um item apresenta a = 2,10, b = 1,80 e c = 0,20. Como interpretar corretamente esse perfil psicométrico?",
      options: [
        "Item muito fácil, com baixa discriminação e probabilidade quase nula de acerto casual pelos avaliados.",
        "Item difícil (acima da média), altamente discriminativo nessa faixa superior e com 20% de acerto ao acaso.",
        "Item de dificuldade média exata (zero), inadequado para avaliação porque o parâmetro 'a' excede 1,00.",
        "Item defeituoso que deve ser descartado imediatamente por apresentar parâmetro 'b' positivo na escala theta."
      ],
      correctIndex: 1,
      explanation: "Na métrica padrão (média 0, DP 1), b = +1,80 indica item difícil (informativo para habilidades altas); a = 2,10 revela excelente discriminação na região de b; e c = 0,20 indica 20% de probabilidade basal de acerto ao acaso (típico de 5 alternativas)."
    },
    {
      id: "ava-teoria-tri-tct-14",
      difficulty: "dificil",
      question: "Na TRI, o princípio da 'invariância dos parâmetros' costuma ser mal compreendido. Qual formulação o descreve com rigor?",
      options: [
        "Os valores numéricos estimados de 'a' e 'b' são idênticos independentemente de transformação linear da escala.",
        "Os parâmetros do item permanecem estáveis (salvo transformação linear de métrica) em subpopulações sob modelo ajustado.",
        "Qualquer item calibrado num país mantém automaticamente os mesmos parâmetros em qualquer cultura sem checagem.",
        "O escore theta de um sujeito jamais muda ao longo do tempo mesmo após intervenções educacionais intensas."
      ],
      correctIndex: 1,
      explanation: "A invariância na TRI significa que, quando o modelo se ajusta bem aos dados e não há Funcionamento Diferencial do Item (DIF), os parâmetros estruturais do item independem da distribuição de habilidade da amostra (até uma transformação linear de escala)."
    },
    {
      id: "ava-teoria-tri-tct-15",
      difficulty: "dificil",
      question: "Na validação de uma escala de depressão, o item 'choro frequente' mostra Funcionamento Diferencial do Item (DIF) entre homens e mulheres. O que isso indica?",
      options: [
        "Que mulheres apresentam necessariamente maior prevalência real de depressão severa do que homens na amostra.",
        "Que pessoas com o mesmo nível de depressão (theta) têm probabilidades distintas de endossar o item por gênero.",
        "Que o teste alcançou validade convergente excelente ao refletir diferenças biológicas entre os sexos.",
        "Que a consistência interna global da escala tornou-se inválida apenas porque há diferença nas médias totais."
      ],
      correctIndex: 1,
      explanation: "Diferença de médias entre grupos (impacto) não é viés por si só; já o DIF ocorre quando respondentes emparelhados no mesmo nível do traço latente (θ) respondem de modo distinto ao item conforme pertencimento grupal (ex.: normas culturais sobre choro)."
    },
    {
      id: "ava-teoria-tri-tct-16",
      difficulty: "dificil",
      question: "Comparando o Erro Padrão de Medida (EPM) na TCT e na TRI, qual vantagem fundamental traz a Função de Informação do Teste (FIT)?",
      options: [
        "A FIT assume um único erro padrão constante para todos os escores, simplificando a interpretação normativa.",
        "A FIT mostra como a precisão varia ao longo do contínuo theta, revelando onde o teste mede melhor ou pior.",
        "A FIT substitui integralmente a validade de critério ao garantir precisão perfeita nos extremos da curva.",
        "A FIT elimina a necessidade de intervalo de confiança ao reportar resultados em laudos psicológicos."
      ],
      correctIndex: 1,
      explanation: "Na TCT, o EPM é tratado como constante para todo o teste. Na TRI, o erro padrão é inversamente proporcional à raiz da Informação em cada ponto de θ (EP(θ) = 1 / √I(θ)), permitindo saber exatamente em qual faixa de traço o teste é mais preciso."
    },
    {
      id: "ava-teoria-tri-tct-17",
      difficulty: "dificil",
      question: "Para aplicar modelos unidimensionais clássicos da TRI (1PL, 2PL ou 3PL), quais dois pressupostos matemáticos são exigidos?",
      options: [
        "Distribuição perfeitamente retangular dos escores brutos e ausência total de correlação entre todos os itens.",
        "Unidimensionalidade (um traço latente dominante) e independência local condicional dado o nível de theta.",
        "Homogeneidade absoluta de idade na amostra e número obrigatório mínimo de cem itens dicotômicos.",
        "Normalidade estrita dos erros residuais em regressão linear e ausência de parâmetros de discriminação."
      ],
      correctIndex: 1,
      explanation: "Os modelos unidimensionais da TRI requerem (1) unidimensionalidade (um fator latente dominante explicando a covariância) e (2) independência local (controlado o θ do sujeito, a resposta a um item não depende da resposta a outro item)."
    },
    {
      id: "ava-teoria-tri-tct-18",
      difficulty: "dificil",
      question: "Ao avaliar a estrutura interna de uma escala nova com 500 participantes, uma equipe executa AFE e, em seguida, AFC na mesma amostra de 500 sujeitos. Qual é o problema metodológico?",
      options: [
        "Nenhum problema: usar a mesma amostra fortalece a confirmação e evita desperdício de dados coletados.",
        "Gera sobreajuste (capitalização no acaso), pois confirmar uma estrutura nos mesmos dados que a exploraram infla o ajuste.",
        "O tamanho amostral de 500 pessoas impede tecnicamente qualquer análise fatorial por excesso de graus de liberdade.",
        "A sequência correta seria sempre executar primeiro a análise confirmatória para depois explorar novos fatores."
      ],
      correctIndex: 1,
      explanation: "Executar AFE e AFC na mesma amostra gera validação circular e sobreajuste aos ruídos específicos daqueles dados. A boa prática metodológica recomenda amostras independentes (ou validação cruzada dividindo a amostra, quando há N suficiente)."
    }
  ];

  // =========================================================================
  // 2. AVALIACAO: SATEPSI, RESOLUCAO CFP 31/2022 & ETICA (18: 6F/6M/6D)
  // =========================================================================
  q["ava-teoria-satepsi-etica"] = [
    {
      id: "ava-teoria-satepsi-etica-01",
      difficulty: "facil",
      question: "Qual normativa vigente do Conselho Federal de Psicologia estabelece as diretrizes atuais para realização da Avaliação Psicológica e o funcionamento do SATEPSI?",
      options: [
        "A Resolução CFP nº 09/2018, mantida integralmente sem revogações nem atualizações normativas.",
        "A Resolução CFP nº 31/2022, que consolidou diretrizes técnicas, éticas e critérios do SATEPSI.",
        "A Resolução CFP nº 06/2019, que regula exclusivamente a estrutura de documentos psicológicos escritos.",
        "A Resolução CFP nº 01/2009, que disciplina o registro documental e a guarda de prontuários clínicos."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 31/2022 (que revogou a Res. CFP nº 09/2018) estabelece as diretrizes contemporâneas para realização de Avaliação Psicológica no exercício profissional e regulamenta o Sistema de Avaliação de Testes Psicológicos (SATEPSI)."
    },
    {
      id: "ava-teoria-satepsi-etica-02",
      difficulty: "facil",
      question: "No sistema SATEPSI, quando um teste psicológico consta com status de 'parecer desfavorável', qual é a consequência para o exercício profissional?",
      options: [
        "Pode ser utilizado normalmente em consultório privado, sendo vedado apenas em concursos públicos federais.",
        "Fica vedado para uso profissional em avaliação psicológica, sendo admitido apenas em pesquisa científica.",
        "Permanece liberado por mais cinco anos como fonte fundamental mediante justificativa assinada no laudo.",
        "Torna-se automaticamente instrumento de uso livre para profissionais de pedagogia e recursos humanos."
      ],
      correctIndex: 1,
      explanation: "Conforme a Resolução CFP nº 31/2022, utilizar teste psicológico com parecer desfavorável no SATEPSI (ou vencido) no exercício profissional configura falta ética. Seu emprego restringe-se à pesquisa científica voltada justamente à investigação ou revisão."
    },
    {
      id: "ava-teoria-satepsi-etica-03",
      difficulty: "facil",
      question: "Conforme a Resolução CFP nº 31/2022, qual é o prazo máximo de validade dos estudos de normatização (normas) de um teste psicológico no SATEPSI?",
      options: [
        "Prazo máximo de 5 anos a partir da aprovação inicial, exigindo revalidação obrigatória quinquenal.",
        "Prazo máximo de 15 anos, findo o qual as normas devem ser atualizadas para manter parecer favorável.",
        "Prazo máximo de 30 anos contínuos, válido igualmente para estudos de normas e de fundamentação teórica.",
        "Prazo indeterminado, pois dados normativos populacionais não sofrem mudanças culturais ou geracionais."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 31/2022 mantém o prazo máximo de 15 anos para atualização dos estudos de normatização no SATEPSI, considerando mudanças geracionais, educacionais e culturais (como o Efeito Flynn) que alteram padrões de desempenho."
    },
    {
      id: "ava-teoria-satepsi-etica-04",
      difficulty: "facil",
      question: "Segundo a Resolução CFP nº 31/2022, qual é o prazo máximo de vigência dos estudos de fundamentação teórica, validade e precisão de um teste no SATEPSI?",
      options: [
        "Prazo máximo de 10 anos, exigindo reformulação completa do manual a cada década de publicação.",
        "Prazo máximo de 20 anos, após o qual os estudos psicométricos devem ser revistos e reapresentados.",
        "Prazo máximo de 15 anos, exatamente idêntico ao prazo previsto para a atualização das tabelas normativas.",
        "Prazo máximo de 5 anos apenas para técnicas projetivas, sendo vitalício para inventários objetivos."
      ],
      correctIndex: 1,
      explanation: "Na Resolução CFP nº 31/2022, os estudos referentes à fundamentação teórica, evidências de validade e precisão têm prazo máximo de 20 anos (enquanto os estudos de normatização têm prazo máximo de 15 anos)."
    },
    {
      id: "ava-teoria-satepsi-etica-05",
      difficulty: "facil",
      question: "Na classificação da Resolução CFP nº 31/2022, entrevistas psicológicas, testes favoráveis no SATEPSI e protocolos de observação constituem:",
      options: [
        "Fontes complementares opcionais que somente podem ser adotadas após esgotar escalas médicas externas.",
        "Fontes fundamentais de informação sobre as quais deve se basear tecnicamente a avaliação psicológica.",
        "Instrumentos exclusivos da perícia judicial criminal, dispensáveis na avaliação clínica ou escolar.",
        "Recursos informais auxiliares cuja documentação escrita é facultativa nos prontuários profissionais."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 31/2022 define como fontes fundamentais de informação: (a) testes psicológicos aprovados pelo CFP/SATEPSI; (b) entrevistas psicológicas e anamnese; e (c) protocolos ou registros de observação de comportamentos."
    },
    {
      id: "ava-teoria-satepsi-etica-06",
      difficulty: "facil",
      question: "Um psicólogo publica vídeo em rede social exibindo lâminas, estímulos e chaves de correção de um teste aprovado no SATEPSI para 'ensinar candidatos'. Essa conduta:",
      options: [
        "É permitida como psicoeducação livre porque o STF derrubou a restrição de venda comercial de manuais.",
        "Configura grave infração ética por violar o sigilo dos instrumentos, invalidar resultados e lesar a sociedade.",
        "É aceita pelo CFP desde que o criador informe seu número de registro profissional na descrição do vídeo.",
        "Somente é proibida caso o teste tenha sido desenvolvido por autores vinculados a universidades públicas."
      ],
      correctIndex: 1,
      explanation: "Expor estímulos, gabaritos ou treinar candidatos para fraudar testes viola o CEPP (Arts. 1º, 2º e 18º) e a Res. CFP nº 31/2022: compromete a validade científica do instrumento, fere a ética profissional e prejudica toda a sociedade."
    },
    {
      id: "ava-teoria-satepsi-etica-07",
      difficulty: "medio",
      question: "Segundo a Resolução CFP nº 31/2022, como devem ser utilizadas as chamadas 'fontes complementares' (ex.: técnicas não psicológicas ou documentos técnicos)?",
      options: [
        "Podem substituir integralmente as fontes fundamentais sempre que o avaliador julgar mais econômico.",
        "Podem ser agregadas para enriquecer a compreensão, desde que respaldadas cientificamente e junto a fontes fundamentais.",
        "São estritamente proibidas em qualquer modalidade de avaliação psicológica realizada no Brasil.",
        "Exigem aprovação individual prévia na lista de testes privativos do SATEPSI antes de qualquer consulta."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 31/2022 admite fontes complementares (técnicas e instrumentos não psicológicos com respaldo científico e documentos técnicos de equipes multiprofissionais) como apoio adicional, mas a decisão avaliativa exige fontes fundamentais."
    },
    {
      id: "ava-teoria-satepsi-etica-08",
      difficulty: "medio",
      question: "No capítulo de Justiça e Proteção dos Direitos Humanos na Avaliação Psicológica (Res. CFP nº 31/2022), o que é exigido do psicólogo?",
      options: [
        "Aplicar sempre a mesma bateria fixa em qualquer população, ignorando diferenças linguísticas ou culturais.",
        "Garantir equidade, evitar vieses discriminatórios e considerar contextos sociais, culturais e acessibilidade.",
        "Ajustar subjetivamente as notas obtidas nos testes para assegurar aprovação equitativa de todos os grupos.",
        "Suspender avaliações psicológicas sempre que o avaliado pertencer a minorias étnicas ou pessoas com deficiência."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 31/2022 incorpora explicitamente justiça e direitos humanos: veda práticas discriminatórias e exige que o psicólogo avalie adequação cultural, linguística, socioeconômica e de acessibilidade dos métodos e normas utilizados."
    },
    {
      id: "ava-teoria-satepsi-etica-09",
      difficulty: "medio",
      question: "Uma pessoa com deficiência visual severa precisa realizar avaliação psicológica. Como o princípio da acessibilidade (LBI e Res. CFP nº 31/2022) orienta o profissional?",
      options: [
        "Aplicar testes estritamente visuais sem adaptação e registrar o baixo escore como déficit cognitivo global.",
        "Selecionar métodos acessíveis ou acomodações validadas, descrevendo adaptações e limites interpretativos.",
        "Dispensar a pessoa da avaliação emitindo parecer automático de inaptidão por limitação instrumental.",
        "Pedir que um acompanhante familiar responda os itens visuais em nome do avaliado para manter o tempo padrão."
      ],
      correctIndex: 1,
      explanation: "A Lei Brasileira de Inclusão (Lei nº 13.146/2015) e a Res. CFP nº 31/2022 exigem acessibilidade sem falsear o construto: buscar instrumentos adequados/adaptados, realizar acomodações razoáveis quando cabível e documentar eventuais limites normativos."
    },
    {
      id: "ava-teoria-satepsi-etica-10",
      difficulty: "medio",
      question: "No SATEPSI, qual é a distinção correta entre um 'teste psicológico não avaliado' e um 'instrumento não privativo do psicólogo'?",
      options: [
        "Ambos podem ser usados livremente como fontes fundamentais sem necessidade de comprovação científica.",
        "Teste psicológico não avaliado não pode ser usado profissionalmente; instrumento não privativo pode atuar como complementar.",
        "Instrumentos não privativos são proibidos a psicólogos, ficando restritos exclusivamente a médicos e pedagogos.",
        "Testes psicológicos não avaliados têm uso liberado na clínica privada, mas vedado em concursos públicos."
      ],
      correctIndex: 1,
      explanation: "No SATEPSI, testes psicológicos ainda não avaliados (ou sem parecer favorável) não podem ser utilizados na prática profissional. Já instrumentos não privativos com respaldo científico podem compor fontes complementares conforme a demanda."
    },
    {
      id: "ava-teoria-satepsi-etica-11",
      difficulty: "medio",
      question: "Sobre avaliação psicológica informatizada ou mediada por TDICs (Res. CFP nº 31/2022 e nº 09/2024), qual regra técnica é obrigatória?",
      options: [
        "Qualquer teste de papel aprovado pode ser digitalizado pelo próprio psicólogo em formulário online gratuito.",
        "A aplicação remota/informatizada exige estudos de equivalência e aprovação específica do formato no SATEPSI.",
        "Entrevistas psicológicas mediadas por vídeo dispensam verificação de identidade e garantia de privacidade.",
        "A correção informatizada dispensa a análise clínica do psicólogo, bastando entregar o relatório do software."
      ],
      correctIndex: 1,
      explanation: "O formato digital altera estímulos, tempo de reação, interface e condições ambientais; por isso a Res. CFP nº 31/2022 exige evidências psicométricas e parecer favorável do SATEPSI para o formato informatizado/remoto, além da responsabilidade clínica indelegável."
    },
    {
      id: "ava-teoria-satepsi-etica-12",
      difficulty: "medio",
      question: "Qual é o sentido técnico e social da prerrogativa legal (Lei nº 4.119/1962) de uso privativo de testes psicológicos por psicólogos?",
      options: [
        "Criar reserva comercial corporativa destinada unicamente a ampliar a remuneração de editoras e profissionais.",
        "Proteger a sociedade garantindo que instrumentos complexos sejam aplicados e interpretados por profissional qualificado.",
        "Impedir que médicos, professores ou juízes tenham acesso à leitura de laudos psicológicos conclusivos.",
        "Tornar obrigatória a aplicação de testes psicológicos em toda consulta psicoterapêutica realizada no Brasil."
      ],
      correctIndex: 1,
      explanation: "O uso privativo de métodos e técnicas psicológicas para diagnóstico (Lei nº 4.119/1962) visa à proteção do usuário e da coletividade: aplicar e interpretar testes exige formação ampla em psicometria, psicopatologia, desenvolvimento e ética."
    },
    {
      id: "ava-teoria-satepsi-etica-13",
      difficulty: "dificil",
      question: "Uma psicóloga conduz uma avaliação clínica utilizando entrevista semiestruturada e protocolo sistemático de observação, sem aplicar testes psicológicos. Essa prática:",
      options: [
        "É sempre irregular, pois a Resolução CFP nº 31/2022 obriga o uso de pelo menos dois testes em toda avaliação.",
        "É tecnicamente legítima se fundamentada na demanda, pois entrevistas e observação também são fontes fundamentais.",
        "Configura apenas triagem informal sem valor técnico, impedindo a emissão de qualquer documento psicológico.",
        "Somente é aceita pelo CFP caso a psicóloga anexe justificativa judicial autorizando a dispensa de testes."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 31/2022 confere autonomia técnica ao psicólogo para selecionar as fontes fundamentais pertinentes à demanda: avaliação psicológica não é sinônimo de 'testagem obrigatória', podendo basear-se em entrevistas e observações sistematizadas (salvo exigência legal específica, como trânsito ou porte de arma)."
    },
    {
      id: "ava-teoria-satepsi-etica-14",
      difficulty: "dificil",
      question: "Em 2021, no julgamento da ADI 3481, o STF declarou inconstitucional restringir a venda comercial de manuais de testes psicológicos apenas a psicólogos. Qual foi o efeito real dessa decisão?",
      options: [
        "Liberou qualquer cidadão ou empresa para aplicar, corrigir e emitir laudos com testes psicológicos no Brasil.",
        "Manteve o uso profissional privativo de psicólogos (Lei nº 4.119/1962), exigindo maior cuidado ético com validade.",
        "Extinguiu o sistema SATEPSI e revogou o poder normativo do Conselho Federal de Psicologia sobre testes.",
        "Proibiu editoras brasileiras de publicarem novos testes psicométricos ou técnicas projetivas no país."
      ],
      correctIndex: 1,
      explanation: "Na ADI 3481, o STF derrubou apenas a restrição comercial à venda de livros/manuais (por liberdade de acesso à informação), mas preservou intacto o exercício profissional privativo do psicólogo para aplicar e interpretar testes (Lei nº 4.119/1962) e a competência do SATEPSI."
    },
    {
      id: "ava-teoria-satepsi-etica-15",
      difficulty: "dificil",
      question: "Um teste teve suas normas publicadas há 16 anos e ainda não recebeu atualização aprovada no SATEPSI, passando a status desfavorável. Um serviço já comprou os protocolos. O psicólogo deve:",
      options: [
        "Utilizar os protocolos já comprados até o fim do estoque para evitar prejuízo financeiro à instituição.",
        "Suspender imediatamente o uso profissional do teste, substituindo-o por instrumento favorável no SATEPSI.",
        "Continuar aplicando o teste normalmente e apenas acrescentar uma nota de rodapé mencionando a data antiga.",
        "Usar somente os escores brutos do instrumento sem consultar a tabela normativa vencida para fundamentar o laudo."
      ],
      correctIndex: 1,
      explanation: "A responsabilidade técnica recai sobre o psicólogo (CEPP e Res. CFP nº 31/2022): consultar o SATEPSI antes do uso é obrigatório. Protocolos em estoque de teste desfavorável/vencido não podem ser usados na prática profissional."
    },
    {
      id: "ava-teoria-satepsi-etica-16",
      difficulty: "dificil",
      question: "Ao avaliar um adolescente indígena bilíngue (português como segunda língua), a psicóloga nota que um teste verbal só tem normas urbanas não indígenas. Qual conduta é eticamente correta?",
      options: [
        "Aplicar o teste verbal rigorosamente e classificar o desempenho abaixo da média como deficiência intelectual.",
        "Recusar a aplicação acrítica de normas enviesadas, priorizar entrevistas/observação contextualizadas e explicitar limites.",
        "Traduzir informalmente as questões durante a aplicação e pontuar as respostas utilizando a norma urbana padrão.",
        "Emitir parecer recusando qualquer atendimento escolar sob alegação de impossibilidade absoluta de avaliação."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 31/2022 e os Standards da AERA/APA/NCME alertam contra o viés cultural e linguístico na avaliação: aplicar normas inadequadas produz falsos diagnósticos discriminatórios (como patologização histórica de povos indígenas)."
    },
    {
      id: "ava-teoria-satepsi-etica-17",
      difficulty: "dificil",
      question: "Uma empresa contratante exige que o psicólogo entregue as folhas de respostas originais e os protocolos preenchidos dos candidatos. À luz das normas do CFP, o psicólogo deve:",
      options: [
        "Entregar todas as folhas originais à empresa, pois ela financiou o processo seletivo e detém os documentos.",
        "Recusar a entrega de protocolos brutos para proteger sigilo e testes, fornecendo documento conclusivo adequado.",
        "Enviar cópias digitalizadas das folhas com a chave de correção para o setor de RH arquivar por cinco anos.",
        "Destruir imediatamente todos os protocolos logo após emitir o parecer para impedir que terceiros os solicitem."
      ],
      correctIndex: 1,
      explanation: "Protocolos de testes são material técnico sigiloso sob guarda do psicólogo por no mínimo 5 anos (Res. CFP nº 01/2009 e nº 06/2019). À contratante entrega-se documento psicológico pertinente (ex.: atestado ou relatório/laudo estritamente necessário), nunca protocolos brutos."
    },
    {
      id: "ava-teoria-satepsi-etica-18",
      difficulty: "dificil",
      question: "Quanto à guarda documental (Res. CFP nº 01/2009) e à entrevista devolutiva (Res. CFP nº 06/2019 e nº 31/2022), qual afirmação é correta?",
      options: [
        "A entrevista devolutiva é facultativa em seleções e concursos, e os registros podem ser descartados após um ano.",
        "Os registros devem ser guardados por no mínimo 5 anos e a devolutiva é dever ético assegurado ao avaliado.",
        "Apenas avaliações clínicas particulares exigem devolutiva; avaliações compulsórias dispensam retorno ao avaliado.",
        "Os documentos psicológicos devem ser entregues sem entrevista prévia apenas por meio eletrônico automatizado."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 01/2009 exige guarda segura do registro documental por no mínimo 5 anos (ou mais se lei específica determinar). Já a Res. CFP nº 06/2019 determina a obrigatoriedade de entrevista devolutiva ao entregar resultados avaliativos."
    }
  ];

  // =========================================================================
  // 3. AVALIACAO: TECNICAS PSICOMETRICAS, PROJETIVAS & MULTIMETODO (18)
  // =========================================================================
  q["ava-teoria-tecnicas"] = [
    {
      id: "ava-teoria-tecnicas-01",
      difficulty: "facil",
      question: "Na classificação dos testes psicológicos (Cronbach; Anastasi & Urbina), o que caracteriza os instrumentos de 'desempenho máximo'?",
      options: [
        "Solicitam ao respondente relatar hábitos cotidianos sem existir gabarito certo ou errado nas respostas.",
        "Avaliam o melhor rendimento possível do sujeito em tarefas cognitivas com critérios objetivos de acerto.",
        "Apresentam estímulos ambíguos abertos para investigar dinâmicas afetivas inconscientes e simbólicas.",
        "Medem exclusivamente a intensidade emocional espontânea durante interações grupais não estruturadas."
      ],
      correctIndex: 1,
      explanation: "Lee Cronbach distinguiu testes de desempenho máximo (inteligência, atenção, memória, aptidões — onde o sujeito busca seu melhor rendimento frente a critérios de acerto) de testes de desempenho típico (personalidade, interesses, atitudes)."
    },
    {
      id: "ava-teoria-tecnicas-02",
      difficulty: "facil",
      question: "Inventários de personalidade (ex.: Big Five), escalas de interesses profissionais e questionários de atitudes em formato Likert pertencem à categoria de:",
      options: [
        "Testes de desempenho máximo, pois buscam mensurar o teto cognitivo sob pressão de tempo cronometrado.",
        "Instrumentos de desempenho típico, pois investigam padrões habituais de pensar, sentir e agir no cotidiano.",
        "Técnicas projetivas gráficas baseadas na análise de traços motores espontâneos e pressão do grafite.",
        "Medidas psicofisiológicas diretas que registram respostas autonômicas independentes da autopercepção."
      ],
      correctIndex: 1,
      explanation: "Instrumentos de desempenho típico avaliam como o indivíduo costuma se comportar, sentir ou posicionar-se habitualmente (sem resposta 'certa' ou 'errada'), estando mais sujeitos a estilos de resposta como desejabilidade social."
    },
    {
      id: "ava-teoria-tecnicas-03",
      difficulty: "facil",
      question: "O que caracteriza estruturalmente uma escala do tipo Likert, amplamente adotada em inventários objetivos de autorrelato?",
      options: [
        "Exige que o avaliado ordene dez cartões fotográficos em sequência hierárquica de preferência estética.",
        "Apresenta afirmações diante das quais o respondente indica seu grau de concordância ou frequência em pontos ordenados.",
        "Utiliza exclusivamente respostas abertas dissertativas posteriormente categorizadas por análise de discurso.",
        "Permite apenas escolhas binárias forçadas entre dois adjetivos antônimos sem graduação intermediária."
      ],
      correctIndex: 1,
      explanation: "Desenvolvida por Rensis Likert (1932), a escala politômica apresenta itens declarativos acompanhados de categorias ordenadas (ex.: 1 = discordo totalmente a 5 = concordo totalmente), somando-se ou modelando-se os itens do mesmo construto."
    },
    {
      id: "ava-teoria-tecnicas-04",
      difficulty: "facil",
      question: "Qual é a premissa clássica conhecida como 'hipótese projetiva' (Lawrence Frank, 1939) nos métodos projetivos ou expressivos?",
      options: [
        "Estímulos totalmente fechados e inequívocos revelam melhor conflitos inconscientes do que tarefas abertas.",
        "Diante de estímulos pouco estruturados ou ambíguos, o sujeito organiza a resposta segundo sua dinâmica subjetiva.",
        "As respostas verbais obtidas em tarefas ambíguas refletem exclusivamente o nível de escolaridade formal.",
        "Técnicas projetivas dispensam padronização de aplicação e estudos empíricos por serem puramente intuitivas."
      ],
      correctIndex: 1,
      explanation: "Lawrence Frank (1939) propôs que tarefas relativamente pouco estruturadas mobilizam modos singulares de percepção, organização cognitiva e dinâmicas afetivas. Hoje, a psicologia enfatiza evidências empíricas e sistemas codificados padronizados."
    },
    {
      id: "ava-teoria-tecnicas-05",
      difficulty: "facil",
      question: "Qual é a diferença essencial entre instrumentos de autorrelato e instrumentos de heterorrelato na avaliação psicológica?",
      options: [
        "Autorrelato aplica-se apenas a crianças pequenas; heterorrelato destina-se somente a adultos escolarizados.",
        "No autorrelato o próprio avaliado informa sobre si; no heterorrelato terceiros (pais, professores) relatam sobre ele.",
        "Autorrelato possui sempre validade superior; heterorrelato é considerado fonte não científica pelo SATEPSI.",
        "Autorrelato utiliza apenas entrevistas abertas; heterorrelato restringe-se a testes de desempenho máximo."
      ],
      correctIndex: 1,
      explanation: "Escalas de autorrelato captam a experiência interna percebida pelo próprio sujeito; escalas de heterorrelato colhem observações de informantes significativos (cuidadores, docentes, cônjuges), sendo essenciais em infância, neuropsicologia e contextos ecológicos."
    },
    {
      id: "ava-teoria-tecnicas-06",
      difficulty: "facil",
      question: "Na prática avaliativa, o que diferencia a observação naturalística da observação sistemática/estruturada?",
      options: [
        "A naturalística ocorre no ambiente cotidiano sem manipulação; a sistemática usa categorias e registros definidos.",
        "A naturalística exige laboratório com espelho unidirecional; a sistemática ocorre apenas sem roteiro prévio.",
        "A naturalística dispensa registro ético ou consentimento; a sistemática substitui todas as entrevistas clínicas.",
        "A naturalística aplica-se apenas a animais não humanos; a sistemática restringe-se a testes computadorizados."
      ],
      correctIndex: 0,
      explanation: "Na observação naturalística o comportamento é observado no contexto habitual (escola, casa, recreio) com mínima interferência; na sistemática/estruturada há protocolos claros, definição operacional de categorias comportamentais e regras de registro."
    },
    {
      id: "ava-teoria-tecnicas-07",
      difficulty: "medio",
      question: "Por que pesquisadores contemporâneos (como Gregory Meyer e autores do R-PAS) preferem o termo 'testes de desempenho de personalidade' (performance-based) ao rótulo clássico 'projetivos'?",
      options: [
        "Porque demonstraram que tais instrumentos avaliam apenas velocidade motora e não aspectos da personalidade.",
        "Porque enfatiza que eles observam amostras reais de comportamento e resolução de tarefas, além da projeção psicanalítica.",
        "Porque a legislação brasileira proibiu o uso histórico da expressão 'técnica projetiva' em livros universitários.",
        "Porque os sistemas contemporâneos eliminaram totalmente os estímulos ambíguos substituindo-os por escalas Likert."
      ],
      correctIndex: 1,
      explanation: "Meyer e Kurtz (2006) propuseram substituir a dicotomia 'objetivo vs. projetivo' por 'autorrelato vs. desempenho' (performance-based): em tarefas como manchas ou narrativas, observa-se como o sujeito percebe, organiza e resolve problemas ao vivo, não apenas 'projeção'."
    },
    {
      id: "ava-teoria-tecnicas-08",
      difficulty: "medio",
      question: "Qual avanço metodológico trouxeram sistemas empiricamente fundamentados (como o Sistema Compreensivo de Exner e o R-PAS) ao campo dos métodos de manchas de tinta?",
      options: [
        "Tornaram a interpretação puramente simbólica e livre, dispensando dados normativos ou treinamento formal.",
        "Padronizaram administração, codificação, fidedignidade entre avaliadores e estudos de validade com bases normativas.",
        "Substituíram o papel do psicólogo por interpretação automática baseada em apenas uma única resposta isolada.",
        "Transformaram a tarefa em um questionário fechado de verdadeiro ou falso para reduzir o tempo de aplicação."
      ],
      correctIndex: 1,
      explanation: "John Exner (Sistema Compreensivo) e depois Meyer et al. (R-PAS) integraram rigor psicométrico aos métodos de manchas de tinta: procedimentos padronizados de aplicação e codificação, índices de acordo entre juízes (kappa/ICC), normas internacionais e meta-análises de validade."
    },
    {
      id: "ava-teoria-tecnicas-09",
      difficulty: "medio",
      question: "O que sustenta a abordagem de Avaliação Multimétodo e Multi-informante (Meyer et al., 2001; Hunsley & Mash) na Psicologia contemporânea?",
      options: [
        "Aplicar o maior número possível de testes redundantes do mesmo formato até confirmar a hipótese inicial.",
        "Integrar fontes distintas (entrevista, observação, autorrelato, desempenho e informantes) para visão mais válida.",
        "Descartar entrevistas clínicas quando houver divergência com qualquer escore numérico obtido em questionário.",
        "Utilizar exclusivamente testes de autorrelato porque apresentam correlação perfeita com observação naturalística."
      ],
      correctIndex: 1,
      explanation: "Cada método captura facetas distintas do funcionamento e carrega erros específicos (viés de método). A avaliação multimétodo e multi-informante cruza dados convergentes e analisa divergências clinicamente informativas, elevando validade e segurança."
    },
    {
      id: "ava-teoria-tecnicas-10",
      difficulty: "medio",
      question: "Numa avaliação infantil, a mãe relata intensa agitação em casa, mas a professora relata foco adequado na escola. À luz da avaliação multi-informante (Achenbach), como interpretar isso?",
      options: [
        "Concluir automaticamente que uma das duas informantes mentiu e descartar o relato discrepante do processo.",
        "Considerar que comportamentos variam conforme demandas e contingências contextuais, investigando ambos os ambientes.",
        "Fechar diagnóstico definitivo de TDAH apenas com base no relato materno por conhecer a criança há mais tempo.",
        "Suspender a avaliação infantil, pois divergências entre casa e escola invalidam tecnicamente todo o processo."
      ],
      correctIndex: 1,
      explanation: "Thomas Achenbach e Andres De Los Reyes demonstraram que correlações baixas/moderadas entre pais e professores são a regra, não 'erro': refletem especificidade situacional (estrutura da tarefa, regras, vínculos), fornecendo dados preciosos para a formulação."
    },
    {
      id: "ava-teoria-tecnicas-11",
      difficulty: "medio",
      question: "Qual é uma limitação estrutural bem documentada dos inventários objetivos de autorrelato quando empregados isoladamente em contextos avaliativos?",
      options: [
        "Impossibilidade matemática de calcular coeficientes de consistência interna ou realizar análises fatoriais.",
        "Dependência do nível de insight, compreensão verbal e suscetibilidade a manejo intencional da impressão.",
        "Falta de padronização na pontuação das respostas, exigindo interpretação subjetiva de cada avaliador.",
        "Incapacidade de avaliar construtos relacionados a sintomas ansiosos, depressivos ou traços de personalidade."
      ],
      correctIndex: 1,
      explanation: "Inventários de autorrelato têm excelente eficiência e confiabilidade, mas dependem do que o respondente consegue perceber (insight) e está disposto a revelar — sendo vulneráveis a desejabilidade social, simulação ou dissimulação em contextos de alto impacto."
    },
    {
      id: "ava-teoria-tecnicas-12",
      difficulty: "medio",
      question: "Na observação sistemática do comportamento, o que significa o fenômeno da 'reatividade' do observado?",
      options: [
        "A reação alérgica ou desconforto físico momentâneo provocado pela iluminação da sala de observação clínica.",
        "A alteração espontânea da conduta da pessoa simplesmente por saber ou perceber que está sendo observada.",
        "A concordância estatística elevada entre dois observadores treinados registrando a mesma cena gravada.",
        "O aumento da frequência de comportamentos indesejáveis quando o observador oferece reforçamento positivo."
      ],
      correctIndex: 1,
      explanation: "A reatividade (relacionada ao Efeito Hawthorne) ocorre quando a presença visível do observador modifica o comportamento habitual do sujeito (ex.: criança ou docente agindo de modo atípico). Períodos de habituação e múltiplas sessões ajudam a reduzi-la."
    },
    {
      id: "ava-teoria-tecnicas-13",
      difficulty: "dificil",
      question: "Numa avaliação multimétodo, um paciente apresenta escores baixos de sofrimento no autorrelato, mas elevados índices de sobrecarga afetiva num método de desempenho. Como compreender essa divergência (Bornstein; Meyer)?",
      options: [
        "Como prova irrefutável de que o teste de desempenho falhou, devendo prevalecer sempre o questionário objetivo.",
        "Como dissociação clinicamente informativa entre o que o sujeito reconhece/controla e processos menos conscientes ou sob ambiguidade.",
        "Como erro de soma aritmética na correção do inventário, exigindo reaplicação imediata na mesma tarde.",
        "Como indicação definitiva de simulação deliberada de psicose para obtenção de benefício previdenciário."
      ],
      correctIndex: 1,
      explanation: "Robert Bornstein (modelo de dissociação de processos) e Gregory Meyer mostram que autorrelatos acessam processos autorreferenciais conscientes e estruturados, enquanto métodos de desempenho captam respostas em situações menos estruturadas; a divergência orienta hipóteses ricas."
    },
    {
      id: "ava-teoria-tecnicas-14",
      difficulty: "dificil",
      question: "Na avaliação da qualidade psicométrica de técnicas projetivas/expressivas no SATEPSI, qual tipo de fidedignidade ganha importância crítica além da estabilidade?",
      options: [
        "Apenas o coeficiente alfa de Cronbach calculado sobre a soma bruta de palavras faladas durante a sessão.",
        "A precisão entre avaliadores (inter-rater reliability), garantindo concordância na codificação das respostas.",
        "A correlação entre o tempo de aplicação do teste e o nível de escolaridade formal do psicólogo aplicador.",
        "A consistência exclusiva entre desenhos produzidos com lápis grafite e desenhos feitos com caneta colorida."
      ],
      correctIndex: 1,
      explanation: "Como métodos expressivos/de desempenho envolvem codificação pelo avaliador de respostas livres, demonstrar alta fidedignidade entre juízes (kappa de Cohen, coeficiente de correlação intraclasse — ICC) é requisito essencial para garantir objetividade da pontuação."
    },
    {
      id: "ava-teoria-tecnicas-15",
      difficulty: "dificil",
      question: "Por que a psicometria contemporânea critica fortemente a interpretação 'atomística' baseada em 'sinais isolados' (ex.: atribuir trauma a um único detalhe de desenho)?",
      options: [
        "Porque sinais isolados apresentam altíssima taxa de falsos positivos e baixa validade fora de padrões convergentes.",
        "Porque desenhos expressivos jamais podem ser utilizados em nenhuma avaliação psicológica no território nacional.",
        "Porque somente entrevistas estruturadas psiquiátricas possuem respaldo para formular hipóteses sobre afetos.",
        "Porque a interpretação holística dispensa integralmente a consulta a manuais técnicos e estudos normativos."
      ],
      correctIndex: 0,
      explanation: "Estudos de validade (Lilienfeld, Wood & Garb; Villemor-Amaral) demonstram que interpretar um único traço gráfico ou sinal isolado como indicador unívoco de patologia ou abuso carece de base empírica e gera erros graves; inferências exigem conjuntos de indicadores e convergência multimétodo."
    },
    {
      id: "ava-teoria-tecnicas-16",
      difficulty: "dificil",
      question: "Na observação sistemática escolar, qual a diferença técnica entre registro por 'amostragem de eventos' e registro por 'amostragem de intervalos de tempo'?",
      options: [
        "Amostragem de eventos conta cada ocorrência de um comportamento discreto; a de intervalos marca ocorrência em blocos de tempo.",
        "Amostragem de eventos aplica-se somente a comportamentos contínuos longos; a de intervalos apenas a eventos raros.",
        "Amostragem de eventos dispensa definição operacional prévia; a de intervalos registra apenas relatos verbais dos pais.",
        "Os dois procedimentos são sinônimos utilizados indiferentemente para calcular a duração exata em milissegundos."
      ],
      correctIndex: 0,
      explanation: "A amostragem de eventos (registro de frequência) é ideal para condutas discretas com início e fim claros (ex.: levantar da carteira); a amostragem por intervalos (parcial, total ou momentânea) divide o período em blocos fixos, sendo útil para comportamentos frequentes ou contínuos."
    },
    {
      id: "ava-teoria-tecnicas-17",
      difficulty: "dificil",
      question: "No planejamento de uma bateria avaliativa (Hunsley & Meyer, 2003), o que define a 'validade incremental' de incluir um segundo instrumento?",
      options: [
        "O aumento automático do tempo total de atendimento e do número de páginas do laudo psicológico final.",
        "A capacidade do novo instrumento de agregar poder explicativo ou preditivo além do que já foi obtido pelo anterior.",
        "A obtenção de correlação de 0,99 entre os dois testes, comprovando que ambos medem exatamente a mesma coisa.",
        "A preferência subjetiva do psicólogo por combinar sempre uma escala estrangeira com uma escala nacional."
      ],
      correctIndex: 1,
      explanation: "Validade incremental (Sechrest; Hunsley & Meyer) verifica se adicionar uma técnica melhora efetivamente a acurácia diagnóstica ou preditiva acima das fontes já coletadas. Testes redundantes elevam custo e fadiga sem ganho informativo."
    },
    {
      id: "ava-teoria-tecnicas-18",
      difficulty: "dificil",
      question: "Ao utilizar uma escala Likert de 5 pontos com ponto neutro central, qual estilo de resposta pode comprometer a variância e a validade se o avaliado evita se posicionar?",
      options: [
        "Viés de tendência central (evitação de extremos), concentrando respostas no ponto médio por cautela ou ambivalência.",
        "Efeito de teto psicométrico causado pela excessiva facilidade aritmética dos enunciados cognitivos da prova.",
        "Erro sistemático de contraste perceptivo derivado da ordem alfabética dos sobrenomes dos participantes.",
        "Viés de resposta extrema, no qual o sujeito escolhe sistematicamente apenas os valores 1 e 5 da escala."
      ],
      correctIndex: 0,
      explanation: "Estilos de resposta em escalas Likert incluem tendência central (agrupamento no ponto médio neutro), resposta extrema (uso excessivo das pontas) e aquiescência (concordância sistemática). Escalas equilibradas e análise de padrões ajudam a detectar esses vieses."
    }
  ];

  // =========================================================================
  // 4. AVALIACAO EM CONTEXTOS: FORENSE, TRANSITO, ARMAS & RH (18: 6F/6M/6D)
  // =========================================================================
  q["ava-problema-contextos"] = [
    {
      id: "ava-problema-contextos-01",
      difficulty: "facil",
      question: "Na Psicologia Jurídica brasileira (CPC e Res. CFP nº 08/2010), qual é a diferença central entre o Perito Judicial e o Assistente Técnico?",
      options: [
        "O perito é nomeado pelo juiz com compromisso de imparcialidade; o assistente técnico é contratado por uma das partes.",
        "O perito atua apenas em processos criminais; o assistente técnico atua exclusivamente em varas cíveis de família.",
        "O perito não precisa de registro ativo no CRP; o assistente técnico exige formação simultânea em Direito.",
        "Ambos podem atuar como psicoterapeutas clínicos das partes durante o mesmo processo judicial em andamento."
      ],
      correctIndex: 0,
      explanation: "O perito é auxiliar do juízo nomeado pelo magistrado para produzir laudo imparcial; o assistente técnico é profissional de confiança contratado por uma das partes para formular quesitos, acompanhar tecnicamente e emitir parecer crítico — mantendo rigor ético."
    },
    {
      id: "ava-problema-contextos-02",
      difficulty: "facil",
      question: "O que são os 'quesitos' no contexto de uma avaliação psicológica pericial no Poder Judiciário?",
      options: [
        "Os itens fechados que compõem os testes psicométricos padronizados aprovados no sistema SATEPSI.",
        "Perguntas técnicas elaboradas pelo juiz, Ministério Público ou partes a serem respondidas no laudo pericial.",
        "As penalidades disciplinares aplicadas pelo CRP quando um documento forense atrasa a entrega judicial.",
        "Os depoimentos informais prestados por vizinhos e testemunhas sem vínculo com o exame psicológico."
      ],
      correctIndex: 1,
      explanation: "Quesitos são indagações formais formuladas pelo juízo e pelas partes para delimitar o objeto da perícia. O psicólogo perito deve respondê-los com objetividade técnica, recusando fundamentadamente quesitos que extrapolem o saber psicológico ou violem a ética."
    },
    {
      id: "ava-problema-contextos-03",
      difficulty: "facil",
      question: "Qual é a finalidade central da avaliação psicológica no contexto do trânsito (CONTRAN e normativas do CFP)?",
      options: [
        "Realizar psicoterapia breve para reduzir o estresse cotidiano de condutores em grandes centros urbanos.",
        "Avaliar processos cognitivos, psicomotores e de personalidade pertinentes à condução segura de veículos.",
        "Emitir diagnóstico psiquiátrico abrangente sobre todos os aspectos da vida conjugal e familiar do motorista.",
        "Substituir integralmente o exame prático de direção veicular para candidatos com boa pontuação teórica."
      ],
      correctIndex: 1,
      explanation: "A avaliação psicológica no trânsito (CTB; Resoluções CONTRAN e CFP) verifica condições psicológicas — atenção, memória, raciocínio, coordenação visuomotora e aspectos de personalidade/impulsividade — compatíveis com a segurança viária."
    },
    {
      id: "ava-problema-contextos-04",
      difficulty: "facil",
      question: "No Brasil, para realizar avaliação psicológica para registro, posse ou porte de arma de fogo (Estatuto do Desarmamento e normas da Polícia Federal / CFP), o psicólogo deve:",
      options: [
        "Possuir apenas graduação em Psicologia e atuar livremente sem credenciamento junto à Polícia Federal.",
        "Estar regularmente inscrito no CRP e devidamente credenciado pela Polícia Federal seguindo normativas vigentes.",
        "Aplicar exclusivamente uma entrevista aberta de dez minutos dispensando instrumentos aprovados no SATEPSI.",
        "Atuar simultaneamente como instrutor de tiro e psicoterapeuta particular do mesmo interessado no porte."
      ],
      correctIndex: 1,
      explanation: "Conforme a Lei nº 10.826/2003, instruções normativas da Polícia Federal e a Resolução CFP nº 01/2022, a avaliação para manuseio de arma de fogo exige credenciamento na PF, bateria específica aprovada no SATEPSI e rigorosa isenção (sem vínculo clínico prévio)."
    },
    {
      id: "ava-problema-contextos-05",
      difficulty: "facil",
      question: "Qual distinção fundamental diferencia uma avaliação psicológica voluntária de uma avaliação psicológica compulsória?",
      options: [
        "Na voluntária há consentimento livre do avaliado; na compulsória há determinação legal/institucional com menor autonomia.",
        "Na voluntária não se usam testes psicológicos; na compulsória proíbe-se a realização de entrevistas clínicas.",
        "Na compulsória o psicólogo fica dispensado de respeitar o Código de Ética e o dever de entrevista devolutiva.",
        "Na voluntária o resultado é sempre público; na compulsória o sigilo impede entregar o laudo à autoridade solicitante."
      ],
      correctIndex: 0,
      explanation: "Em avaliações compulsórias (perícia judicial, porte de arma, concurso, trânsito), a demanda parte de terceiros/lei, o que eleva o risco de dissimulação/simulação e exige esclarecimento transparente sobre limites do sigilo, objetivo e direitos do avaliado."
    },
    {
      id: "ava-problema-contextos-06",
      difficulty: "facil",
      question: "No contexto organizacional (seleção de pessoas), para que uma avaliação psicológica seja técnica e eticamente válida, ela deve:",
      options: [
        "Aplicar a mesma bateria padronizada de clínica psiquiátrica para qualquer cargo, do estágio à diretoria.",
        "Basear-se na análise do cargo e nas competências requeridas, usando métodos válidos e sem discriminação.",
        "Investigar a vida afetiva íntima, religião e histórico médico familiar dos candidatos para prever fidelidade.",
        "Manter os critérios de avaliação totalmente sigilosos impedindo qualquer devolutiva aos candidatos reprovados."
      ],
      correctIndex: 1,
      explanation: "Em seleção de pessoas (Res. CFP nº 31/2022 e nº 02/2016/diretrizes organizacionais), a bateria deve derivar do mapeamento real das exigências do cargo (validade relacionada ao trabalho), respeitando dignidade, não discriminação e direito à devolutiva."
    },
    {
      id: "ava-problema-contextos-07",
      difficulty: "medio",
      question: "Em perícias de guarda de filhos nas varas de família, por que a entrevista com crianças demanda cuidado redobrado frente à sugestionabilidade?",
      options: [
        "Porque relatos infantis são sempre fantasiosos e nunca devem ser considerados em nenhum processo judicial.",
        "Porque perguntas indutivas e pressão parental podem distorcer relatos, exigindo perguntas abertas e postura neutra.",
        "Porque a legislação brasileira determina entrevistar a criança sempre na presença simultânea dos advogados.",
        "Porque crianças menores de doze anos possuem proibição legal de expressar percepções em avaliações periciais."
      ],
      correctIndex: 1,
      explanation: "Estudos sobre memória e sugestionabilidade infantil (Ceci & Bruck; Stein) demonstram que perguntas fechadas/sugestivas, repetições coercitivas e conflitos de lealdade contaminam relatos; recomenda-se escuta protegida, perguntas abertas e contextualização sistêmica."
    },
    {
      id: "ava-problema-contextos-08",
      difficulty: "medio",
      question: "Um interessado considerado 'inapto' na avaliação psicológica para porte de arma procura o psicólogo credenciado pedindo esclarecimentos. Qual dever técnico-ético vigora?",
      options: [
        "Recusar qualquer conversa para evitar atrito e orientar que busque imediatamente outro psicólogo no dia seguinte.",
        "Realizar entrevista devolutiva ética, explicar os resultados de modo compreensível e informar prazos para reavaliação.",
        "Entregar as folhas originais corrigidas com o gabarito para que ele estude melhor antes da nova tentativa.",
        "Alterar o parecer para 'apto' caso o interessado apresente uma declaração de boa conduta assinada por vizinhos."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 01/2022 e a nº 06/2019 asseguram o direito à entrevista devolutiva também na avaliação para arma de fogo, esclarecendo fundamentos sem expor segredos dos testes e respeitando o interstício regulamentar para eventual reteste."
    },
    {
      id: "ava-problema-contextos-09",
      difficulty: "medio",
      question: "Conforme a Resolução CFP nº 08/2010 (atuação como perito e assistente técnico no Judiciário), qual vedação ética é explícita?",
      options: [
        "É vedado ao assistente técnico formular quesitos ou apresentar parecer técnico crítico sobre o laudo pericial.",
        "É vedado ao psicólogo ser perito ou assistente técnico de pessoa com quem mantenha ou manteve vínculo terapêutico.",
        "É vedado ao perito judicial entrevistar os envolvidos ou realizar visitas domiciliares durante a perícia.",
        "É vedado ao assistente técnico possuir formação em avaliação psicológica distinta da abordagem teórica do perito."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 08/2010 (Art. 10º) proíbe que o psicólogo atue como perito ou assistente técnico de cliente atendido em psicoterapia (ou pessoas com vínculo pessoal/familiar), prevenindo conflito de papéis e quebra da confiança clínica."
    },
    {
      id: "ava-problema-contextos-10",
      difficulty: "medio",
      question: "Na avaliação psicológica para o trânsito (CONTRAN/CFP), o que distingue o resultado 'inapto temporário' do resultado 'inapto'?",
      options: [
        "Inapto temporário indica alteração potencialmente reversível com prazo para reavaliação; inapto indica comprometimento impeditivo.",
        "Inapto temporário aplica-se apenas a motoristas iniciantes; inapto aplica-se exclusivamente a renovações de CNH.",
        "Inapto temporário autoriza dirigir somente durante o dia; inapto autoriza dirigir apenas acompanhado por instrutor.",
        "Os dois termos são equivalentes e proíbem definitivamente o cidadão de realizar qualquer nova avaliação no DETRAN."
      ],
      correctIndex: 0,
      explanation: "Nas normas do CONTRAN e do CFP para avaliação no trânsito, 'inapto temporário' aponta impedimento atual passível de modificação/tratamento com possibilidade de reavaliação após prazo regulamentar, diferenciando-se de inaptidão mais duradoura ou absoluta."
    },
    {
      id: "ava-problema-contextos-11",
      difficulty: "medio",
      question: "Um candidato considerado não recomendado na avaliação psicológica de um concurso público solicita recurso administrativo (Res. CFP nº 02/2016). Qual direito técnico lhe é assegurado?",
      options: [
        "Direito automático de anular o teste e assumir o cargo sem nova análise técnica dos critérios editalícios.",
        "Direito à entrevista devolutiva, acesso aos fundamentos do resultado e possibilidade de assistência técnica no recurso.",
        "Direito de retirar definitivamente os cadernos originais de testes da banca para copiar e divulgar publicamente.",
        "Nenhum direito de revisão, pois decisões de bancas psicológicas em concursos públicos são irrecorríveis."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 02/2016 regulamenta a avaliação em concursos públicos: assegura transparência dos critérios no edital, devolutiva detalhada (sem entregar protocolos originais) e direito a recurso administrativo, podendo contar com psicólogo assistente técnico."
    },
    {
      id: "ava-problema-contextos-12",
      difficulty: "medio",
      question: "Qual risco ético e técnico surge quando um psicólogo organizacional usa testes projetivos clínicos profundos para selecionar cargos operacionais simples sem justificativa?",
      options: [
        "Nenhum risco: quanto mais profundo o teste clínico, maior a precisão automática para qualquer vaga operacional.",
        "Invasão desproporcional da privacidade, falta de validade relacionada ao cargo e exposição a discriminação.",
        "Redução indesejada da fidedignidade apenas porque candidatos operacionais respondem rápido demais aos testes.",
        "Descumprimento da CLT apenas quando o teste escolhido possui parecer favorável recente no sistema SATEPSI."
      ],
      correctIndex: 1,
      explanation: "O princípio da proporcionalidade e a validade relacionada ao trabalho (Res. CFP nº 31/2022; CEPP) exigem coletar apenas informações estritamente pertinentes ao perfil do cargo, evitando devassa íntima e inferências clínicas descontextualizadas."
    },
    {
      id: "ava-problema-contextos-13",
      difficulty: "dificil",
      question: "Numa perícia de família, um advogado formula quesito perguntando: 'Com base nos testes, o genitor cometeu o crime de alienação parental e deve perder a guarda?'. Como o perito deve responder?",
      options: [
        "Responder 'sim' ou 'não' categoricamente, decidindo a guarda para auxiliar a celeridade da sentença judicial.",
        "Explicitar os limites técnicos: descrever dinâmicas relacionais avaliadas sem tipificar crimes nem proferir decisão judicial.",
        "Recusar entregar o laudo inteiro ao juiz alegando que o advogado formulou uma pergunta juridicamente inválida.",
        "Basear a resposta exclusivamente no escore de um único teste projetivo para comprovar a ocorrência de crime."
      ],
      correctIndex: 1,
      explanation: "Conforme a Res. CFP nº 06/2019 e nº 08/2010, o perito responde no âmbito estrito da Psicologia: analisa vínculos, práticas parentais e efeitos no desenvolvimento da criança, deixando a tipificação jurídica e a decisão da guarda exclusivamente ao juiz."
    },
    {
      id: "ava-problema-contextos-14",
      difficulty: "dificil",
      question: "Na avaliação para porte de arma, um candidato exibe discurso muito polido na entrevista, mas indicadores psicométricos válidos apontam alta impulsividade e descontrole agressivo. Como proceder?",
      options: [
        "Priorizar a boa impressão da entrevista inicial e aprovar o candidato para evitar contestação administrativa.",
        "Integrar criticamente todas as fontes fundamentais (entrevista, observação e testes), considerando a alta chance de dissimulação.",
        "Ignorar completamente a entrevista e emitir inaptidão automática com base num único item isolado do inventário.",
        "Recomendar psicoterapia particular com o próprio avaliador antes de concluir o laudo exigido pela Polícia Federal."
      ],
      correctIndex: 1,
      explanation: "Contextos compulsórios de alto interesse favorecem dissimulação (gerenciamento de impressão). A avaliação multimétodo integra entrevista, histórico e indicadores objetivos/de desempenho, permitindo sustentar decisão criteriosa e técnica."
    },
    {
      id: "ava-problema-contextos-15",
      difficulty: "dificil",
      question: "Um assistente técnico contratado por um genitor exige ficar dentro da sala durante a entrevista pericial do perito com o outro genitor e a criança. À luz da Res. CFP nº 08/2010, como agir?",
      options: [
        "Permitir obrigatoriamente a entrada em qualquer situação, pois o assistente tem poder hierárquico sobre o perito.",
        "Garantir o direito de acompanhamento técnico do assistente sem comprometer o sigilo, a privacidade e a qualidade do exame.",
        "Proibir qualquer comunicação entre perito e assistente técnico, negando até mesmo o acesso ao laudo finalizado.",
        "Transferir a condução da entrevista infantil para o assistente técnico para demonstrar imparcialidade pericial."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 08/2010 (Art. 2º) afirma que o psicólogo perito pode definir condições técnicas para preservar a fidedignidade e a privacidade do atendimento (evitando interferências na entrevista/testagem), mantendo interlocução respeitosa e ética com o assistente técnico."
    },
    {
      id: "ava-problema-contextos-16",
      difficulty: "dificil",
      question: "Em concursos públicos (como carreiras policiais), por que a Súmula Vinculante 44 do STF e a Res. CFP nº 02/2016 exigem previsão legal, critérios objetivos no edital e recorribilidade?",
      options: [
        "Para impedir que psicólogos participem de bancas examinadoras de concursos estaduais e federais.",
        "Para assegurar segurança jurídica, impessoalidade, transparência científica e direito à ampla defesa do candidato.",
        "Para obrigar a divulgação prévia dos nomes exatos de todos os testes psicológicos no edital de abertura.",
        "Para restringir o exame psicotécnico exclusivamente a entrevistas livres conduzidas por delegados da corporação."
      ],
      correctIndex: 1,
      explanation: "A Súmula Vinculante 44 do STF exige previsão em lei para exame psicotécnico em concurso; somada à jurisprudência e à Res. CFP nº 02/2016, exige critérios objetivos do perfil profissiográfico no edital (sem expor os testes) e garantia de recurso administrativo."
    },
    {
      id: "ava-problema-contextos-17",
      difficulty: "dificil",
      question: "Numa avaliação forense criminal de risco de violência, por que é metodologicamente incorreto afirmar certeza absoluta de 'periculosidade futura' apenas por julgamento clínico não estruturado?",
      options: [
        "Porque o julgamento clínico puro tem baixa precisão preditiva e rótulos essencialistas de periculosidade violam direitos.",
        "Porque o Código Penal brasileiro proíbe psicólogos de integrarem equipes interdisciplinares no sistema prisional.",
        "Porque testes projetivos isolados já conseguem prever com 100% de exatidão a reincidência criminal futura.",
        "Porque fatores dinâmicos e redes de apoio social não exercem nenhuma influência sobre o comportamento humano."
      ],
      correctIndex: 0,
      explanation: "A literatura em psicologia forense (Monahan; Douglas et al.) e as diretrizes do CFP (Res. nº 12/2011; notas sobre exame criminológico) criticam a predição determinista de 'periculosidade': enfatizam análise contextual, fatores dinâmicos de proteção e limites probabilísticos."
    },
    {
      id: "ava-problema-contextos-18",
      difficulty: "dificil",
      question: "Ao avaliar para renovação da CNH um motorista de 72 anos com leve lentificação motora esperada pela idade, mas excelente atenção e prudência, qual erro o psicólogo deve evitar?",
      options: [
        "Utilizar tabelas normativas adequadas à faixa etária e avaliar o conjunto funcional exigido para dirigir com segurança.",
        "Cair em etarismo, comparando o idoso a normas de jovens de 20 anos e ignorando estratégias compensatórias seguras.",
        "Realizar entrevista contextualizada investigando histórico de direção, visão, medicações e autonomia cotidiana.",
        "Emitir parecer fundamentado considerando as exigências regulamentares do CONTRAN e as evidências obtidas."
      ],
      correctIndex: 1,
      explanation: "O envelhecimento saudável traz discreta redução na velocidade de processamento compensada frequentemente por experiência e prudência. Usar normas etárias inadequadas ou estereótipos etaristas fere a Justiça na Avaliação (Res. CFP nº 31/2022)."
    }
  ];

  // =========================================================================
  // 5. AVALIACAO: VIESES COGNITIVOS, VALIDACAO & AVALIACAO TERAPEUTICA (18)
  // =========================================================================
  q["ava-problema-vieses"] = [
    {
      id: "ava-problema-vieses-01",
      difficulty: "facil",
      question: "Na avaliação psicológica, o que caracteriza o viés cognitivo denominado 'Efeito Halo' (Edward Thorndike)?",
      options: [
        "A tendência de uma característica marcante (positiva ou negativa) contaminar o julgamento de todos os demais atributos.",
        "A dificuldade estatística de comparar resultados de testes aplicados em idiomas estrangeiros distintos.",
        "O aumento transitório do desempenho cognitivo do avaliado quando o psicólogo adota postura acolhedora.",
        "A concordância sistemática do respondente com afirmações vagas por medo de desagradar o examinador."
      ],
      correctIndex: 0,
      explanation: "Descrito por Thorndike (1920), o Efeito Halo ocorre quando uma impressão global favorável (ou desfavorável — efeito horn) irradia sobre atributos independentes (ex.: julgar alguém articulado como automaticamente mais ético ou inteligente)."
    },
    {
      id: "ava-problema-vieses-02",
      difficulty: "facil",
      question: "Como opera o 'Viés de Confirmação' (Nickerson; Kahneman) durante entrevistas e análises de dados em avaliação psicológica?",
      options: [
        "Levando o avaliador a buscar ativamente evidências contrárias à sua hipótese inicial para testá-la com rigor.",
        "Levando o avaliador a valorizar dados que corroboram sua hipótese prévia e minimizar achados contraditórios.",
        "Garantindo maior consistência interna aos inventários psicométricos aplicados em contextos forenses.",
        "Fazendo o paciente recordar com precisão absoluta todos os eventos traumáticos de sua primeira infância."
      ],
      correctIndex: 1,
      explanation: "O viés de confirmação distorce a formulação clínica: uma vez formada uma impressão diagnóstica precoce, o avaliador tende a fazer perguntas confirmatórias, recordar dados congruentes e desconsiderar contraevidências."
    },
    {
      id: "ava-problema-vieses-03",
      difficulty: "facil",
      question: "O que descreve o 'Efeito Barnum' (ou Efeito Forer), alerta clássico contra laudos psicológicos genéricos e pseudociência?",
      options: [
        "A recusa sistemática de pacientes em aceitar resultados de testes objetivos que contrariem sua autoimagem.",
        "A tendência das pessoas aceitarem descrições vagas e universais como retratos altamente precisos de si mesmas.",
        "A distorção de respostas causada pela aplicação coletiva de questionários em salas com ruído externo.",
        "A melhora espontânea de sintomas depressivos observada logo após a realização da primeira entrevista clínica."
      ],
      correctIndex: 1,
      explanation: "No experimento de Bertram Forer (1949), estudantes avaliaram como altamente acurada uma descrição idêntica composta por frases vagas e elogiosas ('você busca aprovação, mas também valoriza autonomia'). Em laudos, frases Barnum são antiéticas e inúteis."
    },
    {
      id: "ava-problema-vieses-04",
      difficulty: "facil",
      question: "Em inventários objetivos de autorrelato, o viés da 'desejabilidade social' (Crowne & Marlowe) manifesta-se quando o respondente:",
      options: [
        "Alterna aleatoriamente entre as letras A e D por falta de atenção ou fadiga extrema durante o preenchimento.",
        "Responde buscando projetar uma imagem socialmente valorizada e ocultar características vistas como indesejáveis.",
        "Exagera intencionalmente sintomas psicóticos graves para obter afastamento laboral ou benefício judicial.",
        "Deixa em branco todas as afirmações que envolvem descrições de sentimentos familiares ou profissionais."
      ],
      correctIndex: 1,
      explanation: "A desejabilidade social (gerenciamento de impressão e autoengano, Paulhus) leva o sujeito a endossar virtudes socialmente aprovadas e negar falhas comuns, especialmente em seleções de emprego, guarda de filhos ou porte de arma."
    },
    {
      id: "ava-problema-vieses-05",
      difficulty: "facil",
      question: "Qual definição descreve corretamente o viés de resposta denominado 'aquiescência' em questionários psicológicos?",
      options: [
        "A tendência de concordar sistematicamente com afirmações ('sim' / 'concordo'), independentemente do conteúdo.",
        "A preferência exclusiva pelo ponto central neutro de escalas Likert em perguntas de caráter político.",
        "A escolha deliberada das alternativas mais negativas para provocar compaixão imediata no avaliador.",
        "A velocidade elevada de leitura que aumenta a precisão de testes de atenção concentrada computadorizados."
      ],
      correctIndex: 0,
      explanation: "Aquiescência (yea-saying) é a propensão a endossar/concordar com itens independentemente do seu conteúdo semântico. Para controlá-la, os testes balanceiam itens diretos e itens invertidos e aplicam correções psicométricas específicas."
    },
    {
      id: "ava-problema-vieses-06",
      difficulty: "facil",
      question: "O modelo de 'Avaliação Terapêutica' (Therapeutic Assessment), sistematizado por Stephen Finn, caracteriza-se fundamentalmente por:",
      options: [
        "Utilizar os instrumentos psicológicos de modo colaborativo com o cliente para promover autoconhecimento e mudança.",
        "Proibir o uso de qualquer teste padronizado e realizar apenas conversas livres sem estrutura avaliativa prévia.",
        "Aplicar baterias sigilosas sem informar ao cliente os resultados para evitar reações emocionais defensivas.",
        "Substituir integralmente a perícia judicial imparcial por sessões de terapia familiar obrigatória nos tribunais."
      ],
      correctIndex: 0,
      explanation: "Stephen Finn (1996; 2007) desenvolveu a Avaliação Terapêutica como abordagem semiestruturada, empática e colaborativa: o cliente participa formulando perguntas sobre si, explora os resultados junto ao psicólogo e vivencia a avaliação como intervenção terapêutica."
    },
    {
      id: "ava-problema-vieses-07",
      difficulty: "medio",
      question: "Qual diferença conceitual distingue 'simulação' (malingering) de 'dissimulação' (defensividade) na avaliação psicológica?",
      options: [
        "Na simulação há produção ou exagero intencional de sintomas por ganho externo; na dissimulação há ocultamento de sintomas.",
        "A simulação é sempre inconsciente e ligada a traumas; a dissimulação ocorre apenas em crianças em idade pré-escolar.",
        "Na dissimulação o avaliado inventa quadros psicóticos graves; na simulação ele oculta qualquer dificuldade emocional.",
        "Ambos os termos referem-se exclusivamente a erros técnicos cometidos pelo psicólogo ao tabular escores brutos."
      ],
      correctIndex: 0,
      explanation: "Na simulação (malingering / faking bad), o sujeito fabrica ou amplifica sintomas visando incentivo externo (benefício, isenção penal); na dissimulação (faking good / defensividade), oculta problemas para parecer mais saudável (seleção, porte de arma, guarda)."
    },
    {
      id: "ava-problema-vieses-08",
      difficulty: "medio",
      question: "Durante uma avaliação cognitiva extensa, um examinando que passou a noite em claro por dor intensa apresenta desempenho muito baixo. Esse fator ilustra:",
      options: [
        "Uma evidência definitiva de declínio neurocognitivo progressivo confirmada por medida objetiva padronizada.",
        "Uma variável situacional/erro de medida transitório que compromete a validade da inferência sobre a capacidade real.",
        "Um caso claro de simulação deliberada que deve ser denunciado imediatamente no relatório conclusivo.",
        "Uma confirmação da estabilidade absoluta dos testes de inteligência independentemente do estado fisiológico."
      ],
      correctIndex: 1,
      explanation: "Fadiga extrema, privação de sono, dor aguda, ansiedade exacerbada ou efeitos medicamentosos introduzem variância irrelevante ao construto (erro situacional). Cabe ao psicólogo reagendar a testagem ou ponderar rigorosamente essa limitação."
    },
    {
      id: "ava-problema-vieses-09",
      difficulty: "medio",
      question: "Na Avaliação Terapêutica de Stephen Finn, qual é a função estratégica das 'perguntas de avaliação' construídas com o cliente na primeira sessão?",
      options: [
        "Permitir que o cliente escolha quais itens dos testes padronizados deseja excluir da pontuação normativa.",
        "Engajar o cliente como colaborador, focar dilemas significativos da sua vida e diminuir defesas frente ao processo.",
        "Substituir integralmente os testes psicológicos por entrevistas abertas sem necessidade de normas populacionais.",
        "Garantir que o psicólogo confirme todas as crenças prévias do cliente evitando qualquer questionamento clínico."
      ],
      correctIndex: 1,
      explanation: "Convidar o cliente a formular suas próprias perguntas ('Por que travo em relacionamentos?', 'Por que não consigo concluir projetos?') transforma a avaliação de um exame passivo em investigação compartilhada com alto engajamento e aliança."
    },
    {
      id: "ava-problema-vieses-10",
      difficulty: "medio",
      question: "Qual estratégia prática ajuda de forma mais consistente o psicólogo avaliador a reduzir o Viés de Confirmação na análise de um caso?",
      options: [
        "Formular uma única hipótese logo nos primeiros cinco minutos e descartar dados que compliquem o raciocínio.",
        "Gerar hipóteses alternativas concorrentes, buscar ativamente contraevidências e usar integração estruturada de dados.",
        "Apoiar-se exclusivamente na intuição clínica acumulada sem registrar pontuações nem revisar protocolos escritos.",
        "Evitar supervisão clínica ou discussão interdisciplinar para impedir que outras perspectivas confundam o parecer."
      ],
      correctIndex: 1,
      explanation: "Estratégias de debiasing (Kahneman; Garb; Lilienfeld) incluem o raciocínio de hipóteses rivais ('considerar o oposto'), listas de verificação sistemáticas, integração multimétodo transparente e supervisão técnica crítica."
    },
    {
      id: "ava-problema-vieses-11",
      difficulty: "medio",
      question: "Um laudo afirma: 'O avaliado busca aprovação, mas também valoriza sua independência; às vezes é extrovertido, noutras reservado'. Qual falha técnica esse trecho ilustra?",
      options: [
        "Excelente síntese dialética capaz de captar com precisão a singularidade clínica do sujeito avaliado.",
        "Redação baseada em enunciados tipo Barnum (vagos e universais), sem especificidade técnica nem vínculo com os dados.",
        "Aplicação rigorosa da análise fenomenológica recomendada pela Resolução CFP nº 06/2019 para laudos breves.",
        "Uso adequado de linguagem acessível destinado a ocultar o diagnóstico real para proteger a autoestima do cliente."
      ],
      correctIndex: 1,
      explanation: "A Res. CFP nº 06/2019 exige fundamentação específica, linguagem clara e vinculada aos achados da avaliação. Frases Barnum aplicam-se a praticamente qualquer ser humano e violam o rigor técnico do documento psicológico."
    },
    {
      id: "ava-problema-vieses-12",
      difficulty: "medio",
      question: "Na Avaliação Terapêutica (Stephen Finn), o que caracteriza a 'Sessão de Intervenção de Avaliação' (Assessment Intervention Session)?",
      options: [
        "Uma sessão experimental em que se evocam dilemas do cliente via tarefas/testes para explorar novas respostas ao vivo.",
        "A etapa burocrática final em que o psicólogo entrega o laudo impresso lacrado sem dialogar sobre o conteúdo.",
        "Uma aplicação repetida e idêntica de toda a bateria psicométrica para testar fidedignidade teste-reteste.",
        "O encaminhamento imediato do cliente para internação psiquiátrica antes de iniciar a interpretação dos dados."
      ],
      correctIndex: 0,
      explanation: "Na Sessão de Intervenção de Avaliação, o psicólogo usa materiais dos testes como 'laboratório seguro' para trazer à tona em sessão padrões problemáticos (ex.: perfeccionismo, bloqueio emocional) e ajudar o cliente a vivenciar uma descoberta transformadora."
    },
    {
      id: "ava-problema-vieses-13",
      difficulty: "dificil",
      question: "Na investigação de possível simulação (malingering) em neuropsicologia forense, qual é a lógica dos Testes de Validade de Desempenho (PVTs) de escolha forçada?",
      options: [
        "Apresentam problemas extremamente difíceis que apenas pessoas com QI acima de 130 conseguem resolver corretamente.",
        "São tarefas simples que até pacientes com lesão cerebral real acertam bem; desempenho abaixo do acaso indica esforço inválido.",
        "Medem a frequência cardíaca durante a entrevista para detectar cientificamente mentiras verbais com 100% de acerto.",
        "Substituem todos os testes de memória e atenção, dispensando a análise do histórico médico e comportamental."
      ],
      correctIndex: 1,
      explanation: "Performance Validity Tests (PVTs — ex.: paradigmas de reconhecimento de escolha forçada) baseiam-se na probabilidade binomial: em itens de 2 opções, acertar significativamente abaixo de 50% (pior que o acaso) revela escolha ativa de respostas erradas (esforço não credível)."
    },
    {
      id: "ava-problema-vieses-14",
      difficulty: "dificil",
      question: "Na Sessão de Resumo e Discussão da Avaliação Terapêutica (Stephen Finn), como as informações são graduadas em Níveis 1, 2 e 3 para favorecer assimilação?",
      options: [
        "Começando pelas interpretações mais confrontadoras (Nível 3) para romper rapidamente as defesas do cliente.",
        "Do Nível 1 (congruente com a autovisão), passando pelo Nível 2 (amplia sem ameaçar), evitando impor Nível 3.",
        "Apresentando exclusivamente dados estatísticos brutos (Nível 1) e omitindo qualquer hipótese sobre conflitos.",
        "Organizando os resultados pela ordem alfabética dos nomes dos testes aplicados durante o processo avaliativo."
      ],
      correctIndex: 1,
      explanation: "Baseado na teoria da autoverificação (Swann), Finn organiza o feedback em 3 níveis: Nível 1 (confirma o que o cliente já sabe — gera segurança), Nível 2 (amplia/reformula suavemente — foco da mudança) e Nível 3 (muito discrepante da autoimagem — tende a gerar rejeição/desorganização)."
    },
    {
      id: "ava-problema-vieses-15",
      difficulty: "dificil",
      question: "Por que a literatura em avaliação alerta que escalas de validade em inventários de autorrelato (ex.: escalas de exagero ou inconsistência) NÃO provam isoladamente má-fé ou mentira?",
      options: [
        "Porque escalas de validade não possuem nenhuma utilidade clínica e foram abolidas de todos os inventários atuais.",
        "Porque elevações podem refletir sofrimento extremo, confusão cognitiva, baixa leitura ou descuido, exigindo checagem ampla.",
        "Porque qualquer escore elevado em escala de validade indica automaticamente diagnóstico de transtorno psicótico agudo.",
        "Porque inventários modernos só permitem interpretar escalas de validade quando o avaliado confessa ter mentido."
      ],
      correctIndex: 1,
      explanation: "Escalas de validade sinalizam padrões atípicos de resposta (inconsistência, infreqüência, defensividade), mas não leem intenções: dificuldade de leitura, crise aguda severa, fadiga ou desatenção podem elevá-las, exigindo integração com entrevista e outras fontes."
    },
    {
      id: "ava-problema-vieses-16",
      difficulty: "dificil",
      question: "No raciocínio diagnóstico em avaliação psicológica (Tversky & Kahneman; Meehl), o que caracteriza a 'negligência da taxa base' (base-rate neglect)?",
      options: [
        "Desconsiderar a prevalência prévia de uma condição na população avaliada ao interpretar um resultado positivo de teste.",
        "Aplicar testes psicológicos em pessoas de baixa renda sem oferecer gratuidade nas clínicas-escola universitárias.",
        "Calcular o desvio padrão populacional utilizando amostras com menos de trinta participantes avaliados.",
        "Ignorar o escore bruto obtido na primeira aplicação quando há necessidade de repetir o teste após um ano."
      ],
      correctIndex: 0,
      explanation: "Pelo Teorema de Bayes, mesmo um teste com alta sensibilidade e especificidade gera muitos falsos positivos quando a condição avaliada tem taxa base (prevalência) muito rara na população. Ignorar a taxa base produz erros graves de superdiagnóstico."
    },
    {
      id: "ava-problema-vieses-17",
      difficulty: "dificil",
      question: "No debate clássico inaugurado por Paul Meehl (1954) e confirmado por meta-análises (Grove et al., 2000), o que mostrou a comparação entre predição clínica intuitiva e predição atuarial/mecânica?",
      options: [
        "O julgamento clínico intuitivo superou amplamente modelos estatísticos em praticamente todas as tarefas preditivas.",
        "Modelos atuariais/estruturados igualaram ou superaram a predição intuitiva na maioria dos desfechos bem definidos.",
        "Os dois métodos apresentaram resultados totalmente aleatórios, levando ao abandono da avaliação psicológica científica.",
        "Paul Meehl concluiu que psicólogos clínicos não devem mais realizar entrevistas nem formular hipóteses sobre pacientes."
      ],
      correctIndex: 1,
      explanation: "Meehl (1954) e Grove et al. (2000) mostraram que combinar dados por regras explícitas/atuariais iguala ou supera o julgamento impressionista em tarefas preditivas definidas. O clínico é insubstituível na coleta, hipótese, vínculo e contextos raros ('broken-leg cases')."
    },
    {
      id: "ava-problema-vieses-18",
      difficulty: "dificil",
      question: "Um avaliador nota que um cliente concorda com quase todas as interpretações oferecidas sem questionar e apresenta alta aquiescência nos inventários. Qual manejo técnico é adequado?",
      options: [
        "Encerrar a avaliação considerando confirmadas todas as hipóteses validadas pelo consentimento verbal do cliente.",
        "Utilizar perguntas abertas não indutivas, testar hipóteses alternativas e explorar a função relacional dessa submissão.",
        "Aumentar o tom assertivo das interpretações para verificar até que ponto o cliente aceita confrontação direta.",
        "Invalidar definitivamente o processo avaliativo, concluindo que o cliente está simulando transtorno de personalidade."
      ],
      correctIndex: 1,
      explanation: "Alta aquiescência e concordância acrítica podem refletir desejabilidade social, submissão relacional ou baixa diferenciação de fronteiras — e amplificam o risco do Efeito Barnum e do viés de confirmação. Perguntas abertas e checagem multimétodo corrigem o rumo."
    }
  ];

  // =========================================================================
  // 6. PPB: ATENCAO, CONTROLE COGNITIVO & CARGA PERCEPTIVA (18: 6F/6M/6D)
  // =========================================================================
  q["ppb-teoria-atencao"] = [
    {
      id: "ppb-teoria-atencao-01",
      difficulty: "facil",
      question: "Qual modalidade atencional corresponde à capacidade de manter o foco de modo contínuo em uma tarefa ou monitorar sinais raros por períodos prolongados?",
      options: [
        "Atenção dividida, caracterizada pela execução simultânea de duas tarefas cognitivas independentes.",
        "Atenção sustentada (vigilância), responsável pela manutenção do foco ao longo de extensos intervalos.",
        "Atenção alternada, responsável por deslocar o foco sucessivamente entre regras ou estímulos diferentes.",
        "Atenção exógena reflexa, disparada abruptamente por ruídos ou flashes periféricos inesperados."
      ],
      correctIndex: 1,
      explanation: "A atenção sustentada (ou vigilância) mantém a prontidão cognitiva por períodos prolongados (como em controladores de voo ou testes de desempenho contínuo — CPT), sofrendo queda típica de desempenho ao longo do tempo (decremento de vigilância)."
    },
    {
      id: "ppb-teoria-atencao-02",
      difficulty: "facil",
      question: "Na psicologia cognitiva da atenção, o que diferencia fundamentalmente a atenção alternada da atenção dividida?",
      options: [
        "Na alternada muda-se o foco sequencialmente entre tarefas; na dividida alocam-se recursos a tarefas simultâneas.",
        "Na alternada o processamento é sempre inconsciente; na dividida ocorre apenas em estímulos auditivos simples.",
        "Na dividida o desempenho nunca sofre perdas; na alternada há bloqueio total da memória de longo prazo.",
        "Os dois termos são equivalentes e descrevem a seleção de um único estímulo ignorando todos os distratores."
      ],
      correctIndex: 0,
      explanation: "A atenção alternada envolve flexibilidade para trocar o foco de uma tarefa para outra em sequência; a atenção dividida busca atender a duas ou mais demandas ao mesmo tempo (ex.: dirigir e conversar), sujeita a interferência de capacidade limitada."
    },
    {
      id: "ppb-teoria-atencao-03",
      difficulty: "facil",
      question: "O paradigma clássico de 'escuta dicótica' com sombreamento (Cherry; Broadbent) foi criado para investigar qual fenômeno atencional?",
      options: [
        "A memória procedural motora adquirida durante o aprendizado de instrumentos musicais complexos.",
        "A atenção seletiva auditiva e o destino das informações apresentadas no canal não atendido (efeito coquetel).",
        "A consolidação de memórias episódicas autobiográficas durante os estágios profundos do sono NREM.",
        "A percepção visual de profundidade binocular em ambientes com baixa luminosidade controlada."
      ],
      correctIndex: 1,
      explanation: "Na escuta dicótica (Colin Cherry, 1953), duas mensagens diferentes são apresentadas simultaneamente a cada ouvido e o participante repete (sombreia) apenas uma, revelando o que é filtrado ou processado no canal ignorado (como o próprio nome — efeito festa/coquetel)."
    },
    {
      id: "ppb-teoria-atencao-04",
      difficulty: "facil",
      question: "Um alarme sonoro dispara subitamente e faz todos na sala interromperem a leitura e olharem para a sirene. Esse redirecionamento exemplifica:",
      options: [
        "Atenção endógena (top-down), guiada voluntariamente pelas metas conscientes de estudo dos leitores.",
        "Atenção exógena (bottom-up), capturada automaticamente pela saliência física abrupta do estímulo.",
        "Atenção dividida controlada, na qual os leitores mantêm leitura profunda e escuta do alarme sem perdas.",
        "Inibição de retorno, processo que impede os olhos de se dirigirem a estímulos novos no ambiente."
      ],
      correctIndex: 1,
      explanation: "A captura atencional exógena (bottom-up ou guiada pelo estímulo) é rápida, involuntária e desencadeada por mudanças súbitas ou saliência sensorial (som intenso, flash), cumprindo função evolutiva de alerta a potenciais perigos."
    },
    {
      id: "ppb-teoria-atencao-05",
      difficulty: "facil",
      question: "Quando alguém procura deliberadamente um amigo vestindo casaco vermelho em meio a uma multidão, qual modo de controle atencional prevalece?",
      options: [
        "Atenção exógena reflexa disparada exclusivamente por alterações acústicas inesperadas do entorno.",
        "Atenção endógena (top-down), orientada voluntariamente por metas internas e expectativas do observador.",
        "Processamento subliminar automático totalmente independente de intenção consciente ou memória de trabalho.",
        "Cegueira por mudança, caracterizada pela incapacidade de notar alterações lentas em cenas complexas."
      ],
      correctIndex: 1,
      explanation: "O controle atencional endógeno (top-down ou dirigido por metas) é voluntário, mais lento e sustentado por redes frontoparietais dorsais que mantêm o modelo do alvo buscado (ex.: 'casaco vermelho') na memória de trabalho."
    },
    {
      id: "ppb-teoria-atencao-06",
      difficulty: "facil",
      question: "No clássico Efeito Stroop (1935), por que participantes demoram mais e erram mais ao nomear a cor da tinta da palavra 'VERDE' impressa em azul?",
      options: [
        "Porque o sistema visual humano processa cores primárias de forma muito mais rápida que letras impressas.",
        "Porque a leitura em adultos alfabetizados é automatizada e compete com a nomeação controlada da cor da tinta.",
        "Porque a memória icônica visual apaga as informações cromáticas antes que a palavra seja lida pelo sujeito.",
        "Porque pessoas adultas não conseguem manter atenção seletiva visual quando há palavras em letras maiúsculas."
      ],
      correctIndex: 1,
      explanation: "No Efeito Stroop, a leitura da palavra tornou-se um processo altamente automatizado pela prática escolar; diante de estímulos incongruentes, o sujeito precisa recrutar controle inibitório (atenção executiva) para suprimir a leitura e nomear a cor."
    },
    {
      id: "ppb-teoria-atencao-07",
      difficulty: "medio",
      question: "Como o Modelo de Filtro Precoce de Donald Broadbent (1958) explica a seleção de informações na atenção seletiva?",
      options: [
        "Todos os estímulos alcançam processamento semântico completo e só são filtrados no momento da resposta motora.",
        "Um gargalo rígido filtra estímulos cedo com base em características físicas (voz, localização), bloqueando o resto.",
        "A atenção amplia ilimitadamente a capacidade perceptual conforme aumenta o número de distratores ambientais.",
        "O filtro atua exclusivamente sobre memórias emocionais de longo prazo armazenadas no lobo temporal medial."
      ],
      correctIndex: 1,
      explanation: "No modelo de Broadbent (1958), informações entram no registro sensorial, mas um filtro 'tudo-ou-nada' seleciona muito cedo com base em atributos físicos (timbre, ouvido), descartando o canal não atendido antes da análise semântica."
    },
    {
      id: "ppb-teoria-atencao-08",
      difficulty: "medio",
      question: "Qual achado empírico levou Anne Treisman (1964) a propor o Modelo de Atenuação para reformular o filtro rígido de Broadbent?",
      options: [
        "A descoberta de que participantes nunca reconhecem nenhuma palavra falada no ouvido sombreado principal.",
        "A constatação de que estímulos relevantes no canal ignorado (como o próprio nome) atravessam o filtro enfraquecidos.",
        "A demonstração de que o cérebro humano processa no máximo uma única cor visual a cada cinco segundos.",
        "A observação de que o filtro atencional desaparece completamente durante tarefas de leitura silenciosa."
      ],
      correctIndex: 1,
      explanation: "Treisman propôs que o filtro não bloqueia totalmente o canal não atendido, mas o 'atenua' (reduz o volume). Unidades de dicionário mental com limiar baixo (como o próprio nome ou palavras contextualmente esperadas) ainda podem ser ativadas."
    },
    {
      id: "ppb-teoria-atencao-09",
      difficulty: "medio",
      question: "Qual tese central opõe os modelos de Seleção Tardia (Deutsch & Deutsch, 1963; Norman) ao modelo precoce de Broadbent?",
      options: [
        "Sustentam que a seleção ocorre antes mesmo da transdução sensorial na retina e na cóclea auditiva.",
        "Sustentam que estímulos atendidos e não atendidos passam por análise semântica, ocorrendo a seleção perto da resposta/consciência.",
        "Sustentam que não existe nenhum gargalo de capacidade no sistema cognitivo humano em tarefas simultâneas.",
        "Sustentam que apenas características físicas simples (volume e brilho) influenciam o acesso à memória de trabalho."
      ],
      correctIndex: 1,
      explanation: "Deutsch e Deutsch (1963) propuseram que todas as entradas recebem processamento perceptivo e semântico paralelo, e o gargalo seletivo ocorre tardiamente ao determinar o que ganha acesso à consciência, à memória ou à execução da resposta."
    },
    {
      id: "ppb-teoria-atencao-10",
      difficulty: "medio",
      question: "Na pesquisa sobre controle cognitivo (Monsell; Rogers & Monsell), o que são os 'custos de alternância de tarefas' (task-switching costs)?",
      options: [
        "O ganho de velocidade observado quando uma pessoa alterna rapidamente entre três aplicativos digitais ao estudar.",
        "O aumento do tempo de reação e dos erros logo após mudar de uma regra/tarefa para outra, em relação a repeti-la.",
        "O cansaço muscular localizado nos olhos provocado pela leitura prolongada em telas de alta luminosidade.",
        "A perda definitiva de informações antigas da memória semântica ao aprender uma nova habilidade profissional."
      ],
      correctIndex: 1,
      explanation: "Alternar entre tarefas (o mito da 'multitarefa' produtiva) impõe custos mensuráveis de tempo e erro devido à necessidade de reconfigurar o conjunto mental (task-set) e superar a inércia residual da regra anterior."
    },
    {
      id: "ppb-teoria-atencao-11",
      difficulty: "medio",
      question: "Segundo Shiffrin e Schneider (1977), qual distinção caracteriza processos automáticos frente a processos controlados?",
      options: [
        "Processos automáticos são lentos, flexíveis e consomem muita atenção; controlados são rápidos e sem esforço.",
        "Processos automáticos são rápidos, exigem poucos recursos e são difíceis de inibir; controlados são lentos e flexíveis.",
        "Processos controlados acontecem apenas no sono REM; automáticos dependem de deliberação consciente contínua.",
        "Processos automáticos nunca podem ser aprendidos pela prática, sendo estritamente inatos desde o nascimento."
      ],
      correctIndex: 1,
      explanation: "Shiffrin e Schneider (1977) mostraram que a prática consistente automatiza operações (rápidas, paralelas, baixo custo atencional, rígidas), enquanto processos controlados demandam capacidade limitada, são mais lentos, conscientes e adaptáveis a situações novas."
    },
    {
      id: "ppb-teoria-atencao-12",
      difficulty: "medio",
      question: "O que demonstra o fenômeno da 'cegueira por desatenção' (inattentional blindness — Mack & Rock; Simons & Chabris no experimento do gorila)?",
      options: [
        "Que pessoas com acuidade visual normal frequentemente não percebem estímulos salientes inesperados quando focam noutra tarefa.",
        "Que o campo visual humano perde completamente a sensibilidade a movimentos sempre que o observador conta números.",
        "Que o córtex visual primário bloqueia automaticamente imagens de animais durante tarefas esportivas coletivas.",
        "Que a memória de longo prazo apaga instantaneamente eventos bizarros nos primeiros segundos após sua visualização."
      ],
      correctIndex: 0,
      explanation: "No clássico estudo de Simons e Chabris (1999), cerca de metade dos participantes focados em contar passes de basquete não notou uma pessoa fantasiada de gorila cruzando o centro da cena — provando que 'olhar' sem atenção focada não garante percepção consciente."
    },
    {
      id: "ppb-teoria-atencao-13",
      difficulty: "dificil",
      question: "Como a Teoria da Carga Perceptiva (Perceptual Load Theory) de Nilli Lavie (1995; 2005) conciliou o debate entre seleção precoce e seleção tardia?",
      options: [
        "Mostrando que a seleção é sempre precoce em adultos e sempre tardia em crianças pequenas em idade escolar.",
        "Mostrando que alta carga perceptiva esgota recursos (seleção precoce), enquanto baixa carga deixa sobras para distratores (seleção tardia).",
        "Demonstrando que nenhum distrator visual é processado pelo cérebro humano, independentemente da dificuldade da tarefa.",
        "Substituindo o conceito de atenção visual pelo conceito de filtragem acústica exclusiva do tronco encefálico."
      ],
      correctIndex: 1,
      explanation: "Lavie propôs que a capacidade perceptiva é limitada e alocada obrigatoriamente: sob alta carga perceptiva da tarefa principal, não sobram recursos para distratores (seleção precoce); sob baixa carga, recursos residuais 'transbordam' e processam distratores (seleção tardia)."
    },
    {
      id: "ppb-teoria-atencao-14",
      difficulty: "dificil",
      question: "Num achado contraintuitivo da Teoria da Carga de Nilli Lavie, qual o efeito oposto de aumentar a 'carga cognitiva' (memória de trabalho) versus aumentar a 'carga perceptiva'?",
      options: [
        "Alta carga perceptiva reduz interferência de distratores, mas alta carga na memória de trabalho aumenta a distração.",
        "Tanto alta carga perceptiva quanto alta carga na memória de trabalho eliminam igualmente todos os distratores.",
        "Alta carga na memória de trabalho melhora a inibição de distratores, enquanto alta carga perceptiva amplia erros.",
        "Nenhuma das duas cargas altera o processamento de estímulos periféricos durante tarefas de busca visual."
      ],
      correctIndex: 0,
      explanation: "Na teoria de Lavie, enquanto alta carga perceptiva bloqueia o processamento precoce de distratores, alta carga cognitiva (manter itens na memória de trabalho) sobrecarrega o controle executivo frontal, reduzindo a capacidade de inibir distratores já percebidos."
    },
    {
      id: "ppb-teoria-atencao-15",
      difficulty: "dificil",
      question: "No modelo neurocognitivo de Michael Posner e Steven Petersen (1990; 2012), quais três redes atencionais relativamente independentes operam no cérebro?",
      options: [
        "Rede icônica primária, rede semântica temporal e rede motora cerebelar vinculada exclusivamente à postura.",
        "Rede de Alerta (vigilância), Rede de Orientação (seleção espacial/sensorial) e Rede Executiva (controle de conflito).",
        "Rede límbica motivacional, rede hormonal hipotalâmica e rede reflexa medular responsável por sobressaltos.",
        "Rede fonológica verbal, rede visuoespacial passiva e rede de memória autobiográfica episódica de longo prazo."
      ],
      correctIndex: 1,
      explanation: "Posner e Petersen descreveram três redes com correlatos anatômicos e neuroquímicos distintos: Alerta (noradrenalina; locus coeruleus/regiões frontoparietais), Orientação (acetilcolina; parietal superior/campos oculares) e Controle Executivo (dopamina; córtex cingulado anterior/CPF lateral)."
    },
    {
      id: "ppb-teoria-atencao-16",
      difficulty: "dificil",
      question: "O fenômeno do 'piscar atencional' (attentional blink — Raymond, Shapiro & Arnell, 1992), em séries visuais rápidas (RSVP), revela que:",
      options: [
        "Piscar os olhos fisicamente bloqueia o processamento visual consciente por aproximadamente três segundos inteiros.",
        "Ao detectar um primeiro alvo (T1), há uma janela (~200–500 ms) de prejuízo na detecção de um segundo alvo (T2).",
        "A atenção visual consegue consolidar conscientemente até dez alvos distintos dentro de um intervalo de 100 ms.",
        "Estímulos emocionalmente neutros superam estímulos de ameaça na captura temporal da consciência visual."
      ],
      correctIndex: 1,
      explanation: "No piscar atencional, enquanto o sistema cognitivo consolida o primeiro alvo (T1) na memória de trabalho, recursos atencionais temporais ficam ocupados por cerca de 200–500 ms, prejudicando a detecção consciente do segundo alvo (T2) — exceto no lag 1 imediato."
    },
    {
      id: "ppb-teoria-atencao-17",
      difficulty: "dificil",
      question: "No estudo da atenção visuoespacial (Posner & Cohen, 1984), qual função adaptativa cumpre o efeito de 'inibição de retorno' (IOR)?",
      options: [
        "Manter o olhar fixado indefinidamente na mesma coordenada espacial após um estímulo inicial chamativo.",
        "Desencorajar o retorno imediato da atenção a um local já inspecionado, favorecendo a exploração de novos locais.",
        "Impedir o sujeito de recordar estímulos visuais apresentados no campo visual esquerdo após 500 milissegundos.",
        "Acelerar a repetição automática do último movimento ocular em direção ao ponto de maior brilho da cena."
      ],
      correctIndex: 1,
      explanation: "Nos paradigmas de pistas espaciais (Posner), logo após uma pista periférica há facilitação rápida (~100 ms), mas após ~300 ms ocorre lentificação para voltar ao local já verificado (IOR), otimizando a busca visual ao estimular varredura de posições novas."
    },
    {
      id: "ppb-teoria-atencao-18",
      difficulty: "dificil",
      question: "Na Teoria da Integração de Características (Anne Treisman & Gelade, 1980), por que achar um círculo vermelho entre círculos azuis é imediato (pop-out), mas achar um círculo vermelho entre quadrados vermelhos e círculos azuis é lento?",
      options: [
        "Porque a primeira é busca de característica única em paralelo; a segunda é busca de conjunção, exigindo atenção focal serial.",
        "Porque o olho humano possui menos cones sensíveis à forma geométrica do que bastonetes sensíveis à cor azul.",
        "Porque a cor vermelha só é processada no córtex visual depois que todas as formas geométricas são nomeadas.",
        "Porque buscas com mais de dez distratores sempre exigem varredura aleatória sem participação da atenção focal."
      ],
      correctIndex: 0,
      explanation: "Na Teoria da Integração de Características (FIT), atributos simples (cor, orientação) são extraídos pré-atencionalmente em paralelo (efeito pop-out, tempo quase independente do número de distratores); já combinar atributos (conjunção) exige atenção focal serial ('cola' de ligação)."
    }
  ];

  // =========================================================================
  // 7. PPB: APRENDIZAGEM NAO ASSOCIATIVA, INSIGHT, LATENTE & KANDEL (18)
  // =========================================================================
  q["ppb-teoria-aprendizagem"] = [
    {
      id: "ppb-teoria-aprendizagem-01",
      difficulty: "facil",
      question: "Na psicologia da aprendizagem, o que distingue a aprendizagem 'não associativa' (habituação e sensibilização) da aprendizagem associativa?",
      options: [
        "Na não associativa altera-se a resposta pela exposição repetida a um único estímulo, sem parear dois eventos.",
        "Na não associativa o indivíduo aprende exclusivamente observando modelos sociais em contextos escolares.",
        "Na aprendizagem associativa não ocorre nenhuma modificação na frequência de respostas comportamentais.",
        "A aprendizagem não associativa existe apenas em seres humanos adultos dotados de linguagem simbólica."
      ],
      correctIndex: 0,
      explanation: "A aprendizagem não associativa modifica a intensidade de uma resposta diante da apresentação repetida de um único estímulo (redução na habituação; aumento na sensibilização), diferindo dos condicionamentos clássico e operante que vinculam eventos/consequências."
    },
    {
      id: "ppb-teoria-aprendizagem-02",
      difficulty: "facil",
      question: "Quando um ruído alto porém inofensivo repete-se várias vezes e a reação de sobressalto diminui gradualmente, observa-se qual processo básico?",
      options: [
        "Sensibilização comportamental, que amplifica a resposta defensiva diante de estímulos repetidos inócuos.",
        "Habituação, forma fundamental de aprendizagem que filtra estímulos irrelevantes e economiza recursos.",
        "Extinção operante, produzida pela retirada do reforçador positivo que mantinha um comportamento voluntário.",
        "Bloqueio associativo, causado pela presença prévia de um estímulo condicionado perfeitamente preditivo."
      ],
      correctIndex: 1,
      explanation: "A habituação é a diminuição progressiva de uma resposta inata ou reflexa após exposições repetidas a um estímulo inofensivo e previsível, permitindo ao organismo ignorar ruídos de fundo e direcionar recursos para novidades relevantes."
    },
    {
      id: "ppb-teoria-aprendizagem-03",
      difficulty: "facil",
      question: "Qual processo de aprendizagem não associativa eleva a responsividade geral do organismo após exposição a um estímulo intenso, doloroso ou ameaçador?",
      options: [
        "Habituação de longo prazo, que silencia respostas defensivas diante de estímulos ambientais perigosos.",
        "Sensibilização, que aumenta a prontidão reativa até mesmo frente a estímulos neutros ou moderados seguintes.",
        "Aprendizagem latente, que ocorre sem manifestação imediata até surgir um incentivo motivacional claro.",
        "Transferência negativa, na qual um hábito antigo interfere na aquisição de uma habilidade motora recente."
      ],
      correctIndex: 1,
      explanation: "A sensibilização é o oposto funcional da habituação: após um estímulo nocivo ou de alto alerta (como um susto forte ou dor), o organismo passa a responder com maior vigor a estímulos subsequentes — mecanismo protetor relevante inclusive em quadros de estresse."
    },
    {
      id: "ppb-teoria-aprendizagem-04",
      difficulty: "facil",
      question: "O neurocientista Eric Kandel recebeu o Prêmio Nobel ao desvendar os mecanismos sinápticos da habituação e da sensibilização estudando qual organismo-modelo?",
      options: [
        "A lesma marinha gigante Aplysia californica, graças ao seu sistema nervoso simples e neurônios grandes.",
        "Chimpanzés adultos em ilhas vulcânicas, observando o empilhamento de caixas para alcançar frutas suspensas.",
        "Pombos treinados em caixas experimentais com esquemas intermitentes de reforçamento de razão variável.",
        "Cães de laboratório submetidos à mensuração cirúrgica da salivação diante de estímulos acústicos pareados."
      ],
      correctIndex: 0,
      explanation: "Eric Kandel (Nobel de Fisiologia ou Medicina, 2000) escolheu a Aplysia californica (~20.000 neurônios grandes e identificáveis) para mapear com precisão as bases celulares e moleculares da aprendizagem e da memória no reflexo de retirada da brânquia."
    },
    {
      id: "ppb-teoria-aprendizagem-05",
      difficulty: "facil",
      question: "Nos estudos clássicos de Wolfgang Köhler (Psicologia da Gestalt) com chimpanzés em Tenerife, o que caracterizou a 'aprendizagem por insight'?",
      options: [
        "A eliminação gradual e cega de erros por centenas de tentativas aleatórias semelhantes às caixas de Thorndike.",
        "A reestruturação perceptiva súbita dos elementos da situação, gerando solução integrada e transferível.",
        "A imitação mecânica exata de gestos demonstrados previamente pelos pesquisadores humanos no laboratório.",
        "A associação automática entre um estímulo sonoro neutro e a apresentação imediata de alimento reforçador."
      ],
      correctIndex: 1,
      explanation: "Em 'A Mentalidade dos Macacos' (1917/1925), Köhler observou que chimpanzés (como Sultão) pausavam, inspecionavam o campo e reorganizavam subitamente a relação entre meios e fins (encaixar varas, empilhar caixas), desafiando modelos puramente de ensaio e erro."
    },
    {
      id: "ppb-teoria-aprendizagem-06",
      difficulty: "facil",
      question: "Qual diferença conceitual separa 'transferência positiva' de 'transferência negativa' na aprendizagem humana?",
      options: [
        "Na positiva uma aprendizagem prévia facilita uma nova tarefa; na negativa o hábito anterior atrapalha o novo desempenho.",
        "Na positiva o aprendizado é recompensado com elogios; na negativa o aprendiz recebe punição após cometer erros.",
        "Na positiva ocorre consolidação na memória declarativa; na negativa o conteúdo fica restrito à memória sensorial.",
        "Na positiva o conhecimento se aplica apenas na escola; na negativa restringe-se a habilidades esportivas adultas."
      ],
      correctIndex: 0,
      explanation: "Transferência de aprendizagem refere-se à influência de habilidades prévias sobre novas aquisições: é positiva quando estruturas semelhantes aceleram o domínio da nova tarefa, e negativa quando automatismos antigos interferem e geram erros."
    },
    {
      id: "ppb-teoria-aprendizagem-07",
      difficulty: "medio",
      question: "No célebre experimento de Edward Tolman e Honzik (1930) com ratos em labirintos, animais que exploraram sem recompensa e só receberam comida no 11º dia:",
      options: [
        "Demoraram exatamente o mesmo número de dias que novatos para aprender, confirmando a necessidade de reforço imediato.",
        "Reduziram bruscamente os erros logo após o reforço, evidenciando aprendizagem latente e formação de mapas cognitivos.",
        "Recusaram-se a percorrer o labirinto após o 11º dia devido à extinção prévia do comportamento exploratório.",
        "Demonstraram aprendizagem apenas de respostas musculares fixas de virar à esquerda, sem representação espacial."
      ],
      correctIndex: 1,
      explanation: "Tolman e Honzik (1930) distinguiram aprendizagem de desempenho: os ratos construíram representações espaciais ('mapas cognitivos') durante a exploração sem recompensa (aprendizagem latente), manifestando-as assim que houve incentivo motivacional."
    },
    {
      id: "ppb-teoria-aprendizagem-08",
      difficulty: "medio",
      question: "O que demonstrou o 'Efeito Garcia' (aversão gustativa condicionada — John Garcia & Koelling, 1966), desafiando a premissa behaviorista da equipotencialidade?",
      options: [
        "Que qualquer estímulo neutro se associa igualmente bem a qualquer estímulo incondicionado desde que haja contiguidade imediata.",
        "Que há preparo biológico: sabores associam-se facilmente a náusea mesmo após horas, mas não a choques nas patas.",
        "Que aversões alimentares em mamíferos só se formam após pelo menos vinte pareamentos consecutivos em laboratório.",
        "Que estímulos visuais e sonoros provocam aversão gastrointestinal mais forte do que gostos ou cheiros novos."
      ],
      correctIndex: 1,
      explanation: "Garcia e Koelling mostraram restrições biológicas na aprendizagem (Seligman chamou de preparedness): organismos evoluíram para associar rapidamente sabor a mal-estar interno (mesmo com horas de atraso e ensaio único) e luz/som a dor externa."
    },
    {
      id: "ppb-teoria-aprendizagem-09",
      difficulty: "medio",
      question: "Nos estudos clássicos de Martin Seligman e Steven Maier (1967), qual condição experimental produziu o 'desamparo aprendido' (learned helplessness)?",
      options: [
        "Privação prolongada de alimento seguida de reforçamento intermitente em esquema de razão fixa elevada.",
        "Exposição prévia a eventos aversivos incontroláveis, levando à passividade mesmo quando a fuga se torna possível.",
        "Punição contingente previsível sempre que o animal executava uma resposta específica em presença de luz verde.",
        "Ausência total de estímulos ambientais sensoriais durante os primeiros dias de desenvolvimento pós-natal."
      ],
      correctIndex: 1,
      explanation: "No desenho triádico de Seligman e Maier (1967), apenas os animais submetidos a choques inescapáveis (e não os que tinham controle sobre o mesmo total de choques) desenvolveram passividade, déficit de aprendizagem de fuga e sinais emocionais de desamparo."
    },
    {
      id: "ppb-teoria-aprendizagem-10",
      difficulty: "medio",
      question: "Qual distinção estrutural diferencia o condicionamento clássico (Pavlov) do condicionamento operante (Skinner)?",
      options: [
        "No clássico associam-se estímulos (EC–EI) que eliciam respostas reflexas; no operante respostas são modeladas por consequências.",
        "No clássico o organismo escolhe voluntariamente suas ações; no operante apenas glândulas e músculos lisos respondem.",
        "No operante não ocorre extinção nem generalização; no clássico apenas reforçadores positivos produzem aprendizagem.",
        "O condicionamento clássico atua apenas em invertebrados; o condicionamento operante restringe-se exclusivamente a humanos."
      ],
      correctIndex: 0,
      explanation: "No condicionamento respondente/clássico (Pavlov), o pareamento entre estímulos transfere a função eliciadora de uma resposta reflexa; no operante (Thorndike/Skinner), comportamentos emitidos têm sua probabilidade futura selecionada pelas consequências ambientais."
    },
    {
      id: "ppb-teoria-aprendizagem-11",
      difficulty: "medio",
      question: "Como a psicologia experimental diferencia a verdadeira 'habituação' da simples 'adaptação sensorial' periférica ou da fadiga muscular?",
      options: [
        "A habituação não se recupera jamais; já a fadiga muscular desaparece instantaneamente diante de qualquer som alto.",
        "Na habituação há especificidade ao estímulo e desabituação diante de um estímulo novo, provando processo neural central.",
        "A adaptação sensorial ocorre somente no córtex pré-frontal; a habituação restringe-se aos receptores periféricos da pele.",
        "Não existe teste experimental capaz de distinguir fadiga motora de habituação na pesquisa básica em laboratório."
      ],
      correctIndex: 1,
      explanation: "Se a resposta reaparece vigorosamente quando um estímulo diferente é apresentado (especificidade) ou quando um estímulo forte restaura a resposta ao estímulo habitual (desabituação), prova-se que não se trata de fadiga muscular nem de exaustão sensorial, mas de aprendizagem central."
    },
    {
      id: "ppb-teoria-aprendizagem-12",
      difficulty: "medio",
      question: "Um violonista experiente aprende rapidamente o dedilhado do ukulele, mas inicialmente troca acordes pela diferença de afinação. Esse caso exemplifica:",
      options: [
        "Exclusivamente extinção operante da habilidade antiga no violão em função da nova aprendizagem musical.",
        "Ocorrência simultânea de transferência positiva (técnica motora comum) e transferência negativa (interferência de afinação).",
        "Sensibilização não associativa provocada pela exposição acústica repetida a cordas de náilon mais agudas.",
        "Aprendizagem por insight puro sem nenhuma participação de esquemas motores construídos anteriormente."
      ],
      correctIndex: 1,
      explanation: "Na aquisição de habilidades complexas, transferência positiva e negativa costumam coexistir: componentes estruturalmente compatíveis (coordenação bimanual, ritmo) aceleram o progresso, enquanto mapeamentos divergentes (posições de acordes) geram interferência inicial."
    },
    {
      id: "ppb-teoria-aprendizagem-13",
      difficulty: "dificil",
      question: "Nos estudos celulares de Eric Kandel com Aplysia, qual mecanismo sináptico explica a habituação de curto prazo do reflexo de retirada da brânquia?",
      options: [
        "Morte programada dos neurônios motores periféricos encarregados de contrair o músculo da brânquia.",
        "Redução progressiva do influxo de cálcio pré-sináptico e menor liberação de neurotransmissor na sinapse sensório-motora.",
        "Crescimento imediato de centenas de novos terminais dendríticos no neurônio sensorial em poucos segundos.",
        "Bloqueio irreversível dos receptores pós-sinápticos por proteínas sintetizadas no núcleo celular durante o estímulo."
      ],
      correctIndex: 1,
      explanation: "Kandel demonstrou que a habituação de curto prazo em Aplysia resulta de depressão homossináptica funcional: estimulação repetida fecha gradualmente canais de Ca²⁺ no terminal pré-sináptico do neurônio sensorial, reduzindo a liberação de glutamato ao neurônio motor."
    },
    {
      id: "ppb-teoria-aprendizagem-14",
      difficulty: "dificil",
      question: "Na reformulação atribucional do desamparo aprendido em humanos (Abramson, Seligman & Teasdale, 1978), qual estilo explicativo para fracassos aumenta a vulnerabilidade à depressão?",
      options: [
        "Atribuições externas, instáveis e específicas ('esta prova estava mal elaborada hoje e não reflete o resto').",
        "Atribuições internas, estáveis e globais ('sou incapaz, sempre serei assim e fracasso em todas as áreas').",
        "Atribuições exclusivamente situacionais e temporárias ligadas ao nível de sono na noite anterior ao exame.",
        "Atribuições internas apenas para vitórias combinadas com atribuições externas para eventos adversos."
      ],
      correctIndex: 1,
      explanation: "Abramson, Seligman e Teasdale (1978) mostraram que, em humanos, o impacto depressivo de eventos incontroláveis depende do estilo atribucional: atribuir falhas a causas internas (baixa autoestima), estáveis (cronicidade) e globais (generalização)."
    },
    {
      id: "ppb-teoria-aprendizagem-15",
      difficulty: "dificil",
      question: "O fenômeno do 'bloqueio' (Leon Kamin, 1969) e o modelo de Rescorla-Wagner (1972) revolucionaram o estudo do condicionamento clássico ao provar que:",
      options: [
        "A mera contiguidade temporal entre dois estímulos é suficiente para produzir condicionamento associativo forte.",
        "A aprendizagem associativa depende de erro de predição (surpresa) e valor informativo, não apenas de contiguidade.",
        "Estímulos compostos jamais competem entre si, somando livremente sua força associativa sem limite superior.",
        "O condicionamento pavloviano independe totalmente das expectativas prévias que o organismo já construiu."
      ],
      correctIndex: 1,
      explanation: "No bloqueio de Kamin, se o estímulo A já prediz perfeitamente o EI, parear depois o composto A+B com o mesmo EI impede o condicionamento de B porque não há 'surpresa' (erro de predição = 0 no modelo Rescorla-Wagner)."
    },
    {
      id: "ppb-teoria-aprendizagem-16",
      difficulty: "dificil",
      question: "Pesquisas neurobiológicas posteriores de Steven Maier e Martin Seligman (2016) inverteram a leitura clássica de 1967 sobre o circuito do desamparo aprendido ao mostrar que:",
      options: [
        "A passividade após estresse extremo é a resposta padrão do tronco encefálico; o que realmente se aprende é o controle (via CPFVM).",
        "O desamparo aprendido não possui nenhum correlato neural identificável no cérebro de mamíferos adultos.",
        "A amígdala inibe diretamente o córtex pré-frontal apenas quando o organismo descobre que pode escapar do choque.",
        "Experiências prévias de controle não oferecem nenhuma proteção ('imunização') contra estressores incontroláveis futuros."
      ],
      correctIndex: 0,
      explanation: "Em revisão histórica (Maier & Seligman, 2016, 'Learned Helplessness at Fifty'), descobriram que estresse intenso ativa automaticamente o núcleo dorsal da rafe gerando passividade; a novidade aprendida é a percepção de controle, mediada pelo CPF ventromedial que inibe essa resposta."
    },
    {
      id: "ppb-teoria-aprendizagem-17",
      difficulty: "dificil",
      question: "Em oncologia, pacientes em quimioterapia frequentemente desenvolvem náusea antecipatória apenas ao sentir o cheiro da clínica ou ver o uniforme da enfermagem. Qual mecanismo explica isso?",
      options: [
        "Sensibilização motora medular independente da história prévia de sessões quimioterápicas no hospital.",
        "Condicionamento clássico: estímulos contextuais pareados aos fármacos emetogênicos passam a eliciar náusea condicionada.",
        "Transferência negativa de habilidades escolares aprendidas durante a alfabetização infantil do paciente.",
        "Aprendizagem por insight súbito voltada à resolução racional dos efeitos colaterais da medicação intravenosa."
      ],
      correctIndex: 1,
      explanation: "A náusea e o vômito antecipatórios (e até imunossupressão condicionada — Ader & Cohen) ilustram condicionamento pavloviano clínico: cheiros, sala e rotinas (EC) pareados à quimioterapia (EI) passam a eliciar náusea (RC), sendo manejáveis com técnicas comportamentais e dessensibilização."
    },
    {
      id: "ppb-teoria-aprendizagem-18",
      difficulty: "dificil",
      question: "Ao contrastar sensibilização de curto prazo e de longo prazo em Aplysia, qual diferença molecular fundamental Eric Kandel elucidou?",
      options: [
        "Ambas dependem apenas de alterações temporárias de canais iônicos, sem nenhuma participação do núcleo celular.",
        "A de curto prazo modifica proteínas pré-existentes; a de longo prazo exige ativação gênica (CREB), síntese proteica e novas sinapses.",
        "A de longo prazo ocorre instantaneamente após um único estímulo fraco dispensando síntese de novas proteínas.",
        "A de curto prazo exige crescimento estrutural de novos axônios, enquanto a de longo prazo usa apenas difusão passiva."
      ],
      correctIndex: 1,
      explanation: "Kandel demonstrou um princípio universal da neurobiologia da memória: a memória de curto prazo opera por modificações covalentes transitórias (via AMPc/PKA) em sinapses existentes; a de longo prazo recruta MAPK/CREB, transcrição gênica, síntese proteica e remodelamento sináptico estrutural."
    }
  ];

  // =========================================================================
  // 8. PPB: SONO, RITMOS CIRCADIANOS & ESTADOS DE CONSCIENCIA (18: 6F/6M/6D)
  // =========================================================================
  q["ppb-problema-sono-consciencia"] = [
    {
      id: "ppb-problema-sono-consciencia-01",
      difficulty: "facil",
      question: "Qual estrutura localizada no hipotálamo anterior atua como principal 'relógio biológico' mestre regulador dos ritmos circadianos em mamíferos?",
      options: [
        "O núcleo supraquiasmático (NSQ), sincronizado pela luz ambiental via trato retino-hipotalâmico.",
        "O núcleo accumbens, responsável primário pela antecipação dopaminérgica de recompensas imediatas.",
        "O cerebelo posterior, encarregado do equilíbrio postural e da coordenação de movimentos balísticos.",
        "O hipocampo anterior, responsável exclusivo pela codificação verbal de eventos autobiográficos recentes."
      ],
      correctIndex: 0,
      explanation: "O núcleo supraquiasmático (NSQ) do hipotálamo recebe sinalização luminosa direta de células ganglionares retinianas (melanopsina) e coordena relógios periféricos, secreção de melatonina, cortisol, temperatura corporal e ciclo sono-vigília."
    },
    {
      id: "ppb-problema-sono-consciencia-02",
      difficulty: "facil",
      question: "Qual hormônio secretado pela glândula pineal no escuro sinaliza ao organismo a chegada da noite biológica e prepara o início do sono?",
      options: [
        "Cortisol, cujo pico máximo fisiológico ocorre tradicionalmente nas primeiras horas após o anoitecer.",
        "Melatonina, cuja síntese é suprimida pela exposição à luz intensa (especialmente espectros azulados).",
        "Adrenalina, liberada pela medula suprarrenal para induzir relaxamento muscular profundo no sono N3.",
        "Ocitocina, produzida exclusivamente durante os episódios de sonhos vívidos do sono paradoxal REM."
      ],
      correctIndex: 1,
      explanation: "A melatonina é um cronobiótico ('hormônio da escuridão') secretado pela pineal sob comando do NSQ na ausência de luz. Não atua como sedativo anestésico forte, mas sincroniza o relógio biológico indicando o início da fase noturna."
    },
    {
      id: "ppb-problema-sono-consciencia-03",
      difficulty: "facil",
      question: "Na arquitetura do sono humano, qual estágio caracteriza-se por movimentos oculares rápidos, EEG dessincronizado semelhante à vigília, sonhos vívidos e atonia muscular?",
      options: [
        "Estágio N1 do sono NREM, fase breve de transição superficial entre a vigília calma e o adormecimento.",
        "Sono REM (ou sono paradoxal), essencial para regulação emocional e integração de memórias complexas.",
        "Estágio N3 do sono NREM, marcado por ondas delta lentas de alta amplitude e preservação do tônus motor.",
        "Vigília relaxada de olhos fechados, identificada pela predominância regular de ritmo alfa occipital."
      ],
      correctIndex: 1,
      explanation: "Descoberto por Aserinsky e Kleitman (1953), o sono REM é chamado 'paradoxal' porque o córtex exibe alta atividade metabólica e elétrica (como acordado), enquanto o tronco encefálico inibe motoneurônios produzindo atonia muscular protetora (para não atuarmos os sonhos)."
    },
    {
      id: "ppb-problema-sono-consciencia-04",
      difficulty: "facil",
      question: "Qual estágio do sono NREM é denominado 'sono de ondas lentas' (sono profundo), marcado por ondas delta no EEG e elevado limiar para despertar?",
      options: [
        "Estágio N1, no qual ocorrem frequentemente abalos mioclônicos súbitos e despertares muito fáceis.",
        "Estágio N3, fundamental para restauração física, secreção de hormônio do crescimento e consolidação declarativa.",
        "Estágio REM tônico, caracterizado por atividade cerebral rápida de baixa voltagem e ausência de ondas delta.",
        "Estágio de latência inicial, correspondente aos minutos anteriores ao fechamento voluntário das pálpebras."
      ],
      correctIndex: 1,
      explanation: "Na classificação atual da AASM, o estágio N3 (antigos estágios 3 e 4) corresponde ao sono de ondas lentas (ondas delta de 0,5–4 Hz), predominante no primeiro terço da noite e crucial para reparo tecidual, homeostase sináptica e memória declarativa."
    },
    {
      id: "ppb-problema-sono-consciencia-05",
      difficulty: "facil",
      question: "O que significa clinicamente o conceito de 'débito de sono' (sleep debt)?",
      options: [
        "O efeito cumulativo da restrição repetida de sono em relação à necessidade biológica individual diária.",
        "A sensação normal de leve sonolência vespertina que ocorre após refeições ricas em carboidratos simples.",
        "O tempo adicional gasto na cama durante fins de semana por pessoas que já dormem nove horas por noite.",
        "A ausência completa de sonhos recordáveis ao acordar, interpretada como perda total do estágio REM."
      ],
      correctIndex: 0,
      explanation: "O débito de sono acumula-se quando o indivíduo dorme consistentemente menos que sua necessidade biológica (~7–9h em adultos), acumulando prejuízos cumulativos em atenção, memória, humor, imunidade e risco metabólico/cardiovascular."
    },
    {
      id: "ppb-problema-sono-consciencia-06",
      difficulty: "facil",
      question: "Um adolescente com cronotipo vespertino (típico do atraso de fase puberal) precisa acordar às 5h30 para a escola, gerando desalinhamento crônico. Esse descompasso chama-se:",
      options: [
        "Jet lag social (Till Roenneberg), desencontro entre o relógio biológico endógeno e os horários sociais impostos.",
        "Narcolepsia primária com cataplexia, causada pela perda autoimune de neurônios produtores de orexina.",
        "Sonambulismo persistente do sono REM, caracterizado por ausência da atonia muscular durante pesadelos.",
        "Hipersônia idiopática benigna decorrente de excesso de exposição solar nas primeiras horas da manhã."
      ],
      correctIndex: 0,
      explanation: "Till Roenneberg cunhou o termo 'jet lag social' para o descompasso crônico entre cronotipo biológico e obrigações escolares/laborais. Na adolescência, há um atraso fisiológico da secreção de melatonina, tornando aulas muito precoces fonte de privação severa."
    },
    {
      id: "ppb-problema-sono-consciencia-07",
      difficulty: "medio",
      question: "Quais dois marcadores eletroencefalográficos típicos definem o estágio N2 do sono NREM (que representa cerca de 45–55% da noite em adultos)?",
      options: [
        "Ondas gama ultrarrápidas contínuas e movimentos oculares sacádicos horizontais conjugados.",
        "Fusos do sono (sleep spindles, 12–14 Hz) e complexos K, ligados à proteção do sono e plasticidade sináptica.",
        "Ondas delta amplas ocupando mais de 80% do traçado e ausência completa de atividade muscular cervical.",
        "Ritmo alfa posterior contínuo idêntico ao observado durante o relaxamento desperto de olhos fechados."
      ],
      correctIndex: 1,
      explanation: "O estágio N2 caracteriza-se pelos fusos do sono (gerados por circuitos talamocorticais, associados à consolidação de memórias motoras e declarativas e ao bloqueio de ruídos) e pelos complexos K (ondas bifásicas amplas que ajudam a manter o sono)."
    },
    {
      id: "ppb-problema-sono-consciencia-08",
      difficulty: "medio",
      question: "Como varia a proporção relativa dos estágios N3 e REM ao longo dos ciclos sucessivos (~90 min) de uma noite típica de sono saudável?",
      options: [
        "O sono REM concentra-se quase todo no primeiro ciclo e o sono N3 predomina nos ciclos próximos ao despertar.",
        "O sono N3 predomina na primeira metade da noite, enquanto os episódios de sono REM se alongam na segunda metade.",
        "Todos os cinco ciclos noturnos mantêm exatamente a mesma duração fixa de 30 minutos de N3 e 30 minutos de REM.",
        "O sono N3 ocorre apenas após seis horas contínuas de descanso, sendo precedido exclusivamente por estágio N1."
      ],
      correctIndex: 1,
      explanation: "Embora cada ciclo dure ~90 minutos, sua composição muda ao longo da noite: a primeira metade é rica em N3 (ondas lentas — alívio rápido da pressão homeostática), e a segunda metade concentra episódios progressivamente mais longos de sono REM."
    },
    {
      id: "ppb-problema-sono-consciencia-09",
      difficulty: "medio",
      question: "Além da consolidação mnemônica, descobertas lideradas por Maiken Nedergaard evidenciaram qual função biológica vital do sono profundo via sistema glinfático?",
      options: [
        "A multiplicação acelerada de milhões de novos neurônios corticais em todas as áreas sensoriais primárias.",
        "A ampliação do espaço intersticial cerebral e a limpeza intensificada de metabólitos tóxicos (como beta-amiloide).",
        "A interrupção completa do fluxo sanguíneo arterial para o córtex frontal a fim de economizar glicose hepática.",
        "A substituição química integral da serotonina sináptica por reservas noturnas exclusivas de melatonina."
      ],
      correctIndex: 1,
      explanation: "Xie, Nedergaard et al. (2013, Science) descobriram que durante o sono de ondas lentas o espaço intersticial cerebral expande-se ~60%, acelerando o fluxo de líquor pelo sistema glinfático para remover resíduos metabólicos neurotóxicos acumulados na vigília."
    },
    {
      id: "ppb-problema-sono-consciencia-10",
      difficulty: "medio",
      question: "Em estudos de neuroimagem sobre privação aguda de sono e regulação emocional (Yoo, Matthew Walker et al., 2007), qual alteração funcional explica a hiper-reatividade afetiva?",
      options: [
        "Redução acentuada da atividade da amígdala associada ao aumento da conectividade inibitória do córtex pré-frontal.",
        "Hiperativação da amígdala (~60% maior) somada à queda da conectividade funcional regulatória com o CPF medial.",
        "Silenciamento completo do sistema límbico, resultando em indiferença afetiva total diante de estímulos aversivos.",
        "Ativação exclusiva do córtex motor primário sem qualquer mudança mensurável em circuitos frontolímbicos."
      ],
      correctIndex: 1,
      explanation: "Yoo et al. (2007) demonstraram que uma noite sem dormir desconecta parcialmente o freio regulatório do córtex pré-frontal medial sobre a amígdala, gerando respostas emocionais amplificadas, impulsividade e maior vulnerabilidade a estresse e transtornos de humor."
    },
    {
      id: "ppb-problema-sono-consciencia-11",
      difficulty: "medio",
      question: "Na psicologia científica contemporânea (APA Divisão 30; Kirsch; Spiegel), como a hipnose clínica/experimental é compreendida corretamente?",
      options: [
        "Como estado de sono inconsciente profundo em que o hipnotizador assume controle absoluto sobre a vontade do sujeito.",
        "Como estado de atenção focada, menor consciência periférica e maior responsividade a sugestões, mantendo controle voluntário.",
        "Como técnica capaz de recuperar memórias literais infalíveis da primeira infância com validade pericial garantida.",
        "Como fenômeno místico de dissociação completa que ocorre de forma idêntica e obrigatória em toda a população."
      ],
      correctIndex: 1,
      explanation: "A hipnose não é sono nem perda de livre-arbítrio, tampouco garante veracidade mnemônica (pode até gerar falsas memórias se usada de forma sugestiva). É um estado de absorção atencional e sugestionabilidade variável, útil como adjunto baseado em evidências (ex.: manejo de dor)."
    },
    {
      id: "ppb-problema-sono-consciencia-12",
      difficulty: "medio",
      question: "O fenômeno cotidiano do devaneio ou divagação mental (mind wandering — Smallwood & Schooler) associa-se principalmente à ativação de qual grande rede cerebral?",
      options: [
        "Rede de Modo Padrão (Default Mode Network — DMN), envolvendo CPF medial, cíngulo posterior e precúneo.",
        "Rede Motora Primária do giro pré-central, responsável exclusivamente pela execução de movimentos voluntários.",
        "Sistema Reticular Ativador Ascendente inferior, ativo apenas durante o coma e anestesia cirúrgica profunda.",
        "Via Visual Ventral primária, restrita ao reconhecimento imediato de cores e bordas geométricas simples."
      ],
      correctIndex: 0,
      explanation: "A Default Mode Network (Raichle) ativa-se em pensamentos espontâneos autorreferenciais, projeção do futuro, memórias autobiográficas e devaneio — podendo apoiar criatividade e planejamento ou, em excesso negativo, alimentar ruminação."
    },
    {
      id: "ppb-problema-sono-consciencia-13",
      difficulty: "dificil",
      question: "No clássico Modelo de Dois Processos da Regulação do Sono (Alexander Borbély, 1982), o ciclo sono-vigília resulta da interação contínua entre:",
      options: [
        "Processo S (pressão homeostática que cresce na vigília, ligada à adenosina) e Processo C (ritmo circadiano do NSQ).",
        "Processo R (duração fixa dos sonhos REM) e Processo M (nível glicêmico pós-prandial no fígado humano).",
        "Processo A (esforço físico muscular diário) e Processo E (nível de estresse ocupacional percebido à tarde).",
        "Processo L (idade cronológica do indivíduo) e Processo G (quantidade de horas semanais de leitura noturna)."
      ],
      correctIndex: 0,
      explanation: "No modelo de Borbély, o Processo S (homeostático) acumula pressão de sono (ex.: acúmulo extracelular de adenosina) quanto mais tempo ficamos acordados e dissipa-se no sono; o Processo C (circadiano, ~24h, NSQ) promove sinais de alerta e janelas biológicas de sono."
    },
    {
      id: "ppb-problema-sono-consciencia-14",
      difficulty: "dificil",
      question: "No estudo clássico de restrição crônica de sono de Van Dongen et al. (2003), participantes dormindo 6h/noite por 14 dias apresentaram qual resultado alarmante?",
      options: [
        "Adaptaram-se plenamente após três dias, mantendo atenção sustentada equivalente a quem dormiu 8 horas diárias.",
        "Acumularam déficits cognitivos equivalentes a duas noites inteiras sem dormir, mas subestimaram subjetivamente a própria sonolência.",
        "Perceberam imediatamente a gravidade da queda cognitiva e compensaram automaticamente o desempenho nas provas.",
        "Apresentaram piora apenas na memória verbal tardia, sem qualquer impacto sobre tempos de reação ou lapsos atencionais."
      ],
      correctIndex: 1,
      explanation: "Van Dongen et al. (2003) provaram um perigo crítico da privação crônica moderada (6h/noite): os lapsos de atenção e déficits executivos crescem linearmente até igualar privação total de 48h, enquanto a percepção subjetiva de fadiga estabiliza ('ilusão de adaptação')."
    },
    {
      id: "ppb-problema-sono-consciencia-15",
      difficulty: "dificil",
      question: "Na hipótese da consolidação ativa de sistemas durante o sono (Diekelmann & Born, 2010), como o sono de ondas lentas (N3) participa da consolidação declarativa?",
      options: [
        "Apagando integralmente todos os traços hipocampais recentes para abrir espaço vazio para a manhã seguinte.",
        "Pela reativação coordenada entre oscilações lentas corticais, fusos e ripples hipocampais, integrando traços ao neocórtex.",
        "Apenas impedindo novas entradas sensoriais passivamente, sem nenhum diálogo elétrico entre hipocampo e córtex.",
        "Transferindo memórias motoras complexas diretamente da medula espinal para o cerebelo sem passar pelo tálamo."
      ],
      correctIndex: 1,
      explanation: "Diekelmann e Born demonstraram que o sono N3 consolida memórias ativamente: o acoplamento temporal fino entre oscilações lentas neocorticais (<1 Hz), fusos talamocorticais e sharp-wave ripples hipocampais reativa traços recentes e favorece sua integração neocortical."
    },
    {
      id: "ppb-problema-sono-consciencia-16",
      difficulty: "dificil",
      question: "Um jovem desperta à noite plenamente consciente do quarto, mas incapaz de mover membros ou falar por segundos, com sensação opressiva. Qual mecanismo explica esse episódio?",
      options: [
        "Acidente vascular isquêmico transitório de tronco cerebral que exige intervenção cirúrgica neurológica imediata.",
        "Paralisia do sono: dissociação de estado em que a atonia muscular do sono REM persiste após o retorno da vigília cortical.",
        "Sonambulismo atípico do estágio N3 provocado por excesso de atividade motora durante o sono de ondas lentas.",
        "Episódio dissociativo psicótico agudo independente da arquitetura fisiológica dos estágios normais do sono."
      ],
      correctIndex: 1,
      explanation: "A paralisia do sono é uma parassonia do sono REM (benigna quando isolada, agravada por privação de sono e horários irregulares): a consciência desperta enquanto o mecanismo fisiológico de atonia muscular REM — e por vezes alucinações hipnopômpicas — ainda permanece ativo."
    },
    {
      id: "ppb-problema-sono-consciencia-17",
      difficulty: "dificil",
      question: "Por que a cafeína ingerida no fim da tarde consegue mascarar temporariamente o cansaço e ainda assim prejudicar a arquitetura do sono noturno?",
      options: [
        "Porque destrói definitivamente as reservas cerebrais de adenosina, eliminando a necessidade fisiológica de descanso.",
        "Porque atua como antagonista dos receptores de adenosina (mascarando o Processo S) e sua meia-vida longa reduz o sono N3.",
        "Porque estimula a glândula pineal a liberar excesso de melatonina precoce, invertendo o ritmo circadiano em horas.",
        "Porque bloqueia exclusivamente a entrada no sono REM sem alterar latência de sono nem profundidade das ondas delta."
      ],
      correctIndex: 1,
      explanation: "A cafeína bloqueia receptores A1/A2A de adenosina sem eliminar a adenosina acumulada (gerando 'efeito rebote' quando passa). Com meia-vida de ~5–7 horas, mesmo que a pessoa adormeça, a cafeína residual fragmenta o sono e reduz significativamente o sono profundo N3."
    },
    {
      id: "ppb-problema-sono-consciencia-18",
      difficulty: "dificil",
      question: "Estudos neurocientíficos sobre práticas meditativas (atenção focada e monitoramento aberto/mindfulness — Lutz, Tang & Posner) evidenciam principalmente:",
      options: [
        "Desligamento total do córtex pré-frontal e supressão permanente de todas as emoções humanas desagradáveis.",
        "Modulação de redes de controle atencional, interocepção (ínsula) e menor hiperatividade autorreferencial da DMN.",
        "Substituição das ondas beta de vigília por sono profundo N3 contínuo durante toda a prática sentada diária.",
        "Eliminação imediata e definitiva de transtornos psicóticos graves após duas semanas de meditação isolada."
      ],
      correctIndex: 1,
      explanation: "Neuroimagem funcional e revisões (Tang, Hölzel & Posner, 2015) mostram que o treino contemplativo modula a rede de controle executivo (CCA/CPF), a consciência interoceptiva (ínsula) e a regulação da Default Mode Network, reduzindo captura ruminativa sem prometer 'mente vazia'."
    }
  ];

  // =========================================================================
  // 9. NEUROPSICOLOGIA: FUNCOES EXECUTIVAS & CIRCUITOS FRONTAIS (18: 6F/6M/6D)
  // =========================================================================
  q["neu-teoria-executivas"] = [
    {
      id: "neu-teoria-executivas-01",
      difficulty: "facil",
      question: "No modelo clássico de três núcleos de Akira Miyake et al. (2000) e Adele Diamond (2013), quais são as três funções executivas nucleares?",
      options: [
        "Memória episódica de longo prazo, percepção auditiva primária e coordenação motora reflexa medular.",
        "Controle inibitório, memória de trabalho (atualização) e flexibilidade cognitiva (alternância mental).",
        "Inteligência cristalizada verbal, criatividade artística divergente e reconhecimento facial holístico.",
        "Velocidade de processamento visual, acuidade tátil periférica e condicionamento clássico autonômico."
      ],
      correctIndex: 1,
      explanation: "Miyake et al. (2000) e Adele Diamond (2013) consolidaram os três pilares das funções executivas: controle inibitório (autocontrole e controle de interferência), memória de trabalho (manter e manipular informações) e flexibilidade cognitiva."
    },
    {
      id: "neu-teoria-executivas-02",
      difficulty: "facil",
      question: "Qual região cortical atua como principal centro integrador das funções executivas, operando em redes distribuídas com estruturas parietais e subcorticais?",
      options: [
        "O córtex pré-frontal (CPF), integrado em circuitos fronto-estriatais e frontoparietais de alto nível.",
        "O córtex occipital calcarino (V1), responsável primário pelo mapeamento retinotópico de bordas e luz.",
        "O bulbo raquidiano no tronco encefálico, encarregado do controle autonômico da respiração e frequência cardíaca.",
        "O giro pós-central parietal primário, dedicado exclusivamente à recepção somatossensorial tátil cutânea."
      ],
      correctIndex: 0,
      explanation: "O córtex pré-frontal (dorsolateral, orbitofrontal/ventromedial e cingulado anterior) coordena as funções executivas, sempre em rede com núcleos da base, tálamo, cerebelo e córtex parietal posterior — superando o localizacionismo simplista."
    },
    {
      id: "neu-teoria-executivas-03",
      difficulty: "facil",
      question: "Na síntese de Adele Diamond (2013), quais capacidades cognitivas constituem as 'funções executivas complexas' (de ordem superior) construídas sobre os três núcleos?",
      options: [
        "Reflexo patelar motor, habituação acústica primária e discriminação imediata de cores básicas.",
        "Raciocínio fluido, resolução de problemas complexos e planejamento estratégico orientado a metas futuras.",
        "Reconhecimento automático de letras isoladas, leitura mecânica fluente e tabuada memorizada por repetição.",
        "Percepção gustativa de sabores primários, regulação da sede hipotalâmica e secreção noturna de melatonina."
      ],
      correctIndex: 1,
      explanation: "Para Diamond (2013), combinando inibição, memória de trabalho e flexibilidade cognitiva emergem as funções executivas de ordem superior: raciocínio (inteligência fluida), resolução de problemas novos e planejamento."
    },
    {
      id: "neu-teoria-executivas-04",
      difficulty: "facil",
      question: "Qual função executiva nuclear permite ao estudante abandonar uma estratégia de resolução que não está funcionando e testar um ângulo diferente para o problema?",
      options: [
        "Flexibilidade cognitiva (shifting), capacidade de mudar perspectivas, regras ou planos conforme o contexto.",
        "Memória semântica cristalizada, responsável por armazenar definições enciclopédicas estáveis ao longo da vida.",
        "Atenção sustentada passiva, dedicada a monitorar estímulos idênticos repetitivos por longos intervalos.",
        "Memória procedural implícita, responsável por automatizar sequências motoras fixas e rígidas."
      ],
      correctIndex: 0,
      explanation: "A flexibilidade cognitiva (alternância/shifting) permite ajustar o comportamento quando as regras mudam, considerar pontos de vista distintos e abandonar estratégias ineficazes — seu oposto clínico é a perseveração."
    },
    {
      id: "neu-teoria-executivas-05",
      difficulty: "facil",
      question: "Qual característica marca o curso desenvolvimental do córtex pré-frontal e das funções executivas ao longo da vida?",
      options: [
        "Atingem maturação estrutural e funcional completa já aos 5 anos de idade, mantendo-se imutáveis até a velhice.",
        "Apresentam maturação prolongada da infância até meados da terceira década de vida (~25 anos) e alta sensibilidade ambiental.",
        "Desenvolvem-se exclusivamente após os 18 anos, estando totalmente ausentes durante toda a primeira infância.",
        "Dependem estritamente de maturação genética pré-programada, sendo imunes a estresse crônico, sono ou educação."
      ],
      correctIndex: 1,
      explanation: "O CPF é uma das últimas regiões cerebrais a completar poda sináptica e mielinização (até ~25 anos). As funções executivas emergem cedo na infância, evoluem intensamente na adolescência/adultez jovem e são altamente sensíveis a estresse, sono e contexto."
    },
    {
      id: "neu-teoria-executivas-06",
      difficulty: "facil",
      question: "Ao conter o impulso imediato de rebater agressivamente uma provocação numa reunião e optar por aguardar o momento adequado, qual função executiva atua diretamente?",
      options: [
        "Controle inibitório (autocontrole comportamental e emocional), suprimindo respostas prepotentes impulsivas.",
        "Memória episódica prospectiva, encarregada de recordar datas e compromissos agendados para o próximo mês.",
        "Praxia construtiva visuoespacial, responsável pela cópia organizada de figuras geométricas tridimensionais.",
        "Processamento fonológico primário, dedicado à decodificação acústica de fonemas durante a conversação."
      ],
      correctIndex: 0,
      explanation: "O controle inibitório permite frear respostas automáticas ou impulsivas (inibição de resposta), resistir a distrações (controle de interferência) e regular emoções em função de metas sociais de longo prazo."
    },
    {
      id: "neu-teoria-executivas-07",
      difficulty: "medio",
      question: "Na neuropsicologia contemporânea (Zelazo & Müller, 2002), qual é a distinção entre Funções Executivas 'Frias' (cool) e 'Quentes' (hot)?",
      options: [
        "Frias operam em tarefas abstratas e descontextualizadas; quentes atuam em decisões carregadas de emoção e recompensa.",
        "Frias ocorrem apenas em climas temperados; quentes manifestam-se exclusivamente durante estados febris agudos.",
        "Frias regulam apenas impulsos sociais e empatia; quentes resolvem cálculos matemáticos abstratos e lógica formal.",
        "Frias dependem do sistema límbico subcortical; quentes são executadas unicamente pelo cerebelo e tronco cerebral."
      ],
      correctIndex: 0,
      explanation: "Zelazo e Müller propuseram esse contínuo: FE 'frias' mobilizam-se em problemas lógicos/abstratos relativamente neutros (planejamento, aritmética mental), enquanto FE 'quentes' operam quando há relevância afetiva, recompensa imediata, risco ou dilema moral/social."
    },
    {
      id: "neu-teoria-executivas-08",
      difficulty: "medio",
      question: "Quais subdivisões do córtex pré-frontal associam-se classicamente às Funções Executivas Frias e às Funções Executivas Quentes, respectivamente?",
      options: [
        "Córtex orbitofrontal às FE Frias e córtex pré-frontal dorsolateral exclusivamente às FE Quentes.",
        "Córtex pré-frontal dorsolateral (CPFDL) às FE Frias e córtex orbitofrontal/ventromedial (COF/CPFVM) às FE Quentes.",
        "Córtex motor suplementar às FE Frias e giro angular parietal exclusivamente às decisões emocionais quentes.",
        "Córtex occipital associativo às FE Frias e área de Broca às decisões motivacionais e afetivas quentes."
      ],
      correctIndex: 1,
      explanation: "O CPFDL (conectado a áreas parietais e estriado dorsal) sustenta prioritariamente FE frias (memória de trabalho, planejamento abstrato, flexibilidade), enquanto o COF/CPFVM (conectado à amígdala, ínsula e estriado ventral) medeia FE quentes, valoração afetiva e regulação social."
    },
    {
      id: "neu-teoria-executivas-09",
      difficulty: "medio",
      question: "No modelo do Sistema Atencional Supervisor (SAS) de Norman e Shallice (1986), em quais situações o SAS precisa intervir sobre os esquemas automáticos?",
      options: [
        "Apenas durante tarefas superaprendidas e rotineiras executadas sem obstáculos no cotidiano familiar.",
        "Em situações novas, planejamento, correção de erros, decisões complexas ou superação de hábitos prepotentes.",
        "Exclusivamente durante reflexos medulares automáticos como retirar a mão de uma superfície muito quente.",
        "Somente quando o indivíduo está em sono profundo N3 consolidando habilidades motoras já automatizadas."
      ],
      correctIndex: 1,
      explanation: "Para Norman e Shallice, rotinas bem aprendidas rodam via 'seleção competitiva' (contention scheduling). O SAS (associado ao lobo frontal) entra em ação quando o piloto automático falha: novidades, conflitos de resposta, perigo ou inibição de hábito forte."
    },
    {
      id: "neu-teoria-executivas-10",
      difficulty: "medio",
      question: "O que significa a conclusão de 'unidade e diversidade' demonstrada por Akira Miyake et al. (2000) via análise fatorial confirmatória das funções executivas?",
      options: [
        "Que existe um único fator executivo indivisível, tornando sem sentido distinguir inibição de flexibilidade.",
        "Que inibição, atualização e alternância são construtos distintos (diversidade), porém correlacionados (unidade).",
        "Que as três funções executivas são totalmente independentes, com correlação nula entre seus desempenhos.",
        "Que a diversidade executiva existe apenas em pacientes com lesões cerebrais traumáticas bilaterais extensas."
      ],
      correctIndex: 1,
      explanation: "Miyake et al. (2000) mostraram que Inibição, Atualização (Updating) e Alternância (Shifting) não colapsam num único fator nem são completamente isoladas: compartilham um núcleo comum ('unidade') e preservam variância específica ('diversidade')."
    },
    {
      id: "neu-teoria-executivas-11",
      difficulty: "medio",
      question: "Na clínica neuropsicológica de lesões pré-frontais dorsolaterais, o que caracteriza o fenômeno da 'perseveração'?",
      options: [
        "A persistência saudável e adaptativa em projetos de longo prazo apesar de obstáculos financeiros externos.",
        "A repetição inadequada de uma resposta ou critério antigo mesmo após a regra mudar e haver feedback de erro.",
        "A incapacidade de manter qualquer regra por mais de dois segundos devido à distração acústica extrema.",
        "A perda seletiva da capacidade de articular fonemas mantendo intacta a flexibilidade em tarefas não verbais."
      ],
      correctIndex: 1,
      explanation: "Classicamete observada em tarefas de classificação por mudança de critério (como paradigmas tipo Wisconsin), a perseveração reflete rigidez cognitiva e falha de flexibilidade/inibição: o paciente continua aplicando a regra anterior mesmo sabendo que está errando."
    },
    {
      id: "neu-teoria-executivas-12",
      difficulty: "medio",
      question: "Nos circuitos fronto-subcorticais descritos por Alexander e Cummings, além do dorsolateral e do orbitofrontal, qual é a síndrome típica da lesão do circuito cingulado anterior (medial)?",
      options: [
        "Hiperatividade motora desinibida acompanhada de euforia constante e verborragia social incessante.",
        "Apatia marcante, perda de iniciativa motivacional (abulia) e, em casos graves, mutismo acinético.",
        "Cegueira cortical completa com negação anosognósica do déficit visual (Síndrome de Anton).",
        "Afasia fluente com jargão semântico preservando plenamente a iniciativa espontânea e a motivação."
      ],
      correctIndex: 1,
      explanation: "Os três grandes circuitos fronto-subcorticais cognitivo-comportamentais (Cummings, 1993) geram síndromes distintas: dorsolateral (disexecutiva), orbitofrontal (desinibição/alteração social) e cingulado anterior medial (apatia, abulia, déficit de monitoramento de erro/iniciativa)."
    },
    {
      id: "neu-teoria-executivas-13",
      difficulty: "dificil",
      question: "Um paciente com lesão focal no córtex pré-frontal ventromedial/orbitofrontal (semelhante a Phineas Gage e ao caso E.V.R. de Damásio) costuma exibir qual perfil dissociado?",
      options: [
        "Queda severa no QI verbal e amnésia global imediata, preservando decisões financeiras e sociais intactas.",
        "Testes de QI e FE frias frequentemente preservados em consultório, mas graves falhas em decisões reais e conduta social.",
        "Paralisia motora completa do hemicorpo esquerdo associada à preservação integral da regulação emocional.",
        "Perda exclusiva da memória procedural motora acompanhada de excelente planejamento interpessoal cotidiano."
      ],
      correctIndex: 1,
      explanation: "Damásio e colaboradores (caso E.V.R.) mostraram que lesões ventromediais podem poupar testes formais de inteligência e FE frias em ambiente estruturado, enquanto devastam decisões cotidianas incertas, julgamento social e sensibilidade a consequências futuras."
    },
    {
      id: "neu-teoria-executivas-14",
      difficulty: "dificil",
      question: "Na revisão bifatorial de Miyake e Friedman (2012 — 'Unity/Diversity'), qual componente desapareceu como fator específico ao ser integralmente absorvido pelo fator 'FE Comum'?",
      options: [
        "O fator de Alternância (Shifting), restando apenas Inibição específica e Velocidade Motora isolada.",
        "O fator de Inibição, sugerindo que manter metas ativas e inibir interferências constitui o próprio núcleo comum.",
        "O fator de Atualização da Memória de Trabalho, que deixou de se correlacionar com o desempenho executivo.",
        "Todos os fatores específicos desapareceram, confirmando que não existe diversidade entre tarefas executivas."
      ],
      correctIndex: 1,
      explanation: "No modelo bifatorial revisado (Friedman & Miyake, 2012/2017), permanecem um fator 'Common EF' (manter ativamente metas e guiar o processamento) e dois fatores específicos ('Updating-specific' e 'Shifting-specific'), sem fator residual separado para inibição."
    },
    {
      id: "neu-teoria-executivas-15",
      difficulty: "dificil",
      question: "Na avaliação neuropsicológica das funções executivas, o que representa o 'problema da impureza da tarefa' (task impurity problem — Burgess; Miyake)?",
      options: [
        "A contaminação física das folhas de teste por impressões digitais ou marcas deixadas por avaliados anteriores.",
        "O fato de todo teste executivo recrutar também processos não executivos (visão, linguagem, velocidade), dificultando isolar a FE.",
        "A impossibilidade ética de aplicar mais de um teste cognitivo na mesma sessão de avaliação neuropsicológica.",
        "A interferência exclusiva de medicações antidepressivas sobre qualquer tarefa de memória de trabalho verbal."
      ],
      correctIndex: 1,
      explanation: "Porque as funções executivas operam controlando outros processos cognitivos, nenhum teste mede FE 'pura': um baixo escore no Stroop pode decorrer de leitura lenta ou daltonismo, exigindo análise de processos componentes e múltiplas tarefas."
    },
    {
      id: "neu-teoria-executivas-16",
      difficulty: "dificil",
      question: "O modelo de sistemas duais / desequilíbrio desenvolvimental da adolescência (Laurence Steinberg; B. J. Casey) explica o aumento de comportamentos de risco nessa fase pela:",
      options: [
        "Ausência total de raciocínio lógico frio em adolescentes, que não compreendem riscos nem em contextos calmos.",
        "Assincronia maturacional entre sistema socioemocional/recompensa hiper-reativo precoce e controle pré-frontal ainda em maturação.",
        "Regressão estrutural da mielinização no córtex pré-frontal que só volta a crescer depois dos 30 anos de idade.",
        "Insensibilidade biológica dos adolescentes à aprovação dos pares e às recompensas sociais imediatas."
      ],
      correctIndex: 1,
      explanation: "Steinberg e Casey mostram que, em contextos frios, adolescentes avaliam riscos quase tão bem quanto adultos; porém, na presença de pares e alta excitação (FE quente), a rápida maturação do estriado ventral/sistema socioemocional supera o freio pré-frontal ainda em consolidação."
    },
    {
      id: "neu-teoria-executivas-17",
      difficulty: "dificil",
      question: "Na clínica das lesões frontais (descrito por François Lhermitte), o que caracteriza o 'comportamento de utilização' (utilization behavior)?",
      options: [
        "A recusa ansiosa do paciente em tocar objetos cotidianos por medo obsessivo de contaminação ambiental.",
        "O uso compulsivo e automático de objetos colocados à vista (ex.: vestir vários óculos) sem instrução nem contexto.",
        "A habilidade criativa superior de inventar usos alternativos incomuns para ferramentas simples do dia a dia.",
        "A incapacidade apráxica de segurar corretamente talheres ou escovas apesar de reconhecer sua função verbalmente."
      ],
      correctIndex: 1,
      explanation: "Lhermitte (1983) descreveu o comportamento de utilização (ligado à síndrome de dependência ambiental em lesões frontais): sem o controle inibitório frontal sobre esquemas desencadeados por pistas externas, o objeto no ambiente 'comanda' automaticamente a ação motora."
    },
    {
      id: "neu-teoria-executivas-18",
      difficulty: "dificil",
      question: "Por que revisões neuropsicológicas (Toplak, West & Stanovich, 2013) encontram correlações apenas modestas entre testes executivos de consultório e escalas comportamentais cotidianas (ex.: BRIEF)?",
      options: [
        "Porque escalas ecológicas preenchidas por pais ou adultos não possuem validade científica em neuropsicologia.",
        "Porque testes estruturados medem eficiência algorítmica ótima sob regras claras, e escalas medem autorregulação em ambientes abertos.",
        "Porque o consultório silencioso prejudica gravemente o desempenho executivo em comparação com salas barulhentas.",
        "Porque os testes padronizados avaliam exclusivamente FE quentes enquanto as escalas medem apenas QI verbal."
      ],
      correctIndex: 1,
      explanation: "Toplak, West e Stanovich (2013) mostraram que testes de desempenho (ótimos para medir eficiência sob metas dadas pelo examinador) e escalas ecológicas (que captam autorregulação autônoma no caos cotidiano) avaliam níveis distintos e complementares, não redundantes."
    }
  ];

  // =========================================================================
  // 10. NEUROPSICOLOGIA: MEMORIA, EMOCAO & LINGUAGEM (18: 6F/6M/6D)
  // =========================================================================
  q["neu-teoria-memoria-emocao"] = [
    {
      id: "neu-teoria-memoria-emocao-01",
      difficulty: "facil",
      question: "Qual estrutura do lobo temporal medial é indispensável para a consolidação de novas memórias episódicas (autobiográficas) e mapas espaciais?",
      options: [
        "O hipocampo, que integra informações multimodais recentes para consolidação na memória declarativa.",
        "O cerebelo lateral, encarregado exclusivamente da codificação de eventos biográficos datados no tempo.",
        "O córtex occipital primário, responsável pelo arquivamento definitivo de lembranças da infância.",
        "O bulbo olfatório periférico, único local de armazenamento de narrativas verbais de longo prazo."
      ],
      correctIndex: 0,
      explanation: "O hipocampo (junto aos córtices entorrinal, perirrinal e para-hipocampal) é essencial para formar novas memórias declarativas/episódicas (e navegação espacial via place cells — O'Keefe), embora memórias remotas consolidem-se amplamente em redes neocorticais."
    },
    {
      id: "neu-teoria-memoria-emocao-02",
      difficulty: "facil",
      question: "No célebre caso do paciente H.M. (Henry Molaison — Scoville & Milner, 1957), após ressecção bilateral dos lobos temporais mediais, qual sistema de memória permaneceu preservado?",
      options: [
        "A consolidação de novos fatos episódicos ocorridos minutos antes durante as entrevistas hospitalares.",
        "A memória procedural (aprendizagem de habilidades motoras como desenho em espelho) e a memória de curto prazo.",
        "A recordação detalhada de todos os novos médicos e pesquisadores que o visitaram após a cirurgia.",
        "A aprendizagem imediata de novos mapas espaciais da residência para a qual se mudou depois da operação."
      ],
      correctIndex: 1,
      explanation: "Brenda Milner demonstrou com H.M. a dissociação fundamental dos sistemas de memória: mesmo com amnésia anterógrada declarativa severa, H.M. melhorava dia após dia na tarefa do desenho em espelho (memória procedural) sem se lembrar conscientemente de tê-la feito."
    },
    {
      id: "neu-teoria-memoria-emocao-03",
      difficulty: "facil",
      question: "Quais estruturas subcorticais desempenham papel central na aquisição e automatização da memória procedural (hábitos e habilidades motoras)?",
      options: [
        "Os núcleos da base (especialmente estriado) e o cerebelo, em articulação com áreas motoras corticais.",
        "A glândula pineal e o quiasma óptico, responsáveis pela automatização de sequências motoras finas.",
        "O hipocampo anterior e os corpos mamilares, únicos responsáveis por aprender a andar de bicicleta.",
        "A área de Wernicke e o fascículo arqueado, dedicados ao aprendizado motor implícito não verbal."
      ],
      correctIndex: 0,
      explanation: "A memória procedural (implícita/não declarativa) independe do hipocampo e recruta circuitos corticostriatais (núcleos da base — hábitos/sequências) e cerebelares (ajuste fino e coordenação motora), motivo pelo qual é afetada na doença de Parkinson e preservada em H.M."
    },
    {
      id: "neu-teoria-memoria-emocao-04",
      difficulty: "facil",
      question: "No processamento afetivo, qual estrutura do lobo temporal medial atua como detector rápido de saliência emocional, ameaça e condicionamento do medo?",
      options: [
        "A amígdala, núcleo límbico que coordena respostas defensivas autonômicas e modula memórias emocionais.",
        "O corpo caloso, feixe de substância branca responsável pela detecção imediata de expressões faciais.",
        "O giro fusiforme occipital, centro gerador primário das respostas endócrinas do eixo HPA ao estresse.",
        "O córtex motor primário, responsável por disparar o congelamento defensivo sem participação subcortical."
      ],
      correctIndex: 0,
      explanation: "A amígdala (núcleos basolateral e central) detecta relevância afetiva — ameaça, medo, mas também saliência positiva —, dispara respostas autonômicas e hormonais via hipotálamo/tronco encefálico e fortalece a consolidação mnemônica no hipocampo."
    },
    {
      id: "neu-teoria-memoria-emocao-05",
      difficulty: "facil",
      question: "Qual região cortical oculta profundamente no sulco lateral tem papel-chave na interocepção (percepção dos estados internos do corpo), empatia afetiva e nojo?",
      options: [
        "O córtex insular (ínsula), integrador dos sinais viscerais que dão base corporal aos sentimentos subjetivos.",
        "O polo occipital visual, encarregado da representação consciente dos batimentos cardíacos e da dor visceral.",
        "O núcleo caudado dorsal, responsável exclusivo pelo reconhecimento facial de expressões de repugnância.",
        "O trato piramidal bulbar, responsável pela tradução de sensações viscerais em palavras abstratas."
      ],
      correctIndex: 0,
      explanation: "Estudos de Bud Craig e António Damásio destacam a ínsula (especialmente ínsula anterior) como hub da interocepção consciente (batimento, dor, náusea, temperatura), processamento do nojo, empatia pela dor alheia e rede de saliência."
    },
    {
      id: "neu-teoria-memoria-emocao-06",
      difficulty: "facil",
      question: "O que propõe a 'Hipótese do Marcador Somático' formulada por António Damásio ('O Erro de Descartes', 1994)?",
      options: [
        "Que emoções devem ser totalmente eliminadas para que o raciocínio lógico puro tome decisões cotidianas ótimas.",
        "Que sinais corporais e afetivos associados a experiências prévias guiam e agilizam decisões humanas sob incerteza.",
        "Que o cérebro humano não recebe retroalimentação sensorial das vísceras nem da musculatura durante escolhas.",
        "Que a tomada de decisão racional depende exclusivamente do hemisfério esquerdo sem participação pré-frontal."
      ],
      correctIndex: 1,
      explanation: "Damásio (1994) contestou o dualismo cartesiano razão vs. emoção: 'marcadores somáticos' (sinais corporais reais ou simulados no circuito 'como se' mediados pelo CPFVM, amígdala e ínsula) funcionam como bússolas afetivas que estreitam opções e orientam decisões complexas."
    },
    {
      id: "neu-teoria-memoria-emocao-07",
      difficulty: "medio",
      question: "Ao relacionar sistemas de memória (Larry Squire) e seus substratos neurais principais, qual correspondência está correta?",
      options: [
        "Episódica → lobo temporal medial/hipocampo; Procedural → estriado/cerebelo; Priming → neocórtex sensorial; Medo condicionado → amígdala.",
        "Episódica → cerebelo; Procedural → hipocampo anterior; Semântica → tronco encefálico; Medo condicionado → córtex visual V1.",
        "Semântica → núcleos da base; Priming → hipotálamo lateral; Procedural → ínsula anterior; Episódica → área de Broca.",
        "Todos os tipos de memória declarativa e implícita compartilham exatamente o mesmo circuito único restrito ao hipocampo."
      ],
      correctIndex: 0,
      explanation: "A taxonomia neurobiológica de Larry Squire (1992; 2004) separa memória declarativa (episódica e semântica — dependente inicialmente do lobo temporal medial) de não declarativa (habilidades/hábitos nos núcleos da base/cerebelo, priming no neocórtex, condicionamento emocional na amígdala)."
    },
    {
      id: "neu-teoria-memoria-emocao-08",
      difficulty: "medio",
      question: "No modelo clássico das duas vias do medo de Joseph LeDoux ('via baixa/rápida' e 'via alta/lenta'), como elas se complementam?",
      options: [
        "A via baixa vai do tálamo direto à amígdala (alerta rápido e grosseiro); a via alta passa pelo córtex (análise detalhada).",
        "A via baixa passa primeiro pelo córtex pré-frontal reflexivo; a via alta aciona respostas motoras inconscientes.",
        "A via alta funciona apenas durante sonhos; a via baixa é exclusiva de seres humanos adultos alfabetizados.",
        "Ambas as vias ignoram o tálamo sensorial e enviam sinais diretamente da retina para os músculos das pernas."
      ],
      correctIndex: 0,
      explanation: "LeDoux (1996) descreveu a via tálamo → amígdala (rápida, aproximada: 'melhor saltar de um galho pensando ser cobra') e a via tálamo → córtex sensorial → amígdala (mais lenta e precisa, capaz de confirmar ou cancelar o alarme falso)."
    },
    {
      id: "neu-teoria-memoria-emocao-09",
      difficulty: "medio",
      question: "No Modelo de Fluxo Duplo (Dual-Stream Model) da linguagem de Gregory Hickok e David Poeppel (2007), quais funções desempenham as vias ventral e dorsal?",
      options: [
        "A via ventral mapeia sons em significados (compreensão); a via dorsal mapeia sons em programas articulatórios (produção/repetição).",
        "A via dorsal interpreta o significado semântico abstrato; a via ventral comanda apenas os músculos da laringe.",
        "Ambas as vias localizam-se exclusivamente no hemisfério direito e não incluem regiões temporais nem frontais.",
        "O modelo provou que toda a linguagem humana reduz-se rigorosamente apenas às áreas clássicas de Broca e Wernicke."
      ],
      correctIndex: 0,
      explanation: "Superando o modelo clássico de Wernicke-Geschwind, Hickok e Poeppel (2007) propuseram: (1) fluxo ventral (bilateral, temporal superior/médio) voltado à interface som-significado; (2) fluxo dorsal (fortemente lateralizado à esquerda, parietofrontal) voltado à interface sensório-motora e repetição."
    },
    {
      id: "neu-teoria-memoria-emocao-10",
      difficulty: "medio",
      question: "Por que a demência semântica (variante semântica da afasia progressiva primária, com atrofia do polo temporal anterior) é um modelo valioso para a neuropsicologia da memória?",
      options: [
        "Porque demonstra que memória semântica e memória episódica são inseparáveis e decaem sempre na mesma proporção.",
        "Porque produz perda progressiva de conceitos e significados (memória semântica) poupando inicialmente episódios recentes.",
        "Porque afeta exclusivamente a memória procedural motora mantendo intacto todo o vocabulário e conhecimento de objetos.",
        "Porque revela que todo o conhecimento conceitual sobre o mundo está armazenado exclusivamente no hipocampo direito."
      ],
      correctIndex: 1,
      explanation: "A demência semântica (atrofia focal do polo temporal anterior — 'hub' semântico amodal segundo Patterson & Lambon Ralph) apresenta dupla dissociação em relação à doença de Alzheimer típica: degrada significados conceituais enquanto preserva inicialmente memória episódica recente e orientação."
    },
    {
      id: "neu-teoria-memoria-emocao-11",
      difficulty: "medio",
      question: "Qual distinção conceitual António Damásio estabelece entre 'emoção' e 'sentimento' em sua neurobiologia afetiva?",
      options: [
        "Emoção é o programa de ações corporais/fisiológicas em grande parte observável; sentimento é a experiência mental consciente dessa mudança.",
        "Sentimento é o reflexo visceral automático inconsciente; emoção é a narrativa verbal construída horas depois do evento.",
        "Emoções são exclusivamente negativas e patológicas; sentimentos referem-se apenas a estados de calma e alegria.",
        "Os dois termos são utilizados por Damásio como sinônimos perfeitos de ativação simpática cardiovascular."
      ],
      correctIndex: 0,
      explanation: "Para Damásio ('O Mistério da Consciência'; 'Em Busca de Espinosa'), emoções precedem evolutivamente os sentimentos: a emoção acontece no 'teatro do corpo' (respostas autonômicas, endócrinas, faciais), enquanto o sentimento ocorre no 'teatro da mente' ao mapear essas alterações."
    },
    {
      id: "neu-teoria-memoria-emocao-12",
      difficulty: "medio",
      question: "Como a amígdala basolateral e hormônios do estresse (adrenalina/cortisol) modulam o hipocampo em eventos emocionalmente marcantes (James McGaugh)?",
      options: [
        "Inibindo totalmente o hipocampo em qualquer grau de emoção, impedindo recordar momentos de grande alegria ou medo.",
        "Fortalecendo a consolidação dos aspectos centrais emocionalmente salientes (em níveis moderados), podendo prejudicar detalhes periféricos.",
        "Apagando memórias antigas da infância para liberar espaço físico nos circuitos do lobo temporal medial.",
        "Transformando automaticamente memórias episódicas em memória procedural motora independente de consciência."
      ],
      correctIndex: 1,
      explanation: "James McGaugh demonstrou que a ativação emocional modula a consolidação hipocampal via amígdala basolateral e noradrenalina (efeito em U invertido): níveis moderados/altos gravam com nitidez o núcleo do evento, enquanto estresse extremo crônico pode desorganizar o hipocampo."
    },
    {
      id: "neu-teoria-memoria-emocao-13",
      difficulty: "dificil",
      question: "No experimento do Iowa Gambling Task (IGT — Bechara, Damásio et al., 1994/1997), qual achado decisivo apoiou a Hipótese do Marcador Somático?",
      options: [
        "Participantes controles só evitavam baralhos desvantajosos depois de calcular matematicamente a esperança estatística exata.",
        "Controles geravam respostas antecipatórias de condutância da pele antes mesmo de verbalizar a regra; pacientes com lesão CPFVM não.",
        "Pacientes com lesão ventromedial escolhiam sistematicamente os baralhos seguros por medo excessivo de perdas financeiras.",
        "Nenhum grupo exibiu alterações autonômicas durante a tarefa, provando que decisões econômicas são estritamente frias."
      ],
      correctIndex: 1,
      explanation: "Bechara et al. observaram que indivíduos saudáveis desenvolveram respostas eletrodérmicas antecipatórias ao se aproximarem dos baralhos de alto risco ('miopia para o futuro' nos pacientes CPFVM) antes mesmo de terem consciência explícita da regra — demonstrando sinais afetivos pré-conscientes."
    },
    {
      id: "neu-teoria-memoria-emocao-14",
      difficulty: "dificil",
      question: "No debate neurobiológico sobre consolidação sistêmica de longo prazo, o que opõe o 'Modelo Padrão' (Squire) à 'Teoria dos Traços Múltiplos' (Nadel & Moscovitch)?",
      options: [
        "O Modelo Padrão defende que memórias remotas tornam-se independentes do hipocampo; Traços Múltiplos sustenta participação contínua para detalhes episódicos.",
        "O Modelo Padrão afirma que o neocórtex não armazena memórias; Traços Múltiplos afirma que o hipocampo não atua na infância.",
        "Ambos defendem que uma lesão hipocampal apaga igualmente todas as memórias semânticas da infância sem gradiente temporal.",
        "A Teoria dos Traços Múltiplos aplica-se exclusivamente a habilidades motoras cerebelares e não à memória episódica."
      ],
      correctIndex: 0,
      explanation: "O Modelo Padrão (Squire & Alvarez) propõe transferência gradual que torna memórias remotas (episódicas e semânticas) independentes do hipocampo. Já Nadel e Moscovitch (1997) distinguem: a essência semântica independe, mas a revivência episódica rica e contextualizada continua dependendo do hipocampo."
    },
    {
      id: "neu-teoria-memoria-emocao-15",
      difficulty: "dificil",
      question: "Qual descoberta neurobiológica (Karim Nader et al., 2000) desafiou a visão clássica de que memórias consolidadas são arquivos estáticos e imutáveis?",
      options: [
        "A descoberta de que memórias de longo prazo nunca podem ser modificadas nem atualizadas após seis horas da codificação.",
        "A reconsolidação da memória: ao ser reativada/evocada, uma memória consolidada retorna a estado lábil e pode ser atualizada.",
        "A prova de que memórias episódicas funcionam como gravações de vídeo literais armazenadas em neurônios individuais.",
        "A confirmação de que a síntese proteica participa apenas da percepção sensorial inicial e nunca da evocação."
      ],
      correctIndex: 1,
      explanation: "Nader, Schafe e LeDoux (2000, Nature) reacenderam o campo da reconsolidação: evocar uma memória em condições de descompasso/novidade a torna temporariamente maleável, exigindo nova síntese proteica para se reestabilizar — base para pesquisas sobre atualização de memórias traumáticas e falsas memórias."
    },
    {
      id: "neu-teoria-memoria-emocao-16",
      difficulty: "dificil",
      question: "Em contraste com teorias clássicas de 'emoções básicas' com módulos fixos, o que propõem a Teoria da Emoção Construída (Lisa Feldman Barrett) e revisões recentes de LeDoux?",
      options: [
        "Que cada emoção (raiva, tristeza, medo) possui um único circuito subcortical dedicado, imutável e universalmente idêntico.",
        "Que emoções conscientes são construções cerebrais preditivas integrando interocepção, contexto, conceitos e linguagem.",
        "Que circuitos subcorticais de sobrevivência como a amígdala não exercem nenhuma função na resposta fisiológica a ameaças.",
        "Que experiências emocionais humanas são puramente imaginárias e não envolvem redes cerebrais de domínio geral."
      ],
      correctIndex: 1,
      explanation: "Barrett (2017) propõe que o cérebro constrói instâncias emocionais dinamicamente (predição + afeto central interoceptivo + categorização conceitual/cultural), e o próprio LeDoux passou a distinguir circuitos defensivos de sobrevivência (amígdala) da experiência consciente de 'medo' (redes corticais cognitivas)."
    },
    {
      id: "neu-teoria-memoria-emocao-17",
      difficulty: "dificil",
      question: "Após AVC no hemisfério esquerdo, um paciente exibe fala fluente e boa compreensão de frases simples, mas incapacidade marcante de repetir palavras e frases (com parafasias fonêmicas). Trata-se de:",
      options: [
        "Afasia global severa com abolição completa tanto da compreensão auditiva quanto da fluência articulatória.",
        "Afasia de condução, classicamente associada à lesão do fascículo arqueado / região temporoparietal da via dorsal.",
        "Afasia de Broca típica, marcada por fala telegráfica não fluente e esforço articulatório extremo sem fluência.",
        "Demência semântica pura, definida pela perda de conceitos mantendo intacta a repetição fonológica de frases."
      ],
      correctIndex: 1,
      explanation: "A afasia de condução caracteriza-se pela tríade clássica: fala espontânea relativamente fluente, boa compreensão auditiva e comprometimento desproporcional da repetição (com tentativas de autocorreção fonêmica), refletindo dano na via dorsal/fascículo arqueado."
    },
    {
      id: "neu-teoria-memoria-emocao-18",
      difficulty: "dificil",
      question: "Qual é o papel neurobiológico da via córtex pré-frontal ventromedial (CPFVM) → células intercaladas inibitórias da amígdala durante a extinção do medo condicionado (Milad & Quirk)?",
      options: [
        "Apagar permanentemente o traço original do medo armazenado na amígdala, impedindo qualquer retorno futuro do medo.",
        "Consolidar uma nova memória inibitória de segurança que suprime a saída do núcleo central da amígdala (sem apagar o traço original).",
        "Amplificar a liberação de adrenalina pelo tronco cerebral para acelerar a resposta de fuga frente a pistas antigas.",
        "Desconectar o hipocampo do contexto espacial para que o organismo generalize o medo a todos os ambientes seguros."
      ],
      correctIndex: 1,
      explanation: "Gregory Quirk e Mohammed Milad mostraram que a extinção não é 'apagamento', mas nova aprendizagem inibitória contexto-dependente: o CPFVM (córtex infralímbico em roedores) ativa interneurônios GABAérgicos intercalados que freiam o núcleo central da amígdala — explicando recuperação espontânea e renovação contextual."
    }
  ];

  // =========================================================================
  // 11. ESCOLAR: TEORIAS DA APRENDIZAGEM EM SALA DE AULA (18: 6F/6M/6D)
  // =========================================================================
  q["esc-teoria-aprendizagem"] = [
    {
      id: "esc-teoria-aprendizagem-01",
      difficulty: "facil",
      question: "Na teoria da Aprendizagem Significativa de David Ausubel (1968), qual é o fator isolado mais importante que influencia a nova aprendizagem?",
      options: [
        "A quantidade de exercícios mecânicos repetidos pelo estudante na véspera das avaliações bimestrais.",
        "Aquilo que o aprendiz já sabe (seus conhecimentos prévios), a partir dos quais o ensino deve se ancorar.",
        "O número de recursos audiovisuais digitais exibidos em sala independentemente do repertório dos alunos.",
        "A distribuição rígida de prêmios materiais imediatos após cada resposta correta registrada no caderno."
      ],
      correctIndex: 1,
      explanation: "Na célebre epígrafe de Ausubel ('Psicologia Educacional'): 'O fator isolado mais importante que influencia a aprendizagem é aquilo que o aprendiz já sabe; averigue isso e ensine-o de acordo', ancorando novas ideias de modo não arbitrário e substantivo."
    },
    {
      id: "esc-teoria-aprendizagem-02",
      difficulty: "facil",
      question: "Na teoria de David Ausubel, o que são os 'subsunçores' (ideias-âncora) presentes na estrutura cognitiva do estudante?",
      options: [
        "Conhecimentos prévios relevantes que servem de ponto de ancoragem para assimilar e dar sentido a novas informações.",
        "Obstáculos emocionais inconscientes que impedem o estudante de compreender disciplinas abstratas como matemática.",
        "Regras disciplinares escolares que organizam o silêncio coletivo antes do início das aulas expositivas.",
        "Anotações literais decoradas mecanicamente para reprodução exata em provas sem vínculo conceitual."
      ],
      correctIndex: 0,
      explanation: "Subsunçores são conceitos, proposições ou ideias já existentes na estrutura cognitiva que interagem com o novo conhecimento: ancoram o material novo e, nesse processo interativo, também se modificam e se tornam mais ricos e diferenciados."
    },
    {
      id: "esc-teoria-aprendizagem-03",
      difficulty: "facil",
      question: "Na apropriação pedagógica do construtivismo de Jean Piaget (e Emília Ferreiro), como o 'erro' cometido pelo estudante deve ser compreendido?",
      options: [
        "Como evidência de preguiça intelectual ou déficit definitivo que precisa ser corrigido apenas por punição.",
        "Como indicador valioso das hipóteses e esquemas atuais do aluno, fornecendo pista para provocar desequilíbrio produtivo.",
        "Como falha irrelevante que nunca deve ser problematizada pelo docente para preservar a autoestima infantil.",
        "Como defeito exclusivamente de memorização mecânica superável pela cópia repetida da resposta padrão."
      ],
      correctIndex: 1,
      explanation: "Para a epistemologia genética piagetiana (e para Emília Ferreiro na alfabetização), o erro construtivo revela a lógica própria com que o sujeito assimila o objeto. Analisá-lo permite propor desafios que mobilizam conflito cognitivo e acomodação."
    },
    {
      id: "esc-teoria-aprendizagem-04",
      difficulty: "facil",
      question: "Na pedagogia histórico-cultural inspirada em Lev Vigotski, qual é a relação fundamental entre o bom ensino escolar e o desenvolvimento psicológico?",
      options: [
        "O bom ensino deve aguardar passivamente que o desenvolvimento biológico se complete antes de introduzir conceitos.",
        "O bom ensino adianta-se ao desenvolvimento, atuando na Zona de Desenvolvimento Proximal (ZDP) por meio de mediação.",
        "Ensino escolar e desenvolvimento seguem trilhas paralelas que não se influenciam mutuamente após os seis anos.",
        "O desenvolvimento cognitivo limita-se à maturação espontânea, sendo dispensável a mediação de signos e pares."
      ],
      correctIndex: 1,
      explanation: "Vigotski formulou que 'o único bom ensino é o que se adianta ao desenvolvimento': ao operar na Zona de Desenvolvimento Proximal (ZDP) — entre o nível real e o potencial com mediação —, a aprendizagem escolar impulsiona e reorganiza funções psicológicas superiores."
    },
    {
      id: "esc-teoria-aprendizagem-05",
      difficulty: "facil",
      question: "Em 'Pedagogia do Oprimido', Paulo Freire critica a 'educação bancária' em oposição à 'educação problematizadora'. O que caracteriza o modelo bancário?",
      options: [
        "A construção dialógica e crítica do saber na qual educador e educandos investigam juntos a realidade concreta.",
        "A concepção vertical em que o professor 'deposita' conteúdos prontos em alunos tratados como recipientes passivos.",
        "A introdução de educação financeira básica e matemática aplicada no currículo das escolas públicas brasileiras.",
        "O trabalho cooperativo em pequenos grupos heterogêneos mediados por projetos interdisciplinares comunitários."
      ],
      correctIndex: 1,
      explanation: "Para Paulo Freire, a educação bancária reduz ensinar a transferir/depositar informações desconectadas da realidade, cultivando passividade e adaptação à opressão; já a educação problematizadora promove diálogo, leitura crítica do mundo e autonomia."
    },
    {
      id: "esc-teoria-aprendizagem-06",
      difficulty: "facil",
      question: "Qual conceito pedagógico de Jerome Bruner (1960) defende revisitar as ideias fundamentais de uma disciplina em níveis crescentes de profundidade ao longo da escolarização?",
      options: [
        "Currículo em espiral, retomando conceitos estruturantes com complexidade e rigor progressivamente maiores.",
        "Instrução programada linear rígida, dividindo conteúdos em microetapas definitivas jamais revisitadas.",
        "Desescolarização radical, propondo extinguir a sequência curricular organizada nas instituições de ensino.",
        "Treino de memorização em bloco único, concentrando todo um tema em um único semestre do ensino médio."
      ],
      correctIndex: 0,
      explanation: "Em 'O Processo da Educação' (1960), Bruner propôs o currículo em espiral: qualquer tema pode ser ensinado de forma intelectualmente honesta em diferentes etapas, sendo retomado continuamente em níveis cada vez mais abstratos e articulados."
    },
    {
      id: "esc-teoria-aprendizagem-07",
      difficulty: "medio",
      question: "Quando o aluno ainda não possui subsunçores claros para ancorar um tema novo, qual recurso introdutório David Ausubel recomenda utilizar antes do conteúdo detalhado?",
      options: [
        "Um organizador prévio: material introdutório mais amplo e inclusivo que cria ponte cognitiva com o que já se sabe.",
        "Uma prova surpresa classificatória para identificar e separar alunos lentos em turmas de reforço isoladas.",
        "A leitura silenciosa de glossários técnicos extensos com definições isoladas para memorização prévia literal.",
        "A substituição imediata do conteúdo conceitual por atividades recreativas sem vínculo com a estrutura da área."
      ],
      correctIndex: 0,
      explanation: "Os organizadores prévios (expositivos quando o tema é totalmente novo; comparativos quando há ideias parecidas) funcionam como 'pontes cognitivas' em nível maior de abstração e generalidade para ancorar o conteúdo específico subsequente."
    },
    {
      id: "esc-teoria-aprendizagem-08",
      difficulty: "medio",
      question: "Na psicogenética de Henri Wallon aplicada à escola (Mahoney & Almeida), por que afetividade, motricidade e tônus muscular não são meras distrações da aprendizagem cognitiva?",
      options: [
        "Porque o desenvolvimento infantil integra dialeticamente afetivo, motor e cognitivo, constituindo a pessoa completa.",
        "Porque a emoção substitui integralmente a inteligência lógica, dispensando conteúdos curriculares formais.",
        "Porque o movimento corporal deve ser totalmente contido em carteiras rígidas para que a atenção se desenvolva.",
        "Porque Wallon restringiu sua teoria apenas à educação física infantil, não abordando a cognição escolar."
      ],
      correctIndex: 0,
      explanation: "Para Henri Wallon, a criança é uma pessoa completa nos conjuntos funcionais afetivo, motor e cognitivo integrados ao meio social. O tônus sustenta emoção e atenção; ignorar o corpo e os afetos na escola empobrece o próprio trabalho intelectual."
    },
    {
      id: "esc-teoria-aprendizagem-09",
      difficulty: "medio",
      question: "Como se articulam a 'Zona de Desenvolvimento Proximal' (Vigotski) e o conceito de 'andaimento' (scaffolding — Wood, Bruner & Ross, 1976)?",
      options: [
        "São conceitos incompatíveis: a ZDP rejeita ajuda do professor, enquanto o andaimento exige dependência permanente.",
        "O andaimento operacionaliza o apoio temporário e ajustável oferecido na ZDP, retirado gradualmente conforme cresce a autonomia.",
        "O andaimento refere-se apenas ao mobiliário físico da sala, sem relação com a mediação pedagógica docente.",
        "A ZDP aplica-se somente a adultos universitários, enquanto o andaimento restringe-se à aprendizagem animal."
      ],
      correctIndex: 1,
      explanation: "Wood, Bruner e Ross (1976) cunharam scaffolding como metáfora do suporte contingente e provisório que o mediador oferece na ZDP (modelar, segmentar, dar pistas), reduzindo a ajuda progressivamente até o estudante assumir a regulação autônoma."
    },
    {
      id: "esc-teoria-aprendizagem-10",
      difficulty: "medio",
      question: "Para que aconteça Aprendizagem Significativa segundo David Ausubel, além da presença de subsunçores relevantes no aluno, quais duas condições são indispensáveis?",
      options: [
        "Material potencialmente significativo (lógica e psicologicamente estruturado) e disposição intencional do aluno para relacionar.",
        "Exclusivamente aulas em grupos sem exposição do professor e ausência completa de provas escritas individuais.",
        "Recompensas financeiras externas imediatas e redução do conteúdo escolar a frases curtas decoráveis.",
        "Homogeneidade absoluta de QI na turma e utilização obrigatória de plataformas digitais interativas."
      ],
      correctIndex: 0,
      explanation: "Ausubel (e Marco Antonio Moreira no Brasil) destaca que mesmo com excelente material potencialmente significativo, se o estudante optar por apenas decorar literalmente (por pressão de provas memorísticas ou desinteresse), a aprendizagem será mecânica, não significativa."
    },
    {
      id: "esc-teoria-aprendizagem-11",
      difficulty: "medio",
      question: "Na organização curricular proposta por David Ausubel, como atuam em conjunto a 'diferenciação progressiva' e a 'reconciliação integrativa'?",
      options: [
        "A diferenciação parte de ideias gerais para detalhes específicos; a reconciliação conecta e resolve contradições entre conceitos.",
        "A diferenciação separa alunos por desempenho; a reconciliação media conflitos disciplinares entre famílias e escola.",
        "A diferenciação memoriza fatos isolados primeiro; a reconciliação evita mencionar semelhanças entre temas distintos.",
        "Ambas representam estágios biológicos universais do desenvolvimento motor infantil independentes do currículo."
      ],
      correctIndex: 0,
      explanation: "Para Ausubel, o ensino deve apresentar primeiro os conceitos mais gerais e inclusivos desdobrando-os em detalhes (diferenciação progressiva) e, continuamente, explicitar relações, semelhanças e diferenças cruzadas entre conceitos (reconciliação integrativa)."
    },
    {
      id: "esc-teoria-aprendizagem-12",
      difficulty: "medio",
      question: "Qual equívoco pedagógico frequente ocorre quando educadores confundem a teoria de David Ausubel com a ideia de que 'toda aula expositiva é mecânica e toda descoberta é significativa'?",
      options: [
        "Nenhum equívoco: Ausubel proibiu categoricamente aulas expositivas e defendeu apenas aprendizagem por descoberta livre.",
        "Ausubel distinguiu dois eixos independentes (recepção vs. descoberta e mecânica vs. significativa): a exposição bem estruturada pode ser significativa.",
        "Para Ausubel, a aprendizagem por descoberta é sempre mecânica e inútil em qualquer etapa da educação básica.",
        "Ausubel considerava que aprendizagem mecânica e aprendizagem significativa são polos idênticos de um mesmo processo."
      ],
      correctIndex: 1,
      explanation: "Um dos maiores aportes de Ausubel foi separar a dimensão 'como o conteúdo chega' (recepção vs. descoberta) da dimensão 'como é incorporado' (mecânica vs. significativa): aula expositiva pode ser altamente significativa, e atividade 'prática' pode ser puramente mecânica."
    },
    {
      id: "esc-teoria-aprendizagem-13",
      difficulty: "dificil",
      question: "Na psicologia educacional de Henri Wallon, o que explica a 'lei da alternância funcional' e o antagonismo momentâneo entre emoção intensa e razão em sala de aula?",
      options: [
        "A alternância de predomínio entre fases centrípetas (afetivas/eu) e centrífugas (cognitivas/mundo), exigindo acolhimento diante do transbordamento emocional.",
        "A substituição definitiva da afetividade pela racionalidade fria a partir dos sete anos de idade em toda criança.",
        "A necessidade pedagógica de punir imediatamente qualquer manifestação afetiva para restaurar a lógica matemática.",
        "A alternância fixa entre ensino matutino teórico e ensino vespertino recreativo recomendada pelas escolas francesas."
      ],
      correctIndex: 0,
      explanation: "Wallon formulou a alternância funcional (ora predomina o polo afetivo-construção do eu, ora o polo cognitivo-conhecimento do mundo) e observou que em crises emocionais agudas o tônus e a emoção 'capturam' a cognição: cabe ao adulto manter calma e contorno (não se contagiar)."
    },
    {
      id: "esc-teoria-aprendizagem-14",
      difficulty: "dificil",
      question: "Ao contrastar as implicações pedagógicas de Jean Piaget e Lev Vigotski para o papel do docente em sala de aula, qual diferença teórica é precisa?",
      options: [
        "Piaget negou o papel do meio social e Vigotski negou que o aluno seja ativo na construção do próprio conhecimento.",
        "Piaget enfatiza a atividade estruturante do sujeito frente ao objeto e desequilibração; Vigotski destaca a mediação semiótica e o ensino como motor.",
        "Piaget defendeu ensino diretivo transmissivo tradicional; Vigotski propôs que o professor jamais intervenha na tarefa.",
        "Ambos formularam exatamente os mesmos estágios universais invariantes para o desenvolvimento da linguagem e pensamento."
      ],
      correctIndex: 1,
      explanation: "Tanto Piaget quanto Vigotski veem o aprendiz como ativo e interacionista, mas divergem na direção causal central: para Piaget, estruturas lógico-operatórias condicionam o que se assimila; para Vigotski, a interação social mediada pela linguagem/cultura internaliza e cria funções superiores."
    },
    {
      id: "esc-teoria-aprendizagem-15",
      difficulty: "dificil",
      question: "Na psicologia cognitiva instrucional de Jerome Bruner, quais três modos de representação do conhecimento articulam-se (sem se extinguirem) ao longo da aprendizagem?",
      options: [
        "Sensório-motor fixo, pré-operatório egocêntrico e operatório formal irreversível, substituindo-se completamente.",
        "Enativo (baseado na ação), icônico (baseado em imagens/esquemas) e simbólico (linguagem e sistemas notacionais).",
        "Subliminar automático, associativo pavloviano e declarativo enciclopédico, exclusivos da vida adulta escolar.",
        "Afetivo impulsivo, projetivo categórico e personalístico adolescente, ordenados apenas por maturação biológica."
      ],
      correctIndex: 1,
      explanation: "Bruner (1966) propôs três modos representacionais — enativo (ação), icônico (imagem) e simbólico (linguagem/matemática) — que emergem sequencialmente na infância mas coexistem por toda a vida, orientando sequências didáticas ricas em qualquer idade."
    },
    {
      id: "esc-teoria-aprendizagem-16",
      difficulty: "dificil",
      question: "Na pedagogia de Paulo Freire ('Pedagogia da Autonomia'), qual distinção ética separa a necessária 'autoridade docente' do 'autoritarismo' e da 'licenciosidade'?",
      options: [
        "A educação dialógica elimina qualquer autoridade ou rigor do professor, deixando todas as decisões ao acaso da turma.",
        "Autoridade democrática combina rigor, preparo e limites com escuta e liberdade, evitando tanto opressão quanto omissão.",
        "Autoritarismo é justificável nas séries iniciais porque crianças ainda não possuem capacidade para participar de acordos.",
        "Licenciosidade representa o ideal freireano máximo de emancipação porque suspende o planejamento pedagógico docente."
      ],
      correctIndex: 1,
      explanation: "Freire (1996) combate tanto o autoritarismo (que esmaga a liberdade e a voz do educando) quanto o espontaneísmo/licenciosidade (que abandona o aluno sem direção). A autoridade democrática é rigorosa, competente, respeitosa e compromissada com a autonomia."
    },
    {
      id: "esc-teoria-aprendizagem-17",
      difficulty: "dificil",
      question: "Um professor utiliza Mapas Conceituais (Joseph Novak, derivados da teoria de Ausubel) em Ciências. Qual uso pedagógico extrai melhor o potencial dessa ferramenta?",
      options: [
        "Entregar um mapa pronto e exigir que a turma copie e memorize exatamente a posição de cada caixa para a prova.",
        "Fazer os estudantes construírem, conectarem conceitos com palavras de ligação e revisarem mapas evidenciando significados.",
        "Substituir qualquer texto científico por nuvens aleatórias de palavras soltas sem hierarquia nem frases proposicionais.",
        "Avaliar os mapas exclusivamente pela beleza estética das cores e simetria geométrica das setas desenhadas."
      ],
      correctIndex: 1,
      explanation: "Para Novak e Gowin (1984), o coração do mapa conceitual são as proposições (Conceito A + palavra de ligação + Conceito B), a hierarquia e as ligações cruzadas: construí-lo e revisá-lo torna visíveis concepções alternativas, lacunas e integrações."
    },
    {
      id: "esc-teoria-aprendizagem-18",
      difficulty: "dificil",
      question: "Revisões em psicologia cognitiva da educação (Kirschner, Sweller & Clark, 2006; Alfieri et al., 2011) compararam descoberta 'não guiada' versus 'descoberta guiada' e instrução explícita. O que evidenciaram?",
      options: [
        "A descoberta totalmente livre sem mediação supera consistentemente a descoberta guiada em aprendizes iniciantes.",
        "A descoberta sem orientação sobrecarrega a memória de trabalho de iniciantes; descoberta guiada e andaimento produzem ganhos superiores.",
        "A memória de trabalho tem capacidade ilimitada, dispensando qualquer mediação estruturada na introdução de conceitos novos.",
        "O ensino explícito com exemplos resolvidos prejudica a compreensão conceitual em todas as disciplinas escolares."
      ],
      correctIndex: 1,
      explanation: "À luz da Teoria da Carga Cognitiva (Sweller) e da meta-análise de Alfieri et al. (2011), jogar iniciantes na 'descoberta pura' sem andaimento gera sobrecarga cognitiva e frustração; a descoberta guiada (feedback, exemplos, pistas, mediação) supera amplamente a não guiada."
    }
  ];

  // =========================================================================
  // 12. ESCOLAR: MOTIVACAO, AUTOEFICACIA & AUTORREGULACAO (18: 6F/6M/6D)
  // =========================================================================
  q["esc-teoria-motivacao-escolar"] = [
    {
      id: "esc-teoria-motivacao-escolar-01",
      difficulty: "facil",
      question: "Na psicologia educacional, qual situação ilustra com maior clareza a 'motivação intrínseca' para a aprendizagem escolar?",
      options: [
        "Estudar biologia com dedicação apenas para evitar perder o acesso ao celular durante o fim de semana.",
        "Ler e pesquisar sobre astronomia pelo prazer genuíno, curiosidade e satisfação de compreender o tema.",
        "Memorizar fórmulas de química exclusivamente para conquistar uma medalha e superar o ranking dos colegas.",
        "Realizar a lição de casa rapidamente apenas para receber um adesivo colecionável entregue pelo docente."
      ],
      correctIndex: 1,
      explanation: "Na motivação intrínseca (Deci & Ryan), o envolvimento decorre do interesse inerente, curiosidade e satisfação na própria atividade — e não de recompensas externas, pressão punitiva ou busca instrumental separada da tarefa."
    },
    {
      id: "esc-teoria-motivacao-escolar-02",
      difficulty: "facil",
      question: "Na Teoria das Metas de Realização (Ames; Dweck; Elliot), qual é a distinção fundamental entre 'metas de domínio' (aprendizagem) e 'metas de desempenho'?",
      options: [
        "Metas de domínio focam desenvolver competência e compreender; metas de desempenho focam demonstrar habilidade ou evitar parecer incapaz.",
        "Metas de domínio existem apenas em atividades esportivas; metas de desempenho aplicam-se somente a provas de matemática.",
        "Metas de desempenho promovem sempre cooperação solidária; metas de domínio geram competição hostil entre colegas.",
        "Os dois conceitos são sinônimos utilizados para descrever o total de horas semanais dedicadas aos estudos."
      ],
      correctIndex: 0,
      explanation: "Estudantes orientados por metas de domínio/aprendizagem valorizam compreender, melhorar e superar desafios (vendo o erro como informação); orientados por metas de desempenho focam comparação social, notas e julgamento alheio."
    },
    {
      id: "esc-teoria-motivacao-escolar-03",
      difficulty: "facil",
      question: "De acordo com a Teoria Social Cognitiva de Albert Bandura (1997), o que define a 'autoeficácia acadêmica' de um estudante?",
      options: [
        "O sentimento global e difuso de gostar de si mesmo independentemente das tarefas escolares específicas.",
        "A crença na própria capacidade de organizar e executar ações necessárias para realizar determinada tarefa escolar.",
        "A pontuação objetiva obtida em testes padronizados de inteligência geral aplicados no ingresso escolar.",
        "A expectativa fatalista de que o sucesso escolar depende apenas de sorte ou da simpatia dos professores."
      ],
      correctIndex: 1,
      explanation: "Diferentemente da autoestima global, a autoeficácia (Bandura) é específica ao domínio e orientada à ação: refere-se ao julgamento sobre o que se acredita capaz de realizar com os recursos disponíveis, influenciando escolha de desafios, esforço e persistência."
    },
    {
      id: "esc-teoria-motivacao-escolar-04",
      difficulty: "facil",
      question: "Na psicologia cognitiva da aprendizagem escolar (John Flavell, 1979), o que significa 'metacognição'?",
      options: [
        "A velocidade mecânica com que o aluno consegue copiar quadros expositivos durante aulas extensas.",
        "O conhecimento e o monitoramento consciente dos próprios processos cognitivos ('pensar sobre o próprio pensar').",
        "A capacidade automática de reconhecer palavras familiares sem nenhum controle consciente ou revisão.",
        "A aprendizagem exclusivamente memorística de datas históricas por meio de repetição silenciosa."
      ],
      correctIndex: 1,
      explanation: "Flavell definiu metacognição articulando conhecimento metacognitivo (saber como aprendo, o que a tarefa exige, quais estratégias funcionam) e regulação metacognitiva (planejar, monitorar se estou entendendo e ajustar estratégias)."
    },
    {
      id: "esc-teoria-motivacao-escolar-05",
      difficulty: "facil",
      question: "No modelo cíclico de Autorregulação da Aprendizagem de Barry Zimmerman (2000), quais são as três grandes fases interdependentes?",
      options: [
        "Codificação sensorial passiva, armazenamento inconsciente noturno e reprodução automática sem avaliação.",
        "Fase prévia (planejamento/crenças), fase de desempenho (execução/automonitoramento) e fase de autorreflexão.",
        "Atenção exógena reflexa, condicionamento respondente simples e extinção espontânea de hábitos de estudo.",
        "Recepção expositiva silenciosa, aplicação de prova bimestral e classificação comparativa em notas finais."
      ],
      correctIndex: 1,
      explanation: "O ciclo de Zimmerman (2000) descreve: (1) Fase prévia (análise da tarefa, metas, autoeficácia); (2) Desempenho (estratégias, autocontrole, automonitoramento); e (3) Autorreflexão (autoavaliação, atribuições causais e reações que retroalimentam o próximo ciclo)."
    },
    {
      id: "esc-teoria-motivacao-escolar-06",
      difficulty: "facil",
      question: "Como a pesquisa em Psicologia Escolar avalia o impacto do vínculo afetivo positivo entre professor e estudante sobre o engajamento acadêmico?",
      options: [
        "O vínculo positivo prejudica o rigor intelectual porque reduz automaticamente as expectativas de aprendizagem.",
        "Acolhimento com expectativas elevadas promove pertencimento, segurança emocional, engajamento e melhor desempenho.",
        "A relação interpessoal só influencia a aprendizagem na creche, tornando-se irrelevante no ensino fundamental e médio.",
        "O desempenho escolar depende exclusivamente de fatores cognitivos individuais, sem efeito da qualidade vincular."
      ],
      correctIndex: 1,
      explanation: "Meta-análises educacionais (Roorda et al., 2011; Hattie) demonstram que relações professor-aluno marcadas por respeito, acolhimento e alta expectativa (sem paternalismo) protegem contra evasão e impulsionam engajamento e aprendizagem em todas as idades."
    },
    {
      id: "esc-teoria-motivacao-escolar-07",
      difficulty: "medio",
      question: "Na Teoria da Atribuição Causal de Bernard Weiner (1985) aplicada ao sucesso e fracasso escolar, quais três dimensões classificam as causas percebidas?",
      options: [
        "Lócus de causalidade (interno/externo), estabilidade (estável/instável) e controlabilidade (controlável/incontrolável).",
        "Velocidade de resposta, complexidade vocabular da questão e tempo total disponível na avaliação escrita.",
        "Motivação intrínseca, recompensa material tangível e nível socioeconômico médio da instituição escolar.",
        "Autoestima global, extroversão interpessoal e frequência semanal de atividades extracurriculares esportivas."
      ],
      correctIndex: 0,
      explanation: "Weiner organizou as explicações causais em 3 eixos: Lócus (interno vs. externo — afeta orgulho/autoestima), Estabilidade (estável vs. instável — afeta expectativa de sucesso futuro) e Controlabilidade (controlável vs. incontrolável — afeta culpa, vergonha ou esperança)."
    },
    {
      id: "esc-teoria-motivacao-escolar-08",
      difficulty: "medio",
      question: "Após ir mal em Física, um aluno conclui: 'Não nasci para exatas; por mais que estude, nunca vou conseguir'. Segundo Weiner, esse padrão atribucional é:",
      options: [
        "Externo, instável e controlável, incentivando busca imediata por novas estratégias e ajuda docente.",
        "Interno, estável e incontrolável, gerando desesperança, vergonha e redução do esforço nas próximas tarefas.",
        "Interno, instável e altamente controlável, favorecendo autorregulação ativa e revisão dos métodos de estudo.",
        "Externo, estável e facilmente modificável, estimulando a persistência autônoma diante de conteúdos difíceis."
      ],
      correctIndex: 1,
      explanation: "Atribuir o fracasso à 'falta de dom inato' (interno, estável e incontrolável) destrói a expectativa de melhora futura e alimenta o desamparo acadêmico. Reatribuir falhas a estratégias ou preparo (internos, instáveis e controláveis) reabre a agência do estudante."
    },
    {
      id: "esc-teoria-motivacao-escolar-09",
      difficulty: "medio",
      question: "No modelo 2×2 das Metas de Realização (Elliot & McGregor, 2001), qual orientação associa-se mais fortemente a ansiedade avaliativa, procrastinação e aprendizagem superficial?",
      options: [
        "Meta de domínio-aproximação, orientada ao interesse genuíno em aprofundar a compreensão do conteúdo estudado.",
        "Meta de desempenho-evitação, centrada no medo intenso de parecer incompetente ou fracassar diante dos outros.",
        "Meta de domínio cooperativa, voltada ao compartilhamento de estratégias metacognitivas em grupos de estudo.",
        "Meta de autorregulação progressiva, focada na comparação do próprio avanço atual em relação ao mês anterior."
      ],
      correctIndex: 1,
      explanation: "Elliot e McGregor cruzaram definição (domínio vs. desempenho) com valência (aproximação vs. evitação). A meta de desempenho-evitação ('não quero passar vergonha nem parecer burro') prediz fortemente ansiedade, evitação de pedir ajuda, autossabotagem e baixo rendimento."
    },
    {
      id: "esc-teoria-motivacao-escolar-10",
      difficulty: "medio",
      question: "Segundo Albert Bandura (1997), quais são as quatro principais fontes que constroem e fortalecem as crenças de autoeficácia (sendo a primeira a mais poderosa)?",
      options: [
        "Experiências diretas de domínio (êxito), experiências vicárias (modelos), persuasão verbal e estados fisiológicos/afetivos.",
        "Herança genética familiar, notas comparativas em rankings, prêmios financeiros e memorização repetitiva.",
        "Elogios genéricos de inteligência inata, ausência de desafios difíceis, isolamento competitivo e sorte situacional.",
        "Apenas o feedback escrito nas provas finais, independente de experiências concretas ou modelagem entre pares."
      ],
      correctIndex: 0,
      explanation: "Para Bandura, nada constrói autoeficácia tão solidamente quanto vivenciar superação real de desafios alcançáveis (experiências de domínio), complementadas por observar pares semelhantes vencerem (vicária), encorajamento realista (persuasão) e interpretação calma da ativação fisiológica."
    },
    {
      id: "esc-teoria-motivacao-escolar-11",
      difficulty: "medio",
      question: "Na Teoria da Autodeterminação (Self-Determination Theory — Deci & Ryan, 2000), quais três necessidades psicológicas básicas sustentam motivação saudável e bem-estar escolar?",
      options: [
        "Competição constante, obediência hierárquica irrestrita e acumulação de recompensas tangíveis externas.",
        "Autonomia (senso de escolha/volição), competência (eficácia percebida) e pertencimento/vínculo (relacionamento).",
        "Segurança financeira futura, prestígio social entre adultos e isenção total de tarefas avaliativas desafiadoras.",
        "Controle externo rígido, comparação pública de boletins e individualismo absoluto na resolução de problemas."
      ],
      correctIndex: 1,
      explanation: "Deci e Ryan demonstram transculturalmente que ambientes escolares que nutrem Autonomia (voz, sentido, escolha), Competência (desafios ótimos, feedback claro) e Pertencimento (vínculo e respeito) fomentam engajamento genuíno e internalização de valores."
    },
    {
      id: "esc-teoria-motivacao-escolar-12",
      difficulty: "medio",
      question: "Sobre a teoria das mentalidades ('fixa' vs. 'de crescimento' — Carol Dweck), qual cautela crítica a própria literatura educacional contemporânea enfatiza?",
      options: [
        "Que basta dizer 'se esforce mais' a qualquer aluno vulnerável para resolver desigualdades estruturais escolares.",
        "Que mentalidade de crescimento envolve estratégias, feedback e condições de suporte, não mero otimismo meritocrático.",
        "Que a inteligência é completamente estática após os 10 anos, tornando impossível qualquer aprendizagem estratégica.",
        "Que elogiar esforço ineficaz sem ensinar novas estratégias de estudo produz sempre melhora automática nas notas."
      ],
      correctIndex: 1,
      explanation: "A própria Carol Dweck alertou contra a 'falsa mentalidade de crescimento' (elogiar esforço vazio ou culpabilizar o estudante pobre): o conceito exige articular plasticidade da aprendizagem com ensino de estratégias eficazes, feedback formativo e condições materiais/pedagógicas reais."
    },
    {
      id: "esc-teoria-motivacao-escolar-13",
      difficulty: "dificil",
      question: "No clássico 'efeito de sobrejustificação' (undermining effect — Deci, Koestner & Ryan, 1999), o que costuma ocorrer quando se oferecem recompensas tangíveis esperadas e controladoras por uma tarefa que o aluno já apreciava?",
      options: [
        "A motivação intrínseca dobra permanentemente mesmo depois que a recompensa externa é completamente suspensa.",
        "O interesse intrínseco tende a cair após a retirada do prêmio, pois a pessoa reatribui sua ação ao controle externo.",
        "Recompensas informativas inesperadas e feedback verbal construtivo provocam a mesma queda drástica de interesse.",
        "O efeito ocorre exclusivamente em tarefas entediantes e repetitivas que o estudante jamais executaria por conta própria."
      ],
      correctIndex: 1,
      explanation: "A meta-análise de Deci, Koestner e Ryan (1999) mostrou que recompensas tangíveis esperadas e contingentes à execução percebidas como controladoras minam a motivação intrínseca (deslocam o lócus de causalidade para fora); já feedback informativo positivo a fortalece."
    },
    {
      id: "esc-teoria-motivacao-escolar-14",
      difficulty: "dificil",
      question: "No contínuo motivacional da Teoria da Autodeterminação (Deci & Ryan), nem toda motivação extrínseca é igualmente precária. Quais formas representam motivação extrínseca mais autônoma/internalizada?",
      options: [
        "Regulação externa pura (obedecer por medo de castigo) e desmotivação (ausência de intenção ou valor).",
        "Regulação identificada (reconhecer valor pessoal do estudo) e regulação integrada (alinhamento aos próprios valores).",
        "Regulação introjetada (estudar apenas por culpa interna ou pressão de ego) como nível máximo de autonomia.",
        "Exclusivamente a motivação intrínseca, pois toda forma extrínseca produz exatamente os mesmos efeitos negativos."
      ],
      correctIndex: 1,
      explanation: "Na TAD, o contínuo vai de Desmotivação → Regulação Externa → Introjetada (culpa/vergonha) → Identificada (valor pessoal: 'estudo estatística porque importa para minha formação') → Integrada → Intrínseca. Como nem toda tarefa escolar é divertida, promover regulação identificada é crucial."
    },
    {
      id: "esc-teoria-motivacao-escolar-15",
      difficulty: "dificil",
      question: "Um estudante deixa deliberadamente de estudar na véspera de uma prova difícil e anuncia aos colegas que 'nem abriu o caderno'. Na literatura motivacional, essa 'autossabotagem acadêmica' (self-handicapping) funciona para:",
      options: [
        "Maximizar o desempenho cognitivo na prova por meio da redução planejada da carga de memória de trabalho.",
        "Proteger a autoestima e a imagem de capacidade criando desculpa externa para eventual fracasso (e brilho extra se passar).",
        "Demonstrar motivação intrínseca elevada e domínio maduro de estratégias metacognitivas de autorregulação.",
        "Sinalizar desinteresse genuíno pela avaliação social dos pares, sendo independente do medo de parecer incapaz."
      ],
      correctIndex: 1,
      explanation: "Berglas e Jones (1978) e Martin Covington (Teoria da Autovalorização) explicam o self-handicapping: quando o aluno teme confirmar incapacidade (meta de desempenho-evitação), cria um obstáculo prévio ('não estudei') que protege seu valor pessoal caso fracasse — mas sabota a aprendizagem real."
    },
    {
      id: "esc-teoria-motivacao-escolar-16",
      difficulty: "dificil",
      question: "Ao planejar intervenções de Psicologia Escolar em autorregulação da aprendizagem (Zimmerman; Boruchovitch), por que apenas pedir ao estudante 'preste mais atenção e estude mais horas' é insuficiente?",
      options: [
        "Porque estratégias de estudo são características genéticas imutáveis que não respondem a ensino intencional.",
        "Porque autorregulação requer ensino explícito e modelado de estratégias cognitivas, metacognitivas e de gestão emocional.",
        "Porque a quantidade de tempo estudado não possui nenhuma relação com a compreensão de conteúdos escolares.",
        "Porque estudantes adolescentes já dominam espontaneamente técnicas eficazes como prática de recuperação e espaçamento."
      ],
      correctIndex: 1,
      explanation: "Evely Boruchovitch e Barry Zimmerman destacam que muitos estudantes recorrem a hábitos ineficazes (reler passivamente, grifar tudo) por nunca terem aprendido a aprender. Ensinar planejamento, autointerrogação, prática distribuída e manejo da ansiedade transforma o engajamento."
    },
    {
      id: "esc-teoria-motivacao-escolar-17",
      difficulty: "dificil",
      question: "Um professor elogia acertos rápidos com 'Você é muito inteligente!' e reage a erros dizendo 'Nem todo mundo tem dom para isso'. Segundo Mueller e Dweck (1998), qual efeito esse padrão tende a induzir?",
      options: [
        "Fortalece a mentalidade de crescimento, levando os alunos a escolherem problemas cada vez mais desafiadores.",
        "Reforça crença de inteligência fixa, medo de errar, evitação de desafios difíceis e queda de persistência após falhas.",
        "Aumenta exclusivamente a cooperação solidária entre estudantes com diferentes ritmos de aprendizagem escolar.",
        "Elimina a ansiedade avaliativa porque estudantes elogiados como inteligentes sentem segurança inabalável."
      ],
      correctIndex: 1,
      explanation: "Nos experimentos clássicos de Mueller e Dweck (1998), elogiar traço fixo ('você é inteligente') levou crianças a evitarem tarefas desafiadoras (para não perder o rótulo) e desabarem após um revés; já elogiar processo, estratégia e foco promoveu resiliência e interesse por desafios."
    },
    {
      id: "esc-teoria-motivacao-escolar-18",
      difficulty: "dificil",
      question: "Na perspectiva de uma Psicologia Escolar crítica e comprometida com direitos humanos (Maria Helena Souza Patto; CFP/CREPOP), por que articular motivação/autorregulação às condições institucionais e sociais é indispensável?",
      options: [
        "Porque teorias cognitivas sobre motivação e autorregulação são cientificamente falsas e devem ser banidas das escolas.",
        "Para evitar psicologizar o fracasso escolar, responsabilizando o aluno sozinho por exclusões, precariedade e práticas escolares.",
        "Para transferir toda a atuação do psicólogo escolar para a secretaria de assistência social fora da escola.",
        "Porque fatores individuais como estratégias de estudo e autoeficácia não exercem nenhum papel na aprendizagem real."
      ],
      correctIndex: 1,
      explanation: "Em diálogo com Maria Helena Souza Patto ('A Produção do Fracasso Escolar') e as Referências Técnicas do CREPOP (2019), compreender motivação e autorregulação de forma crítica evita culpabilizar o estudante ou sua família, intervindo simultaneamente nas relações pedagógicas, cultura escolar e garantia de direitos."
    }
  ];
})();
