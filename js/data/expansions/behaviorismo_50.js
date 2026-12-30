(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. CONDICIONAMENTO CLÁSSICO & OPERANTE (20 novas perguntas)
  // =========================================================================
  add("beh-teoria-condicionamento", [
    {
      id: "beh-teoria-condicionamento-e01",
      difficulty: "facil",
      question: "Nos experimentos pioneiros de Edward L. Thorndike (1898, 1911) com gatos em caixas-problema, os animais reduziam gradualmente o tempo para acionar a trava e alcançar o alimento. Qual princípio fundamental ele formulou a partir desses dados?",
      options: [
        "A Lei do Efeito, segundo a qual respostas seguidas de consequências satisfatórias tendem a se fortalecer.",
        "A Lei da Inibição Recíproca, pela qual respostas relaxantes anulam reflexos de sobressalto em cativeiro.",
        "A Lei da Contiguidade Pura, segundo a qual basta apresentar dois estímulos juntos sem qualquer recompensa.",
        "A Lei da Aprendizagem Latente, pela qual mapas mentais dispensam consequências para guiar a saída."
      ],
      correctIndex: 0,
      explanation: "Thorndike (1911) estabeleceu a Lei do Efeito ao observar que ações seguidas de estados satisfatórios tornam-se mais prováveis na mesma situação, lançando a base histórica do condicionamento operante de B. F. Skinner. A aprendizagem latente pertence a Tolman e a inibição recíproca a Wolpe."
    },
    {
      id: "beh-teoria-condicionamento-e02",
      difficulty: "facil",
      question: "Após um som (EC1) ser solidamente pareado com alimento (EI) e eliciar salivação, um experimentador passa a apresentar uma luz verde (EN) imediatamente antes do som, sem fornecer comida. Quando a luz sozinha passa a eliciar salivação, ocorre:",
      options: [
        "Extinção respondente acelerada pela ausência de estímulo incondicionado.",
        "Condicionamento de segunda ordem (ou de ordem superior) no paradigma pavloviano.",
        "Generalização primária de estímulos entre canais sensoriais idênticos.",
        "Reforçamento negativo operante mediado pela sinalização visual da comida."
      ],
      correctIndex: 1,
      explanation: "No condicionamento de ordem superior (Pavlov, 1927), um EC já bem estabelecido funciona de modo análogo a um EI para transferir poder eliciador a um novo estímulo neutro. Esse mecanismo explica como cadeias de estímulos cotidianos adquirem carga emocional sem contato direto com o evento original."
    },
    {
      id: "beh-teoria-condicionamento-e03",
      difficulty: "facil",
      question: "Uma mãe combina com o filho que ele poderá jogar futebol no quintal (atividade que ele procura espontaneamente com alta frequência) somente depois de concluir os exercícios de matemática (baixa frequência). Essa estratégia apoia-se no:",
      options: [
        "Efeito de bloqueio associativo descrito por Leon Kamin.",
        "Condicionamento respondente retrógrado de estímulos neutros.",
        "Princípio de Premack, usando comportamento mais provável como reforçador.",
        "Efeito de recuperação espontânea após pausa de desempenho."
      ],
      correctIndex: 2,
      explanation: "David Premack (1959, 1965) demonstrou que o reforçamento não reside apenas em objetos, mas na relação entre respostas: a oportunidade de engajar-se em um comportamento de alta probabilidade reforça um comportamento de menor probabilidade. É amplamente aplicado na educação e na clínica comportamental."
    },
    {
      id: "beh-teoria-condicionamento-e04",
      difficulty: "facil",
      question: "Horas depois de jantar um prato novo com frutos do mar, uma pessoa sofre intoxicação alimentar severa; nos anos seguintes, o simples aroma daquele prato lhe provoca náusea imediata, mesmo após um único episódio. Esse fenômeno é conhecido como:",
      options: [
        "Discriminação operante instalada por reforçamento intermitente.",
        "Inibição latente provocada por exposição prévia repetida ao alimento.",
        "Desamparo aprendido diante de estímulos gustativos imprevisíveis.",
        "Aversão gustativa condicionada (efeito Garcia), de rápida aquisição biológica."
      ],
      correctIndex: 3,
      explanation: "John Garcia e colaboradores (1966) demonstraram que a aversão condicionada ao sabor instala-se frequentemente em um único pareamento e suporta intervalos de horas entre o gosto (EC) e o mal-estar visceral (EI). Esse achado evidenciou a interação entre condicionamento clássico e seleção filogenética."
    },
    {
      id: "beh-teoria-condicionamento-e05",
      difficulty: "facil",
      question: "Em uma biblioteca universitária, atrasar a devolução de livros gera cobrança de taxa diária (reduzindo atrasos), enquanto falar alto na sala de leitura leva à suspensão do empréstimo domiciliar por uma semana (reduzindo conversas). Essas duas contingências são, respectivamente:",
      options: [
        "Punição positiva (acréscimo da taxa) e punição negativa (retirada do privilégio).",
        "Reforçamento negativo (evitar a taxa) e extinção operante (suspensão da leitura).",
        "Punição negativa (perda de dinheiro) e reforçamento positivo (acesso futuro).",
        "Condicionamento respondente aversivo e discriminação de estímulos auditivos."
      ],
      correctIndex: 0,
      explanation: "Na classificação operante de Skinner (1953), apresentar um estímulo aversivo contingente à resposta que diminui sua frequência é punição positiva, enquanto retirar um estímulo reforçador (privilégio de empréstimo) diminuindo a frequência é punição negativa. Ambas reduzem a probabilidade futura da resposta, diferindo na operação de adição ou subtração."
    },
    {
      id: "beh-teoria-condicionamento-e06",
      difficulty: "facil",
      question: "Ao comparar o aprendizado de duas turmas sob o mesmo elogio, a turma que recebe feedback logo após cada acerto evolui muito mais depressa do que a turma que só recebe retorno duas semanas depois. Qual propriedade do condicionamento operante explica essa diferença?",
      options: [
        "A generalização de estímulos independe da relação temporal entre resposta e consequência.",
        "A imediatidade (contiguidade temporal) amplifica o poder fortalecedor do reforçador.",
        "O atraso prolongado converte automaticamente todo reforçador condicionado em primário.",
        "A punição negativa atua mais intensamente quando o feedback positivo é entregue depressa."
      ],
      correctIndex: 1,
      explanation: "Skinner (1953) e a análise experimental do comportamento demonstraram que quanto menor o atraso entre a emissão da resposta e a consequência, maior é o efeito fortalecedor do reforço. Atrasos longos permitem que outras respostas intermediárias sejam acidentalmente reforçadas, enfraquecendo a ligação com a resposta-alvo."
    },
    {
      id: "beh-teoria-condicionamento-e07",
      difficulty: "facil",
      question: "Uma criança sente medo condicionado ao ouvir o ruído do motor da cadeira odontológica; o dentista passa a associar esse som gradualmente a músicas prediletas e brincadeiras prazerosas, até que a tensão diminua. No condicionamento clássico, esse procedimento denomina-se:",
      options: [
        "Recuperação espontânea do reflexo defensivo infantil.",
        "Punição positiva do comportamento de choro em consultório.",
        "Contracondicionamento respondente por pareamento com estímulo apetitivo.",
        "Extinção operante por retirada do reforçador tangível."
      ],
      correctIndex: 2,
      explanation: "No contracondicionamento respondente (inaugurado nos estudos clássicos de Mary Cover Jones, 1924, sobre o caso Peter), um EC que elicia medo é pareado sistematicamente com um estímulo eliciador de respostas agradáveis e incompatíveis com a ansiedade, substituindo a reação condicionada anterior."
    },
    {
      id: "beh-teoria-condicionamento-e08",
      difficulty: "medio",
      question: "Robert Rescorla (1968, 1988) comparou dois grupos de ratos que receberam exatamente o mesmo número de pareamentos entre um som e um choque, mas um grupo também recebia choques frequentes na ausência do som; apenas o outro grupo desenvolveu medo forte ao som. Essa descoberta provou que o condicionamento clássico depende fundamentalmente de:",
      options: [
        "Mera contiguidade temporal entre som e choque, sem influência dos eventos fora do pareamento.",
        "Intensidade absoluta do estímulo neutro independentemente de sua correlação com o choque.",
        "Reforçamento operante primário mediado por respostas voluntárias de fuga durante o som.",
        "Contingência estatística e valor preditivo do EC em relação à probabilidade do EI."
      ],
      correctIndex: 3,
      explanation: "Rescorla (1968, 1988) revolucionou o estudo do condicionamento pavloviano ao mostrar que a contiguidade temporal sozinha não basta: o organismo detecta a relação contingente (se P(EI|EC) > P(EI|sem EC)). Quando o EI ocorre com igual frequência na ausência do EC, o som perde valor informativo e não gera condicionamento excitatório."
    },
    {
      id: "beh-teoria-condicionamento-e09",
      difficulty: "medio",
      question: "No experimento clássico de Leon Kamin (1969), um som é primeiro pareado a um choque até produzir forte medo condicionado; na fase seguinte, apresenta-se o som junto com uma luz seguidos do mesmo choque. Ao testar a luz sozinha, o animal quase não exibe medo. Esse fenômeno denomina-se:",
      options: [
        "Efeito de bloqueio, pois o EC prévio já predizia totalmente o EI, tornando a luz redundante.",
        "Condicionamento de segunda ordem, no qual a luz absorve integralmente a força do som.",
        "Generalização cruzada, na qual estímulos visuais anulam a resposta a estímulos auditivos.",
        "Recuperação espontânea da inibição produzida na fase inicial de habituação ao choque."
      ],
      correctIndex: 0,
      explanation: "O efeito de bloqueio (Kamin, 1969) demonstrou que o pareamento contíguo da luz com o choque não produz aprendizagem quando o choque já é perfeitamente previsto pelo som. Sem 'surpresa' ou erro de predição, o novo estímulo redundante não adquire força associativa."
    },
    {
      id: "beh-teoria-condicionamento-e10",
      difficulty: "medio",
      question: "Se um estímulo neutro (como uma luz piscante) é apresentado repetidas vezes isoladamente sem qualquer consequência biológica, torna-se muito mais difícil e lento condicioná-lo depois como sinalizador de alimento ou choque. Na literatura pavloviana (Lubow & Moore, 1959), esse efeito é chamado de:",
      options: [
        "Sombreamento sensorial por competição entre dois estímulos simultâneos.",
        "Inibição latente, pela pré-exposição não reforçada reduzir a associabilidade do estímulo.",
        "Extinção operante secundária de respostas exploratórias diante da luz.",
        "Contracondicionamento aversivo instalado durante a linha de base inicial."
      ],
      correctIndex: 1,
      explanation: "Na inibição latente (Lubow & Moore, 1959), a exposição prévia a um estímulo irrelevante leva o organismo a diminuir a atenção ou associabilidade dedicada a ele, retardando a aquisição futura de uma RC quando esse estímulo passa a ser pareado com um EI."
    },
    {
      id: "beh-teoria-condicionamento-e11",
      difficulty: "medio",
      question: "Em um treino respondente, um alarme estridente e uma pequena luz fraca são sempre apresentados juntos antes de um jato de ar no olho. Nos testes isolados, o alarme elicia piscar intenso, enquanto a luz fraca praticamente não elicia resposta. Esse fenômeno de competição de estímulos é o:",
      options: [
        "Pré-condicionamento sensorial entre canais auditivos e visuais.",
        "Efeito de bloqueio derivado de treino prévio isolado do alarme.",
        "Sombreamento (overshadowing), no qual o estímulo mais saliente domina o condicionamento.",
        "Gradiente de discriminação operante entre reforçadores distintos."
      ],
      correctIndex: 2,
      explanation: "No sombreamento (Pavlov, 1927; Rescorla & Wagner, 1972), dois estímulos novos são apresentados em composto desde o início, mas o mais saliente ou intenso captura quase toda a força associativa, 'ofuscando' o mais fraco. Difere do bloqueio porque não houve fase prévia isolada com o estímulo dominante."
    },
    {
      id: "beh-teoria-condicionamento-e12",
      difficulty: "medio",
      question: "Nos estudos clássicos de Guttman e Kalish (1956), pombos treinados a bicar um disco iluminado com luz de 580 nm (amarelo) foram depois testados com cores vizinhas em extinção, exibindo taxas máximas em 580 nm e queda progressiva conforme a cor se afastava. A curva obtida ilustra:",
      options: [
        "Um padrão em festão característico do esquema de intervalo fixo.",
        "A extinção completa e imediata de respostas operantes diante de cores novas.",
        "A inibição latente de comprimentos de onda nunca pareados com alimento.",
        "Um gradiente de generalização operante controlado pela semelhança física ao Sd."
      ],
      correctIndex: 3,
      explanation: "O gradiente de generalização (Guttman & Kalish, 1956; Catania, 1998) mostra o grau de controle exercido por uma dimensão física do estímulo discriminativo: curvas pontiagudas indicam discriminação refinada, enquanto curvas achatadas indicam ampla generalização."
    },
    {
      id: "beh-teoria-condicionamento-e13",
      difficulty: "medio",
      question: "Na fase 1 de um experimento, uma luz e um som são pareados repetidamente sem qualquer EI; na fase 2, apenas o som é pareado a um choque até eliciar medo; na fase 3, apresenta-se a luz sozinha e ela também elicia medo, embora nunca tenha sido pareada ao choque. Esse fenômeno é o:",
      options: [
        "Pré-condicionamento sensorial, demonstrando associação prévia entre estímulos neutros.",
        "Condicionamento de segunda ordem clássico, pois o choque foi apresentado na fase 1.",
        "Reforçamento condicionado generalizado de respostas operantes defensivas.",
        "Efeito Garcia de preparação biológica entre estímulos visuais e auditivos."
      ],
      correctIndex: 0,
      explanation: "No pré-condicionamento sensorial (Brogden, 1939), dois estímulos neutros (S1 e S2) formam associação entre si antes que S2 receba significado emocional pelo pareamento com o EI; depois, S1 evoca a RC indiretamente. Difere da segunda ordem pela ordem das fases."
    },
    {
      id: "beh-teoria-condicionamento-e14",
      difficulty: "medio",
      question: "Ao revisar experimentalmente os parâmetros da punição operante, Azrin e Holz (1966) identificaram variáveis que determinam sua eficácia supressiva e seus limites. Qual afirmação sintetiza corretamente esses achados?",
      options: [
        "Punições atrasadas e esporádicas produzem supressão mais estável do que consequências imediatas.",
        "A supressão é maior quando há imediatidade, consistência e uma resposta alternativa reforçada.",
        "Aumentar gradualmente a intensidade da punição evita qualquer habituação ao estímulo aversivo.",
        "A punição elimina permanentemente o comportamento mesmo quando o reforçador mantenedor persiste."
      ],
      correctIndex: 1,
      explanation: "Azrin e Holz (1966) mostraram que a eficácia supressiva da punição depende de contingência imediata, consistência (não intermitência) e, sobretudo, da oferta de um comportamento alternativo para obter o reforço — caso contrário, o organismo persiste sob conflito ou recorre à esquiva e ao contracontrole."
    },
    {
      id: "beh-teoria-condicionamento-e15",
      difficulty: "dificil",
      question: "No modelo matemático de Rescorla e Wagner (1972), a mudança na força associativa de um EC em cada tentativa depende da discrepância entre o máximo suportado pelo EI e a força combinada já predita pelos estímulos presentes (lambda menos V). Qual é o núcleo conceitual dessa equação?",
      options: [
        "O condicionamento cresce indefinidamente a cada tentativa, sem nunca atingir uma assíntota.",
        "A aprendizagem depende exclusivamente da repetição mecânica, sem qualquer papel para surpresa.",
        "O aprendizado é movido pelo erro de predição: quanto mais surpreendente o EI, maior o ganho.",
        "Estímulos presentes simultaneamente aprendem de forma totalmente independente uns dos outros."
      ],
      correctIndex: 2,
      explanation: "O modelo Rescorla-Wagner (1972) formalizou a aprendizagem associativa por erro de predição: quando o EI já é plenamente previsto pela soma das forças associativas presentes (V aproxima-se de lambda), o ganho associativo zera — explicando com elegância tanto a curva de aquisição quanto o bloqueio e o sombreamento."
    },
    {
      id: "beh-teoria-condicionamento-e16",
      difficulty: "dificil",
      question: "Shepard Siegel (1975, 2005) demonstrou que usuários crônicos de opioides desenvolvem tolerância maior no ambiente habitual de consumo e correm alto risco de overdose ao ingerir a mesma dose em local desconhecido. Qual mecanismo pavloviano explica esse achado?",
      options: [
        "Extinção operante da busca pela substância quando os estímulos discriminativos são trocados.",
        "Generalização excessiva dos efeitos sedativos da substância para ambientes neutros novos.",
        "Punição positiva exercida pelo contexto novo sobre a absorção fisiológica do fármaco.",
        "Respostas condicionadas compensatórias eliciadas pelas pistas habituais falham no ambiente novo."
      ],
      correctIndex: 3,
      explanation: "No modelo de tolerância condicionada de Siegel (1975, 2005), pistas ambientais pareadas à droga tornam-se ECs que eliciam respostas fisiológicas compensatórias (opostas ao efeito da droga) para preservar a homeostase. Em um ambiente novo, sem essas pistas, a defesa antecipatória não ocorre e a mesma dose pode ser letal."
    },
    {
      id: "beh-teoria-condicionamento-e17",
      difficulty: "dificil",
      question: "Nos experimentos de Seligman e Maier (1967), cães expostos previamente a choques incontroláveis posteriormente deixavam de saltar uma barreira baixa para escapar de choques perfeitamente evitáveis, ao contrário de cães com histórico de controle. Esse fenômeno denomina-se:",
      options: [
        "Desamparo aprendido, resultante da aprendizagem de independência entre respostas e aversivos.",
        "Reforçamento negativo bem-sucedido por habituação rápida ao estímulo elétrico.",
        "Extinção respondente completa do medo eliciado pelo compartimento experimental.",
        "Discriminação operante refinada entre estímulos sinalizadores de fuga e esquiva."
      ],
      correctIndex: 0,
      explanation: "Seligman e Maier (1967) mostraram que a incontrolabilidade prévia produz déficits motivacionais, cognitivos/associativos e emocionais — o desamparo aprendido — ilustrando os danos profundos do controle aversivo inescapável sobre a emissão futura de respostas operantes de fuga."
    },
    {
      id: "beh-teoria-condicionamento-e18",
      difficulty: "dificil",
      question: "No condicionamento inibitório pavloviano, um estímulo (EC-) é pareado em composto com um excitador (EC+) sem que o EI ocorra, passando a sinalizar ausência garantida de perigo ou alimento. Quais dois testes experimentais (Rescorla, 1969) comprovam que o EC- tornou-se um inibidor genuíno?",
      options: [
        "Teste de recuperação espontânea e teste de reforçamento contínuo em razão fixa.",
        "Teste de somação (reduz a RC de outro EC+) e teste de retardo da aquisição excitatória.",
        "Teste de sombreamento sensorial e teste de generalização primária em extinção.",
        "Teste de reversão de preferências e teste de pré-condicionamento sensorial simples."
      ],
      correctIndex: 1,
      explanation: "Rescorla (1969) estabeleceu os testes de somação e retardo como padrão-ouro para comprovar inibição condicionada real (e não mera falta de atenção): um EC- verdadeiro tanto atenua a resposta eliciada por outro excitador quanto exige mais pareamentos para depois se tornar excitador."
    },
    {
      id: "beh-teoria-condicionamento-e19",
      difficulty: "dificil",
      question: "Ao revisar evidências como o efeito Garcia e os achados de Breland e Breland sobre 'deriva instintiva', Martin Seligman (1970) criticou o pressuposto de equipotencialidade do condicionamento clássico inicial propondo o conceito de:",
      options: [
        "Determinismo ambiental absoluto, pelo qual qualquer estímulo associa-se igualmente a qualquer EI.",
        "Generalização infinita, pela qual espécies distintas partilham idênticos gradientes perceptivos.",
        "Preparação biológica, segundo a qual a evolução facilita certas associações relevantes à espécie.",
        "Equivalência funcional absoluta, segundo a qual contingências operantes anulam a filogênese."
      ],
      correctIndex: 2,
      explanation: "Seligman (1970) propôs um contínuo de preparação biológica (preparado, não preparado e contrapreparado): ratos associam sabor a náusea e sinais audiovisuais a choque muito mais facilmente do que o inverso, integrando aprendizagem individual às restrições da seleção natural (Skinner, 1981)."
    },
    {
      id: "beh-teoria-condicionamento-e20",
      difficulty: "dificil",
      question: "Timberlake e Allison (1974) formularam a Teoria da Privação de Resposta para aprimorar o Princípio de Premack, demonstrando que mesmo uma atividade de baixa probabilidade basal pode reforçar uma de alta probabilidade sob qual condição?",
      options: [
        "Quando a atividade de alta probabilidade passa por extinção respondente prévia em laboratório.",
        "Quando ambas as atividades recebem reforçadores primários alimentares em razão variável.",
        "Quando o experimentador elimina qualquer restrição de acesso livre a todas as atividades.",
        "Quando a contingência restringe o acesso à atividade reforçadora abaixo de sua linha de base livre."
      ],
      correctIndex: 3,
      explanation: "Timberlake e Allison (1974) mostraram que o determinante do reforçamento não é apenas qual atividade ocorre mais em linha de base livre, mas o desequilíbrio criado pela contingência: privar qualquer atividade abaixo de seu ponto de saciação livre (ponto de deleite) torna o acesso a ela reforçador."
    }
  ]);

  // =========================================================================
  // 2. ANÁLISE FUNCIONAL & ESQUEMAS DE REFORÇO (20 novas perguntas)
  // =========================================================================
  add("beh-teoria-funcional", [
    {
      id: "beh-teoria-funcional-e01",
      difficulty: "facil",
      question: "Na prática analítico-comportamental, qual diferença metodológica separa uma avaliação funcional descritiva (registro ABC em ambiente natural) de uma análise funcional experimental (Iwata et al., 1994)?",
      options: [
        "A descritiva manipula deliberadamente variáveis ambientais; a experimental apenas entrevista familiares.",
        "A descritiva observa correlações no cotidiano; a experimental manipula antecedentes e consequências para testar causalidade.",
        "A descritiva aplica-se apenas a comportamentos verbais; a experimental aplica-se apenas a reflexos inatos.",
        "A descritiva dispensa observar o comportamento-alvo; a experimental dispensa qualquer registro quantitativo."
      ],
      correctIndex: 1,
      explanation: "Na avaliação descritiva (Cooper et al., 2020), observam-se eventos antecedentes e consequentes em ambiente natural para gerar hipóteses correlacionais. Já a análise funcional experimental (Iwata et al., 1994) manipula sistematicamente condições-teste e controle para demonstrar causalidade funcional."
    },
    {
      id: "beh-teoria-funcional-e02",
      difficulty: "facil",
      question: "Ao ensinar uma criança a amarrar o cadarço, a terapeuta realiza todos os passos iniciais e deixa apenas o último puxão do laço para a criança completar e receber imediatamente o reforçador terminal; após domínio, transfere gradualmente os passos anteriores. Esse procedimento denomina-se:",
      options: [
        "Modelagem por aproximações sucessivas de uma única resposta elementar.",
        "Encadeamento direto (forward chaining), iniciado sempre pelo primeiro passo.",
        "Encadeamento reverso (backward chaining), assegurando contato imediato com o reforçador final.",
        "Extinção operante diferencial dos elos iniciais da cadeia comportamental."
      ],
      correctIndex: 2,
      explanation: "No encadeamento reverso (Cooper et al., 2020; Martin & Pear, 2019), o aprendiz executa primeiro o elo final da cadeia e entra imediatamente em contato com o reforçador terminal (sapato pronto/sair para brincar), o que aumenta a motivação e acelera a aquisição dos passos anteriores."
    },
    {
      id: "beh-teoria-funcional-e03",
      difficulty: "facil",
      question: "Em um experimento clássico de B. F. Skinner (1948), pombos recebiam alimento a cada 15 segundos independentemente do que estivessem fazendo (esquema de Tempo Fixo — TF 15s) e passaram a repetir giros ou movimentos de cabeça idiossincráticos. Esse fenômeno ilustra o:",
      options: [
        "Controle discriminativo rigoroso mantido por esquemas de razão variável.",
        "Encadeamento comportamental planejado por reforçadores condicionados.",
        "Efeito do reforçamento parcial sob privação prolongada de alimento.",
        "Comportamento supersticioso gerado por reforçamento acidental (não contingente)."
      ],
      correctIndex: 3,
      explanation: "Skinner (1948) demonstrou que o reforçamento não contingente em esquema de Tempo Fixo (TF) pode fortalecer acidentalmente qualquer resposta que estivesse ocorrendo por acaso no instante da entrega do alimento, originando o comportamento supersticioso por contiguidade adventícia."
    },
    {
      id: "beh-teoria-funcional-e04",
      difficulty: "facil",
      question: "Um estudante faz perguntas pertinentes em aula, mas em taxa tão frenética (a cada 30 segundos) que impede o andamento da turma; o professor passa a reforçar suas perguntas somente quando transcorrem ao menos cinco minutos desde a pergunta anterior. Esse esquema é denominado:",
      options: [
        "Reforçamento Diferencial de Baixas Taxas (DRL), voltado a reduzir a frequência sem eliminar a resposta.",
        "Reforçamento Diferencial de Altas Taxas (DRH), voltado a acelerar respostas lentas.",
        "Extinção operante total, voltada a levar as perguntas do estudante à frequência zero.",
        "Esquema de Razão Fixa (RF), exigindo um número elevado de perguntas para cada elogio."
      ],
      correctIndex: 0,
      explanation: "No DRL (Ferster & Skinner, 1957; Cooper et al., 2020), o comportamento em si é desejável, mas ocorre em excesso; reforça-se a resposta apenas quando emitida após um intervalo mínimo entre respostas (IRT) ou abaixo de um teto por sessão, reduzindo a taxa de forma suave."
    },
    {
      id: "beh-teoria-funcional-e05",
      difficulty: "facil",
      question: "Em um esquema de Reforçamento Diferencial de Outros Comportamentos (DRO) com intervalo de 10 minutos, qual critério determina a entrega do reforçador ao final do período?",
      options: [
        "O indivíduo emitir uma única resposta topograficamente incompatível pré-especificada.",
        "O comportamento-problema específico não ocorrer durante o intervalo estipulado.",
        "O indivíduo completar um número fixo de tarefas acadêmicas sem pausas.",
        "O comportamento-problema ocorrer em taxa mais alta do que na linha de base."
      ],
      correctIndex: 1,
      explanation: "No DRO (frequentemente chamado de reforçamento diferencial de taxa zero; Cooper et al., 2020), o reforçador é entregue contingente à omissão do comportamento-alvo durante um período definido. Como reforça qualquer outro comportamento ausente o problema, requer cuidado para não reforçar acidentalmente outras condutas inadequadas."
    },
    {
      id: "beh-teoria-funcional-e06",
      difficulty: "facil",
      question: "Para ensinar uma criança a discriminar as letras 'b' e 'd', a professora inicialmente destaca a letra correta com cor vibrante e tamanho maior e, ao longo das tentativas bem-sucedidas, reduz gradualmente a cor e o tamanho até ambas ficarem idênticas em preto. Esse procedimento chama-se:",
      options: [
        "Explosão de extinção operante por retirada súbita de dicas.",
        "Modelagem motora por aproximações sucessivas da caligrafia.",
        "Esvanecimento de estímulos (stimulus fading), transferindo o controle para o estímulo natural.",
        "Reforçamento intermitente em esquema de intervalo variável."
      ],
      correctIndex: 2,
      explanation: "Demonstrado classicamente por Herbert Terrace (1963) na aprendizagem sem erros, o esvanecimento (fading) modifica gradualmente uma dimensão física de um estímulo auxiliar até que o estímulo natural assuma o controle discriminativo com mínimo índice de erro."
    },
    {
      id: "beh-teoria-funcional-e07",
      difficulty: "facil",
      question: "Um terapeuta passa abruptamente um esquema de Razão Fixa de RF 2 para RF 40 na mesma sessão; o aprendiz para de responder, exibe pausas extensas e demonstra sinais de frustração. Na análise de esquemas de reforço, esse colapso de desempenho denomina-se:",
      options: [
        "Padrão em festão (scallop) típico de prazos temporais regulares.",
        "Generalização excessiva entre estímulos discriminativos semelhantes.",
        "Saciação motivacional provocada por excesso de reforçadores.",
        "Tensão da razão (ratio strain), causada pelo aumento súbito demais da exigência."
      ],
      correctIndex: 3,
      explanation: "A tensão da razão (ratio strain; Ferster & Skinner, 1957; Cooper et al., 2020) ocorre quando o afinamento (thinning) de um esquema de razão é rápido demais: o custo de resposta supera abruptamente a história de reforçamento, gerando pausas prolongadas, esquiva e interrupção do responder."
    },
    {
      id: "beh-teoria-funcional-e08",
      difficulty: "medio",
      question: "Além da explosão inicial de frequência e intensidade, quais outros efeitos colaterais típicos da extinção operante devem ser previstos pelo analista do comportamento ao suspender o reforço mantenedor?",
      options: [
        "Aumento da variabilidade topográfica, reações emocionais ou agressivas e recuperação espontânea.",
        "Eliminação imediata e irreversível da resposta logo na primeira tentativa sem reforçamento.",
        "Redução automática de todas as operações motivadoras ligadas ao reforçador suspenso.",
        "Substituição espontânea do comportamento extinto por um operante verbal complexo."
      ],
      correctIndex: 0,
      explanation: "Skinner (1953) e Lerman & Iwata (1995) mostraram que a extinção operante raramente gera queda linear limpa: ela evoca variabilidade comportamental (útil para modelagem), agressão induzida por extinção (Azrin et al., 1966) e recuperação espontânea após intervalos sem sessão."
    },
    {
      id: "beh-teoria-funcional-e09",
      difficulty: "medio",
      question: "Uma criança aprendeu a pedir atenção entregando um cartão (R2), substituindo o antigo comportamento de jogar objetos (R1), que havia desaparecido. Dias depois, em uma nova sala onde ninguém responde ao cartão (extinção de R2), ela volta repentinamente a jogar objetos (R1). Esse fenômeno denomina-se:",
      options: [
        "Generalização de estímulos entre contextos físicos semelhantes.",
        "Ressurgência comportamental, com retorno de resposta antiga diante da extinção da atual.",
        "Condicionamento de segunda ordem dos objetos lançados em sala.",
        "Contraste comportamental negativo provocado pelo esquema múltiplo."
      ],
      correctIndex: 1,
      explanation: "A ressurgência (Epstein, 1983; Lattal & Wacker, 2015) ocorre quando um comportamento recentemente reforçado entra em extinção ou piora de reforço e reaparece uma resposta historicamente reforçada antes dele. É um mecanismo central na análise clínica de recaídas."
    },
    {
      id: "beh-teoria-funcional-e10",
      difficulty: "medio",
      question: "Richard Herrnstein (1961, 1970) estudou organismos diante de duas alternativas disponíveis ao mesmo tempo (esquemas concorrentes VI-VI) e formulou a Lei da Igualação (Matching Law). O que essa lei prediz?",
      options: [
        "O organismo aloca 100% de suas respostas exclusivamente à alternativa de menor esforço.",
        "A taxa de resposta permanece idêntica nas duas opções independentemente dos reforços.",
        "A proporção de respostas emitidas em cada alternativa tende a igualar a proporção de reforços obtidos nela.",
        "Esquemas concorrentes eliminam o efeito da magnitude e da imediatidade do reforçador."
      ],
      correctIndex: 2,
      explanation: "A Lei da Igualação de Herrnstein (1961) demonstra que o comportamento de escolha é sensível ao contexto relativo de reforçamento (B1/(B1+B2) = R1/(R1+R2)): para reduzir uma resposta-problema, não basta olhar só para ela, mas também enriquecer o reforçamento de respostas concorrentes."
    },
    {
      id: "beh-teoria-funcional-e11",
      difficulty: "medio",
      question: "Nos esquemas compostos estudados por Ferster e Skinner (1957), qual característica diferencia exatamente um esquema múltiplo (multiple schedule) de um esquema misto (mixed schedule)?",
      options: [
        "No múltiplo os componentes ocorrem simultaneamente; no misto ocorrem em sucessão.",
        "No múltiplo só se usam esquemas de razão; no misto combinam-se razão e intervalo.",
        "No múltiplo não há reforçadores primários; no misto apenas reforçadores primários operam.",
        "No múltiplo cada componente é sinalizado por um Sd distinto; no misto não há estímulos distintos."
      ],
      correctIndex: 3,
      explanation: "Em ambos os esquemas (Ferster & Skinner, 1957), dois ou mais esquemas básicos alternam-se sucessivamente com reforçamento independente em cada um. No esquema múltiplo, cada componente tem seu próprio Sd (permitindo controle discriminativo distinto); no misto, a transição não é sinalizada."
    },
    {
      id: "beh-teoria-funcional-e12",
      difficulty: "medio",
      question: "Na revisão conceitual proposta por Laraway, Snycerski, Michael e Poling (2003), toda Operação Motivadora (OM) exerce simultaneamente dois efeitos distintos sobre o comportamento operante. Quais são eles?",
      options: [
        "Um efeito alterador de valor do reforçador e um efeito alterador de comportamento (evocativo ou abativo).",
        "Um efeito eliciador respondente incondicionado e um efeito punitivo sobre respostas concorrentes.",
        "Um efeito de discriminação da disponibilidade do reforço e um efeito de extinção respondente.",
        "Um efeito de saturação sensorial permanente e um efeito de transferência de controle de estímulos."
      ],
      correctIndex: 0,
      explanation: "Laraway et al. (2003) consolidaram o termo Operação Motivadora (englobando OE e OA) com dois efeitos simultâneos: o efeito alterador de valor (aumenta ou diminui a eficácia de uma consequência como reforçador) e o efeito alterador de comportamento (evoca ou abate respostas historicamente ligadas a essa consequência)."
    },
    {
      id: "beh-teoria-funcional-e13",
      difficulty: "medio",
      question: "Durante a modelagem (shaping) da duração de permanência sentada de um aprendiz — passando gradualmente de 1 minuto para 3, 6 e 10 minutos — qual par de processos opera em conjunto a cada avanço de critério?",
      options: [
        "Punição positiva das falhas e condicionamento clássico de segunda ordem.",
        "Reforçamento diferencial da nova aproximação e extinção das aproximações anteriores.",
        "Esquema de tempo fixo não contingente e saciação progressiva do reforçador.",
        "Inibição latente do comportamento inicial e recuperação espontânea planejada."
      ],
      correctIndex: 1,
      explanation: "A modelagem (Skinner, 1953; Cooper et al., 2020) combina continuamente reforçamento diferencial de variações mais próximas da meta (aqui, na dimensão duração) e colocação em extinção do critério anterior, gerando variabilidade direcionada até o comportamento final."
    },
    {
      id: "beh-teoria-funcional-e14",
      difficulty: "medio",
      question: "Em um esquema de Intervalo Variável com espera limitada (limited hold) de 5 segundos (IV 60s / LH 5s), o que ocorre se o organismo demorar mais de 5 segundos para responder após o reforçador ficar disponível?",
      options: [
        "O reforçador acumula-se em dobro para a tentativa seguinte sem perda alguma.",
        "O esquema converte-se automaticamente em reforçamento contínuo (CRF).",
        "A oportunidade daquele reforçador é perdida, o que tende a elevar a taxa de respostas.",
        "A resposta passa a ser punida positivamente até o próximo intervalo iniciar."
      ],
      correctIndex: 2,
      explanation: "A restrição de espera limitada (limited hold; Ferster & Skinner, 1957) impõe uma janela temporal curta após a disponibilidade do reforço (como pegar um ônibus que só espera 1 minuto no ponto). Perder o reforçador por atraso aumenta a atenção e eleva a taxa de resposta no esquema de intervalo."
    },
    {
      id: "beh-teoria-funcional-e15",
      difficulty: "dificil",
      question: "Uma pessoa precisa abrir um armário trancado para pegar seu caderno; ao deparar-se com o cadeado fechado, a chave — antes irrelevante — torna-se imediatamente um reforçador potente e evoca respostas de procurá-la. Na taxonomia de Jack Michael (1993), o cadeado fechado atuou como:",
      options: [
        "Operação Motivadora Incondicionada (UMO) de base puramente fisiológica.",
        "Estímulo delta (S-delta) que suprime qualquer resposta voltada ao armário.",
        "Operação Motivadora Condicionada Substituta (CMO-S) pareada à fome.",
        "Operação Motivadora Condicionada Transitiva (CMO-T), estabelecendo o valor da chave."
      ],
      correctIndex: 3,
      explanation: "Na classificação de Jack Michael (1993, 2007), a CMO-T (transitiva) ocorre quando uma condição ambiental torna outro estímulo momentaneamente valioso como reforçador (a chave só vale porque o cadeado bloqueia o acesso) e evoca comportamentos que historicamente produziram esse item."
    },
    {
      id: "beh-teoria-funcional-e16",
      difficulty: "dificil",
      question: "Sempre que um supervisor entra na sala franzindo a testa, costuma iniciar críticas severas; com o tempo, apenas vê-lo franzir a testa estabelece sua saída da sala como reforçador negativo potente e evoca comportamentos de fuga do funcionário. Segundo Jack Michael (1993), a expressão facial funciona como:",
      options: [
        "Operação Motivadora Condicionada Reflexiva (CMO-R), que sinaliza piora e estabelece sua própria remoção como reforço.",
        "Operação Motivadora Condicionada Transitiva (CMO-T), que aumenta o valor de um segundo objeto.",
        "Operação Abolidora Incondicionada (UAO), que reduz o valor de todos os reforçadores sociais.",
        "Estímulo discriminativo apetitivo (Sd) para reforçamento positivo contínuo de trabalho."
      ],
      correctIndex: 0,
      explanation: "Para Michael (1993), a CMO-R (reflexiva) é um estímulo sistematicamente correlacionado com alguma forma de piora ambiental (ex.: início de demandas aversivas ou críticas); ela estabelece a própria remoção/interrupção como reforçador negativo e evoca fuga ou esquiva."
    },
    {
      id: "beh-teoria-funcional-e17",
      difficulty: "dificil",
      question: "Um trabalhador costuma almoçar sempre às 12h30 quando está com muita fome; certo dia, mesmo tendo feito um lanche reforçado às 11h, basta olhar o relógio marcando 12h30 para aumentar o valor reforçador da comida e evocar a busca pelo restaurante. Na análise de Jack Michael (1993), o horário no relógio opera como:",
      options: [
        "Operação Motivadora Condicionada Reflexiva (CMO-R) de sinalização aversiva.",
        "Operação Motivadora Condicionada Substituta (CMO-S), por pareamento prévio com outra OM.",
        "Esquema de Razão Fixa (RF) controlado pelo número de horas trabalhadas.",
        "Efeito de contraste comportamental positivo entre dois esquemas de intervalo."
      ],
      correctIndex: 1,
      explanation: "A CMO-S (substituta ou surrogate; Michael, 1993) é um estímulo inicialmente neutro pareado temporalmente com outra OM (neste caso, privação alimentar); após o pareamento, adquire efeitos alteradores de valor e evocativos semelhantes aos da OM original."
    },
    {
      id: "beh-teoria-funcional-e18",
      difficulty: "dificil",
      question: "Nos estudos de George Reynolds (1961) com esquema múltiplo VI 3min (luz vermelha) / VI 3min (luz verde), quando o componente da luz verde foi alterado para extinção, a taxa de resposta diante da luz vermelha aumentou marcadamente, embora suas próprias contingências não tivessem mudado. Esse fenômeno é o:",
      options: [
        "Desamparo aprendido transferido entre contextos discriminativos distintos.",
        "Efeito de tensão da razão provocado pelo aumento do esforço no componente verde.",
        "Contraste comportamental positivo, revelando interdependência entre contextos de reforço.",
        "Gradiente de generalização operante produzido pela semelhança entre as cores."
      ],
      correctIndex: 2,
      explanation: "No contraste comportamental positivo (Reynolds, 1961; Catania, 1998), a piora nas condições de reforçamento em um contexto (extinção no componente B) provoca elevação na taxa de resposta em outro contexto mantido constante (componente A) — achado fundamental na clínica quando se reduz um comportamento em casa e ele aumenta na escola."
    },
    {
      id: "beh-teoria-funcional-e19",
      difficulty: "dificil",
      question: "Na Teoria do Momento Comportamental proposta por John A. Nevin (1992, 2000), duas propriedades distintas do operante — taxa de resposta e resistência à mudança frente a disruptores — são controladas por relações diferentes. Quais são elas?",
      options: [
        "Ambas dependem exclusivamente da intensidade física da resposta motora emitida.",
        "A taxa depende apenas da filogênese; a resistência à mudança depende apenas de regras verbais.",
        "A taxa depende do reforçamento não contingente; a resistência depende apenas da punição prévia.",
        "A taxa depende da contingência resposta-reforço; a resistência depende da densidade geral de reforço no contexto."
      ],
      correctIndex: 3,
      explanation: "Nevin (1992, 2000) mostrou que, analogamente à mecânica newtoniana (velocidade vs. massa), a taxa de resposta é moldada pela contingência resposta-reforço, enquanto a resistência à mudança (momento comportamental) é governada pela relação pavloviana estímulo-reforço (taxa global de reforço naquele contexto)."
    },
    {
      id: "beh-teoria-funcional-e20",
      difficulty: "dificil",
      question: "Qual distinção estrutural diferencia um esquema encadeado (chained schedule) de um esquema tandem (tandem schedule) na análise experimental do comportamento (Ferster & Skinner, 1957)?",
      options: [
        "Ambos exigem completar elos sequenciais até o reforço terminal, mas só o encadeado associa Sds distintos a cada elo.",
        "O encadeado libera reforço primário ao fim de cada elo, enquanto o tandem nunca entrega reforçador primário.",
        "O encadeado opera apenas com esquemas de intervalo, enquanto o tandem opera apenas com esquemas de razão.",
        "No encadeado os componentes ocorrem simultaneamente em escolha livre; no tandem ocorrem sob punição."
      ],
      correctIndex: 0,
      explanation: "No esquema encadeado e no tandem (Ferster & Skinner, 1957), o organismo precisa cumprir sequencialmente os requisitos do componente 1 e depois do componente 2 para obter o reforçador final; contudo, no encadeado cada elo tem um estímulo discriminativo próprio que funciona também como reforçador condicionado do elo anterior."
    }
  ]);

  // =========================================================================
  // 3. APRENDIZAGEM SOCIAL — ALBERT BANDURA (32 novas perguntas)
  // =========================================================================
  add("beh-teoria-bandura", [
    {
      id: "beh-teoria-bandura-e01",
      difficulty: "facil",
      question: "Na extensão de 1963 do experimento do Boneco Bobo, Bandura, Ross e Ross compararam crianças expostas a um modelo agressivo ao vivo, a um modelo filmado e a um personagem de desenho animado. Qual achado principal emergiu desse estudo?",
      options: [
        "Os três formatos aumentaram a imitação agressiva, demonstrando o poder da modelação simbólica.",
        "Apenas o modelo adulto ao vivo produziu imitação, enquanto filmes e desenhos não tiveram efeito.",
        "Somente o personagem de desenho animado gerou imitação, pois crianças ignoram modelos reais.",
        "Nenhum dos grupos imitou o modelo sem antes receber reforçamento primário alimentar direto."
      ],
      correctIndex: 0,
      explanation: "Bandura, Ross e Ross (1963) demonstraram que modelos simbólicos (filmados ou animados) transmitem repertórios comportamentais quase tão eficazmente quanto modelos ao vivo. Esse achado lançou as bases dos estudos contemporâneos sobre impacto social da mídia e modelação simbólica."
    },
    {
      id: "beh-teoria-bandura-e02",
      difficulty: "facil",
      question: "No primeiro subprocesso da modelação descrito por Albert Bandura (1977) — os processos atencionais — quais características do modelo tendem a aumentar a probabilidade de o observador prestar atenção e aprender sua conduta?",
      options: [
        "Baixo prestígio social, comportamento imprevisível e total ausência de semelhança com o observador.",
        "Prestígio, competência percebida, atratividade interpessoal e semelhança relevante com o observador.",
        "Distanciamento físico extremo e execução em velocidade rápida demais para ser acompanhada.",
        "Exclusivamente vínculos biológicos de parentesco, sem influência de pares ou figuras públicas."
      ],
      correctIndex: 1,
      explanation: "Segundo Bandura (1977, 1986), não aprendemos observando qualquer modelo indiferentemente: a atenção seletiva é fortemente atraída por modelos funcionais, competentes, valorizados socialmente, calorosos e percebidos como semelhantes em atributos relevantes ao observador."
    },
    {
      id: "beh-teoria-bandura-e03",
      difficulty: "facil",
      question: "Para que alguém consiga reproduzir um comportamento observado dias ou semanas depois, quando o modelo não está mais presente, qual subprocesso da aprendizagem observacional (Bandura, 1977, 1986) é indispensável?",
      options: [
        "Punição vicária imediata aplicada durante a fase de observação inicial.",
        "Extinção respondente dos estímulos ambientais presentes na cena original.",
        "Retenção, mediante codificação simbólica imagética ou verbal e ensaio cognitivo.",
        "Condicionamento operante em esquema de intervalo fixo sem mediação simbólica."
      ],
      correctIndex: 2,
      explanation: "Nos processos de retenção (Bandura, 1977, 1986), padrões observados são transformados em representações simbólicas (imagens mentais e códigos verbais resumidos) e consolidados por ensaio cognitivo ou motor, permitindo guiar a ação muito tempo depois da exposição."
    },
    {
      id: "beh-teoria-bandura-e04",
      difficulty: "facil",
      question: "Um fã de ginástica olímpica assiste atentamente dezenas de vezes a um salto mortal e consegue descrever cada fase verbalmente, mas não consegue executá-lo no ginásio por falta de força muscular e coordenação. Em Bandura (1977), a limitação situa-se nos processos de:",
      options: [
        "Atenção seletiva ao desempenho do atleta profissional.",
        "Retenção simbólica verbal das etapas do movimento.",
        "Desengajamento moral frente às exigências esportivas.",
        "Reprodução motora (produção comportamental) e refinamento por feedback."
      ],
      correctIndex: 3,
      explanation: "Os processos de produção/reprodução comportamental (Bandura, 1977, 1986) convertem concepções simbólicas em ações coordenadas. Mesmo com atenção e retenção intactas, déficits físicos ou ausência de sub-habilidades motoras e feedback corretivo impedem a execução fiel."
    },
    {
      id: "beh-teoria-bandura-e05",
      difficulty: "facil",
      question: "Na etapa motivacional da modelação (Bandura, 1977, 1986), o observador decide executar ou não aquilo que aprendeu sob influência de quais três tipos de incentivos?",
      options: [
        "Incentivos diretos (externos), incentivos vicários (observados em outros) e incentivos autoproduzidos.",
        "Incentivos filogenéticos, incentivos hormonais reflexos e incentivos de privação hídrica.",
        "Incentivos inconscientes, incentivos transferenciais e incentivos de inibição recíproca.",
        "Incentivos puramente verbais, excluindo qualquer consequência material ou autoavaliação."
      ],
      correctIndex: 0,
      explanation: "Bandura (1986) demonstrou que o desempenho de condutas aprendidas por observação é regulado tanto por consequências diretas recebidas pelo sujeito quanto por consequências vicárias vistas em modelos e por autorreações avaliativas (orgulho ou autocrítica frente a padrões pessoais)."
    },
    {
      id: "beh-teoria-bandura-e06",
      difficulty: "facil",
      question: "Em uma equipe de trabalho, um funcionário vê seu colega ser duramente repreendido em público ao sugerir uma inovação e, a partir daí, passa a calar suas próprias ideias nas reuniões. Na terminologia de Albert Bandura (1977), esse fenômeno exemplifica:",
      options: [
        "Reforçamento negativo direto aplicado sobre o funcionário observador.",
        "Punição vicária, reduzindo a emissão de condutas ao observar consequências aversivas no modelo.",
        "Autoeficácia coletiva elevada frente a normas organizacionais rígidas.",
        "Experiência direta de domínio adquirida por tentativa e erro pessoal."
      ],
      correctIndex: 1,
      explanation: "Na punição vicária (Bandura, 1965, 1977), ver um modelo ser punido por determinada ação reduz a probabilidade de o observador emitir conduta semelhante por antecipar consequências aversivas semelhantes — mesmo sem jamais ter sido punido diretamente."
    },
    {
      id: "beh-teoria-bandura-e07",
      difficulty: "facil",
      question: "Um treinador respeitado afirma a uma atleta jovem: 'Você tem técnica e preparo para completar a prova de 10 km neste ritmo'. Segundo Bandura (1977, 1997), essa fala atua sobre a autoeficácia da atleta pela fonte denominada:",
      options: [
        "Experiência direta de domínio obtida em competições anteriores.",
        "Interpretação somática de sinais autonômicos de fadiga.",
        "Persuasão social (ou verbal), mais eficaz quando realista e vinda de fonte crível.",
        "Modelação vicária por observação de competidores de igual nível."
      ],
      correctIndex: 2,
      explanation: "A persuasão social (Bandura, 1977, 1997) fortalece a crença de capacidade quando provém de figuras confiáveis e sugere metas alcançáveis que incentivam maior esforço. Contudo, elogios irrealistas facilmente desmentidos por fracassos posteriores minam tanto a autoeficácia quanto a credibilidade do persuasor."
    },
    {
      id: "beh-teoria-bandura-e08",
      difficulty: "facil",
      question: "Um paciente tímido assiste a outra pessoa de idade e perfil muito parecidos aos seus superar o nervosismo e fazer uma apresentação clara em grupo, passando a pensar: 'Se ela conseguiu, eu também posso conseguir'. Na teoria de Bandura (1997), qual fonte de autoeficácia atuou?",
      options: [
        "Experiência direta de domínio pessoal em apresentações prévias.",
        "Reinterpretação fisiológica da taquicardia como excitação positiva.",
        "Persuasão verbal exercida por uma autoridade acadêmica externa.",
        "Experiência vicária, cujo impacto cresce conforme a semelhança percebida com o modelo."
      ],
      correctIndex: 3,
      explanation: "Nas experiências vicárias (Bandura, 1977, 1997), ver modelos comparáveis obterem sucesso por esforço perseverante eleva a crença do observador em sua própria capacidade. Quanto maior a semelhança percebida com o modelo, mais informativa e persuasiva é a comparação social."
    },
    {
      id: "beh-teoria-bandura-e09",
      difficulty: "facil",
      question: "Uma médica demonstra altíssima confiança para conduzir cirurgias complexas, mas sente-se incapaz de aprender a nadar em piscina funda. À luz de Albert Bandura (1997), essa disparidade confirma que a autoeficácia percebida é:",
      options: [
        "Específica de domínio e contexto, não um traço global uniforme da personalidade.",
        "Sinônimo exato de baixa autoestima generalizada disfarçada pelo sucesso profissional.",
        "Um fator hereditário imutável determinado exclusivamente na primeira infância.",
        "Independente das experiências práticas acumuladas em cada área de atuação."
      ],
      correctIndex: 0,
      explanation: "Bandura (1997) enfatizou repetidamente que a autoeficácia não é um traço global indiferenciado: ela varia acentuadamente entre domínios de funcionamento (cirurgia vs. natação) e até entre diferentes níveis de exigência dentro de um mesmo domínio."
    },
    {
      id: "beh-teoria-bandura-e10",
      difficulty: "facil",
      question: "Segundo a Teoria Social Cognitiva de Albert Bandura (1986, 1997), de que maneira crenças elevadas de autoeficácia influenciam concretamente o desempenho de um estudante diante de disciplinas exigentes?",
      options: [
        "Leva-o a evitar qualquer desafio complexo para proteger sua imagem de competência.",
        "Aumenta a disposição para escolher desafios, o esforço investido e a persistência diante de falhas.",
        "Elimina a necessidade de estudar, pois a confiança substitui a aquisição de repertórios técnicos.",
        "Impede qualquer ativação emocional ou ansiedade antes de provas importantes."
      ],
      correctIndex: 1,
      explanation: "Para Bandura (1997), a autoeficácia atua por processos cognitivos, motivacionais, afetivos e de seleção: pessoas com maior senso de eficácia estabelecem metas mais desafiadoras, persistem mais frente a obstáculos e se recuperam mais depressa após reveses, sem dispensar o preparo real."
    },
    {
      id: "beh-teoria-bandura-e11",
      difficulty: "facil",
      question: "Na teoria do desengajamento moral de Albert Bandura (1986, 1999), referir-se a grupos vulneráveis ou adversários com rótulos degradantes que lhes retiram atributos humanos ilustra qual mecanismo específico?",
      options: [
        "Comparação vantajosa frente a crimes ainda mais severos.",
        "Difusão de responsabilidade entre membros de uma comissão.",
        "Desumanização, que bloqueia a identificação empática e desativa autossanções morais.",
        "Linguagem eufemística voltada apenas a suavizar o nome do procedimento técnico."
      ],
      correctIndex: 2,
      explanation: "Na desumanização (Bandura, 1999, 2016), privar a vítima de qualidades humanas ou atribuir-lhe traços bestiais neutraliza a ressonância empática e a culpa antecipatória, facilitando condutas cruéis sem sofrimento autorregulatório por parte do agressor."
    },
    {
      id: "beh-teoria-bandura-e12",
      difficulty: "medio",
      question: "Em programas clínicos de aprendizagem observacional para ansiedade e fobias (Bandura, 1986, 1997), por que um 'modelo de enfrentamento' (coping model) costuma elevar mais a autoeficácia do cliente do que um 'modelo de maestria' (mastery model)?",
      options: [
        "Porque o modelo de maestria evita completamente o estímulo temido durante a demonstração.",
        "Porque o modelo de enfrentamento utiliza punição vicária para eliminar a esquiva.",
        "Porque o modelo de enfrentamento dispensa processos de retenção simbólica e motivação.",
        "Porque ver alguém sentir dificuldade inicial e superá-la gradualmente gera maior identificação e esperança."
      ],
      correctIndex: 3,
      explanation: "Estudos revisados por Bandura (1986, 1997) mostram que clientes fóbicos frequentemente desconsideram modelos sem medo ('ele consegue porque é corajoso, diferente de mim'), enquanto modelos de enfrentamento que verbalizam nervosismo inicial e aplicam estratégias até vencer o obstáculo elevam mais a autoeficácia vicária."
    },
    {
      id: "beh-teoria-bandura-e13",
      difficulty: "medio",
      question: "Ao observar diversos professores resolverem dilemas éticos diferentes sob um mesmo princípio de justiça, um estagiário passa a aplicar esse princípio a situações inéditas nunca presenciadas antes. Na teoria de Bandura (1986), isso demonstra:",
      options: [
        "Modelação abstrata, pela qual observadores extraem regras generativas para criar ações novas.",
        "Cópia mecânica mimética restrita à repetição exata dos movimentos observados.",
        "Condicionamento clássico de segunda ordem sem mediação cognitiva simbólica.",
        "Efeito de bloqueio associativo impedindo generalização a novos cenários."
      ],
      correctIndex: 0,
      explanation: "Bandura (1986) rebateu a caricatura de que modelação seria 'imitação cega': na modelação abstrata (ou de regras), o observador abstrai os critérios subjacentes a múltiplos exemplos e gera comportamentos originais e criativos que vão além daquilo que viu literalmente."
    },
    {
      id: "beh-teoria-bandura-e14",
      difficulty: "medio",
      question: "Um motorista já sabe perfeitamente como dirigir acima do limite de velocidade, mas costumava respeitar a sinalização; ao ver vários carros acelerarem na frente dele sem serem multados, ele passa também a acelerar. Na tipologia de efeitos da modelação de Bandura (1977), ocorreu:",
      options: [
        "Aquisição observacional de uma habilidade motora totalmente inédita.",
        "Efeito desinibitório, fortalecendo a emissão de conduta já aprendida mas antes reprimida.",
        "Efeito inibitório decorrente de punição vicária observada no trânsito.",
        "Reconstrução moral por justificativa ética de interesse coletivo."
      ],
      correctIndex: 1,
      explanation: "Bandura (1977, 1986) distinguiu diferentes efeitos da modelação: aquisição observacional (novos padrões), efeitos inibitórios/desinibitórios (enfraquecer ou liberar condutas já conhecidas porém restringidas por medo de sanção) e facilitação de resposta (estímulo social para ações já disponíveis e aceitas)."
    },
    {
      id: "beh-teoria-bandura-e15",
      difficulty: "medio",
      question: "No sistema de autorregulação de Albert Bandura (1986, 1991), quais são os três subcomponentes sequenciais que permitem ao indivíduo monitorar e orientar seu próprio comportamento?",
      options: [
        "Atenção seletiva, retenção imagética e punição vicária contingente.",
        "Desumanização seletiva, deslocamento da culpa e comparação social.",
        "Auto-observação, processo de julgamento frente a padrões pessoais e autorreação avaliativa.",
        "Condicionamento respondente, extinção operante e recuperação espontânea."
      ],
      correctIndex: 2,
      explanation: "Para Bandura (1986, 1991), a autorregulação opera mediante auto-observação (acompanhar o próprio desempenho), processo de julgamento (comparar ações a padrões internos, referenciais sociais e atribuições) e autorreação (autossatisfação, orgulho, autocorreção ou incentivos tangíveis autoprovidos)."
    },
    {
      id: "beh-teoria-bandura-e16",
      difficulty: "medio",
      question: "No estudo clássico de Bandura e Schunk (1981) com crianças com dificuldades em matemática, o grupo que estabeleceu submetas proximais (algumas páginas por sessão) superou amplamente o grupo de meta distal única (todo o caderno ao final). Por que metas proximais fortalecem tanto a autoeficácia?",
      options: [
        "Porque eliminam completamente a necessidade de auto-observação e de padrões pessoais.",
        "Porque substituem o esforço próprio por persuasão verbal constante do professor.",
        "Porque diminuem o valor da aprendizagem em favor de recompensas financeiras imediatas.",
        "Porque mobilizam esforço imediato e geram marcadores frequentes de progresso e domínio."
      ],
      correctIndex: 3,
      explanation: "Bandura e Schunk (1981) mostraram que metas distais são vagas demais para guiar o esforço diário e atrasam o feedback de competência; já submetas proximais estruturam a ação no presente, produzem experiências frequentes de domínio e elevam tanto a autoeficácia quanto o interesse intrínseco."
    },
    {
      id: "beh-teoria-bandura-e17",
      difficulty: "medio",
      question: "Um paciente com doença crônica complexa escolhe cuidadosamente um médico especialista e pede a um familiar de confiança que negocie adaptações de acessibilidade no trabalho. Na classificação dos modos de agência de Bandura (1997, 2001), esse recurso corresponde à:",
      options: [
        "Agência delegada (proxy agency), recorrendo a terceiros com poder ou expertise para alcançar resultados.",
        "Agência coletiva pura, exigindo atuação coordenada de toda uma organização comunitária.",
        "Ausência total de agência, indicando submissão passiva ao determinismo ambiental externo.",
        "Modelação criativa simbólica, baseada apenas em imitação de personagens midiáticos."
      ],
      correctIndex: 0,
      explanation: "Na agência delegada (proxy agency; Bandura, 2001), as pessoas exercem influência indiretamente ao mobilizar outros que possuem recursos, conhecimento ou autoridade. Bandura ressalta que ela é adaptativa, mas a dependência excessiva dela reduz o desenvolvimento da eficácia pessoal direta."
    },
    {
      id: "beh-teoria-bandura-e18",
      difficulty: "medio",
      question: "Em 'Exercise of Human Agency Through Collective Efficacy' (2000), como Albert Bandura conceitua a 'eficácia coletiva percebida' de uma equipe de saúde, escola ou comunidade?",
      options: [
        "A simples média aritmética das crenças individuais isoladas, sem considerar a coordenação entre membros.",
        "Uma propriedade emergente do grupo: a crença compartilhada na capacidade conjunta de coordenar ações.",
        "O conformismo homogêneo de um grupo que suprime iniciativas pessoais sob autoridade rígida.",
        "A soma dos reforçadores materiais distribuídos igualmente a todos os participantes."
      ],
      correctIndex: 1,
      explanation: "Bandura (1997, 2000) sublinhou que a eficácia coletiva não equivale à mera soma de autoeficácias individuais: envolve as dinâmicas interativas e sinérgicas de coordenação do grupo, predizendo resiliência institucional, persistência frente a crises e conquistas compartilhadas."
    },
    {
      id: "beh-teoria-bandura-e19",
      difficulty: "medio",
      question: "Um porta-voz descreve demissões em massa abusivas como 'otimização saudável de talentos' e afirma que a medida 'salva a empresa de um colapso maior'. Quais dois mecanismos de desengajamento moral centrados na reconstrução da conduta (Bandura, 1999) aparecem nesse discurso?",
      options: [
        "Desumanização da vítima e difusão coletiva de responsabilidade.",
        "Atribuição de culpa à vítima e deslocamento hierárquico de autoridade.",
        "Linguagem eufemística (mascaramento verbal) e justificativa moral da ação.",
        "Punição vicária antecipada e inversão da expectativa de resultado."
      ],
      correctIndex: 2,
      explanation: "No conjunto de mecanismos que convertem condutas prejudiciais em aparentemente aceitáveis (Bandura, 1999, 2016), a linguagem eufemística higieniza o ato com termos neutros ou benignos, enquanto a justificativa moral apresenta o prejuízo como serviço a um fim nobre ou necessário."
    },
    {
      id: "beh-teoria-bandura-e20",
      difficulty: "medio",
      question: "Em uma corporação, a decisão de aprovar um produto inseguro é fragmentada em cinco comitês distintos, de modo que cada integrante executa apenas um passo burocrático menor e nenhum deles se sente pessoalmente autor do dano. Em Bandura (1999), esse fenômeno ilustra:",
      options: [
        "Deslocamento vertical de responsabilidade exclusivamente sobre um chefe autocrático.",
        "Comparação vantajosa entre o produto inseguro e concorrentes ainda mais perigosos.",
        "Justificativa moral ancorada em ideais altruístas de proteção do consumidor.",
        "Difusão de responsabilidade, pela divisão de trabalho e decisão grupal diluírem a autoria."
      ],
      correctIndex: 3,
      explanation: "Bandura (1999, 2016) diferenciou deslocamento de responsabilidade (atribuir a autoria a uma autoridade superior: 'só segui ordens') de difusão de responsabilidade (fragmentação de tarefas e decisões coletivas em que 'quando todos são responsáveis, ninguém se sente responsável')."
    },
    {
      id: "beh-teoria-bandura-e21",
      difficulty: "medio",
      question: "Após praticar bullying recorrente contra um colega, um adolescente diz: 'Ele nem ficou triste de verdade, é só brincadeira; além disso, ele provoca todo mundo com aquele jeito estranho'. Segundo Bandura (1999), esses dois argumentos exemplificam, respectivamente:",
      options: [
        "Minimização/distorção das consequências e atribuição de culpa à vítima.",
        "Justificativa moral altruísta e difusão institucional de responsabilidade.",
        "Linguagem eufemística técnica e deslocamento de autoridade para docentes.",
        "Comparação vantajosa externa e modelação abstrata de regras pró-sociais."
      ],
      correctIndex: 0,
      explanation: "Bandura (1999, 2016) mostrou que minimizar ou desacreditar o sofrimento causado (distorção das consequências) reduz o desconforto ético, enquanto culpar a vítima ('ele provocou') faz o agressor enxergar-se como mero reator legítimo diante de uma provocação."
    },
    {
      id: "beh-teoria-bandura-e22",
      difficulty: "medio",
      question: "Por que Albert Bandura renomeou sua formulação de 'Teoria da Aprendizagem Social' (1977) para 'Teoria Social Cognitiva' em sua obra magna de 1986 ('Social Foundations of Thought and Action')?",
      options: [
        "Para abandonar definitivamente a pesquisa sobre modelação e adotar o modelo psicanalítico.",
        "Para enfatizar que o escopo ia além da imitação, integrando simbolização, agência e autorregulação.",
        "Para aderir ao Behaviorismo Metodológico clássico de Watson, eliminando variáveis cognitivas.",
        "Para restringir sua teoria apenas a transtornos neurocognitivos estudados em laboratório."
      ],
      correctIndex: 1,
      explanation: "Em 1986, Bandura adotou o nome Teoria Social Cognitiva para demarcar que sua abordagem transcendia a simples aprendizagem observacional, destacando as capacidades humanas de simbolização, antecipação, autorregulação, autorreflexão e agência proativa no determinismo recíproco."
    },
    {
      id: "beh-teoria-bandura-e23",
      difficulty: "dificil",
      question: "Na literatura psicológica, é frequente confundir autoeficácia (Bandura, 1977, 1997) com locus de controle interno (Rotter, 1966). Qual distinção teórica e clínica separa rigorosamente esses dois construtos?",
      options: [
        "Locus de controle mede habilidade física real; autoeficácia mede apenas otimismo genérico.",
        "Autoeficácia aplica-se apenas a crianças; locus de controle aplica-se apenas a adultos.",
        "Locus interno crê que resultados dependem da ação; autoeficácia julga a própria capacidade de executá-la.",
        "Ambos são conceitualmente idênticos, diferindo apenas pela década em que foram publicados."
      ],
      correctIndex: 2,
      explanation: "Bandura (1997) esclareceu que locus de controle (Rotter, 1966) refere-se a crenças causais sobre se os resultados dependem das próprias ações ou do acaso (algo mais próximo de expectativa de resultado), ao passo que autoeficácia é a crença de conseguir produzir essas ações; alguém com locus interno e baixa autoeficácia pode cair em autocrítica e desânimo profundos."
    },
    {
      id: "beh-teoria-bandura-e24",
      difficulty: "dificil",
      question: "Na avaliação psicométrica e clínica da autoeficácia (Bandura, 1977, 1997, 2006), as crenças de eficácia variam em três dimensões analíticas independentes. Quais são elas?",
      options: [
        "Frequência basal, duração temporal e latência motora da resposta observada.",
        "Valência afetiva, profundidade inconsciente e estabilidade genética do temperamento.",
        "Atenção seletiva, retenção imagética e motivação por incentivo financeiro.",
        "Nível (grau de dificuldade), generalidade (amplitude de domínios) e força (resiliência frente a falhas)."
      ],
      correctIndex: 3,
      explanation: "Bandura (1977, 1997) demonstrou que avaliar autoeficácia exige considerar nível/magnitude (até que grau de desafio o sujeito se julga capaz), generalidade (se abrange um domínio estreito ou amplo) e força (o grau de convicção que sustenta a persistência diante de experiências desconfirmadoras)."
    },
    {
      id: "beh-teoria-bandura-e25",
      difficulty: "dificil",
      question: "Cruzando níveis de autoeficácia com expectativas de resultado de um sistema social (Bandura, 1986, 1997), qual desfecho comportamental tende a ocorrer quando um cidadão possui alta autoeficácia pessoal, mas percebe que o ambiente institucional é injusto e não responsivo às suas ações?",
      options: [
        "Protesto, mobilização social para transformar o ambiente ou saída em busca de outro contexto.",
        "Resignação silenciosa, autodepreciação profunda e convicção de incapacidade pessoal.",
        "Satisfação passiva com o sistema vigente, pois alta autoeficácia anula a frustração social.",
        "Desamparo aprendido imediato com abandono definitivo de qualquer iniciativa ativa."
      ],
      correctIndex: 0,
      explanation: "Na matriz de Bandura (1986, 1997), baixa autoeficácia em ambiente responsivo gera autodesvalorização e apatia ('eu falho'); já alta autoeficácia diante de um ambiente bloqueador ou injusto (baixa expectativa de resultado) motiva protesto, ativismo reformador ou migração para contextos mais responsivos."
    },
    {
      id: "beh-teoria-bandura-e26",
      difficulty: "dificil",
      question: "Nos estudos clínicos de Bandura, Adams e Beyer (1977) com fobia severa de cobras, por que a 'modelação participante' (domínio guiado, em que o terapeuta modela e auxilia o cliente a interagir com o animal retirando gradualmente os apoios) superou a modelação puramente observacional?",
      options: [
        "Porque proibiu o cliente de observar o terapeuta, eliminando vieses de aprendizagem vicária.",
        "Porque gerou experiências diretas de domínio que elevaram a força e a generalidade da autoeficácia.",
        "Porque utilizou relaxamento muscular profundo contínuo sem qualquer contato físico real.",
        "Porque bloqueou cognitivamente qualquer percepção de ativação autonômica durante a sessão."
      ],
      correctIndex: 1,
      explanation: "Bandura, Adams e Beyer (1977) demonstraram que a modelação participante produz ganhos superiores e mais generalizáveis porque converte a demonstração vicária em experiências autênticas de domínio pessoal (a fonte mais potente de autoeficácia), consolidando a crença de enfrentamento autônomo após o esvanecimento dos auxílios."
    },
    {
      id: "beh-teoria-bandura-e27",
      difficulty: "dificil",
      question: "Ao orientar educadores e psicoterapeutas sobre como construir uma autoeficácia verdadeiramente resiliente (Bandura, 1997), qual advertência o autor faz a respeito de sucessos fáceis e rápidos demais?",
      options: [
        "Sucessos fáceis criam autoeficácia indestrutível porque impedem qualquer contato com frustração.",
        "Sucessos fáceis só funcionam quando combinados com autocrítica severa após cada erro.",
        "Sucessos fáceis geram crença frágil; resiliência nasce de superar obstáculos reais com esforço.",
        "Sucessos fáceis eliminam o efeito da comparação social na avaliação das próprias metas."
      ],
      correctIndex: 2,
      explanation: "Bandura (1997) alertou que uma autoeficácia resiliente não se constrói com tarefas triviais e elogios fáceis: quem só conhece êxitos imediatos desanima rapidamente diante de contratempos. Superar obstáculos reais por meio de esforço sustentado ensina que fracassos parciais são informativos e reversíveis."
    },
    {
      id: "beh-teoria-bandura-e28",
      difficulty: "dificil",
      question: "Como Albert Bandura (1991) critica modelos puramente cibernéticos/homeostáticos de autorregulação (baseados apenas na redução de discrepância por feedback negativo)?",
      options: [
        "Afirmando que humanos jamais ajustam suas ações a partir de feedback sobre discrepâncias.",
        "Defendendo que o organismo busca exclusivamente reduzir tensão a zero e permanecer inerte.",
        "Sustentando que a autorregulação depende apenas de reforçadores primários externos imediatos.",
        "Mostrando que a agência combina produção proativa de discrepância (novas metas) e redução reativa dela."
      ],
      correctIndex: 3,
      explanation: "Em sua teoria social cognitiva da autorregulação (Bandura, 1991), os humanos não são sistemas puramente reativos que param ao atingir equilíbrio: após alcançar uma meta, pessoas com alta autoeficácia criam proativamente novas discrepâncias desafiadoras (feedforward), mobilizando esforço para superá-las."
    },
    {
      id: "beh-teoria-bandura-e29",
      difficulty: "dificil",
      question: "No modelo de determinismo recíproco triádico (Pessoa, Comportamento e Ambiente) de Bandura (1986), qual esclarecimento conceitual impede uma leitura ingênua da ideia de 'reciprocidade'?",
      options: [
        "Os três fatores não têm peso igual nem agem sempre juntos; sua força relativa varia conforme o contexto.",
        "A reciprocidade exige que fatores pessoais, comportamentais e ambientais exerçam sempre exatamente 33% cada.",
        "O ambiente físico é sempre totalmente criado pela imaginação, sem restrições materiais objetivas.",
        "Fatores pessoais influenciam o comportamento, mas o comportamento jamais altera o ambiente nem a cognição."
      ],
      correctIndex: 0,
      explanation: "Bandura (1986) explicou explicitamente que reciprocidade não significa simetria de forças nem simultaneidade instantânea: em ambientes altamente restritivos (como uma prisão ou incêndio), fatores ambientais pesam muito mais; em contextos permissivos, crenças e escolhas pessoais exercem papel predominante."
    },
    {
      id: "beh-teoria-bandura-e30",
      difficulty: "dificil",
      question: "Na arquitetura completa do desengajamento moral sistematizada por Bandura (1999, 2016), os oito mecanismos agrupam-se em quatro loci (pontos) do processo autorregulatório. Quais são esses quatro pontos?",
      options: [
        "Atenção perceptiva, retenção verbal, coordenação motora e reforçamento primário.",
        "Locus comportamental (o ato), locus da agência (autoria), locus do resultado (efeitos) e locus da vítima.",
        "Locus genético, locus inconsciente, locus transferencial e locus institucional escolar.",
        "Nível filogenético, nível ontogenético, nível cultural e nível neuroendócrino."
      ],
      correctIndex: 1,
      explanation: "Bandura (1999, 2016) organizou os oito mecanismos em quatro pontos de desconexão das autossanções morais: no comportamento (justificativa moral, eufemismo, comparação vantajosa), na agência (deslocamento e difusão de responsabilidade), nos efeitos (minimização/distorção) e na vítima (desumanização e culpabilização)."
    },
    {
      id: "beh-teoria-bandura-e31",
      difficulty: "dificil",
      question: "Como Albert Bandura (1969, 1986) explica a aquisição de medos e respostas emocionais intensas apenas ao testemunhar o sofrimento de outra pessoa diante de um estímulo antes neutro — e sua posterior redução observacional?",
      options: [
        "Por extinção operante direta das respostas autonômicas do observador.",
        "Por herança filogenética direta de memórias traumáticas vividas pelos pais.",
        "Por condicionamento emocional vicário (pareamento ao mal-estar do modelo) e extinção vicária.",
        "Por persuasão verbal lógica dispensando qualquer processamento afetivo empático."
      ],
      correctIndex: 2,
      explanation: "No condicionamento vicário emocional (Bandura, 1969, 1986), as expressões afetivas de dor ou pavor do modelo ativam excitação empática no observador, que se associa aos estímulos ambientais presentes; inversamente, observar modelos interagirem calmamente com o estímulo temido sem danos promove extinção vicária."
    },
    {
      id: "beh-teoria-bandura-e32",
      difficulty: "dificil",
      question: "Albert Bandura (2004, 2006) destacou aplicações globais da Teoria Social Cognitiva em saúde pública e direitos humanos — como radionovelas e telenovelas educativas inspiradas no método de Miguel Sabido. Qual princípio explica a eficácia desses programas?",
      options: [
        "Apresentar apenas palestras técnicas impessoais sobre riscos estatísticos sem personagens.",
        "Empregar exclusivamente punição vicária severa contra qualquer personagem imperfeito.",
        "Substituir serviços locais de saúde por slogans repetitivos de persuasão verbal abstrata.",
        "Usar modelos transicionais semelhantes ao público enfrentando dilemas reais e fortalecendo eficácia coletiva."
      ],
      correctIndex: 3,
      explanation: "Bandura (2004, 2006) analisou dramas de entretenimento-educação (alfabetização, saúde reprodutiva, equidade de gênero): modelos transicionais que começam com dúvidas semelhantes às da audiência e superam barreiras elevam a autoeficácia, inspiram conversas comunitárias e mobilizam eficácia coletiva."
    }
  ]);

  // =========================================================================
  // 4. COMPORTAMENTO VERBAL & REGRAS — B. F. SKINNER (32 novas perguntas)
  // =========================================================================
  add("beh-teoria-verbal", [
    {
      id: "beh-teoria-verbal-e01",
      difficulty: "facil",
      question: "Em 'Verbal Behavior' (1957), B. F. Skinner acrescentou uma cláusula crucial à definição de comportamento verbal: não basta ser mediado por outra pessoa, é necessário que o ouvinte tenha sido:",
      options: [
        "Treinado exclusivamente em gramática normativa e alfabetização formal escolar.",
        "Especialmente condicionado por uma comunidade verbal para reforçar o comportamento do falante.",
        "Capaz de reproduzir vocalmente os mesmos sons do falante com similaridade formal exata.",
        "Exposto a estímulos incondicionados biológicos idênticos aos do falante no mesmo instante."
      ],
      correctIndex: 1,
      explanation: "Skinner (1957) especificou a mediação por um ouvinte especialmente treinado pela comunidade verbal para excluir interações físicas mecânicas (como empurrar alguém para sair da frente) e experimentos com animais: pedir 'com licença' só funciona graças às práticas reforçadoras da comunidade."
    },
    {
      id: "beh-teoria-verbal-e02",
      difficulty: "facil",
      question: "Um estudante olha para a palavra 'psicologia' escrita no quadro e escreve exatamente 'psicologia' em seu caderno, preservando correspondência ponto a ponto e similaridade formal entre estímulo e resposta. Na classificação de Skinner (1957), trata-se de:",
      options: [
        "Comportamento textual, pois envolve leitura visual convertida em resposta vocal.",
        "Transcrição por ditado, pois parte de um estímulo auditivo falado para a escrita.",
        "Cópia de texto (copying a text), operante duplicativo de estímulo escrito para escrita.",
        "Intraverbal escrito, pois não exige correspondência formal entre estímulo e resposta."
      ],
      correctIndex: 2,
      explanation: "Na taxonomia skinneriana (1957; Cooper et al., 2020), a cópia de texto é um operante verbal controlado por um estímulo verbal escrito cuja resposta também é escrita, mantendo tanto correspondência ponto a ponto quanto similaridade formal — diferindo do textual (leitura vocal) e do ditado (auditivo para escrito)."
    },
    {
      id: "beh-teoria-verbal-e03",
      difficulty: "facil",
      question: "Uma pessoa lê em voz alta corretamente um parágrafo escrito em italiano, pronunciando cada palavra conforme a grafia, embora não conheça o significado da maioria dos termos. Na análise de Skinner (1957), esse desempenho exemplifica:",
      options: [
        "Tato impuro controlado pelo conteúdo concreto das cenas descritas no texto.",
        "Ecoico auditivo controlado por estímulo vocal emitido por outro falante.",
        "Intraverbal fluente sustentado por associações semânticas prévias na língua.",
        "Comportamento textual, controlado pelo texto escrito com correspondência ponto a ponto."
      ],
      correctIndex: 3,
      explanation: "Para Skinner (1957), o comportamento textual consiste em emitir respostas vocais sob controle ponto a ponto de estímulos escritos, sem similaridade formal (visual -> vocal). Ele é funcionalmente distinto da compreensão ou do repertório intraverbal, como mostra a leitura em voz alta de idiomas desconhecidos."
    },
    {
      id: "beh-teoria-verbal-e04",
      difficulty: "facil",
      question: "Durante uma dor de cabeça intensa causada por música altíssima no vizinho, alguém grita pela janela: 'Abaixe esse som, por favor!', e o volume é reduzido imediatamente. Na classificação de Skinner (1957), essa emissão constitui um:",
      options: [
        "Mando mantido por reforçamento negativo (remoção do estímulo aversivo especificado).",
        "Tato puro emitido apenas para descrever o nível sonoro sob elogio social.",
        "Autoclítico relacional voltado apenas à correção sintática da frase falada.",
        "Ecoico inverso controlado pela repetição da música reproduzida ao lado."
      ],
      correctIndex: 0,
      explanation: "Skinner (1957) destacou que mandos são evocados tanto por privações (reforço positivo) quanto por estimulação aversiva (reforço negativo): pedir que cessem um ruído ou retirem um incômodo especifica o reforçador negativo que encerra a operação estabelecedora aversiva."
    },
    {
      id: "beh-teoria-verbal-e05",
      difficulty: "facil",
      question: "Na distinção funcional clássica traçada por B. F. Skinner em 'Verbal Behavior' (1957), quem é o principal beneficiário imediato da contingência no mando e no tato, respectivamente?",
      options: [
        "O ouvinte beneficia-se primariamente no mando; o falante beneficia-se exclusivamente no tato.",
        "O falante beneficia-se primariamente no mando; o ouvinte beneficia-se primariamente no tato.",
        "Nenhum dos dois participantes entra em contato com consequências em mandos ou tatos.",
        "Apenas a comunidade acadêmica beneficia-se no tato, enquanto o mando ocorre sem ouvinte."
      ],
      correctIndex: 1,
      explanation: "Segundo Skinner (1957), o mando opera principalmente em benefício do falante (que recebe o item ou alívio especificado pela sua OM), enquanto o tato amplia o contato do ouvinte com o ambiente ('está chovendo lá fora'), sendo mantido por reforçamento condicionado generalizado fornecido pela comunidade."
    },
    {
      id: "beh-teoria-verbal-e06",
      difficulty: "facil",
      question: "Uma criança pequena cumpre corretamente instruções como 'pegue o sapato azul' e 'guarde a bola na caixa', mas ainda não consegue pronunciar as palavras 'sapato' ou 'bola'. À luz da Análise do Comportamento Verbal (Skinner, 1957), esse fato evidencia que:",
      options: [
        "A criança já domina plenamente os operantes verbais de tato e mando vocais.",
        "O comportamento do falante surge sempre antes do repertório de ouvinte no desenvolvimento.",
        "O comportamento de ouvinte (responder a estímulos verbais) é distinto do repertório de falante.",
        "Instruções verbais atuam exclusivamente como reflexos incondicionados sem aprendizagem."
      ],
      correctIndex: 2,
      explanation: "Skinner (1957) e autores contemporâneos (Sundberg, 2008) ressaltam que o comportamento de ouvinte (frequentemente chamado de linguagem receptiva) e os operantes do falante envolvem contingências separadas; compreender ou seguir comandos não gera automaticamente emissão verbal."
    },
    {
      id: "beh-teoria-verbal-e07",
      difficulty: "facil",
      question: "Durante uma entrevista, o clínico pergunta 'Como foi sua semana no trabalho?' e o cliente relata uma sequência de episódios vividos no escritório; também ao ouvir 'Quem descobriu o condicionamento clássico?', um estudante responde 'Pavlov'. Esses intercâmbios envolvem primariamente:",
      options: [
        "Operantes ecoicos, pela repetição exata das palavras pronunciadas na pergunta.",
        "Operantes textuais, pela conversão direta de símbolos gráficos em sons vocais.",
        "Mandos simples, pois toda pergunta respondida especifica um reforçador alimentar.",
        "Operantes intraverbais, nos quais um estímulo verbal evoca resposta verbal sem correspondência ponto a ponto."
      ],
      correctIndex: 3,
      explanation: "Em 'Verbal Behavior' (Skinner, 1957), o intraverbal é evocado por estímulos verbais antecedentes sem correspondência ponto a ponto nem similaridade formal, sustentando conversações, respostas a perguntas, associações conceituais, histórias e conhecimentos acadêmicos."
    },
    {
      id: "beh-teoria-verbal-e08",
      difficulty: "facil",
      question: "Em 'Verbal Behavior' (1957) e 'About Behaviorism' (1974), como B. F. Skinner interpreta o ato cotidiano de 'pensar em silêncio' ou conversar consigo mesmo mentalmente?",
      options: [
        "Como comportamento verbal encoberto, emitido em magnitude reduzida sob as mesmas leis operantes.",
        "Como atividade imaterial de uma mente autônoma independente da história com a comunidade verbal.",
        "Como ruído fisiológico irrelevante que jamais pode exercer controle discriminativo sobre ações futuras.",
        "Como reflexo respondente inato que precede historicamente qualquer aquisição de fala pública."
      ],
      correctIndex: 0,
      explanation: "Para Skinner (1957, 1974), pensar verbalmente é falar consigo mesmo de forma encoberta (recessiva): nasce do comportamento verbal público modelado pela comunidade, recua ao nível privado por economia ou para evitar punição social, e segue regido pelas mesmas variáveis operantes."
    },
    {
      id: "beh-teoria-verbal-e09",
      difficulty: "facil",
      question: "Na formulação de B. F. Skinner (1966, 1969) sobre comportamento governado por regras, qual função técnica exerce uma regra verbal como 'Se você estudar os resumos hoje, passará na prova de sexta-feira'?",
      options: [
        "Atua como estímulo incondicionado que força reflexamente o estudante a abrir o livro.",
        "Atua como estímulo discriminativo verbal especificador de contingências futuras.",
        "Atua como reforçador primário que satisfaz imediatamente a motivação acadêmica.",
        "Atua como punição negativa que elimina a necessidade de consequências naturais."
      ],
      correctIndex: 1,
      explanation: "Em 'Contingencies of Reinforcement' (1969), Skinner definiu regras como estímulos discriminativos verbais especificadores de contingências (descrevendo contexto, ação e consequência), permitindo ao ouvinte orientar-se por relações remotas, complexas ou perigosas sem experimentá-las antes."
    },
    {
      id: "beh-teoria-verbal-e10",
      difficulty: "facil",
      question: "Um cliente formula para si mesmo a instrução silenciosa: 'Se eu demonstrar qualquer dúvida na reunião, vão me considerar incompetente', e por isso nunca faz perguntas. Na Análise do Comportamento, esse fenômeno clínico ilustra:",
      options: [
        "Comportamento moldado diretamente por contingências imediatas de reforço positivo.",
        "Extinção respondente dos medos sociais no ambiente corporativo.",
        "Autorregra verbal em que o indivíduo atua como falante e ouvinte, gerando controle rígido.",
        "Operante ecoico repetido automaticamente sem relação com consequências sociais."
      ],
      correctIndex: 2,
      explanation: "Na clínica analítico-comportamental (Skinner, 1969; Hayes, 1989), seres humanos frequentemente constroem autorregras que funcionam como estímulos verbais reguladores da própria conduta. Quando rígidas ou imprecisas, essas autorregras alimentam esquiva crônica e impedem testar novas contingências."
    },
    {
      id: "beh-teoria-verbal-e11",
      difficulty: "facil",
      question: "Uma psicóloga explica o mesmo conceito com vocabulário técnico rigoroso em um congresso científico, mas usa metáforas simples e afetuosas ao conversar com a mãe de uma criança na clínica. Em 'Verbal Behavior' (Skinner, 1957), qual variável controla essa mudança imediata de repertório?",
      options: [
        "A privação biológica aguda de reforçadores primários durante o congresso.",
        "A extinção completa do repertório intraverbal técnico fora da universidade.",
        "O condicionamento clássico aversivo associado às palavras científicas.",
        "A audiência, funcionando como estímulo discriminativo que seleciona classes de respostas verbais."
      ],
      correctIndex: 3,
      explanation: "Skinner (1957) analisou a audiência como um estímulo discriminativo poderoso que controla simultaneamente grandes subconjuntos do repertório verbal (idioma, jargão, tom, temas permitidos ou tabus), com base na história diferencial de reforçamento ou punição associada a diferentes ouvintes."
    },
    {
      id: "beh-teoria-verbal-e12",
      difficulty: "medio",
      question: "Jack Michael (1982) sistematizou os operantes verbais elementares de Skinner (1957) conforme duas propriedades formais: correspondência ponto a ponto e similaridade formal entre estímulo e resposta. Quais dois operantes apresentam simultaneamente ambas as propriedades?",
      options: [
        "Ecoico (vocal -> vocal) e cópia de texto (escrito -> escrito).",
        "Textual (escrito -> vocal) e transcrição por ditado (vocal -> escrito).",
        "Mando (OM -> verbal) e tato (não verbal -> verbal).",
        "Intraverbal (verbal -> verbal) e autoclítico descritivo (verbal -> verbal)."
      ],
      correctIndex: 0,
      explanation: "Na sistematização de Michael (1982) e Cooper et al. (2020), ecoico e cópia de texto são duplicativos (têm correspondência ponto a ponto e similaridade formal — mesma modalidade física). Já textual e ditado (codificativos) têm correspondência ponto a ponto, mas mudam de modalidade (sem similaridade formal)."
    },
    {
      id: "beh-teoria-verbal-e13",
      difficulty: "medio",
      question: "Uma criança vê pela primeira vez um cão da raça galgo e diz 'cachorro'; dias depois, ao ouvir um colega indiferente e ríspido, comenta 'ele é uma pedra de gelo'. Segundo a análise das extensões do tato em Skinner (1957), essas duas falas ilustram, respectivamente:",
      options: [
        "Extensão solipcística e extensão metonímica.",
        "Extensão genérica (propriedade definidora) e extensão metafórica (propriedade tangencial).",
        "Mando mágico supersticioso e comportamento ecoico generalizado.",
        "Tato impuro distorcido e intraverbal temático puro."
      ],
      correctIndex: 1,
      explanation: "Para Skinner (1957), na extensão genérica o novo estímulo partilha exatamente as propriedades definidoras reforçadas pela comunidade (o galgo é de fato um cão); na extensão metafórica o tato ocorre com base em uma propriedade saliente não definidora (frieza/dureza compartilhada entre gelo e rispidez)."
    },
    {
      id: "beh-teoria-verbal-e14",
      difficulty: "medio",
      question: "Ao ouvir um colega dizer 'Passei a noite inteira lendo Skinner' ou 'O Planalto anunciou novas medidas hoje', reconhecemos figuras de linguagem cotidianas. Na análise funcional de 'Verbal Behavior' (Skinner, 1957), esse fenômeno corresponde à:",
      options: [
        "Extensão genérica por inclusão taxonômica direta do objeto real.",
        "Extensão metafórica baseada em semelhança física direta entre estímulos.",
        "Extensão metonímica do tato, em que um estímulo associado substitui o estímulo original.",
        "Cópia de texto encoberta controlada por estímulos visuais impressos."
      ],
      correctIndex: 2,
      explanation: "Na extensão metonímica (Skinner, 1957), um estímulo que acompanha frequentemente o referente original (o autor pelo livro; o edifício pelo governo) passa a evocar o mesmo tato por contiguidade histórica, sem semelhança física como ocorre na metáfora."
    },
    {
      id: "beh-teoria-verbal-e15",
      difficulty: "medio",
      question: "Sentado em uma sala gelada com ar-condicionado muito forte, um convidado olha para o anfitrião perto do controle remoto e comenta: 'Nossa, está bem frio aqui hoje, não é?'. Na análise de Skinner (1957), essa emissão que tem forma de descrição mas é fortalecida pela OM de desconforto térmico é um:",
      options: [
        "Tato puro, isento de qualquer influência motivacional do falante.",
        "Ecoico atrasado, repetindo comentários meteorológicos anteriores.",
        "Autoclítico quantificador sem relação com o ambiente físico atual.",
        "Mando disfarçado (ou tato impuro), sob controle misto de estímulo ambiental e OM."
      ],
      correctIndex: 3,
      explanation: "Skinner (1957) mostrou que muitas falas cotidianas têm aparência superficial de tato ('está frio'), mas operam funcionalmente como mandos disfarçados (ou tatos impuros) porque são evocadas pelo desconforto do falante e reforçadas pela ação específica do ouvinte (desligar o ar-condicionado)."
    },
    {
      id: "beh-teoria-verbal-e16",
      difficulty: "medio",
      question: "Atrasado para uma entrevista importante e preso no trânsito parado, um motorista bate no volante e exclama para o semáforo: 'Abre logo, sinal abençoado!'. Na taxonomia de 'Verbal Behavior' (Skinner, 1957), essa emissão é classificada como:",
      options: [
        "Mando mágico (ou estendido/supersticioso), emitido diante de ouvinte incapaz de mediar o reforço.",
        "Tato genérico preciso sobre a alternância luminosa do cruzamento.",
        "Intraverbal condicionado por regras de trânsito aprendidas na autoescola.",
        "Comportamento textual controlado pela sinalização visual do semáforo."
      ],
      correctIndex: 0,
      explanation: "Skinner (1957) descreveu o mando mágico/supersticioso como extensão do mando sob operação motivadora muito forte (pressa extrema): o falante especifica o reforçador desejado diante de objetos inanimados ou eventos naturais que não funcionam como ouvintes reais, sendo ocasionalmente fortalecido por coincidência temporal."
    },
    {
      id: "beh-teoria-verbal-e17",
      difficulty: "medio",
      question: "Compare as frases 'Acho que o trem já partiu' e 'O trem NÃO partiu'. Em 'Verbal Behavior' (Skinner, 1957), os segmentos 'Acho que' e 'NÃO' exemplificam duas categorias específicas de autoclíticos, respectivamente:",
      options: [
        "Mando puro e tato estendido por semelhança física.",
        "Autoclítico descritivo (informa a força da fala) e autoclítico qualificador (modifica a reação do ouvinte).",
        "Operante ecoico formal e transcrição auditiva indireta.",
        "Controle de audiência negativo e extensão metonímica."
      ],
      correctIndex: 1,
      explanation: "Skinner (1957) classificou os autoclíticos conforme modificam o efeito do operante primário sobre o ouvinte: 'Acho que' (descritivo) tateia a baixa força ou fonte da própria afirmação do falante; 'NÃO' (qualificador) inverte a reação do ouvinte frente ao tato 'o trem partiu'."
    },
    {
      id: "beh-teoria-verbal-e18",
      difficulty: "medio",
      question: "As frases 'O cachorro mordeu o menino' e 'O menino mordeu o cachorro' contêm exatamente as mesmas palavras, mas provocam reações completamente distintas no ouvinte. Como Skinner (1957) analisa o papel da ordem das palavras, preposições e flexões gramaticais?",
      options: [
        "Como elementos irrelevantes que não interferem nas contingências verbais do ouvinte.",
        "Como provas de que a sintaxe independe totalmente das consequências na comunidade verbal.",
        "Como autoclíticos relacionais que organizam operantes primários para coordenar a resposta do ouvinte.",
        "Como reflexos respondentes inatos imunes a qualquer modelagem cultural."
      ],
      correctIndex: 2,
      explanation: "Em 'Verbal Behavior' (1957), Skinner tratou sintaxe, ordem vocabular, flexões e preposições como autoclíticos relacionais (e manipulativos): eles dependem da existência prévia de operantes primários (tatos/mandos) e especificam relações entre eles, refinando a ação eficaz do ouvinte."
    },
    {
      id: "beh-teoria-verbal-e19",
      difficulty: "medio",
      question: "Antes de responder a uma crítica provocativa de seu chefe, uma profissional pensa em uma réplica ácida, avalia silenciosamente o risco de punição e reformula a resposta em tom diplomático. Em 'Verbal Behavior' (Skinner, 1957), esse processo de censura e ajuste prévio chama-se:",
      options: [
        "Insensibilidade instrucional rígida mantida por tracking.",
        "Extinção operante instantânea de todo o repertório intraverbal.",
        "Cópia de texto encoberta sob esquema de intervalo variável.",
        "Edição (editing), na qual o falante revê e rejeita emissões incipientes diante de possível punição."
      ],
      correctIndex: 3,
      explanation: "Skinner (1957) dedicou um capítulo inteiro à edição (editing): o falante atua como próprio ouvinte, detectando respostas verbais (encobertas ou recém-emitidas) associadas a histórias de punição ou inadequação à audiência, suprimindo-as ou substituindo-as antes da emissão pública."
    },
    {
      id: "beh-teoria-verbal-e20",
      difficulty: "medio",
      question: "Uma criança vê uma foto de maçã (estímulo visual) enquanto a terapeuta diz 'É uma fruta vermelha, começa com ma...' (dicas intraverbal e ecoica parcial), e a criança então diz 'Maçã!'. Segundo Michael, Palmer e Sundberg (2011), a partir de Skinner (1957), esse episódio ilustra:",
      options: [
        "Controle múltiplo convergente, com várias variáveis fortalecendo simultaneamente uma única resposta.",
        "Controle múltiplo divergente, com uma única variável evocando múltiplas respostas distintas.",
        "Independência absoluta entre estímulos visuais, intraverbais e ecoicos.",
        "Extensão solipcística de um tato sem controle discriminativo algum."
      ],
      correctIndex: 0,
      explanation: "Michael, Palmer e Sundberg (2011) aprofundaram a análise skinneriana do controle múltiplo: no controle convergente, múltiplas variáveis independentes somam suas forças para evocar uma única resposta-alvo ('maçã'); no divergente, uma única variável fortalece simultaneamente várias respostas diferentes."
    },
    {
      id: "beh-teoria-verbal-e21",
      difficulty: "medio",
      question: "Um adolescente adota sistematicamente o comportamento exatamente oposto a qualquer conselho dado pelos pais — mesmo quando esse conselho lhe seria vantajoso — mantendo-se preso à oposição à autoridade. Na análise de regras de Zettle e Hayes (1982) e Hayes (1989), esse padrão denomina-se:",
      options: [
        "Rastreamento (tracking) adaptativo guiado por consequências naturais.",
        "Contra-aquiescência (counterpliance), ainda sob controle social da regra emitida pelo falante.",
        "Regra aumentativa formativa livre de qualquer controle interpessoal.",
        "Comportamento puramente moldado por contingências sem mediação verbal."
      ],
      correctIndex: 1,
      explanation: "Na classificação de Zettle e Hayes (1982) e Hayes (1989), a contra-aquiescência (counterpliance) é uma variação da pliance: longe de representar autonomia real (tracking), a pessoa continua controlada pelas regras da autoridade, apenas reforçando-se socialmente ou emocionalmente por contrariá-las sistematicamente."
    },
    {
      id: "beh-teoria-verbal-e22",
      difficulty: "medio",
      question: "Na clínica e na educação comportamental, procedimentos de treino de correspondência 'dizer-fazer' (Israel & O'Leary, 1973; Paniagua, 1990) reforçam a criança apenas quando ela executa a ação que previamente anunciou que faria. Qual é o ganho funcional desse treino?",
      options: [
        "Eliminar completamente o comportamento verbal em favor de reflexos pavlovianos.",
        "Aumentar a insensibilidade às contingências por meio de regras arbitrárias vazias.",
        "Estabelecer o próprio relato verbal como estímulo controlador eficaz sobre o fazer posterior.",
        "Substituir o reforçamento positivo pela punição positiva de qualquer relato verbal."
      ],
      correctIndex: 2,
      explanation: "O treino de correspondência dizer-fazer (Israel & O'Leary, 1973; Catania, 1998) fortalece a função controladora das autorregras: quando cumprir o que se prometeu é sistematicamente reforçado, o comportamento verbal do sujeito passa a regular com maior fidelidade suas ações não verbais futuras."
    },
    {
      id: "beh-teoria-verbal-e23",
      difficulty: "dificil",
      question: "No clássico ensaio de 1945 e em 'Verbal Behavior' (1957), B. F. Skinner explicou como a comunidade verbal ensina uma pessoa a tatear eventos privados (dores, tristeza, ansiedade) apesar de não ter acesso direto a eles, apontando também uma consequência epistemológica inevitável. Qual é ela?",
      options: [
        "O sujeito possui acesso introspectivo infalível aos seus estados internos, dispensando treino social.",
        "A comunidade acessa diretamente os sentimentos via telepatia empática, garantindo precisão total.",
        "Estados privados não podem jamais ser nomeados, pois nenhum evento público se correlaciona a eles.",
        "Como o treino apoia-se em pistas públicas indiretas (acompanhamento, colaterais, metáforas, redução), o tato privado é menos preciso que o público."
      ],
      correctIndex: 3,
      explanation: "Skinner (1945, 1957) identificou quatro vias públicas pelas quais a comunidade modela tatos privados (acompanhamento público como um corte, resposta colateral como gemer, extensão metafórica e redução de resposta motora). Como essas pistas são indiretas e variáveis, o autoconhecimento verbal é socialmente construído e inerentemente falível."
    },
    {
      id: "beh-teoria-verbal-e24",
      difficulty: "dificil",
      question: "Ao detalhar a terceira classe funcional de seguimento de regras — o augmenting (regras aumentativas) — Steven Hayes (1989) e Törneke, Luciano e Valdivia-Salas (2008) distinguem dois subtipos: 'formativo' e 'motivativo'. Qual alternativa os diferencia com precisão?",
      options: [
        "O formativo estabelece um estímulo antes neutro como reforçador/punidor; o motivativo altera temporariamente o valor de um reforçador já estabelecido.",
        "O formativo ocorre apenas na escola formal; o motivativo ocorre apenas em terapias clínicas individuais.",
        "O formativo refere-se à aquiescência social (pliance); o motivativo refere-se ao rastreamento físico (tracking).",
        "O formativo aumenta apenas punições aversivas; o motivativo reduz sempre a eficácia de reforçadores primários."
      ],
      correctIndex: 0,
      explanation: "Em Hayes (1989) e Törneke et al. (2008), o augmenting formativo cria uma nova função reforçadora/punitiva para algo antes neutro (ex.: explicar que uma ficha colorida vale ingresso para um show), enquanto o augmenting motivativo amplifica momentaneamente o valor de algo que já era reforçador (ex.: descrever vivamente o sabor de um sorvete num dia quente)."
    },
    {
      id: "beh-teoria-verbal-e25",
      difficulty: "dificil",
      question: "Em 1970, Kenneth MacCorquodale publicou uma réplica rigorosa ('On Chomsky's Review of Skinner's Verbal Behavior') à famosa crítica de Noam Chomsky (1959). Qual foi o argumento central de MacCorquodale sobre o erro de leitura cometido por Chomsky?",
      options: [
        "Chomsky aceitou integralmente a taxonomia de mandos e tatos, discordando apenas da escrita.",
        "Chomsky criticou um behaviorismo S-R mecanicista genérico, confundindo Sd operante com eliciador e ignorando controle múltiplo.",
        "Chomsky provou experimentalmente que o reforçamento social não exerce nenhum efeito sobre a fala infantil.",
        "MacCorquodale admitiu que Skinner havia negado qualquer participação da biologia genética na linguagem."
      ],
      correctIndex: 1,
      explanation: "MacCorquodale (1970) demonstrou que Chomsky (1959) tratou 'Verbal Behavior' como se fosse o modelo reflexo S-R de Watson/Hull, confundindo controle discriminativo probabilístico com eliciação mecânica, ignorando o papel da história ontogenética e desconsiderando que Skinner reconhecia explicitamente dotes biológicos da espécie."
    },
    {
      id: "beh-teoria-verbal-e26",
      difficulty: "dificil",
      question: "Como B. F. Skinner ('Verbal Behavior', 1957; 'Contingencies of Reinforcement', 1969) analisa comportamentalmente o processo de 'resolver um problema difícil' (como lembrar um nome esquecido ou decidir uma estratégia complexa)?",
      options: [
        "Como iluminação mental súbita fora de qualquer controle de estímulos antecedentes.",
        "Como espera passiva até que um reflexo incondicionado produza a resposta certa.",
        "Como emissão de comportamentos pré-correntes (anotar, perguntar a si, listar) que geram Sds evocadores da solução.",
        "Como supressão completa do comportamento verbal encoberto para liberar o inconsciente."
      ],
      correctIndex: 2,
      explanation: "Para Skinner (1969), resolver problemas envolve emitir comportamentos pré-correntes (muitas vezes verbais, como fazer esquemas, recitar o alfabeto ou formular regras provisórias) que manipulam o ambiente e geram estímulos suplementares capazes de evocar a resposta-solução antes indisponível."
    },
    {
      id: "beh-teoria-verbal-e27",
      difficulty: "dificil",
      question: "Em um treino de vocabulário, a terapeuta sempre mostra uma figura de cachorro e pergunta 'O que é isso?'; a criança responde 'cachorro', mas nunca nomeia cães espontaneamente na rua quando ninguém faz a pergunta. Na análise do comportamento verbal (Skinner, 1957; Sundberg, 2008), o que ocorreu?",
      options: [
        "Consolidou-se um tato puro sob controle exclusivo do animal presente no ambiente.",
        "Instalou-se um mando espontâneo controlado pela privação afetiva por animais.",
        "Ocorreu generalização excessiva do comportamento textual para estímulos tridimensionais.",
        "A resposta ficou sob controle múltiplo impuro (estímulo visual + pergunta verbal), exigindo esvanecer a pergunta."
      ],
      correctIndex: 3,
      explanation: "Quando o adulto sempre pergunta 'O que é isso?', a resposta fica sob controle convergente do objeto e do estímulo verbal (intraverbal-tato), impedindo o tato puro espontâneo. Na clínica verbal (Sundberg & Partington, 1998), esvanece-se a pergunta para transferir o controle apenas ao estímulo não verbal."
    },
    {
      id: "beh-teoria-verbal-e28",
      difficulty: "dificil",
      question: "Nos estudos experimentais de Mark Galizio (1979) e Hayes et al. (1986) sobre seguimento de regras imprecisas (que contradizem as contingências reais de ganho/perda), qual fator revelou-se decisivo para manter ou quebrar a insensibilidade comportamental?",
      options: [
        "Contato direto com consequências discrepantes tende a romper o tracking impreciso, mas monitoramento e reforço social mantêm a pliance rígida.",
        "Participantes jamais abandonam uma regra errada, mesmo quando sofrem perdas financeiras contínuas.",
        "Regras imprecisas são sempre abandonadas na primeira tentativa, independentemente da pressão social.",
        "A insensibilidade às contingências ocorre exclusivamente em crianças menores de cinco anos."
      ],
      correctIndex: 0,
      explanation: "Galizio (1979) mostrou que o contato direto com a perda real pode quebrar o seguimento de instruções falsas (quando sob tracking), mas Hayes et al. (1986) demonstraram que quando o experimentador monitora e reforça socialmente a obediência (pliance), os participantes persistem seguindo regras disfuncionais mesmo perdendo reforçadores naturais."
    },
    {
      id: "beh-teoria-verbal-e29",
      difficulty: "dificil",
      question: "Um cliente adulto foi criado em um lar severamente punitivo onde discordar gerava retaliações; hoje, num ambiente de trabalho colaborativo, segue a autorregra 'nunca discorde de ninguém para ficar seguro' e perde promoções por passividade. Como a análise de regras explica a persistência desse sofrimento?",
      options: [
        "Como ausência total de comportamento verbal encoberto no repertório do cliente.",
        "Como seguimento de regra histórica que bloqueia contato com as novas contingências naturais e impede correção.",
        "Como reflexo respondente incondicionado imune a qualquer experiência clínica futura.",
        "Como excesso de reforçamento positivo natural recebido pela passividade no emprego atual."
      ],
      correctIndex: 1,
      explanation: "Na clínica analítico-comportamental (Hayes, 1989; Törneke et al., 2008), regras adaptativas em um passado aversivo tornam-se armadilhas clínicas quando evitam que o sujeito emita novas respostas e entre em contato com contingências atuais mais seguras, perpetuando a insensibilidade comportamental."
    },
    {
      id: "beh-teoria-verbal-e30",
      difficulty: "dificil",
      question: "Em 'Science and Human Behavior' (1953) e 'Verbal Behavior' (1957), qual efeito técnico B. F. Skinner atribui ao terapeuta quando este atua inicialmente como uma 'audiência não punitiva' na relação clínica?",
      options: [
        "Substitui completamente a necessidade de análise funcional das contingências externas do cliente.",
        "Induz o cliente a repetir apenas comportamentos ecoicos idênticos às falas do terapeuta.",
        "Enfraquece a edição aversiva e permite a emergência de tatos honestos de eventos privados antes suprimidos.",
        "Estabelece um esquema de punição negativa que elimina emoções dolorosas da sessão."
      ],
      correctIndex: 2,
      explanation: "Skinner (1953, 1957) explicou que, quando a audiência terapêutica suspende críticas e punições habituais da comunidade cotidiana, reduz-se o bloqueio gerado pela edição aversiva; assim, comportamentos verbais anteriormente punidos (relatos de medos, raiva ou desejos) voltam a emergir e podem ser analisados."
    },
    {
      id: "beh-teoria-verbal-e31",
      difficulty: "dificil",
      question: "Qual avanço teórico a Teoria das Molduras Relacionais (RFT; Hayes, Barnes-Holmes & Roche, 2001) propôs em diálogo e expansão crítica à formulação original de 'Verbal Behavior' (Skinner, 1957)?",
      options: [
        "Retornar ao dualismo cartesiano mentalista, rejeitando a seleção por consequências na linguagem.",
        "Restringir o comportamento verbal exclusivamente aos seis operantes vocais descritos por Skinner.",
        "Substituir o conceito de comportamento operante pelo condicionamento clássico pavloviano simples.",
        "Explicar a generatividade da linguagem e do ouvinte pelo responder relacional derivado arbitrariamente aplicável."
      ],
      correctIndex: 3,
      explanation: "A RFT (Hayes et al., 2001) manteve o contextualismo funcional, mas ampliou Skinner (1957) ao demonstrar experimentalmente que o núcleo da linguagem e da cognição humana envolve operantes generalizados de relacionar estímulos arbitrariamente (implicação mútua, combinatória e transformação de funções), dando conta da generatividade sem treino direto."
    },
    {
      id: "beh-teoria-verbal-e32",
      difficulty: "dificil",
      question: "Ao tentar lembrar o nome de um autor clássico na 'ponta da língua', uma colega ajuda dizendo 'ele é da Análise Funcional das Operações Motivadoras, sobrenome começa com Mi...' e você imediatamente diz 'Jack Michael!'. Em 'Verbal Behavior' (Skinner, 1957), essas duas dicas combinadas são:",
      options: [
        "Sondas suplementares temática (intraverbal) e formal (ecoica parcial) atuando por controle múltiplo convergente.",
        "Operações motivadoras incondicionadas de privação social e extinção respondente.",
        "Cópia de texto literal e comportamento textual mediado por estímulos gráficos.",
        "Autoclíticos manipulativos que dispensam qualquer repertório verbal prévio do falante."
      ],
      correctIndex: 0,
      explanation: "Skinner (1957) analisou dicas suplementares (prompts/probes) como casos clássicos de controle múltiplo convergente: a dica temática ('Operações Motivadoras') soma força intraverbal, enquanto a dica formal ('Mi...') soma força ecoica parcial, elevando a resposta latente acima do limiar de emissão."
    }
  ]);

  // =========================================================================
  // 5. TERAPIAS CLÍNICAS: FAP, IBCT & ABA (20 novas perguntas)
  // =========================================================================
  add("beh-teoria-vertentes", [
    {
      id: "beh-teoria-vertentes-e01",
      difficulty: "facil",
      question: "Entre as sete dimensões da Análise do Comportamento Aplicada (ABA) formuladas por Baer, Wolf e Risley (1968), o que exige especificamente a dimensão 'Comportamental' (Behavioral)?",
      options: [
        "Investigar apenas traços internos inferidos por escalas de personalidade sem observação direta.",
        "Restringir as sessões clínicas a testes padronizados de inteligência realizados em consultório.",
        "Eleger eventos observáveis e mensuráveis, verificando com rigor fidedigno o que a pessoa realmente faz.",
        "Substituir a medição objetiva do comportamento do cliente pela opinião informal de terceiros."
      ],
      correctIndex: 2,
      explanation: "Para Baer, Wolf e Risley (1968), a dimensão Comportamental exige focar o comportamento efetivo que precisa ser modificado — definido em termos observáveis e mensuráveis com concordância entre observadores — em vez de relatos vagos ou constructos não mensurados."
    },
    {
      id: "beh-teoria-vertentes-e02",
      difficulty: "facil",
      question: "Na clássica definição das sete dimensões da ABA (Baer, Wolf & Risley, 1968), qual critério estabelece que uma pesquisa ou intervenção cumpre a dimensão 'Aplicada' (Applied)?",
      options: [
        "Demonstrar controle experimental em animais de laboratório antes de atuar com seres humanos.",
        "Empregar obrigatoriamente softwares estatísticos avançados na análise dos gráficos clínicos.",
        "Escolher comportamentos fáceis de medir mesmo que não façam diferença prática na rotina do sujeito.",
        "Selecionar comportamentos de relevância social imediata para melhorar a vida do indivíduo e de seu meio."
      ],
      correctIndex: 3,
      explanation: "Baer, Wolf e Risley (1968) destacaram que o adjetivo 'Aplicada' não se define pelos procedimentos usados, mas pelo valor social do comportamento escolhido: a intervenção deve promover autonomia, saúde, comunicação ou qualidade de vida reais para a pessoa e sua comunidade."
    },
    {
      id: "beh-teoria-vertentes-e03",
      difficulty: "facil",
      question: "Um programa comportamental reduz uma crise perigosa de 20 episódios diários para 18 episódios diários: embora estatisticamente detectável, a família relata que a rotina continua igualmente inviável. Segundo Baer, Wolf e Risley (1968), qual dimensão da ABA NÃO foi alcançada?",
      options: [
        "Eficaz (Effective), pois a mudança deve ter magnitude prática e significado clínico real.",
        "Tecnológica (Technological), pois faltou utilizar equipamentos eletrônicos durante o registro.",
        "Comportamental (Behavioral), pois a frequência de episódios não foi quantificada em número.",
        "Conceitualmente sistemática, pois o estudo não mencionou autores da psicologia cognitiva."
      ],
      correctIndex: 0,
      explanation: "Na dimensão 'Eficaz' (Baer, Wolf & Risley, 1968), não basta uma pequena alteração estatística: o efeito comportamental precisa ser robusto o suficiente para produzir melhora prática perceptível e útil na vida cotidiana dos envolvidos."
    },
    {
      id: "beh-teoria-vertentes-e04",
      difficulty: "facil",
      question: "De acordo com Baer, Wolf e Risley (1968), uma mudança comportamental promovida em ABA satisfaz plenamente a dimensão da 'Generalidade' (Generality) quando:",
      options: [
        "Ocorre exclusivamente na presença do terapeuta principal dentro da sala de atendimento.",
        "Persiste ao longo do tempo, manifesta-se em ambientes naturais diversos e estende-se a repertórios correlatos.",
        "Exige manutenção vitalícia de reforçamento contínuo arbitrário com fichas para não desaparecer.",
        "Restringe-se a um único estímulo discriminativo idêntico ao utilizado no treino em mesa."
      ],
      correctIndex: 1,
      explanation: "Baer, Wolf e Risley (1968) e Stokes e Baer (1977) definiram generalidade pela durabilidade temporal após o fim da intervenção, pela transferência a outros contextos e pessoas, e pela propagação para comportamentos relacionados não diretamente treinados."
    },
    {
      id: "beh-teoria-vertentes-e05",
      difficulty: "facil",
      question: "Na Psicoterapia Analítica Funcional (FAP; Kohlenberg & Tsai, 1991), enquanto a Regra 1 orienta o terapeuta a observar a ocorrência de CRBs, qual é o objetivo clínico da Regra 2?",
      options: [
        "Evitar temas emocionalmente desafiadores para impedir que qualquer CRB1 apareça em sessão.",
        "Aplicar punição negativa imediata sempre que o cliente demonstrar desconforto interpessoal.",
        "Estruturar ativamente o ambiente terapêutico para evocar CRBs (especialmente CRB2) ao vivo.",
        "Encerrar o processo clínico assim que o cliente descrever seus problemas fora do consultório."
      ],
      correctIndex: 2,
      explanation: "Na FAP (Kohlenberg & Tsai, 1991; Tsai et al., 2009), a Regra 2 ('evocar CRBs') propõe que o terapeuta crie interações genuínas e emocionalmente significativas que convoquem o repertório interpessoal real do cliente — possibilitando que CRB2s emerjam e sejam modelados ao vivo."
    },
    {
      id: "beh-teoria-vertentes-e06",
      difficulty: "facil",
      question: "Qual é o papel clínico específico da Regra 5 nas cinco diretrizes da Psicoterapia Analítica Funcional (FAP; Kohlenberg & Tsai, 1991)?",
      options: [
        "Garantir que todas as intervenções permaneçam estritamente não verbais sem reflexão conjunta.",
        "Substituir o reforçamento natural em sessão por escalas psicométricas aplicadas mensalmente.",
        "Extinguir toda tentativa do cliente de relacionar a sessão às suas relações externas cotidianas.",
        "Oferecer interpretações analítico-funcionais (promovendo CRB3) e planejar generalização externa."
      ],
      correctIndex: 3,
      explanation: "A Regra 5 da FAP (Kohlenberg & Tsai, 1991; Tsai et al., 2009) incentiva o terapeuta a formular hipóteses funcionais colaborativas com o cliente (fomentando CRB3s) e combinar tarefas práticas que transfiram os avanços da relação terapêutica para vínculos da vida diária."
    },
    {
      id: "beh-teoria-vertentes-e07",
      difficulty: "facil",
      question: "Por que Neil Jacobson e Andrew Christensen (1996) desenvolveram a Terapia Comportamental Integrativa de Casal (IBCT) a partir da revisão crítica da Terapia Comportamental Tradicional de Casal (TBCT)?",
      options: [
        "Porque protocolos centrados só em mudança direta falhavam em diferenças persistentes, exigindo integrar aceitação emocional.",
        "Porque concluíram que casais em conflito não conseguem aprender nenhuma habilidade de comunicação.",
        "Porque decidiram abandonar o referencial analítico-comportamental em favor da hipnose clínica clássica.",
        "Porque a TBCT apresentava excesso de foco em empatia e vulnerabilidade emocional sem técnicas práticas."
      ],
      correctIndex: 0,
      explanation: "Jacobson e Christensen (1996) verificaram em ensaios clínicos que cerca de um terço dos casais não melhorava ou recaía na TBCT porque certas diferenças de personalidade e valores eram irredutíveis à mudança direta; a IBCT integrou aceitação unificada à mudança comportamental."
    },
    {
      id: "beh-teoria-vertentes-e08",
      difficulty: "medio",
      question: "Ao exigir que a ABA seja 'Conceitualmente Sistemática' (Conceptually Systematic), qual problema prático e científico Baer, Wolf e Risley (1968) buscaram evitar na formação de analistas do comportamento?",
      options: [
        "Evitar que intervenções sejam replicadas por outros profissionais em escolas e clínicas.",
        "Evitar que a prática vire uma 'coleção de truques' desconexos sem vínculo com os princípios básicos do comportamento.",
        "Impedir que novos procedimentos clínicos sejam criados com base na análise experimental.",
        "Restringir a disciplina apenas a discussões filosóficas abstratas sem coleta de dados empíricos."
      ],
      correctIndex: 1,
      explanation: "Baer, Wolf e Risley (1968) alertaram que vincular cada técnica aos princípios conceituais básicos (reforçamento, controle de estímulos, extinção, OM) evita uma 'bolsa de truques' rígida e permite ao clínico derivar soluções criativas e coerentes para problemas inéditos."
    },
    {
      id: "beh-teoria-vertentes-e09",
      difficulty: "medio",
      question: "Em seu artigo seminal 'Social Validity: The Case for Subjective Measurement' (1978), Montrose Wolf expandiu o rigor ético da ABA definindo que a validade social deve ser avaliada em quais três dimensões?",
      options: [
        "Tempo de sessão, custo financeiro do material gráfico e número total de tentativas por hora.",
        "Diagnóstico médico prévio, pontuação em testes projetivos e nível socioeconômico familiar.",
        "Significância social das metas, aceitabilidade ética dos procedimentos e importância prática dos resultados.",
        "Consenso exclusivo entre pesquisadores de laboratório, dispensando a percepção dos usuários."
      ],
      correctIndex: 2,
      explanation: "Montrose Wolf (1978) — um dos próprios fundadores da ABA — consolidou a validade social como critério ético indispensável: os próprios clientes e comunidades devem validar se as metas valem a pena, se os métodos são respeitosos e se os ganhos obtidos fazem diferença real."
    },
    {
      id: "beh-teoria-vertentes-e10",
      difficulty: "medio",
      question: "Na sistematização contemporânea da FAP (Tsai et al., 2009; Holman et al., 2017), o modelo ACL sintetiza as disposições clínicas que sustentam a aplicação autêntica das cinco regras. O que representa a tríade ACL?",
      options: [
        "Análise descritiva, Controle de estímulos e Linha de base múltipla.",
        "Aceitação radical, Contiguidade temporal e Limite de contingências.",
        "Avaliação de preferências, Custo de resposta e Liderança diretiva.",
        "Consciência (Awareness), Coragem (Courage) e Amor terapêutico/responsividade (Love)."
      ],
      correctIndex: 3,
      explanation: "O modelo ACL (Tsai et al., 2009; Holman et al., 2017) traduz funcionalmente as cinco regras em habilidades interpessoais vivas: Consciência (notar CRBs e o próprio impacto), Coragem (evocar vulnerabilidade e correr riscos terapêuticos éticos) e Amor terapêutico (reforçar naturalmente CRB2 com presença calorosa)."
    },
    {
      id: "beh-teoria-vertentes-e11",
      difficulty: "medio",
      question: "Na formulação clínica da FAP (Tsai, Kohlenberg et al., 2009), além de mapear os CRB1s e CRB2s do cliente, o terapeuta monitora seus próprios T1s e T2s. O que representam respectivamente T1 e T2?",
      options: [
        "T1 são esquivas ou padrões problemáticos do terapeuta em sessão; T2 são repertórios terapêuticos-alvo a fortalecer.",
        "T1 é a primeira fase diagnóstica com testes; T2 é a fase final de alta terapêutica.",
        "T1 corresponde a sessões individuais semanais; T2 corresponde a sessões de casal em IBCT.",
        "T1 são comportamentos observados fora da clínica; T2 são sintomas fisiológicos respondentes."
      ],
      correctIndex: 0,
      explanation: "Na FAP (Tsai et al., 2009), o terapeuta também está sob controle de sua própria história: T1s são comportamentos-problema do clínico que podem bloquear a terapia (ex.: mudar de assunto quando o cliente chora ou dar conselhos apressados), enquanto T2s são suas melhoras clínicas ao vivo."
    },
    {
      id: "beh-teoria-vertentes-e12",
      difficulty: "medio",
      question: "Durante uma sessão de FAP, um cliente relata que fora da clínica nunca pede ajuda aos amigos por medo de parecer fraco (O1); minutos depois, hesita em admitir que ficou confuso com uma fala do terapeuta. Ao perguntar 'O que está acontecendo entre nós agora se parece com o que você vive com seus amigos?', o terapeuta explora:",
      options: [
        "A dissociação total entre o consultório e a vida cotidiana externa.",
        "O paralelismo funcional (equivalência funcional) entre os comportamentos de fora (O1/O2) e de dentro (CRB1/CRB2).",
        "O uso de reforçadores arbitrários padronizados para acelerar a extinção do relato verbal.",
        "A construção de tolerância conjugal típica de protocolos de atendimento de casais."
      ],
      correctIndex: 1,
      explanation: "O coração da formulação de caso em FAP (Kohlenberg & Tsai, 1991; Tsai et al., 2009) é o paralelismo funcional entre fora (O1/O2) e dentro da sessão (CRB1/CRB2): quando o vínculo terapêutico evoca a mesma classe funcional de problemas do cotidiano, modelar o novo repertório ao vivo facilita a generalização."
    },
    {
      id: "beh-teoria-vertentes-e13",
      difficulty: "medio",
      question: "Na fase de avaliação e devolutiva da Terapia Comportamental Integrativa de Casal (IBCT; Jacobson & Christensen, 1996; Christensen et al., 2020), a formulação do caso organiza-se em torno do acrônimo DEEP. Quais quatro elementos o compõem?",
      options: [
        "Diagnóstico nosológico, Exposição gradual, Economia de fichas e Prevenção de recaída.",
        "Desamparo aprendido, Extinção operante, Esquiva sinalizada e Punição negativa.",
        "Diferenças do casal, Sensibilidades Emocionais, Estressores Externos e Padrões de Interação.",
        "Dicas físicas, Encadeamento direto, Esvanecimento progressivo e Prática em ambiente natural."
      ],
      correctIndex: 2,
      explanation: "A formulação DEEP da IBCT (Christensen, Doss & Jacobson, 2020) sintetiza a história do casal de modo não culpabilizante: Diferenças naturais entre os parceiros, Sensibilidades Emocionais de cada história, Estressores Externos que reduzem recursos e Padrões de Interação (como demanda-retirada) que polarizam o casal."
    },
    {
      id: "beh-teoria-vertentes-e14",
      difficulty: "medio",
      question: "Na IBCT (Jacobson & Christensen, 1996), além da 'união empática' e do 'desapego unificado', qual é o propósito da terceira estratégia de aceitação chamada 'construção de tolerância' (tolerance building)?",
      options: [
        "Convencer um dos cônjuges a suportar violência psicológica ou desrespeito grave em nome da paz.",
        "Eliminar completamente todas as diferenças de temperamento entre os dois parceiros.",
        "Aplicar punição negativa mútua cada vez que uma divergência ressurgir no cotidiano.",
        "Atenuar a reatividade dolorosa a diferenças persistentes, reconhecendo aspectos positivos ligados a elas e promovendo autocuidado."
      ],
      correctIndex: 3,
      explanation: "Na IBCT (Jacobson & Christensen, 1996), a construção de tolerância atua quando a aceitação plena ainda é difícil: ajuda o casal a enxergar o lado funcional da diferença (ex.: prudência ligada à lentidão), dessensibilizar-se diante do gatilho e fortalecer recursos próprios de autocuidado — jamais tolerando abuso."
    },
    {
      id: "beh-teoria-vertentes-e15",
      difficulty: "dificil",
      question: "Na IBCT (Jacobson & Christensen, 1996; Christensen et al., 2020), como o processo de 'polarização' e a 'armadilha mútua' (mutual trap) explicam o agravamento do clássico padrão demanda-retirada em casais em crise?",
      options: [
        "Cada parceiro tenta forçar o outro a mudar coercitivamente, o que intensifica o polo oposto e convence ambos de que o outro é o único problema.",
        "Ambos os parceiros concordam prontamente em mudar, mas sofrem saciação rápida pelo excesso de reforçamento positivo.",
        "O padrão decorre exclusivamente de falta de informações técnicas sobre como formular pedidos claros.",
        "A polarização surge somente quando o terapeuta utiliza técnicas de união empática precocemente."
      ],
      correctIndex: 0,
      explanation: "Na IBCT (Christensen et al., 2020), quanto mais o parceiro 'demandante' pressiona e critica buscando proximidade, mais o parceiro 'retraído' se afasta buscando paz — o que amplia ainda mais a pressão do primeiro. Essa polarização cria a armadilha mútua, onde a solução tentada por cada um perpetua a dor de ambos."
    },
    {
      id: "beh-teoria-vertentes-e16",
      difficulty: "dificil",
      question: "Durante uma sessão de IBCT, uma esposa acusa o marido em tom ríspido: 'Você só pensa no trabalho e nunca se importa com a nossa casa!'. Ao explorar a dor oculta sob essa acusação ('Você sente solidão e medo de não ser prioridade para ele'), o terapeuta promove o deslocamento clínico de:",
      options: [
        "Comportamento verbal ecoico para comportamento textual estruturado.",
        "Emoções duras (raiva/acusação que evocam defesa) para emoções suaves (vulnerabilidade que evoca empatia).",
        "Reforçamento natural contingente para contratos arbitrários de troca de tarefas domésticas.",
        "Aceitação emocional unificada para extinção operante total das demandas afetivas."
      ],
      correctIndex: 1,
      explanation: "Jacobson e Christensen (1996) diferenciaram emoções duras (raiva, desprezo, acusação — que evocam contra-ataque ou fuga) de emoções suaves (tristeza, medo, solidão, anseio de conexão). Na união empática, revelar a emoção suave transforma o estímulo aversivo em oportunidade de aproximação compassiva."
    },
    {
      id: "beh-teoria-vertentes-e17",
      difficulty: "dificil",
      question: "Embora a aceitação seja a marca distintiva da IBCT (Jacobson & Christensen, 1996), a abordagem é 'integrativa' porque conserva intervenções de mudança deliberada (troca comportamental e treino de comunicação/resolução de problemas). Como essas técnicas diferem na IBCT frente à TBCT tradicional?",
      options: [
        "Na IBCT são aplicadas antes da formulação DEEP por meio de contratos rígidos de troca quid pro quo.",
        "Na IBCT substituem integralmente a aceitação assim que o casal completa a segunda sessão.",
        "Na IBCT são aplicadas sob base de aceitação, privilegiando mudanças voluntárias e contingências naturais em vez de regras coercitivas.",
        "Na IBCT proíbem qualquer negociação prática sobre finanças, filhos ou divisão de rotina."
      ],
      correctIndex: 2,
      explanation: "Christensen, Doss e Jacobson (2020) mostram que, quando a aceitação já desarmou a luta de poder, técnicas de mudança deliberada (como troca comportamental focada em aumentar gestos positivos voluntários, sem contabilidade punitiva quid pro quo) funcionam com muito maior adesão e durabilidade."
    },
    {
      id: "beh-teoria-vertentes-e18",
      difficulty: "dificil",
      question: "Em 'Functional Analytic Psychotherapy' (1991), Kohlenberg e Tsai desenvolveram uma teoria comportamental radical do 'Self' (experiência do eu). Como explicam a formação de um senso de self frágil ou instável (como em clientes altamente dependentes da aprovação alheia)?",
      options: [
        "Como defeito neurológico congênito que impede a aquisição de qualquer operante verbal básico.",
        "Como excesso de contato com estímulos privados próprios sem atenção às normas culturais.",
        "Como consequência inevitável da aplicação da Regra 3 durante processos psicoterapêuticos breves.",
        "Como história de invalidação em que tatos como 'eu quero' ou 'eu sinto' ficaram sob controle excessivo de estímulos públicos externos."
      ],
      correctIndex: 3,
      explanation: "Kohlenberg e Tsai (1991) propuseram que a unidade 'Eu' emerge quando 'eu vejo/sinto/quero' passa do controle público para o controle de estímulos privados estáveis. Em lares invalidantes ou abusivos, o relato de si fica sob controle das reações alheias, gerando vazio, confusão identitária e hipersensibilidade à crítica."
    },
    {
      id: "beh-teoria-vertentes-e19",
      difficulty: "dificil",
      question: "Na prática avançada da Regra 2 da FAP (Tsai et al., 2009), qual cuidado clínico e ético separa uma evocação terapêutica genuína de CRBs de uma provocação artificial ou iatrogênica em sessão?",
      options: [
        "Evocar dentro da relação autêntica e calibrada à capacidade atual do cliente, mirando viabilizar CRB2s reforçáveis e não provocar sofrimento gratuito.",
        "Criar crises artificiais inesperadas e mentir deliberadamente ao cliente para testar seu limite de raiva.",
        "Impedir o cliente de expressar qualquer concordância com o terapeuta até que surja choro intenso.",
        "Aplicar roteiros idênticos de confronto para todos os pacientes independentemente da formulação de caso."
      ],
      correctIndex: 0,
      explanation: "Kohlenberg e Tsai (1991) e Tsai et al. (2009) enfatizam que a evocação em FAP jamais deve ser manipulação teatral ou provocação aversiva: ela ocorre naturalmente dentro de uma relação respeitosa, ajustada à zona de risco tolerável do cliente, com o propósito claro de abrir espaço para CRB2s."
    },
    {
      id: "beh-teoria-vertentes-e20",
      difficulty: "dificil",
      question: "Imagine um estudo impecavelmente controlado em delineamento de reversão (ABAB) que ensina um adulto a empilhar moedas em velocidade recorde usando choque elétrico leve nos erros, sem qualquer utilidade para sua vida. À luz de Baer, Wolf e Risley (1968) e Wolf (1978), como classificar esse estudo?",
      options: [
        "Como exemplo modelar de ABA completa, pois cumpriu integralmente o rigor da dimensão analítica.",
        "Como análise experimental tecnicamente controlada, mas fora da ABA ética por violar a dimensão aplicada e a validade social.",
        "Como intervenção clínica em FAP, por empregar contingências imediatas na relação entre pesquisador e participante.",
        "Como modelo contemporâneo de IBCT, por priorizar mudança comportamental direta acima de emoções."
      ],
      correctIndex: 1,
      explanation: "Baer, Wolf e Risley (1968) deixaram claro que cumprir apenas o rigor experimental ('analítica') não define ABA: sem relevância social real ('aplicada') e sem aceitabilidade ética de metas e procedimentos ('validade social', Wolf, 1978), a intervenção perde legitimidade na Análise do Comportamento Aplicada."
    }
  ]);

  // =========================================================================
  // 6. FOBIAS & ESQUIVA (20 novas perguntas)
  // =========================================================================
  add("beh-problema-fobias", [
    {
      id: "beh-problema-fobias-e01",
      difficulty: "facil",
      question: "Na construção da hierarquia de ansiedade da dessensibilização sistemática (Wolpe, 1958) e em protocolos contemporâneos de exposição, o terapeuta utiliza a escala SUDS (Unidades Subjetivas de Desconforto). Qual é a utilidade prática dessa escala?",
      options: [
        "Diagnosticar biologicamente alterações hormonais sem precisar ouvir o relato do cliente.",
        "Substituir a exposição real por pontuações numéricas aplicadas apenas no encerramento da terapia.",
        "Medir exclusivamente a frequência cardíaca basal do paciente em repouso durante o sono.",
        "Quantificar o nível subjetivo de ansiedade (ex.: 0 a 100) para ordenar gatilhos e monitorar a exposição."
      ],
      correctIndex: 3,
      explanation: "Criada por Joseph Wolpe (1958), a escala SUDS (Subjective Units of Distress Scale) permite ao cliente traduzir seu grau de medo diante de cada item fóbico em uma métrica compartilhada, orientando a montagem da hierarquia e o acompanhamento clínico das exposições."
    },
    {
      id: "beh-problema-fobias-e02",
      difficulty: "facil",
      question: "Para induzir a resposta fisiológica incompatível com a ansiedade na dessensibilização sistemática, Joseph Wolpe (1958) adaptou o Relaxamento Muscular Progressivo originalmente desenvolvido por Edmund Jacobson. Em que consiste esse treino?",
      options: [
        "Tensionar e relaxar sequencialmente grupos musculares para discriminar e reduzir a tensão somática.",
        "Hiperventilar rapidamente durante dois minutos para induzir tontura e acelerar os batimentos cardíacos.",
        "Imobilizar o corpo inteiro sem qualquer movimento muscular enquanto se recitam fórmulas lógicas.",
        "Expor o paciente de surpresa ao item mais assustador da hierarquia logo na primeira sessão."
      ],
      correctIndex: 0,
      explanation: "Wolpe (1958) abreviou o Relaxamento Muscular Progressivo de Jacobson (1938) como resposta antagônica à ativação simpática: alternar breve contração e soltura muscular ensina o paciente a identificar sinais precoces de tensão e ativar o relaxamento antes de pareá-lo aos itens fóbicos."
    },
    {
      id: "beh-problema-fobias-e03",
      difficulty: "facil",
      question: "Ao comparar exposição in vivo (contato real com o objeto ou local temido) e exposição imaginária no tratamento de fobias específicas, o que indicam consistentemente os ensaios clínicos comportamentais (Barlow, 2002; Wolitzky-Taylor et al., 2008)?",
      options: [
        "A exposição imaginária produz resultados sempre superiores à exposição in vivo para qualquer fobia.",
        "A exposição in vivo tende a ser mais eficaz e generalizável, ficando a imaginária para cenários inviáveis ou preparo.",
        "Ambas são contraindicadas em fobias específicas de animais ou altura devido ao risco de trauma.",
        "A exposição in vivo só funciona quando acompanhada de hipnose profunda e amnésia pós-sessão."
      ],
      correctIndex: 1,
      explanation: "Meta-análises (Wolitzky-Taylor et al., 2008; Barlow, 2002) confirmam a superioridade da exposição in vivo para fobias específicas por promover contato direto com pistas sensoriais reais e forte desconfirmação de ameaça; a imaginária continua útil quando o estímulo não é reproduzível facilmente (ex.: tempestades raras) ou como degrau preparatório."
    },
    {
      id: "beh-problema-fobias-e04",
      difficulty: "facil",
      question: "Qual diferença operacional separa o procedimento comportamental de inundação (flooding) da dessensibilização sistemática clássica de Wolpe?",
      options: [
        "Na inundação o paciente pode escapar do estímulo assim que o desconforto atingir nível moderado.",
        "Na inundação o paciente nunca tem contato real nem imaginário com o estímulo mais temido.",
        "Na inundação ocorre exposição direta e prolongada a estímulos de alta ansiedade, sem hierarquia lenta nem relaxamento prévio.",
        "Na inundação aplicam-se estímulos aversivos punitivos cada vez que o paciente relata medo."
      ],
      correctIndex: 2,
      explanation: "Enquanto a dessensibilização sistemática (Wolpe, 1958) progride suavemente por hierarquia associada a relaxamento, a inundação (flooding) expõe o cliente diretamente ao topo da hierarquia com bloqueio de fuga até a queda da ansiedade — sendo eficaz, mas exigindo consentimento cuidadoso pelo alto risco de desistência."
    },
    {
      id: "beh-problema-fobias-e05",
      difficulty: "facil",
      question: "Muitos pacientes com fobia intensa de cobras, aviões ou sangue nunca sofreram um acidente ou trauma direto com esses estímulos. Para explicar essa lacuna do modelo pavloviano puro, Stanley Rachman (1977) propôs a teoria das três vias de aquisição do medo. Quais são elas?",
      options: [
        "Privação biológica, saciação rápida e extinção respondente incompleta.",
        "Trauma físico direto, herança de memórias episódicas e conflito edípico inconsciente.",
        "Esquema de razão fixa, esquema de intervalo variável e economia de fichas.",
        "Condicionamento clássico direto, aprendizagem vicária (observação) e transmissão de informações/instruções."
      ],
      correctIndex: 3,
      explanation: "Stanley Rachman (1977) ampliou o modelo de condicionamento direto ao mostrar que medos fóbicos também se instalam por modelação vicária (ver pais em pânico diante de um inseto) e por instruções ou informações alarmistas (regras verbais sobre perigos), frequentemente interagindo entre si."
    },
    {
      id: "beh-problema-fobias-e06",
      difficulty: "facil",
      question: "Um paciente com fobia específica de sangue-injeção-ferimento (SIF) relata que, ao ver uma agulha ou sangue, primeiro sente o coração acelerar e logo em seguida tem tontura, palidez e desmaio. Por que o relaxamento clássico de Wolpe é inadequado isoladamente nesse subtipo?",
      options: [
        "Porque a resposta vasovagal bifásica envolve queda súbita da pressão arterial, que o relaxamento pode agravar.",
        "Porque pacientes com fobia de sangue não apresentam nenhum medo condicionado, apenas desatenção.",
        "Porque a fobia de sangue é imune a qualquer protocolo comportamental de exposição in vivo.",
        "Porque o relaxamento eleva perigosamente a pressão arterial acima de limites cardiovasculares seguros."
      ],
      correctIndex: 0,
      explanation: "Diferentemente de outras fobias (em que predomina ativação simpática sustentada), a fobia SIF exibe frequentemente resposta bifásica: elevação inicial seguida de bradicardia e hipotensão parassimpática (síncope vasovagal). Induzir relaxamento aprofunda a queda pressórica e facilita o desmaio (Öst, 1987)."
    },
    {
      id: "beh-problema-fobias-e07",
      difficulty: "facil",
      question: "Qual técnica comportamental específica foi criada por Lars-Göran Öst e colaboradores (1987) para combinar com a exposição in vivo no tratamento da fobia de sangue-injeção-ferimento com histórico de desmaio?",
      options: [
        "Inundação imaginária associada a respiração lenta e relaxamento muscular profundo.",
        "Tensão Aplicada (Applied Tension), contraindo grandes músculos para elevar a pressão arterial e evitar síncope.",
        "Punição negativa contingente a qualquer relato de tontura durante a coleta de exames.",
        "Bloqueio de memória por distração auditiva constante com fones de ouvido na sala de coleta."
      ],
      correctIndex: 1,
      explanation: "Na Tensão Aplicada (Öst & Sterner, 1987), o paciente aprende a tensionar braços, tronco e pernas por 10 a 15 segundos aos primeiros sinais de tontura, elevando rapidamente a pressão arterial e impedindo a síncope vasovagal — o que viabiliza permanecer na exposição in vivo até a superação da fobia."
    },
    {
      id: "beh-problema-fobias-e08",
      difficulty: "medio",
      question: "Na Teoria do Processamento Emocional (Foa & Kozak, 1986), modelo clássico que orientou décadas de terapia de exposição baseada em habituação, quais três indicadores eram considerados sinais de sucesso do processo terapêutico?",
      options: [
        "Supressão imediata da ansiedade com ansiolíticos, ausência de ativação emocional e distração constante.",
        "Evitação completa do gatilho, aumento da esquiva sinalizada e manutenção de amuletos de segurança.",
        "Ativação inicial da estrutura de medo, habituação intra-sessão e habituação entre sessões.",
        "Eliminação total da memória original por hipnose e substituição por regras verbais abstratas."
      ],
      correctIndex: 2,
      explanation: "Foa e Kozak (1986) propuseram que a terapia de exposição exigia ativar a rede de medo e incorporar informações incompatíveis, tradicionalmente monitoradas pela queda do medo dentro da sessão (intra-sessão) e pela redução do pico inicial nas sessões seguintes (entre-sessões) — critério posteriormente revisado por Craske et al."
    },
    {
      id: "beh-problema-fobias-e09",
      difficulty: "medio",
      question: "No modelo contemporâneo de Aprendizagem Inibitória (Craske et al., 2014), qual princípio central orienta o planejamento de cada exercício de exposição para fobia específica ou agorafobia?",
      options: [
        "Garantir que o paciente permaneça totalmente relaxado e nunca sinta ansiedade acima de SUDS 20.",
        "Encerrar o exercício obrigatoriamente apenas quando o SUDS chegar a zero absoluto, ignorando o que o cliente previa.",
        "Permitir comportamentos de segurança permanentes para que a sessão transcorra sem desconforto algum.",
        "Maximizar a violação de expectativas, testando previsões explícitas de catástrofe até o desfecho real desconfirmá-las."
      ],
      correctIndex: 3,
      explanation: "Craske et al. (2014) mudaram o foco da exposição de 'baixar o medo na hora' para 'maximizar o erro de predição': o clínico explicita antes a ameaça prevista ('se ficar 15 minutos no metrô, vou desmaiar e perder o controle') e sustenta a exposição tempo suficiente para violar categoricamente essa expectativa."
    },
    {
      id: "beh-problema-fobias-e10",
      difficulty: "medio",
      question: "Uma revisão empírica influente conduzida por Michelle Craske e colaboradores (2008, 2014) desafiou uma crença tradicional dos terapeutas de exposição sobre a habituação intra-sessão. Qual achado sustenta essa virada clínica?",
      options: [
        "A queda do medo dentro da sessão não prediz de forma consistente o sucesso de longo prazo; tolerar o medo e violar expectativas são mais decisivos.",
        "Pacientes cujo medo cai durante a sessão sempre sofrem recaída imediata na semana seguinte.",
        "Quanto menor for a ansiedade sentida no início da exposição, maior será a aprendizagem inibitória final.",
        "A aprendizagem inibitória só acontece quando o paciente faz relaxamento muscular antes e depois de cada tentativa."
      ],
      correctIndex: 0,
      explanation: "Craske et al. (2008, 2014) mostraram que nem a redução do medo intra-sessão nem o nível final baixo na sessão são preditores robustos de melhora no follow-up. Assim, o terapeuta não precisa ficar preso a esperar o SUDS cair para encerrar uma tentativa, desde que a expectativa catastrófica tenha sido claramente violada."
    },
    {
      id: "beh-problema-fobias-e11",
      difficulty: "medio",
      question: "Nos experimentos clássicos de Murray Sidman (1953) sobre esquiva não sinalizada (free-operant avoidance), ratos pressionavam uma barra regularmente para adiar choques elétricos programados em intervalos fixos, sem que houvesse qualquer luz ou som de aviso prévio. Qual implicação teórica esse achado trouxe à teoria bifatorial original de Mowrer?",
      options: [
        "Provou que a esquiva só pode ocorrer quando existe um estímulo externo explícito de perigo.",
        "Mostrou que a esquiva se mantém mesmo sem sinal externo explícito, desafiado o modelo estrito de EC externo.",
        "Confirmou que respostas de esquiva extinguem-se espontaneamente após duas tentativas sem choque.",
        "Demonstrou que a esquiva é exclusivamente um reflexo pavloviano incondicionado sem componente operante."
      ],
      correctIndex: 1,
      explanation: "A esquiva de Sidman (1953) mostrou que organismos mantêm taxas estáveis de esquiva sem nenhum EC exteroceptivo sinalizando o choque (usando apenas a passagem do tempo ou redução da frequência global de choques), levando a formulações operantes molares (Herrnstein, 1969) e ampliando o modelo original de Mowrer."
    },
    {
      id: "beh-problema-fobias-e12",
      difficulty: "medio",
      question: "No tratamento de fobias de alto custo logístico ou difícil controle ambiental — como fobia de voar de avião (aerofobia) ou de alturas extremas (acrofobia) — qual é o papel respaldado por evidências da Terapia de Exposição em Realidade Virtual (VRET)?",
      options: [
        "Substituir definitivamente qualquer contato real futuro, pois o paciente não precisará mais voar.",
        "Induzir relaxamento dissociativo para distrair o cérebro do cenário fóbico simulado.",
        "Permitir exposição controlada, repetível e graduada a cenários difíceis, com eficácia robusta e ponte para o in vivo.",
        "Aplicar punição positiva virtual sempre que o paciente fechar os olhos durante o simulador."
      ],
      correctIndex: 2,
      explanation: "Meta-análises (Carl et al., 2019; Powers & Emmelkamp, 2008) indicam que a VRET alcança tamanhos de efeito elevados em fobias como voar e alturas, permitindo repetir decolagens e turbulências com total controle paramétrico e facilitando a posterior transição para situações in vivo reais."
    },
    {
      id: "beh-problema-fobias-e13",
      difficulty: "medio",
      question: "Lars-Göran Öst (1989) desenvolveu o protocolo de Tratamento em Sessão Única (One-Session Treatment — OST), amplamente validado para fobias específicas de animais, alturas e espaços fechados. Qual é a estrutura característica desse protocolo?",
      options: [
        "Uma única entrevista psicoeducativa de 50 minutos seguida de leituras domiciliares sem exposição.",
        "Um único encontro de relaxamento guiado com áudio gravado sem aproximação do objeto fóbico.",
        "Uma sessão de inundação sem consentimento na qual o paciente é trancado com o estímulo temido.",
        "Uma sessão massiva (até 3 horas) integrando exposição in vivo gradual, modelação participante e testes de expectativa."
      ],
      correctIndex: 3,
      explanation: "O OST de Öst (1989, 2012) condensa exposição in vivo gradual, modelação pelo terapeuta e experimentos comportamentais em uma sessão intensiva de até 3 horas com consentimento explícito, alcançando altas taxas de remissão clínica mantidas em acompanhamentos de longo prazo."
    },
    {
      id: "beh-problema-fobias-e14",
      difficulty: "medio",
      question: "Durante uma exposição in vivo em um shopping lotado, um paciente com agorafobia mantém fones com música no volume máximo e faz cálculos mentais rápidos o tempo todo para não perceber o ambiente nem a taquicardia. Do ponto de vista funcional da exposição, essas estratégias atuam como:",
      options: [
        "Esquivas encobertas/sutis que bloqueiam a atenção ao EC e enfraquecem a aprendizagem inibitória.",
        "Técnicas ideais de contracondicionamento que aceleram a extinção do medo do shopping.",
        "Provas de que a violação de expectativas já ocorreu de modo completo e permanente.",
        "Formas equivalentes à Tensão Aplicada indicadas para qualquer transtorno de ansiedade."
      ],
      correctIndex: 0,
      explanation: "Na terapia de exposição (Barlow, 2002; Craske et al., 2014), distração deliberada e neutralização cognitiva funcionam como esquivas sutis (comportamentos de segurança encobertos): impedem o processamento pleno do estímulo temido e atribuem a ausência de catástrofe à distração, limitando a generalização."
    },
    {
      id: "beh-problema-fobias-e15",
      difficulty: "dificil",
      question: "Um paciente com fobia de cães conclui com sucesso várias sessões de exposição no jardim da clínica (contexto B), perdendo totalmente o medo ali; semanas depois, ao encontrar um cão no parque de seu bairro (contexto C) ou na praça onde foi mordido (contexto A), o medo retorna abruptamente. Mark Bouton (1993, 2002) denominou esse mecanismo de retorno do medo:",
      options: [
        "Reinstalação incondicionada provocada por um novo ataque físico direto do animal.",
        "Renovação contextual (renewal — ABA ou ABC), pois a memória de extinção é altamente dependente do contexto.",
        "Recuperação espontânea simples causada apenas pela passagem de tempo no mesmo local.",
        "Inibição latente tardia resultante do excesso de exposição no jardim da clínica."
      ],
      correctIndex: 1,
      explanation: "Bouton (1993, 2002) demonstrou que, diferentemente da aquisição original (que generaliza amplamente), a aprendizagem de extinção é fortemente controlada pelo contexto em que foi treinada. Mudar de volta ao contexto original (ABA) ou a um novo (ABC) provoca renovação do medo — razão pela qual Craske et al. (2014) prescrevem exposições em múltiplos contextos variados."
    },
    {
      id: "beh-problema-fobias-e16",
      difficulty: "dificil",
      question: "Após extinguir com êxito uma fobia de dirigir em rodovias, um motorista sofre um susto súbito e intenso (estressor aversivo não relacionado diretamente ao treino, como uma freada brusca como passageiro ou crise aguda de estresse) e volta a temer dirigir naquela mesma via. Na classificação de retorno do medo de Bouton (2002), trata-se de:",
      options: [
        "Renovação contextual puramente espacial sem presença de evento aversivo.",
        "Contracondicionamento recíproco bem-sucedido por exposição massiva.",
        "Reinstalação (reinstatement), em que um evento aversivo pós-extinção reativa a expectativa de ameaça.",
        "Tensão da razão provocada pelo excesso de horas seguidas na direção."
      ],
      correctIndex: 2,
      explanation: "Na reinstalação (Bouton, 2002; Craske et al., 2014), a apresentação de um EI ou estressor aversivo não sinalizado após a extinção reativa a memória excitatória original ligada ao contexto, produzindo retorno da resposta de medo. Preparar o paciente para esse fenômeno previne desmoralização e recaída evitativa."
    },
    {
      id: "beh-problema-fobias-e17",
      difficulty: "dificil",
      question: "Baseando-se nos achados de Rescorla (2006), Michelle Craske e colaboradores (2014) recomendam a estratégia de 'Exposição Aprofundada' (Deepened Extinction) para fortalecer a aprendizagem inibitória. Como essa técnica é conduzida clinicamente?",
      options: [
        "Reduzir progressivamente a dificuldade dos itens da hierarquia até extinguir apenas o estímulo mais leve.",
        "Substituir todos os estímulos reais por imagens mentais cada vez mais distantes e abstratas.",
        "Administrar sedativos antes da exposição para aprofundar o estado de relaxamento fisiológico.",
        "Extinguir separadamente dois estímulos temidos (ex.: elevador e tontura interoceptiva) e depois combiná-los juntos."
      ],
      correctIndex: 3,
      explanation: "Na exposição aprofundada (Rescorla, 2006; Craske et al., 2014), apresentar simultaneamente dois ECs já parcialmente extintos (ex.: andar de elevador após provocar leve falta de ar) gera uma expectativa somada maior de ameaça; quando a catástrofe não ocorre, o erro de predição ampliado produz aprendizagem inibitória mais profunda e menor retorno do medo."
    },
    {
      id: "beh-problema-fobias-e18",
      difficulty: "dificil",
      question: "Além de violar expectativas e remover sinais de segurança, quais duas estratégias adicionais derivadas da neurociência da extinção são recomendadas por Craske et al. (2014) para otimizar a terapia de exposição?",
      options: [
        "Variar estímulos, ordem e intervalos da exposição (em vez de rigidez linear) e incentivar rotulação afetiva ('sinto medo e aperto no peito').",
        "Seguir rigorosamente a mesma ordem crescente de SUDS em local idêntico e proibir o cliente de nomear emoções.",
        "Manter intervalos idênticos entre sessões e exigir que o cliente repita frases otimistas negando sentir ansiedade.",
        "Combinar exposição com punição negativa para lapsos de atenção e manter sempre um acompanhante protetor."
      ],
      correctIndex: 0,
      explanation: "Craske et al. (2014) mostram que a variabilidade (alternar níveis de dificuldade, estímulos e contextos) gera maior retenção de longo prazo apesar de maior ansiedade momentânea, enquanto a rotulação afetiva (affect labeling; Lieberman et al.) ativa o córtex pré-frontal ventrolateral, atenuando a amígdala e consolidando a aprendizagem inibitória."
    },
    {
      id: "beh-problema-fobias-e19",
      difficulty: "dificil",
      question: "Embora influente, a Teoria Bifatorial de Mowrer (1947, 1960) enfrentou críticas empíricas importantes (Seligman, 1971; Rachman, 1977; Mineka, 1979). Qual paradoxo experimental desafiou diretamente a formulação original de Mowrer?",
      options: [
        "A constatação de que o medo condicionado nunca pode ser instalado por choques em laboratório.",
        "A extrema resistência à extinção da esquiva mesmo quando o medo fisiológico cai e o animal não encontra mais o EI.",
        "A descoberta de que o reforçamento negativo nunca aumenta a probabilidade de respostas de fuga.",
        "A prova de que todas as fobias clínicas humanas derivam exclusivamente de traumas físicos diretos."
      ],
      correctIndex: 1,
      explanation: "Na teoria original de Mowrer, se a esquiva impede o contato com o EI por centenas de tentativas, o EC deveria extinguir-se e a esquiva deveria parar — mas experimentos (Solomon, Kamin & Wynne, 1953) mostraram esquiva quase inextinguível e dessincronia entre medo e esquiva, impulsionando modelos de sinais de segurança, preparação biológica e aprendizagem inibitória."
    },
    {
      id: "beh-problema-fobias-e20",
      difficulty: "dificil",
      question: "No modelo de aprendizagem inibitória (Brooks & Bouton, 1994; Craske et al., 2014), recomenda-se cautela ao distinguir 'pistas de recuperação' (retrieval cues) de 'sinais de segurança' (safety signals). Qual critério funcional os diferencia clinicamente?",
      options: [
        "Pistas de recuperação são sempre medicamentos ansiolíticos; sinais de segurança são sempre objetos materiais.",
        "Não existe diferença funcional: qualquer objeto ou lembrete carregado pelo paciente bloqueia totalmente a extinção.",
        "Pistas de recuperação evocam a memória do aprendizado seguro da terapia sem impedir a ameaça; sinais de segurança levam o cliente a atribuir sua proteção ao amuleto.",
        "Sinais de segurança aumentam o erro de predição durante a exposição; pistas de recuperação eliminam o contato com o EC."
      ],
      correctIndex: 2,
      explanation: "Brooks e Bouton (1994) e Craske et al. (2014) esclarecem que uma pista de recuperação (ex.: uma frase mental ou pulseira discreta pareada ao treino de extinção) reativa a memória inibitória em contextos novos — porém deve ser usada com parcimônia para não se converter em sinal de segurança ('só estou salvo porque trouxe isso'), o que protegeria o EC da extinção."
    }
  ]);

  // =========================================================================
  // 7. PROCRASTINAÇÃO & MUDANÇA DE HÁBITOS (26 novas perguntas)
  // =========================================================================
  add("beh-problema-habitos", [
    {
      id: "beh-problema-habitos-e01",
      difficulty: "facil",
      question: "Para praticar violão diariamente e reduzir o tempo em frente à televisão, um cliente passa a deixar o violão afinado num suporte no centro da sala e guarda o controle remoto sem pilhas em uma gaveta distante. Essa modificação ambiental manipula diretamente:",
      options: [
        "O esforço (custo de resposta) e a saliência de Sds, facilitando o hábito desejado e dificultando o concorrente.",
        "A extinção respondente dos reflexos musicais incondicionados do cliente.",
        "A punição positiva automática aplicada pela presença visível do instrumento.",
        "O esquema de intervalo fixo que controla a programação televisiva noturna."
      ],
      correctIndex: 0,
      explanation: "Na mudança comportamental de hábitos (Skinner, 1953; Martin & Pear, 2019), reduzir o atrito (esforço de resposta) do comportamento desejado enquanto se eleva o custo de resposta do hábito concorrente altera rapidamente a alocação de tempo sem depender de 'força de vontade' abstrata."
    },
    {
      id: "beh-problema-habitos-e02",
      difficulty: "facil",
      question: "No paradigma experimental clássico de autocontrole estudado por Rachlin e Green (1972) e Ainslie (1975), como se define tecnicamente uma escolha de 'autocontrole' em contraste com uma escolha 'impulsiva'?",
      options: [
        "Escolher sempre o reforçador mais imediato, independentemente do prejuízo futuro envolvido.",
        "Optar por um reforçador maior e mais atrasado (LL) em vez de um reforçador menor e imediato (SS).",
        "Renunciar definitivamente a qualquer reforçador positivo em nome da disciplina punitiva.",
        "Alternar aleatoriamente entre tarefas difíceis e distrações sem critérios de consequência."
      ],
      correctIndex: 1,
      explanation: "Na análise experimental do autocontrole (Rachlin & Green, 1972; Ainslie, 1975), a escolha impulsiva favorece um reforçador menor e mais imediato (smaller-sooner, SS), ao passo que o autocontrole consiste em emitir escolhas que viabilizam o reforçador maior e atrasado (larger-later, LL)."
    },
    {
      id: "beh-problema-habitos-e03",
      difficulty: "facil",
      question: "Um pós-graduando trava e procrastina por semanas diante do item 'escrever a tese' na sua agenda; ao subdividi-lo em 'abrir o arquivo e redigir 3 tópicos da introdução hoje', consegue iniciar em cinco minutos. Por que essa análise de tarefas (task analysis) reduz a procrastinação?",
      options: [
        "Porque aumenta o atraso dos reforçadores finais, fortalecendo o desconto hiperbólico.",
        "Porque elimina completamente o esforço intelectual necessário para concluir a pesquisa.",
        "Porque reduz a ambiguidade e a aversividade inicial, definindo um passo concreto e reforçável de imediato.",
        "Porque substitui o condicionamento operante por condicionamento clássico de segunda ordem."
      ],
      correctIndex: 2,
      explanation: "Metas amplas e ambíguas funcionam como estímulos altamente aversivos sem sinalizar claramente qual ação executar (Steel, 2007; Martin & Pear, 2019). Fracioná-las por análise de tarefas reduz o custo inicial e cria marcos rápidos de conclusão que geram reforço imediato."
    },
    {
      id: "beh-problema-habitos-e04",
      difficulty: "facil",
      question: "De acordo com manuais clássicos de modificação do comportamento (Martin & Pear, 2019; Kazdin, 2013), qual conjunto de elementos é indispensável para que um contrato comportamental de mudança de hábitos seja tecnicamente eficaz?",
      options: [
        "Metas genéricas abstratas, ausência de prazos e consequências decididas apenas por impulso.",
        "Exclusivamente cláusulas de punição severa sem previsão de reforçadores ou verificação.",
        "Regras secretas mantidas apenas em pensamento sem qualquer registro observável do progresso.",
        "Definição operacional do comportamento, critério de verificação, prazos claros e consequências contingentes."
      ],
      correctIndex: 3,
      explanation: "Um contrato comportamental rigoroso (Martin & Pear, 2019) especifica exatamente o que fazer, quando e como será medido, qual consequência contingente seguirá o cumprimento ou descumprimento e quem acompanhará o registro — evitando brechas vagas que minam o compromisso."
    },
    {
      id: "beh-problema-habitos-e05",
      difficulty: "facil",
      question: "Uma profissional em home office tenta redigir relatórios complexos no sofá da sala enquanto a família assiste TV ao lado, interrompendo o trabalho constantemente. Sob a ótica do controle de estímulos, qual é o problema central desse arranjo?",
      options: [
        "O ambiente é um Sd fortemente associado ao lazer, evocando respostas concorrentes incompatíveis com o foco.",
        "O sofá atua como estímulo incondicionado eliciador de extinção operante imediata.",
        "A presença da família funciona como reforçamento contínuo da escrita técnica concentrada.",
        "O problema decorre exclusivamente de déficit genético de atenção, sem relação com o ambiente."
      ],
      correctIndex: 0,
      explanation: "Pelo princípio do controle de estímulos (Skinner, 1953; Martin & Pear, 2019), locais historicamente associados a descanso e entretenimento evocam respostas de lazer e dispersão. Dedicar um espaço específico ao trabalho enfraquece a competição de Sds concorrentes."
    },
    {
      id: "beh-problema-habitos-e06",
      difficulty: "facil",
      question: "Muitos clientes procrastinadores justificam sua inação dizendo 'estou esperando sentir motivação para começar a estudar'. Por que a Análise do Comportamento critica esperar pela motivação prévia para mudar hábitos?",
      options: [
        "Porque seres humanos não possuem emoções nem operações motivadoras relevantes na vida adulta.",
        "Porque o engajamento inicial estruturado frequentemente gera contato com reforçadores que produzem a motivação depois.",
        "Porque a motivação só surge quando a pessoa adia a tarefa até o último minuto possível do prazo.",
        "Porque sentir motivação impede o funcionamento do reforçamento positivo durante o estudo."
      ],
      correctIndex: 1,
      explanation: "Na clínica analítico-comportamental (Martell, Addis & Jacobson, 2001; Skinner, 1953), aguardar 'vontade interna' mantém a esquiva passiva; agir primeiro sob arranjos ambientais leves (ativação) permite entrar em contato com o progresso e com reforçadores naturais que, retrospectivamente, geram o sentimento de motivação."
    },
    {
      id: "beh-problema-habitos-e07",
      difficulty: "facil",
      question: "Um cliente que deseja criar o hábito de correr três vezes por semana entra em um grupo de corrida matinal de amigos que celebram a presença uns dos outros. Funcionalmente, por que essa estratégia ajuda a vencer o atraso dos benefícios de saúde?",
      options: [
        "Porque elimina completamente o esforço físico exigido pela corrida aeróbica.",
        "Porque transforma o exercício em punição negativa aplicada pelo grupo social.",
        "Porque introduz reforçadores sociais imediatos que preenchem a lacuna até os ganhos físicos atrasados.",
        "Porque substitui o condicionamento operante por inibição latente das respostas motoras."
      ],
      correctIndex: 2,
      explanation: "Os ganhos cardiovasculares e estéticos do exercício são muito atrasados (logo, fortemente descontados no presente). Vincular o treino a um grupo acolhedor acrescenta reforçamento social imediato e compromisso público (controle antecedente e consequente), sustentando a frequência até os reforços naturais se consolidarem."
    },
    {
      id: "beh-problema-habitos-e08",
      difficulty: "facil",
      question: "Após 20 dias seguindo uma dieta planejada, uma pessoa come uma sobremesa fora do plano no almoço e pensa 'já estraguei tudo mesmo, vou chutar o balde o resto da semana'. Na análise comportamental de hábitos, qual intervenção previne que um lapso isolado vire recaída completa?",
      options: [
        "Impor jejum punitivo severo por três dias para eliminar o prazer associado à sobremesa.",
        "Abandonar o automonitoramento sempre que houver qualquer desvio para evitar frustração.",
        "Esperar o início do próximo mês para retomar o plano de forma absolutamente perfeita.",
        "Diferenciar lapso pontual de recaída, analisar antecedentes do deslize e retomar o plano na refeição seguinte."
      ],
      correctIndex: 3,
      explanation: "Regras dicotômicas ('tudo ou nada') convertem um lapso isolado em estímulo discriminativo para abandono total (efeito da violação de abstinência; Marlatt & Gordon, 1985; Rachlin, 2000). A análise funcional trata o lapso como dado informativo sobre antecedentes/OMs, promovendo retomada imediata sem autopunição."
    },
    {
      id: "beh-problema-habitos-e09",
      difficulty: "facil",
      question: "Para superar o bloqueio de iniciar uma redação difícil, um estudante adota a 'regra dos 5 minutos': compromete-se apenas a abrir o documento e escrever por 5 minutos, podendo parar depois se quiser — mas quase sempre continua por 40 minutos. Qual mecanismo explica esse sucesso?",
      options: [
        "Reduzir drasticamente a aversividade e o custo inicial facilita vencer a fuga e entrar em contato com o progresso.",
        "Limitar o tempo a 5 minutos gera tensão da razão que obriga o estudante a parar imediatamente.",
        "A regra funciona como punição negativa que suprime o desejo de escrever textos longos.",
        "Escrever por 5 minutos elimina qualquer necessidade de controle de estímulos no ambiente."
      ],
      correctIndex: 0,
      explanation: "A aversividade de uma tarefa costuma concentrar-se no momento de transição inicial (CMO-R aversiva). Combinar um passo inicial mínimo de baixíssimo custo quebra o ciclo de esquiva imediata e permite que o estudante entre em contato com o avanço real da tarefa, que passa a reforçar a continuidade."
    },
    {
      id: "beh-problema-habitos-e10",
      difficulty: "medio",
      question: "Na economia clássica racional, assume-se o 'desconto exponencial' (preferências permanecem consistentes ao longo do tempo), mas a análise comportamental (Ainslie, 1975; Mazur, 1987) demonstrou que humanos e animais seguem o 'desconto hiperbólico'. Qual diferença prática crucial decorre da curva hiperbólica?",
      options: [
        "Na curva hiperbólica, as pessoas sempre preferem recompensas atrasadas independentemente da proximidade do prazo.",
        "Na curva hiperbólica, as curvas de valor cruzam-se perto do imediato, explicando por que planejamos agir bem mas cedemos na hora H.",
        "Na curva exponencial ocorre reversão constante de preferências; na hiperbólica jamais há arrependimento.",
        "A curva hiperbólica aplica-se exclusivamente a dinheiro, nunca a saúde, estudo ou sono."
      ],
      correctIndex: 1,
      explanation: "No desconto exponencial, a taxa de desconto é constante no tempo e as curvas nunca se cruzam; já na função hiperbólica (Ainslie, 1975; Mazur, 1987), o valor cai vertiginosamente nos atrasos curtos, fazendo com que a recompensa menor-imediata supere subitamente a maior-atrasada quando fica iminente (reversão de preferências)."
    },
    {
      id: "beh-problema-habitos-e11",
      difficulty: "medio",
      question: "Em 'Breakdown of Will' (2001), George Ainslie propôs o 'agrupamento de escolhas' (choice bundling) como mecanismo central de autocontrole humano. Como esse processo ajuda alguém a resistir a adiar o estudo hoje?",
      options: [
        "Tratando a decisão de hoje como um caso totalmente isolado que não tem impacto algum no futuro.",
        "Eliminando qualquer percepção das consequências futuras para focar apenas no alívio do instante atual.",
        "Percebendo a escolha atual como precedente de uma série inteira de escolhas futuras, somando o valor dos ganhos atrasados.",
        "Aplicando punição física leve toda vez que surgir um pensamento sobre descansar antes da prova."
      ],
      correctIndex: 2,
      explanation: "Ainslie (2001) mostrou que, isoladamente, o prazer imediato de hoje facilmente vence um único benefício futuro descontado; porém, quando o sujeito enquadra sua decisão atual como teste/precedente de um pacote de dezenas de decisões futuras (choice bundling), a soma dos valores futuros agrupados supera a tentação momentânea."
    },
    {
      id: "beh-problema-habitos-e12",
      difficulty: "medio",
      question: "Howard Rachlin (2000) distingue entre 'pré-comprometimento estrito' (como o pacto de Ulisses, em que se amarra fisicamente ao mastro) e 'compromisso suave' (soft commitment). O que caracteriza o compromisso suave no cotidiano?",
      options: [
        "Instalar travas físicas irreversíveis que tornam biologicamente impossível emitir a resposta impulsiva.",
        "Prometer vagamente mudar no ano que vem sem alterar rotinas nem padrões de comportamento.",
        "Transferir o controle de todas as decisões financeiras e pessoais definitivamente a um tutor legal.",
        "Construir padrões comportamentais regulares e valiosos que aumentam o custo simbólico e prático de quebrar a sequência."
      ],
      correctIndex: 3,
      explanation: "Rachlin (2000) apontou que raramente dispomos de travas físicas absolutas ('amarrar-se ao mastro') em todas as áreas da vida; no compromisso suave (soft commitment), manter um padrão contínuo e organizado (como uma rotina diária de leitura ou abstinência) cria uma barreira molar onde quebrar o padrão custa a perda do todo."
    },
    {
      id: "beh-problema-habitos-e13",
      difficulty: "medio",
      question: "Em 'The Science of Self-Control' (2000), Howard Rachlin propõe a perspectiva 'molar' (em contraste com a 'molecular') para compreender hábitos e autocontrole. Qual metáfora e implicação clínica sintetizam a visão molar de Rachlin?",
      options: [
        "Assim como uma sinfonia vale pelo conjunto e não por uma nota isolada, bons hábitos têm valor no padrão estendido, não em um dia isolado.",
        "Cada escolha deve ser maximizada de forma isolada no segundo presente, ignorando padrões semanais.",
        "O autocontrole depende unicamente de mecanismos neuroquímicos moleculares independentes do ambiente.",
        "Fazer um único dia de exercício produz exatamente o mesmo reforçador natural que meses de consistência."
      ],
      correctIndex: 0,
      explanation: "Rachlin (2000) usou a analogia da música: ouvir uma única nota (nível molecular) não tem valor estético; o valor emerge do padrão estendido no tempo (nível molar). De modo análogo, fumar um cigarro ou faltar a um treino isolado parece vantajoso no nível molecular, mas destrói o padrão valioso de saúde no nível molar."
    },
    {
      id: "beh-problema-habitos-e14",
      difficulty: "medio",
      question: "Em programas analítico-comportamentais de adesão a metas (como finalizar um TCC ou manter frequência na academia), empregam-se 'contratos de depósito' (deposit contracts), nos quais o participante deposita um valor prévio que é devolvido em parcelas a cada meta cumprida ou doado caso falhe. Como essa contingência combate o desconto hiperbólico?",
      options: [
        "Elevando a distância temporal das consequências para treinar paciência extrema.",
        "Trazendo consequências tangíveis imediatas (evitar perda e recuperar depósito) para o momento da escolha diária.",
        "Substituindo totalmente a necessidade de definir metas comportamentais observáveis.",
        "Convertendo o hábito desejado em um reflexo respondente pavloviano incondicionado."
      ],
      correctIndex: 1,
      explanation: "Contratos de depósito (Dallery, Raiff & Grabinski, 2013; Martin & Pear, 2019) funcionam como pré-comprometimento financeiro: como a perda potencial imediata tem altíssimo peso subjetivo, ela contrabalança o alívio imediato da procrastinação até que o novo hábito se estabilize sob reforçadores naturais."
    },
    {
      id: "beh-problema-habitos-e15",
      difficulty: "medio",
      question: "Um cliente usa um aplicativo gamificado com pontos e medalhas arbitrárias para instalar o hábito de ler 20 minutos por dia; após um mês, desinstala o aplicativo de uma só vez e para totalmente de ler na semana seguinte. Qual falha técnica ocorreu no plano de mudança de hábitos?",
      options: [
        "Uso indevido de reforçadores primários biológicos durante a leitura cotidiana.",
        "Excesso de controle de estímulos naturais que sufocaram o interesse pelos livros.",
        "Ausência de esvanecimento gradual (fading) e de transição para reforçadores naturais ligados ao próprio ler.",
        "Aplicação incorreta de dessensibilização sistemática com relaxamento muscular profundo."
      ],
      correctIndex: 2,
      explanation: "Na modificação comportamental (Cooper et al., 2020; Martin & Pear, 2019), reforçadores arbitrários (pontos, medalhas) servem como ponte inicial, mas precisam ser gradualmente esvanecidos enquanto o hábito é conectado a reforçadores naturais (escolher temas genuinamente interessantes, conversar sobre livros), sob risco de extinção abrupta."
    },
    {
      id: "beh-problema-habitos-e16",
      difficulty: "medio",
      question: "Em vez de tentar proibir totalmente o acesso a séries e redes sociais — o que costumava gerar revolta e abandono do plano —, uma estudante reorganiza sua tarde de modo que só assiste a um episódio após concluir 45 minutos focados de exercícios. Essa aplicação de rotina baseia-se no:",
      options: [
        "Esquema de Tempo Fixo não contingente (TF), entregando a série independentemente do estudo.",
        "Procedimento de punição positiva contingente ao desejo de assistir entretenimento.",
        "Efeito de bloqueio de Kamin aplicado a estímulos digitais concorrentes.",
        "Princípio de Premack, usando atividades de alta probabilidade como reforçadores contingentes de baixa probabilidade."
      ],
      correctIndex: 3,
      explanation: "Aplicar o Princípio de Premack (1959) ao manejo de hábitos transforma antigos competidores (séries, redes sociais, jogos) em aliados funcionais: em vez de proibi-los sob controle aversivo, tornam-se reforçadores imediatos contingentes à conclusão de blocos breves da tarefa de menor probabilidade."
    },
    {
      id: "beh-problema-habitos-e17",
      difficulty: "medio",
      question: "Um cliente observa em seu diário ABC que quase todos os episódios graves de procrastinação e compulsão por vídeos curtos acontecem nas noites em que dormiu menos de 5 horas e pulou o almoço. Na contingência de quatro termos (Michael, 1982), privação de sono e exaustão física operam como:",
      options: [
        "Operações Motivadoras Estabelecedoras (OEs) que ampliam a aversividade da tarefa e o valor do alívio passivo imediato.",
        "Estímulos discriminativos (Sds) que sinalizam alta disponibilidade de reforçadores acadêmicos.",
        "Punições negativas que reduzem a probabilidade futura de abrir aplicativos de vídeo.",
        "Operações Abolidoras que eliminam completamente o valor reforçador das distrações digitais."
      ],
      correctIndex: 0,
      explanation: "Na análise funcional de hábitos (Michael, 1982; Laraway et al., 2003), variáveis contextuais como fadiga severa, sono insuficiente e estresse elevado atuam como OEs: elevam drasticamente o caráter aversivo de tarefas cognitivamente exigentes e tornam o alívio imediato (fuga em telas) muito mais reforçador."
    },
    {
      id: "beh-problema-habitos-e18",
      difficulty: "medio",
      question: "A Terapia de Controle de Estímulos para insônia crônica (Richard Bootzin, 1972) é um dos protocolos comportamentais de mudança de hábitos mais validados da psicologia. Qual diretriz expressa fielmente seu mecanismo analítico-comportamental?",
      options: [
        "Permanecer deitado na cama por horas lendo e usando o celular até que o cansaço físico vença a insônia.",
        "Associar a cama exclusivamente ao sono (e sexo), saindo do quarto se ficar acordado preocupado para restabelecer a cama como Sd de dormir.",
        "Aplicar punição positiva leve sempre que o paciente acordar durante a madrugada.",
        "Substituir o horário regular de acordar por cochilos longos e variáveis ao longo da tarde."
      ],
      correctIndex: 1,
      explanation: "Bootzin (1972) formulou que a insônia persistente decorre de a cama tornar-se estímulo discriminativo e EC para vigília, ruminação e telas. Sair da cama quando não se consegue dormir em ~15-20 minutos e manter horário fixo de despertar restaura a cama como Sd exclusivo para o sono."
    },
    {
      id: "beh-problema-habitos-e19",
      difficulty: "dificil",
      question: "Na equação hiperbólica do desconto do atraso formulada por James Mazur (1987) — em que o valor subjetivo presente V equivale à magnitude A dividida por (1 + k vezes o atraso D) — o que representa clinicamente o parâmetro individual k?",
      options: [
        "A quantidade total de reforçadores primários recebidos durante a infância do indivíduo.",
        "A duração exata em segundos do esquema de intervalo fixo aplicado no laboratório.",
        "A taxa individual de desconto do atraso: quanto maior o valor de k, mais rápido o futuro perde valor e maior a impulsividade.",
        "O nível de inteligência verbal abstrata que anula totalmente a influência do atraso D."
      ],
      correctIndex: 2,
      explanation: "Na equação de Mazur (1987), V = A / (1 + kD), o parâmetro livre k quantifica a inclinação individual do desconto temporal (impulsividade): indivíduos com k elevado desvalorizam abruptamente consequências atrasadas, apresentando maior vulnerabilidade à procrastinação crônica, adicções e escolhas impulsivas."
    },
    {
      id: "beh-problema-habitos-e20",
      difficulty: "dificil",
      question: "No experimento emblemático de Howard Rachlin e Leonard Green (1972) com pombos, quando a escolha entre alimento pequeno imediato (SS) e alimento grande atrasado (LL) ocorria imediatamente, os animais escolhiam SS; porém, quando podiam responder com antecedência (atraso adicional antes da escolha), escolhiam uma tecla que bloqueava o acesso futuro a SS. O que esse achado comprovou?",
      options: [
        "Que organismos não humanos são incapazes de qualquer forma de pré-comprometimento comportamental.",
        "Que o autocontrole depende exclusivamente de linguagem verbal e autorregras morais humanas.",
        "Que pombos preferem sempre a opção de menor magnitude alimentar sob qualquer intervalo de tempo.",
        "Que a reversão de preferências prevista pelo desconto hiperbólico torna o pré-comprometimento antecipado funcionalmente reforçador."
      ],
      correctIndex: 3,
      explanation: "Rachlin e Green (1972) demonstraram experimentalmente o mecanismo do pré-comprometimento (pacto de Ulisses) sem invocar 'força de vontade' mentalista: à distância temporal, LL vale mais que SS, tornando vantajoso emitir uma resposta controladora prévia que remova a tentação impulsiva antes da reversão de preferências."
    },
    {
      id: "beh-problema-habitos-e21",
      difficulty: "dificil",
      question: "Pesquisas sobre desconto do atraso em humanos (Green, Myerson & McFadden, 1997) identificaram o 'efeito de magnitude' (magnitude effect): recompensas muito grandes tendem a ser descontadas a taxas menores do que recompensas pequenas. Como esse achado ajuda a explicar a erosão silenciosa de hábitos saudáveis?",
      options: [
        "Microescolhas diárias envolvem ganhos futuros pequenos por dia isolado, sofrendo taxas altíssimas de desconto frente ao prazer imediato.",
        "Pessoas procrastinam apenas em decisões gigantescas da vida, jamais em pequenos hábitos cotidianos.",
        "Aumentar a magnitude da recompensa futura faz o indivíduo tornar-se ainda mais impulsivo no presente.",
        "O efeito de magnitude demonstra que o atraso temporal não interfere em decisões financeiras ou de saúde."
      ],
      correctIndex: 0,
      explanation: "Green, Myerson e McFadden (1997) mostraram que humanos descontam pequenas quantias muito mais acentuadamente do que grandes quantias. Como um único dia de exercício ou de economia produz um ganho futuro minúsculo isoladamente, o desconto é extremo — justificando técnicas como o agrupamento de escolhas (Ainslie, 2001)."
    },
    {
      id: "beh-problema-habitos-e22",
      difficulty: "dificil",
      question: "Um candidato a um concurso altamente concorrido estuda pouco dizendo: 'A prova é só daqui a um ano e mesmo estudando duro a chance de passar é incerta'. Na economia comportamental (Green & Myerson, 2004; Steel, 2007), quais dois processos somam-se para derrubar drasticamente o valor subjetivo de estudar hoje?",
      options: [
        "Inibição latente sensorial e recuperação espontânea de hábitos anteriores.",
        "Desconto do atraso (distância temporal) somado ao desconto probabilístico (incerteza da recompensa).",
        "Contraste comportamental positivo e reforçamento contínuo de alta densidade.",
        "Extinção respondente da ansiedade e efeito de bloqueio associativo."
      ],
      correctIndex: 1,
      explanation: "Green e Myerson (2004) e a Teoria da Motivação Temporal (Steel, 2007) evidenciam que o valor presente de uma meta cai tanto pelo atraso (delay discounting) quanto pela baixa probabilidade percebida (probability discounting). Quebrar a meta em testes semanais certos e reforçáveis reduz ambos os descontos."
    },
    {
      id: "beh-problema-habitos-e23",
      difficulty: "dificil",
      question: "George Ainslie (2001) analisou por que regras pessoais de autocontrole desmoronam frequentemente por meio de 'exceções racionalizadas' ('só hoje porque foi um dia estressante'). Qual é o efeito funcional de abrir brechas vagas na regra de agrupamento de escolhas?",
      options: [
        "Fortalece o autocontrole ao demonstrar flexibilidade cognitiva ilimitada diante de qualquer impulso.",
        "Não causa nenhum efeito sobre decisões futuras, pois cada episódio é processado isoladamente.",
        "Destrói a credibilidade da regra como precedente do pacote futuro, enfraquecendo o agrupamento e facilitando novas cedências.",
        "Converte automaticamente o desconto hiperbólico em desconto exponencial estável."
      ],
      correctIndex: 2,
      explanation: "Para Ainslie (2001), o poder do choice bundling depende de o sujeito prever que cumprir hoje prediz cumprir amanhã; quando abre exceções sob critérios vagos e subjetivos ('estou cansado'), a fronteira brilhante (bright line) se desfaz, sinalizando que cederá novamente no futuro e colapsando o valor do pacote."
    },
    {
      id: "beh-problema-habitos-e24",
      difficulty: "dificil",
      question: "Um cliente sugere criar um contrato comportamental extremamente punitivo ('se eu procrastinar um dia, tenho que doar todo o meu salário do mês e confessar publicamente meu fracasso'). À luz da análise do controle aversivo (Skinner, 1953; Martin & Pear, 2019), qual é o principal risco técnico dessa proposta?",
      options: [
        "Punições extremas garantem manutenção permanente e prazerosa do hábito sem efeitos colaterais.",
        "Contratos punitivos extremos aumentam imediatamente o reforçamento natural da atividade estudada.",
        "A punição severa elimina o desconto hiperbólico definitivamente em todas as áreas da vida.",
        "Gera ansiedade condicionada à tarefa, fuga do próprio contrato, falsificação de registros e abandono do tratamento."
      ],
      correctIndex: 3,
      explanation: "Skinner (1953) e Martin & Pear (2019) advertem que contratos excessivamente aversivos reproduzem todos os subprodutos da punição: o cliente passa a evitar o mediador, omite registros, associa a tarefa à ameaça ou rompe o contrato ao primeiro lapso. Contratos éticos priorizam reforçamento positivo e custos moderados."
    },
    {
      id: "beh-problema-habitos-e25",
      difficulty: "dificil",
      question: "À luz da Lei da Igualação Generalizada (Baum, 1974; Herrnstein, 1970), por que feeds infinitos de redes sociais capturam tão facilmente o comportamento de quem tenta realizar trabalhos intelectuais densos no mesmo computador?",
      options: [
        "Porque oferecem reforçamento imediato, de baixíssimo esforço e em esquemas variáveis concorrendo com tarefas de reforço atrasado e alto esforço.",
        "Porque operam exclusivamente por condicionamento clássico pavloviano sem reforçamento operante.",
        "Porque a Lei da Igualação prediz que humanos sempre escolhem a tarefa de maior esforço e maior atraso.",
        "Porque redes sociais aplicam reforçamento contínuo previsível que gera saciação em poucos segundos."
      ],
      correctIndex: 0,
      explanation: "Na Lei da Igualação Generalizada (Baum, 1974), a alocação relativa de comportamento entre alternativas concorrentes depende da taxa, imediatidade, magnitude e baixo esforço do reforço. Aplicativos com rolagem infinita combinam esforço mínimo, imediatidade instantânea e reforçamento variável (RV/IV), vencendo facilmente tarefas difíceis de ganho remoto."
    },
    {
      id: "beh-problema-habitos-e26",
      difficulty: "dificil",
      question: "Um cliente construiu uma rotina impecável de estudos controlada rigidamente pelos estímulos de sua casa; contudo, ao viajar a trabalho ou enfrentar semanas atípicas, interrompe completamente o hábito. Como a Análise do Comportamento explica e corrige essa fragilidade?",
      options: [
        "Concluindo que o cliente perdeu o traço interno de disciplina e precisa reiniciar do zero apenas em casa.",
        "Reconhecendo controle de estímulos estreito demais e treinando versões mínimas adaptáveis em múltiplos contextos (generalização e planos se-então).",
        "Eliminando qualquer uso de controle de estímulos para depender apenas de promessas verbais abstratas.",
        "Substituindo o hábito de estudo por punição negativa cada vez que ocorrer uma viagem profissional."
      ],
      correctIndex: 1,
      explanation: "Quando um hábito depende estritamente de um único conjunto fixo de antecedentes (controle de estímulos restrito), mudanças ambientais quebram a cadeia comportamental. Planejar generalidade (Baer et al., 1968) com rotinas portáteis de menor custo ('plano B mínimo' em viagens) sustenta a continuidade molar do hábito."
    }
  ]);

  // =========================================================================
  // 8. INTERVENÇÃO NO TEA COM ABA (26 novas perguntas)
  // =========================================================================
  add("beh-problema-tea-aba", [
    {
      id: "beh-problema-tea-aba-e01",
      difficulty: "facil",
      question: "No Ensino por Tentativas Discretas (DTT — Discrete Trial Teaching; Smith, 2001; Cooper et al., 2020), cada ciclo estruturado de aprendizagem possui início e término claramente demarcados. Qual sequência compõe corretamente uma tentativa discreta?",
      options: [
        "Consequência não contingente, pausa longa, apresentação aleatória de estímulos e extinção.",
        "Avaliação de preferências, entrevista parental, punição negativa e encerramento da sessão.",
        "Estímulo antecedente/Sd (com dica se necessária), resposta do aprendiz, consequência e breve intervalo entre tentativas.",
        "Brincadeira livre não estruturada sem registro de dados nem definição prévia da resposta-alvo."
      ],
      correctIndex: 2,
      explanation: "Cada tentativa no DTT (Smith, 2001; Cooper et al., 2020) articula antecedente discriminativo claro (Sd e eventual prompt), resposta da criança, consequência imediata (reforçamento ou correção gentil) e um breve intervalo entre tentativas (ITI) que sinaliza o encerramento do ciclo antes do próximo."
    },
    {
      id: "beh-problema-tea-aba-e02",
      difficulty: "facil",
      question: "Em um plano ABA voltado a reduzir um comportamento de risco no TEA, o procedimento de DRO (Reforçamento Diferencial de Outros Comportamentos) entrega reforçadores ao fim de intervalos sem ocorrência do comportamento-alvo. Por que o DRO costuma ser combinado com DRA ou FCT?",
      options: [
        "Porque o DRO exige obrigatoriamente o uso paralelo de punição física severa.",
        "Porque o DRO só pode ser aplicado em crianças maiores de 12 anos já alfabetizadas.",
        "Porque o DRO aumenta intencionalmente a frequência do comportamento de risco nas primeiras semanas.",
        "Porque o DRO reforça a ausência do problema, mas sozinho não ensina qual habilidade comunicativa substituta emitir."
      ],
      correctIndex: 3,
      explanation: "No DRO (Cooper et al., 2020), reforça-se a omissão da conduta-alvo durante um intervalo. Como ele não especifica nem modela diretamente uma habilidade funcional alternativa, combiná-lo com FCT/DRA garante que a criança aprenda um meio comunicativo eficaz para atender à mesma necessidade."
    },
    {
      id: "beh-problema-tea-aba-e03",
      difficulty: "facil",
      question: "Para uma criança autista que emite comportamentos de risco mantidos por atenção social em sala, a equipe passa a oferecer breves interações afetuosas e elogios a cada 3 minutos em esquema de Tempo Fixo, independentemente de crises (NCR — Reforçamento Não Contingente). Como o NCR reduz o comportamento-alvo?",
      options: [
        "Atuando como intervenção antecedente (operação abolidora) que sacia a motivação por atenção antes de a crise surgir.",
        "Aplicando punição negativa contínua sobre todas as tentativas de comunicação da criança.",
        "Submetendo a criança a extinção brusca sem oferecer qualquer forma de interação social durante o turno.",
        "Ensinando exclusivamente comportamentos ecoicos por meio de cartões visuais padronizados."
      ],
      correctIndex: 0,
      explanation: "O Reforçamento Não Contingente (NCR; Vollmer et al., 1993; Cooper et al., 2020) libera o reforçador mantenedor em base temporal antes da emissão do comportamento-problema, reduzindo a operação estabelecedora (privação de atenção ou excesso de demanda) de modo proativo e gentil."
    },
    {
      id: "beh-problema-tea-aba-e04",
      difficulty: "facil",
      question: "No planejamento de apoios de ensino em ABA (Cooper et al., 2020), qual diferença básica separa 'dicas de resposta' (response prompts) de 'dicas de estímulo' (stimulus prompts)?",
      options: [
        "Dicas de resposta usam apenas objetos coloridos; dicas de estímulo usam apenas orientação manual física.",
        "Dicas de resposta agem sobre o comportamento do aprendiz (ex.: verbal, gestual, modelo, física); dicas de estímulo alteram o próprio material (ex.: posição ou destaque).",
        "Dicas de resposta nunca devem ser esvanecidas; dicas de estímulo devem ser retiradas antes da primeira tentativa.",
        "Dicas de resposta ocorrem após a consequência; dicas de estímulo ocorrem apenas durante avaliações indiretas."
      ],
      correctIndex: 1,
      explanation: "Cooper et al. (2020) diferenciam dicas de resposta (que auxiliam diretamente a emissão da ação: instrução verbal, modelo, gesto ou ajuda física) de dicas de estímulo (que modificam o material antecedente, como aproximar o cartão correto ou destacá-lo em cor). Ambas precisam ser planejadas para esvanecimento."
    },
    {
      id: "beh-problema-tea-aba-e05",
      difficulty: "facil",
      question: "O PECS (Picture Exchange Communication System), desenvolvido por Andrew Bondy e Lori Frost (1994) com base na Análise do Comportamento Verbal, é estruturado em seis fases progressivas. Qual habilidade comunicativa inaugura a Fase 1 do protocolo?",
      options: [
        "Ler frases longas em voz alta e responder perguntas abstratas sobre sentimentos internos.",
        "Repetir vocalmente sílabas isoladas diante de um espelho antes de poder solicitar brinquedos.",
        "Trocar fisicamente uma figura com um parceiro comunicativo para obter imediatamente um item altamente desejado (mando).",
        "Discriminar simultaneamente vinte cartões de cores e formas sem nenhum reforçador tangível."
      ],
      correctIndex: 2,
      explanation: "Bondy e Frost (1994) estruturaram o PECS iniciando pelo mando espontâneo na Fase 1 (entregar a figura ao parceiro para receber o item motivador), aproveitando a operação estabelecedora imediata para ensinar que a comunicação inicia uma interação social funcional com outra pessoa."
    },
    {
      id: "beh-problema-tea-aba-e06",
      difficulty: "facil",
      question: "No Ensino Incidental (Incidental Teaching), sistematizado por Betty Hart e Todd Risley (1975), como o adulto organiza o momento de aprendizagem comunicativa com a criança no ambiente natural?",
      options: [
        "Mantendo a criança sentada à mesa respondendo a cartões padronizados sem acesso aos brinquedos escolhidos por ela.",
        "Ignorando totalmente os interesses espontâneos da criança para priorizar um roteiro fixo de comandos verbais.",
        "Entregando todos os brinquedos automaticamente antes que a criança olhe ou demonstre qualquer interesse.",
        "Aguardando a iniciativa espontânea da criança por algo motivador e usando esse instante para modelar uma comunicação mais elaborada."
      ],
      correctIndex: 3,
      explanation: "Hart e Risley (1975) criaram o Ensino Incidental como precursor das NDBIs: o ambiente é organizado com itens atraentes e o adulto espera a criança iniciar interesse (olhar, apontar, alcançar), aproveitando a OM natural presente para elicitar e reforçar naturalmente uma resposta verbal ou gestual mais rica."
    },
    {
      id: "beh-problema-tea-aba-e07",
      difficulty: "facil",
      question: "Para promover autonomia em Atividades de Vida Diária (AVDs) no TEA — como lavar as mãos, vestir uma camiseta ou preparar um sanduíche — qual procedimento inicial em ABA decompõe a habilidade complexa em passos ensináveis e mensuráveis?",
      options: [
        "Análise de tarefas (task analysis), fragmentando a rotina em elos sequenciais claros para ensino por encadeamento.",
        "Análise funcional experimental de condições de atenção, fuga, tangível e controle sozinho.",
        "Dessensibilização sistemática com relaxamento progressivo antes de cada etapa motora.",
        "Avaliação indireta por questionário genérico sem observação direta do desempenho cotidiano."
      ],
      correctIndex: 0,
      explanation: "A análise de tarefas (Cooper et al., 2020) valida cada elo observável de uma habilidade complexa (ex.: abrir torneira, molhar mãos, passar sabão, esfregar, enxaguar, enxugar), permitindo medir linha de base passo a passo e aplicar encadeamento direto, reverso ou de tarefa total."
    },
    {
      id: "beh-problema-tea-aba-e08",
      difficulty: "facil",
      question: "Nas primeiras sessões de um programa ABA para uma criança autista, o terapeuta dedica tempo significativo ao 'pareamento' (pairing): brinca no ritmo da criança, oferece itens preferidos livremente e evita impor demandas difíceis inicialmente. Qual é o objetivo técnico desse procedimento?",
      options: [
        "Atrasar o início da terapia até que todos os comportamentos-alvo desapareçam espontaneamente.",
        "Associar a presença do terapeuta e do espaço a experiências prazerosas, tornando o adulto um reforçador condicionado e construindo vínculo.",
        "Treinar obediência imediata a instruções complexas desde o primeiro minuto de atendimento.",
        "Aplicar extinção operante nas brincadeiras preferidas da criança para testar frustração precoce."
      ],
      correctIndex: 1,
      explanation: "No pareamento de estímulos (pairing; Sundberg & Partington, 1998; Barbera, 2007), o clínico associa-se a reforçadores altamente valorizados sem apresentar demandas aversivas, estabelecendo rapport, segurança emocional, assentimento ativo e motivação para interagir antes de introduzir metas de ensino."
    },
    {
      id: "beh-problema-tea-aba-e09",
      difficulty: "facil",
      question: "Muitas crianças autistas apresentam grande desconforto em transições inesperadas de atividade (como encerrar o recreio e voltar à sala). Por que agendas visuais com pictogramas ou fotos funcionam tão bem como estratégia antecedente em ABA?",
      options: [
        "Porque atuam como punição negativa visual caso a criança resista a encerrar a brincadeira.",
        "Porque substituem definitivamente qualquer comunicação vocal entre adultos e crianças.",
        "Porque oferecem estímulos discriminativos claros e previsíveis sobre a sequência da rotina, reduzindo a aversividade das transições.",
        "Porque provocam habituação sensorial que elimina qualquer preferência da criança por brincar."
      ],
      correctIndex: 2,
      explanation: "Suportes visuais e agendas estruturadas (Cooper et al., 2020; Hume et al., 2014) funcionam como antecedentes discriminativos estáveis que sinalizam o que virá a seguir e quando uma atividade preferida retornará, reduzindo incerteza, elevando autonomia e prevenindo crises em transições."
    },
    {
      id: "beh-problema-tea-aba-e10",
      difficulty: "medio",
      question: "Ao selecionar um método estruturado de Avaliação de Preferências no TEA (Fisher et al., 1992; DeLeon & Iwata, 1996; Roane et al., 1998), qual opção associa corretamente o protocolo à sua principal vantagem clínica?",
      options: [
        "Escolha pareada é sempre mais rápida do que MSWO e nunca exige retirar itens da criança.",
        "Operante livre exige retirar o brinquedo das mãos da criança a cada 15 segundos para montar um ranking.",
        "Estímulo único produz imediatamente a hierarquia mais refinada entre dez brinquedos simultâneos.",
        "MSWO (múltiplos estímulos sem reposição) gera rapidamente um ranking hierárquico; Operante Livre evita crises por não retirar itens da criança."
      ],
      correctIndex: 3,
      explanation: "DeLeon e Iwata (1996) mostraram que a MSWO produz hierarquias confiáveis em poucos minutos (pois cada item escolhido é retirado da matriz seguinte). Já a avaliação em Operante Livre (Roane et al., 1998) mede tempo de engajamento livre sem tomar objetos da criança, sendo ideal quando retiradas disparam crises."
    },
    {
      id: "beh-problema-tea-aba-e11",
      difficulty: "medio",
      question: "Para transferir o controle de estímulos de uma dica para o estímulo natural sem causar dependência de dica nem alta taxa de erros, qual mecanismo caracteriza o procedimento de Atraso de Tempo Constante ou Progressivo (Time Delay; Touchette, 1971; Cooper et al., 2020)?",
      options: [
        "Inicia-se com dica imediata (0 segundos) junto ao Sd e aumenta-se o intervalo antes da dica (ex.: 2s, 4s) para dar chance de resposta independente.",
        "Aguarda-se sempre 30 segundos em silêncio desde a primeira tentativa até a criança acertar por tentativa e erro.",
        "Entrega-se a dica somente após a criança cometer três erros consecutivos na mesma tentativa.",
        "Mantém-se ajuda física total permanente em todas as sessões sem introduzir qualquer atraso temporal."
      ],
      correctIndex: 0,
      explanation: "No Time Delay (Touchette, 1971; Cooper et al., 2020), a fase inicial usa atraso de 0 segundo (dica simultânea garantindo acerto); em seguida, introduz-se um atraso fixo ou gradual (2s, 4s) entre o Sd e a dica, permitindo que a criança responda espontaneamente antes da ajuda para obter o reforço mais depressa."
    },
    {
      id: "beh-problema-tea-aba-e12",
      difficulty: "medio",
      question: "Em intervenções ABA para o TEA, por que procedimentos de Ensino sem Erros (Errorless Learning; Terrace, 1963; Mueller, Palkovic & Maynard, 2007) costumam ser preferidos à aprendizagem por tentativa e erro com correções repetidas?",
      options: [
        "Porque proíbem o esvanecimento das dicas, mantendo o terapeuta no controle total da resposta.",
        "Porque previnem a prática de padrões errôneos, maximizam contato com reforço e reduzem frustração e esquiva das tarefas.",
        "Porque demonstram que crianças autistas não aprendem nada quando recebem dicas preventivas.",
        "Porque eliminam completamente a necessidade de registrar dados de independência ao longo do treino."
      ],
      correctIndex: 1,
      explanation: "O ensino sem erros (Mueller et al., 2007; Cooper et al., 2020) fornece prontamente a dica necessária antes do erro e a esvanece de forma sistemática, evitando que o aprendiz repita respostas incorretas, preservando a densidade de reforçamento e prevenindo comportamentos de fuga gerados por fracassos sucessivos."
    },
    {
      id: "beh-problema-tea-aba-e13",
      difficulty: "medio",
      question: "O Treinamento de Respostas Pivô (PRT — Pivotal Response Treatment; Koegel & Koegel, 2006) é uma das principais NDBIs com base em ABA no TEA. Por que o método denomina certas áreas de 'pivô' (como motivação, iniciações sociais e resposta a múltiplas pistas)?",
      options: [
        "Porque devem ser ensinadas exclusivamente em sessões individuais de mesa com reforçadores alimentares.",
        "Porque substituem o envolvimento dos pais por sessões conduzidas somente por terapeutas em clínica.",
        "Porque fortalecer essas áreas nucleares desencadeia melhorias colaterais amplas em diversas outras habilidades não treinadas diretamente.",
        "Porque focam na eliminação de estereotipias motoras antes de iniciar qualquer treino comunicativo."
      ],
      correctIndex: 2,
      explanation: "Koegel e Koegel (2006) e Schreibman et al. (2015) demonstraram que intervir em áreas pivô — usando escolha da criança, intercalação de tarefas fáceis, reforço de tentativas genuínas e reforçadores naturais diretos — produz ganhos em cascata em linguagem, brincadeira e interação social."
    },
    {
      id: "beh-problema-tea-aba-e14",
      difficulty: "medio",
      question: "O Modelo Denver de Intervenção Precoce (ESDM — Early Start Denver Model; Rogers & Dawson, 2010) consolidou-se como referência internacional para crianças pequenas (12 a 48 meses) com sinais de TEA. Qual característica define sua arquitetura clínica?",
      options: [
        "Rejeitar princípios analítico-comportamentais em favor de ludoterapia não diretiva sem objetivos mensuráveis.",
        "Aplicar exclusivamente 40 horas semanais de DTT rígido em mesa sem participação dos cuidadores.",
        "Restringir o plano curricular ao ensino de leitura textual precoce, adiando habilidades sociais.",
        "Integrar estratégias da ABA a rotinas sensório-sociais afetivas, brincadeira compartilhada e marcos do desenvolvimento com forte participação parental."
      ],
      correctIndex: 3,
      explanation: "Desenvolvido por Sally Rogers e Geraldine Dawson (2010), o ESDM é uma NDBI validada por ensaios clínicos randomizados que funde ensino analítico-comportamental rigoroso (metas mensuráveis, antecedente-resposta-consequência) com engajamento afetivo, imitação mútua, atenção compartilhada e rotinas lúdicas naturais."
    },
    {
      id: "beh-problema-tea-aba-e15",
      difficulty: "medio",
      question: "Uma criança recusa-se frequentemente a guardar os brinquedos quando solicitada. Antes desse pedido mais difícil, a terapeuta faz três pedidos rápidos, lúdicos e de altíssima probabilidade de acerto ('bate aqui!', 'mostra o carrinho azul!', 'pula bem alto!'), reforçando cada um calorosamente, e logo em seguida diz 'coloca o carrinho na caixa!'. Essa técnica baseada em momento comportamental (Mace et al., 1988) chama-se:",
      options: [
        "Sequência de Pedidos de Alta Probabilidade (High-p Request Sequence), usando momento comportamental para facilitar cooperação sem coerção.",
        "Extinção de fuga com bloqueio físico sistemático para forçar a guarda dos brinquedos.",
        "Reforçamento Diferencial de Baixas Taxas (DRL) aplicado sobre o tempo de brincadeira.",
        "Encadeamento reverso puro aplicado a comportamentos verbais intraverbais."
      ],
      correctIndex: 0,
      explanation: "Inspirada na Teoria do Momento Comportamental (Nevin, 1992), a Sequência de Pedidos de Alta Probabilidade (Mace et al., 1988; Cooper et al., 2020) constrói uma sequência rápida de sucessos reforçados imediatamente antes de uma instrução de baixa probabilidade (low-p), elevando a cooperação de forma positiva e não aversiva."
    },
    {
      id: "beh-problema-tea-aba-e16",
      difficulty: "medio",
      question: "Na Avaliação Funcional de comportamentos desafiadores no TEA, instrumentos indiretos como questionários (FAST, QABF) e entrevistas com cuidadores são muito úteis inicialmente. Porém, qual limitação metodológica os pesquisadores (Iwata et al., 2013; Cooper et al., 2020) destacam sobre usá-los isoladamente?",
      options: [
        "Eles nunca podem ser aplicados com pais ou professores por violarem a ética clínica.",
        "Apoiam-se em percepção e memória subjetivas, apresentando baixa concordância isolada e servindo para levantar hipóteses, não confirmar função.",
        "Eles exigem montagem de laboratório hospitalar complexo e custoso para serem preenchidos.",
        "Eles substituem integralmente a observação direta ABC e qualquer teste de contingências."
      ],
      correctIndex: 1,
      explanation: "Pesquisas de validação (Iwata, DeLeon & Roscoe, 2013; Cooper et al., 2020) mostram que escalas indiretas como o FAST frequentemente divergem da análise funcional experimental quando usadas sozinhas; seu papel técnico correto é orientar a observação direta e o desenho de avaliações funcionais seguras."
    },
    {
      id: "beh-problema-tea-aba-e17",
      difficulty: "medio",
      question: "Uma criança autista aprendeu a dizer 'abrir' apenas usando um pote plástico transparente idêntico na sala de terapia. Para promover generalização seguindo Stokes e Baer (1977), a equipe passa a treinar 'abrir' com mochilas, garrafas, portas, caixas de lanche e embalagens diferentes, com vários adultos e em locais variados. Qual tática da tecnologia da generalização está sendo aplicada?",
      options: [
        "Postura de 'treinar e torcer' (train and hope) mantendo o mesmo pote em todas as sessões.",
        "Extinção indiscriminada de pedidos verbais diante de novos objetos cotidianos.",
        "Treino com Múltiplos Exemplares (Multiple Exemplar Training), variando estímulos e contextos para generalização ampla.",
        "Controle de estímulos restrito (overselectivity) visando limitar a palavra a um único objeto."
      ],
      correctIndex: 2,
      explanation: "Na taxonomia clássica de Stokes e Baer (1977), o Treino com Múltiplos Exemplares expõe o aprendiz a uma amostra diversa de estímulos, parceiros e ambientes relevantes até que a classe funcional de resposta generalize naturalmente para exemplares inéditos da vida diária."
    },
    {
      id: "beh-problema-tea-aba-e18",
      difficulty: "medio",
      question: "Ao escolher qual resposta comunicativa alternativa será ensinada no Treino de Comunicação Funcional (FCT; Tiger, Hanley & Bruzek, 2008) — por exemplo, entregar um cartão, pressionar um botão com saída de voz ou falar uma frase longa — qual regra funcional garante que a nova comunicação vença o comportamento-problema?",
      options: [
        "A resposta comunicativa deve exigir muito mais esforço físico e demorar mais para ser reforçada que o problema.",
        "Deve-se exigir obrigatoriamente uma frase vocal completa desde o dia 1, mesmo para crianças não falantes.",
        "A resposta comunicativa deve cumprir uma função totalmente diferente daquela que mantinha o comportamento-problema.",
        "A resposta comunicativa deve ter menor esforço, ser facilmente reconhecível no ambiente e produzir reforço mais imediato e confiável."
      ],
      correctIndex: 3,
      explanation: "Tiger, Hanley e Bruzek (2008) demonstraram, à luz da Lei da Igualação, que o FCT só substitui rapidamente condutas desafiadoras quando a resposta comunicativa escolhida é funcionalmente equivalente, de baixo esforço inicial, socialmente compreensível por qualquer adulto e reforçada com maior imediatidade e confiabilidade."
    },
    {
      id: "beh-problema-tea-aba-e19",
      difficulty: "dificil",
      question: "Gregory Hanley e colaboradores (2014) propuseram a IISCA (Interview-Informed Synthesized Contingency Analysis) como alternativa prática à análise funcional tradicional de Iwata et al. (1994). Quais dois diferenciais técnicos caracterizam a IISCA?",
      options: [
        "Testa contingências sintetizadas personalizadas pela entrevista familiar (ex.: fuga somada a acesso a tangível/atenção) e reforça sinais precursores precoces, ampliando segurança.",
        "Elimina qualquer entrevista com cuidadores e aplica sempre exatamente as mesmas quatro condições padronizadas isoladas por horas.",
        "Proíbe qualquer forma de reforçamento durante a avaliação para forçar a ocorrência de crises de intensidade máxima.",
        "Substitui a coleta de dados comportamentais por exames neurológicos de eletroencefalograma."
      ],
      correctIndex: 0,
      explanation: "A IISCA (Hanley et al., 2014; Rajaraman et al., 2022) refina a análise funcional ao combinar contingências que frequentemente coocorrem na rotina natural (sintetizadas via entrevista aberta) e ao interromper/reforçar já diante de precursores leves de desconforto — obtendo controle funcional rápido, seguro e ecologicamente válido."
    },
    {
      id: "beh-problema-tea-aba-e20",
      difficulty: "dificil",
      question: "No protocolo SBT (Skill-Based Treatment — Tratamento Baseado em Habilidades; Hanley et al., 2014) desenvolvido para jovens autistas com comportamentos severos, qual sequência progressiva de habilidades é ensinada em um contexto priorizado como seguro, relaxado e engajado (HRE)?",
      options: [
        "Primeiro extinção de fuga forçada, depois contenção física e, por último, ensino de leitura silenciosa.",
        "Primeiro comunicação funcional (FCR), depois resposta calma de tolerância a negativas/atrasos ('tudo bem!') e, por fim, cooperação graduada em cadeias contextuais (CABs).",
        "Primeiro punição positiva de crises, depois economia de fichas escolar e, por último, isolamento sensorial.",
        "Primeiro memorização de regras gramaticais complexas, depois treino de contato visual forçado e obediência passiva."
      ],
      correctIndex: 1,
      explanation: "No SBT (Hanley et al., 2014), parte-se de uma linha de base segura e prazerosa (Happy, Relaxed, and Engaged — HRE), ensina-se primeiro um mando funcional de baixo esforço (FCR), em seguida treina-se uma resposta de tolerância quando o adulto diz 'agora não' e só então encadeia-se cooperação graduada e imprevisível (CABs) com garantia de segurança."
    },
    {
      id: "beh-problema-tea-aba-e21",
      difficulty: "dificil",
      question: "Após uma criança dominar o pedido 'pausa' no FCT, ela passa a pedir pausa a cada 15 segundos, inviabilizando a aula. Para tornar o plano sustentável sem causar ressurgência da crise (Hanley, Iwata & Thompson, 2001), como opera o afinamento por 'esquema múltiplo' (multiple schedule FCT)?",
      options: [
        "Colocar subitamente o pedido de pausa em extinção total durante toda a manhã escolar sem aviso.",
        "Retirar permanentemente o cartão de pausa sempre que a criança pedir mais de duas vezes na hora.",
        "Alternar sinais visuais discriminativos claros (ex.: pulseira verde = pausa disponível; vermelha = momento de tarefa) ampliando gradualmente o período vermelho.",
        "Punir negativamente a criança retirando o recreio toda vez que ela utilizar o cartão de comunicação."
      ],
      correctIndex: 2,
      explanation: "No FCT com esquema múltiplo (Hanley, Iwata & Thompson, 2001; Fisher et al., 2015), sinais discriminativos claros (Sd para reforço disponível e S-delta para espera) informam à criança exatamente quando o pedido será atendido e quando precisa aguardar, permitindo expandir gradualmente o tempo de atividade com mínima frustração e sem extinguir a comunicação."
    },
    {
      id: "beh-problema-tea-aba-e22",
      difficulty: "dificil",
      question: "Uma criança autista apresenta um comportamento de autolesão de risco mantido por reforçamento automático (estimulação tátil/proprioceptiva), ocorrendo mesmo quando está sozinha e sem demandas. Qual procedimento avaliativo baseado em evidências (Piazza et al., 1998; Hagopian et al., 2020) ajuda a identificar substitutos sensoriais seguros e eficazes?",
      options: [
        "Aplicar extinção social ignorando a criança enquanto ela se machuca sozinha no quarto.",
        "Realizar apenas entrevista verbal com a professora sobre as notas acadêmicas da criança.",
        "Instalar uma economia de fichas semestral com troca prevista somente no final do ano letivo.",
        "Conduzir uma Avaliação de Estímulos Concorrentes (CSA), testando itens que reduzem a autolesão ao oferecer estimulação alternativa compatível."
      ],
      correctIndex: 3,
      explanation: "Na Avaliação de Estímulos Concorrentes (Competing Stimulus Assessment — CSA; Piazza et al., 1998; Hagopian et al., 2020), mede-se sistematicamente tanto o engajamento com diferentes itens sensoriais seguros quanto a redução concomitante do comportamento de risco, selecionando estímulos que competem efetivamente com o reforçador automático."
    },
    {
      id: "beh-problema-tea-aba-e23",
      difficulty: "dificil",
      question: "Instrumentos como o VB-MAPP (Sundberg, 2008), o ABLLS-R e o AFLS são amplamente utilizados por analistas do comportamento no acompanhamento do TEA. Qual é a função técnica correta dessas ferramentas no planejamento clínico?",
      options: [
        "Avaliar repertórios funcionais, operantes verbais, barreiras de aprendizagem e autonomia para traçar metas individualizadas (PEI) e monitorar progresso.",
        "Substituir integralmente a avaliação médica multidisciplinar para emitir laudo nosológico formal do DSM-5-TR.",
        "Classificar crianças em notas escolares comparativas para excluir aquelas com maior nível de suporte da escola regular.",
        "Padronizar exatamente o mesmo currículo rígido de metas idênticas para todas as pessoas autistas da mesma idade."
      ],
      correctIndex: 0,
      explanation: "O VB-MAPP (baseado em 'Verbal Behavior' de Skinner; Sundberg, 2008), o ABLLS-R e o AFLS são avaliações baseadas em critérios e currículo: mapeiam forças, lacunas em mando/tato/intraverbal/ouvinte, barreiras (como dependência de dica) e habilidades funcionais de vida para personalizar o PEI e acompanhar avanços objetivos."
    },
    {
      id: "beh-problema-tea-aba-e24",
      difficulty: "dificil",
      question: "Além do Treino com Múltiplos Exemplares, Stokes e Baer (1977) propuseram a tática de 'Treinar Frouxamente' (Train Loosely) e o uso de 'Contingências Indiscrimináveis' para promover generalidade no TEA. O que significa 'treinar frouxamente' na prática clínica?",
      options: [
        "Abandonar a coleta de dados e conduzir sessões improvisadas sem metas ou critério de aprendizagem.",
        "Variar intencionalmente detalhes irrelevantes (fraseado do Sd, tom de voz, posição, local e materiais) para evitar controle rígido de estímulos.",
        "Suspender o reforçamento positivo desde a primeira tentativa para testar se a criança aprende sozinha.",
        "Permitir erros contínuos sem nenhum feedback corretivo durante todas as fases da aquisição."
      ],
      correctIndex: 1,
      explanation: "Stokes e Baer (1977) cunharam 'Train Loosely' para contrabalançar o excesso de padronização artificial: variar dimensões não críticas do ensino (ex.: dizer 'o que é isso?', 'qual o nome?', 'olha!' em vez de uma única frase robótica) reduz a hiperseletividade de estímulos e facilita que a habilidade floresça em ambientes naturais imprevisíveis."
    },
    {
      id: "beh-problema-tea-aba-e25",
      difficulty: "dificil",
      question: "Na prática ética de ABA informada pelo trauma e pelo assentimento (Rajaraman et al., 2022; Flowers & Dawes, 2023), como o analista do comportamento deve operacionalizar o monitoramento de 'retirada de assentimento' (assent withdrawal) junto a uma criança autista não falante?",
      options: [
        "Considerar que crianças não falantes não podem expressar desacordo, prosseguindo com a demanda até o fim do relógio.",
        "Tratar qualquer sinal de desconforto ou recusa automaticamente como 'birra por fuga' a ser vencida com ajuda física forçada.",
        "Definir previamente sinais observáveis de recusa (afastar-se, empurrar material, tensão, choro), pausar a demanda com respeito e ajustar metas, ambiente ou OMs.",
        "Encerrar permanentemente o acompanhamento terapêutico no primeiro dia em que a criança recusar uma brincadeira."
      ],
      correctIndex: 2,
      explanation: "A ABA contemporânea orientada pelo assentimento (Flowers & Dawes, 2023; Rajaraman et al., 2022) operacionaliza indicadores individuais de engajamento voluntário e de retirada de assentimento mesmo sem fala vocal; diante da recusa, honra-se a pausa com segurança e revisam-se a validade social da meta, o nível de dificuldade e o contexto motivacional."
    },
    {
      id: "beh-problema-tea-aba-e26",
      difficulty: "dificil",
      question: "Por que a literatura contemporânea de ABA informada pelo trauma (Rajaraman et al., 2022; Hanley, 2021) desaconselha recorrer automaticamente à 'extinção de fuga' com bloqueio físico ou condução mão-sobre-mão forçada quando uma criança autista está em crise diante de uma tarefa?",
      options: [
        "Porque a Análise do Comportamento concluiu que demandas escolares nunca devem fazer parte da vida da criança.",
        "Porque crianças autistas nunca emitem comportamentos mantidos por função de fuga ou esquiva de tarefas.",
        "Porque técnicas de reforçamento positivo e FCT são mais lentas e menos éticas do que a condução física compulsória.",
        "Porque forçar fisicamente durante escalada aversiva viola autonomia/assentimento, aumenta risco de trauma e agressão, e existem vias eficazes por antecedentes, FCT e reforçamento diferencial."
      ],
      correctIndex: 3,
      explanation: "Rajaraman et al. (2022) e estudos sobre FCT sem extinção de fuga forçada mostram que impor fisicamente a tarefa durante escalada emocional pode gerar associações aversivas traumáticas com a aprendizagem e o terapeuta; intervenções antecedentes, enriquecimento de reforçadores concorrentes, FCT e SBT alcançam resultados robustos preservando dignidade e segurança."
    }
  ]);
})();
