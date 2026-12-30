(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. TERAPIA COGNITIVA CLÁSSICA — AARON BECK (20 questões: 7F, 7M, 6D)
  // =========================================================================
  add("tcc-teoria-modelo", [
    {
      id: "tcc-teoria-modelo-e01",
      difficulty: "facil",
      question: "Qual descoberta empírica nos anos 1960 levou Aaron Beck a romper com a hipótese psicanalítica da 'raiva retrofletida' e formular a Terapia Cognitiva da depressão?",
      options: [
        "Os sonhos e relatos de pacientes deprimidos exibiam temas de perda, derrota e privação, não hostilidade.",
        "O condicionamento operante de tarefas prazerosas eliminava a tristeza sem modificar nenhuma avaliação.",
        "Pacientes deprimidos apresentavam apenas exigências absolutistas estoicas sobre o trato recebido de terceiros.",
        "A supressão voluntária de memórias traumáticas infantis produzia recaídas imediatas por efeito rebote."
      ],
      correctIndex: 0,
      explanation: "Ao testar experimentalmente a tese psicanalítica da hostilidade voltada contra o eu, Aaron Beck encontrou consistentemente conteúdos manifestos de fracasso, privação e desvalor nos sonhos e falas dos deprimidos. Essa descoberta empírica inaugurou o modelo cognitivo clássico da psicopatologia."
    },
    {
      id: "tcc-teoria-modelo-e02",
      difficulty: "facil",
      question: "Na Terapia Cognitiva de Aaron e Judith Beck, para que serve a técnica clínica conhecida como 'seta descendente' (downward arrow)?",
      options: [
        "Classificar pensamentos automáticos por ordem de frequência semanal no cartão diário do paciente.",
        "Investigar o significado pessoal subjacente a um pensamento automático até acessar crenças centrais.",
        "Graduar situações fóbicas de 100 a 0 na escala SUDS para iniciar exposições pelo item mais intenso.",
        "Reduzir a intensidade emocional de uma imagem mental substituindo seu desfecho por cena relaxante."
      ],
      correctIndex: 1,
      explanation: "A técnica da seta descendente pergunta repetidamente 'Se isso fosse verdade, o que significaria sobre você ou seu futuro?', descendo do pensamento automático superficial às regras intermediárias e crenças centrais. É um dos principais recursos de conceitualização descritos por Judith Beck."
    },
    {
      id: "tcc-teoria-modelo-e03",
      difficulty: "facil",
      question: "Ao revisar um episódio angustiante no Registro de Pensamentos Disfuncionais (RPD), por que Judith Beck e Padesky recomendam identificar o 'pensamento quente' (hot thought)?",
      options: [
        "Porque se trata sempre da lembrança infantil mais antiga associada à formação do esquema nuclear.",
        "Porque indica exclusivamente a presença de ativação simpática intensa que contraindica o RPD.",
        "Porque é o pensamento automático com maior carga afetiva, cujo exame gera maior mudança emocional.",
        "Porque representa a única frase que contém marcadores linguísticos absolutistas como 'sempre' ou 'nunca'."
      ],
      correctIndex: 2,
      explanation: "Em uma mesma situação surgem vários pensamentos automáticos, mas apenas um — o 'pensamento quente' (Greenberger & Padesky; Judith Beck) — concentra o significado diretamente ligado à emoção central. Priorizá-lo torna a reestruturação cognitiva muito mais efetiva e menos dispersiva."
    },
    {
      id: "tcc-teoria-modelo-e04",
      difficulty: "facil",
      question: "Qual é a utilidade prática dos 'cartões de enfrentamento' (coping cards) na Terapia Cognitiva sistematizada por Judith Beck?",
      options: [
        "Registrar listas extensas de sintomas físicos para monitorar efeitos colaterais de psicofármacos.",
        "Substituir a formulação de caso por roteiros padronizados iguais para todos os pacientes ansiosos.",
        "Documentar diariamente episódios de autolesão e impulsos suicidas para ordenar a agenda clínica.",
        "Condensar respostas adaptativas e lembretes breves para leitura nos momentos de ativação cotidiana."
      ],
      correctIndex: 3,
      explanation: "Os cartões de enfrentamento (Judith Beck) registram em linguagem acessível as sínteses construídas em sessão — como reavaliações de crenças, passos práticos ou auto-instruções — permitindo que o paciente acesse o raciocínio equilibrado fora do consultório quando está emocionalmente ativado."
    },
    {
      id: "tcc-teoria-modelo-e05",
      difficulty: "facil",
      question: "Dentro das três subcategorias das crenças intermediárias propostas por Judith Beck (atitudes, regras e pressupostos), qual enunciado exemplifica especificamente uma REGRA?",
      options: [
        "'Devo sempre resolver meus problemas sozinho sem demonstrar fraqueza diante de ninguém.'",
        "'É terrível e humilhante parecer incompetente diante de colegas mais experientes no trabalho.'",
        "'Se eu demonstrar incerteza em uma reunião, então as pessoas concluirão que sou incapaz.'",
        "'Vou esquecer tudo o que estudei assim que o supervisor me fizer a primeira pergunta hoje.'"
      ],
      correctIndex: 0,
      explanation: "Judith Beck divide as crenças intermediárias em regras ('devo sempre...', diretrizes de conduta), atitudes ('é terrível...', avaliações valorativas) e pressupostos condicionais ('se..., então...'). A quarta alternativa retrata um pensamento automático situacional."
    },
    {
      id: "tcc-teoria-modelo-e06",
      difficulty: "facil",
      question: "O que estabelece a 'hipótese da especificidade cognitiva' (cognitive content specificity) formulada por Aaron Beck e colaboradores?",
      options: [
        "Todos os transtornos mentais derivam de uma única crença central universal ligada à vergonha moral.",
        "Cada transtorno apresenta um perfil temático cognitivo próprio, como perda na depressão e perigo na ansiedade.",
        "As distorções cognitivas ocorrem somente em quadros depressivos, ausentes em fobias e transtornos de pânico.",
        "A eficácia da Terapia Cognitiva independe do conteúdo dos pensamentos, atuando apenas sobre o foco atencional."
      ],
      correctIndex: 1,
      explanation: "A hipótese de especificidade cognitiva (Beck, 1976; Beck & Perkins, 2001) propõe que cada síndrome clínica organiza-se em torno de temas cognitivos característicos — perda e derrota na depressão, ameaça e vulnerabilidade na ansiedade, violação ou ofensa na raiva — orientando intervenções precisas."
    },
    {
      id: "tcc-teoria-modelo-e07",
      difficulty: "facil",
      question: "Para flexibilizar uma crença intermediária rígida como 'Preciso agradar a todos para ser aceito', qual técnica clássica de Judith Beck pondera os custos e benefícios de sustentá-la?",
      options: [
        "Aplicação exclusiva do gráfico de pizza para redistribuir responsabilidades familiares antigas.",
        "Treinamento atencional auditivo em três etapas para romper o autofoco em sinais de aprovação.",
        "Análise de vantagens e desvantagens de manter a regra atual versus adotar uma crença mais flexível.",
        "Reescrita imaginativa de cenas escolares substituindo colegas críticos por figuras protetoras."
      ],
      correctIndex: 2,
      explanation: "A análise de vantagens e desvantagens (Judith Beck) reconhece o que a crença intermediária parecia oferecer (evitar conflitos) ao mesmo tempo em que evidencia seu alto custo emocional e relacional, motivando o paciente a formular e testar uma crença alternativa mais adaptativa."
    },
    {
      id: "tcc-teoria-modelo-e08",
      difficulty: "medio",
      question: "No 'Formulário de Crença Central' (Core Belief Worksheet) sistematizado por Judith Beck, quais duas colunas principais o paciente preenche ao longo das semanas para consolidar uma nova crença?",
      options: [
        "Coluna de pensamentos intrusivos suprimidos e coluna de tempo total gasto em ruminação diária.",
        "Coluna de impulsos emocionais intensos e coluna de habilidades de tolerância ao mal-estar aplicadas.",
        "Coluna de lembranças traumáticas infantis e coluna de falas do Modo Pai Punitivo internalizado.",
        "Coluna de evidências da nova crença e coluna que reinterpreta dados ligados à antiga crença."
      ],
      correctIndex: 3,
      explanation: "O Formulário de Crença Central (Judith Beck) fortalece a nova crença realista coletando fatos cotidianos que a corroboram e, simultaneamente, reexaminando episódios que inicialmente pareciam confirmar a crença antiga com um 'mas...' realista que desfaz o viés confirmatório."
    },
    {
      id: "tcc-teoria-modelo-e09",
      difficulty: "medio",
      question: "Em sua teoria ampliada de 1996 ('Beyond Belief'), como Aaron Beck diferenciou o conceito de 'esquema' do conceito mais abrangente de 'modo'?",
      options: [
        "Esquemas são estruturas cognitivas específicas; modos são redes integradas de cognição, afeto, fisiologia e ação.",
        "Esquemas ocorrem exclusivamente na vida adulta; modos representam apenas estados regressivos infantis.",
        "Esquemas são sempre adaptativos e flexíveis; modos designam exclusivamente surtos psicóticos agudos.",
        "Esquemas correspondem a pensamentos automáticos; modos correspondem a regras intermediárias verbais."
      ],
      correctIndex: 0,
      explanation: "Aaron Beck (1996) introduziu a teoria dos modos para explicar respostas globais e rápidas (como o modo depressivo ou o modo de ameaça): enquanto um esquema é uma unidade cognitiva de processamento, um modo integra sincronizadamente esquemas cognitivos, afetivos, motivacionais e comportamentais."
    },
    {
      id: "tcc-teoria-modelo-e10",
      difficulty: "medio",
      question: "Na TCC clássica (Christine Padesky; Judith Beck), qual é o propósito clínico da 'metáfora do preconceito' ao psicoeducar o paciente sobre crenças centrais?",
      options: [
        "Demonstrar que crenças centrais negativas resultam exclusivamente de discriminação social externa.",
        "Ilustrar como a crença central filtra, distorce ou descarta fatos positivos que a contradizem.",
        "Provar que argumentos lógicos rápidos bastam para apagar imediatamente crenças formadas na infância.",
        "Ensinar que crenças centrais devem ser aceitas sem exame de evidências por serem imutáveis."
      ],
      correctIndex: 1,
      explanation: "A metáfora do preconceito (Padesky, 1994; Judith Beck) mostra ao paciente que uma crença central negativa age como uma pessoa preconceituosa: distorce dados neutros, ignora dados positivos ('foi exceção') e guarda apenas dados negativos — explicando por que coletar evidências estruturadas é indispensável."
    },
    {
      id: "tcc-teoria-modelo-e11",
      difficulty: "medio",
      question: "Na prática clínica da TCC, um paciente pensa: 'Meu contrato termina mês que vem e ainda não tenho reserva financeira'. Verificando que o fato é real, qual conduta segue o protocolo de Judith Beck?",
      options: [
        "Insistir no RPD até provar que o pensamento constitui catastrofização ou leitura mental disfuncional.",
        "Instruir o paciente a observar a frase como folha num riacho evitando planejar finanças na sessão.",
        "Reconhecer a validade factual do pensamento e migrar para resolução de problemas e manejo da ansiedade.",
        "Explorar imediatamente o histórico familiar para identificar o esquema de privação emocional infantil."
      ],
      correctIndex: 2,
      explanation: "Judith Beck alerta que nem todo pensamento automático angustiante é distorcido: quando a cognição é factualmente verdadeira, tentar 'reestruturá-la' invalida o paciente. O clínico então avalia conclusões exageradas derivadas do fato e conduz resolução estruturada de problemas."
    },
    {
      id: "tcc-teoria-modelo-e12",
      difficulty: "medio",
      question: "Durante o trabalho com uma crença central resistente, o paciente diz: 'Na cabeça entendo que não sou incapaz, mas continuo sentindo que sou'. Qual técnica vivencial da TCC clássica de Judith Beck aborda essa lacuna?",
      options: [
        "Substituir o empirismo colaborativo por palestras teóricas mais longas sobre lógica formal dedutiva.",
        "Aumentar o número de colunas escritas no RPD sem envolver emoção ou perspectiva corporal na sessão.",
        "Suspender a avaliação da crença central e aplicar exclusivamente relaxamento muscular progressivo.",
        "Dramatização racional-emocional, na qual terapeuta e paciente alternam as vozes emocional e racional."
      ],
      correctIndex: 3,
      explanation: "Na dramatização racional-emocional (point-counterpoint; Judith Beck), o terapeuta encarna inicialmente a 'parte emocional' que sustenta a crença negativa enquanto o paciente responde com a 'parte racional' baseada em evidências — trocando papéis se necessário para gerar convicção afetiva."
    },
    {
      id: "tcc-teoria-modelo-e13",
      difficulty: "medio",
      question: "Na estrutura da sessão da TCC sistematizada por Judith Beck, qual função clínica exerce a 'ponte com a sessão anterior' realizada logo no início do encontro?",
      options: [
        "Conectar aprendizados anteriores ao encontro atual, checar o plano de ação e resgatar temas pendentes.",
        "Aplicar uma prova oral para verificar se o paciente decorou os nomes técnicos das distorções cognitivas.",
        "Impedir que o paciente traga eventos novos da semana antes de esgotar todos os tópicos da sessão passada.",
        "Substituir a checagem de humor e a definição da agenda colaborativa em sessões de fase intermediária."
      ],
      correctIndex: 0,
      explanation: "A ponte com a sessão anterior (Judith Beck) garante continuidade longitudinal do processo terapêutico: investiga o que ficou mais significativo do encontro passado, se houve algum desconforto não dito na relação clínica e como os aprendizados impactaram a semana."
    },
    {
      id: "tcc-teoria-modelo-e14",
      difficulty: "medio",
      question: "Quando a conceitualização cognitiva indica que um paciente evita tarefas por pensar 'Se eu tentar, vou fracassar', como o experimento comportamental se articula ao modelo de Beck?",
      options: [
        "Substitui completamente a identificação prévia do pensamento automático e das emoções associadas.",
        "Traduz o pensamento em hipótese testável no mundo real, gerando evidência experiencial corretiva.",
        "Busca apenas induzir exaustão física no paciente para reduzir a energia disponível para preocupações.",
        "Serve como punição contingente toda vez que o paciente não conclui o registro escrito de pensamentos."
      ],
      correctIndex: 1,
      explanation: "Em Beck et al. (1979) e Bennett-Levy et al. (2004), experimentos comportamentais operacionalizam o empirismo colaborativo na ação: formula-se uma previsão específica, executa-se o teste sem comportamentos de segurança e compara-se o desfecho real à previsão inicial."
    },
    {
      id: "tcc-teoria-modelo-e15",
      difficulty: "dificil",
      question: "Na 3ª edição de 'Terapia Cognitivo-Comportamental' (Judith Beck, 2021), influenciada pela Terapia Cognitiva Orientada para a Recuperação (CT-R) de Aaron Beck, qual ampliação paradigmática foi incorporada à TCC clássica?",
      options: [
        "A substituição integral do modelo cognitivo e do RPD pela análise exclusiva de sonhos e símbolos.",
        "A restrição da conceitualização apenas a déficits, distorções e sintomas descritos nos manuais diagnósticos.",
        "O foco explícito em aspirações, valores, forças e ativação do modo adaptativo desde o início do processo.",
        "A adoção de neutralidade técnica rígida, reduzindo a colaboração na definição de metas terapêuticas."
      ],
      correctIndex: 2,
      explanation: "Integrando achados da CT-R (Aaron Beck, Paul Grant et al., 2020), Judith Beck (2021) ampliou o diagrama de conceitualização tradicional incluindo um diagrama de forças/recursos e o cultivo intencional do 'modo adaptativo', valores e experiências positivas, não apenas a redução de sintomas."
    },
    {
      id: "tcc-teoria-modelo-e16",
      difficulty: "dificil",
      question: "Como funciona a técnica do 'teste histórico de crenças centrais' (revisão da linha do tempo desenvolvimental) na Terapia Cognitiva de Judith Beck?",
      options: [
        "Coleta exclusivamente episódios traumáticos da infância para confirmar a origem dos esquemas atuais.",
        "Proíbe o exame de eventos da infância para manter o paciente rigorosamente restrito aos fatos da semana.",
        "Busca responsabilizar juridicamente cuidadores antigos pelas crenças intermediárias formadas no passado.",
        "Reexamina fases da vida levantando dados contra a crença antiga e reinterpretando fatos sob ótica adulta."
      ],
      correctIndex: 3,
      explanation: "No teste histórico (Judith Beck), paciente e terapeuta percorrem períodos anteriores da biografia para recuperar evidências esquecidas que contradizem a crença central negativa e reavaliar situações infantis — originalmente lidas com mente imatura — à luz de recursos e contexto adultos."
    },
    {
      id: "tcc-teoria-modelo-e17",
      difficulty: "dificil",
      question: "Um paciente relata não ter frases verbais antes de crises de ansiedade, mas uma imagem mental vívida de si mesmo desmaiando no auditório. Na TCC clássica (Judith Beck), qual intervenção responde melhor a pensamentos automáticos em forma de imagem?",
      options: [
        "Explorar a imagem e aplicar técnicas como 'continuar a imagem até o desfecho', 'salto no tempo' ou 'mudar o final'.",
        "Descartar a imagem como irrelevante, pois o modelo cognitivo clássico atua somente sobre frases verbais.",
        "Anotar a imagem sem analisá-la e pedir ao paciente que a bloqueie imediatamente sempre que surgir.",
        "Interpretar simbolicamente a imagem do auditório como metáfora inconsciente de conflito edípico latente."
      ],
      correctIndex: 0,
      explanation: "Aaron e Judith Beck enfatizam que pensamentos automáticos surgem frequentemente como imagens mentais rápidas, com forte impacto afetivo. Técnicas imagéticas da TCC clássica — como seguir a cena além do pico catastrófico, avançar no tempo ou introduzir recursos de enfrentamento — modificam o significado ameaçador."
    },
    {
      id: "tcc-teoria-modelo-e18",
      difficulty: "dificil",
      question: "No 'Modelo Cognitivo Genérico' revisado por Aaron Beck e Emily Haigh (2014), como interagem os dois sistemas de processamento da informação na psicopatologia?",
      options: [
        "Um sistema exclusivamente motor e um sistema hormonal que operam sem participação de esquemas cognitivos.",
        "Um sistema automático rápido/prototípico (enviesado sob estresse) e um sistema reflexivo deliberativo corretor.",
        "Um sistema metacognitivo auditivo e um sistema de fusão verbal derivados da Teoria das Molduras Relacionais.",
        "Um sistema de busca dopaminérgico e um sistema de ameaça primitivo sem mediação de crenças nucleares."
      ],
      correctIndex: 1,
      explanation: "Em 'Advances in Cognitive Theory and Therapy: The Generic Cognitive Model' (Beck & Haigh, 2014), a psicopatologia expressa um desequilíbrio entre o processamento automático rápido (ancorado em esquemas prototípicos ativados) e o sistema reflexivo consciente, que a TCC fortalece para reavaliar vieses."
    },
    {
      id: "tcc-teoria-modelo-e19",
      difficulty: "dificil",
      question: "Na teoria estrutural de Aaron Beck e Brad Alford, como se explica o fato de um paciente competente e estimado afirmar em crise depressiva que 'sempre foi um completo inútil'?",
      options: [
        "Pela destruição definitiva das memórias positivas no hipocampo durante qualquer episódio depressivo leve.",
        "Pela ausência histórica de qualquer crença adaptativa prévia na biografia de pessoas que desenvolvem depressão.",
        "Pela hiperativação do esquema negativo dominante, que inibe temporariamente o acesso a esquemas positivos latentes.",
        "Pela atuação exclusiva de uma estratégia compensatória verbal destinada a obter validação do terapeuta."
      ],
      correctIndex: 2,
      explanation: "Beck e Alford (2009) demonstram que esquemas positivos e negativos coexistem na organização cognitiva: em crise, o modo/esquema negativo torna-se hipervalente e suprime o acesso a crenças adaptativas latentes. A TCC desativa os esquemas distorcidos e reativa/fortalece os esquemas realistas."
    },
    {
      id: "tcc-teoria-modelo-e20",
      difficulty: "dificil",
      question: "Segundo a diretriz clínica de Judith Beck, qual conjunto de indicadores justifica avançar da reestruturação de pensamentos automáticos pontuais para o trabalho direto com crenças centrais?",
      options: [
        "Ocorrência isolada de um único pensamento distorcido diante de um estressor agudo recente e pontual.",
        "Preferência teórica do terapeuta por explorar a infância já na primeira sessão, antes de estabilizar sintomas.",
        "Ausência total de emoções negativas durante o preenchimento do primeiro Registro de Pensamentos.",
        "Recorrência do mesmo tema nuclear em várias situações, recaídas frequentes ou alívio apenas breve ao RPD."
      ],
      correctIndex: 3,
      explanation: "Judith Beck orienta começar pelo nível mais acessível (pensamentos automáticos e ativação), mas focar diretamente crenças centrais quando o mesmo núcleo temático reaparece transversalmente, mantém padrões interpessoais rígidos ou faz o alívio obtido no RPD durar muito pouco."
    }
  ]);

  // =========================================================================
  // 2. TREC — TERAPIA RACIONAL-EMOTIVA COMPORTAMENTAL — ALBERT ELLIS (20 questões: 7F, 7M, 6D)
  // =========================================================================
  add("tcc-teoria-trec", [
    {
      id: "tcc-teoria-trec-e01",
      difficulty: "facil",
      question: "Por que Albert Ellis alterou o nome de sua abordagem de Terapia Racional (1955) para Terapia Racional-Emotiva (1961) e, em 1993, para Terapia Racional-Emotiva Comportamental (TREC)?",
      options: [
        "Para deixar explícito que o modelo sempre integrou cognição, emoção e ação comportamental interligadas.",
        "Porque abandonou o debate racional de crenças para adotar protocolos exclusivamente behavioristas radicais.",
        "Para incorporar a teoria dos modos esquemáticos e a reparentalização limitada criadas nos anos 1990.",
        "Porque constatou que as emoções precedem o sistema de crenças e dispensam o componente B do modelo ABC."
      ],
      correctIndex: 0,
      explanation: "Ellis esclareceu que o nome inicial ('Terapia Racional') gerava o equívoco de parecer puramente intelectualista e frio. Ao incluir 'Emotiva' (1961) e 'Comportamental' (1993), sublinhou que pensar, sentir e agir operam como processos integrados e que tarefas comportamentais vigorosas sempre fizeram parte da abordagem."
    },
    {
      id: "tcc-teoria-trec-e02",
      difficulty: "facil",
      question: "Na etapa D (Disputa) do modelo ABCDE da TREC, qual pergunta clínica exemplifica especificamente a disputa EMPÍRICA (evidencial)?",
      options: [
        "'Como você deduz formalmente que querer muito um elogio cria uma obrigação de recebê-lo sempre?'",
        "'Quais fatos concretos da realidade comprovam que errar uma vez torna você um fracasso completo?'",
        "'Manter essa exigência de perfeição ajuda você a viver com mais satisfação ou aumenta seu sofrimento?'",
        "'Você consegue observar essa frase como um pensamento passageiro sem decidir se ela é verdadeira?'"
      ],
      correctIndex: 1,
      explanation: "Na TREC (Ellis & Dryden, 2007; DiGiuseppe et al., 2014), a disputa empírica confronta a crença irracional com dados observáveis da realidade ('onde estão as evidências reais?'). A primeira opção é disputa lógica, a terceira é pragmática e a quarta descreve desfusão cognitiva da ACT."
    },
    {
      id: "tcc-teoria-trec-e03",
      difficulty: "facil",
      question: "Na classificação clínica de Albert Ellis, o que caracteriza a chamada 'perturbação do ego' (ego disturbance ou ansiedade do ego)?",
      options: [
        "O desconforto fisiológico moderado diante de tarefas demoradas, filas extensas ou tédio cotidiano.",
        "A indignação ética diante de injustiças sociais acompanhada de ação assertiva sem condenar pessoas.",
        "A perturbação nascida de exigir aprovação ou desempenho perfeitos, condenando o próprio valor se falhar.",
        "A preocupação preventiva realista com prazos financeiros que motiva planejamento prático na semana."
      ],
      correctIndex: 2,
      explanation: "Ellis dividiu as perturbações humanas em dois grandes eixos: perturbação do ego (ligada à exigência de sucesso/aprovação e à autodepreciação global diante de falhas) e perturbação de desconforto (ligada à BTF). A primeira responde especialmente à Aceitação Incondicional de Si (USA)."
    },
    {
      id: "tcc-teoria-trec-e04",
      difficulty: "facil",
      question: "O que define a 'perturbação de desconforto' (discomfort disturbance) descrita por Albert Ellis na TREC?",
      options: [
        "A crença de que errar em público demonstra indignidade moral definitiva e merece rejeição eterna.",
        "A tristeza saudável sentida durante o luto por uma perda afetiva significativa e irreversível.",
        "A sensação corporal de fadiga muscular após completar um treino físico intenso planejado.",
        "A exigência de que a vida seja sempre fácil e livre de tensão, associada à baixa tolerância à frustração."
      ],
      correctIndex: 3,
      explanation: "Na perturbação de desconforto (Ellis, 1962; Dryden, 2009), a pessoa exige conforto e facilidade absolutos ('as coisas não deveriam ser difíceis; não suporto esperar'), gerando procrastinação, fugas imediatistas, raiva por contrariedades e esquiva de esforços necessários."
    },
    {
      id: "tcc-teoria-trec-e05",
      difficulty: "facil",
      question: "Quando o modelo clássico da TREC é expandido para G-ABCDE (Ellis & Dryden), o que representa a letra G posicionada antes de A?",
      options: [
        "Goals (Metas e Valores), pois eventos em A só ganham impacto emocional por se relacionarem aos objetivos pessoais.",
        "Genograma (História Familiar), pois exige-se mapear três gerações antes de identificar crenças em B.",
        "Generalização (Vieses Cognitivos), indicando as distorções automáticas que filtram o ambiente.",
        "Gratificação (Reforço Operante), indicando o prêmio imediato que encerra o ciclo comportamental."
      ],
      correctIndex: 0,
      explanation: "No esquema G-ABCDE (Ellis & Dryden, 2007), G designa as metas e valores fundamentais do indivíduo (sobreviver, amar, criar, ter prazer): um evento ativador (A) torna-se aversivo justamente por frustrar uma meta em G, momento em que a pessoa escolhe responder com crença racional ou irracional em B."
    },
    {
      id: "tcc-teoria-trec-e06",
      difficulty: "facil",
      question: "Diante de uma entrevista decisiva, Paula sente forte apreensão, mas prepara respostas com foco e comparece sem fugir. Na teoria binária da TREC, essa emoção funcional frente a uma ameaça incerta chama-se:",
      options: [
        "Ansiedade patológica moderada, que difere da crise de pânico apenas pela pontuação numérica menor.",
        "Preocupação (concern), emoção negativa saudável derivada de uma preferência flexível de ter bom êxito.",
        "Indiferença estoica, indicando que Paula eliminou o desejo de conseguir a vaga para não sofrer.",
        "Perturbação secundária leve, gerada por exigir que a entrevista transcorra sem nenhum nervosismo."
      ],
      correctIndex: 1,
      explanation: "Na taxonomia binária de Ellis e Dryden, 'preocupação' (concern) é a emoção negativa saudável diante de ameaça a um objetivo valorizado — mobiliza preparo construtivo sem paralisia — enquanto 'ansiedade' é a versão disfuncional gerada por exigências absolutistas e catastrofização."
    },
    {
      id: "tcc-teoria-trec-e07",
      difficulty: "facil",
      question: "Na teoria binária de emoções sistematizada por Albert Ellis e Windy Dryden, qual par opõe corretamente uma emoção interpessoal SAUDÁVEL à sua contraparte DISFUNCIONAL?",
      options: [
        "Ciúme doentio controlador (saudável) versus tristeza passiva silenciosa (disfuncional).",
        "Mágoa ressentida que exige punição (saudável) versus decepção construtiva (disfuncional).",
        "Desapontamento/tristeza diante de uma injustiça (saudável) versus mágoa ruminativa vitimista (disfuncional).",
        "Raiva destrutiva acusatória (saudável) versus aborrecimento firme com limites (disfuncional)."
      ],
      correctIndex: 2,
      explanation: "Dryden e Ellis distinguem 'desapontamento/tristeza' (ou aborrecimento saudável e ciúme saudável preocupado com o vínculo) de emoções disfuncionais como 'mágoa' (hurt — acompanhada de vitimização e bloqueio comunicativo), raiva hostil e ciúme mórbido controlador."
    },
    {
      id: "tcc-teoria-trec-e08",
      difficulty: "medio",
      question: "Na literatura da TREC (Dryden & Branch; Ellis), qual diferença distingue a 'inveja saudável' da 'inveja disfuncional' diante do sucesso de um colega?",
      options: [
        "A inveja saudável ignora completamente as conquistas alheias; a disfuncional reconhece a diferença.",
        "A inveja saudável exige justiça imediata; a disfuncional aceita passivamente a superioridade do outro.",
        "Ambas são sempre disfuncionais na TREC, pois todo desejo de obter algo que outro possui é irracional.",
        "A saudável motiva esforço respeitando o bem alheio; a disfuncional exige tê-lo e deseja privar o outro."
      ],
      correctIndex: 3,
      explanation: "Na teoria binária da TREC (Dryden, 2009), a inveja saudável brota de uma preferência ('gostaria muito de alcançar algo semelhante') e estimula desenvolvimento sem hostilidade; já a inveja disfuncional parte da exigência ('eu tenho que ter isso também') e alimenta ressentimento ou desejo de desvalorizar o outro."
    },
    {
      id: "tcc-teoria-trec-e09",
      difficulty: "medio",
      question: "Albert Ellis sistematizou três 'Insights' fundamentais da TREC. O que afirma exatamente o Insight nº 2 sobre a relação entre experiências infantis e sofrimento atual?",
      options: [
        "Mesmo que uma crença tenha surgido na infância, ela perturba hoje porque o sujeito segue reindoutrinando-se.",
        "Traumas infantis causam diretamente os sintomas adultos, exigindo anos de regressão para desfazer o passado.",
        "Entender intelectualmente a origem de uma crença em sessão basta para extinguir de imediato o sofrimento.",
        "A infância não exerce nenhuma influência sobre a aprendizagem inicial de regras ou valores pessoais."
      ],
      correctIndex: 0,
      explanation: "Os três Insights da TREC (Ellis & Dryden, 2007) afirmam: (1) B gera C; (2) independentemente de quando aprendemos uma crença irracional, continuamos perturbados hoje porque a mantemos ativa no presente; e (3) mudar crenças arraigadas exige prática vigorosa e persistente."
    },
    {
      id: "tcc-teoria-trec-e10",
      difficulty: "medio",
      question: "Ao abordar procrastinação crônica, Albert Ellis contrasta 'hedonismo de curto prazo' com 'hedonismo de longo prazo' (responsável). Como esse conceito opera na TREC?",
      options: [
        "A TREC condena qualquer prazer cotidiano em favor do sacrifício contínuo por produtividade futura.",
        "A BTF prende o sujeito ao alívio imediato; a filosofia racional equilibra prazer atual e bem-estar futuro.",
        "O hedonismo de curto prazo representa a meta saudável de viver plenamente o momento presente sem planos.",
        "A TREC prescreve recompensas financeiras externas para substituir completamente a disputa das crenças."
      ],
      correctIndex: 1,
      explanation: "Na filosofia racional de Ellis (1962), o hedonismo responsável busca usufruir o presente sem sabotar o futuro. A baixa tolerância à frustração aprisiona o indivíduo no hedonismo de curto prazo (fugir do esforço imediato), acumulando consequências aversivas a longo prazo."
    },
    {
      id: "tcc-teoria-trec-e11",
      difficulty: "medio",
      question: "Entre as ferramentas de autoajuda entre sessões da TREC, qual é a finalidade do método DIBS (Disputing Irrational Beliefs) ou do Formulário de Autoajuda da TREC?",
      options: [
        "Mapear cadeias de vulnerabilidade biológica e comportamentos que interferem na terapia semanal.",
        "Anotar a duração exata de cada episódio de preocupação para adiá-lo ao fim da tarde.",
        "Guiar o cliente a identificar A e C, localizar exigências em B, disputá-las e redigir crenças racionais.",
        "Registrar diálogos imaginários entre a Criança Vulnerável e o Modo Protetor Desligado."
      ],
      correctIndex: 2,
      explanation: "O Formulário de Autoajuda da TREC e o roteiro DIBS (Ellis) operacionalizam o ABCDE fora do consultório: o paciente decompõe o gatilho (A), diferencia emoção disfuncional (C), explicita 'deverias' e derivados (B), aplica disputa ativa (D) e formula crenças racionais e emoções saudáveis (E)."
    },
    {
      id: "tcc-teoria-trec-e12",
      difficulty: "medio",
      question: "Qual peculiaridade caracteriza a postura relacional do terapeuta na TREC clássica de Albert Ellis quanto à empatia e ao calor excessivo?",
      options: [
        "Manter distanciamento hostil e criticar pessoalmente o cliente sempre que ele repetir erros cognitivos.",
        "Oferecer aprovação afetiva constante para compensar a falta de autoestima condicional do paciente.",
        "Adotar postura totalmente não diretiva, abstendo-se de questionar crenças para não romper o vínculo.",
        "Oferecer aceitação incondicional firme sem excesso de calor bajulador que reforce necessidade de aprovação."
      ],
      correctIndex: 3,
      explanation: "Ellis (1962; Ellis & Dryden, 2007) defendia plena aceitação incondicional do cliente como ser humano, mas alertava contra excesso de bajulação ou superproteção terapêutica, que poderia reforçar justamente a crença irracional 'preciso ser amado e aprovado o tempo todo para ter valor'."
    },
    {
      id: "tcc-teoria-trec-e13",
      difficulty: "medio",
      question: "Influenciado pela Semântica Geral de Alfred Korzybski, qual recurso linguístico Albert Ellis utilizava nas técnicas semânticas da TREC para combater a depreciação global?",
      options: [
        "Substituir frases identitárias com o verbo 'ser' ('sou fracassado') por descrições específicas de atos.",
        "Repetir a palavra 'fracassado' em voz alta por um minuto até que ela se torne apenas um som abstrato.",
        "Trocar palavras negativas por afirmações absolutas otimistas ('sou sempre brilhante e vitorioso').",
        "Evitar o uso de pronomes na primeira pessoa ao narrar acontecimentos dolorosos da história familiar."
      ],
      correctIndex: 0,
      explanation: "Apoiado na Semântica Geral (Korzybski / E-Prime), Ellis observou que o 'é de identidade' ('eu sou burro') supergeneraliza um ato falho para a totalidade complexa do ser humano. Reformular para 'cometi um erro nesta tarefa específica' desmonta a condenação global e fortalece a USA."
    },
    {
      id: "tcc-teoria-trec-e14",
      difficulty: "medio",
      question: "Na TREC, como opera a técnica cognitivo-comportamental de 'referentiação' (referenting) aplicada a hábitos autodestrutivos como tabagismo, compulsão ou procrastinação?",
      options: [
        "Listar somente os prazeres imediatos do hábito para aceitar o comportamento sem culpa moral.",
        "Revisar deliberadamente prós reais e contras pesados do hábito, expondo a ilusão de ganho imediato.",
        "Encaminhar o paciente a um grupo de habilidades para aplicar água fria no rosto diante do impulso.",
        "Comparar a intensidade do hábito atual com o comportamento de três gerações anteriores da família."
      ],
      correctIndex: 1,
      explanation: "A referentiação (Danysh; incorporada por Ellis na TREC) corrige a memória seletiva que foca só o prazer imediato do hábito disfuncional: o cliente mantém um cartão listando desvantagens concretas do hábito e vantagens reais de mudá-lo, revisando-o diariamente antes que o impulso domine."
    },
    {
      id: "tcc-teoria-trec-e15",
      difficulty: "dificil",
      question: "Na estrutura filosófica completa da TREC, quais são os três derivados RACIONAIS que substituem respectivamente a catastrofização, a BTF e a depreciação global?",
      options: [
        "Otimismo incondicional, relaxamento autonômico profundo e autoestima elevada por desempenho.",
        "Aceitação experiencial, desfusão cognitiva contextual e clarificação de valores existenciais.",
        "Avaliação não catastrófica (antidevastação), alta tolerância à frustração (HTF) e aceitação incondicional.",
        "Atenção plena desapegada, flexibilidade atencional auditiva e refutação de metacrenças positivas."
      ],
      correctIndex: 2,
      explanation: "Cada crença irracional da TREC possui uma contraparte racional simétrica (Dryden, 2009; DiGiuseppe et al., 2014): preferências flexíveis (vs. exigências), avaliação realista de 'ruim, mas não 100% terrível' (vs. catastrofização), Alta Tolerância à Frustração (vs. BTF) e Aceitação Incondicional (vs. depreciação global)."
    },
    {
      id: "tcc-teoria-trec-e16",
      difficulty: "dificil",
      question: "Em que circunstância clínica a literatura da TREC (Dryden; Ellis) recomenda recorrer conscientemente à 'TREC Geral/Inelegante' (ajuste de inferências ou do ambiente) antes ou no lugar da 'TREC Preferencial/Elegante'?",
      options: [
        "Sempre que o paciente apresentar alta capacidade reflexiva e motivação para transformação filosófica ampla.",
        "Apenas para encurtar o tratamento quando o terapeuta não domina as perguntas de disputa lógica.",
        "Nunca, pois Albert Ellis proibia estritamente qualquer intervenção sobre inferências ou eventos práticos.",
        "Em crises agudas, baixa capacidade de abstração ou quando o paciente ainda não adere à disputa filosófica."
      ],
      correctIndex: 3,
      explanation: "Embora Ellis privilegiasse a mudança filosófica profunda em B (TREC preferencial/elegante), ele e Windy Dryden reconhecem pragmaticamente que em crises agudas, quadros com limitação cognitiva ou resistência inicial, trabalhar inferências ou medidas práticas (TREC geral) gera alívio e prepara terreno ético."
    },
    {
      id: "tcc-teoria-trec-e17",
      difficulty: "dificil",
      question: "No desenvolvimento teórico contemporâneo da TREC (DiGiuseppe et al., 2014; Dryden), qual matiz importante foi acrescentado à tese original de Ellis sobre a primazia absoluta das exigências ('devismo')?",
      options: [
        "Reconhece-se que derivados como BTF ou autodepreciação podem operar e ser disputados diretamente.",
        "Abandonou-se completamente o conceito de exigências absolutistas em favor de crenças metacognitivas.",
        "Concluiu-se que apenas a catastrofização possui suporte empírico, descartando-se a noção de BTF.",
        "Passou-se a sustentar que eventos ativadores em A causam emoções em C sem mediação avaliativa."
      ],
      correctIndex: 0,
      explanation: "Enquanto Ellis enfatizava que toda crença irracional deriva em última análise de um 'deveria' primário, pesquisas e manuais contemporâneos da TREC (DiGiuseppe et al., 2014) reconhecem a interdependência entre exigências e os três derivados, permitindo disputar diretamente o elo mais saliente para o paciente."
    },
    {
      id: "tcc-teoria-trec-e18",
      difficulty: "dificil",
      question: "Um paciente entende racionalmente sua tarefa de exposição social, mas não a executa durante três semanas afirmando: 'Só de pensar em sentir vergonha lá já fico travado; é insuportável passar por isso'. Como a TREC formula esse bloqueio?",
      options: [
        "Como ausência de vínculo terapêutico que exige suspender qualquer tarefa comportamental por seis meses.",
        "Como perturbação de desconforto/secundária frente à própria tarefa, exigindo disputar a BTF antes.",
        "Como confirmação empírica de que a exposição social é inadequada para quadros com ansiedade do ego.",
        "Como sinal de que o evento ativador A é intolerável e deve ser eliminado do cotidiano do paciente."
      ],
      correctIndex: 1,
      explanation: "Na TREC (Ellis & Dryden, 2007), a 'resistência' a tarefas de casa frequentemente decorre de uma crença irracional secundária de BTF sobre o desconforto de mudar ('mudar deveria ser fácil e indolor'). Mapear esse ABC secundário e disputar a BTF destrava o engajamento comportamental."
    },
    {
      id: "tcc-teoria-trec-e19",
      difficulty: "dificil",
      question: "Por que Albert Ellis frequentemente preferia exposições in vivo mais plenas e diretas (full exposure) em comparação a exposições excessivamente lentas e hipergraduadas?",
      options: [
        "Porque a TREC descarta o consentimento informado do cliente ao planejar tarefas comportamentais.",
        "Porque exposições graduais não produzem aprendizagem em nenhum transtorno de ansiedade conhecido.",
        "Porque avanços excessivamente cautelosos podem reforçar implicitamente a BTF ('não aguento tensão').",
        "Porque a exposição plena elimina a necessidade de disputar cognitivamente as crenças irracionais em B."
      ],
      correctIndex: 2,
      explanation: "Ellis observou que, quando combinada à disputa ativa de B e com pleno acordo do cliente, enfrentar o desconforto de maneira mais direta e vigorosa desmente mais rapidamente a baixa tolerância à frustração ('eu suporto esse mal-estar!'), ao passo que microetapas excessivamente temerosas podem validar a ideia de fragilidade."
    },
    {
      id: "tcc-teoria-trec-e20",
      difficulty: "dificil",
      question: "Ao aplicar o princípio da responsabilidade emocional da TREC (conexão B–C) com uma pessoa que sofreu uma violência ou injustiça real em A, qual postura ética e técnica é indispensável?",
      options: [
        "Explicar que, como B gera C, a vítima é indiretamente responsável pelo evento abusivo ocorrido em A.",
        "Validar que a raiva destrutiva e a autodepreciação são inevitáveis e não podem ser trabalhadas em B.",
        "Substituir imediatamente a tristeza legítima da vítima por aceitação alegre e gratidão pelo ocorrido.",
        "Distinguir culpa pelo fato A (nunca da vítima) de agência sobre B, validando dor e proteção."
      ],
      correctIndex: 3,
      explanation: "A TREC contemporânea (Dryden; DiGiuseppe et al., 2014) enfatiza rigorosamente que assumir agência sobre como pensar e agir frente a um trauma jamais implica culpar a vítima pelo evento A. Valida-se a gravidade do fato e a dor saudável, trabalhando apenas crenças adicionais de autodepreciação ou paralisia."
    }
  ]);

  // =========================================================================
  // 3. TERAPIA DOS ESQUEMAS — JEFFREY YOUNG (20 questões: 7F, 7M, 6D)
  // =========================================================================
  add("tcc-teoria-esquemas", [
    {
      id: "tcc-teoria-esquemas-e01",
      difficulty: "facil",
      question: "No modelo clássico de cinco domínios de Jeffrey Young (2003), quais dois Esquemas Iniciais Desadaptativos compõem o Domínio 3 — Limites Prejudicados?",
      options: [
        "Arrogo/Grandiosidade e Autocontrole/Autodisciplina Insuficientes.",
        "Subjugação e Autossacrifício voltados excessivamente às necessidades alheias.",
        "Padrões Inflexíveis e Inibição Emocional marcados por hipercontrole rígido.",
        "Abandono/Instabilidade e Privação Emocional originados em vínculos frios."
      ],
      correctIndex: 0,
      explanation: "O Domínio 3 (Limites Prejudicados; Young, Klosko & Weishaar, 2003) reúne Arrogo/Grandiosidade (senso de superioridade e direitos especiais sem reciprocidade) e Autocontrole/Autodisciplina Insuficientes (baixa tolerância à frustração e dificuldade de adiar impulsos), geralmente ligados a ambientes excessivamente permissivos."
    },
    {
      id: "tcc-teoria-esquemas-e02",
      difficulty: "facil",
      question: "Renato sente-se constantemente 'estrangeiro' em qualquer roda social, convicto de que é fundamentalmente diferente dos demais e não pertence a grupo algum. Qual EID do Domínio 1 de Young retrata essa vivência?",
      options: [
        "Privação Emocional, voltado à expectativa de nunca receber orientação ou empatia íntima.",
        "Isolamento Social/Alienação, centrado na sensação persistente de diferença e não pertencimento.",
        "Dependência/Incompetência, centrado na percepção de incapacidade de gerenciar rotinas sozinho.",
        "Busca de Aprovação, centrado na necessidade contínua de admiração e status social externo."
      ],
      correctIndex: 1,
      explanation: "O EID de Isolamento Social/Alienação (Domínio de Desconexão e Rejeição; Young et al., 2003) caracteriza-se pela sensação de ser diferente do restante do mundo e não integrar grupos ou comunidades, originando-se frequentemente em experiências de exclusão por pares ou famílias muito isoladas."
    },
    {
      id: "tcc-teoria-esquemas-e03",
      difficulty: "facil",
      question: "Uma jovem adulta sente culpa e vazio sempre que tenta tomar decisões sem a aprovação diária da mãe, relatando não saber quem é separada dela. Qual EID do Domínio 2 de Young é mais compatível com o quadro?",
      options: [
        "Vulnerabilidade ao Dano, marcada por pavor constante de catástrofes médicas ou financeiras.",
        "Fracasso, marcada pela certeza de possuir talento inferior aos pares na carreira ou estudos.",
        "Emaranhamento/Self Subdesenvolvido, marcado por fusão emocional excessiva que inibe a individuação.",
        "Autossacrifício, marcado exclusivamente pelo cuidado voluntário de desconhecidos necessitados."
      ],
      correctIndex: 2,
      explanation: "No EID de Emaranhamento/Self Subdesenvolvido (Domínio de Autonomia e Desempenho Prejudicados; Young et al., 2003), o vínculo excessivamente fusionado com um ou mais cuidadores prejudica o desenvolvimento de identidade própria, metas autônomas e separação psicológica saudável."
    },
    {
      id: "tcc-teoria-esquemas-e04",
      difficulty: "facil",
      question: "Na taxonomia de Jeffrey Young, qual padrão caracteriza o Esquema Inicial Desadaptativo de 'Inibição Emocional' (Domínio 5 — Supervigilância e Inibição)?",
      options: [
        "Expressão impulsiva e desregulada de raiva diante de pequenas frustrações cotidianas.",
        "Foco persistente apenas nos aspectos negativos da vida esperando sempre o pior desfecho.",
        "Submissão temerosa às vontades de figuras autoritárias por receio de retaliação direta.",
        "Bloqueio excessivo da espontaneidade, emoções ou comunicação para evitar críticas ou perda de controle."
      ],
      correctIndex: 3,
      explanation: "A Inibição Emocional (Young et al., 2003) envolve constrição rígida de afetos (como raiva, ternura, vulnerabilidade ou alegria espontânea) e supervalorização da racionalidade fria para evitar vergonha, desaprovação ou sensação de perder o autocontrole."
    },
    {
      id: "tcc-teoria-esquemas-e05",
      difficulty: "facil",
      question: "Mesmo quando alcança resultados excelentes no trabalho e nas finanças, Sérgio foca quase exclusivamente em riscos futuros, perdas possíveis e erros mínimos, esperando que tudo desabe. Qual EID de Young predomina?",
      options: [
        "Negativismo/Pessimismo, voltado ao foco pervasivo em aspectos negativos e medo constante de falhas.",
        "Arrogo/Grandiosidade, voltado à crença de merecer privilégios acima das regras comuns de convivência.",
        "Desconfiança/Abuso, voltado exclusivamente à suspeita de conspiração ou traição interpessoal deliberada.",
        "Fracasso, voltado à desistência antecipada de toda meta por convicção de inferioridade intelectual."
      ],
      correctIndex: 0,
      explanation: "Negativismo/Pessimismo (Domínio 5: Supervigilância e Inibição; Young et al., 2003) manifesta-se por foco crônico em dor, perda, decepção e vigilância excessiva contra erros que poderiam causar ruína, dificultando desfrutar conquistas e induzindo indecisão crônica."
    },
    {
      id: "tcc-teoria-esquemas-e06",
      difficulty: "facil",
      question: "No modelo de Modos Esquemáticos (Young et al., 2003; Arntz & Jacob, 2013), além do Modo Adulto Saudável, qual é o outro modo saudável que a terapia busca cultivar e proteger?",
      options: [
        "Modo Protetor Desligado, responsável por manter distância afetiva segura durante conflitos.",
        "Modo Criança Feliz, associado à espontaneidade, ludicidade, prazer e sensação de ser cuidado.",
        "Modo Capitulador Complacente, responsável por garantir harmonia social cedendo às demandas alheias.",
        "Modo Pai Exigente Moderado, responsável por manter alto desempenho acadêmico e profissional."
      ],
      correctIndex: 1,
      explanation: "A Terapia dos Esquemas reconhece dois modos saudáveis: o Adulto Saudável (que cuida, protege, limita e age com maturidade) e a Criança Feliz/Contente (que vivencia afeto seguro, brincadeira, curiosidade e prazer autêntico quando suas necessidades emocionais são atendidas)."
    },
    {
      id: "tcc-teoria-esquemas-e07",
      difficulty: "facil",
      question: "Quais instrumentos psicométricos desenvolvidos por Jeffrey Young e colaboradores são amplamente utilizados na avaliação inicial da Terapia dos Esquemas?",
      options: [
        "BDI-II para pensamentos automáticos e BAI para sensações autonômicas de pânico.",
        "AAQ-II para esquiva experiencial e VLQ para clarificação de valores pessoais escolhidos.",
        "YSQ (Questionário de Esquemas de Young) para EIDs e SMI (Inventário de Modos) para modos.",
        "MCQ-30 para crenças metacognitivas e CAS-1 para síndrome cognitivo-atencional diária."
      ],
      correctIndex: 2,
      explanation: "Na fase de avaliação e educação da Terapia dos Esquemas, combinam-se entrevista clínica, exercícios imaginativos e inventários específicos como o YSQ (Young Schema Questionnaire), o YPI (Inventário Parental de Young) e o SMI (Schema Mode Inventory; Lobbestael et al.)."
    },
    {
      id: "tcc-teoria-esquemas-e08",
      difficulty: "medio",
      question: "Um gestor defende que qualquer funcionário — e ele próprio — que cometa um erro deve sofrer consequências duras sem espaço para desculpas ou compaixão. Qual EID do Domínio 5 de Young está diretamente expresso?",
      options: [
        "Subjugação, marcada por obediência passiva para evitar retaliação de autoridades superiores.",
        "Emaranhamento, marcada por confusão de fronteiras emocionais dentro da equipe profissional.",
        "Privação Emocional, marcada por descrença silenciosa quanto à possibilidade de receber cuidado.",
        "Postura Punitiva, marcada pela convicção rígida de que falhas exigem punição severa e intolerância."
      ],
      correctIndex: 3,
      explanation: "O EID de Postura Punitiva (Domínio 5; Young et al., 2003) implica raiva, impaciência e severidade diante de erros próprios ou alheios, com forte dificuldade de perdoar falibilidade humana — frequentemente manifestando-se em sessão através do Modo Pai/Mãe Punitivo(a)."
    },
    {
      id: "tcc-teoria-esquemas-e09",
      difficulty: "medio",
      question: "No Domínio 2 (Autonomia e Desempenho Prejudicados), qual diferença clínica distingue os esquemas de 'Vulnerabilidade ao Dano ou à Doença' e 'Dependência/Incompetência'?",
      options: [
        "Vulnerabilidade teme catástrofes médicas/externas iminentes; Dependência teme não gerir a rotina só.",
        "Vulnerabilidade pertence ao domínio de Rejeição; Dependência pertence ao domínio de Limites.",
        "Vulnerabilidade surge só em adultos após traumas; Dependência tem origem puramente genética.",
        "Vulnerabilidade expressa-se por arrogo grandioso; Dependência expressa-se por punitividade moral."
      ],
      correctIndex: 0,
      explanation: "Em Young et al. (2003), embora ambos comprometam a autonomia, a Vulnerabilidade ao Dano foca medo exagerado de desastres incontroláveis (doenças, acidentes, falência, enlouquecer), enquanto Dependência/Incompetência foca incapacidade de assumir decisões e tarefas cotidianas sem ajuda constante."
    },
    {
      id: "tcc-teoria-esquemas-e10",
      difficulty: "medio",
      question: "Após um conflito afetivo doloroso, Camila não fica fria e apática na sala, mas passa a noite inteira fazendo compras compulsivas, maratonando séries e comendo até adormecer para anestesiar a solidão. Qual modo evitativo específico está ativo?",
      options: [
        "Modo Capitulador Complacente, cedendo passivamente às exigências do parceiro para manter o laço.",
        "Modo Autoaliviador Desligado, usando comportamentos aditivos ou estimulantes para bloquear a dor.",
        "Modo Controlador Perfeccionista, organizando rotinas obsessivas para impedir qualquer erro futuro.",
        "Modo Criança Indisciplinada, recusando-se a cumprir tarefas rotineiras por tédio ou preguiça."
      ],
      correctIndex: 1,
      explanation: "Enquanto o Protetor Desligado bloqueia emoções pelo distanciamento frio e apatia, o Modo Autoaliviador Desligado (Detached Self-Soother; Arntz & Jacob, 2013) recorre a atividades reconfortantes, aditivas ou hiperestimulantes (comida, telas, substâncias, trabalho excessivo) para entorpecer a Criança Vulnerável."
    },
    {
      id: "tcc-teoria-esquemas-e11",
      difficulty: "medio",
      question: "Na taxonomia dos modos de enfrentamento da Terapia dos Esquemas, qual postura interpessoal define o 'Modo Capitulador Complacente' (Compliant Surrenderer)?",
      options: [
        "Contra-atacar figuras de autoridade com sarcasmo e intimidação para não se sentir inferior.",
        "Isolar-se emocionalmente negando sentir tristeza, raiva ou necessidade de proximidade afetiva.",
        "Agir de modo passivo, submisso e agradador diante dos outros para evitar conflito ou rejeição.",
        "Assumir a proteção da Criança Vulnerável estabelecendo limites assertivos e saudáveis."
      ],
      correctIndex: 2,
      explanation: "O Capitulador Complacente (Young et al., 2003; Arntz & Jacob, 2013) é o modo ligado ao estilo de resignação: o sujeito suprime suas próprias vontades, tolera maus-tratos ou aceita demandas abusivas para evitar abandono ou retaliação, perpetuando esquemas como Subjugação e Defectividade."
    },
    {
      id: "tcc-teoria-esquemas-e12",
      difficulty: "medio",
      question: "Ao preparar uma sessão de Reescrita Imaginativa, o terapeuta pede ao paciente que feche os olhos, sinta a angústia atual no corpo e deixe vir à mente uma lembrança infantil com a mesma sensação emocional. Esse procedimento chama-se:",
      options: [
        "Exposição interoceptiva gradual para induzir habituação às sensações autonômicas temidas.",
        "Atenção plena desapegada visando observar a imagem mental sem interagir com ela.",
        "Análise em cadeia funcional para rastrear antecedentes e consequências do comportamento.",
        "Ponte afetiva (affect bridge), conectando a ativação emocional presente à memória de origem."
      ],
      correctIndex: 3,
      explanation: "A ponte afetiva (Young et al., 2003; Arntz, 2012) usa o afeto e a sensação corporal do gatilho recente como elo mnemônico para acessar cenas precoces em que o esquema foi consolidado, abrindo acesso direto à Criança Vulnerável para a posterior reescrita protetora."
    },
    {
      id: "tcc-teoria-esquemas-e13",
      difficulty: "medio",
      question: "Qual função clínica cumpre a técnica experiencial de 'escrever cartas não enviadas' aos pais ou cuidadores significativos na Terapia dos Esquemas?",
      options: [
        "Permitir que o paciente nomeie necessidades frustradas e expresse dor ou raiva com segurança.",
        "Coletar provas documentais formais para confrontar os pais em uma sessão familiar obrigatória.",
        "Promover perdão imediato e reconciliação irrestrita independentemente da segurança do vínculo.",
        "Treinar habilidades interpessoais padronizadas de negociação como o acrônimo DEAR MAN."
      ],
      correctIndex: 0,
      explanation: "As cartas não enviadas (Young et al., 2003) oferecem um espaço protegido para que o paciente reconheça o impacto real de privações ou abusos, legitime a voz da Criança Vulnerável e da Criança Zangada e fortaleça o Adulto Saudável — sem obrigar envio real nem reconciliação forçada."
    },
    {
      id: "tcc-teoria-esquemas-e14",
      difficulty: "medio",
      question: "Na teoria estrutural de Jeffrey Young (2003), qual distinção conceitual separa 'Esquemas Incondicionais' de 'Esquemas Condicionais'?",
      options: [
        "Incondicionais operam apenas em transtornos de personalidade; condicionais ocorrem só na depressão leve.",
        "Incondicionais são mais precoces e absolutos; condicionais surgem depois tentando evitar ativá-los.",
        "Incondicionais pertencem somente ao Domínio 5; condicionais reúnem os cinco esquemas do Domínio 1.",
        "Incondicionais equivalem a modos saudáveis; condicionais equivalem aos modos parentais punitivos."
      ],
      correctIndex: 1,
      explanation: "Young et al. (2003) observam que esquemas incondicionais (como Abandono, Defectividade, Privação e Desconfiança) formam-se muito cedo sem saída percebida ('sou defeituoso'), enquanto esquemas condicionais (Subjugação, Autossacrifício, Padrões Inflexíveis, Busca de Aprovação) desenvolvem-se como tentativas posteriores de obter alívio ('se eu for perfeito, talvez me amem')."
    },
    {
      id: "tcc-teoria-esquemas-e15",
      difficulty: "dificil",
      question: "Na condução protocolar da Reescrita Imaginativa em duas fases (Arntz & Jacob, 2013), qual progressão técnica diferencia a Fase 1 da Fase 2?",
      options: [
        "Na Fase 1 o paciente revisa a memória sozinho; na Fase 2 o terapeuta aplica questionamento socrático.",
        "Na Fase 1 trabalha-se apenas eventos adultos atuais; na Fase 2 evita-se acessar lembranças da infância.",
        "Na Fase 1 o terapeuta entra na cena para proteger a criança; na Fase 2 o Adulto Saudável assume esse cuidado.",
        "Na Fase 1 reforça-se o Protetor Desligado; na Fase 2 expõe-se a cena sem nenhuma intervenção protetora."
      ],
      correctIndex: 2,
      explanation: "No protocolo de Arntz e Jacob (2013), enquanto o Adulto Saudável do paciente ainda é frágil (Fase 1), o próprio terapeuta entra na imagem para barrar o agressor e acolher a Criança Vulnerável (reparentalização limitada); na Fase 2, o Adulto Saudável do paciente passa a entrar na cena e exercer proteção e consolo."
    },
    {
      id: "tcc-teoria-esquemas-e16",
      difficulty: "dificil",
      question: "Ao lidar com modos como 'Criança Impulsiva', 'Autoengrandecedor' ou 'Valentão e Ataque' quando o paciente viola fronteiras na terapia, qual estratégia técnica da Terapia dos Esquemas é indicada?",
      options: [
        "Reparentalização irrestrita sem limites, atendendo a toda demanda para reparar carências infantis.",
        "Postura punitiva e fria para espelhar as consequências disciplinares que faltaram na infância.",
        "Interrupção imediata do vínculo terapêutico diante de qualquer ativação de modos hipercompensadores.",
        "Estabelecimento empático de limites: firmeza clara nas fronteiras sem humilhação, cuidando da dor oculta."
      ],
      correctIndex: 3,
      explanation: "O estabelecimento empático de limites (Young et al., 2003; Arntz & Jacob, 2013) integra a reparentalização limitada: o clínico impõe fronteiras firmes, previsíveis e respeitosas contra comportamentos destrutivos ou abusivos, evitando tanto a permissividade quanto o tom do Modo Pai Punitivo."
    },
    {
      id: "tcc-teoria-esquemas-e17",
      difficulty: "dificil",
      question: "Durante o trabalho com cadeiras diante de um Modo Protetor Desligado muito rígido que bloqueia qualquer contato emocional, qual sequência de manejo respeita o modelo de Arntz e Jacob?",
      options: [
        "Validar sua função protetora histórica, ponderar custos atuais e negociar abertura gradual à vulnerabilidade.",
        "Combater e expulsar o Protetor Desligado da sala com a mesma firmeza usada contra o Pai Punitivo.",
        "Forçar diretamente o relato de traumas infantis ignorando o entorpecimento afetivo do paciente.",
        "Encerrar o trabalho experiencial e substituir definitivamente as sessões por psicoeducação teórica."
      ],
      correctIndex: 0,
      explanation: "Diferente dos Modos Parentais Críticos/Punitivos (que devem ser combatidos e silenciados), o Protetor Desligado surgiu para salvar a criança de dores insuportáveis. Atacá-lo apenas reforça a defesa; o terapeuta o reconhece empaticamente, mostra seus prejuízos presentes e pede permissão gradual para acessar a Criança Vulnerável."
    },
    {
      id: "tcc-teoria-esquemas-e18",
      difficulty: "dificil",
      question: "Por que Jeffrey Young descreve a etapa de 'Quebra de Padrões Comportamentais' (Behavioral Pattern-Breaking) como a fase mais demorada e crucial para a cura duradoura do esquema?",
      options: [
        "Porque dispensa o trabalho emocional prévio e substitui integralmente a reparentalização limitada.",
        "Porque exige traduzir ganhos cognitivos e afetivos em escolhas novas de vínculos, limites e ações reais.",
        "Porque consiste exclusivamente em preencher o YSQ mensalmente até zerar todos os dezoito escores.",
        "Porque restringe o paciente a evitar qualquer relação afetiva durante todo o último ano de terapia."
      ],
      correctIndex: 1,
      explanation: "Young et al. (2003) ressaltam que, mesmo após boa reestruturação cognitiva e vivencial, o paciente recairá se continuar repetindo estilos de enfrentamento antigos (ex.: escolher parceiros indisponíveis pela química do esquema). A quebra de padrões consolida escolhas saudáveis concretas no cotidiano."
    },
    {
      id: "tcc-teoria-esquemas-e19",
      difficulty: "dificil",
      question: "No mapeamento de modos hipercompensadores (Arntz & Jacob, 2013), qual função subjacente une modos aparentemente distintos como o 'Controlador Perfeccionista' e o 'Valentão e Ataque'?",
      options: [
        "Ambos expressam rendição passiva aos desejos alheios por medo imediato de desagradar figuras afetivas.",
        "Ambos representam variantes saudáveis do Adulto Saudável voltadas à organização e autodefesa ética.",
        "Ambos buscam proteger a Criança Vulnerável contra ameaça ou humilhação via hipercontrole ou contra-ataque.",
        "Ambos surgem apenas no Transtorno da Personalidade Antissocial, ausentes em quadros ansiosos ou obsessivos."
      ],
      correctIndex: 2,
      explanation: "Tanto o Controlador Perfeccionista (hipervigilância, controle obsessivo para evitar falhas ou perigo) quanto o Valentão e Ataque (intimidação preventiva para evitar ser machucado) são modos hipercompensadores que blindam a Criança Vulnerável, mas acabam isolando o indivíduo e mantendo seus EIDs."
    },
    {
      id: "tcc-teoria-esquemas-e20",
      difficulty: "dificil",
      question: "Em revisão empírica posterior da arquitetura dos EIDs conduzida por Bach, Lockwood e Young (2018), como os 18 esquemas foram reorganizados sob uma solução fatorial mais parcimoniosa?",
      options: [
        "Em apenas dois grandes domínios binários: Esquemas Cognitivos Conscientes e Esquemas Somáticos.",
        "Em seis domínios idênticos aos seis processos do modelo Hexaflex da flexibilidade psicológica.",
        "Na eliminação definitiva de dez esquemas originais, mantendo apenas oito EIDs clinicamente válidos.",
        "Em quatro domínios de ordem superior: Desconexão/Rejeição, Autonomia, Limites e Padrões Excessivos."
      ],
      correctIndex: 3,
      explanation: "Bach, Lockwood e Young (2018) propuseram um modelo empírico revisado de 4 domínios (integrando aspectos de Direcionamento para o Outro e Supervigilância em Responsabilidade e Padrões Excessivos), preservando os 18 EIDs e dialogando com o modelo clássico clínico de 5 domínios de 2003."
    }
  ]);

  // =========================================================================
  // 4. ACT — TERAPIA DE ACEITAÇÃO E COMPROMISSO — STEVEN HAYES (20 questões: 7F, 7M, 6D)
  // =========================================================================
  add("tcc-teoria-act-dbt", [
    {
      id: "tcc-teoria-act-dbt-e01",
      difficulty: "facil",
      question: "Na psicopatologia da ACT (Hayes, Strosahl & Wilson, 2012), quais processos opostos ao Hexaflex configuram o modelo da 'inflexibilidade psicológica'?",
      options: [
        "Esquiva experiencial, fusão cognitiva, rigidez atencional, self conceitual, falta de valores e inação.",
        "Catastrofização, leitura mental, filtro mental, personalização, pensamento dicotômico e rotulação.",
        "Resignação esquemática, evitação emocional, hipercompensação, modo punitivo e modo desligado.",
        "Preocupação tipo 1, preocupação tipo 2, checagem mental, supressão ativa e monitoramento de ameaça."
      ],
      correctIndex: 0,
      explanation: "A ACT modela o sofrimento clínico pelo espelho negativo do Hexaflex (o 'Inflexahex'): esquiva experiencial, fusão cognitiva, domínio do passado/futuro conceitualizado, apego ao self conceitualizado, falta de clareza de valores e inação, impulsividade ou persistência evitativa."
    },
    {
      id: "tcc-teoria-act-dbt-e02",
      difficulty: "facil",
      question: "Na psicoeducação da ACT, qual diferença separa o conceito de 'dor limpa' (clean discomfort) do conceito de 'sofrimento sujo' (dirty discomfort)?",
      options: [
        "Dor limpa ocorre apenas em lesões físicas; sofrimento sujo refere-se a toda emoção de tristeza ou medo.",
        "Dor limpa é o incômodo natural da vida; sofrimento sujo é a dor extra criada ao lutar contra ela.",
        "Dor limpa resulta de crenças racionais estoicas; sofrimento sujo decorre só de distorções de filtro.",
        "Dor limpa exige eliminação imediata por relaxamento; sofrimento sujo deve ser mantido por aceitação."
      ],
      correctIndex: 1,
      explanation: "Na ACT (Hayes et al., 1999/2012), a 'dor limpa' é a resposta humana inevitável a perdas, riscos e vulnerabilidades de uma vida engajada; o 'sofrimento sujo' surge da esquiva experiencial e da fusão ao tentar suprimir, controlar ou fugir dessa dor natural."
    },
    {
      id: "tcc-teoria-act-dbt-e03",
      difficulty: "facil",
      question: "Na técnica de desfusão cognitiva inspirada em Titchener e adotada na ACT ('exercício do leite, leite, leite'), qual fenômeno o paciente experimenta ao repetir rapidamente uma palavra dolorosa por 30 segundos?",
      options: [
        "Refutação empírica comprovando estatisticamente que o adjetivo autocrítico não corresponde aos fatos.",
        "Relaxamento muscular profundo produzido pela cadência respiratória rápida durante a vocalização.",
        "Perda temporária do impacto literal da palavra, percebida agora como simples som acústico transitório.",
        "Acesso regressivo a lembranças precoces da infância nas quais a palavra foi escutada pela primeira vez."
      ],
      correctIndex: 2,
      explanation: "No exercício de repetição de Titchener (Hayes et al., 1999; Masuda et al., 2004), repetir rapidamente uma palavra carregada ('fracasso', 'burro') reduz sua função semântica literal por saciação verbal, demonstrando experiencialmente que palavras são sons e símbolos, não fatos absolutos."
    },
    {
      id: "tcc-teoria-act-dbt-e04",
      difficulty: "facil",
      question: "No exercício vivencial das 'Folhas no Riacho' (Leaves on a Stream) utilizado na ACT, qual postura o praticante treina diante de cada pensamento que surge?",
      options: [
        "Selecionar apenas os pensamentos otimistas para permanecerem no riacho e afundar os pensamentos negativos.",
        "Analisar detalhadamente as evidências de cada folha antes de decidir se ela pode seguir correnteza abaixo.",
        "Acelerar deliberadamente o fluxo da água sempre que surgir um pensamento angustiante para livrar-se dele.",
        "Colocar cada pensamento sobre uma folha e deixá-lo seguir o fluxo sem agarrá-lo, empurrá-lo ou julgá-lo."
      ],
      correctIndex: 3,
      explanation: "As 'Folhas no Riacho' (Hayes et al., 2012; Harris, 2019) integram contato com o momento presente, desfusão cognitiva e self como contexto: o praticante observa o surgimento e a passagem natural dos pensamentos sem lutar para expulsá-los nem ficar preso ao seu conteúdo."
    },
    {
      id: "tcc-teoria-act-dbt-e05",
      difficulty: "facil",
      question: "Na metáfora do 'Cabo de Guerra com o Monstro' (Tug-of-War with a Monster) usada na ACT, o que simboliza a alternativa surpreendente de 'soltar a corda' diante do monstro da ansiedade?",
      options: [
        "Cessar a luta infrutífera de controle interno, permitindo que o monstro exista enquanto se retomam valores.",
        "Desistir definitivamente dos objetivos de vida por reconhecer que a ansiedade é invencível e permanente.",
        "Puxar a corda com mais disciplina diária por meio de técnicas cognitivas até derrubar o monstro no abismo.",
        "Convencer verbalmente o monstro de que suas ameaças são irracionais para fazê-lo abandonar a cena."
      ],
      correctIndex: 0,
      explanation: "Na metáfora do Cabo de Guerra com o Monstro (Hayes et al., 1999), puxar mais forte (esquiva experiencial) só consome energia e faz o monstro puxar de volta. 'Soltar a corda' representa a aceitação/disposição: o monstro não desaparece de imediato, mas mãos e atenção ficam livres para agir segundo valores."
    },
    {
      id: "tcc-teoria-act-dbt-e06",
      difficulty: "facil",
      question: "No Hexaflex da ACT, como se operacionaliza o sexto processo denominado 'Ação Comprometida' (Committed Action)?",
      options: [
        "Manter exclusivamente reflexões internas sobre valores sem necessidade de alterar comportamentos externos.",
        "Construir padrões crescentes de ações concretas guiadas por valores, retomando o rumo após tropeços.",
        "Executar tarefas comportamentais apenas nos dias em que a ansiedade ou a tristeza estiverem ausentes.",
        "Seguir rigidamente um plano semanal imutável mesmo quando o contexto real exige flexibilidade prática."
      ],
      correctIndex: 1,
      explanation: "A Ação Comprometida (Hayes et al., 2012) traduz valores em metas específicas e passos comportamentais reais — incorporando inclusive exposição, treino de habilidades e ativação comportamental — com compromisso flexível de retornar à direção valorosa toda vez que o sujeito se desviar."
    },
    {
      id: "tcc-teoria-act-dbt-e07",
      difficulty: "facil",
      question: "Quando o clínico da ACT convida o cliente a responder a uma autocrítica repetitiva dizendo com leveza 'Lá vem de novo a história do eu não presto — obrigado, mente!', qual processo está sendo cultivado?",
      options: [
        "Desesperança criativa voltada a provar que nenhum pensamento merece confiança em nenhuma situação.",
        "Esquiva experiencial bem-humorada voltada a distrair a atenção da tristeza por meio de sarcasmo.",
        "Desfusão cognitiva, reconhecendo padrões verbais recorrentes como narrativas da mente sem obedecê-los.",
        "Reestruturação cognitiva direta voltada a substituir a crença central por evidências positivas."
      ],
      correctIndex: 2,
      explanation: "'Dar um nome à história' e 'Agradecer à mente' (Harris, 2019; Hayes et al., 2012) são exercícios breves de desfusão cognitiva: reconhecem a função evolutiva protetora da mente solucionadora de problemas, mas enfraquecem sua autoridade literal sem entrar em debate defensivo."
    },
    {
      id: "tcc-teoria-act-dbt-e08",
      difficulty: "medio",
      question: "A 'Matriz da ACT' (ACT Matrix), desenvolvida por Kevin Polk e Benjamin Schoendorff, organiza a discriminação clínica funcional em torno de quais dois eixos perpendiculares?",
      options: [
        "Eixo passado vs. futuro e eixo pensamentos automáticos vs. crenças centrais nucleares.",
        "Eixo emoções primárias vs. secundárias e eixo validação empática vs. mudança comportamental.",
        "Eixo ameaça vs. busca dopaminérgica e eixo vergonha externa vs. vergonha interna.",
        "Eixo experiência sensorial externa vs. mental interna e eixo afastar-se da dor vs. aproximar-se de valores."
      ],
      correctIndex: 3,
      explanation: "A Matriz da ACT (Polk & Schoendorff, 2014) cruza a linha vertical (cinco sentidos/comportamento observável acima vs. experiência mental interna abaixo) com a linha horizontal (movimentos de afastamento da dor à esquerda vs. movimentos de aproximação de quem/o que importa à direita), treinando flexibilidade funcional."
    },
    {
      id: "tcc-teoria-act-dbt-e09",
      difficulty: "medio",
      question: "Na Análise do Comportamento e na RFT que embasam a ACT, quais são as três classes de comportamento governado por regras que ajudam a diferenciar rigidez social de escolha valorosa?",
      options: [
        "Aquiescência (pliance), rastreamento (tracking) e aumento (augmenting).",
        "Resignação, evitação e hipercompensação diante de regras parentais precoces.",
        "Atenção seletiva, alternância de foco e atenção dividida sobre comandos verbais.",
        "Validação de nível baixo, validação histórica e validação radical de igualdade."
      ],
      correctIndex: 0,
      explanation: "Na RFT/ACT (Hayes et al., 1999; Törneke, 2010), 'pliance' é seguir regras por reforço/punição social ('agradar para ser aceito'); 'tracking' é seguir regras pela correspondência com consequências naturais; e 'augmenting' altera o valor reforçador de eventos — base verbal dos valores escolhidos."
    },
    {
      id: "tcc-teoria-act-dbt-e10",
      difficulty: "medio",
      question: "Na clássica 'Metáfora do Polígrafo' (Polygraph Metaphor) de Hayes, Strosahl e Wilson (1999), imagina-se uma máquina ligada ao corpo que dispara um choque se houver qualquer sinal de ansiedade. O que essa metáfora demonstra?",
      options: [
        "Que o treinamento respiratório intenso garante controle voluntário absoluto sobre o sistema autônomo.",
        "Que quanto mais obrigatório é não sentir ansiedade, mais o esforço de controle gera ansiedade paradoxal.",
        "Que reações fisiológicas de ansiedade só ocorrem quando existem ameaças físicas concretas e visíveis.",
        "Que a psicoterapia deve monitorar batimentos cardíacos por aparelhos para validar a melhora clínica."
      ],
      correctIndex: 1,
      explanation: "A Metáfora do Polígrafo (Hayes et al., 1999) ilustra o paradoxo do controle emocional: no mundo externo, esforçar-se mais costuma eliminar objetos indesejados; no mundo privado, a regra 'se você não quiser sentir X, você vai sentir X' faz a tentativa forçada de eliminar a ansiedade intensificá-la."
    },
    {
      id: "tcc-teoria-act-dbt-e11",
      difficulty: "medio",
      question: "Além do Self Conceitualizado e do Self como Contexto, a ACT descreve o 'Self como Processo' (Self-as-Process). Como esse senso de self se manifesta clinicamente?",
      options: [
        "Como o conjunto rígido de adjetivos e histórias biográficas que definem quem a pessoa acredita ser.",
        "Como a perspectiva transcendente imutável que contém todas as vivências ao longo da vida inteira.",
        "Como a consciência fluida e contínua das experiências presentes ('agora sinto aperto no peito e medo').",
        "Como a avaliação racional das próprias conquistas para manter autoestima estável diante de críticas."
      ],
      correctIndex: 2,
      explanation: "Hayes et al. (2012) distinguem três sentidos de self na ACT: Self Conceitualizado (histórias e rótulos rígidos), Self como Processo (discriminação consciente e aberta das experiências privadas em curso no aqui-e-agora) e Self como Contexto (a perspectiva observadora estável que hospeda esses fluxos)."
    },
    {
      id: "tcc-teoria-act-dbt-e12",
      difficulty: "medio",
      question: "No exercício clássico da ACT 'Festa de Aniversário de 80 Anos' (ou 'O que gostaria que dissessem sobre o que você representou na vida'), qual processo do Hexaflex é mobilizado diretamente?",
      options: [
        "Desfusão cognitiva fonética para enfraquecer palavras catastróficas relacionadas ao envelhecimento.",
        "Desesperança criativa para demonstrar a inutilidade de formular planos de longo prazo.",
        "Self Conceitualizado para consolidar uma lista rígida de elogios sociais que precisam ser conquistados.",
        "Clarificação de Valores, evocando qualidades de ação escolhidas livres da esquiva imediata."
      ],
      correctIndex: 3,
      explanation: "O exercício do Aniversário de 80 Anos (Hayes et al., 2012; Harris, 2019) desloca o cliente das urgências imediatas de controle de sintomas e da aquiescência social (pliance), evocando que tipo de presença, cuidado e contribuição ele escolhe encarnar nos diversos domínios de sua vida."
    },
    {
      id: "tcc-teoria-act-dbt-e13",
      difficulty: "medio",
      question: "Na ferramenta clínica do 'Ponto de Escolha' (Choice Point — Russ Harris / Joseph Ciarrochi) derivada da ACT, o que distingue 'movimentos em direção' de 'movimentos para longe'?",
      options: [
        "Movimentos em direção aproximam dos valores; movimentos para longe são fisgados por esquiva e fusão.",
        "Movimentos em direção buscam eliminar a dor primeiro; movimentos para longe aceitam o desconforto.",
        "Movimentos em direção são pensamentos positivos; movimentos para longe são emoções negativas.",
        "Movimentos em direção exigem ausência de medo; movimentos para longe ocorrem sempre que há medo."
      ],
      correctIndex: 0,
      explanation: "O Ponto de Escolha traduz a ACT em um mapa visual acessível: diante de um evento difícil (com pensamentos e emoções 'ganchos'), 'movimentos para longe' (away moves) servem à esquiva experiencial e encolhem a vida, enquanto 'movimentos em direção' (towards moves) expressam ação guiada por valores mesmo com desconforto."
    },
    {
      id: "tcc-teoria-act-dbt-e14",
      difficulty: "medio",
      question: "Ao conduzir um exercício de 'Expansão' (abrir espaço e respirar em torno de um nó no peito observando formato, temperatura e movimento), qual erro de condução violaria o princípio da Aceitação na ACT?",
      options: [
        "Convidar o cliente a descrever com curiosidade as propriedades físicas da sensação sem julgá-la.",
        "Prometer que abrir espaço fará o nó no peito desaparecer rapidamente até o fim do exercício.",
        "Lembrar que a sensação pode aumentar, diminuir ou permanecer igual enquanto o cliente abre espaço.",
        "Relacionar a disposição para sentir esse desconforto à liberdade de agir segundo o que importa."
      ],
      correctIndex: 1,
      explanation: "Na ACT (Harris, 2019; Hayes et al., 2012), o objetivo da Expansão não é dissolver ou relaxar a sensação — embora isso às vezes ocorra como efeito colateral —, mas cultivar disposição genuína (willingness) diante dela. Prometer eliminação reinstala a agenda de controle da esquiva experiencial."
    },
    {
      id: "tcc-teoria-act-dbt-e15",
      difficulty: "dificil",
      question: "Na Teoria das Molduras Relacionais (RFT; Hayes, Barnes-Holmes & Roche, 2001), quais três propriedades definem o Responder Relacional Arbitrariamente Aplicável (AARR) que fundamenta a linguagem e a psicopatologia na ACT?",
      options: [
        "Condicionamento clássico, extinção operante e generalização exclusiva por semelhança física direta.",
        "Processamento automático de baixo nível, função executiva autorregulatória e memória metacognitiva.",
        "Vinculação mútua, vinculação combinatória e transformação de funções de estímulo.",
        "Apego seguro primário, mentalização reflexiva e regulação autonômica pelo nervo vago ventral."
      ],
      correctIndex: 2,
      explanation: "A RFT demonstra que humanos relacionam estímulos arbitrariamente (não só por forma física) por meio de três propriedades: vinculação mútua (se A > B, deriva-se B < A), vinculação combinatória (se A > B e B > C, deriva-se A > C) e transformação de funções (o medo associado a um termo transfere-se a toda a rede verbal)."
    },
    {
      id: "tcc-teoria-act-dbt-e16",
      difficulty: "dificil",
      question: "Segundo a Teoria das Molduras Relacionais (RFT), qual classe específica de molduras relacionais sustenta a tomada de perspectiva e a emergência do 'Self como Contexto' na ACT?",
      options: [
        "Molduras puramente comparativas de hierarquia social ('melhor que' e 'pior que').",
        "Molduras causais condicionais ('se..., então...') típicas das crenças intermediárias.",
        "Molduras exclusivas de oposição dicotômica aplicadas à avaliação moral de condutas.",
        "Molduras dêiticas (EU–VOCÊ, AQUI–LÁ, AGORA–ENTÃO), estabelecendo o ponto de vista observador."
      ],
      correctIndex: 3,
      explanation: "Na RFT (Hayes et al., 2001; McHugh & Stewart, 2012), o senso de perspectiva transcendente ('Eu–Aqui–Agora' distinguindo-se de 'Lá–Então') emerge do treino em molduras dêiticas, fornecendo a base experimental direta para os exercícios de Self como Contexto e empatia na ACT."
    },
    {
      id: "tcc-teoria-act-dbt-e17",
      difficulty: "dificil",
      question: "Na ACT, qual posição ética e relacional do terapeuta é sintetizada pela célebre 'Metáfora das Duas Montanhas' (Hayes, Strosahl & Wilson, 1999)?",
      options: [
        "Igualdade humana: terapeuta e cliente escalam suas próprias montanhas; o clínico apenas vê outra perspectiva.",
        "Hierarquia de perícia técnica: o terapeuta já atingiu o topo sem sofrimento e puxa o paciente de lá.",
        "Neutralidade abstinente: o terapeuta permanece distante na base sem revelar falibilidade humana.",
        "Dependência reparental: o terapeuta carrega o paciente até o topo para suprir carências afetivas."
      ],
      correctIndex: 0,
      explanation: "Na Metáfora das Duas Montanhas (Hayes et al., 1999), o terapeuta não está 'curado' no alto de um pedestal: ele também enfrenta sua própria montanha de dor e linguagem, ocupando apenas um ângulo diferente que lhe permite apontar caminhos e armadilhas na escalada do cliente."
    },
    {
      id: "tcc-teoria-act-dbt-e18",
      difficulty: "dificil",
      question: "Como a exposição comportamental conduzida sob a ótica da ACT difere em seu critério principal de sucesso da exposição tradicional focada apenas em habituação de ansiedade?",
      options: [
        "A ACT contraindica exposições a estímulos temidos, restringindo-se a metáforas verbais em consultório.",
        "A exposição na ACT visa ampliar flexibilidade e ação valorosa com o medo presente, não só baixar o SUDS.",
        "A ACT exige que o nível de ansiedade caia para zero durante a sessão antes de encerrar qualquer tarefa.",
        "A exposição na ACT utiliza obrigatoriamente comportamentos de segurança para manter o paciente confortável."
      ],
      correctIndex: 1,
      explanation: "Na exposição orientada pela ACT (Twohig et al.; Hayes et al., 2012), o objetivo não é provar que a ansiedade desaparece rápido — o que pode reforçar a agenda de controle —, mas exercitar disposição (willingness), desfusão e aprendizagem comportamental ampla a serviço dos valores enquanto o medo está presente."
    },
    {
      id: "tcc-teoria-act-dbt-e19",
      difficulty: "dificil",
      question: "Um cliente identifica 'ser um pai presente' como valor, mas passa a sentir culpa paralisante afirmando: 'Se eu não brincar duas horas perfeitas todo dia, falhei nos meus valores'. Como a ACT analisa esse fenômeno?",
      options: [
        "Como prova de que o valor escolhido é falso e deve ser substituído por uma meta puramente profissional.",
        "Como exemplo ideal de Ação Comprometida rigorosa que garante fidelidade absoluta aos valores escolhidos.",
        "Como fusão com regras rígidas de aquiescência, convertendo um valor libertador em cobrança punitiva.",
        "Como ausência de esquiva experiencial, pois a culpa intensa demonstra engajamento genuíno no Hexaflex."
      ],
      correctIndex: 2,
      explanation: "Na clínica da ACT (Hayes et al., 2012; Wilson), valores podem ser capturados pela fusão cognitiva e pela aquiescência (pliance), virando novos 'deverias' rígidos e punitivos. O terapeuta restaura a leveza e a escolha livre: valores são qualidades vivas de direção, não boletins de aprovação ou punição."
    },
    {
      id: "tcc-teoria-act-dbt-e20",
      difficulty: "dificil",
      question: "No avanço contemporâneo liderado por Steven Hayes e Stefan Hofmann (2018), como a 'Terapia Baseada em Processos' (PBT) amplia o legado da ACT e da Ciência Comportamental Contextual?",
      options: [
        "Propõe multiplicar protocolos manuais fechados específicos para cada código isolado do DSM-5.",
        "Abandona a pesquisa empírica em favor de abordagens filosóficas sem avaliação de processos de mudança.",
        "Substitui todas as técnicas cognitivas e comportamentais por exercícios exclusivos de desfusão verbal.",
        "Foca processos biopsicossociais idiográficos em rede (modelo evolutivo), superando síndromes fixas."
      ],
      correctIndex: 3,
      explanation: "A Terapia Baseada em Processos (Hayes & Hofmann, 2018, 2020) articula a Ciência Comportamental Contextual e o Modelo Meta-Evolutivo Estendido (EMM) para mapear processos cognitivos, afetivos, atencionais, motivacionais, comportamentais e socioculturais em rede para cada indivíduo, indo além do modelo 'protocolo-para-síndrome'."
    }
  ]);

  // =========================================================================
  // 5. DBT — TERAPIA COMPORTAMENTAL DIALÉTICA — MARSHA LINEHAN (32 questões: 11F, 11M, 10D)
  // =========================================================================
  add("tcc-teoria-dbt", [
    {
      id: "tcc-teoria-dbt-e01",
      difficulty: "facil",
      question: "No módulo nuclear de Mindfulness da DBT (Linehan, 2015), quais são as três habilidades 'O Quê' (What skills) ensinadas para praticar atenção plena no cotidiano?",
      options: [
        "Observar, Descrever e Participar plenamente da experiência do momento presente.",
        "Aceitar, Desfusionar e Comprometer-se com ações alinhadas aos valores escolhidos.",
        "Questionar, Evidenciar e Reestruturar os pensamentos automáticos distorcidos.",
        "Acalmar, Respirar e Visualizar uma figura ideal de cuidado compassivo estável."
      ],
      correctIndex: 0,
      explanation: "Na DBT (Linehan, 2015), as habilidades 'O Quê' especificam o ato de praticar mindfulness: Observar (notar sensações e eventos sem palavras), Descrever (colocar fatos observáveis em palavras) e Participar (entrar por inteiro na atividade presente sem autoconsciência paralisante)."
    },
    {
      id: "tcc-teoria-dbt-e02",
      difficulty: "facil",
      question: "Entre as três habilidades 'Como' (How skills) do Mindfulness na DBT — Sem julgar, Uma coisa de cada vez e Com efetividade —, o que orienta especificamente praticar 'Sem julgar'?",
      options: [
        "Aprovar moralmente comportamentos prejudiciais para evitar conflitos interpessoais.",
        "Ver fatos e consequências reais sem colar rótulos de 'bom', 'mau', 'certo' ou 'errado'.",
        "Evitar avaliar se uma conduta é eficaz ou prejudicial para os próprios objetivos vitais.",
        "Suprimir imediatamente qualquer pensamento crítico que atravesse a mente durante a prática."
      ],
      correctIndex: 1,
      explanation: "Praticar 'Sem julgar' na DBT (Linehan, 2015) não significa perder discernimento entre o que ajuda e o que prejudica: significa descrever fatos e consequências concretas abandonando juízos de valor globais ('sou péssimo', 'ele é horrível'), que inflamam a Mente Emocional."
    },
    {
      id: "tcc-teoria-dbt-e03",
      difficulty: "facil",
      question: "Um programa completo (abrangente) de Terapia Comportamental Dialética estruturado por Marsha Linehan integra quais quatro modos essenciais de atendimento?",
      options: [
        "Análise individual, terapia familiar sistêmica, exposição prolongada e avaliação projetiva.",
        "Psicoeducação breve, grupo de meditação silenciosa, RPD diário e acompanhamento quinzenal.",
        "Terapia individual, grupo de habilidades, coaching telefônico e equipe de consultoria.",
        "Treino atencional auditivo, terapia de modos, reescrita imaginativa e supervisão individual."
      ],
      correctIndex: 2,
      explanation: "A DBT abrangente (Linehan, 1993) articula quatro modos com funções complementares: terapia individual (motivação e hierarquia de alvos), grupo de habilidades (aquisição), coaching telefônico (generalização no cotidiano) e equipe de consultoria (suporte e fidelidade aos terapeutas)."
    },
    {
      id: "tcc-teoria-dbt-e04",
      difficulty: "facil",
      question: "No módulo de Tolerância ao Mal-Estar da DBT, o acrônimo STOP oferece um freio rápido contra ações impulsivas em crises. Quais quatro passos compõem essa habilidade?",
      options: [
        "Suprimir o afeto, Trocar o pensamento, Organizar a agenda e Planejar a semana inteira.",
        "Sentir o corpo, Tolerar o silêncio, Orientar a respiração e Pedir ajuda imediatamente.",
        "Separar fatos, Testar hipóteses, Opor-se à crença e Praticar exposição comportamental.",
        "Parar sem reagir, Dar um passo atrás, Observar dentro/fora e Proceder com atenção plena."
      ],
      correctIndex: 3,
      explanation: "STOP (Stop, Take a step back, Observe, Proceed mindfully; Linehan, 2015) interrompe o piloto automático impulsivo durante crises emocionais, criando espaço breve para consultar a Mente Sábia e escolher uma ação que não piore a situação."
    },
    {
      id: "tcc-teoria-dbt-e05",
      difficulty: "facil",
      question: "Para sobreviver a crises agudas sem recorrer a comportamentos autodestrutivos, a DBT ensina a distração consciente pelo acrônimo ACCEPTS. Qual é o foco clínico dessa ferramenta?",
      options: [
        "Redirecionar temporariamente a atenção com atividades, contribuições ou sensações até o pico passar.",
        "Usar distração permanente para evitar para sempre o contato com emoções dolorosas da história pessoal.",
        "Substituir a terapia individual por listas de lazer sempre que surgirem conflitos interpessoais.",
        "Analisar em detalhes as causas infantis da dor enquanto se realizam tarefas domésticas pesadas."
      ],
      correctIndex: 0,
      explanation: "ACCEPTS (Atividades, Contribuir, Comparações, Emoções opostas, Afastar/Pushing away, Pensamentos, Sensações; Linehan, 2015) serve como ponte de sobrevivência a crises de curto prazo para atravessar picos sem piorar o problema — não como esquiva crônica de questões resolvíveis."
    },
    {
      id: "tcc-teoria-dbt-e06",
      difficulty: "facil",
      question: "Na DBT, qual princípio define a habilidade de Tolerância ao Mal-Estar conhecida como 'Acalmar-se com os Cinco Sentidos' (Self-Soothe)?",
      options: [
        "Induzir dor física leve controlada para substituir a dor emocional por sensação corporal intensa.",
        "Oferecer conforto gentil e reconfortante por visão, audição, olfato, paladar e tato durante crises.",
        "Praticar isolamento sensorial completo em quarto escuro até extinguir a atividade cognitiva.",
        "Realizar exercício aeróbico extremo até a exaustão física para descarregar adrenalina acumulada."
      ],
      correctIndex: 1,
      explanation: "Acalmar-se (Self-Soothe; Linehan, 2015) cultiva cuidado respeitoso e gentil por meio dos cinco sentidos (música suave, banho morno, aroma agradável, chá quente) para ajudar o organismo a tolerar momentos difíceis sem comportamentos lesivos. Exercício intenso pertence ao acrônimo TIPP."
    },
    {
      id: "tcc-teoria-dbt-e07",
      difficulty: "facil",
      question: "No conjunto de habilidades de sobrevivência a crises da DBT, o acrônimo IMPROVE the Moment propõe recursos como Imaginação, Significado, Relaxamento e Encorajamento para:",
      options: [
        "Resolver estruturalmente todos os problemas financeiros ou familiares ainda durante o pico emocional.",
        "Eliminar definitivamente a vulnerabilidade biológica herdada por meio de afirmações otimistas.",
        "Tornar o momento presente mais suportável substituindo eventos imediatos aversivos por apoio interno.",
        "Substituir a habilidade de Checar os Fatos sempre que o paciente sentir medo ou tristeza leve."
      ],
      correctIndex: 2,
      explanation: "IMPROVE (Imagery, Meaning, Prayer/conexão, Relaxation, One thing in the moment, Vacation breve, Encouragement; Linehan, 2015) integra as habilidades de sobrevivência à crise, ajudando o paciente a atravessar situações dolorosas imutáveis no curto prazo com menos sofrimento adicional."
    },
    {
      id: "tcc-teoria-dbt-e08",
      difficulty: "facil",
      question: "Como se estrutura a habilidade de 'Prós e Contras' no módulo de Tolerância ao Mal-Estar da DBT frente a um impulso de crise (como autolesão ou uso compulsivo)?",
      options: [
        "Listando apenas as vantagens de resistir ao impulso para convencer o paciente por otimismo.",
        "Anotando somente os prejuízos morais do ato impulsivo para aumentar a culpa preventiva.",
        "Comparando características positivas e negativas das pessoas que dispararam a crise emocional.",
        "Avaliando ganhos e custos, a curto e longo prazo, tanto de agir no impulso quanto de resistir a ele."
      ],
      correctIndex: 3,
      explanation: "Na DBT (Linehan, 2015), a matriz de Prós e Contras examina quatro quadrantes (prós e contras de ceder ao impulso vs. prós e contras de tolerar a crise), reconhecendo honestamente o alívio breve do impulso enquanto traz à memória lúcida seus custos graves de longo prazo."
    },
    {
      id: "tcc-teoria-dbt-e09",
      difficulty: "facil",
      question: "No módulo de Regulação Emocional da DBT, qual é o papel técnico da habilidade 'Checar os Fatos' (Check the Facts)?",
      options: [
        "Separar eventos observáveis de interpretações e ameaças exageradas para verificar se a emoção se ajusta.",
        "Coletar provas sobre erros alheios para sustentar a própria posição durante discussões conjugais.",
        "Confirmar se os pais do paciente foram objetivamente invalidantes durante a primeira infância.",
        "Substituir a expressão emocional por relatórios impessoais sempre que surgir tristeza ou medo."
      ],
      correctIndex: 0,
      explanation: "Checar os Fatos (Linehan, 2015) examina o evento desencadeante, suposições e probabilidade de catástrofes: se a emoção se ajusta aos fatos, encaminha-se para Resolução de Problemas; se não se ajusta (ou a intensidade excede o fato), escolhe-se Ação Oposta."
    },
    {
      id: "tcc-teoria-dbt-e10",
      difficulty: "facil",
      question: "Na Efetividade Interpessoal da DBT, quais elementos compõem a sigla GIVE, voltada à manutenção e ao fortalecimento de relacionamentos importantes?",
      options: [
        "Garantir o pedido, Insistir com firmeza, Vencer objeções e Exigir reciprocidade imediata.",
        "Ser Gentil, Mostrar Interesse, Validar o outro e adotar Maneira tranquila (Easy manner).",
        "Gerar alternativas, Investigar fatos, Visualizar desfechos e Executar o plano escolhido.",
        "Guardar silêncio, Ignorar críticas injustas, Votar consensualmente e Evitar divergências."
      ],
      correctIndex: 1,
      explanation: "GIVE (Gentle, Interested, Validate, Easy manner; Linehan, 2015) orienta como preservar a qualidade do vínculo ao pedir algo ou dizer 'não': evita ataques, ameaças e julgamentos, escuta com interesse genuíno, valida a perspectiva do outro e usa leveza/bom humor quando cabível."
    },
    {
      id: "tcc-teoria-dbt-e11",
      difficulty: "facil",
      question: "No acrônimo FAST da Efetividade Interpessoal (DBT), voltado à proteção do autorrespeito, o que significa especificamente o componente 'A' (No Apologies — Sem desculpas excessivas)?",
      options: [
        "Jamais pedir perdão a ninguém, mesmo quando se cometeu uma ofensa ou violação ética real.",
        "Exigir que a outra pessoa peça desculpas primeiro antes de iniciar qualquer negociação.",
        "Evitar desculpar-se por existir, ter necessidades legítimas, fazer um pedido ou discordar.",
        "Apenas substituir pedidos verbais de desculpa por presentes materiais de compensação."
      ],
      correctIndex: 2,
      explanation: "Na DBT (Linehan, 2015), 'Sem desculpas excessivas' no FAST (Fair, no Apologies, Stick to values, Truthful) não proíbe reparar erros reais, mas impede a submissão autoinvalidante de desculpar-se por ter uma opinião, um limite ou um pedido legítimo."
    },
    {
      id: "tcc-teoria-dbt-e12",
      difficulty: "medio",
      question: "Sobre o 'Coaching Telefônico' (Phone Coaching) na DBT abrangente, qual é a finalidade clínica e a justificativa da chamada 'Regra das 24 horas'?",
      options: [
        "Substituir sessões presenciais semanais; após autolesão, dobra-se a duração das ligações diárias.",
        "Oferecer desabafo livre de uma hora à noite; após crise, o terapeuta liga de hora em hora.",
        "Discutir a infância por mensagem; após autolesão, suspende-se a terapia presencial por um mês.",
        "Apoiar breve uso de habilidades antes da crise; evita-se contato por 24h pós-autolesão para não reforçá-la."
      ],
      correctIndex: 3,
      explanation: "Na DBT (Linehan, 1993), o coaching telefônico é breve (5–15 min) e focado em aplicar habilidades no ambiente real *antes* do comportamento-alvo. Após autolesão consumada (garantido atendimento médico se preciso), aplica-se a regra das 24h sem coaching para não reforçar inadvertidamente o ato com atenção terapêutica imediata."
    },
    {
      id: "tcc-teoria-dbt-e13",
      difficulty: "medio",
      question: "Nas habilidades de Aceitação da Realidade da DBT (Tolerância ao Mal-Estar), qual contraste separa 'Disposição' (Willingness) de 'Obstinação/Teimosia' (Willfulness)?",
      options: [
        "Disposição coopera com o que é necessário no momento; obstinação tenta impor controle ou cruzar os braços.",
        "Disposição significa obediência passiva a terceiros; obstinação significa assertividade firme por direitos.",
        "Disposição ocorre na Mente Racional fria; obstinação ocorre apenas quando o paciente usa DEAR MAN.",
        "Disposição exige concordar com a injustiça sofrida; obstinação consiste em praticar resolução de problemas."
      ],
      correctIndex: 0,
      explanation: "Linehan (2015) define Disposição como responder ao que a realidade atual requer com abertura e efetividade ('entrar na água com a maré'), enquanto Obstinação (Willfulness) é recusar-se a aceitar os fatos, insistir em consertar o incontrolável ou desistir rigidamente de fazer o que funciona."
    },
    {
      id: "tcc-teoria-dbt-e14",
      difficulty: "medio",
      question: "Na DBT, por que são ensinadas as habilidades corporais 'Meio Sorriso' (Half-Smile) e 'Mãos Dispostas' (Willing Hands) no módulo de Tolerância ao Mal-Estar?",
      options: [
        "Para mascarar a tristeza diante da família fingindo alegria social mesmo em crises intensas.",
        "Porque relaxar rosto e abrir as palmas envia feedback somático ao cérebro facilitando aceitação.",
        "Porque substituem o reflexo de mergulho da água gelada durante picos extremos de ideação suicida.",
        "Para treinar expressão facial neutra que impeça o interlocutor de perceber emoções em conflitos."
      ],
      correctIndex: 1,
      explanation: "Apoiadas na pesquisa de feedback facial e corporal (Linehan, 2015), Meio Sorriso (suavizar face e cantos dos lábios) e Mãos Dispostas (soltar punhos cerrados, palmas abertas para cima) usam o corpo para reduzir a tensão defensiva da obstinação e abrir caminho à Aceitação Radical."
    },
    {
      id: "tcc-teoria-dbt-e15",
      difficulty: "medio",
      question: "Um paciente relata: 'Consegui praticar Aceitação Radical ontem, mas hoje acordei revoltado de novo com o mesmo diagnóstico'. Qual habilidade específica da DBT responde diretamente a esse retorno da não aceitação?",
      options: [
        "Ação Oposta total para neutralizar qualquer tristeza associada ao diagnóstico médico.",
        "Análise de Elos Perdidos para punir a falha de adesão às habilidades combinadas na sessão.",
        "Voltar a Mente para a Aceitação (Turning the Mind), escolhendo reiteradamente o caminho aceitativo.",
        "Aplicação exclusiva da sigla PLEASE, pois a revolta indica somente privação de sono ou fome."
      ],
      correctIndex: 2,
      explanation: "Linehan (2015) compara 'Voltar a Mente' (Turning the Mind) a chegar repetidamente a uma encruzilhada: aceitar não é uma decisão feita uma única vez para sempre, mas uma escolha intencional renovada a cada vez que a mente volta a rejeitar a realidade."
    },
    {
      id: "tcc-teoria-dbt-e16",
      difficulty: "medio",
      question: "No módulo de Regulação Emocional da DBT, o acrônimo ABC (anterior ao PLEASE) visa reduzir a vulnerabilidade à Mente Emocional por meio de quais três práticas?",
      options: [
        "Avaliar eventos ativadores (A), Balancear crenças racionais (B) e Controlar consequências (C).",
        "Aceitar crises (A), Bloquear impulsos (B) e Comunicar pedidos com clareza assertiva (C).",
        "Ativar respiração lenta (A), Buscar apoio imediato (B) e Checar fatos observáveis (C).",
        "Acumular emoções positivas (A), Construir domínio/maestria (B) e Antecipar enfrentamento (C)."
      ],
      correctIndex: 3,
      explanation: "Na DBT (Linehan, 2015), ABC PLEASE previne a desregulação antes das crises: Accumulate positive emotions (curto e longo prazo alinhado a valores), Build Mastery (fazer algo desafiador que gere competência) e Cope Ahead (ensaiar mentalmente habilidades para situações difíceis futuras)."
    },
    {
      id: "tcc-teoria-dbt-e17",
      difficulty: "medio",
      question: "O que propõe a habilidade 'Atenção Plena às Emoções Atuais' (Mindfulness of Current Emotions) no módulo de Regulação Emocional da DBT?",
      options: [
        "Vivenciar a emoção como uma onda passageira no corpo, sem bloqueá-la, julgá-la ou amplificá-la.",
        "Combater a emoção dolorosa imediatamente trocando seu conteúdo por lembranças alegres passadas.",
        "Manter a emoção sob análise intelectual contínua até descobrir sua causa exata na infância.",
        "Descarregar o impulso comportamental da emoção sem filtros para esvaziá-la rapidamente."
      ],
      correctIndex: 0,
      explanation: "Em Linehan (2015), observar e experimentar a emoção presente ('surfar a onda') promove extinção do medo das próprias emoções e evita emoções secundárias (como vergonha por sentir tristeza), lembrando ao paciente que 'você não é a sua emoção' e que ondas sobem e descem."
    },
    {
      id: "tcc-teoria-dbt-e18",
      difficulty: "medio",
      question: "Na arquitetura longitudinal em quatro estágios da DBT (Linehan, 1993), qual foco define especificamente o Estágio 2 após a conquista da estabilidade comportamental do Estágio 1?",
      options: [
        "Eliminar imediatamente comportamentos suicidas agudos e construir o primeiro plano de crise.",
        "Processar traumas e sofrimento emocional silencioso (como TEPT) antes bloqueados ou evitados.",
        "Acompanhar apenas questões cotidianas de carreira e metas ordinárias de felicidade comum.",
        "Encerrar o contato com emoções dolorosas visando exclusivamente espiritualidade transcendente."
      ],
      correctIndex: 1,
      explanation: "Nos quatro estágios da DBT (Linehan, 1993): Estágio 1 busca controle comportamental básico; Estágio 2 trata a 'desesperança silenciosa' e estresse pós-traumático agora que o paciente tem segurança; Estágio 3 aborda problemas comuns da vida; e Estágio 4 cultiva senso de completude e liberdade."
    },
    {
      id: "tcc-teoria-dbt-e19",
      difficulty: "medio",
      question: "Segundo a Teoria Biossocial de Marsha Linehan (1993), quais três propriedades fisiológico-temperamentais definem a 'vulnerabilidade emocional biológica'?",
      options: [
        "Baixa reatividade autonômica, indiferença a gatilhos sociais e recuperação emocional imediata.",
        "Falta de empatia cognitiva, ausência de medo diante de riscos e rigidez obsessiva de rotinas.",
        "Alta sensibilidade a gatilhos, alta intensidade reativa e retorno lento à linha de base emocional.",
        "Predisposição exclusiva à depressão melancólica matinal sem oscilação diante de vínculos."
      ],
      correctIndex: 2,
      explanation: "Linehan (1993) descreve a vulnerabilidade emocional por três características: baixo limiar de disparo (alta sensibilidade), resposta muito intensa (alta reatividade) e demora prolongada para voltar ao estado basal (retorno lento), o que torna pequenas frustrações avassaladoras sem habilidades."
    },
    {
      id: "tcc-teoria-dbt-e20",
      difficulty: "medio",
      question: "Nos seis níveis progressivos de validação sistematizados por Marsha Linehan (1997), o que caracteriza exatamente a Validação de Nível 6 ('Autenticidade Radical')?",
      options: [
        "Apenas manter contato visual atento e postura acolhedora escutando o relato em silêncio.",
        "Parafrasear fielmente as palavras ditas pelo paciente sem acrescentar interpretações pessoais.",
        "Explicar que a reação emocional atual faz sentido à luz das aprendizagens traumáticas passadas.",
        "Relacionar-se de modo genuíno tratando o paciente como ser humano igual e capaz, sem fragilizá-lo."
      ],
      correctIndex: 3,
      explanation: "Os 6 níveis de validação na DBT são: 1) Estar presente; 2) Reflexão acurada; 3) Articular o não dito; 4) Validar pela história/biologia; 5) Validar pelo contexto atual; e 6) Autenticidade radical — responder com humanidade genuína, reconhecendo capacidade e dignidade sem paternalismo."
    },
    {
      id: "tcc-teoria-dbt-e21",
      difficulty: "medio",
      question: "Na fase de Pré-Tratamento da DBT (orientação e compromisso), qual é o objetivo de estratégias como 'Advogado do Diabo', 'Pé na Porta' e 'Liberdade para Escolher sem Alternativas'?",
      options: [
        "Construir e fortalecer compromisso ativo e voluntário com a vida, a terapia e a mudança.",
        "Testar se o paciente merece vaga no grupo desqualificando casos de alta complexidade clínica.",
        "Convencer o paciente sob coerção implícita a assinar o contrato terapêutico logo na triagem.",
        "Substituir a hierarquia de alvos do Estágio 1 por metas definidas unilateralmente pelo clínico."
      ],
      correctIndex: 0,
      explanation: "As Estratégias de Compromisso (Linehan, 1993) mobilizam a autonomia do paciente — por exemplo, no Advogado do Diabo o terapeuta questiona suavemente 'por que dar esse passo tão difícil agora?', evocando do próprio cliente as razões genuínas para escolher viver e engajar-se na DBT."
    },
    {
      id: "tcc-teoria-dbt-e22",
      difficulty: "medio",
      question: "Na prática clínica da DBT (Linehan, 2015), em qual situação se utiliza a 'Análise de Elos Perdidos' (Missing-Links Analysis) em vez da Análise em Cadeia completa?",
      options: [
        "Quando ocorre um episódio grave de autolesão ou tentativa de suicídio na semana anterior.",
        "Quando um comportamento eficaz esperado deixou de ocorrer, mapeando o que impediu sua execução.",
        "Quando o terapeuta precisa avaliar memórias reprimidas da infância ausentes no relato inicial.",
        "Quando a equipe de consultoria decide encerrar o contrato terapêutico por excesso de faltas."
      ],
      correctIndex: 1,
      explanation: "Enquanto a Análise em Cadeia investiga por que um comportamento-problema *ocorreu*, a Análise de Elos Perdidos (Linehan, 2015) checa quatro perguntas para descobrir por que um comportamento efetivo *não ocorreu* (sabia o que fazer? estava disposto? lembrou? o que atrapalhou?), gerando soluções precisas."
    },
    {
      id: "tcc-teoria-dbt-e23",
      difficulty: "dificil",
      question: "Marsha Linehan (1993) identificou três grandes 'Dilemas Dialéticos' (padrões comportamentais secundários polarizados) frequentes em pacientes com TPB. Qual alternativa apresenta corretamente esses três pares?",
      options: [
        "Fusão vs. desfusão; valores vs. metas; e esquiva experiencial vs. ação comprometida.",
        "Resignação vs. hipercompensação; abandono vs. emaranhamento; e pai punitivo vs. adulto saudável.",
        "Vulnerabilidade vs. autoinvalidação; passividade ativa vs. competência aparente; crises vs. luto inibido.",
        "Sistema de ameaça vs. sistema de busca; vergonha externa vs. interna; e culpa vs. autocrítica."
      ],
      correctIndex: 2,
      explanation: "Os três dilemas dialéticos de Linehan (1993) explicam oscilações típicas do TPB: vulnerabilidade emocional ↔ autoinvalidação; passividade ativa (buscar que outros resolvam) ↔ competência aparente (parecer totalmente capaz em certos contextos); crises implacáveis ↔ luto inibido (bloquear dores de perda)."
    },
    {
      id: "tcc-teoria-dbt-e24",
      difficulty: "dificil",
      question: "Uma paciente mostra-se articulada, controlada e perspicaz no trabalho e na sessão inicial, mas em situações afetivas íntimas entra em colapso e pede socorro total ao clínico. Qual dilema dialético da DBT esse contraste ilustra e qual o risco clínico?",
      options: [
        "Crises implacáveis vs. luto inibido — levando o clínico a ignorar completamente perdas passadas.",
        "Vulnerabilidade vs. autoinvalidação — levando o clínico a prescrever apenas relaxamento corporal.",
        "Aceitação vs. mudança — levando o clínico a suspender o grupo de treinamento de habilidades.",
        "Competência aparente vs. passividade ativa — com risco de superestimar habilidades e invalidar a dor."
      ],
      correctIndex: 3,
      explanation: "Na 'Competência Aparente' (Linehan, 1993), o desempenho hábil em contextos regulados mascara a dificuldade de generalizar habilidades sob emoção intensa; quando o clínico presume que a paciente 'não quer' usar habilidades, invalida sua angústia e precipita 'Passividade Ativa' ou rupturas."
    },
    {
      id: "tcc-teoria-dbt-e25",
      difficulty: "dificil",
      question: "Nas 'Estratégias Estilísticas' da DBT (Linehan, 1993), como o terapeuta equilibra dialeticamente a 'Comunicação Recíproca' e a 'Comunicação Irreverente'?",
      options: [
        "Combina calor, responsividade e autorrevelação (recíproca) com intervenções diretas e inesperadas (irreverente).",
        "Usa apenas comunicação irreverente sarcástica para testar a tolerância à frustração do paciente.",
        "Evita qualquer autorrevelação pessoal na comunicação recíproca para preservar neutralidade estrita.",
        "Aplica comunicação recíproca somente no grupo de habilidades e irreverente somente em emergências médicas."
      ],
      correctIndex: 0,
      explanation: "Linehan (1993) mostra que a Comunicação Recíproca (calor genuíno, responsividade, autorrevelação judiciosa) acolhe e valida, enquanto a Comunicação Irreverente (franca, inesperada, bem-humorada, jamais hostil) desloca impasses rígidos e polarizações quando o estilo puramente suave empaca."
    },
    {
      id: "tcc-teoria-dbt-e26",
      difficulty: "dificil",
      question: "No gerenciamento de caso da DBT (Linehan, 1993), qual diretriz regula o equilíbrio entre 'Consulta ao Paciente' (Consultation-to-the-Patient) e 'Intervenção Ambiental'?",
      options: [
        "O terapeuta deve sempre intermediar pessoalmente conflitos com familiares, médicos e chefes do paciente.",
        "Prioriza-se capacitar o paciente a lidar com o ambiente; intervém-se no meio só quando o risco supera sua capacidade.",
        "A DBT proíbe qualquer contato com familiares ou equipe médica mesmo diante de risco suicida iminente.",
        "A Consulta ao Paciente aplica-se apenas no Estágio 4, após quatro anos de intervenções ambientais diretas."
      ],
      correctIndex: 1,
      explanation: "Na DBT (Linehan, 1993), a regra padrão é 'Consulta ao Paciente': ensinar o próprio paciente a advogar por si diante de familiares ou outros profissionais, evitando fragilizá-lo ou criar cisões na rede. A Intervenção Ambiental reserva-se a situações em que o desfecho é crítico e o paciente não consegue manejá-lo só."
    },
    {
      id: "tcc-teoria-dbt-e27",
      difficulty: "dificil",
      question: "Em sessão, uma paciente exclama exasperada: 'Se você não responder minha mensagem na hora, vou embora e nunca mais volto!'. O terapeuta responde sério e calmo: 'Se sair agora, vai mesmo perder o espaço de resolvermos o que acabou de doer — vamos ver o que realmente quer fazer'. Qual estratégia dialética da DBT foi usada?",
      options: [
        "Validação de nível 1 restrita à escuta silenciosa sem devolutiva verbal.",
        "Prescrição paradoxal sistêmica ordenando que a paciente abandone a terapia definitivamente.",
        "Estender (Extending), levando a fala extrema mais a sério que o paciente para reposicionar a realidade.",
        "Habilidade GIVE aplicada de forma rígida para concordar com a exigência imediata da paciente."
      ],
      correctIndex: 2,
      explanation: "A estratégia dialética de 'Estender' (Extending; Linehan, 1993) leva o extremo da fala do paciente ainda mais a sério que ele próprio, retirando-o de uma posição rígida/dramática de modo não defensivo e trazendo o diálogo de volta à realidade concreta e às suas metas reais."
    },
    {
      id: "tcc-teoria-dbt-e28",
      difficulty: "dificil",
      question: "Como opera o procedimento comportamental de 'Reparação' (ou sobrecorreção reparadora) dentro da Análise de Soluções na DBT quando um comportamento-alvo gerou prejuízo relacional ou prático?",
      options: [
        "Aplicando multa financeira ou suspensão de sessões como castigo aversivo proporcional à falta.",
        "Exigindo desculpas verbais repetidas até o paciente demonstrar arrependimento emocional intenso.",
        "Ignorando o dano causado para evitar ativar vergonha excessiva e preservar a aliança terapêutica.",
        "Corrigindo concretamente os efeitos do ato e acrescentando pequena ação construtiva, sem humilhação."
      ],
      correctIndex: 3,
      explanation: "Na DBT (Linehan, 1993; Koerner, 2012), reparar significa assumir responsabilidade natural pelos efeitos de um comportamento-alvo (ex.: consertar o que quebrou ou reparar uma falta comunicativa) e dar um passo extra construtivo — diferenciando-se rigorosamente de punição humilhante ou vergonha tóxica."
    },
    {
      id: "tcc-teoria-dbt-e29",
      difficulty: "dificil",
      question: "No protocolo integrado DBT-PE (DBT com Exposição Prolongada para TEPT), desenvolvido por Melanie Harned e Marsha Linehan, qual critério de prontidão é exigido antes de iniciar o processamento do trauma no Estágio 2?",
      options: [
        "Estabilidade mínima sem risco suicida ou autolesão aguda recente (ex.: dois meses) e boa adesão.",
        "Remissão completa de toda tristeza, ansiedade e memórias invasivas antes de iniciar a exposição.",
        "Suspensão definitiva da terapia individual em DBT e do grupo de habilidades durante o protocolo.",
        "Ausência histórica de qualquer episódio prévio de autolesão ou internação psiquiátrica na vida."
      ],
      correctIndex: 0,
      explanation: "O protocolo DBT-PE (Harned et al., 2014; Harned, 2022) permite tratar TEPT comórbido com alta segurança e eficácia em pacientes com TPB sem esperar remissão total, exigindo porém estabilidade comportamental de Estágio 1 (ausência de risco suicida/autolesão recente, disposição e habilidades básicas) mantendo o suporte da DBT."
    },
    {
      id: "tcc-teoria-dbt-e30",
      difficulty: "dificil",
      question: "Entre os 'Acordos da Equipe de Consultoria' sistematizados por Marsha Linehan (1993), o que estabelece o chamado 'Acordo da Consistência' (Consistency Agreement)?",
      options: [
        "Todos os membros da equipe devem responder de maneira idêntica e padronizada a todos os pacientes.",
        "A equipe aceita que a vida não é uniformemente consistente, dispensando padronizar reações entre clínicos.",
        "O terapeuta individual jamais pode modificar suas hipóteses clínicas após validá-las na primeira reunião.",
        "O paciente deve concordar com todas as interpretações da equipe antes de avançar para o Estágio 2."
      ],
      correctIndex: 1,
      explanation: "Contrariando o mito comum de que 'equipes devem ser 100% uniformes para evitar cisão', o Acordo da Consistência da DBT (Linehan, 1993) reconhece que pessoas reais reagem de formas diferentes — aprender a lidar com limites e estilos distintos entre clínicos prepara o paciente para o mundo real."
    },
    {
      id: "tcc-teoria-dbt-e31",
      difficulty: "dificil",
      question: "Como o princípio da DBT chamado 'Observar os Próprios Limites' (Observing Limits) protege simultaneamente a relação terapêutica e o terapeuta contra o burnout?",
      options: [
        "Impondo uma lista fixa de proibições idênticas para todos os clínicos sem considerar o contexto.",
        "Escondendo desconfortos do terapeuta até o limite extremo para demonstrar aceitação incondicional.",
        "Reconhecendo limites reais e singulares do clínico de modo honesto e não punitivo, antes do desgaste.",
        "Transferindo automaticamente para outro terapeuta todo paciente que testar fronteiras pela primeira vez."
      ],
      correctIndex: 2,
      explanation: "Em Linehan (1993), cada terapeuta possui limites próprios (ex.: horário de ligações ou tolerância a certas condutas) que variam no tempo. Observar e comunicar esses limites cedo — com transparência e sem culpar o paciente — evita ressentimento silencioso, punições encobertas e abandono do tratamento."
    },
    {
      id: "tcc-teoria-dbt-e32",
      difficulty: "dificil",
      question: "Na adaptação da DBT para adolescentes e famílias (DBT-A — Miller, Rathus & Linehan), qual quinto módulo de habilidades foi acrescentado para trabalhar diretamente polarizações entre pais e jovens?",
      options: [
        "Reescrita Imaginativa Familiar voltada a reparar vínculos precoces dos pais com seus próprios avós.",
        "Exposição Interoceptiva Conjunta voltada à redução rápida de sintomas somáticos de pânico escolar.",
        "Desfusão Cognitiva Familiar voltada a enfraquecer regras verbais da RFT durante o ensino médio.",
        "Caminhando pelo Caminho do Meio, integrando dialética, validação e estratégias comportamentais."
      ],
      correctIndex: 3,
      explanation: "Na DBT-A (Rathus & Miller, 2015), o módulo 'Caminhando pelo Caminho do Meio' (Walking the Middle Path) reúne adolescentes e cuidadores para superar dilemas familiares (como 'firmeza excessiva vs. permissividade' ou 'patologizar o normal vs. normalizar o patológico'), unindo dialética, validação e reforço."
    }
  ]);

  // =========================================================================
  // 6. CFT — TERAPIA FOCADA NA COMPAIXÃO — PAUL GILBERT (26 questões: 9F, 9M, 8D)
  // =========================================================================
  add("tcc-teoria-cft-mct", [
    {
      id: "tcc-teoria-cft-mct-e01",
      difficulty: "facil",
      question: "Na fundamentação evolucionista de Paul Gilbert para a Terapia Focada na Compaixão (CFT), de qual sistema biológico mamífero emerge primordialmente a motivação compassiva?",
      options: [
        "Do sistema evolutivo de cuidado parental e apego mamífero, voltado a proteger e nutrir vulneráveis.",
        "Do sistema exclusivamente racional do neocórtex humano, independente de circuitos de apego e afeto.",
        "Do sistema competitivo de dominância hierárquica voltado a conquistar status e superioridade grupal.",
        "Do reflexo reptiliano de congelamento voltado a imobilizar o organismo diante de predadores físicos."
      ],
      correctIndex: 0,
      explanation: "Paul Gilbert (2009, 2014) ancora a CFT na psicologia evolucionista: a compaixão enraíza-se no sistema mamífero de cuidado e apego (caregiving social mentality), que evoluiu para detectar sinais de angústia na prole e nos pares e mobilizar calor, proteção e alívio do sofrimento."
    },
    {
      id: "tcc-teoria-cft-mct-e02",
      difficulty: "facil",
      question: "Paul Gilbert (2014) descreve as 'Duas Psicologias da Compaixão' que estruturam toda intervenção na CFT. Quais são esses dois pilares indissociáveis?",
      options: [
        "A supressão imediata da ansiedade física e a substituição lógica de crenças negativas por otimismo.",
        "O engajamento sensível diante do sofrimento e a ação sábia e corajosa para aliviá-lo e preveni-lo.",
        "A validação passiva de todas as queixas e a eliminação definitiva de limites interpessoais firmes.",
        "O monitoramento contínuo de ameaças externas e o aumento progressivo de conquistas profissionais."
      ],
      correctIndex: 1,
      explanation: "Na CFT (Gilbert, 2014; Gilbert & Simos, 2022), a Primeira Psicologia é o *engajamento* (coragem para aproximar-se, notar e compreender a dor sem fugir), e a Segunda Psicologia é a *ação* (discernimento e compromisso prático para aliviar e prevenir o sofrimento em si e nos outros)."
    },
    {
      id: "tcc-teoria-cft-mct-e03",
      difficulty: "facil",
      question: "No modelo dos Três Sistemas de Regulação Emocional de Paul Gilbert, por que o Sistema de Ameaça e Autoproteção tende a dominar facilmente a mente humana?",
      options: [
        "Porque produz exclusivamente sensações de euforia dopaminérgica que reforçam comportamentos de risco.",
        "Porque atua apenas em pessoas com transtornos de personalidade graves, estando inativo nos demais.",
        "Porque evoluiu sob a lógica 'melhor prevenir do que remediar', reagindo rápido com medo, raiva ou nojo.",
        "Porque depende de reflexão filosófica lenta antes de ativar respostas corporais de luta ou fuga."
      ],
      correctIndex: 2,
      explanation: "Na psicologia evolucionista da CFT (Gilbert, 2010), o Sistema de Ameaça prioriza sobrevivência imediata ('falso positivo custa pouco, falso negativo custa a vida'): dispara velozmente medo, ansiedade, raiva e nojo, estreitando a atenção e prevalecendo sobre os demais sistemas se não for equilibrado."
    },
    {
      id: "tcc-teoria-cft-mct-e04",
      difficulty: "facil",
      question: "Qual função evolutiva e emocional caracteriza o 'Sistema de Busca, Incentivo e Recursos' (Drive System) na Terapia Focada na Compaixão?",
      options: [
        "Induzir repouso profundo, tranquilidade parassimpática e sensação de paz sem metas ou desejos.",
        "Detectar predadores, rejeição social e vergonha ativando respostas defensivas de congelamento.",
        "Bloquear o vínculo afetivo com figuras de apego para garantir autossuficiência emocional absoluta.",
        "Motivar energia, vitalidade e excitação ligadas à dopamina para buscar conquistas, recursos e metas."
      ],
      correctIndex: 3,
      explanation: "O Sistema de Busca (Gilbert, 2009, 2014) impulsiona motivação, entusiasmo, conquista de recursos, prazer de realização e aprendizado — operando de modo saudável quando equilibrado pelo Sistema de Acalmar, mas gerando exaustão ou adicção quando usado para fugir da ameaça."
    },
    {
      id: "tcc-teoria-cft-mct-e05",
      difficulty: "facil",
      question: "No modelo dos Três Sistemas da CFT, quais estados afetivos e correlatos fisiológicos caracterizam o 'Sistema de Acalmar, Contentamento e Afiliação'?",
      options: [
        "Paz, contentamento, segurança social e conexão afetiva, associados ao parassimpático e à ocitocina.",
        "Alerta vigilante, tensão muscular e antecipação de perigo, associados ao cortisol e à adrenalina.",
        "Agitação competitiva, urgência por metas e busca incessante de prêmios, associados à dopamina.",
        "Entorpecimento afetivo dissociativo e indiferença social voltados a evitar lembranças dolorosas."
      ],
      correctIndex: 0,
      explanation: "O Sistema de Acalmar/Afiliação (Gilbert, 2010) regula tanto a ameaça quanto a busca excessiva: ativado por sinais de cuidado, vínculo seguro e gentileza (envolvendo tônus vagal parassimpático, ocitocina e endorfinas), produz contentamento tranquilo quando não há perigo nem necessidade de correr atrás de metas."
    },
    {
      id: "tcc-teoria-cft-mct-e06",
      difficulty: "facil",
      question: "Dentro da Terapia Focada na Compaixão, como se define o 'Treinamento da Mente Compassiva' (CMT — Compassionate Mind Training)?",
      options: [
        "Um teste psicométrico padronizado aplicado apenas na triagem para classificar níveis de vergonha.",
        "O conjunto de práticas corporais, atencionais e imaginativas que fortalecem o sistema de acalmar e a compaixão.",
        "Um protocolo exclusivo de debate socrático voltado a eliminar pensamentos automáticos depressivos.",
        "Uma modalidade de meditação silenciosa que proíbe intervenções verbais ou formulação clínica."
      ],
      correctIndex: 1,
      explanation: "O CMT (Gilbert & Procter, 2006; Gilbert, 2010) constitui o núcleo de treinamento experiencial da CFT — englobando respiração ritmada calmante, postura, atenção plena, imaginação do lugar seguro, figura compassiva ideal e cultivo do Self Compassivo — para desenvolver a fisiologia e a mente compassiva."
    },
    {
      id: "tcc-teoria-cft-mct-e07",
      difficulty: "facil",
      question: "Na prática imaginativa do 'Lugar Seguro' (Safe Place Imagery) do CMT (Gilbert, 2010), qual nuance afetiva distingue esse exercício de um simples relaxamento visual genérico?",
      options: [
        "Exige que o paciente visualize obrigatoriamente uma memória real perfeita de sua infância precoce.",
        "Tem como objetivo apagar lembranças dolorosas substituindo-as por fantasias de triunfo competitivo.",
        "Inclui a sensação relacional de que o lugar acolhe e 'fica feliz em receber você', ativando afiliação.",
        "Deve ser realizado apenas de olhos abertos mantendo alta vigilância sobre possíveis ameaças externas."
      ],
      correctIndex: 2,
      explanation: "Na CFT (Gilbert, 2010; Kolts, 2016), o Lugar Seguro não busca apenas calma neutra (nem precisa ser um local real da infância, que muitas vezes está contaminado por trauma): acrescenta-se um senso vívido de pertencimento e boas-vindas para estimular o sistema de afiliação e segurança."
    },
    {
      id: "tcc-teoria-cft-mct-e08",
      difficulty: "facil",
      question: "Na técnica de 'Imaginação da Figura Compassiva Ideal' (Ideal Compassionate Other) da CFT, quais atributos essenciais essa imagem imaginária deve reunir?",
      options: [
        "Rigidez moral implacável, exigência de perfeição e controle estrito sobre falhas do paciente.",
        "Aprovação irrestrita sem discernimento, evitando enxergar qualquer erro ou responsabilidade real.",
        "Neutralidade científica distante, abstendo-se de calor afetivo para manter objetividade clínica.",
        "Sabedoria profunda, força estável, calor acolhedor e compromisso incondicional com o bem-estar."
      ],
      correctIndex: 3,
      explanation: "A Figura Compassiva Ideal (Gilbert, 2010) — que pode ter forma humana, natural ou simbólica para contornar memórias traumáticas de cuidadores — personifica sabedoria, força/coragem e compromisso caloroso incondicional, estimulando circuitos de receber compaixão (fluxo 'dos outros para mim')."
    },
    {
      id: "tcc-teoria-cft-mct-e09",
      difficulty: "facil",
      question: "Ao propor a 'Escrita de Carta Compassiva' para si mesmo na CFT (Gilbert, 2010), qual orientação garante fidelidade técnica ao exercício?",
      options: [
        "Escrever a partir do Self Compassivo validando a dor, normalizando falibilidade e oferecendo apoio sábio.",
        "Redigir uma lista rigorosa de metas corretivas apontando todos os erros cometidos na semana anterior.",
        "Escrever frases motivacionais genéricas negando a tristeza para elevar rapidamente o humor positivo.",
        "Registrar colunas de evidências estatísticas provando logicamente que a crítica recebida era falsa."
      ],
      correctIndex: 0,
      explanation: "Na Carta Compassiva (Gilbert, 2010; Irons & Beaumont, 2017), o paciente primeiro ativa a respiração ritmada e a postura do Self Compassivo e então escreve para sua parte em sofrimento com empatia, sabedoria sobre o cérebro complicado e coragem solidária — sem cair em cobrança disfarçada nem positividade tóxica."
    },
    {
      id: "tcc-teoria-cft-mct-e10",
      difficulty: "medio",
      question: "No modelo dos 'dois círculos da compaixão' de Paul Gilbert (2009, 2014), quais seis atributos compõem o primeiro círculo (Engajamento Compassivo)?",
      options: [
        "Atenção seletiva, alternância de foco, atenção dividida, adiamento, desapego e plano novo.",
        "Cuidado com o bem-estar, sensibilidade, simpatia, tolerância ao sofrimento, empatia e não-julgamento.",
        "Aceitação, desfusão cognitiva, momento presente, self como contexto, valores e ação comprometida.",
        "Observar, descrever, participar, sem julgar, uma coisa de cada vez e agir com efetividade."
      ],
      correctIndex: 1,
      explanation: "Os 6 atributos do Engajamento Compassivo na CFT (Gilbert, 2009, 2014) são: motivação de cuidar do bem-estar, sensibilidade aos sinais de dor, simpatia (ser tocado afetivamente), tolerância ao mal-estar, empatia (compreensão) e não-julgamento. O círculo externo traz as 6 habilidades de transformação."
    },
    {
      id: "tcc-teoria-cft-mct-e11",
      difficulty: "medio",
      question: "No segundo círculo da compaixão de Paul Gilbert (Habilidades da Ação Compassiva — transformação do sofrimento), quais modalidades práticas são treinadas no CMT?",
      options: [
        "Apenas disputa lógica verbal e tarefas de ataque à vergonha em espaços públicos movimentados.",
        "Exclusivamente reescrita imaginativa de traumas infantis e confronto ao modo pai exigente.",
        "Atenção, raciocínio, comportamento, imaginação, sentimento e sensação corporal compassivos.",
        "Somente exposição interoceptiva, controle de estímulos do sono e prevenção de rituais compulsivos."
      ],
      correctIndex: 2,
      explanation: "Na CFT (Gilbert, 2009, 2014), transformar o sofrimento mobiliza seis habilidades integradas: atenção compassiva, raciocínio compassivo, imaginação compassiva, comportamento compassivo (muitas vezes corajoso!), sentimento compassivo e sensação sensorial/corporal (respiração, postura e tom de voz)."
    },
    {
      id: "tcc-teoria-cft-mct-e12",
      difficulty: "medio",
      question: "De acordo com a 'Teoria das Mentalidades Sociais' (Social Mentalities Theory) de Paul Gilbert, qual mentalidade social costuma hiperativar-se em quadros de vergonha crônica e depressão?",
      options: [
        "A mentalidade social de cuidado cooperativo, levando o sujeito a buscar ajuda facilmente em grupo.",
        "A mentalidade social de ludicidade exploratória, ampliando a abertura diante de críticas sociais.",
        "A mentalidade social de apego seguro estável, reduzindo a sensibilidade a sinais faciais alheios.",
        "A mentalidade social competitiva/de ranking social, focando superioridade, inferioridade e submissão."
      ],
      correctIndex: 3,
      explanation: "Gilbert (2005, 2014) propõe que organizamos relações por 'mentalidades sociais' (cuidado, busca de cuidado, cooperação, competição/ranking, sexualidade). Na vergonha crônica, a mentalidade de ranking social domina ('sou inferior/rejeitável'), ativando submissão ou ataque; a CFT migra para a mentalidade de cuidado/afiliação."
    },
    {
      id: "tcc-teoria-cft-mct-e13",
      difficulty: "medio",
      question: "Na CFT, Paul Gilbert estabelece uma distinção conceitual crucial entre 'segurança defensiva' (safety) e 'estar a salvo / segurança afiliativa' (safeness). Qual afirmação traduz corretamente essa diferença?",
      options: [
        "Safety vigia e evita perigos no sistema de ameaça; safeness é proteção social que permite descansar e explorar.",
        "Safety pertence exclusivamente ao sistema de acalmar; safeness pertence ao sistema de busca por conquistas.",
        "Safety e safeness são sinônimos perfeitos usados apenas para diferenciar ambientes internos e externos.",
        "Safeness exige eliminar todo risco objetivo do mundo antes de experimentar qualquer vínculo afetivo."
      ],
      correctIndex: 0,
      explanation: "Gilbert (2010, 2014) diferencia 'safety' (prevenir dano via vigilância, evitação ou controle — estado ainda governado pelo Sistema de Ameaça) de 'safeness' (sensação corporificada de estar protegido, apoiado e conectado no Sistema de Acalmar, que libera curiosidade, descanso e coragem)."
    },
    {
      id: "tcc-teoria-cft-mct-e14",
      difficulty: "medio",
      question: "Por que Paul Gilbert sublinha clinicamente que 'empatia' não equivale automaticamente a 'compaixão' na Terapia Focada na Compaixão?",
      options: [
        "Porque a empatia é sempre prejudicial à aliança terapêutica e deve ser evitada no CMT.",
        "Porque empatia é compreender o outro (podendo até servir à manipulação), enquanto compaixão visa aliviar a dor.",
        "Porque a empatia envolve ação prática corajosa, enquanto a compaixão limita-se à compreensão cognitiva fria.",
        "Porque apenas a empatia depende do sistema de apego mamífero, ao passo que a compaixão é puramente racional."
      ],
      correctIndex: 1,
      explanation: "Gilbert (2014) observa que a empatia (especialmente a empatia cognitiva) é uma competência que pode ser usada a serviço de qualquer motivação — inclusive tortura ou manipulação comercial. A compaixão acrescenta a *motivação* ética de cuidar do bem-estar e aliviar/prevenir o sofrimento."
    },
    {
      id: "tcc-teoria-cft-mct-e15",
      difficulty: "medio",
      question: "Na 'Formulação Longitudinal da CFT' (Gilbert, 2010), como são compreendidas clinicamente as 'estratégias de segurança' (como submissão excessiva, isolamento ou autocrítica vigilante)?",
      options: [
        "Como defeitos morais voluntários que o paciente mantém por falta de compromisso com o tratamento.",
        "Como provas de que o sistema de busca dopaminérgico tornou-se permanentemente hiperativo na vida adulta.",
        "Como adaptações protetoras compreensíveis frente a ameaças históricas, mas com custos indesejados hoje.",
        "Como sintomas puramente biológicos desconectados das experiências precoces de apego ou vergonha."
      ],
      correctIndex: 2,
      explanation: "A formulação em 4 blocos da CFT (Gilbert, 2010) conecta história de vida/apego -> ameaças nucleares (externas e internas) -> estratégias de segurança -> consequências não intencionais. Enquadrar defesas como tentativas desajeitadas de proteção desvergonha o paciente ('não é sua culpa') e abre espaço para novas escolhas."
    },
    {
      id: "tcc-teoria-cft-mct-e16",
      difficulty: "medio",
      question: "Quais quatro componentes estruturam o diagrama clássico de 'Formulação Clínica Centrada na Ameaça' proposto por Paul Gilbert (2010) na CFT?",
      options: [
        "Gatilho situacional -> Pensamento automático -> Distorção cognitiva -> Reavaliação equilibrada.",
        "Evento ativador -> Crença irracional -> Consequência emocional -> Disputa lógica e filosófica.",
        "Vulnerabilidade biológica -> Gatilho -> Elos comportamentais -> Consequências e reparação.",
        "Influências históricas -> Ameaças nucleares -> Estratégias de segurança -> Consequências não intencionais."
      ],
      correctIndex: 3,
      explanation: "A formulação da CFT (Gilbert, 2010; Kolts, 2016) mapeia: (1) antecedentes históricos e memórias emocionais, (2) medos/ameaças nucleares (externos — como ser rejeitado — e internos — como perder o controle), (3) estratégias de segurança e (4) consequências não intencionais (como autocrítica, solidão e mais ameaça)."
    },
    {
      id: "tcc-teoria-cft-mct-e17",
      difficulty: "medio",
      question: "No cultivo do Self Compassivo na CFT, Paul Gilbert e Russell Kolts empregam o 'método da atuação' (acting method). Como essa técnica usa o corpo para ativar a mente compassiva?",
      options: [
        "Adotando postura aberta, ritmo respiratório calmo, expressão suave e voz calorosa como pista neurofisiológica.",
        "Encenando papéis teatrais agressivos para liberar raiva reprimida antes de iniciar práticas de calma.",
        "Imitando mecanicamente frases otimistas diante do espelho sem envolver respiração nem intenção afetiva.",
        "Mantendo imobilidade facial absoluta para impedir que expressões corporais interfiram no raciocínio."
      ],
      correctIndex: 0,
      explanation: "Inspirado no método de atuação de Stanislavski, Gilbert (2010) e Kolts (2016) mostram que, assim como atores encarnam um personagem mudando postura, voz e expressão, incorporar fisicamente o Self Compassivo (ombros abertos, face gentil, voz firme e acolhedora) recruta vias sensório-motoras ligadas à segurança."
    },
    {
      id: "tcc-teoria-cft-mct-e18",
      difficulty: "medio",
      question: "Integrando evidências da neurociência afetiva (Singer & Klimecki; Gilbert, 2014), por que a CFT distingue 'fadiga empática' (angústia empática) de 'compaixão genuína' em profissionais de saúde?",
      options: [
        "Porque a compaixão reduz o cuidado com o paciente, evitando qualquer envolvimento emocional no trabalho.",
        "Porque ressoar na dor sem compaixão ativa redes de ameaça e exaustão; compaixão ativa afiliação e resiliência.",
        "Porque a fadiga empática ativa o sistema de acalmar em excesso, gerando sonolência e desatenção clínica.",
        "Porque apenas a empatia exige coragem prática, enquanto a compaixão se limita a afastar-se do sofrimento."
      ],
      correctIndex: 1,
      explanation: "Estudos neurofuncionais integrados por Gilbert (2014) demonstram que a chamada 'fadiga por compaixão' é na verdade *angústia empática* (sofrer junto no sistema de ameaça sem regulação), enquanto treinar compaixão ativa circuitos afiliativos e motivacionais associados a calor, energia e menor burnout."
    },
    {
      id: "tcc-teoria-cft-mct-e19",
      difficulty: "dificil",
      question: "Na psicopatologia evolucionista da CFT, como Paul Gilbert (2014) explica os 'loops entre cérebro antigo e cérebro novo' (Old Brain–New Brain Loops) na manutenção crônica da ansiedade e da depressão?",
      options: [
        "O cérebro novo desativa completamente o cérebro antigo na vida adulta, deixando apenas erros de lógica.",
        "O cérebro antigo cria sozinho preocupações abstratas sobre futuro e status sem participação cortical.",
        "Imaginação e ruminação do cérebro novo reativam ameaça no cérebro antigo, que alimenta mais ruminação.",
        "Apenas estímulos ambientais ameaçadores reais conseguem disparar cortisol no cérebro antigo humano."
      ],
      correctIndex: 2,
      explanation: "Diferente de uma zebra que relaxa assim que foge do leão, humanos possuem um 'cérebro novo' capaz de imaginar, ruminar, comparar status e autoatacar-se: essas simulações mentais disparam continuamente o 'cérebro antigo' de ameaça, que por sua vez gera emoções intensas que retroalimentam a ruminação (Gilbert, 2014)."
    },
    {
      id: "tcc-teoria-cft-mct-e20",
      difficulty: "dificil",
      question: "Na CFT, como se explica pelo condicionamento clássico o fenômeno de pacientes com trauma de apego sentirem angústia intensa, medo ou nojo justamente quando alguém lhes oferece gentileza ou acolhimento?",
      options: [
        "Por déficit congênito irreversível dos receptores de dopamina que impede experiências prazerosas.",
        "Por mero apego intelectual a crenças irracionais estoicas que podem ser apagadas numa única disputa.",
        "Por estratégia manipuladora consciente destinada a testar a paciência do terapeuta nas primeiras sessões.",
        "Porque sinais de afeto foram pareados a abuso, traição ou abandono, disparando ameaça e luto condicionados."
      ],
      correctIndex: 3,
      explanation: "Gilbert (2010, 2014) demonstra que, se na história precoce proximidade e vulnerabilidade foram seguidas por violência, invasão, humilhação ou abandono, o sistema de apego/acalmar fica classicamente condicionado à ameaça — e abrir-se à bondade também desperta o luto profundo pelo cuidado que faltou."
    },
    {
      id: "tcc-teoria-cft-mct-e21",
      difficulty: "dificil",
      question: "Ao trabalhar 'Medos, Bloqueios e Resistências à Compaixão' (FBRs; Gilbert & Mascaro, 2017), qual distinção operacional orienta o manejo clínico refinado na CFT?",
      options: [
        "Medos temem consequências ruins; bloqueios refletem falta de acesso/treino; resistências rejeitam o valor.",
        "Medos, bloqueios e resistências exigem forçar exercícios mais longos de calor até o desconforto ceder.",
        "Medos indicam contraindicação absoluta da CFT; bloqueios e resistências pertencem apenas à psicose.",
        "FBRs ocorrem somente no fluxo voltado aos outros, jamais nos fluxos de receber ou autocompaixão."
      ],
      correctIndex: 0,
      explanation: "Na CFT contemporânea (Gilbert & Mascaro, 2017; Gilbert & Simos, 2022), distinguir *medos* (ex.: 'se eu baixar a guarda, serei ferido'), *bloqueios* (ex.: querer ser compassivo, mas travar por falta de memória afetiva ou exaustão) e *resistências* (ex.: 'compaixão é fraqueza inútil') permite intervenções respeitosas e graduais."
    },
    {
      id: "tcc-teoria-cft-mct-e22",
      difficulty: "dificil",
      question: "Um paciente perfeccionista resiste à CFT dizendo: 'Se eu parar de me chicotear, vou ficar acomodado e perder minha carreira!'. Qual contra-argumento experiencial caracteriza a resposta clínica da CFT?",
      options: [
        "Concordar que a autocrítica severa é o melhor motor de excelência e manter sua intensidade intacta.",
        "Comparar um treinador hostil com um mentor sábio e firme, mostrando que apoio sustenta coragem sem medo.",
        "Propor que o paciente abandone todas as metas profissionais para viver exclusivamente no sistema de acalmar.",
        "Debater logicamente que o sucesso profissional não tem importância alguma na filosofia da CFT."
      ],
      correctIndex: 1,
      explanation: "Um dos FBRs mais comuns na CFT (Gilbert, 2010; Irons & Beaumont, 2017) é confundir compaixão com indulgência frouxa. A analogia do treinador punitivo vs. mentor encorajador (ou dois professores diante de uma criança que erra) mostra que a motivação compassiva promove aprendizado, responsabilidade e resiliência superiores ao medo."
    },
    {
      id: "tcc-teoria-cft-mct-e23",
      difficulty: "dificil",
      question: "Na 'Análise Funcional da Autocrítica' conduzida em cadeiras na CFT (Gilbert & Irons; Kolts, 2016), qual pergunta-chave costuma revelar o núcleo protetor oculto por trás do Eu Crítico?",
      options: [
        "'Quais evidências estatísticas provam que essa crítica verbal é objetivamente falsa hoje?'",
        "'Por que você insiste racionalmente em manter uma exigência absolutista sem fundamento lógico?'",
        "'Qual é o seu maior medo — o que aconteceria de terrível se você parasse de se criticar agora?'",
        "'Em que exata idade escolar surgiu pela primeira vez o Modo Pai Exigente na sua família?'"
      ],
      correctIndex: 2,
      explanation: "Na análise funcional da CFT (Gilbert, 2010; Kolts, 2016), investigar o medo subjacente ao Eu Crítico ('qual seria seu maior temor se o crítico tirasse férias?') frequentemente revela dor, solidão e pavor de rejeição ou fracasso — transformando a guerra interna em compreensão compassiva."
    },
    {
      id: "tcc-teoria-cft-mct-e24",
      difficulty: "dificil",
      question: "Na adaptação da CFT para pacientes com psicose e vozes hostis/persecutórias (Heriot-Maitland, Charles & Gilbert), qual mecanismo explica a eficácia da abordagem?",
      options: [
        "Confrontar diretamente o conteúdo delirante das vozes até o paciente admitir que elas não existem.",
        "Ensinar supressão voluntária imediata das vozes combinada a isolamento social preventivo.",
        "Treinar exposição prolongada obedecendo às ordens das vozes para induzir habituação autonômica.",
        "Ler vozes hostis como ativação do sistema de ameaça e responder a elas com segurança e coragem do Self Compassivo."
      ],
      correctIndex: 3,
      explanation: "Na CFT para Psicose (Heriot-Maitland et al., 2019; Gilbert & Simos, 2022), em vez de guerrear com o conteúdo das vozes (o que amplifica o Sistema de Ameaça), o paciente fortalece o Sistema de Acalmar e o Self Compassivo para compreender a função protetora distorcida das vozes e estabelecer limites com segurança."
    },
    {
      id: "tcc-teoria-cft-mct-e25",
      difficulty: "dificil",
      question: "Na fundamentação neurobiológica da CFT (Gilbert, 2014; Petrocchi & Cheli), qual biomarcador autonômico está estreitamente ligado à flexibilidade do sistema de acalmar e à resposta ao CMT?",
      options: [
        "Variabilidade da Frequência Cardíaca (VFC/HRV) em repouso, índice do tônus vagal parassimpático.",
        "Elevação crônica de cortisol basal matinal, indicador de proteção eficiente contra a vergonha.",
        "Redução permanente da variabilidade cardíaca, demonstrando controle rígido das emoções negativas.",
        "Descarga adrenérgica contínua durante a respiração rápida, sinal de ativação plena do sistema de busca."
      ],
      correctIndex: 0,
      explanation: "Integrando a Teoria Polivagal (Porges) e o Modelo de Integração Neurovisceral (Thayer), a CFT destaca a Variabilidade da Frequência Cardíaca (HRV) como marcador de regulação vagal parassimpática: práticas como respiração ritmada calmante elevam o tônus vagal, apoiando abertura social e regulação da ameaça."
    },
    {
      id: "tcc-teoria-cft-mct-e26",
      difficulty: "dificil",
      question: "Ao diferenciar academicamente o construto de 'Autocompaixão' de Kristin Neff da 'Terapia Focada na Compaixão (CFT)' de Paul Gilbert, qual síntese apresenta maior precisão?",
      options: [
        "Neff foca psicoterapia evolucionista de três sistemas e FBRs; Gilbert limita-se à escala de três componentes.",
        "Neff modela três componentes de autocompaixão; Gilbert é psicoterapia evolucionista de 3 sistemas, fluxos e FBRs.",
        "Ambos rejeitam práticas de atenção plena e baseiam-se unicamente em disputa cognitiva racional de Beck.",
        "Gilbert restringe a compaixão ao cuidado consigo mesmo, excluindo receber compaixão e cuidar dos outros."
      ],
      correctIndex: 1,
      explanation: "Embora convergentes e complementares, Kristin Neff (2003; MSC com Germer) sistematizou a autocompaixão em três eixos (bondade consigo, humanidade compartilhada e mindfulness), enquanto Paul Gilbert criou a CFT como psicoterapia clínica evolucionista completa baseada nos 3 sistemas afetivos, mentalidades sociais, apego, 3 fluxos e FBRs."
    }
  ]);

  // =========================================================================
  // 7. MCT — TERAPIA METACOGNITIVA — ADRIAN WELLS (32 questões: 11F, 11M, 10D)
  // =========================================================================
  add("tcc-teoria-mct", [
    {
      id: "tcc-teoria-mct-e01",
      difficulty: "facil",
      question: "Na fundamentação teórica de Adrian Wells (2009), qual definição expressa com precisão o conceito de 'metacognição' na Terapia Metacognitiva (MCT)?",
      options: [
        "Cognição aplicada à própria cognição: crenças, experiências e estratégias que regulam o pensar.",
        "Pensamento automático situacional que avalia eventos externos como ameaçadores ou injustos.",
        "Capacidade de suprimir completamente pensamentos intrusivos por meio de disciplina respiratória.",
        "Esquema emocional precoce formado na infância pela frustração de necessidades básicas de apego."
      ],
      correctIndex: 0,
      explanation: "Na MCT (Wells, 2009), metacognição abrange qualquer conhecimento ou processo cognitivo envolvido na avaliação, monitoramento ou controle da própria cognição — distinguindo o *conteúdo* do pensamento ('e se eu errar?') dos *fatores metacognitivos* que decidem se vamos ruminar ou soltá-lo."
    },
    {
      id: "tcc-teoria-mct-e02",
      difficulty: "facil",
      question: "Para apresentar experiencialmente a Atenção Plena Desapegada (Detached Mindfulness), Adrian Wells (2009) utiliza a célebre 'Tarefa do Tigre'. Qual instrução define esse exercício?",
      options: [
        "Visualizar um tigre feroz e usar argumentos racionais até convencê-lo a sair da imaginação.",
        "Imaginar um tigre e apenas observá-lo sem interferir, tentando não controlar seus movimentos.",
        "Trocar imediatamente a imagem do tigre por um lugar seguro relaxante até a ansiedade zerar.",
        "Repetir a palavra 'tigre' em voz alta trinta vezes até esvaziar completamente seu significado."
      ],
      correctIndex: 1,
      explanation: "Na Tarefa do Tigre (Wells, 2009), o paciente visualiza um tigre e pratica pura observação passiva sem dirigi-lo, fazê-lo sumir ou agir sobre ele — percebendo que eventos mentais mudam e se movem sozinhos sem necessidade de controle ativo, modelo direto da Atenção Plena Desapegada."
    },
    {
      id: "tcc-teoria-mct-e03",
      difficulty: "facil",
      question: "Na fase de socialização da MCT, qual fenômeno Adrian Wells ilustra por meio do 'experimento da supressão' (como tentar não pensar em um coelho azul durante um minuto)?",
      options: [
        "Que o treinamento diário de bloqueio mental extingue pensamentos intrusivos em poucas sessões.",
        "Que pensamentos suprimidos se transformam em memórias infantis reprimidas no inconsciente.",
        "Que tentar suprimir um pensamento produz efeito rebote e mantém o monitoramento da CAS ativo.",
        "Que apenas pessoas com transtornos de ansiedade graves falham ao tentar esvaziar a mente."
      ],
      correctIndex: 2,
      explanation: "Apoiado nos estudos clássicos de supressão de Wegner, Wells (2009) usa o 'experimento do coelho azul' na sessão inicial para mostrar experiencialmente que tentar forçar um pensamento para fora da mente exige monitorá-lo continuamente, ampliando sua frequência e reforçando a CAS."
    },
    {
      id: "tcc-teoria-mct-e04",
      difficulty: "facil",
      question: "O Treinamento Atencional (ATT — Attention Training Technique), criado por Adrian Wells (1990/2009), estrutura-se em um exercício auditivo de cerca de 12 minutos composto por quais três etapas sequenciais?",
      options: [
        "Relaxamento muscular progressivo, respiração diafragmática lenta e visualização guiada calma.",
        "Escaneamento corporal ascendente, foco na respiração nasal e abertura às sensações viscerais.",
        "Identificação de pensamentos quentes, coleta de evidências contrárias e resposta alternativa.",
        "Atenção seletiva sustentada, alternância rápida de foco e atenção dividida entre múltiplos sons."
      ],
      correctIndex: 3,
      explanation: "O ATT (Wells, 2009) usa múltiplos sons concorrentes no ambiente ou áudio em três blocos: cerca de 5 min de atenção seletiva (um som por vez), 5 min de alternância rápida entre sons e 2 min de atenção dividida (todos simultaneamente), restaurando flexibilidade executiva fora do autofoco da CAS."
    },
    {
      id: "tcc-teoria-mct-e05",
      difficulty: "facil",
      question: "Na MCT, qual é o propósito da técnica denominada 'Refocalização Situacional da Atenção' (SAR — Situational Attentional Refocusing)?",
      options: [
        "Redirecionar o foco do monitoramento interno de ameaças para pistas externas reais no contexto.",
        "Retornar a atenção repetidamente para os batimentos cardíacos visando checar sinais de segurança.",
        "Desviar a atenção para memórias prazerosas da infância sempre que surgir desconforto social.",
        "Evitar ambientes públicos estressantes até que a ansiedade basal diminua completamente."
      ],
      correctIndex: 0,
      explanation: "A SAR (Wells, 2009) é um procedimento planejado para contextos reais específicos (como fobia social ou pânico): em vez de monitorar sinais internos de ameaça (rubor, tremor, pensamentos), o paciente direciona deliberadamente a atenção para estímulos externos desconfirmadores no ambiente."
    },
    {
      id: "tcc-teoria-mct-e06",
      difficulty: "facil",
      question: "Na prática da MCT, como é conduzida a 'Tarefa de Associação Livre' (Free Association Task) utilizada por Adrian Wells para treinar Atenção Plena Desapegada?",
      options: [
        "O paciente associa livremente por cinquenta minutos buscando revelar conflitos edípicos infantis.",
        "O terapeuta lê palavras neutras e o paciente observa passivamente o fluxo de ideias sem controlá-lo.",
        "O paciente escreve rapidamente todas as catástrofes temidas e debate sua probabilidade estatística.",
        "O terapeuta pronuncia palavras autocríticas repetidamente até que percam seu impacto semântico."
      ],
      correctIndex: 1,
      explanation: "Na Tarefa de Associação Livre da MCT (Wells, 2009), o clínico lê uma série de palavras neutras ('maçã', 'férias', 'verão') com pausas enquanto o paciente apenas observa memórias e imagens surgirem e passarem sem dirigi-las — treinando o modo metacognitivo antes de aplicá-lo a gatilhos angustiantes."
    },
    {
      id: "tcc-teoria-mct-e07",
      difficulty: "facil",
      question: "Ao ensinar Atenção Plena Desapegada na MCT, Adrian Wells recorre a metáforas como 'o trem que passa pela estação' ou 'o telefone tocando'. Qual atitude diante de um pensamento gatilho elas ilustram?",
      options: [
        "Embarcar rapidamente no trem para analisar cada vagão e resolver todos os problemas antes da chegada.",
        "Tentar derrubar o trem dos trilhos à força para impedir que pensamentos negativos voltem a circular.",
        "Notar o trem passando ou o telefone tocando sem precisar embarcar nem atender à chamada mental.",
        "Desligar permanentemente a linha telefônica garantindo que nenhum pensamento negativo surja mais."
      ],
      correctIndex: 2,
      explanation: "As metáforas da MCT (Wells, 2009) evidenciam a diferença entre a ocorrência automática de um pensamento gatilho (o telefone tocar / o trem passar) e o engajamento da CAS (atender e ficar horas conversando / embarcar no trem da ruminação). Não interferir permite que o evento mental cesse naturalmente."
    },
    {
      id: "tcc-teoria-mct-e08",
      difficulty: "facil",
      question: "Entre os componentes da Síndrome Cognitivo-Atencional (CAS), por que o 'monitoramento de ameaças' (threat monitoring) mantém vivo o estado de ansiedade ou tristeza?",
      options: [
        "Porque reduz drasticamente a atenção seletiva, impedindo o indivíduo de perceber perigos concretos.",
        "Porque produz relaxamento fisiológico excessivo que desacelera a resolução prática de problemas.",
        "Porque elimina crenças metacognitivas positivas, deixando o paciente sem estratégias de planejamento.",
        "Porque fixa a atenção em sinais de perigo ou humor baixo, amplificando a sensação constante de risco."
      ],
      correctIndex: 3,
      explanation: "No modelo S-REF (Wells, 2009), manter o radar atencional permanentemente travado em sintomas corporais, olhares críticos ou oscilações de humor (monitoramento de ameaças) gera falsos alarmes constantes, impede dados corretivos e alimenta a percepção contínua de perigo iminente."
    },
    {
      id: "tcc-teoria-mct-e09",
      difficulty: "facil",
      question: "Na fase de consolidação e prevenção de recaída da Terapia Metacognitiva (Wells, 2009), qual ferramenta sintetiza por escrito a mudança alcançada ao longo do tratamento?",
      options: [
        "O resumo 'Plano Antigo vs. Plano Novo', contrastando estratégias da CAS com respostas metacognitivas.",
        "O Diagrama de Esquemas e Modos contrastando a Criança Vulnerável com o Modo Pai Exigente.",
        "O Cartão Diário de crises listando pontuações diárias de impulsos suicidas e uso do TIPP.",
        "O Registro de Pensamentos Disfuncionais de sete colunas com evidências contra crenças centrais."
      ],
      correctIndex: 0,
      explanation: "Ao término da MCT (Wells, 2009), paciente e terapeuta constroem o 'Plano Antigo vs. Plano Novo' (Old Plan / New Plan): mapeiam os antigos gatilhos e reações da CAS (ruminar, vigiar, suprimir) lado a lado com o novo plano metacognitivo (DM, adiamento, foco externo e ausência de rituais), consolidando a prevenção de recaída."
    },
    {
      id: "tcc-teoria-mct-e10",
      difficulty: "facil",
      question: "Qual instrumento psicométrico desenvolvido por Adrian Wells e Samantha Cartwright-Hatton (2004) é referência para mensurar crenças metacognitivas na prática clínica e em pesquisa na MCT?",
      options: [
        "YSQ-S3 (Questionário de Esquemas de Young — forma reduzida de 90 itens).",
        "MCQ-30 (Questionário de Metacognições de 30 itens, cobrindo cinco fatores metacognitivos).",
        "AAQ-II (Questionário de Aceitação e Ação voltado à inflexibilidade psicológica).",
        "DERS (Escala de Dificuldades na Regulação Emocional voltada à teoria biossocial)."
      ],
      correctIndex: 1,
      explanation: "O MCQ-30 (Wells & Cartwright-Hatton, 2004) avalia cinco dimensões metacognitivas-chave: (1) crenças positivas sobre preocupação, (2) crenças negativas de incontrolabilidade e perigo, (3) baixa confiança cognitiva, (4) necessidade de controlar pensamentos e (5) autoconsciência cognitiva."
    },
    {
      id: "tcc-teoria-mct-e11",
      difficulty: "facil",
      question: "No protocolo de MCT para Depressão Maior (Wells, 2009), qual intervenção análoga ao adiamento da preocupação no TAG ajuda a refutar a crença de que a ruminação é incontrolável?",
      options: [
        "Escrever cartas compassivas diárias para o eu deprimido sempre que surgir um pensamento triste.",
        "Programar quatro horas diárias de análise profunda para descobrir o motivo exato da depressão.",
        "Adiamento da ruminação, aplicando DM ao pensamento gatilho e postergando a análise a breve janela.",
        "Aplicar disputa filosófica rigorosa contra exigências absolutistas sobre justiça e felicidade."
      ],
      correctIndex: 2,
      explanation: "Na MCT para Depressão (Wells, 2009), o paciente identifica o pensamento gatilho ('por que estou sem energia?') e pratica Atenção Plena Desapegada seguida de adiamento da ruminação para uma janela curta (10–15 min) no fim do dia — provando na prática que ruminar é um processo regulável, não um destino automático."
    },
    {
      id: "tcc-teoria-mct-e12",
      difficulty: "medio",
      question: "No modelo metacognitivo do Transtorno Obsessivo-Compulsivo (TOC) formulado por Adrian Wells (2009), quais são as três classes de crenças metacognitivas de fusão que atribuem poder excessivo aos pensamentos intrusivos?",
      options: [
        "Fusão afetiva, fusão somática e fusão interpessoal voltadas a memórias traumáticas de apego.",
        "Fusão com o self conceitual, fusão com o passado e fusão com valores rígidos de aquiescência.",
        "Fusão de desamparo, fusão de desamor e fusão de desvalor herdadas de crenças nucleares.",
        "Fusão Pensamento-Evento (TEF), Fusão Pensamento-Ação (TAF) e Fusão Pensamento-Objeto (TOF)."
      ],
      correctIndex: 3,
      explanation: "Wells (2009) especifica três domínios de fusão metacognitiva no TOC: TEF ('pensar num acidente faz acontecer ou indica que já ocorreu'), TAF ('ter um pensamento agressivo vai me fazer agir contra minha vontade') e TOF ('pensamentos ou sensações podem ser transferidos para objetos físicos')."
    },
    {
      id: "tcc-teoria-mct-e13",
      difficulty: "medio",
      question: "Um paciente com TOC evita usar uma camisa recém-comprada porque, no momento em que a vestiu, teve um pensamento intrusivo sobre uma doença grave, sentindo que a peça ficou 'impregnada de má sorte'. Na MCT, essa crença exemplifica:",
      options: [
        "Fusão Pensamento-Objeto (TOF), crendo que pensamentos ou estados mentais contaminam objetos.",
        "Fusão Pensamento-Ação moral (TAF), crendo que pensar num ato equivale eticamente a cometê-lo.",
        "Preocupação Tipo 2 (metapreocupação), temendo enlouquecer por não conseguir parar de preocupar-se.",
        "Baixa confiança cognitiva, duvidando se realmente trancou ou não a porta antes de sair de casa."
      ],
      correctIndex: 0,
      explanation: "Na Fusão Pensamento-Objeto (TOF — Thought-Object Fusion; Wells, 2009), o indivíduo trata pensamentos, lembranças ou sensações como substâncias contagiosas capazes de se transferir a roupas, móveis ou objetos — mantendo rituais de limpeza ou evitação que a MCT desafia por experimentos metacognitivos."
    },
    {
      id: "tcc-teoria-mct-e14",
      difficulty: "medio",
      question: "Além das crenças de fusão, quais outros dois fatores metacognitivos mantêm os rituais compulsivos no modelo de Adrian Wells (2009) para o TOC?",
      options: [
        "Crenças centrais de desamor infantil e estratégias compensatórias de perfeccionismo social.",
        "Crenças sobre a necessidade de rituais e 'sinais de parada' internos subjetivos (como certeza total).",
        "Esquemas iniciais de abandono precoce e ativação abrupta do Modo Criança Impulsiva.",
        "Falta de exposição a figuras parentais punitivas e baixa variabilidade da frequência cardíaca."
      ],
      correctIndex: 1,
      explanation: "No modelo metacognitivo do TOC (Wells, 2009), a compulsão é mantida por crenças sobre rituais ('se eu não neutralizar, não terei paz nem segurança') e por 'sinais de parada' (stop signals) internos irrealistas ('só posso parar quando tiver memória fotográfica perfeita ou sensação exata de alívio'), que prolongam a dúvida."
    },
    {
      id: "tcc-teoria-mct-e15",
      difficulty: "medio",
      question: "Como a Exposição com Prevenção de Resposta (EPR) é reformulada dentro da Terapia Metacognitiva para o TOC (Wells, 2009)?",
      options: [
        "É totalmente proibida na MCT, sendo substituída apenas por discussões teóricas sobre o MCQ-30.",
        "Exige sessões prolongadas de duas horas focadas unicamente na habituação fisiológica da ansiedade.",
        "Usa exposições breves combinadas a DM e comissão de respostas para testar crenças de fusão e rituais.",
        "Incorpora rituais neutros de segurança temporários para garantir conforto absoluto durante a prática."
      ],
      correctIndex: 2,
      explanation: "Na MCT para TOC (Wells, 2009; Fisher & Wells, 2008), a exposição não visa habituação passiva prolongada, mas funciona como *experimento metacognitivo* (ex.: EPR com Atenção Plena Desapegada e 'exposição com comissão de resposta') para testar diretamente crenças de fusão (TEF/TAF/TOF) e de necessidade de rituais."
    },
    {
      id: "tcc-teoria-mct-e16",
      difficulty: "medio",
      question: "No modelo metacognitivo do Transtorno de Estresse Pós-Traumático (Wells & Sembi, 2004; Wells, 2009), por que o protocolo de MCT NÃO exige exposição imagética repetida e detalhada ao relato do trauma?",
      options: [
        "Porque a MCT considera que memórias traumáticas nunca influenciam emoções após seis meses do evento.",
        "Porque pacientes com TEPT são incapazes de compreender o conceito de Atenção Plena Desapegada.",
        "Porque a MCT substitui a psicoterapia por prescrição exclusiva de técnicas de respiração calmante.",
        "Porque foca desmontar a CAS (ruminação, monitoramento de ameaças e preenchimento de lacunas) que bloqueia a cura natural."
      ],
      correctIndex: 3,
      explanation: "Para Wells e Sembi (2004) e Wells (2009), sintomas intrusivos iniciais pós-trauma são parte da adaptação normal; o TEPT cronifica-se quando a CAS (ruminar 'e se eu tivesse agido diferente?', tentar preencher lacunas de memória, vigiar perigos e evitar pensamentos) impede o processamento emocional espontâneo."
    },
    {
      id: "tcc-teoria-mct-e17",
      difficulty: "medio",
      question: "No protocolo de MCT para TAG, após desafiar metacrenças negativas, o clínico propõe o 'Experimento de Modulação da Preocupação' (preocupar-se mais num dia e adiar/reduzir no outro). Qual alvo esse experimento testa?",
      options: [
        "Crenças metacognitivas positivas ('preocupar-me melhora meu desempenho e evita que coisas ruins ocorram').",
        "Crenças centrais de desvalor pessoal ('sou uma pessoa defeituosa e indigna de cuidado afetivo').",
        "Fusão Pensamento-Objeto ('pensar no prazo contamina fisicamente os documentos do escritório').",
        "Exigências absolutistas sobre terceiros ('as pessoas deveriam sempre cumprir prazos sem atraso')."
      ],
      correctIndex: 0,
      explanation: "Na segunda etapa do tratamento do TAG (Wells, 2009), experimentos de modulação (ex.: aumentar a preocupação na terça e aplicar DM/adiamento na quarta) geram evidência direta contra metacrenças positivas, mostrando que preocupar-se mais não gera melhores resultados nem impede imprevistos — apenas piora o humor e o foco."
    },
    {
      id: "tcc-teoria-mct-e18",
      difficulty: "medio",
      question: "Qual pergunta clínica abaixo exemplifica rigorosamente o 'questionamento socrático metacognitivo' de Adrian Wells em oposição ao questionamento cognitivo de conteúdo?",
      options: [
        "'Qual é a probabilidade real de você ser demitido esta semana considerando sua última avaliação?'",
        "'Passar duas horas se preocupando com a reunião ajuda a prepará-lo melhor ou apenas esgota sua mente?'",
        "'Que provas objetivas existem de que seus colegas realmente consideram suas ideias fracas?'",
        "'Qual pensamento alternativo mais otimista e realista você poderia escrever na sétima coluna do RPD?'"
      ],
      correctIndex: 1,
      explanation: "O diálogo socrático na MCT (Wells, 2009) nunca discute se o evento temido acontecerá nem busca um 'pensamento positivo substituto': suas perguntas miram as crenças sobre o processo ('qual a utilidade de ruminar?', 'como você sabe que não consegue parar?', 'o que aconteceria se não monitorasse?')."
    },
    {
      id: "tcc-teoria-mct-e19",
      difficulty: "medio",
      question: "Na arquitetura cognitiva da MCT (Wells, 2009), qual diferença separa o 'conhecimento metacognitivo declarativo (explícito)' do 'conhecimento metacognitivo procedural (implícito)'?",
      options: [
        "Declarativo é sempre racional e verdadeiro; procedural é sempre irracional e patológico.",
        "Declarativo ocorre apenas durante o sono; procedural ocorre somente em testes neuropsicológicos.",
        "Declarativo são crenças verbalizáveis ('preocupar protege'); procedural são planos automáticos que comandam a CAS.",
        "Declarativo pertence ao sistema de ameaça da CFT; procedural pertence ao sistema de busca dopaminérgica."
      ],
      correctIndex: 2,
      explanation: "Wells (2009) distingue proposições verbalizáveis (conhecimento declarativo: 'ruminar me ajuda a achar respostas') de planos/rotinas executivas armazenadas na memória (conhecimento procedural: o programa interno que aciona automaticamente autofoco e análise). Por isso a MCT combina debate verbal com treino experiencial (ATT/DM/SAR)."
    },
    {
      id: "tcc-teoria-mct-e20",
      difficulty: "medio",
      question: "Dentro dos três componentes da metacognição descritos por Adrian Wells (conhecimento, experiências e estratégias), o que ilustra especificamente uma 'experiência metacognitiva'?",
      options: [
        "A regra verbal explícita 'se eu me preocupar bastante, estarei sempre pronto para qualquer crise'.",
        "O ato deliberado de realizar o Treinamento Atencional auditivo durante doze minutos pela manhã.",
        "O evento externo concreto de receber uma mensagem inesperada de cobrança profissional.",
        "A sensação subjetiva imediata de 'não ter certeza suficiente' ou de 'minha mente estar fora de controle'."
      ],
      correctIndex: 3,
      explanation: "Em Wells (2009), 'experiências metacognitivas' são avaliações e sensações momentâneas sobre o próprio estado cognitivo (como a sensação de saber/não saber, a impressão de incompletude no TOC ou o medo imediato diante de um pensamento intrusivo), que servem de gatilho ou sinal de parada para a CAS."
    },
    {
      id: "tcc-teoria-mct-e21",
      difficulty: "medio",
      question: "Qual é a finalidade clínica da entrevista estruturada chamada 'Perfilamento Metacognitivo' (Metacognitive Profiling; Wells & Matthews, 1994; Wells, 2009) durante a avaliação de caso?",
      options: [
        "Mapear, num episódio recente, as estratégias da CAS, o foco atencional, as metacrenças e sinais de parada.",
        "Diagnosticar transtornos de personalidade investigando dezoito esquemas precoces da infância.",
        "Construir uma hierarquia de exposição de 0 a 100 baseada exclusivamente em sintomas físicos de pânico.",
        "Levantar a árvore genealógica de três gerações para identificar lealdades e cortes familiares."
      ],
      correctIndex: 0,
      explanation: "O Perfilamento Metacognitivo (Wells, 2009) investiga um episódio emocional concreto recente perguntando sobre objetivos mentais, estratégias de controle usadas, direção da atenção, metacrenças ativadas e critérios de parada ('como você saberia que já pensou o suficiente?'), alimentando a formulação A-M-C."
    },
    {
      id: "tcc-teoria-mct-e22",
      difficulty: "medio",
      question: "Por que a etapa de 'socialização' ao modelo A-M-C na MCT combina explicação breve com experimentos imediatos em sessão (como supressão de pensamento ou exercício de atenção)?",
      options: [
        "Porque a MCT dispensa completamente a formulação individualizada e usa o mesmo roteiro fixo para todos.",
        "Para que o paciente vivencie na prática como estratégias da CAS ampliam o problema e que o foco é controlável.",
        "Para induzir alto grau de ansiedade logo no primeiro encontro buscando habituação rápida na sala.",
        "Para verificar se o paciente possui vocabulário acadêmico suficiente para acompanhar a teoria S-REF."
      ],
      correctIndex: 1,
      explanation: "Na MCT (Wells, 2009), socializar o paciente ao modelo metacognitivo exige deslocá-lo da crença habitual de que 'o problema é o conteúdo do pensamento' para a compreensão vivencial de que o problema é a resposta perseverativa (CAS) — o que ocorre com muito mais força por meio de microexperimentos ao vivo."
    },
    {
      id: "tcc-teoria-mct-e23",
      difficulty: "dificil",
      question: "Na MCT para TAG e depressão, em qual momento técnico Adrian Wells recomenda aplicar a 'Análise de Vantagens e Desvantagens' da preocupação ou da ruminação?",
      options: [
        "Logo nos primeiros dez minutos da sessão 1, antes mesmo de mapear o modelo A-M-C individual.",
        "Somente após a alta clínica, como tarefa opcional de prevenção de recaída sem revisão terapêutica.",
        "Depois de refutar metacrenças negativas de incontrolabilidade, visando desafiar as metacrenças positivas.",
        "Nunca, pois a MCT rejeita qualquer uso de tabelas comparativas de custos e benefícios em sessão."
      ],
      correctIndex: 2,
      explanation: "Wells (2009) destaca a sequência estratégica: só depois de derrubar a crença de incontrolabilidade (dando ao paciente a experiência de que *pode* parar/adiar) é que a Análise de Vantagens e Desvantagens atua com precisão sobre as metacrenças positivas ('ruminar me ajuda a achar soluções?'), expondo que os custos superam largamente os supostos ganhos."
    },
    {
      id: "tcc-teoria-mct-e24",
      difficulty: "dificil",
      question: "Em pacientes com TOC que checam repetidamente fogões e trancas, qual paradoxo metacognitivo envolve a dimensão 'Baixa Confiança Cognitiva' (MCQ-30) descrita na MCT e corroborada por estudos experimentais (van den Hout & Kindt)?",
      options: [
        "Checar repetidamente fortalece de maneira progressiva a nitidez e a confiança na memória episódica.",
        "A baixa confiança cognitiva decorre sempre de lesão orgânica do hipocampo detectável em neuroimagem.",
        "A checagem repetida elimina automaticamente crenças de fusão pensamento-ação na mesma sessão.",
        "Quanto mais o sujeito checa para obter certeza, mais a memória perde vividez e a desconfiança aumenta."
      ],
      correctIndex: 3,
      explanation: "Achados experimentais integrados por Wells (2009) demonstram que a checagem perseverativa reduz paradoxalmente a vividez, o detalhe e a confiança na memória ('eu realmente tranquei agora ou estou lembrando de ontem?'), retroalimentando a baixa confiança cognitiva e perpetuando o ciclo da CAS no TOC."
    },
    {
      id: "tcc-teoria-mct-e25",
      difficulty: "dificil",
      question: "Qual conjunto de critérios diferencia rigorosamente a 'Atenção Plena Desapegada (DM)' da MCT (Adrian Wells) das práticas tradicionais de mindfulness na MBCT (Segal, Williams & Teasdale)?",
      options: [
        "DM dispensa meditação formal longa e âncora respiratória, focando pensamentos e meta-consciência livre da CAS.",
        "DM exige 45 minutos diários de escaneamento corporal silencioso; MBCT utiliza apenas treinos auditivos breves.",
        "DM busca relaxamento parassimpático profundo no corpo; MBCT evita qualquer observação de sensações físicas.",
        "DM visa disputar a falsidade lógica de cada pensamento; MBCT concentra-se em suprimir memórias intrusivas."
      ],
      correctIndex: 0,
      explanation: "Wells (2005, 2009) explicitou diferenças precisas: enquanto a MBCT deriva da meditação contemplativa (âncora na respiração, escaneamento corporal, práticas de 30–45 min), a DM da MCT foca especificamente eventos cognitivos internos sem âncora corporal (para evitar virar coping) e desenvolve desengajamento executivo rápido."
    },
    {
      id: "tcc-teoria-mct-e26",
      difficulty: "dificil",
      question: "No protocolo de MCT para TAG (Wells, 2009), qual diferença estratégica distingue o 'experimento de adiamento da preocupação' do experimento de 'tentar preocupar-se ao máximo / perder o controle'?",
      options: [
        "O primeiro desafia metacrenças positivas de utilidade; o segundo desafia crenças centrais de desamor.",
        "O primeiro refuta a incontrolabilidade; o segundo testa crenças de perigo (enlouquecer ou colapso).",
        "O primeiro serve apenas para TOC; o segundo aplica-se exclusivamente a quadros de depressão grave.",
        "Ambos visam comprovar que a preocupação diminui quando o paciente realiza respiração diafragmática."
      ],
      correctIndex: 1,
      explanation: "Wells (2009) calibra experimentos distintos para cada subtipo de metacrença negativa no TAG: o adiamento da preocupação desmente a *incontrolabilidade* ('não consigo parar'), enquanto experimentos de empurrar a preocupação ao máximo em sessão desmentem metacrenças de *perigo* ('se eu me preocupar forte, vou enlouquecer ou infartar')."
    },
    {
      id: "tcc-teoria-mct-e27",
      difficulty: "dificil",
      question: "No modelo metacognitivo do TEPT (Wells & Sembi, 2004), qual metáfora biológica Adrian Wells utiliza para ilustrar o conceito de 'processamento emocional espontâneo' bloqueado pela CAS?",
      options: [
        "A metáfora do músculo atrofiado que só recupera força após reviver diariamente o acidente original.",
        "A metáfora da caixa-preta fechada que permanece intacta até ser interpretada simbolicamente no divã.",
        "A metáfora de uma ferida na pele que cicatriza naturalmente se a pessoa parar de cutucá-la com a CAS.",
        "A metáfora da bateria descarregada que precisa ser recarregada pelo sistema de busca dopaminérgico."
      ],
      correctIndex: 2,
      explanation: "Wells e Sembi (2004) explicam ao paciente com TEPT que a mente possui um processo autorregulatório natural de recuperação ('cicatrização'), mas ruminar sobre o ocorrido, vigiar perigos e tentar forçar lembranças ou suprimi-las equivale a cutucar a ferida continuamente, mantendo o estresse pós-traumático aberto."
    },
    {
      id: "tcc-teoria-mct-e28",
      difficulty: "dificil",
      question: "Na aplicação da MCT ao Transtorno de Ansiedade Social (Wells, 2009; Nordahl & Wells), quais processos específicos configuram a CAS antes, durante e após uma interação social?",
      options: [
        "Esquemas de emaranhamento infantil, modo capitulador complacente e falta de habilidades assertivas básicas.",
        "Preocupação antecipatória, monitoramento interno autofocado na situação e ruminação pós-evento (autópsia).",
        "Apenas fusão pensamento-objeto sobre roupas sociais combinada a rituais compulsivos de limpeza.",
        "Exclusivamente baixa tolerância à frustração diante de críticas combinada a raiva hostil aberta."
      ],
      correctIndex: 1,
      explanation: "Na formulação metacognitiva da Ansiedade Social (Wells, 2009; Nordahl & Wells), a CAS opera nos três tempos: preocupação antecipatória antes do evento, monitoramento autofocado interno durante o encontro (que impede captar dados reais — alvo da SAR) e processamento ruminativo pós-evento ('autópsia social') depois."
    },
    {
      id: "tcc-teoria-mct-e29",
      difficulty: "dificil",
      question: "Nos estudos de Costas Papageorgiou e Adrian Wells (2003) sobre o modelo metacognitivo da depressão, as crenças metacognitivas negativas sobre a ruminação dividem-se em quais dois tipos principais?",
      options: [
        "Crenças sobre utilidade da tristeza e crenças sobre a importância de evitar atividades prazerosas.",
        "Crenças sobre fusão pensamento-ação moral e crenças sobre contaminação simbólica de objetos.",
        "Crenças sobre incontrolabilidade/dano da ruminação e crenças sobre consequências sociais/rejeição.",
        "Crenças sobre a necessidade de rituais de checagem e crenças sobre baixa confiança na memória."
      ],
      correctIndex: 2,
      explanation: "Papageorgiou e Wells (2003) identificaram duas classes de metacrenças negativas ligadas à gravidade depressiva: (1) incontrolabilidade e dano ('ruminar é incontrolável e significa que estou quebrado') e (2) consequências interpessoais/sociais ('se continuar pensando assim, as pessoas vão se afastar e me rejeitar'), ambas alimentando a depressão."
    },
    {
      id: "tcc-teoria-mct-e30",
      difficulty: "dificil",
      question: "Na reta final de uma MCT bem-sucedida, o paciente diz: 'Fico vigiando minha mente o dia todo para conferir se ainda tenho pensamentos negativos e checando se a CAS voltou'. Como o terapeuta MCT analisa esse comportamento?",
      options: [
        "Como sinal excelente de consolidação permanente do Plano Novo e prontidão imediata para alta.",
        "Como prova de que o paciente precisa reiniciar todas as sessões de debate lógico de conteúdo.",
        "Como reação normal e desejável de prevenção de recaída que deve ser incentivada diariamente.",
        "Como retorno sutil do monitoramento de ameaças da CAS sob disfarce de autocuidado terapêutico."
      ],
      correctIndex: 3,
      explanation: "Wells (2009) alerta para essa armadilha clássica: usar o próprio vocabulário da MCT para hipervigiar a mente ('será que estou 100% livre de pensamentos negativos?') reativa o monitoramento de ameaças da CAS e a metacrença de que pensamentos gatilho não podem existir. A meta é tolerar gatilhos com DM sem vigiar a mente."
    },
    {
      id: "tcc-teoria-mct-e31",
      difficulty: "dificil",
      question: "Qual distinção operacional na MCT fundamenta a recuperação do senso de agência executiva do paciente frente a obsessões, preocupações e ruminação?",
      options: [
        "Separar o 'pensamento gatilho' (automático e inevitável) da 'resposta perseverativa da CAS' (regulável).",
        "Separar emoções primárias adaptativas de emoções secundárias aprendidas em ambientes invalidantes.",
        "Separar crenças intermediárias condicionais de crenças centrais incondicionais de desamparo.",
        "Separar a Mente Racional analítica da Mente Emocional impulsiva por meio de habilidades TIPP."
      ],
      correctIndex: 0,
      explanation: "A espinha dorsal da agência na MCT (Wells, 2009) é distinguir o evento mental inicial (pensamento gatilho automático, que ninguém escolhe ter) do engajamento estendido da CAS (preocupar-se, ruminar, checar, suprimir), sobre o qual o paciente recupera escolha deliberada via DM, ATT e adiamento."
    },
    {
      id: "tcc-teoria-mct-e32",
      difficulty: "dificil",
      question: "O que indicam as metanálises clínicas (ex.: Normann & Morina, 2018) e grandes ensaios recentes como o programa PATHWAY (Wells et al., 2021) sobre a eficácia e o mecanismo de ação da MCT?",
      options: [
        "Que a MCT funciona apenas para TAG puro, mostrando resultados nulos em depressão ou saúde física.",
        "Forte eficácia transdiagnóstica em ansiedade e depressão, com melhora mediada pela queda de metacrenças.",
        "Que o ATT isolado elimina sintomas sem nenhuma mudança nas crenças metacognitivas de incontrolabilidade.",
        "Que a MCT exige no mínimo cinquenta sessões anuais para igualar protocolos breves de TCC clássica."
      ],
      correctIndex: 1,
      explanation: "Revisões sistemáticas e metanálises (Normann & Morina, 2018) e o grande ensaio PATHWAY em pacientes de reabilitação cardíaca (Wells et al., 2021) demonstram grandes tamanhos de efeito transdiagnósticos da MCT em protocolos breves (8–12 sessões), mediados especificamente pela modificação das crenças metacognitivas e da CAS."
    }
  ]);

  // =========================================================================
  // 8. DISTORÇÕES COGNITIVAS & MINDFULNESS / MBCT (20 questões: 7F, 7M, 6D)
  // =========================================================================
  add("tcc-teoria-distorcoes", [
    {
      id: "tcc-teoria-distorcoes-e01",
      difficulty: "facil",
      question: "Na lista de distorções cognitivas sistematizada por Judith Beck, o que caracteriza especificamente a 'visão em túnel' (tunnel vision)?",
      options: [
        "Enxergar exclusivamente os aspectos negativos de uma situação, estreitando o campo perceptivo.",
        "Atribuir a si mesmo culpa integral por eventos externos sobre os quais não se tem controle.",
        "Tratar uma emoção intensa de medo como prova objetiva de perigo físico iminente.",
        "Usar um adjetivo pejorativo definitivo sobre toda a identidade após um deslize isolado."
      ],
      correctIndex: 0,
      explanation: "Na visão em túnel (Judith Beck), o foco perceptivo estreita-se tanto sobre os aspectos negativos ou ameaçadores de uma cena (como uma reunião ou um dia inteiro) que o contexto equilibrado e os elementos positivos ou neutros ficam fora do campo de visão."
    },
    {
      id: "tcc-teoria-distorcoes-e02",
      difficulty: "facil",
      question: "Na taxonomia original das distorções cognitivas publicada por Aaron Beck (1963; 1979), qual definição corresponde à categoria ampla denominada 'inferência arbitrária'?",
      options: [
        "Exagerar o tamanho de um erro pontual enquanto se encolhe drasticamente a relevância dos acertos.",
        "Tirar uma conclusão negativa específica sem evidências suficientes ou contra evidências claras.",
        "Dividir experiências complexas em duas categorias polares extremas sem meios-termos possíveis.",
        "Exigir por meio de imperativos rígidos que a própria conduta e a alheia sejam sempre perfeitas."
      ],
      correctIndex: 1,
      explanation: "A inferência arbitrária (Beck et al., 1979) é o processo de saltar para uma conclusão na ausência de dados que a sustentem — ou mesmo quando os fatos a contradizem — englobando subtipos popularizados posteriormente por David Burns (1980), como leitura mental e adivinhação do futuro."
    },
    {
      id: "tcc-teoria-distorcoes-e03",
      difficulty: "facil",
      question: "Após ser reprovado em uma disciplina por não ter estudado o conteúdo, Marcos afirma: 'A culpa é 100% do professor que elaborou a prova para me prejudicar'. Na classificação de Burns e Leahy, essa distorção é:",
      options: [
        "Personalização, por assumir responsabilidade excessiva por um resultado negativo multifatorial.",
        "Desqualificação do positivo, por anular o mérito de uma conquista acadêmica obtida anteriormente.",
        "Culpabilização (blaming), por atribuir exclusivamente a terceiros a responsabilidade pela própria dor.",
        "Filtro mental, por lembrar apenas de uma questão difícil ignorando o restante da disciplina."
      ],
      correctIndex: 2,
      explanation: "Enquanto a personalização puxa toda a responsabilidade para si mesmo, a culpabilização (blaming; Burns, 1980; Leahy, 2017) faz o movimento inverso: deposita 100% da causalidade do próprio sofrimento ou revés sobre outra pessoa, alimentando ressentimento e impotência para mudar."
    },
    {
      id: "tcc-teoria-distorcoes-e04",
      difficulty: "facil",
      question: "Ao iniciar aulas de violão há dois meses, Tiago compara seu desempenho apenas com concertistas profissionais na internet e conclui que não tem futuro na música. Qual distorção (Leahy; Burns) está ilustrada?",
      options: [
        "Raciocínio emocional, por usar a frustração momentânea como prova de incapacidade auditiva.",
        "Catastrofização, por prever um desastre irreversível caso toque uma nota errada em público.",
        "Leitura mental, por pressupor que o professor de música considera seu ritmo decepcionante.",
        "Comparação injusta, por medir-se seletivamente contra padrões extremos de vantagem alheia."
      ],
      correctIndex: 3,
      explanation: "Na comparação injusta (Leahy, 2017), o indivíduo interpreta eventos sob uma régua enviesada, comparando-se unicamente com pessoas em estágio muito mais avançado ou em seus pontos mais fortes, ignorando contexto, tempo de prática e progresso pessoal."
    },
    {
      id: "tcc-teoria-distorcoes-e05",
      difficulty: "facil",
      question: "A Terapia Cognitiva Baseada em Mindfulness (MBCT), criada por Zindel Segal, Mark Williams e John Teasdale (2002), integra a ciência cognitiva da depressão com qual programa estruturado de atenção plena?",
      options: [
        "MBSR (Redução de Estresse Baseada em Mindfulness), desenvolvido por Jon Kabat-Zinn em 1979.",
        "CMT (Treinamento da Mente Compassiva), estruturado por Paul Gilbert para vergonha tóxica.",
        "ATT (Treinamento Atencional Auditivo), desenvolvido por Adrian Wells para flexibilidade executiva.",
        "DBT Skills Training (Treinamento de Habilidades), elaborado por Marsha Linehan para crises."
      ],
      correctIndex: 0,
      explanation: "Em 'Mindfulness-Based Cognitive Therapy for Depression' (Segal, Williams & Teasdale, 2002/2013), os autores uniram o formato experiencial de 8 semanas do MBSR (Jon Kabat-Zinn, Universidade de Massachusetts) a elementos da terapia cognitiva de Beck para interromper recaídas depressivas."
    },
    {
      id: "tcc-teoria-distorcoes-e06",
      difficulty: "facil",
      question: "Logo na primeira sessão do protocolo clássico de MBCT e MBSR, realiza-se o célebre 'Exercício da Uva-Passa'. Qual é o objetivo pedagógico e experiencial dessa prática inicial?",
      options: [
        "Promover reeducação nutricional restritiva voltada ao controle de compulsão alimentar noturna.",
        "Sair do piloto automático cotidiano, explorando sensações diretas com atenção deliberada e curiosa.",
        "Testar a velocidade de processamento cognitivo ao memorizar características visuais de alimentos.",
        "Induzir relaxamento muscular profundo para suprimir pensamentos tristes antes de dormir."
      ],
      correctIndex: 1,
      explanation: "No Exercício da Uva-Passa (Kabat-Zinn; Segal et al., 2002), explorar lentamente textura, cor, aroma e sabor de uma única uva-passa contrasta o 'piloto automático' distraído com a presença plena sensorial, demonstrando de modo imediato como a atenção transforma a experiência cotidiana."
    },
    {
      id: "tcc-teoria-distorcoes-e07",
      difficulty: "facil",
      question: "Na prática formal do 'Escaneamento Corporal' (Body Scan) ensinada nas primeiras semanas da MBCT, qual orientação é dada ao praticante quando a mente inevitavelmente divaga para preocupações?",
      options: [
        "Interromper imediatamente a prática, pois divagar indica que o exercício falhou por completo.",
        "Analisar detalhadamente o conteúdo da preocupação para solucioná-la antes de voltar ao corpo.",
        "Notar gentilmente para onde a mente foi, sem autocrítica, e reconduzir a atenção às sensações corporais.",
        "Forçar a mente a ficar vazia tensionando os músculos da região observada para bloquear ideias."
      ],
      correctIndex: 2,
      explanation: "Na MBCT (Segal, Williams & Teasdale, 2002/2013), o momento em que a pessoa percebe que a mente divagou não é um erro — é justamente o coração do treino de atenção plena: notar o desvio sem julgamento autocrítico e escolher voltar gentilmente à âncora corporal presente."
    },
    {
      id: "tcc-teoria-distorcoes-e08",
      difficulty: "medio",
      question: "Toda vez que o terapeuta apresenta uma evidência tranquilizadora, o paciente responde: 'Tudo bem, mas e se amanhã acontecer um imprevisto diferente? E se o exame tiver falhado?'. Na taxonomia de Robert Leahy, essa distorção denomina-se:",
      options: [
        "Rotulação global, por reduzir o médico a um adjetivo definitivo de incompetência técnica.",
        "Personalização, por atribuir a si mesmo responsabilidade por resultados laboratoriais alheios.",
        "Pensamento dicotômico, por dividir todos os exames médicos em totalmente úteis ou inúteis.",
        "Orientação do 'E se...?' (e incapacidade de desconfirmar), gerando dúvidas infinitas imunes a dados."
      ],
      correctIndex: 3,
      explanation: "Leahy (2017) descreve as distorções 'E se...?' (What if?) e 'Incapacidade de desconfirmar' (Inability to disconfirm): o indivíduo dispara perguntas hipotéticas intermináveis e descarta qualquer contraevidência ('sim, mas...'), tornando impossível satisfazer sua busca por certeza absoluta."
    },
    {
      id: "tcc-teoria-distorcoes-e09",
      difficulty: "medio",
      question: "Uma funcionária acumula ressentimento crônico repetindo: 'Eu sempre me dedico mais que todos; o mundo não deveria permitir que outro fosse promovido antes de mim — isso fere a lei da justiça!'. Qual distorção (McKay; Burns; Leahy) predomina?",
      options: [
        "Falácia da justiça, exigindo que a realidade e as relações sigam um código pessoal de equidade.",
        "Leitura mental, inferindo sem evidências que o colega sabotou deliberadamente sua promoção.",
        "Adivinhação do futuro, prevendo com certeza absoluta que jamais receberá aumento na carreira.",
        "Raciocínio emocional, concluindo que trabalhou mal apenas por sentir raiva diante da notícia."
      ],
      correctIndex: 0,
      explanation: "A falácia da justiça (Fallacy of Fairness; McKay et al.; Leahy) transforma preferências legítimas de equidade em uma expectativa rígida de que a vida deve ser invariavelmente justa segundo o critério pessoal, alimentando amargura, vitimização e frustração crônica diante das assimetrias reais."
    },
    {
      id: "tcc-teoria-distorcoes-e10",
      difficulty: "medio",
      question: "O 'Espaço de Respiração de Três Minutos' (Three-Minute Breathing Space) é a microprática central da MBCT para o cotidiano. Qual sequência de três passos — em formato de ampulheta — estrutura essa prática?",
      options: [
        "1) Contar até dez; 2) Debater evidências do pensamento; 3) Redigir um plano de tarefas semanais.",
        "1) Consciência ampla do agora; 2) Reunir atenção na respiração; 3) Expandir a atenção ao corpo todo.",
        "1) Hiperventilar por um minuto; 2) Segurar o ar; 3) Relaxar todos os grupos musculares em ordem.",
        "1) Escolher uma lembrança alegre; 2) Bloquear pensamentos tristes; 3) Repetir afirmações positivas."
      ],
      correctIndex: 1,
      explanation: "Na MBCT (Segal, Williams & Teasdale, 2002/2013), o Espaço de Respiração de 3 Minutos segue o formato de ampulheta: (1) Consciência aberta de pensamentos, emoções e corpo no momento; (2) Foco estreito nas sensações da respiração no abdômen; (3) Expansão da consciência para todo o corpo e postura, facilitando a passagem do modo fazer ao modo ser."
    },
    {
      id: "tcc-teoria-distorcoes-e11",
      difficulty: "medio",
      question: "Na Terapia Cognitiva Baseada em Mindfulness (Segal, Williams & Teasdale, 2002), qual construto descreve a capacidade de vivenciar pensamentos e sentimentos como eventos mentais passageiros, em vez de fatos literais ou definições do eu?",
      options: [
        "Reatividade cognitiva, expressa pela ativação automática de redes depressivas sob humor triste.",
        "Memória autobiográfica supergeneralizada, expressa por resumos vagos de fracassos passados.",
        "Descentramento (decentering), concretizado no tema central da Sessão 6: 'pensamentos não são fatos'.",
        "Supressão experiencial, voltada a interromper o aparecimento de cognições negativas recorrentes."
      ],
      correctIndex: 2,
      explanation: "O descentramento (Teasdale et al., 2002; Segal et al., 2013) é o mecanismo mediador central da MBCT: ao deslocar a perspectiva de *dentro* do pensamento ('sou um fracasso') para *observador* do evento mental ('há um pensamento de fracasso na mente agora'), dissolve-se o combustível da recaída depressiva."
    },
    {
      id: "tcc-teoria-distorcoes-e12",
      difficulty: "medio",
      question: "Qual fenômeno empírico — denominado 'reatividade cognitiva' (Teasdale, 1988; Segal et al., 2002) — explica a alta vulnerabilidade à recaída em pessoas com histórico de múltiplos episódios depressivos?",
      options: [
        "A incapacidade definitiva de experimentar alegria mesmo após remissão clínica completa.",
        "A eliminação das distorções cognitivas clássicas, substituídas apenas por ansiedade somática.",
        "A necessidade exclusiva de eventos traumáticos catastróficos para disparar novos episódios.",
        "A rápida reativação de amplas redes de pensamentos depressivos diante de quedas leves de humor."
      ],
      correctIndex: 3,
      explanation: "A hipótese da ativação diferencial e da reatividade cognitiva (Teasdale, 1988; Segal et al., 2002) mostra que, após episódios prévios, o cérebro associa fortemente tristeza leve a padrões globais de derrota e autocrítica: um simples dia desanimado religa rapidamente o circuito depressivo se o sujeito cair na ruminação do modo fazer."
    },
    {
      id: "tcc-teoria-distorcoes-e13",
      difficulty: "medio",
      question: "Na Sessão 5 do protocolo da MBCT ('Permitir / Deixar Ser' — Explorando a Dificuldade), qual movimento interno o participante pratica quando surge uma sensação física tensa ou tristeza durante a meditação?",
      options: [
        "Voltar-se com curiosidade gentil ao local da sensação no corpo, respirando com ela sem fugir nem lutar.",
        "Mudar imediatamente de posição física e interromper o exercício até a sensação negativa desaparecer.",
        "Ruminar analiticamente sobre qual evento da semana provocou aquela tensão para resolvê-lo sentado.",
        "Usar afirmações otimistas repetitivas para converter instantaneamente a tristeza em bem-estar."
      ],
      correctIndex: 0,
      explanation: "Na Sessão 5 da MBCT (Segal, Williams & Teasdale, 2013), o praticante aprende a inverter o reflexo automático de aversão/evitação: em vez de rejeitar o desconforto ou entrar em ruminação para 'consertá-lo', aproxima-se da sensação física com abertura ('está tudo bem sentir isso agora; já está aqui'), reduzindo a amplificação emocional."
    },
    {
      id: "tcc-teoria-distorcoes-e14",
      difficulty: "medio",
      question: "Por que o programa de MBCT dedica toda a primeira sessão à exploração do 'Piloto Automático' antes mesmo de abordar pensamentos depressivos ou planos de prevenção de recaída?",
      options: [
        "Porque o piloto automático impede o paciente de compreender conceitos básicos de anatomia cerebral.",
        "Porque agir no piloto automático deixa quedas sutis de humor e ruminação instalarem-se sem aviso.",
        "Porque o protocolo da MBCT proíbe mencionar tristeza ou depressão nas quatro primeiras semanas.",
        "Porque sair do piloto automático elimina definitivamente a ocorrência de qualquer pensamento negativo."
      ],
      correctIndex: 1,
      explanation: "Segal, Williams e Teasdale (2002/2013) mostram que, quando vivemos no piloto automático, pequenos sinais precoces de recaída (cansaço, irritação, autocrítica sutil) passam despercebidos enquanto o 'modo fazer' já engata a ruminação. Despertar consciência cotidiana é o primeiro passo para criar escolha antes da espiral depressiva."
    },
    {
      id: "tcc-teoria-distorcoes-e15",
      difficulty: "dificil",
      question: "A MBCT apoia-se na 'Teoria dos Subsistemas Cognitivos Interativos' (ICS — Teasdale & Barnard, 1993). Qual distinção central da ICS fundamenta o uso de práticas corporais e sensoriais na MBCT?",
      options: [
        "A diferença entre memória de curto prazo verbal e memória procedural motora de habilidades esportivas.",
        "A diferença entre condicionamento clássico pavloviano e condicionamento operante por reforço intermitente.",
        "A diferença entre significado proposicional (lógico verbal) e implicacional (holístico, afetivo e corporal).",
        "A diferença entre sistema de ameaça defensivo e sistema de busca dopaminérgica na evolução mamífera."
      ],
      correctIndex: 2,
      explanation: "Na ICS (Teasdale & Barnard, 1993), o nível *proposicional* processa ideias verbais específicas ('eu falhei'), enquanto o nível *implicacional* integra significados holísticos ligados diretamente a emoções e sinais corporais ('senso sentido de derrota'). Por isso, mudar só proposições verbais pode não bastar; a MBCT atua no corpo e no modo de processamento implicacional."
    },
    {
      id: "tcc-teoria-distorcoes-e16",
      difficulty: "dificil",
      question: "Na análise cognitiva da MBCT (Segal, Williams & Teasdale, 2013), qual mecanismo interno do 'Modo Fazer' mantém a ruminação depressiva ativa quando o indivíduo tenta 'resolver' a tristeza como um problema lógico?",
      options: [
        "A extinção rápida da memória de trabalho que impede recordar experiências negativas recentes.",
        "O reflexo parassimpático de mergulho que reduz subitamente a frequência cardíaca diante da tristeza.",
        "O descentramento espontâneo que afasta o eu observador das avaliações autocríticas repetitivas.",
        "O 'monitor de discrepância', que compara o humor atual ao estado ideal e gera frustração contínua."
      ],
      correctIndex: 3,
      explanation: "No 'Modo Fazer' orientado por metas (Segal et al., 2013), o *monitor de discrepância* mede continuamente a distância entre 'onde estou' (triste) e 'onde deveria estar' (feliz). Excelente para tarefas externas práticas, quando aplicado a estados afetivos ele mantém em foco a própria lacuna dolorosa, alimentando ruminação e agravando o humor."
    },
    {
      id: "tcc-teoria-distorcoes-e17",
      difficulty: "dificil",
      question: "O que demonstraram os ensaios clínicos randomizados clássicos e metanálises sobre a eficácia preventiva da MBCT (Teasdale et al., 2000; Ma & Teasdale, 2004; Kuyken et al., 2016)?",
      options: [
        "Redução robusta do risco de recaída sobretudo em pessoas com 3+ episódios prévios (ou risco residual alto).",
        "Eficácia exclusiva em pessoas que nunca tiveram episódios depressivos anteriores na biografia.",
        "Superioridade absoluta em pacientes com depressão psicótica aguda sem qualquer uso de medicação.",
        "Ausência de benefícios preventivos após o término das oito semanas de práticas em grupo."
      ],
      correctIndex: 0,
      explanation: "Os estudos seminais de Teasdale et al. (2000) e Ma & Teasdale (2004) mostraram que a MBCT cortou quase pela metade as recaídas em pacientes com 3 ou mais episódios prévios (nos quais a reatividade cognitiva autônoma domina), e a metanálise de dados individuais de Kuyken et al. (2016, JAMA Psychiatry) confirmou eficácia robusta, comparável à manutenção antidepressiva."
    },
    {
      id: "tcc-teoria-distorcoes-e18",
      difficulty: "dificil",
      question: "Ao contrastar o manejo de pensamentos distorcidos na TCC Clássica (Aaron Beck / David Burns) e na MBCT (Segal, Williams & Teasdale), qual formulação descreve com maior rigor a diferença técnica entre ambas?",
      options: [
        "Beck ignora o papel das emoções no processamento; a MBCT disputa logicamente cada distorção no RPD.",
        "Beck examina a validade do conteúdo buscando alternativa realista; MBCT muda a relação via descentramento.",
        "Beck aplica meditação formal diária para prevenir recaídas; a MBCT utiliza somente a lista de dez distorções.",
        "Ambas exigem provar estatisticamente que todo pensamento negativo é falso antes de mudar a atenção."
      ],
      correctIndex: 1,
      explanation: "Enquanto a TCC clássica (Beck; Burns) identifica distorções cognitivas para testar evidências e construir interpretações alternativas mais acuradas, a MBCT (Segal et al., 2013) privilegia alterar a *relação* com os pensamentos ('pensamentos são apenas eventos mentais, não fatos'), desarmando a ruminação sem precisar debater cada pensamento."
    },
    {
      id: "tcc-teoria-distorcoes-e19",
      difficulty: "dificil",
      question: "Na reestruturação de distorções cognitivas como personalização ou pensamento dicotômico (Beck; Burns), por que substituir uma distorção negativa extrema pelo extremo positivo oposto ('nunca tenho culpa de nada; sou sempre brilhante') é tecnicamente incorreto?",
      options: [
        "Porque a TCC exige que o paciente mantenha uma visão pessimista moderada para evitar euforia.",
        "Porque afirmações positivas violam exclusivamente o princípio da Atenção Plena Desapegada.",
        "Porque preserva a rigidez dicotômica e falha diante de falhas reais, minando credibilidade e adaptação.",
        "Porque impede o acesso às memórias infantis necessárias na prática de escaneamento corporal."
      ],
      correctIndex: 2,
      explanation: "Tanto Aaron Beck quanto David Burns e Judith Beck sublinham que a reestruturação cognitiva não é 'pensamento positivo' nem negação de limites: inverter um polo extremo em outro mantém o mesmo viés dicotômico ('tudo ou nada') e desaba no primeiro revés concreto. O alvo clínico é precisão realista, proporcionalidade e flexibilidade."
    },
    {
      id: "tcc-teoria-distorcoes-e20",
      difficulty: "dificil",
      question: "Segundo as diretrizes clínicas e éticas de Zindel Segal, Mark Williams e John Teasdale (2013), em qual situação o formato padrão de grupo de 8 semanas da MBCT é contraindicado ou exige estabilização prévia?",
      options: [
        "Em pacientes em remissão após três episódios depressivos prévios com risco residual de ruminação.",
        "Em adultos que relatam tendência moderada ao piloto automático e autocrítica diante do estresse.",
        "Em pessoas com histórico de ansiedade leve interessadas em aprender o espaço de respiração.",
        "Em episódio depressivo grave agudo com ideação suicida ativa, psicose aguda ou abuso ativo grave."
      ],
      correctIndex: 3,
      explanation: "Segal, Williams e Teasdale (2013) recomendam triagem cuidadosa: a MBCT foi desenhada para remissão ou sintomas residuais leves a moderados. Em depressão grave aguda com alta lentificação/risco suicida, psicose descompensada ou trauma agudo não estabilizado, práticas contemplativas longas em grupo podem sobrecarregar a atenção e agravar a angústia, exigindo tratamento individual estabilizador primeiro."
    }
  ]);
})();
