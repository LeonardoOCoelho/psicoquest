(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. TERAPIA BREVE FOCADA NA SOLUÇÃO — TBFS (32 perguntas: 11F / 11M / 10D)
  // =========================================================================
  add("sis-teoria-solucoes", [
    {
      id: "sis-teoria-solucoes-e01",
      difficulty: "facil",
      question: "Na Terapia Breve Focada na Solução (TBFS), desenvolvida por Steve de Shazer e Insoo Kim Berg, como o terapeuta compreende a relação entre a descrição do problema e a construção da solução?",
      options: [
        "A solução não precisa manter ligação estrutural com o problema, podendo emergir diretamente de recursos e metas futuras.",
        "A solução só pode ser formulada após mapear exaustivamente a origem infantil e a estrutura psicopatológica da queixa.",
        "A solução deve espelhar exatamente o ciclo de soluções tentadas para prescrever uma inversão paradoxal do sintoma.",
        "A solução depende prioritariamente da reestruturação hierárquica de todos os subsistemas familiares antes da meta."
      ],
      correctIndex: 0,
      explanation: "Steve de Shazer (1985, 1988) demonstrou que conhecer detalhadamente a causa do problema não é pré-requisito para construir soluções. Na TBFS, a 'conversa sobre soluções' foca metas concretas, exceções e competências atuais, distinguindo-se do mapeamento de soluções tentadas do MRI e da reestruturação de Minuchin."
    },
    {
      id: "sis-teoria-solucoes-e02",
      difficulty: "facil",
      question: "Durante a aplicação da Pergunta do Milagre de Insoo Kim Berg, qual elemento é essencial para que a resposta ganhe utilidade clínica imediata?",
      options: [
        "Interpretar simbolicamente as fantasias mágicas do cliente para revelar desejos inconscientes reprimidos.",
        "Transformar o cenário imaginado em pequenos sinais comportamentais visíveis logo ao acordar e nas interações do dia.",
        "Garantir que o cliente descreva uma transformação completa e instantânea da personalidade de seus familiares.",
        "Registrar o relato como linha de base diagnóstica para compará-lo a escores normativos de transtornos do humor."
      ],
      correctIndex: 1,
      explanation: "Segundo de Shazer e Berg (2007) e De Jong e Berg (2013), o valor clínico da Pergunta do Milagre está no desdobramento cotidiano e observável ('qual seria o primeiro pequeno sinal ao abrir os olhos?'). Isso converte desejos abstratos em ações práticas sob agência do cliente."
    },
    {
      id: "sis-teoria-solucoes-e03",
      difficulty: "facil",
      question: "Na prática da TBFS, como se denomina o momento em que o cliente relata uma ocasião recente na qual o problema poderia ter ocorrido, mas não aconteceu ou foi menos intenso?",
      options: [
        "Uma resistência defensiva ao enquadre, que minimiza a gravidade real do sofrimento apresentado na queixa.",
        "Uma solução tentada ineficaz, que precisa ser bloqueada por meio de uma prescrição de 'ir devagar'.",
        "Uma exceção ao problema, que serve como evidência concreta de competências e estratégias já presentes.",
        "Um corte emocional adaptativo, que reduz temporariamente a ansiedade crônica do sistema familiar nuclear."
      ],
      correctIndex: 2,
      explanation: "Para Steve de Shazer (1988) e Insoo Kim Berg, nenhum problema opera com intensidade idêntica o tempo todo. Identificar exceções demonstra que partes da solução já existem na vida do cliente e podem ser deliberadamente ampliadas."
    },
    {
      id: "sis-teoria-solucoes-e04",
      difficulty: "facil",
      question: "Em uma sessão de TBFS, a terapeuta pergunta: 'Em uma escala de 0 a 10, em que 10 é o dia seguinte ao milagre e 0 é o pior momento que você viveu, onde você está hoje?'. O que essa técnica permite?",
      options: [
        "Classificar formalmente o grau de comprometimento nosológico do cliente segundo critérios psiquiátricos.",
        "Substituir a escuta clínica das prioridades do cliente por uma medição objetiva padronizada de sintomas.",
        "Comparar o desempenho emocional do cliente com a média esperada para pacientes na mesma faixa etária.",
        "Criar uma referência subjetiva clara para reconhecer avanços existentes e projetar um próximo passo viável."
      ],
      correctIndex: 3,
      explanation: "As perguntas de escala (de Shazer et al., 2007; De Jong & Berg, 2013) funcionam como ferramenta colaborativa de autorreferência, não como teste psicométrico. Elas tornam visível o que sustenta a nota atual e concretizam o que significaria subir apenas um ponto."
    },
    {
      id: "sis-teoria-solucoes-e05",
      difficulty: "facil",
      question: "Na tipologia relacional proposta por Steve de Shazer (1988) e Insoo Kim Berg, qual característica define a relação de 'visitante' no início do atendimento?",
      options: [
        "A pessoa comparece por pressão de terceiros (escola, cônjuge ou justiça) e não identifica um problema próprio para mudar.",
        "A pessoa reconhece claramente o problema e está pronta para executar ações concretas sob sua própria responsabilidade.",
        "A pessoa percebe um sofrimento real, mas acredita que a mudança depende exclusivamente de outro familiar mudar primeiro.",
        "A pessoa já atingiu sua meta principal e retorna ao consultório apenas para sessões espaçadas de manutenção."
      ],
      correctIndex: 0,
      explanation: "De Shazer (1988) e De Jong e Berg (2013) descreveram visitante, queixoso/reclamante e comprador como posições relacionais situacionais. O visitante não construiu ainda uma demanda pessoal de mudança, exigindo acolhimento respeitoso e elogios sem imposição de tarefas."
    },
    {
      id: "sis-teoria-solucoes-e06",
      difficulty: "facil",
      question: "Na TBFS, qual posição relacional descreve o cliente que relata sofrimento genuíno e detalha bem o problema, mas deposita a expectativa de solução na mudança exclusiva do cônjuge ou do filho?",
      options: [
        "Posição de visitante, pois recusa qualquer conversa sobre desconfortos presentes na vida familiar.",
        "Posição de reclamante (queixoso), exigindo validação empática e tarefas de observação antes de ações diretas.",
        "Posição de comprador, indicando prontidão imediata para tarefas comportamentais intensivas sobre si mesmo.",
        "Posição de paciente identificado, revelando uma coalizão transgeracional oculta na família nuclear."
      ],
      correctIndex: 1,
      explanation: "Na classificação dinâmica de de Shazer e Berg (De Jong & Berg, 2013), o reclamante (complainant) reconhece o problema e deseja melhora, mas ainda vê a mudança fora de si. Tarefas de observação de exceções ajudam a deslocá-lo gradualmente à posição de comprador."
    },
    {
      id: "sis-teoria-solucoes-e07",
      difficulty: "facil",
      question: "Qual critério caracteriza uma 'meta bem formulada' (well-formed goal) na Terapia Breve Focada na Solução segundo Insoo Kim Berg e Peter De Jong?",
      options: [
        "Ser ampla, abstrata e formulada como eliminação total de emoções desconfortáveis como tristeza ou ansiedade.",
        "Ser definida prioritariamente pelos critérios diagnósticos do terapeuta para garantir rigor científico ao plano.",
        "Ser relevante para o cliente, pequena, concreta, descrita pela presença de ações desejadas e contextualizada.",
        "Concentrar-se na resolução de conflitos da família de origem antes de abordar mudanças no cotidiano atual."
      ],
      correctIndex: 2,
      explanation: "De Jong e Berg (2013) definem metas bem formuladas como importantes para o cliente, pequenas, concretas/comportamentais, enunciadas pela presença de algo novo (em vez da ausência de um sintoma), realistas e situadas na rede relacional."
    },
    {
      id: "sis-teoria-solucoes-e08",
      difficulty: "facil",
      question: "Como costuma abrir uma sessão subsequente (de seguimento) na Terapia Breve Focada na Solução segundo Steve de Shazer e Insoo Kim Berg?",
      options: [
        "Retomando ponto a ponto todos os episódios de fracasso da semana para localizar falhas de adesão à tarefa.",
        "Aplicando uma entrevista estruturada de sintomas para verificar se os critérios diagnósticos iniciais persistem.",
        "Mantendo silêncio inicial prolongado para observar qual tema inconsciente emerge espontaneamente na transferência.",
        "Perguntando diretamente 'O que está melhor, mesmo que um pouquinho, desde a última vez que nos vimos?'."
      ],
      correctIndex: 3,
      explanation: "A pergunta de abertura 'O que está melhor?' (What's better?; de Shazer et al., 2007; De Jong & Berg, 2013) pressupõe possibilidade de mudança e direciona o diálogo para avanços e recursos desde o primeiro minuto da sessão de seguimento."
    },
    {
      id: "sis-teoria-solucoes-e09",
      difficulty: "facil",
      question: "Na estrutura típica das sessões de TBFS em Milwaukee, qual função cumpre a breve pausa reflexiva realizada pelo terapeuta antes do encerramento?",
      options: [
        "Organizar elogios ancorados nas falas do cliente, construir uma ponte lógica e formular uma sugestão coerente.",
        "Consultar um supervisor para elaborar uma prescrição paradoxal secreta que neutralize a homeostase familiar.",
        "Preencher inventários padronizados de risco e redigir um parecer diagnóstico fechado para entregar ao cliente.",
        "Induzir suspense terapêutico para fortalecer a autoridade hierárquica do clínico diante dos membros resistentes."
      ],
      correctIndex: 0,
      explanation: "Na estrutura de Milwaukee (de Shazer, 1985; De Jong & Berg, 2013), o intervalo breve permite ao clínico revisar cuidadosamente as palavras do cliente para devolver elogios genuínos baseados em evidências, uma ponte explicativa e, quando pertinente, uma tarefa calibrada."
    },
    {
      id: "sis-teoria-solucoes-e10",
      difficulty: "facil",
      question: "Quando um cliente relata uma semana devastadora e afirma não encontrar nenhuma exceção positiva, qual pergunta típica da TBFS mantém o foco em recursos sem invalidar o sofrimento?",
      options: [
        "Uma pergunta linear investigando qual trauma infantil explica a incapacidade atual de reagir às crises.",
        "Uma pergunta de enfrentamento ('Diante de tudo o que enfrentou, como conseguiu atravessar a semana sem desistir?').",
        "Uma instrução direta exigindo que o cliente liste cinco motivos de gratidão para corrigir seu viés negativo.",
        "Uma interpretação relacional apontando que o pessimismo serve para manter o ganho secundário do sintoma."
      ],
      correctIndex: 1,
      explanation: "As perguntas de enfrentamento (coping questions; De Jong & Berg, 2013; Berg & Dolan, 2001) acolhem a gravidade real da dor e evidenciam a resiliência silenciosa que impediu o colapso total, evitando o risco de positividade forçada."
    },
    {
      id: "sis-teoria-solucoes-e11",
      difficulty: "facil",
      question: "Na visão de Steve de Shazer e Insoo Kim Berg sobre a natureza da mudança humana na TBFS, qual premissa fundamenta a valorização de microavanços no cotidiano?",
      options: [
        "Mudanças duradouras só ocorrem após longos processos de reorganização global da personalidade do cliente.",
        "Pequenas melhorias cotidianas são meras adaptações superficiais que costumam gerar substituição de sintomas.",
        "A mudança é contínua e inevitável, e pequenas mudanças iniciais tendem a desencadear efeitos maiores no sistema.",
        "O progresso clínico depende de o cliente atingir primeiro o nível 10 na escala antes de encerrar o tratamento."
      ],
      correctIndex: 2,
      explanation: "Baseada na tradição sistêmica e em de Shazer (1985, 1988), a TBFS sustenta que a mudança está sempre em curso e que uma pequena alteração concreta num ponto do sistema repercute positivamente nas interações ao redor (efeito bola de neve)."
    },
    {
      id: "sis-teoria-solucoes-e12",
      difficulty: "medio",
      question: "Ao acompanhar sessões de seguimento na TBFS, De Jong e Berg (2013) sistematizaram o acrônimo EARS para aprofundar relatos de melhora. Quais quatro passos compõem essa sequência?",
      options: [
        "Explicar o ciclo, Avaliar resistências, Reestruturar fronteiras e Supervisionar tarefas semanais.",
        "Escutar a queixa, Analisar a infância, Refutar crenças irracionais e Sugerir exposições graduais.",
        "Externalizar o sintoma, Ampliar o genograma, Refletir em equipe e Selar um documento terapêutico.",
        "Eliciar o que melhorou, Amplificar detalhes, Reforçar com elogios e Iniciar novamente ('o que mais?')."
      ],
      correctIndex: 3,
      explanation: "O protocolo EARS (Elicit, Amplify, Reinforce, Start again; De Jong & Berg, 2013) evita passar rápido demais pelos progressos: o clínico identifica a melhora, detalha como o cliente a produziu, reforça sua agência e pergunta repetidamente 'o que mais está melhor?'."
    },
    {
      id: "sis-teoria-solucoes-e13",
      difficulty: "medio",
      question: "Uma cliente conta que teve um dia surpreendentemente tranquilo no trabalho, mas atribui o fato à sorte ('foi só porque meu chefe faltou'). Como o terapeuta da TBFS amplia essa exceção?",
      options: [
        "Investigando o que ela mesma fez de diferente para aproveitar aquela brecha e sustentar o dia tranquilo.",
        "Concordando que foi sorte externa e descartando o episódio por não caracterizar uma exceção deliberada.",
        "Confrontando a crença de locus de controle externo por meio de debate lógico sobre vieses cognitivos.",
        "Interrompendo a conversa sobre o trabalho para investigar por que a relação com figuras de autoridade dói."
      ],
      correctIndex: 0,
      explanation: "De Jong e Berg (2013) distinguem exceções espontâneas (atribuídas à sorte ou a terceiros) de exceções deliberadas. Mesmo diante de um fator externo, o terapeuta pergunta como o cliente contribuiu para manter o bom resultado, fortalecendo senso de agência."
    },
    {
      id: "sis-teoria-solucoes-e14",
      difficulty: "medio",
      question: "Além da escala de progresso atual, quais outras escalas são frequentemente combinadas na TBFS (de Shazer et al., 2007) para calibrar intervenções e expectativas?",
      options: [
        "Escalas normativas de depressão e ansiedade aplicadas semanalmente para medir remissão psicométrica.",
        "Escalas de confiança na manutenção dos avanços, escala de motivação/disposição e escala de esperança.",
        "Escalas de diferenciação do self e de rigidez de fronteiras preenchidas separadamente por cada genitor.",
        "Escalas de intensidade das quatro posturas defensivas sob estresse preenchidas após encenações corporais."
      ],
      correctIndex: 1,
      explanation: "A versatilidade das escalas de 0 a 10 na TBFS (de Shazer et al., 2007; Berg & Dolan, 2001) permite mensurar não apenas o progresso atual, mas também a confiança de sustentar ganhos, a disposição para tentar algo novo e a segurança percebida."
    },
    {
      id: "sis-teoria-solucoes-e15",
      difficulty: "medio",
      question: "Em uma família com histórico de conflito crônico, a mãe está na posição de 'reclamante': sofre muito, mas insiste que nada mudará enquanto o filho não amadurecer. Qual tarefa de encerramento melhor se ajusta à TBFS?",
      options: [
        "Prescrever uma tarefa comportamental rigorosa exigindo que a mãe mude toda a rotina educativa naquela semana.",
        "Encerrar a terapia até que a mãe reconheça sua própria responsabilidade linear na produção do sintoma do filho.",
        "Sugerir uma tarefa de observação focada em notar momentos de leve melhora e o que acontece diferente neles.",
        "Aplicar uma prescrição paradoxal orientando a mãe a intensificar as cobranças para testar a reação do filho."
      ],
      correctIndex: 2,
      explanation: "Segundo de Shazer (1988) e De Jong e Berg (2013), propor tarefas de ação a um cliente em posição de reclamante costuma gerar atrito; tarefas de observação ou pensamento respeitam sua posição atual enquanto redirecionam a atenção para exceções e recursos."
    },
    {
      id: "sis-teoria-solucoes-e16",
      difficulty: "medio",
      question: "Na prática da TBFS, em que consiste a técnica de feedback conhecida como 'elogio indireto' (indirect compliment)?",
      options: [
        "Elogiar o cliente apenas em relatórios enviados a outros profissionais para evitar constrangimento direto.",
        "Usar ironia gentil ao fim da consulta para destacar contradições entre a queixa verbal e a conduta real.",
        "Elogiar outro membro da família para provocar competição saudável e motivar mudanças no paciente identificado.",
        "Fazer uma pergunta curiosa que pressupõe competência ('Como você conseguiu manter a calma naquela hora?')."
      ],
      correctIndex: 3,
      explanation: "De Jong e Berg (2013) destacam o elogio indireto como recurso poderoso em clientes autocríticos que rejeitam elogios diretos: perguntar 'como você deu conta de fazer isso?' valida a competência e convida o cliente a gerar um autoelogio baseado em fatos."
    },
    {
      id: "sis-teoria-solucoes-e17",
      difficulty: "medio",
      question: "Na TBFS, qual é o propósito clínico da 'Tarefa da Previsão' (Prediction Task), originalmente formulada pela equipe de Steve de Shazer?",
      options: [
        "Convidar o cliente a prever toda manhã se terá um dia bom e, à noite, analisar o que tornou a previsão acertada.",
        "Solicitar que o cliente antecipe todos os cenários catastróficos da semana para testar sua probabilidade real.",
        "Pedir que os pais prevejam o futuro adulto do filho no genograma para identificar padrões transgeracionais.",
        "Induzir o cliente a prever qual membro da família sabotará o tratamento primeiro para prevenir recaídas."
      ],
      correctIndex: 0,
      explanation: "Usada quando as exceções parecem imprevisíveis ou fora de controle, a Tarefa da Previsão (de Shazer, 1988; De Jong & Berg, 2013) convida o cliente a prever diariamente o nível do dia e checar à noite os fatores que influenciaram os bons momentos, ampliando percepção de agência."
    },
    {
      id: "sis-teoria-solucoes-e18",
      difficulty: "medio",
      question: "Um cliente retorna à terceira sessão frustrado e diz: 'Não melhorou nada, na verdade esta semana foi pior que a passada'. Qual sequência clínica respeita os princípios da TBFS?",
      options: [
        "Ignorar o relato de piora e insistir imediatamente na Pergunta do Milagre para manter a conversa positiva.",
        "Acolher a frustração com empatia, explorar como ele evitou piorar ainda mais e investigar brechas ou o que já funcionou antes.",
        "Interpretar a recaída como boicote inconsciente ao sucesso terapêutico e revisar o contrato de adesão clínica.",
        "Abandonar a TBFS e migrar para análise etiológica de conflitos infantis por comprovar ineficácia do modelo breve."
      ],
      correctIndex: 1,
      explanation: "De Jong e Berg (2013) e Lipchik (2002) alertam que ignorar a piora gera 'terapia forçada à solução'. O clínico valida o peso da semana, utiliza perguntas de enfrentamento ('como segurou para não cair ainda mais?') e resgata estratégias úteis ou novos ajustes."
    },
    {
      id: "sis-teoria-solucoes-e19",
      difficulty: "medio",
      question: "No trabalho de TBFS com um cliente em posição de 'comprador' que está preso a um impasse repetitivo sem exceções claras, qual sugestão comportamental clássica de Steve de Shazer costuma ser proposta?",
      options: [
        "Prescrever a repetição rígida do sintoma em horários fixos até que o cliente desista por exaustão voluntária.",
        "Suspender qualquer tentativa de ação por um mês inteiro até concluir o mapeamento completo das três gerações.",
        "Propor o experimento 'faça algo diferente' diante da situação difícil, por menor e mais inusitado que pareça.",
        "Exigir a assinatura de um contrato punitivo vinculando cada recaída a uma penalidade doméstica imediata."
      ],
      correctIndex: 2,
      explanation: "A partir do terceiro axioma de de Shazer ('se não funciona, faça diferente'), a tarefa 'faça algo diferente' (de Shazer, 1988) estimula o cliente comprador a quebrar o automatismo do impasse com um pequeno gesto novo e observar o que muda na interação."
    },
    {
      id: "sis-teoria-solucoes-e20",
      difficulty: "medio",
      question: "Ao trabalhar com o modelo de TBFS junto a crianças ou adolescentes que acham a formulação clássica da Pergunta do Milagre abstrata demais, qual adaptação técnica mantém fidelidade ao método?",
      options: [
        "Substituir as perguntas orientadas ao futuro por testes projetivos padronizados aplicados em sessões individuais.",
        "Excluir a criança da formulação de metas e aplicar a Pergunta do Milagre exclusivamente aos genitores.",
        "Converter a entrevista em psicoeducação formal sobre o funcionamento neurobiológico dos sintomas infantis.",
        "Usar metáforas lúdicas como 'varinha mágica', desenhos do futuro preferido ou escalas visuais com passos concretos."
      ],
      correctIndex: 3,
      explanation: "Insoo Kim Berg e Therese Steiner ('Children's Solution Work', 2003) mostraram que adaptar linguagem, desenhos, fantoches, 'varinha mágica' e escalas concretas torna a TBFS altamente engajadora e respeitosa à voz e agência de crianças e adolescentes."
    },
    {
      id: "sis-teoria-solucoes-e21",
      difficulty: "medio",
      question: "Na estrutura de feedback ao final de uma sessão de TBFS, qual é o papel específico da 'ponte' (bridge) inserida entre os elogios e a sugestão de tarefa?",
      options: [
        "Conectar logicamente os elogios e metas já ditos pelo cliente à tarefa proposta, gerando sentido e adesão.",
        "Explicar ao cliente a teoria sistêmica subjacente para convencê-lo da autoridade científica do protocolo.",
        "Resumir todas as falhas relacionais da família para justificar a necessidade de uma mudança comportamental urgente.",
        "Introduzir uma mudança abrupta de assunto para reduzir a ansiedade antes da despedida na porta do consultório."
      ],
      correctIndex: 0,
      explanation: "Na estrutura de feedback de Milwaukee (De Jong & Berg, 2013), a 'ponte' usa as próprias razões e metas do cliente ('Já que você disse que ter noites calmas é fundamental e mostrou que consegue respirar antes de responder, gostaria de sugerir...') para tornar a tarefa natural e coerente."
    },
    {
      id: "sis-teoria-solucoes-e22",
      difficulty: "medio",
      question: "Na TBFS, por que o terapeuta formula com frequência 'perguntas pressuposicionais' — como 'Quando você se sentir mais confiante, o que fará primeiro?' em vez de 'Você acha que vai conseguir?'?",
      options: [
        "Para induzir sugestão hipnótica autoritária que obrigue o cliente a concordar com o otimismo do profissional.",
        "Para abrir espaço linguístico à possibilidade de mudança e ativar a imaginação de ações concretas viáveis.",
        "Para evitar que o cliente expresse emoções dolorosas ou ambivalências durante a entrevista clínica breve.",
        "Para testar se o cliente apresenta resistência defensiva ou distorções cognitivas diante de perguntas fechadas."
      ],
      correctIndex: 1,
      explanation: "Apoiado na análise da linguagem (de Shazer, 1994; De Jong & Berg, 2013), o uso cuidadoso de pressuposições ('quando' em vez de 'se', 'o que já ajuda') convida o cliente a explorar cenários de competência e agência, sem desautorizar sua liberdade de corrigir o clínico."
    },
    {
      id: "sis-teoria-solucoes-e23",
      difficulty: "dificil",
      question: "Em 'Words Were Originally Magic' (1994), Steve de Shazer recorreu à filosofia tardia de Ludwig Wittgenstein para fundamentar teoricamente a TBFS. Qual implicação clínica decorre dessa base?",
      options: [
        "Os sintomas psicológicos possuem essência oculta profunda que exige decifração hermética pelo especialista.",
        "A linguagem terapêutica deve padronizar diagnósticos universais para corrigir representações mentais falsas.",
        "O significado emerge no uso cotidiano das palavras; mudar a conversa da queixa para soluções já transforma a realidade.",
        "O diálogo verbal é secundário, cabendo às técnicas corporais não verbais o papel exclusivo na mudança breve."
      ],
      correctIndex: 2,
      explanation: "Inspirado nos 'jogos de linguagem' de Wittgenstein, de Shazer (1994) rejeitou o modelo de 'profundidade oculta': a terapia acontece na superfície viva da conversa, onde palavras constroem realidades e deslocar o diálogo para recursos e futuro cria novas ações."
    },
    {
      id: "sis-teoria-solucoes-e24",
      difficulty: "dificil",
      question: "Como os estudos de microanálise de comunicação de Janet Bavelas e colaboradores contribuíram para compreender empiricamente o funcionamento da TBFS?",
      options: [
        "Demonstraram que o terapeuta da TBFS é totalmente neutro e não influencia de forma alguma o rumo temático da conversa.",
        "Comprovaram que perguntas orientadas a problemas produzem exatamente as mesmas respostas emocionais que perguntas de solução.",
        "Indicam que apenas o conteúdo das tarefas de casa explica os ganhos clínicos, tornando secundário o diálogo em sessão.",
        "Mostraram que cada formulação, seleção de palavras e pergunta do clínico co-constrói ativamente conteúdo de solução."
      ],
      correctIndex: 3,
      explanation: "Janet Bavelas, Peter De Jong e colaboradores (microanálise de vídeos clínicos) evidenciaram que a TBFS não é 'neutra' no sentido passivo: por meio de formulações seletivas e perguntas, terapeuta e cliente co-constroem turno a turno uma linguagem de recursos e possibilidades."
    },
    {
      id: "sis-teoria-solucoes-e25",
      difficulty: "dificil",
      question: "Eve Lipchik (2002), uma das fundadoras originais da equipe de Milwaukee, alertou para o risco da 'TBFS mecanicista' centrada apenas em fórmulas de perguntas. Que dimensão ela enfatizou resgatar?",
      options: [
        "O acolhimento genuíno das emoções e a qualidade da aliança terapêutica como base viva sobre a qual as perguntas operam.",
        "O retorno obrigatório ao mapeamento psicopatológico exaustivo e às prescrições paradoxais do grupo de Palo Alto.",
        "A substituição integral da Pergunta do Milagre e das escalas por interpretações psicanalíticas da transferência.",
        "A padronização rígida de um roteiro fixo de cinco perguntas idênticas para todos os clientes sem exceção."
      ],
      correctIndex: 0,
      explanation: "Em 'Beyond Technique in Solution-Focused Therapy' (2002), Eve Lipchik enfatizou que técnicas sem sintonia afetiva tornam-se robóticas e invalidantes: reconhecer dor, emoções e singularidade do vínculo é parte indispensável de uma TBFS madura e ética."
    },
    {
      id: "sis-teoria-solucoes-e26",
      difficulty: "dificil",
      question: "Em um serviço de proteção à infância (como na abordagem 'Signs of Safety' de Andrew Turnell e Steve Edwards, inspirada na TBFS), como a escala de 0 a 10 é aplicada com rigor ético?",
      options: [
        "Ignorando fatores de risco e violência ativa para manter uma conversa exclusivamente positiva com os responsáveis.",
        "Integrando de modo transparente perigos claros (0) e sinais concretos de segurança (10) junto aos recursos protetores.",
        "Substituindo medidas judiciais de proteção infantil por elogios genéricos destinados a motivar a família.",
        "Aplicando a escala apenas à criança, proibindo os pais de conhecerem os critérios que definem a nota de segurança."
      ],
      correctIndex: 1,
      explanation: "A adaptação de Turnell e Edwards (Signs of Safety), em diálogo direto com Insoo Kim Berg, demonstra que a TBFS em contextos de risco nunca nega perigos reais: a escala de segurança explicita claramente riscos e exige evidências observáveis de proteção para avançar."
    },
    {
      id: "sis-teoria-solucoes-e27",
      difficulty: "dificil",
      question: "Em uma única sessão com um cliente encaminhado pela justiça por uso problemático de álcool, ele começa como 'visitante' ('só vim pelo juiz'), passa a reclamar do patrão e depois diz querer reconquistar a confiança dos filhos. O que isso ilustra sobre a tipologia de de Shazer?",
      options: [
        "Que o cliente está simulando engajamento para manipular o relatório judicial, exigindo postura confrontativa.",
        "Que a avaliação inicial falhou, pois visitante, reclamante e comprador constituem traços estáveis de personalidade.",
        "Que as posições são relacionais e fluidas na própria conversa, devendo o clínico acompanhar a emergência do comprador.",
        "Que a TBFS é contraindicada em encaminhamentos compulsórios por exigir demanda espontânea prévia à primeira sessão."
      ],
      correctIndex: 2,
      explanation: "De Shazer (1988) e Berg (De Jong & Berg, 2013) ressaltaram que visitante, reclamante e comprador descrevem a relação em cada momento da conversa — não rótulos fixos do indivíduo. Escutar o que importa ao cliente (os filhos) permite construir metas genuínas mesmo em contextos mandatórios."
    },
    {
      id: "sis-teoria-solucoes-e28",
      difficulty: "dificil",
      question: "Ao adaptar a Pergunta do Milagre para um paciente em luto recente pela morte de um filho ou vivendo doença crônica irreversível, qual cuidado técnico evita insensibilidade clínica?",
      options: [
        "Aplicar a fórmula literal prometendo que o milagre restauraria a pessoa falecida ou curaria o quadro orgânico.",
        "Declarar que a TBFS não possui nenhum recurso aplicável a contextos de perdas irreversíveis ou cuidados paliativos.",
        "Desviar imediatamente do tema da perda propondo metas de produtividade profissional para acelerar o encerramento.",
        "Enquadrar o milagre de forma realista em torno de como viver com dignidade, sentido e apoio apesar da perda real."
      ],
      correctIndex: 3,
      explanation: "De Shazer et al. (2007) e autores contemporâneos da TBFS (como o grupo BRIEF de Londres) ajustam a pergunta para realidades imutáveis ('com a perda ainda sendo real, qual seria o primeiro sinal de que você está conseguindo atravessar os dias com um pouco mais de paz?'), honrando o luto sem negar a realidade."
    },
    {
      id: "sis-teoria-solucoes-e29",
      difficulty: "dificil",
      question: "Qual distinção teórica e metodológica separa com precisão a Terapia Breve Focada na Solução (de Shazer & Berg) da Terapia Narrativa (White & Epston), embora ambas integrem a virada pós-moderna?",
      options: [
        "A TBFS é pragmática e minimalista em torno de metas/escalas; a Narrativa desconstrói discursos de poder e reescreve identidades.",
        "A TBFS exige análise transgeracional de três gerações; a Narrativa opera apenas com tarefas comportamentais breves.",
        "A TBFS utiliza externalização linguística como eixo único; a Narrativa emprega a Pergunta do Milagre em todas as sessões.",
        "A TBFS rejeita o construcionismo linguístico em favor do modelo biomédico; a Narrativa adota a cibernética de primeira ordem."
      ],
      correctIndex: 0,
      explanation: "Embora ambas sejam não-patologizantes e valorizem recursos (exceções na TBFS; acontecimentos extraordinários na Narrativa), a TBFS mantém foco minimalista e pragmático no futuro preferido e em microações, enquanto a Narrativa aprofunda a crítica cultural/foucaultiana e a re-autoria identitária."
    },
    {
      id: "sis-teoria-solucoes-e30",
      difficulty: "dificil",
      question: "Na evolução contemporânea da TBFS (como no grupo BRIEF de Londres — Iveson, George e Ratner — em diálogo com a obra tardia de de Shazer), qual mudança ocorreu em relação às tarefas de casa finais?",
      options: [
        "Tornaram-se obrigatórias e mais extensas, com protocolos escritos padronizados para todos os diagnósticos.",
        "Ganhou força a visão de que a própria descrição minuciosa do futuro preferido e de recursos em sessão já catalisa mudança.",
        "Foram substituídas integralmente por prescrições paradoxais estratégicas herdadas de Jay Haley e Cloe Madanes.",
        "Passaram a ser escolhidas exclusivamente pelos familiares atrás do espelho unidirecional após debate sigiloso."
      ],
      correctIndex: 1,
      explanation: "A partir das obras tardias de Steve de Shazer e do grupo BRIEF (Ratner, George & Iveson, 2012), cresceu a compreensão de que conversas ricas em detalhes concretos sobre o futuro preferido e recursos já transformam a ação cotidiana, reduzindo a dependência de tarefas prescritivas formais."
    },
    {
      id: "sis-teoria-solucoes-e31",
      difficulty: "dificil",
      question: "Na TBFS, qual critério clínico orienta o espaçamento das sessões e a decisão de encerramento (alta) do processo psicoterapêutico?",
      options: [
        "Atingir obrigatoriamente a nota 10 na escala em todas as áreas da vida e completar um mínimo fixo de vinte encontros.",
        "A confirmação, pelo terapeuta, de que o cliente elaborou integralmente todos os conflitos inconscientes da infância.",
        "A percepção do cliente de estar em um ponto 'bom o suficiente' na escala, com confiança e clareza para seguir autonomamente.",
        "A ausência completa de qualquer dificuldade futura garantida por contrato comportamental assinado pela família."
      ],
      correctIndex: 2,
      explanation: "Na TBFS (de Shazer et al., 2007; De Jong & Berg, 2013), o objetivo não é a perfeição (nota 10), mas um ponto 'bom o suficiente' definido pelo próprio cliente. As sessões são espaçadas progressivamente conforme cresce a confiança, respeitando a autonomia e mantendo portas abertas para retornos pontuais."
    },
    {
      id: "sis-teoria-solucoes-e32",
      difficulty: "dificil",
      question: "Em sessões de TBFS com casais ou famílias cujos membros apresentam queixas conflitantes, como o terapeuta constrói uma meta comum sem tomar partido nem estimular acusações?",
      options: [
        "Elegendo a queixa do membro mais sintomático como prioridade exclusiva e silenciando as demandas dos demais.",
        "Pedindo que cada membro apresente provas factuais dos erros do outro para estabelecer um veredito imparcial.",
        "Aplicando sessões separadas permanentes até que ambos concordem sobre quem causou o início do conflito.",
        "Explorando o que todos desejam ver funcionando melhor juntos e o que cada um notaria de positivo no outro."
      ],
      correctIndex: 3,
      explanation: "No atendimento familiar e conjugal em TBFS (Berg & de Shazer; Connie, 2013), o clínico redireciona o diálogo da culpa recíproca para os 'melhores desejos' compartilhados ('como saberão que valeu a pena estar aqui?') e perguntas relacionais que destacam sinais concretos de cooperação mútua."
    }
  ]);

  // =========================================================================
  // 2. EXPERIENCIAL — VIRGINIA SATIR & CARL WHITAKER (26 perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("sis-teoria-satir-colaborativa", [
    {
      id: "sis-teoria-satir-colaborativa-e01",
      difficulty: "facil",
      question: "Na obra de Virginia Satir ('Peoplemaking', 1972; Satir et al., 1991), que papel central ocupa a autoestima — simbolizada pela metáfora do 'caldeirão' (pot) — na saúde familiar?",
      options: [
        "É o núcleo emocional que regula como cada membro se comunica, enfrenta o estresse e constrói relações congruentes.",
        "É um traço temperamental genético imutável que independe das regras implícitas e do clima afetivo da casa.",
        "É um conceito secundário substituído por diretivas paradoxais destinadas a corrigir hierarquias parentais rígidas.",
        "É a capacidade racional de suprimir emoções vulneráveis para manter a autoridade executiva diante dos filhos."
      ],
      correctIndex: 0,
      explanation: "Para Virginia Satir (1972; Satir et al., 1991), a autoestima ('caldeirão da autovalorização') está no coração do Modelo de Validação Humana: quando se sente ameaçada, emergem as quatro posturas defensivas; quando elevada, torna possível a comunicação congruente."
    },
    {
      id: "sis-teoria-satir-colaborativa-e02",
      difficulty: "facil",
      question: "Na descrição clínica de Virginia Satir sobre as posturas de sobrevivência sob estresse, como se manifesta tipicamente o estilo 'apaziguador' (aplacador) em fala e postura corporal?",
      options: [
        "Dedos apontados, voz elevada e acusações constantes para ocultar o medo de parecer fraco diante dos outros.",
        "Concordância excessiva, pedidos frequentes de desculpas e postura curvada ou suplicante, sacrificando o próprio eu.",
        "Imobilidade rígida, discurso impessoal cheio de dados objetivos e negação absoluta de qualquer sentimento pessoal.",
        "Agitação física constante, piadas fora de hora e mudanças bruscas de assunto para desviar o foco da tensão."
      ],
      correctIndex: 1,
      explanation: "Segundo Satir (Satir et al., 1991), o apaziguador (placater) tenta garantir aceitação anulando suas próprias necessidades e sentimentos para agradar o outro ('eu não valho nada, faça como você quiser'), frequentemente acompanhado de postura submissa e sobrecarga somática."
    },
    {
      id: "sis-teoria-satir-colaborativa-e03",
      difficulty: "facil",
      question: "Em uma discussão familiar tensa, um pai aponta o dedo, eleva a voz e repete 'você nunca faz nada direito, a culpa é sempre sua'. Sob o modelo de Virginia Satir, o que costuma existir por baixo dessa postura 'acusadora'?",
      options: [
        "Satisfação autêntica com o exercício de autoridade e elevada autoestima consolidada na família de origem.",
        "Ausência total de interesse pelo pertencimento familiar e desejo consciente de romper o vínculo com os filhos.",
        "Sentimentos ocultos de solidão, inadequação e medo de não ser ouvido ou valorizado, protegidos pelo ataque.",
        "Indiferença afetiva fria derivada da incapacidade neurológica de reconhecer emoções próprias ou alheias."
      ],
      correctIndex: 2,
      explanation: "Virginia Satir (1972; Satir et al., 1991) mostrou que o acusador (blamer) exclui o outro na superfície para esconder sua própria fragilidade: por trás da aparência tirânica há dor, solidão e medo de fracasso ou rejeição."
    },
    {
      id: "sis-teoria-satir-colaborativa-e04",
      difficulty: "facil",
      question: "Diante do choro da esposa após uma perda familiar, um marido permanece imóvel, com expressão neutra, e responde: 'Estatisticamente, o luto tem duração previsível e exige postura racional equilibrada'. Na tipologia de Satir, trata-se da postura:",
      options: [
        "Congruente, pois equilibra objetividade factual com acolhimento emocional proporcional ao contexto vivido.",
        "Irrelevante (distratora), pois utiliza humor descontextualizado para neutralizar o clima de tristeza na sala.",
        "Apaziguadora, pois sacrifica as próprias convicções lógicas para evitar qualquer desconforto à parceira.",
        "Super-razoável (computador), pois refugia-se em dados e regras abstratas excluindo tanto o eu quanto o outro."
      ],
      correctIndex: 3,
      explanation: "Na postura super-razoável (computador; Satir et al., 1991), a pessoa fala de modo correto, rígido e impessoal, honrando apenas o contexto/regras e desconectando-se dos sentimentos próprios e alheios como defesa contra a vulnerabilidade."
    },
    {
      id: "sis-teoria-satir-colaborativa-e05",
      difficulty: "facil",
      question: "Durante uma sessão familiar tensa sobre conflitos graves, o filho adolescente começa a fazer piadas sem conexão com o tema, mexe nos objetos da sala e muda de assunto toda vez que os pais se aproximam da dor. Na classificação de Satir, essa postura defensiva é:",
      options: [
        "Distrator (irrelevante), que busca aliviar a ameaça desviando o foco e excluindo o eu, o outro e o contexto.",
        "Acusador indireto, que utiliza sarcasmo superior para punir a incompetência emocional dos genitores.",
        "Super-razoável criativo, que recorre a metáforas intelectuais para organizar a comunicação digital da casa.",
        "Congruente espontâneo, que expressa livremente a criatividade vital recomendada pelo modelo de crescimento."
      ],
      correctIndex: 0,
      explanation: "O distrator ou irrelevante (Satir et al., 1991) reage ao estresse dispersando a atenção com movimento constante, chistes ou falas desconexas — excluindo eu, outro e contexto — para encobrir o pânico interno de não pertencer ou não ser notado."
    },
    {
      id: "sis-teoria-satir-colaborativa-e06",
      difficulty: "facil",
      question: "Ao enunciar as 'Cinco Liberdades' no Modelo de Validação Humana, quais direitos psicológicos fundamentais Virginia Satir propôs cultivar em famílias saudáveis?",
      options: [
        "A liberdade de evitar conflitos, esconder emoções difíceis, obedecer a regras fixas e manter hierarquia rígida.",
        "A liberdade de ver e ouvir o que está aqui, dizer o que sente e pensa, sentir o que sente, pedir o que quer e arriscar-se.",
        "A liberdade de realizar cortes emocionais preventivos sempre que a ansiedade da família extensa ameaçar a autonomia.",
        "A liberdade de delegar a autoridade parental aos filhos mais velhos para acelerar a maturação do subsistema fraternal."
      ],
      correctIndex: 1,
      explanation: "As Cinco Liberdades de Virginia Satir (1976; Satir et al., 1991) sintetizam a ética da congruência e da autoestima: perceber a realidade presente sem distorções impostas, expressar-se honestamente, legitimar afetos, fazer pedidos claros e assumir riscos responsáveis."
    },
    {
      id: "sis-teoria-satir-colaborativa-e07",
      difficulty: "facil",
      question: "Na Terapia Familiar Simbólico-Experiencial de Carl Whitaker (Napier & Whitaker, 1978), qual é o principal motor da transformação terapêutica nas sessões com famílias?",
      options: [
        "A aplicação disciplinada de questionários padronizados e treinos semanais estruturados de habilidades de comunicação.",
        "A explicação didática detalhada das leis da cibernética e da teoria dos tipos lógicos antes de qualquer vivência.",
        "A experiência emocional autêntica e simbólica no encontro vivo com o terapeuta, superando o mero insight intelectual.",
        "A manutenção de neutralidade fria e abstinência afetiva para evitar qualquer contaminação da transferência familiar."
      ],
      correctIndex: 2,
      explanation: "Carl Whitaker (Napier & Whitaker, 1978; Whitaker & Bumberry, 1988) enfatizava que explicações cognitivas isoladas raramente rompem impasses profundos: a mudança nasce de vivências emocionais simbólicas no aqui-e-agora sustentadas pela presença autêntica do terapeuta."
    },
    {
      id: "sis-teoria-satir-colaborativa-e08",
      difficulty: "facil",
      question: "Por que Carl Whitaker frequentemente convidava avós, tios e outros parentes significativos (três gerações) para participar de sessões na Terapia Simbólico-Experiencial?",
      options: [
        "Para aplicar testes psicométricos multigeracionais e confirmar diagnósticos hereditários de psicopatologia grave.",
        "Para transferir a autoridade executiva da criação dos netos aos avós quando o casal atravessava crises conjugais.",
        "Para constranger os pais diante de testemunhas familiares até que aceitassem as prescrições paradoxais da equipe.",
        "Para quebrar o isolamento emocional da família nuclear, reconectar pertencimento e reativar recursos simbólicos de apoio."
      ],
      correctIndex: 3,
      explanation: "Whitaker (Whitaker & Keith, 1981; Whitaker & Bumberry, 1988) via o isolamento da família nuclear moderna como fonte de sufocamento e sintoma. Convidar três gerações ampliava o campo afetivo, desmontava mitos rígidos e oferecia suporte vivo ao sistema."
    },
    {
      id: "sis-teoria-satir-colaborativa-e09",
      difficulty: "facil",
      question: "Qual recurso comunicacional estruturado Virginia Satir desenvolveu — com etapas como apreciações, novas informações, quebra-cabeças, queixas com pedidos e desejos — para manter o clima afetivo familiar saudável?",
      options: [
        "A 'Leitura da Temperatura Familiar' (Family Temperature Reading), ritual regular de checagem e cuidado relacional.",
        "A 'Prescrição Invariável', rotina secreta do casal parental voltada a bloquear coalizões rígidas dos filhos.",
        "A 'Tarefa da Primeira Sessão', exercício semanal de observação de exceções para ampliar a conversa de soluções.",
        "O 'Mapa Estrutural de Fronteiras', diagrama gráfico empregado apenas pelo clínico para planejar desequilibrações."
      ],
      correctIndex: 0,
      explanation: "A Leitura da Temperatura Familiar (Satir et al., 1991) é um encontro periódico estruturado em cinco pontos (apreciações, novas informações, dúvidas/quebra-cabeças, queixas acompanhadas de sugestões e desejos/esperanças) que previne acúmulo silencioso de mágoas."
    },
    {
      id: "sis-teoria-satir-colaborativa-e10",
      difficulty: "medio",
      question: "Ao aprofundar o trabalho no 'Iceberg Pessoal' de Virginia Satir (Satir et al., 1991; Banmen, 2002), como o terapeuta ajuda o cliente a transformar a camada das 'expectativas' rígidas (sobre si, sobre outros e dos outros)?",
      options: [
        "Reforçando as expectativas rígidas como provas éticas de lealdade à família de origem que precisam ser obedecidas.",
        "Ajudando a reconhecer expectativas não atendidas, elaborar o luto ligado a elas e transformá-las em desejos flexíveis.",
        "Substituindo a exploração das camadas do iceberg por instruções diretas que alterem apenas o comportamento visível.",
        "Confrontando racionalmente cada expectativa como erro lógico sem tocar nas camadas de sentimentos e anseios universais."
      ],
      correctIndex: 1,
      explanation: "No trabalho com o Iceberg de Satir (Banmen, 2002), expectativas rígidas e não ditas ('meu pai deveria ter me protegido', 'preciso ser perfeito') geram sofrimento crônico quando frustradas; transformá-las em desejos conscientes e escolher como cuidar dos próprios anseios promove liberação interna."
    },
    {
      id: "sis-teoria-satir-colaborativa-e11",
      difficulty: "medio",
      question: "Em vez de exigir que o cliente 'elimine' sua postura de sobrevivência habitual (apaziguador, acusador, super-razoável ou distrator), como Virginia Satir propõe transformar cada defesa em recurso saudável?",
      options: [
        "Prescrevendo a extinção total dessas reações por meio de tarefas punitivas sempre que surgirem em casa.",
        "Substituindo todas as quatro posturas por uma neutralidade analítica fria imune a qualquer ativação emocional.",
        "Integrando sua energia positiva: apaziguador em cuidado, acusador em assertividade, computador em clareza e distrator em criatividade.",
        "Mantendo cada familiar fixado na postura oposta à do cônjuge para estabilizar a complementaridade do lar."
      ],
      correctIndex: 2,
      explanation: "No Modelo de Validação Humana (Satir et al., 1991; Banmen, 2002), nada no ser humano é descartado como 'lixo': cada postura de sobrevivência contém uma força vital distorcida pelo medo — sensibilidade, firmeza, intelecto e ludicidade — que pode ser integrada à congruência."
    },
    {
      id: "sis-teoria-satir-colaborativa-e12",
      difficulty: "medio",
      question: "Durante uma sessão de Escultura Familiar (Satir; Duhl; Papp), após um adolescente posicionar fisicamente a mãe agarrada a ele e o pai de costas olhando pela janela, qual passo clínico consolida a potência experiencial da técnica?",
      options: [
        "Desfazer imediatamente a cena sem comentários para evitar que os pais sintam desconforto diante do filho.",
        "Explicar teoricamente aos pais que a escultura comprova um diagnóstico estrutural de fronteira difusa e desligamento.",
        "Pedir que o pai refute verbalmente a escultura provando com datas e fatos que sempre participou da educação.",
        "Convidar cada pessoa a perceber sensações corporais e afetos naquela posição e depois esculpir a configuração desejada."
      ],
      correctIndex: 3,
      explanation: "Na Escultura Familiar (Satir, 1972; Papp), sustentar brevemente a imagem física permite que cada membro sinta no corpo o peso da distância ou da sufocação sem cair em justificativas intelectuais; em seguida, criar a 'escultura desejada' mobiliza esperança e novas possibilidades relacionais."
    },
    {
      id: "sis-teoria-satir-colaborativa-e13",
      difficulty: "medio",
      question: "Em que consiste a 'Reconstrução Familiar' (Family Reconstruction), intervenção vivencial em grupo criada por Virginia Satir para o trabalho profundo com adultos?",
      options: [
        "Dramatizar cenas-chave da história dos pais (inclusive antes do nascimento do cliente) para vê-los como humanos e liberar projeções.",
        "Convidar a família biológica inteira para uma audiência de confronto direto sobre traumas cometidos na infância.",
        "Construir um inventário quantitativo de três gerações focado exclusivamente em doenças médicas e heranças genéticas.",
        "Reorganizar fisicamente os móveis da residência do cliente para demarcar novas fronteiras espaciais entre subsistemas."
      ],
      correctIndex: 0,
      explanation: "Na Reconstrução Familiar (Satir & Baldwin, 1983; Nerin, 1986), usando a estrela da influência, mapa de família de origem e dramatização com o grupo, o cliente revisita os pais em suas próprias lutas humanas, desfazendo idealizações ou mágoas infantis e resgatando autonomia adulta."
    },
    {
      id: "sis-teoria-satir-colaborativa-e14",
      difficulty: "medio",
      question: "Na técnica de transformação das 'regras familiares' descrita por Virginia Satir ('Peoplemaking', 1972), como o terapeuta intervém diante de regras implícitas absolutas como 'nesta casa nunca se demonstra raiva'?",
      options: [
        "Confirmando que regras rígidas protegem a paz doméstica e evitando tocar em emoções consideradas negativas.",
        "Tornando a regra explícita, checando se ainda serve à realidade atual e transformando o 'nunca/sempre' em diretriz flexível.",
        "Orientando os filhos a desobedecerem abertamente a todas as normas parentais como exercício de individuação.",
        "Redefinindo a proibição de raiva como prova definitiva de uma estrutura familiar psicótica irreversível."
      ],
      correctIndex: 1,
      explanation: "Satir (1972; Satir et al., 1991) diferenciava regras desumanas/rígidas ('sempre', 'nunca', 'deve') de diretrizes humanas e atualizáveis. A transformação ocorre em três passos: identificar a regra oculta, transformá-la em possibilidade ('às vezes posso expressar raiva com respeito') e negociar limites reais."
    },
    {
      id: "sis-teoria-satir-colaborativa-e15",
      difficulty: "medio",
      question: "Na Terapia Simbólico-Experiencial de Carl Whitaker (Napier & Whitaker, 1978), um pai liga pedindo atendimento urgente para o filho de 16 anos, mas avisa que não pode ir por causa do trabalho. Qual postura ilustra a 'batalha pela estrutura'?",
      options: [
        "Aceitar atender o adolescente sozinho de imediato para não perder o cliente e evitar desagradar o genitor ocupado.",
        "Concordar em atender apenas mãe e filho durante seis meses, convidando o pai somente quando houver melhora visível.",
        "Recusar iniciar a terapia familiar sem o pai e os membros centrais, sustentando que o sintoma pertence a toda a família.",
        "Encaminhar o pai imediatamente para terapia individual separada antes de agendar qualquer contato com a família."
      ],
      correctIndex: 2,
      explanation: "Para Carl Whitaker (Napier & Whitaker, 1978; Whitaker & Bumberry, 1988), ceder na 'batalha pela estrutura' (aceitando tratar apenas o paciente identificado enquanto um membro-chave se exclui) confirma a definição disfuncional do problema e enfraquece a força terapêutica do enquadre."
    },
    {
      id: "sis-teoria-satir-colaborativa-e16",
      difficulty: "medio",
      question: "Na obra de Carl Whitaker, o que significa o uso clínico da 'terapia do absurdo' e do humor irreverente em momentos de rigidez familiar extrema?",
      options: [
        "Zombar da dor emocional dos familiares para testar qual integrante apresenta maior controle racional sob estresse.",
        "Substituir qualquer comprometimento ético ou cuidado protetor por improvisações aleatórias sem finalidade clínica.",
        "Aplicar roteiros cômicos padronizados que distraiam a família dos conflitos conjugais até encerrar a sessão.",
        "Levar uma premissa rígida ou absurda da família ao exagero lúdico e afetuoso para quebrar defesas e abrir criatividade."
      ],
      correctIndex: 3,
      explanation: "Whitaker (Whitaker & Bumberry, 1988; Keith & Whitaker, 1981) empregava a 'terapia do absurdo' ancorada em profundo calor humano e aliança: exagerar metaforicamente um impasse ('talvez vocês precisem contratar um advogado para decidir quem lava a louça') desarma a seriedade congelada e desperta insight experiencial."
    },
    {
      id: "sis-teoria-satir-colaborativa-e17",
      difficulty: "medio",
      question: "Como Carl Whitaker concebia o papel do 'uso do self' e dos próprios impulsos simbólicos (imagens, sonhos acordados, tédio ou irritação) vividos pelo terapeuta durante a sessão?",
      options: [
        "Como bússola experiencial viva do campo relacional que, filtrada com responsabilidade, pode ser partilhada para gerar encontro.",
        "Como falhas graves de contratransferência que devem ser rigorosamente ocultadas e eliminadas antes de retornar à clínica.",
        "Como evidência de que o terapeuta perdeu a objetividade científica e deve transferir o caso a uma equipe atrás do espelho.",
        "Como material restrito à análise pessoal do profissional, sem nenhuma utilidade na condução das entrevistas familiares."
      ],
      correctIndex: 0,
      explanation: "Para Whitaker ('Dancing with the Family', 1988), a pessoa real do terapeuta é o principal instrumento da clínica: partilhar de modo criativo e respeitoso a própria vivência simbólica na sala ('sinto que estou dormindo enquanto vocês discutem como robôs') rompe o teatro defensivo e convida à autenticidade."
    },
    {
      id: "sis-teoria-satir-colaborativa-e18",
      difficulty: "medio",
      question: "Na prática clínica de Virginia Satir, qual função cumpre o trabalho com o corpo, o contato visual na mesma altura e a proximidade física respeitosa durante as intervenções com famílias?",
      options: [
        "Demonstrar superioridade hierárquica do terapeuta para acelerar a obediência dos membros resistentes na sala.",
        "Facilitar a sintonia experiencial, reduzir a distância defensiva e tornar tangíveis afeto, validação e congruência.",
        "Substituir integralmente o diálogo verbal por técnicas corporais silenciosas para evitar a ativação de conflitos.",
        "Avaliar neurologicamente reflexos motores e tônus muscular como parte do diagnóstico médico inicial da família."
      ],
      correctIndex: 1,
      explanation: "Satir (Satir et al., 1991; Satir & Baldwin, 1983) integrava corpo e relação: abaixar-se à altura de uma criança, orientar dois cônjuges a se olharem de frente ao falar com honestidade e usar contato humano respeitoso (sempre consensual) cria presença real e desmonta padrões automáticos."
    },
    {
      id: "sis-teoria-satir-colaborativa-e19",
      difficulty: "dificil",
      question: "Na sistematização de Virginia Satir e John Banmen (Satir et al., 1991), a congruência é compreendida em três níveis crescentes de profundidade. O que caracteriza essa progressão?",
      options: [
        "Nível 1: concordância verbal; Nível 2: controle lógico das emoções; Nível 3: supressão completa dos anseios pessoais.",
        "Nível 1: obediência às regras parentais; Nível 2: autonomia com corte afetivo; Nível 3: neutralidade técnica impessoal.",
        "Nível 1: consciência e aceitação dos afetos; Nível 2: alinhamento interno do iceberg; Nível 3: conexão espiritual com o Self vital.",
        "Nível 1: escultura da família atual; Nível 2: escultura da família ideal; Nível 3: elaboração do genograma multigeracional."
      ],
      correctIndex: 2,
      explanation: "Banmen (2002) e Satir et al. (1991) descrevem a congruência além da mera sinceridade verbal: começa na aceitação dos próprios sentimentos (Nível 1), aprofunda-se na harmonia entre percepções, expectativas e anseios do iceberg (Nível 2) e culmina na paz interior e conexão com a força vital/Self (Nível 3)."
    },
    {
      id: "sis-teoria-satir-colaborativa-e20",
      difficulty: "dificil",
      question: "No Modelo de Processo de Mudança de Virginia Satir (Status Quo -> Elemento Estrangeiro -> Caos -> Prática/Integração -> Novo Status Quo), qual evento interno marca a passagem do estágio do 'Caos' para a 'Integração'?",
      options: [
        "O retorno rápido às antigas posturas de sobrevivência para restaurar a previsibilidade homeostática anterior.",
        "A prescrição de uma tarefa paradoxal estratégica que imponha externamente uma nova regra comportamental.",
        "A eliminação definitiva de qualquer desconforto emocional por meio de comunicação estritamente super-razoável.",
        "A 'ideia transformadora' (transforming idea), momento experiencial de abertura a uma nova possibilidade que pede prática."
      ],
      correctIndex: 3,
      explanation: "No Modelo de Mudança de Satir (Satir et al., 1991; Banmen, 2002), atravessar o Caos sem recuar ao velho equilíbrio abre espaço para a 'ideia transformadora' (um novo modo possível de ser/relacionar-se), que precisa ser exercitado repetidamente na fase de Prática e Integração até virar o Novo Status Quo."
    },
    {
      id: "sis-teoria-satir-colaborativa-e21",
      difficulty: "dificil",
      question: "Virginia Satir contrastava o 'Modelo Hierárquico de Ameaça e Recompensa' com o 'Modelo da Semente' (Seed Model / Modelo de Crescimento). Qual pressuposto epistemológico define o Modelo da Semente?",
      options: [
        "Todo ser humano traz recursos internos de crescimento e autovalorização, e a terapia cria condições férteis para desabrocharem.",
        "Pessoas nascem estruturalmente deficitárias e dependem de um especialista externo que corrija falhas por obediência.",
        "Sistemas familiares são máquinas cibernéticas fechadas cujos desvios devem ser calibrados por comandos diretivos precisos.",
        "O crescimento humano restringe-se à infância precoce, cabendo à clínica adulta apenas gerenciar sintomas crônicos."
      ],
      correctIndex: 0,
      explanation: "No Modelo da Semente (Satir et al., 1991), oposto ao modelo hierárquico de controle ('alguém superior conserta alguém defeituoso'), o clínico confia na potencialidade orgânica de crescimento de cada pessoa, nutrindo consciência, autoestima e escolhas congruentes."
    },
    {
      id: "sis-teoria-satir-colaborativa-e22",
      difficulty: "dificil",
      question: "Na Terapia Simbólico-Experiencial de Carl Whitaker (Napier & Whitaker, 1978), como ele interpretava o chamado 'voo para a saúde' (flight into health) quando uma família anuncia melhora abrupta logo após uma sessão intensa?",
      options: [
        "Como comprovação definitiva de mudança estrutural profunda que autoriza o encerramento imediato do processo.",
        "Como possível recuo defensivo diante da ansiedade da mudança real, que exige exploração cuidadosa antes de encerrar.",
        "Como efeito esperado das tarefas comportamentais da primeira sessão que deve ser celebrado sem questionamentos.",
        "Como indicador de falha absoluta do vínculo terapêutico que obriga o encaminhamento imediato a outra abordagem."
      ],
      correctIndex: 1,
      explanation: "Whitaker (Napier & Whitaker, 1978; Whitaker & Keith, 1981) observou que famílias frequentemente declaram 'estamos curados!' justamente quando a terapia começa a tocar camadas profundas de intimidade e diferenciação. Cabe ao clínico acolher o alívio sem se deixar seduzir pelo encerramento prematuro."
    },
    {
      id: "sis-teoria-satir-colaborativa-e23",
      difficulty: "dificil",
      question: "Embora Carl Whitaker seja célebre por sua afirmação provocativa de ser 'ateórico' na sala de atendimento, qual era o sentido rigoroso dessa postura em sua prática clínica?",
      options: [
        "Rejeitar completamente qualquer estudo clínico ou supervisão, atuando por improviso impulsivo sem ética profissional.",
        "Adotar apenas a teoria comportamental clássica e recusar todos os conceitos sistêmicos sobre família e ciclos vitais.",
        "Estudar profundamente a clínica, mas deixar a teoria em segundo plano na sessão para priorizar o encontro humano espontâneo.",
        "Proibir que coterapeutas discutissem hipóteses clínicas após as sessões para preservar a neutralidade absoluta."
      ],
      correctIndex: 2,
      explanation: "Whitaker (Whitaker & Bumberry, 1988) dizia que a teoria é vital para formar o clínico e refletir fora da sala, mas pode virar armadura defensiva dentro da sessão se o terapeuta escutar apenas seus manuais em vez de estar inteiramente presente diante da família viva."
    },
    {
      id: "sis-teoria-satir-colaborativa-e24",
      difficulty: "dificil",
      question: "Na prática de coterapia de Carl Whitaker e David Keith (1981), qual risco sistêmico grave ocorre quando a dupla de terapeutas evita discordar abertamente entre si ou passa a competir pelo controle da sessão?",
      options: [
        "Os coterapeutas reduzem a duração da terapia pela metade ao oferecerem uma imagem perfeitamente unificada à família.",
        "A família desenvolve automaticamente diferenciação elevada do self ao observar dois adultos sem conflitos explícitos.",
        "A coterapia transforma-se em equipe reflexiva colaborativa, aumentando a horizontalidade democrática do atendimento.",
        "A dupla reproduz a rigidez ou a cisão do próprio casal familiar, perdendo sua função de modelo vivo e suporte mútuo."
      ],
      correctIndex: 3,
      explanation: "Whitaker e Keith (1981) salientaram que a coterapia exige vínculo maduro e transparente entre os profissionais: discordar respeitosamente diante da família modela que diferenças não destroem uma parceria, ao passo que competição oculta ou fusão rígida espelham a patologia do sistema."
    },
    {
      id: "sis-teoria-satir-colaborativa-e25",
      difficulty: "dificil",
      question: "Na obra de Carl Whitaker ('The Family Crucible', com Augustus Napier, 1978), como se articulam a necessidade de pertencimento familiar e a busca de individuação dos membros?",
      options: [
        "São polos dialéticos interdependentes: é o pertencimento seguro e vivo que sustenta a coragem de diferenciar-se sem ruptura.",
        "São forças incompatíveis que obrigam os filhos adultos a romperem laços afetivos com os pais para conquistar identidade.",
        "O pertencimento deve prevalecer integralmente sobre a autonomia até que a família alcance estabilidade homeostática total.",
        "A individuação ocorre exclusivamente por meio de psicoterapia individual isolada, sendo bloqueada por sessões familiares."
      ],
      correctIndex: 0,
      explanation: "Napier e Whitaker (1978) mostraram que famílias sintomáticas confundem intimidade com fusão e autonomia com abandono. Na terapia simbólico-experiencial, pertencer plenamente e separar-se como indivíduo autêntico fortalecem-se mutuamente em uma dança contínua."
    },
    {
      id: "sis-teoria-satir-colaborativa-e26",
      difficulty: "dificil",
      question: "Ao comparar o estilo clínico de Virginia Satir e o de Carl Whitaker dentro da Terapia Familiar Experiencial, qual contraste descreve com precisão suas especificidades?",
      options: [
        "Satir evitava envolvimento afetivo usando mapas rígidos; Whitaker utilizava apenas protocolos estruturados de comunicação.",
        "Satir privilegia calor acolhedor, validação estruturada e técnicas como Iceberg/Escultura; Whitaker usa provocação lúdica, absurdo e coterapia.",
        "Satir trabalhava apenas com indivíduos adultos em grupo; Whitaker atendia exclusivamente casais sem a presença dos filhos.",
        "Ambos pertenciam à Cibernética de 2ª Ordem construcionista e rejeitavam a relevância da experiência emocional na mudança."
      ],
      correctIndex: 1,
      explanation: "Ambos são pilares da vertente experiencial centrada no encontro vivo e no crescimento (e não na mera técnica), mas diferem no estilo: Satir (1991) atua com calor maternal, clareza comunicacional e mapas como Iceberg e Escultura; Whitaker (1988) opera pela espontaneidade provocativa, humor simbólico e coterapia."
    }
  ]);

  // =========================================================================
  // 3. EFT (SUE JOHNSON) & TERAPIA COLABORATIVA/REFLEXIVA (32 perguntas: 11F / 11M / 10D)
  // =========================================================================
  add("sis-teoria-eft-colaborativa", [
    {
      id: "sis-teoria-eft-colaborativa-e01",
      difficulty: "facil",
      question: "Na Terapia Focada nas Emoções (EFT) de Sue Johnson (2008, 2020), como a teoria do apego adulto redefine a noção cultural de 'dependência' entre parceiros amorosos?",
      options: [
        "Propõe o conceito de 'dependência eficaz': apoiar-se em um porto seguro fortalece autonomia, coragem e resiliência.",
        "Sustenta que a maturidade conjugal exige autossuficiência emocional absoluta, patologizando qualquer necessidade de apego.",
        "Define a dependência emocional como déficit infantil de diferenciação que deve ser extinto antes da intimidade adulta.",
        "Restringe as necessidades de apego exclusivamente à relação pais-bebê, considerando-as irrelevantes após a adolescência."
      ],
      correctIndex: 0,
      explanation: "Baseada em John Bowlby ('do berço ao túmulo'), Sue Johnson (2008, 2020) desconstruiu o mito patologizante da 'codependência' ao formular a 'dependência eficaz' (effective dependency): sentir-se emocionalmente seguro em um vínculo confiável amplia a autonomia e a capacidade exploratória de cada parceiro."
    },
    {
      id: "sis-teoria-eft-colaborativa-e02",
      difficulty: "facil",
      question: "No vocabulário do apego adulto incorporado por Sue Johnson à EFT, qual dupla função o parceiro seguro desempenha na regulação emocional do outro?",
      options: [
        "Atua como avaliador objetivo de erros cognitivos e como gestor executivo das regras domésticas cotidianas.",
        "Funciona como 'porto seguro' (acolhimento na angústia) e como 'base segura' (impulso confiante para explorar o mundo).",
        "Atua como espelho neutro distante que devolve interpretações sem manifestar envolvimento afetivo próprio.",
        "Funciona como barreira rígida contra emoções primárias, mantendo a relação estabilizada por meio de racionalidade."
      ],
      correctIndex: 1,
      explanation: "Inspirada em Bowlby e Ainsworth, Sue Johnson (2019, 2020) destaca que relações adultas seguras oferecem um porto seguro (safe haven) onde se busca conforto diante de medo ou dor, e uma base segura (secure base) a partir da qual cada pessoa se arrisca e cresce no mundo."
    },
    {
      id: "sis-teoria-eft-colaborativa-e03",
      difficulty: "facil",
      question: "Na EFT de Sue Johnson, quando a percepção de desconexão ameaça o vínculo conjugal, como se diferenciam as estratégias de apego do parceiro ansioso e do parceiro evitativo?",
      options: [
        "O ansioso busca isolamento prolongado em silêncio; o evitativo aumenta cobranças verbais e protestos intensos.",
        "Ambos reagem de maneira idêntica suspendendo qualquer sinal emocional até restaurar o equilíbrio fisiológico.",
        "O ansioso tende a estratégias hiperativadoras (protesto e perseguição); o evitativo, a estratégias desativadoras (retração).",
        "O ansioso utiliza apenas emoções primárias claras; o evitativo expressa exclusivamente raiva explosiva direta."
      ],
      correctIndex: 2,
      explanation: "Mikulincer e Shaver, integrados por Sue Johnson (2019, 2020), mostram que diante do alarme de apego o polo ansioso hiperativa o sistema (cobrando, criticando, perseguindo contato), enquanto o polo evitativo o desativa (retraindo-se, racionalizando ou silenciando para não ser rejeitado)."
    },
    {
      id: "sis-teoria-eft-colaborativa-e04",
      difficulty: "facil",
      question: "Em uma sessão de EFT, um cônjuge grita indignado: 'Você só pensa no trabalho, eu nunca sou prioridade aqui!'. Como Sue Johnson classifica essa raiva acusatória inicial frente ao medo de abandono subjacente?",
      options: [
        "Como emoção primária adaptativa que deve ser amplificada sem investigar camadas afetivas mais vulneráveis.",
        "Como expressão de apego seguro maduro, pois comunica diretamente o desejo de proximidade sem defensividade.",
        "Como distorção cognitiva puramente racional que exige debate lógico de evidências antes de acolher a dor.",
        "Como emoção secundária reativa que encobre e protege uma emoção primária vulnerável de solidão e medo."
      ],
      correctIndex: 3,
      explanation: "Na EFT (Johnson, 2020), a raiva crítica e defensiva atua como emoção secundária de superfície — um protesto desajeitado que mascara a emoção primária mais terna e assustadora ('tenho medo de não importar para você e ficar sozinho')."
    },
    {
      id: "sis-teoria-eft-colaborativa-e05",
      difficulty: "facil",
      question: "Na EFT de Sue Johnson (2008), como se denomina o ciclo negativo em que ambos os parceiros já se esgotaram de lutar, recuam em silêncio frio e vivem como 'colegas de quarto' distantes?",
      options: [
        "'Congelar e Fugir' (Freeze and Flee), padrão de retraimento mútuo que costuma surgir após o esgotamento do perseguidor.",
        "'Encontre o Vilão' (Find the Bad Guy), escalada simétrica de acusações mútuas voltadas à autoproteção imediata.",
        "'Polca do Protesto' (Protest Polka), padrão complementar clássico entre um parceiro que cobra e outro que se afasta.",
        "'Abrandamento do Perseguidor' (Blamer Softening), evento de mudança em que o pedido vulnerável substitui o ataque."
      ],
      correctIndex: 0,
      explanation: "Em 'Hold Me Tight' (Johnson, 2008), 'Congelar e Fugir' (Freeze and Flee) descreve o retraimento bilateral quando o perseguidor, ferido e desesperançoso, desiste de protestar (burnout), criando um silêncio gélido que exige delicada reativação segura na EFT."
    },
    {
      id: "sis-teoria-eft-colaborativa-e06",
      difficulty: "facil",
      question: "Na Terapia Colaborativa de Harlene Anderson e Harry Goolishian (1988, 1997), como a linguagem é concebida no processo psicoterapêutico?",
      options: [
        "Como simples código neutro que descreve objetivamente patologias estruturais pré-existentes no sistema familiar.",
        "Como meio gerador e constitutivo de significados, realidades relacionais e novas possibilidades de ação no diálogo.",
        "Como barreira defensiva racional que deve ser contornada por dramatizações silenciosas e técnicas corporais.",
        "Como instrumento diretivo pelo qual o terapeuta especialista corrige narrativas errôneas trazidas pela família."
      ],
      correctIndex: 1,
      explanation: "Ancorada no construcionismo social e na hermenêutica filosófica, a Terapia Colaborativa (Anderson & Goolishian, 1988; Anderson, 1997) entende a linguagem não como espelho passivo de fatos fixos, mas como espaço vivo no qual problemas ganham forma e podem se dissolver."
    },
    {
      id: "sis-teoria-eft-colaborativa-e07",
      difficulty: "facil",
      question: "Na Terapia Colaborativa de Harlene Anderson (1997, 2007), qual metáfora descreve o modo ético e relacional como o terapeuta acolhe o cliente na conversa clínica?",
      options: [
        "A metáfora do cirurgião sistêmico, que diagnostica a estrutura oculta e intervém com precisão técnica externa.",
        "A metáfora do treinador esportivo, que prescreve rotinas semanais padronizadas e monitora metas numéricas.",
        "A metáfora da hospitalidade (anfitrião e convidado), criando espaço seguro, aberto e respeitoso para o diálogo mútuo.",
        "A metáfora do arqueólogo analítico, que escava traumas infantis ocultos para revelar a verdade inconsciente."
      ],
      correctIndex: 2,
      explanation: "Harlene Anderson (1997, 2007) utiliza a metáfora de anfitrião e convidado: o terapeuta é simultaneamente anfitrião do espaço conversacional acolhedor e convidado respeitoso que entra temporariamente na história e no mundo de significados do cliente."
    },
    {
      id: "sis-teoria-eft-colaborativa-e08",
      difficulty: "facil",
      question: "Na abordagem da Equipe Reflexiva de Tom Andersen (1987, 1996), qual mudança concreta no uso do espelho unidirecional inaugurou os Processos Reflexivos na Noruega?",
      options: [
        "A equipe passou a gravar laudos escritos secretos entregues ao terapeuta somente após a saída definitiva da família.",
        "A família passou a responder a um questionário fechado antes de ouvir o parecer diagnóstico unânime da equipe.",
        "O espelho foi mantido fechado para impedir que as reações emocionais da família contaminassem a discussão técnica.",
        "As luzes e o som foram invertidos para que a família ouvisse a equipe conversar livremente e depois comentasse essas ideias."
      ],
      correctIndex: 3,
      explanation: "Tom Andersen (1987, 1996), em Tromsø, narrou o momento fundador em que sua equipe decidiu inverter luzes e microfones do espelho unidirecional (ou entrar na sala), permitindo que a família testemunhasse as reflexões da equipe e retomasse a palavra como autora final."
    },
    {
      id: "sis-teoria-eft-colaborativa-e09",
      difficulty: "facil",
      question: "Na Terapia Colaborativa de Harlene Anderson (1997), como se caracterizam as chamadas 'perguntas conversacionais' formuladas durante a entrevista?",
      options: [
        "Nascem organicamente de dentro do diálogo local e da curiosidade genuína, sem seguir um roteiro técnico pré-fabricado.",
        "Seguem uma sequência fixa padronizada de perguntas circulares preparadas pela equipe antes de conhecer a família.",
        "São perguntas fechadas de verificação diagnóstica voltadas a confirmar hipóteses teóricas prévias do clínico.",
        "São perguntas retóricas estratégicas destinadas a induzir o cliente a concordar com a interpretação do especialista."
      ],
      correctIndex: 0,
      explanation: "Para Anderson (1997), perguntas conversacionais brotam da escuta atenta do que acabou de ser dito, buscando compreender melhor o universo de sentidos do cliente — em contraste com perguntas técnicas formuladas para testar hipóteses ou conduzir a uma resposta já sabida."
    },
    {
      id: "sis-teoria-eft-colaborativa-e10",
      difficulty: "facil",
      question: "Na prática da Equipe Reflexiva de Tom Andersen (1996), por que a alternância entre momentos de 'falar' e momentos de 'escutar' é considerada transformadora para a família?",
      options: [
        "Porque obriga os membros mais falantes a permanecerem calados enquanto os especialistas definem as regras corretas.",
        "Porque ouvir calmamente outras perspectivas sem precisar se defender estimula diálogos internos e novas possibilidades.",
        "Porque reduz o tempo total das sessões ao eliminar a necessidade de ouvir todos os integrantes da família presente.",
        "Porque cria pressão competitiva entre os familiares para convencer a equipe de quem detém a versão verdadeira."
      ],
      correctIndex: 1,
      explanation: "Tom Andersen (1996) observou que, quando alguém escuta a equipe refletir sem a obrigação imediata de rebater ou justificar-se, ativa um rico diálogo interno em ritmo mais lento, abrindo brechas para repensar impasses cristalizados."
    },
    {
      id: "sis-teoria-eft-colaborativa-e11",
      difficulty: "facil",
      question: "Na EFT (Sue Johnson, 2019, 2020), a estrutura clínica das sessões é orientada por cinco movimentos sequenciais conhecidos como 'O Tango da EFT'. Qual é o primeiro movimento desse Tango?",
      options: [
        "Prescrever tarefas comportamentais semanais para aumentar a proporção de interações positivas em casa.",
        "Confrontar diretamente o parceiro distanciador até que ele reconheça sua culpa pelo esfriamento afetivo.",
        "Espelhar e rastrear o processo presente, nomeando o padrão interacional e o lugar de cada parceiro na dança.",
        "Encerrar o processo relacional elaborando o genograma de três gerações para localizar cortes emocionais."
      ],
      correctIndex: 2,
      explanation: "Os 5 Movimentos do Tango da EFT (Johnson, 2019, 2020) são: (1) espelhar o processo presente; (2) montar e aprofundar a emoção; (3) coreografar encontros engajados (enactments); (4) processar o encontro; e (5) integrar e validar o novo passo."
    },
    {
      id: "sis-teoria-eft-colaborativa-e12",
      difficulty: "medio",
      question: "No Movimento 2 do Tango da EFT ('Montar e Aprofundar a Emoção'), quais elementos Sue Johnson (2020) costuma articular para ajudar um parceiro a acessar sua emoção primária de apego?",
      options: [
        "Análise lógica de custos e benefícios, registro de pensamentos automáticos e disputa empírica de crenças.",
        "Gatilho relacional, percepção/significado imediato, resposta corporal sentida, emoção nuclear e tendência de ação.",
        "Escala numérica de 0 a 10, busca de exceções semanais, pausa reflexiva e entrega de elogios indiretos.",
        "Mapeamento estrutural das fronteiras, desequilibração tática de poder e prescrição de ritual em dias pares."
      ],
      correctIndex: 1,
      explanation: "Ao 'montar a emoção' (assembling emotion; Johnson, 2019, 2020), o clínico EFT integra os elementos experienciais no presente: gatilho (cue), reação corporal, significado atribuído ao vínculo, emoção primária vulnerável e impulso de ação (atacar ou fugir)."
    },
    {
      id: "sis-teoria-eft-colaborativa-e13",
      difficulty: "medio",
      question: "No Estágio 2 da EFT (Sue Johnson, 2020), por que o 'reengajamento do distanciador' (withdrawer re-engagement) geralmente precisa consolidar-se ANTES do 'abrandamento do perseguidor' (blamer softening)?",
      options: [
        "Porque o parceiro perseguidor só consegue arriscar-se a pedir cuidado com vulnerabilidade se sentir o distanciador presente e acessível.",
        "Porque a EFT considera o distanciador o principal causador da crise conjugal, devendo mudar primeiro por justiça ética.",
        "Porque o perseguidor não vivencia emoções primárias de medo até que o distanciador conclua todas as sessões individuais.",
        "Porque o protocolo da EFT proíbe o terapeuta de validar a dor do perseguidor durante toda a primeira metade da terapia."
      ],
      correctIndex: 0,
      explanation: "Pesquisas de processo da EFT (Johnson, 2020) demonstram a lógica relacional dessa sequência: pedir acolhimento de coração aberto (abrandamento) é apavorante para o perseguidor se o outro ainda estiver escondido atrás de um muro; quando o distanciador se reengaja e mostra presença, cria-se segurança para o abrandamento."
    },
    {
      id: "sis-teoria-eft-colaborativa-e14",
      difficulty: "medio",
      question: "Durante uma sessão de EFT, o terapeuta percebe os olhos de um marido marejarem enquanto ele fala de 'nunca acertar' com a esposa e diz com voz baixa: 'Quando ela levanta a voz, parece que bate uma sensação pesada no peito de que você já falhou de novo e só quer sumir para não piorar — é por aí?'. Qual microintervenção da EFT é exemplificada?",
      options: [
        "Prescrição paradoxal da retirada, incentivando o marido a isolar-se mais vezes durante a semana.",
        "Interpretação transferencial clássica, atribuindo a dor conjugal diretamente à figura materna da infância.",
        "Conjectura empática (empathic conjecture), oferecendo tentativamente um passo à frente na emoção primária implícita.",
        "Confrontação diretiva, exigindo que o marido assuma imediatamente a responsabilidade pela frieza no casamento."
      ],
      correctIndex: 2,
      explanation: "A conjectura empática (empathic conjecture; Johnson, 2020) é uma hipótese experiencial suave, formulada a partir de pistas corporais e relacionais e sempre checada com o cliente ('é por aí?'), ajudando-o a dar palavras a emoções primárias ainda pouco articuladas."
    },
    {
      id: "sis-teoria-eft-colaborativa-e15",
      difficulty: "medio",
      question: "Na EFT de Sue Johnson, qual é o papel específico do Passo 6 (no Estágio 2) — 'Promover a aceitação da nova experiência emocional do parceiro e de novos modos de interação'?",
      options: [
        "Treinar ambos os parceiros a resolverem disputas financeiras e domésticas antes de explorarem o apego.",
        "Aplicar uma escala objetiva para verificar se ambos os cônjuges já atingiram a eliminação total de conflitos.",
        "Substituir as sessões conjuntas por encontros separados com foco na diferenciação diante das famílias de origem.",
        "Ajudar o parceiro que escuta a absorver e validar a vulnerabilidade recém-expressa pelo outro sem reagir defensivamente."
      ],
      correctIndex: 3,
      explanation: "Na EFT (Johnson, 2020), não basta que um parceiro expresse uma emoção primária (Passo 5): o Passo 6 dedica-se ao parceiro ouvinte, ajudando-o a superar descrença ou medo para acolher e legitimar a nova vulnerabilidade do outro, preparando o terreno para o pedido direto de necessidades no Passo 7."
    },
    {
      id: "sis-teoria-eft-colaborativa-e16",
      difficulty: "medio",
      question: "Na Terapia Colaborativa de Harlene Anderson (1997, 2007), o que significa o princípio de 'ser público' (being public) na postura do terapeuta?",
      options: [
        "Compartilhar de modo transparente e respeitoso os pensamentos e indagações internas do clínico, sem agendas ocultas.",
        "Divulgar relatos detalhados dos casos clínicos em reuniões abertas à comunidade para democratizar o saber psicológico.",
        "Relatar toda a biografia íntima e os problemas pessoais do terapeuta para criar amizade simétrica com o cliente.",
        "Redigir laudos psicológicos públicos disponíveis a todos os familiares envolvidos para eliminar o sigilo profissional."
      ],
      correctIndex: 0,
      explanation: "'Ser público' (being public; Anderson, 1997, 2007) significa tornar transparentes ao cliente as ideias, impressões e reflexões silenciosas do terapeuta — oferecidas tentativamente e abertas a questionamento —, rompendo com a opacidade hierárquica das interpretações ocultas."
    },
    {
      id: "sis-teoria-eft-colaborativa-e17",
      difficulty: "medio",
      question: "Harlene Anderson e Harry Goolishian (1988) descreveram o diálogo terapêutico como um espaço onde emerge 'o ainda não dito' (the not-yet-said). Qual sentido epistemológico tem essa expressão?",
      options: [
        "Refere-se a segredos familiares ocultos que o terapeuta precisa descobrir por meio de perguntas investigativas diretas.",
        "Refere-se a novos sentidos e possibilidades que ainda não existiam prontos e são co-criados na conversação aberta.",
        "Refere-se ao conteúdo reprimido no inconsciente estrutural que só emerge por meio da interpretação dos sonhos.",
        "Refere-se às regras implícitas das fronteiras familiares que precisam ser mapeadas no diagrama estrutural inicial."
      ],
      correctIndex: 1,
      explanation: "Diferente do modelo arqueológico ('escavar algo oculto e pronto lá dentro'), Anderson e Goolishian (1988; Anderson, 1997) afirmam que 'o ainda não dito' nasce no próprio processo dialógico: ao conversar sem pré-julgamentos, cliente e terapeuta geram compreensões verdadeiramente novas."
    },
    {
      id: "sis-teoria-eft-colaborativa-e18",
      difficulty: "medio",
      question: "Na Equipe Reflexiva de Tom Andersen (1996), qual lógica relacional ('e... e' / both-and versus 'ou... ou' / either-or) orienta as conversas oferecidas diante da família?",
      options: [
        "A lógica 'ou... ou', definindo qual cônjuge está certo para encerrar rapidamente a ambiguidade do conflito.",
        "A lógica diagnóstica linear, elegendo uma hipótese única consensual para orientar a prescrição final da equipe.",
        "A lógica 'e... e' (múltiplas versões), oferecendo diferentes olhares coexistentes sem invalidar a perspectiva de ninguém.",
        "A lógica paradoxal estrita, conotando o sintoma em segredo para provocar rebeldia construtiva nos familiares."
      ],
      correctIndex: 2,
      explanation: "Tom Andersen (1996) enfatizava a postura 'both-and' (múltiplas descrições coexistentes em vez de 'certo ou errado'): ouvir membros da equipe apresentarem nuances diferentes de forma respeitosa amplia a liberdade da família para construir sua própria saída."
    },
    {
      id: "sis-teoria-eft-colaborativa-e19",
      difficulty: "medio",
      question: "Na Terapia Colaborativa (Anderson, 1997), o que caracteriza a 'transformação mútua' no encontro entre terapeuta e cliente?",
      options: [
        "O cliente abandona seus valores pessoais para adotar gradualmente a visão de mundo teórica do profissional.",
        "A relação terapêutica transforma-se em vínculo social recíproco fora do consultório após a terceira consulta.",
        "O terapeuta permanece imutável e protegido como perito neutro enquanto apenas o cliente atravessa mudanças.",
        "Ambos — cliente e terapeuta — são tocados, aprendem e transformam suas compreensões ao longo do diálogo vivo."
      ],
      correctIndex: 3,
      explanation: "Para Harlene Anderson (1997, 2007), um diálogo genuíno é sempre bidirecional: estar verdadeiramente aberto ao outro implica a disposição do terapeuta de rever suas pré-compreensões e ser transformado pelo encontro, sem perder a responsabilidade ética profissional."
    },
    {
      id: "sis-teoria-eft-colaborativa-e20",
      difficulty: "medio",
      question: "Na prática clínica da EFT, qual é o objetivo da técnica experiencial de 'aprofundamento' (heightening) aplicada por Sue Johnson (2020) em momentos-chave da sessão?",
      options: [
        "Intensificar e manter em foco uma emoção primária ou necessidade de apego recém-tocada para que ganhe força transformadora.",
        "Elevar o volume da discussão entre o casal para observar ao vivo o pico dos comportamentos de crítica e desprezo.",
        "Aumentar o ritmo intelectual da entrevista com várias perguntas rápidas para impedir o silêncio emocional na sala.",
        "Intensificar a hierarquia parental por meio do rearranjo espacial das cadeiras e da demarcação de fronteiras."
      ],
      correctIndex: 0,
      explanation: "O aprofundamento (heightening; Johnson, 2020) usa repetição, metáforas vivas, ritmo lento e voz suave (RISSSC) para impedir que o cliente fuja rapidamente para a racionalização, permitindo que a emoção primária cristalize-se e impulsione novas interações de apego."
    },
    {
      id: "sis-teoria-eft-colaborativa-e21",
      difficulty: "medio",
      question: "Como se diferenciam a equipe observadora clássica da Escola de Milão (Selvini Palazzoli et al., 1980) e a Equipe Reflexiva de Tom Andersen (1987, 1996)?",
      options: [
        "Ambas permanecem ocultas atrás do espelho e entregam mensagens paradoxais fechadas sem espaço para réplica da família.",
        "A de Milão deliberava oculta atrás do espelho entregando uma intervenção final; a de Andersen dialoga aberta e tentativamente diante da família.",
        "A de Andersen aplica prescrições invariáveis idênticas para todos os casos; a de Milão usa exclusivamente conversas abertas.",
        "A de Milão recusava o uso de espelhos unidirecionais; a de Andersen introduziu o espelho para aumentar a autoridade clínica."
      ],
      correctIndex: 1,
      explanation: "A Equipe Reflexiva de Tom Andersen (1987, 1996) nasceu precisamente como evolução ética e pós-moderna frente ao formato secreto atrás do espelho da Escola de Milão: aboliu o mistério hierárquico, compartilhou as reflexões ao vivo e devolveu à família a escolha do que acolher."
    },
    {
      id: "sis-teoria-eft-colaborativa-e22",
      difficulty: "medio",
      question: "No Movimento 4 do Tango da EFT ('Processar o Encontro'), logo após um parceiro expressar sua vulnerabilidade diretamente ao outro em um enactment, o que o terapeuta faz a seguir?",
      options: [
        "Encerra imediatamente a sessão sem comentários para preservar o impacto emocional intacto até a semana seguinte.",
        "Pede que o casal anote metas pragmáticas de divisão de tarefas domésticas aproveitando o clima mais calmo.",
        "Explora com quem falou como foi arriscar-se e com quem ouviu o que aconteceu internamente ao receber aquela mensagem.",
        "Aplica um questionário de avaliação de satisfação conjugal para mensurar estatisticamente a eficácia do enactment."
      ],
      correctIndex: 2,
      explanation: "No Movimento 4 do Tango da EFT (Johnson, 2019, 2020), processar o encontro é vital: o clínico checa a vivência de ambos (tanto de quem se abriu quanto de quem recebeu), maneja eventuais medos ou bloqueios que surjam e ajuda a consolidar o novo sinal de segurança."
    },
    {
      id: "sis-teoria-eft-colaborativa-e23",
      difficulty: "dificil",
      question: "No Modelo de Resolução de Feridas de Apego (AIRM — Attachment Injury Resolution Model) da EFT (Makinen & Johnson, 2006; Johnson, 2020), qual etapa é decisiva para que o parceiro ferido consiga iniciar a reconstrução da confiança?",
      options: [
        "O parceiro ferido precisa declarar perdão verbal imediato para aliviar a culpa defensiva do parceiro ofensor.",
        "O casal deve evitar revisitar o episódio doloroso e concentrar-se exclusivamente em eventos positivos recentes.",
        "O terapeuta deve dividir igualmente a responsabilidade pela ferida para neutralizar a sensação de assimetria.",
        "O parceiro que feriu precisa reconhecer sua responsabilidade sem defensividade, acolher a dor causada e oferecer conforto presente."
      ],
      correctIndex: 3,
      explanation: "No protocolo AIRM da EFT (Makinen & Johnson, 2006; Johnson, 2020), a ferida de apego só cicatriza quando o parceiro ofensor escuta o impacto do abandono/traição sem se justificar, expressa remorso genuíno e responde de modo acessível ao pedido de conforto do parceiro ferido, criando nova narrativa de reparação."
    },
    {
      id: "sis-teoria-eft-colaborativa-e24",
      difficulty: "dificil",
      question: "Nos últimos anos, Sue Johnson expandiu a EFT para além dos casais, sistematizando a EFIT (Individual) e a EFFT (Famílias) em 'Attachment Theory in Practice' (2019). Qual elemento unifica as três modalidades?",
      options: [
        "O uso da ciência do apego e dos 5 Movimentos do Tango para transformar modelos operativos de self e outro via emoção corretiva.",
        "A aplicação exclusiva de entrevistas individuais breves substituindo definitivamente sessões conjuntas com casais ou famílias.",
        "O abandono das emoções primárias na modalidade individual em favor de protocolos puramente cognitivos de debate lógico.",
        "A exigência de manter uma equipe reflexiva atrás do espelho em todos os atendimentos individuais, conjugais e familiares."
      ],
      correctIndex: 0,
      explanation: "Em 'Attachment Theory in Practice' (2019), Sue Johnson demonstrou que EFCT (casais), EFFT (famílias) e EFIT (indivíduos) partilham o mesmo mapa do apego, os 3 estágios e o Tango — trabalhando encontros emocionais tanto com parceiros/familiares reais quanto com figuras internas ou partes do self."
    },
    {
      id: "sis-teoria-eft-colaborativa-e25",
      difficulty: "dificil",
      question: "Na fundamentação filosófica da Terapia Colaborativa (Anderson, 1997, 2007), qual contribuição da hermenêutica de Hans-Georg Gadamer e do dialogismo de Mikhail Bakhtin sustenta a postura do não-saber?",
      options: [
        "A ideia de que existe uma interpretação única e objetiva do texto familiar que apenas o perito treinado consegue extrair.",
        "A compreensão de que o sentido é sempre relacional, polifônico e inacabado, exigindo abertura humilde à voz singular do outro.",
        "A tese de que a linguagem humana mascara mecanismos biológicos universais de apego imunes ao contexto histórico e cultural.",
        "A defesa de que o silêncio abstinente absoluto do terapeuta é a única via legítima para produzir diálogo transformador."
      ],
      correctIndex: 1,
      explanation: "Harlene Anderson (1997) apoiou-se na hermenêutica filosófica (Gadamer: compreender é sempre dialogar a partir de pré-compreensões revisáveis) e em Bakhtin (polifonia e sentido co-criado entre interlocutores) para fundamentar a terapia como parceria dialógica viva e não como aplicação técnica fechada."
    },
    {
      id: "sis-teoria-eft-colaborativa-e26",
      difficulty: "dificil",
      question: "Na obra tardia de Tom Andersen (1996, 2007), ele ampliou os Processos Reflexivos atentando profundamente para o corpo, a respiração e o ritmo da fala na sessão. O que essa sensibilidade corporal sinaliza ao clínico reflexivo?",
      options: [
        "Que alterações respiratórias devem ser diagnosticadas como sintomas fisiológicos de inundação exigindo pausa de vinte minutos.",
        "Que o terapeuta deve aplicar técnicas de respiração guiada padronizadas antes de permitir qualquer reflexão da equipe.",
        "Que tensão corporal, fôlego curto ou pausas indicam o limiar do que é seguro falar ou ouvir, calibrando o ritmo do diálogo.",
        "Que a linguagem verbal é secundária diante da escultura corporal, levando Andersen a abandonar a Equipe Reflexiva."
      ],
      correctIndex: 2,
      explanation: "Nos escritos maduros de Tom Andersen (como 'Human Participating'), a atenção à respiração e à expressão corporal acompanha a delicadeza do diálogo: observar quando uma ideia 'fecha' ou 'abre' o corpo e o fôlego do cliente ajuda a manter reflexões dentro do 'adequadamente incomum'."
    },
    {
      id: "sis-teoria-eft-colaborativa-e27",
      difficulty: "dificil",
      question: "Na Terapia Colaborativa de Harlene Anderson, o que caracteriza 'viver com a incerteza' (living with uncertainty) na prática clínica cotidiana?",
      options: [
        "Hesitar cronicamente diante de situações de risco grave, recusando-se a acionar medidas de proteção ou limites éticos.",
        "Não planejar horários nem contrato de trabalho para manter total improvisação organizacional no consultório.",
        "Admitir ao cliente que a psicoterapia não possui fundamentos teóricos nem compromisso com alívio do sofrimento.",
        "Aceitar que o rumo e o desfecho da conversa emergem juntos no caminho, sem forçar conclusões ou metas pré-determinadas."
      ],
      correctIndex: 3,
      explanation: "Anderson (1997, 2007) define 'viver com a incerteza' como a coragem dialógica de confiar no processo colaborativo sem agarrar-se rigidamente a roteiros ou soluções prontas — o que jamais exclui responsabilidade ética e proteção diante de violência ou risco de vida."
    },
    {
      id: "sis-teoria-eft-colaborativa-e28",
      difficulty: "dificil",
      question: "Na EFT de Sue Johnson (2020), por que o Estágio 3 ('Consolidação e Integração' — Passos 8 e 9) reserva a resolução de problemas práticos antigos para o FINAL da terapia, e não para as primeiras sessões?",
      options: [
        "Porque, após reestruturar a segurança do apego, temas práticos deixam de disparar pânico de rejeição e tornam-se negociáveis.",
        "Porque a EFT considera que finanças, parentalidade e rotina doméstica não interferem na satisfação conjugal contemporânea.",
        "Porque o Estágio 3 substitui a teoria do apego pela prescrição paradoxal estratégica para resolver impasses pragmáticos.",
        "Porque somente após vinte sessões o casal desenvolve capacidade cognitiva suficiente para compreender acordos simples."
      ],
      correctIndex: 0,
      explanation: "Johnson (2020) observa que tentar negociar tarefas ou dinheiro no meio de um ciclo inseguro costuma fracassar porque cada desacordo dispara alarme de apego. Quando o vínculo já é seguro (após o Estágio 2), os mesmos velhos problemas práticos dissolvem-se ou são negociados com cooperação no Estágio 3."
    },
    {
      id: "sis-teoria-eft-colaborativa-e29",
      difficulty: "dificil",
      question: "Em contextos de rede pública, saúde mental comunitária ou supervisão clínica, como a Terapia Colaborativa (Anderson) e os Processos Reflexivos (Andersen) transformam o trabalho em equipe multiprofissional?",
      options: [
        "Reforçando a hierarquia entre especialistas para que apenas o chefe de equipe formule o diagnóstico fechado do usuário.",
        "Incluindo o usuário e a família como parceiros ativos nas conversas de rede, substituindo reuniões sigilosas 'sobre' eles por diálogos 'com' eles.",
        "Eliminando qualquer troca de ideias entre profissionais de diferentes áreas para preservar o sigilo individual rígido.",
        "Padronizando fluxogramas impessoais de alta rápida sem escutar as percepções singulares da rede de apoio do paciente."
      ],
      correctIndex: 1,
      explanation: "Tanto Harlene Anderson quanto Tom Andersen (e desdobramentos como o Diálogo Aberto de Jaakko Seikkula na Finlândia) revolucionaram redes institucionais sob o lema 'nada sobre nós sem nós': reuniões transparentes e reflexivas COM a família dissolvem estigmas e fortalecem corresponsabilidade."
    },
    {
      id: "sis-teoria-eft-colaborativa-e30",
      difficulty: "dificil",
      question: "Como um terapeuta EFT maneja clinicamente um parceiro distanciador que entra em 'entorpecimento' (numbness) durante a sessão, afirmando 'não sinto nada, só quero que a briga acabe'?",
      options: [
        "Pressionando-o enfaticamente a chorar na frente da parceira para provar engajamento emocional imediato.",
        "Concordando que ele é emocionalmente frio e encaminhando-o para treinamento individual de habilidades sociais.",
        "Validando o entorpecimento como proteção inteligente diante da sobrecarga e rastreando devagar o medo de falhar por baixo dele.",
        "Encerrando o atendimento de casal por considerar que a ausência de relato emocional inviabiliza a teoria do apego."
      ],
      correctIndex: 2,
      explanation: "Na EFT (Johnson, 2020), 'não sentir nada' é lido com respeito como defesa desativadora protetora frente à inundação ou sensação de inadequação ('nunca sou suficiente'). Usando RISSSC, validação e conjectura empática, o clínico desacelera e acessa com segurança o medo e a tristeza guardados sob o muro."
    },
    {
      id: "sis-teoria-eft-colaborativa-e31",
      difficulty: "dificil",
      question: "Na prática da Equipe Reflexiva (Andersen, 1996), qual erro técnico descaracteriza a proposta reflexiva e reproduz a postura hierárquica que Andersen buscava superar?",
      options: [
        "Falar em primeira pessoa sobre imagens ou sensações despertadas pelas palavras trazidas pela família na entrevista.",
        "Olhar uns para os outros na equipe durante a reflexão para não pressionar a família a responder imediatamente.",
        "Manter a reflexão breve, afirmativa e aberta a múltiplas possibilidades antes de devolver a palavra ao entrevistador.",
        "Usar a reflexão para dar sermões indiretos, corrigir o terapeuta principal ou apontar defeitos ocultos dos pais."
      ],
      correctIndex: 3,
      explanation: "Tom Andersen (1996) frisava que a Equipe Reflexiva não é tribunal nem supervisão camuflada: comentários normativos, críticas veladas aos pais ou tentativas de 'corrigir' o terapeuta rompem a segurança dialógica e reintroduzem o autoritarismo de 1ª Ordem."
    },
    {
      id: "sis-teoria-eft-colaborativa-e32",
      difficulty: "dificil",
      question: "Qual distinção epistemológica precisa diferencia o papel ativo do terapeuta na EFT (Sue Johnson) e na Terapia Colaborativa (Harlene Anderson), evitando confundi-las na prática clínica?",
      options: [
        "Na EFT o clínico adota postura não-diretiva sem estágios definidos; na Colaborativa aplica nove passos rígidos de apego.",
        "Na EFT o diálogo verbal é dispensado em favor de técnicas corporais; na Colaborativa usam-se apenas prescrições estratégicas.",
        "Ambas rejeitam qualquer pesquisa empírica de resultados, apoiando-se unicamente em intuição filosófica sem método clínico.",
        "Na EFT o clínico atua como coreógrafo experiencial guiado pelo mapa empírico do apego; na Colaborativa atua sem mapa prévio, co-construindo sentidos."
      ],
      correctIndex: 3,
      explanation: "Embora ambas sejam calorosas, respeitosas e anti-patologizantes, sua epistemologia difere: a EFT (Johnson, 2020) é respaldada por forte evidência empírica e possui mapa claro (apego adulto, 3 estágios, 9 passos, Tango), enquanto a Terapia Colaborativa (Anderson, 1997) recusa mapas prévios e confia na emergência dialógica local."
    }
  ]);

  // =========================================================================
  // 4. CONFLITOS FAMILIARES & FILHOS (20 perguntas: 7F / 7M / 6D)
  // =========================================================================
  add("sis-problema-familia", [
    {
      id: "sis-problema-familia-e01",
      difficulty: "facil",
      question: "No modelo do ciclo de vida familiar de Betty Carter e Monica McGoldrick (1995, 2011), qual tarefa evolutiva define o estágio inicial 'saindo de casa: jovens adultos solteiros'?",
      options: [
        "Realizar corte emocional definitivo com os pais para provar independência financeira e psicológica.",
        "Assumir responsabilidade emocional e financeira por si mesmo, diferenciando-se da família de origem sem romper vínculos.",
        "Formar imediatamente o subsistema parental para estabilizar a identidade adulta diante da família extensa.",
        "Transferir o papel de cuidador principal dos pais idosos para o irmão caçula antes de construir a própria carreira."
      ],
      correctIndex: 1,
      explanation: "Carter e McGoldrick (1995) e McGoldrick, Preto e Carter (2011) destacam o jovem adulto solteiro como pedra angular do ciclo vital: diferenciar o self frente à família de origem, desenvolver relações íntimas com pares e construir autonomia laboral sem fusão nem corte emocional."
    },
    {
      id: "sis-problema-familia-e02",
      difficulty: "facil",
      question: "Quando os pais trazem um menino de 8 anos à clínica dizendo 'ele é o único problema da casa, precisa consertar o comportamento dele', qual é o primeiro movimento sistêmico ético diante desse 'paciente identificado'?",
      options: [
        "Confirmar o rótulo individual e atender apenas o menino sem incluir os pais nas entrevistas clínicas.",
        "Culpar diretamente os pais pelas falhas educativas para forçar uma mudança rápida na hierarquia doméstica.",
        "Ampliar o foco do sintoma individual para o contexto relacional da família, acolhendo pais e filho sem culpabilização.",
        "Suspender a escuta da criança por considerar que apenas o relato conjugal dos adultos tem valor diagnóstico."
      ],
      correctIndex: 2,
      explanation: "Na clínica familiar sistêmica (Minuchin, 1974; Carter & McGoldrick, 1995), transformar a queixa linear ('criança-problema') em compreensão sistêmica exige acolher a dor e o esforço de todos sem culpar os genitores, convidando a família inteira a fazer parte da solução."
    },
    {
      id: "sis-problema-familia-e03",
      difficulty: "facil",
      question: "Na literatura sistêmica sobre parentalidade e limites (Minuchin, 1974; Minuchin & Fishman, 1981), como se distinguem 'limites claros e firmes' de uma postura 'autoritária rígida' na educação dos filhos?",
      options: [
        "Limites claros oferecem previsibilidade, proteção e diálogo ajustados à idade; o autoritarismo impõe controle rígido sem escuta.",
        "Limites claros eliminam qualquer assimetria geracional entre pais e filhos; o autoritarismo preserva o subsistema parental.",
        "Limites claros significam permissividade total para evitar frustrações; o autoritarismo corresponde a qualquer regra doméstica.",
        "Não há diferença estrutural entre ambos, pois toda regra definida pelos pais configura fronteira rígida de desligamento."
      ],
      correctIndex: 0,
      explanation: "Salvador Minuchin (1974) enfatizou que a hierarquia parental funcional protege a criança por meio de regras claras, previsíveis e afetivas, flexibilizando-as conforme o filho ganha autonomia — ao contrário do autoritarismo rígido ou da permissividade com fronteiras difusas."
    },
    {
      id: "sis-problema-familia-e04",
      difficulty: "facil",
      question: "No modelo expandido do ciclo vital familiar (McGoldrick, Preto & Carter, 2011), quais desafios marcam o estágio tardio ('famílias no estágio tardio da vida')?",
      options: [
        "Estabelecer pela primeira vez as regras escolares das crianças pequenas e negociar o ingresso na adolescência.",
        "Consolidar a identidade do jovem casal recém-casado e delimitar fronteiras iniciais com os sogros.",
        "Interromper toda troca intergeracional para proteger os netos contra o contato com o envelhecimento e perdas.",
        "Lidar com aposentadoria, declínio físico, perdas e abertura para um papel mais central da geração do meio com respeito."
      ],
      correctIndex: 3,
      explanation: "Carter e McGoldrick (1995, 2011) descrevem que a vida tardia exige aceitar mudanças de papéis geracionais sem infantilizar os idosos, honrando sua sabedoria, elaborando lutos de cônjuges e pares e preservando o funcionamento autônomo pelo maior tempo possível."
    },
    {
      id: "sis-problema-familia-e05",
      difficulty: "facil",
      question: "Em uma família com dois filhos em idade escolar, os pais comparam diariamente o rendimento acadêmico do caçula com o do primogênito 'exemplar'. Qual impacto sistêmico essa prática costuma produzir no subsistema fraternal?",
      options: [
        "Estimula cooperação espontânea entre irmãos e fortalece a diferenciação do self em toda a família nuclear.",
        "Intensifica rivalidade fraterna, polariza rótulos ('o inteligente' versus 'o difícil') e enfraquece a solidariedade entre irmãos.",
        "Estabelece fronteiras claras entre o subsistema parental e o subsistema fraternal sem afetar a autoestima infantil.",
        "Elimina conflitos conjugais ao canalizar a energia da casa para metas escolares objetivas e mensuráveis."
      ],
      correctIndex: 1,
      explanation: "Na leitura sistêmica do subsistema fraternal (Minuchin, 1974), comparações parentais cristalizam identidades polarizadas e alimentam competição crônica; reconhecer a singularidade de cada filho permite que o subsistema fraternal funcione como espaço cooperativo de apoio e negociação."
    },
    {
      id: "sis-problema-familia-e06",
      difficulty: "facil",
      question: "Na visão de Salvador Minuchin (1974), qual configuração ocorre na triangulação familiar conhecida como 'bode expiatório' (desvio de conflito por ataque)?",
      options: [
        "Os pais evitam conflitos conjugais unindo-se em superproteção constante em torno de uma criança vista como frágil.",
        "Um dos genitores alia-se abertamente aos avós para apoiar o cônjuge durante uma crise financeira aguda.",
        "Os pais desviam suas tensões conjugais unindo-se contra um filho rotulado como 'rebelde' ou 'impossível'.",
        "Os irmãos formam uma parceria cooperativa para dividir tarefas domésticas sem interferir na relação dos pais."
      ],
      correctIndex: 2,
      explanation: "Minuchin (1974) descreveu duas modalidades de desvio de conflito (detouring): a protetora (o casal se une para cuidar do filho frágil) e a de ataque/bode expiatório (o casal descarrega a tensão conjugal unindo-se contra o filho visto como culpado ou problemático)."
    },
    {
      id: "sis-problema-familia-e07",
      difficulty: "facil",
      question: "No estágio de 'formação do novo casal' descrito por Carter e McGoldrick (1995), qual realinhamento relacional é indispensável além da construção da intimidade a dois?",
      options: [
        "Realinhar vínculos com famílias extensas e amigos para incluir o cônjuge e formar um novo subsistema conjugal com fronteiras claras.",
        "Manter lealdade prioritária absoluta aos pais de origem, submetendo todas as decisões do novo lar à aprovação dos sogros.",
        "Romper definitivamente o convívio com amigos e familiares anteriores para garantir exclusividade simbiótica ao casamento.",
        "Adiar a definição de regras domésticas e financeiras do casal até o nascimento do primeiro filho no ciclo seguinte."
      ],
      correctIndex: 0,
      explanation: "Para Carter e McGoldrick (1995), casar-se não envolve apenas duas pessoas, mas a junção de dois sistemas familiares inteiros. Formar fronteiras claras para o novo casal exige renegociar lealdades com pais, irmãos e amigos sem fusão nem corte emocional."
    },
    {
      id: "sis-problema-familia-e08",
      difficulty: "medio",
      question: "Em uma família de três gerações que mora no mesmo terreno, sempre que a mãe impõe um limite ao filho de 7 anos, a avó materna entra na sala, desautoriza a filha na frente da criança e concede o pedido do neto. Qual dinâmica sistêmica está em curso?",
      options: [
        "Rede de apoio intergeracional funcional com fronteiras claras entre o subsistema parental e os avós.",
        "Diferenciação saudável do subsistema fraternal sustentada pela presença afetiva constante da geração mais velha.",
        "Coalizão intergeracional (avó-neto contra a mãe) que enfraquece a hierarquia e a autoridade do subsistema parental.",
        "Morfogênese normativa esperada sempre que famílias extensas coabitam durante a infância escolar dos filhos."
      ],
      correctIndex: 2,
      explanation: "Salvador Minuchin (1974) e Jay Haley destacam que coalizões intergeracionais entre avós e netos contra os pais paralisam a autoridade parental e confundem a criança. A intervenção sistêmica honra o carinho dos avós enquanto fortalece a fronteira executiva do subsistema parental."
    },
    {
      id: "sis-problema-familia-e09",
      difficulty: "medio",
      question: "Um casal diverge sobre a educação do filho de 13 anos: quanto mais o pai se torna rígido e punitivo, mais a mãe se torna permissiva e protetora para compensar; quanto mais ela protege, mais ele endurece. Como a clínica sistêmica analisa esse padrão?",
      options: [
        "Como polarização parental em escalada complementar, que enfraquece a coerência educativa e abre brechas para triangulação.",
        "Como divisão saudável e equilibrada de funções, pois o excesso de um genitor anula automaticamente o do outro.",
        "Como prova de que um dos genitores possui patologia individual grave incompatível com o exercício da parentalidade.",
        "Como processo transitório de diferenciação do self do adolescente sem relação com o alinhamento entre os pais."
      ],
      correctIndex: 0,
      explanation: "Na dinâmica sistêmica parental (Minuchin, 1974; Watzlawick et al., 1967), a polarização rígido-permissivo retroalimenta-se circularmente: cada cônjuge exagera seu polo para corrigir o outro, gerando insegurança no filho e ressentimento conjugal. O manejo exige reconstruir a equipe coparental."
    },
    {
      id: "sis-problema-familia-e10",
      difficulty: "medio",
      question: "Segundo Carter e McGoldrick (1995, 2011), por que a fase da 'família com adolescentes' frequentemente coincide com uma sobrecarga dupla conhecida como 'geração sanduíche' para os pais?",
      options: [
        "Porque os adolescentes passam a exigir sustento financeiro dos avós enquanto os pais reduzem a jornada de trabalho.",
        "Porque, ao mesmo tempo em que flexibilizam fronteiras para a autonomia dos filhos, os pais enfrentam questões de meia-idade e o cuidado dos próprios pais idosos.",
        "Porque o sistema familiar entra em fase de ninho vazio precoce antes mesmo de os filhos concluírem o ensino fundamental.",
        "Porque os irmãos mais novos assumem responsabilidades executivas sobre o cuidado dos adolescentes e dos avós."
      ],
      correctIndex: 1,
      explanation: "Carter e McGoldrick (1995, 2011) mostraram que o ciclo vital é multigeracional: enquanto os filhos adolescentes pressionam por autonomia e testam limites, os pais de meia-idade frequentemente revisitam o casamento e começam a amparar a geração idosa fragilizada."
    },
    {
      id: "sis-problema-familia-e11",
      difficulty: "medio",
      question: "Uma menina de 9 anos desenvolve crises intensas de dor de barriga e choro todas as manhãs antes da escola, coincidindo com o período em que a mãe, após ser demitida, passou a ficar sozinha e deprimida em casa. Qual hipótese sistêmica orienta melhor a avaliação?",
      options: [
        "A recusa escolar indica simulação manipulativa da criança para evitar exigências pedagógicas sem relação com o lar.",
        "O quadro comprova lesão gastrointestinal orgânica crônica imune a fatores emocionais ou relacionais da família.",
        "A menina demonstra elevada diferenciação precoce ao recusar o ambiente escolar para cuidar emocionalmente da mãe.",
        "O sintoma pode estar operando de forma leal para manter a criança perto da mãe e regular a ansiedade de separação familiar."
      ],
      correctIndex: 3,
      explanation: "Na clínica sistêmica da infância (Minuchin, 1974; Boszormenyi-Nagy, 1973), sintomas como fobia/recusa escolar e somatizações frequentemente articulam ansiedade infantil com lealdade protetora a um genitor vulnerável. Descartadas causas médicas, fortalecer a rede adulta libera a criança para retornar à escola."
    },
    {
      id: "sis-problema-familia-e12",
      difficulty: "medio",
      question: "Na terapia familiar sistêmica com crianças pequenas (6 a 10 anos), por que muitos clínicos incluem desenhos, brinquedos, histórias e metáforas na sessão conjunta em vez de conduzir apenas uma conversa verbal abstrata entre adultos?",
      options: [
        "Para manter a criança distraída num canto da sala enquanto o terapeuta conversa em sigilo apenas com o casal.",
        "Para aplicar testes projetivos normatizados obrigatórios antes de formular qualquer hipótese sobre fronteiras.",
        "Porque crianças pequenas não possuem capacidade de perceber tensões relacionais nem de expressar seus sentimentos.",
        "Para respeitar o modo de expressão infantil, incluir a criança como participante ativa e observar padrões interacionais ao vivo."
      ],
      correctIndex: 3,
      explanation: "Autores da terapia familiar com crianças (como Salvador Minuchin, Virginia Satir e Eliana Gil) destacam que integrar linguagem lúdica na sessão familiar evita silenciar a criança em discussões abstratas e permite observar ao vivo alianças, limites e cuidados entre pais e filhos."
    },
    {
      id: "sis-problema-familia-e13",
      difficulty: "medio",
      question: "Uma escola encaminha um adolescente de 14 anos com queda brusca de rendimento e conflitos com professores, mas os pais acusam a escola de perseguição enquanto a escola culpa os pais por negligência. Qual postura sistêmica desfaz esse impasse?",
      options: [
        "Tomar o partido dos pais contra a escola para fortalecer a aliança terapêutica inicial e proteger o adolescente.",
        "Adotar a visão da escola como diagnóstico objetivo e convocar os pais apenas para receberem orientações disciplinares.",
        "Abordar o sistema família-escola como parceria, reduzindo acusações mútuas e alinhando suporte concreto ao jovem.",
        "Suspender o diálogo com a escola para manter fronteiras rígidas e tratar o jovem apenas em sessões individuais."
      ],
      correctIndex: 2,
      explanation: "Na visão ecossistêmica (Carter & McGoldrick; Imber-Black; Anderson & Goolishian), conflitos escalados entre família e escola triangulam o aluno e agravam o sintoma. Promover conversas colaborativas entre pais, educadores e jovem substitui culpabilização mútua por rede protetora coerente."
    },
    {
      id: "sis-problema-familia-e14",
      difficulty: "medio",
      question: "Pais de uma adolescente de 16 anos entram em conflito contínuo sobre uso de celular, redes sociais e horários de saída noturna, oscilando entre proibições radicais e desistência total. Qual princípio sistêmico orienta a negociação de limites e autonomia nessa fase?",
      options: [
        "Construir acordos claros e graduais que combinam participação da adolescente na negociação com liderança protetora parental.",
        "Retomar o controle absoluto de todas as escolhas da jovem até os 18 anos para impedir qualquer erro ou frustração.",
        "Retirar todos os limites de horário e segurança para sinalizar confiança irrestrita e evitar escaladas simétricas.",
        "Transferir a responsabilidade de definir regras da adolescente para um irmão mais velho visando preservar o casal."
      ],
      correctIndex: 0,
      explanation: "Na transição da adolescência (Carter & McGoldrick, 1995; Minuchin, 1974), autonomia não nasce de abandono nem de sufocamento: requer renegociar regras progressivamente, ampliando voz e responsabilidade do jovem à medida que cumpre combinados dentro de fronteiras seguras sustentadas pelos pais."
    },
    {
      id: "sis-problema-familia-e15",
      difficulty: "dificil",
      question: "Na revisão multicultural do ciclo de vida familiar de Monica McGoldrick, Nydia Garcia Preto e Betty Carter (2011), por que o clínico não pode aplicar os estágios do ciclo vital como uma régua normativa rígida e universal?",
      options: [
        "Porque o conceito de ciclo vital perdeu validade clínica na psicologia contemporânea e foi abandonado pela sistêmica.",
        "Porque classe social, gênero, racismo, migração e arranjos familiares diversos (monoparentais, homoafetivos, extensos) moldam ritmos e tarefas.",
        "Porque apenas famílias nucleares tradicionais de classe média atravessam transições desenvolvimentais geradoras de estresse.",
        "Porque fatores socioculturais externos operam exclusivamente como estressores verticais sem relação com a vida cotidiana atual."
      ],
      correctIndex: 1,
      explanation: "Na obra expandida 'The Expanded Family Life Cycle' (McGoldrick, Preto & Carter, 2011), as autoras integram contexto sociocultural, pobreza, gênero, etnia, migração e diversidade de configurações familiares, alertando contra patologizar famílias que divergem do molde nuclear europeu-norte-americano."
    },
    {
      id: "sis-problema-familia-e16",
      difficulty: "dificil",
      question: "No modelo de Carter e McGoldrick (1995, 2011), qual é a diferença entre estressores horizontais 'previsíveis' (desenvolvimentais) e 'imprevisíveis' no desencadeamento de crises familiares?",
      options: [
        "Os previsíveis derivam de heranças transgeracionais dos avós; os imprevisíveis referem-se apenas a conflitos entre irmãos.",
        "Os previsíveis ocorrem apenas em famílias emaranhadas; os imprevisíveis atingem exclusivamente famílias desligadas.",
        "Ambos exigem sempre a mesma resposta de homeostase negativa para conservar intactas as regras anteriores do sistema.",
        "Os previsíveis incluem transições normativas (nascimento, adolescência); os imprevisíveis incluem eventos súbitos (morte precoce, doença crônica, desemprego)."
      ],
      correctIndex: 3,
      explanation: "Carter e McGoldrick (1995, 2011) dividem o eixo horizontal (estressores no tempo presente) em desenvolvimentais previsíveis (transições do ciclo vital) e imprevisíveis (doença grave, acidente, morte prematura, crises econômicas ou migração forçada), cujo impacto se multiplica ao cruzar com estressores verticais."
    },
    {
      id: "sis-problema-familia-e17",
      difficulty: "dificil",
      question: "Em uma família cujo filho de 12 anos apresenta agressividade intensa em casa, os pais relatam exaustão e já foram culpabilizados por profissionais anteriores. Na clínica sistêmica contemporânea, como articular responsabilidade parental sem cair em 'culpabilização dos pais' (parent-blaming)?",
      options: [
        "Isentando os pais de qualquer participação na terapia e tratando exclusivamente o temperamento biológico da criança.",
        "Demonstrando no genograma que o comportamento do filho é resultado linear e direto de falhas afetivas da mãe na primeira infância.",
        "Mantendo neutralidade silenciosa para evitar qualquer devolução sobre padrões interacionais que mantêm a agressividade.",
        "Diferenciando culpa linear (busca por vilões) de agência sistêmica (reconhecer intenções protetoras e convocar recursos dos pais para mudar o padrão)."
      ],
      correctIndex: 3,
      explanation: "A clínica sistêmica contemporânea (Minuchin; McGoldrick; White) distingue rigorosamente culpa de responsabilidade/agência: culpabilizar pais paralisa o sistema por vergonha e defesa, enquanto validar seu esforço e ampliar sua liderança interacional mobiliza proteção e mudança real."
    },
    {
      id: "sis-problema-familia-e18",
      difficulty: "dificil",
      question: "Na teoria de Murray Bowen aplicada a conflitos com filhos, um casal relata que o filho mais velho de 17 anos 'nunca deu trabalho e é independente', enquanto o caçula de 14 anos concentra todas as preocupações, crises e controles dos pais. Qual conceito explica essa assimetria marcante entre irmãos da mesma casa?",
      options: [
        "Processo de projeção familiar, pelo qual a ansiedade do casal fixa-se num filho específico dentro de um triângulo rígido.",
        "Morfogênese fraternal simétrica, pela qual os dois irmãos compartilham exatamente o mesmo nível de diferenciação.",
        "Corte emocional normativo, que protege automaticamente o primogênito de toda transmissão multigeracional da família.",
        "Fronteira externa permeável, que transfere a autoridade executiva do casal integralmente para a escola do caçula."
      ],
      correctIndex: 0,
      explanation: "Bowen (1978) demonstrou pelo 'processo de projeção familiar' que a ansiedade crônica parental raramente se distribui de modo igualitário entre os filhos: o filho mais capturado pelo triângulo conjugal (por vulnerabilidade inicial, nascimento em fase de crise ou semelhança simbólica) herda maior carga ansiosa e menor diferenciação."
    },
    {
      id: "sis-problema-familia-e19",
      difficulty: "dificil",
      question: "Um jovem adulto de 26 anos, mesmo após concluir a faculdade e conseguir um emprego estável, desenvolve crises de pânico toda vez que tenta alugar seu próprio apartamento, justamente quando o casamento dos pais atravessa forte crise silenciosa. Qual leitura do ciclo vital (Carter & McGoldrick; Haley) ilumina esse impasse?",
      options: [
        "O quadro indica exclusivamente imaturidade narcísica individual independente do contexto conjugal dos genitores.",
        "Trava na fase de lançamento dos filhos: o sintoma do jovem pode estar adiando o 'ninho vazio' que exporia a crise do casal.",
        "O jovem realiza um corte emocional precoce que impede a consolidação da hierarquia do subsistema fraternal.",
        "Trata-se de transição saudável da fase de adolescência que se resolverá espontaneamente sem abordar o subsistema conjugal."
      ],
      correctIndex: 1,
      explanation: "Jay Haley ('Leaving Home', 1980) e Carter e McGoldrick (1995) mostraram que sintomas graves no início da vida adulta frequentemente irrompem na etapa de saída de casa: permanecer sintomático e dependente protege homeostaticamente o casamento dos pais do confronto com o 'ninho vazio'."
    },
    {
      id: "sis-problema-familia-e20",
      difficulty: "dificil",
      question: "Ao conduzir terapia familiar em um caso de adoecimento crônico grave de uma criança (como diabetes tipo 1 ou doença oncológica), qual risco estrutural específico o terapeuta sistêmico deve ajudar a família a prevenir ao longo do tratamento?",
      options: [
        "Impedir que os pais acompanhem os cuidados médicos prescritos para evitar a formação de fronteiras claras.",
        "Transferir integralmente o acompanhamento hospitalar para os irmãos saudáveis visando equilibrar o subsistema fraternal.",
        "A cristalização da doença como centro único da identidade familiar, gerando fusão excessiva com o filho doente e invisibilidade dos irmãos e do casal.",
        "Orientar o casal a ocultar completamente o diagnóstico dos irmãos e avós para preservar a homeostase por meio de segredos."
      ],
      correctIndex: 2,
      explanation: "John Rolland ('Famílias, Doença e Deficiência', 1994) e Carter e McGoldrick (2011) mostram que doenças crônicas infantis exigem mobilização protetora na fase aguda, mas trazem o risco de centrar toda a família no paciente identificado — exigindo espaço protegido para o casal, os irmãos saudáveis e a autonomia possível da criança."
    }
  ]);

  // =========================================================================
  // 5. TERAPIA DE CASAL & VÍNCULO CONJUGAL (26 perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("sis-problema-casais", [
    {
      id: "sis-problema-casais-e01",
      difficulty: "facil",
      question: "Na 'Casa da Relação Sólida' de John Gottman (Gottman & Silver, 2015), o primeiro andar é chamado de 'Mapas do Amor' (Love Maps). O que esse conceito representa no cotidiano do casal?",
      options: [
        "Um contrato escrito detalhando obrigações financeiras e regras de divisão de bens antes da convivência.",
        "O histórico genealógico de relacionamentos amorosos anteriores de cada parceiro antes do casamento atual.",
        "O conhecimento continuamente atualizado sobre o mundo interno do parceiro: sonhos, medos, alegrias e estressores atuais.",
        "Um roteiro padronizado de encontros românticos semanais criado pelo terapeuta para elevar o desejo sexual."
      ],
      correctIndex: 2,
      explanation: "Nos estudos longitudinais de John Gottman (Gottman & Silver, 2015), 'Mapas do Amor' designam o espaço cognitivo e afetivo dedicado a conhecer o universo interno vivo do parceiro. Casais que atualizam esses mapas em transições (como chegada de filhos ou mudanças de trabalho) preservam amizade e resiliência frente às crises."
    },
    {
      id: "sis-problema-casais-e02",
      difficulty: "facil",
      question: "Para John Gottman (Gottman & Silver, 2015), qual é a diferença técnica decisiva entre uma 'queixa' (saudável) e a 'crítica' (o primeiro dos Quatro Cavaleiros do Apocalipse)?",
      options: [
        "A queixa foca um comportamento específico e um pedido claro; a crítica ataca o caráter ou a personalidade global do parceiro.",
        "A queixa ocorre apenas em voz baixa sem emoção; a crítica acontece sempre que um parceiro demonstra tristeza ou choro.",
        "A queixa dirige-se às famílias de origem do cônjuge; a crítica limita-se a questões financeiras ou domésticas da casa.",
        "Não há distinção funcional, pois toda expressão de insatisfação conjugal constitui o primeiro Cavaleiro do Apocalipse."
      ],
      correctIndex: 0,
      explanation: "Gottman (Gottman & Silver, 2015) enfatiza que casais felizes também fazem queixas ('fiquei preocupado quando você atrasou sem avisar; pode mandar mensagem?'), mas evitam a crítica global ao caráter ('você é egoísta e nunca pensa em mim'), que dispara imediatamente a defensividade."
    },
    {
      id: "sis-problema-casais-e03",
      difficulty: "facil",
      question: "No Método Gottman, como se definem clinicamente as 'tentativas de reparo' (repair attempts) durante uma discussão conjugal tensa?",
      options: [
        "Presentes caros oferecidos semanas depois de uma briga grave para evitar conversar sobre o assunto novamente.",
        "Intervenções formais realizadas exclusivamente pelo terapeuta para encerrar sessões em que houve gritos.",
        "Argumentos lógicos irrefutáveis que provam quem cometeu o erro inicial para encerrar o debate rapidamente.",
        "Qualquer fala ou gesto — humor leve, pedido de desculpa, toque ou pausa — destinado a frear a escalada negativa."
      ],
      correctIndex: 3,
      explanation: "John Gottman (Gottman & Silver, 2015) constatou que o sucesso ou fracasso das tentativas de reparo ('espera, comecei mal', 'estou ficando nervoso, podemos recomeçar?', um sorriso gentil) é um dos maiores diferenciais entre casais que estabilizam a briga e casais que escalam rumo à ruptura."
    },
    {
      id: "sis-problema-casais-e04",
      difficulty: "facil",
      question: "Durante uma briga, a esposa diz 'você esqueceu de pagar a conta de luz de novo' e o marido retruca imediatamente 'e você que nunca arruma a garagem? Aliás, eu trabalho o dia todo e ninguém reconhece!'. Qual Cavaleiro de Gottman aparece nessa resposta?",
      options: [
        "Obstrucionismo (stonewalling), marcado pelo congelamento fisiológico e ausência completa de resposta verbal.",
        "Defensividade, manifestada na recusa de assumir qualquer parcela de responsabilidade mediante contra-ataque e vitimização.",
        "Mapa do Amor desatualizado, caracterizado pelo desconhecimento dos estressores profissionais atuais do cônjuge.",
        "Início suave, técnica de comunicação em primeira pessoa voltada a expressar necessidades sem acusações."
      ],
      correctIndex: 1,
      explanation: "Segundo Gottman e Silver (2015), a defensividade assume duas formas clássicas — o contra-ataque acusatório e a postura de vítima inocente — e comunica implicitamente 'o problema não sou eu, é você', escalando o conflito. Seu antídoto é assumir ao menos uma pequena parte da responsabilidade."
    },
    {
      id: "sis-problema-casais-e05",
      difficulty: "facil",
      question: "No modelo observacional de John Gottman, qual andar da 'Casa da Relação Sólida' funciona como o principal antídoto preventivo contra o Cavaleiro do Desprezo?",
      options: [
        "Compartilhar Carinho e Admiração, cultivando ativamente o respeito e a expressão cotidiana de gratidão e valor pelo outro.",
        "Manter distância emocional estratégica para impedir que a convivência diária exponha defeitos pessoais do parceiro.",
        "Aplicar contratos punitivos rigorosos sempre que um dos cônjuges fizer comentários irônicos ou sarcásticos em casa.",
        "Evitar qualquer conversa sobre diferenças de opinião para sustentar uma harmonia superficial sem desacordos."
      ],
      correctIndex: 0,
      explanation: "Para Gottman (Gottman & Silver, 2015), o desprezo nasce do acúmulo de pensamentos negativos crônicos sobre o parceiro; cultivar conscientemente uma cultura de carinho, respeito e admiração ('lembro por que te escolho e valorizo o que você faz') protege o casamento contra a corrosão do desprezo."
    },
    {
      id: "sis-problema-casais-e06",
      difficulty: "facil",
      question: "Em uma sessão de terapia de casal, sempre que a parceira reclama de solidão, o parceiro cruza os braços, desvia o olhar para o chão e responde apenas com monossílabos frios. Na leitura do ciclo perseguidor–distanciador (Sue Johnson; Christensen), qual temor costuma impulsionar o recuo do distanciador?",
      options: [
        "Ausência total de vínculo afetivo e desejo consciente de humilhar a parceira observando seu sofrimento.",
        "Certeza racional de que não há nenhum problema na relação e de que a parceira exagera por manipulação.",
        "Medo intenso de falhar, ser criticado como insuficiente ou piorar ainda mais a briga se permanecer exposto.",
        "Alta diferenciação do self que permite ignorar completamente a reatividade emocional do cônjuge."
      ],
      correctIndex: 2,
      explanation: "Tanto Sue Johnson (2008, 2020) quanto Andrew Christensen mostram que o distanciador raramente se afasta por indiferença fria: sob o silêncio e o recuo frequentemente operam sensação de fracasso ('nunca faço certo'), medo de rejeição e sobrecarga emocional."
    },
    {
      id: "sis-problema-casais-e07",
      difficulty: "facil",
      question: "Ao abordar a infidelidade na clínica de casais contemporânea (Shirley Glass; Snyder, Baucom & Gordon), qual compreensão abrange corretamente o fenômeno na atualidade?",
      options: [
        "Apenas encontros sexuais físicos extraconjugais configuram quebra de confiança com impacto traumático no vínculo.",
        "Infidelidade envolve a violação do acordo de exclusividade — sexual, emocional ou digital — marcada por segredo e traição.",
        "Toda infidelidade comprova inevitavelmente o fim definitivo do amor e inviabiliza qualquer reconstrução conjugal futura.",
        "A infidelidade emocional sem contato físico não gera feridas de apego nem requer transparência no processo clínico."
      ],
      correctIndex: 1,
      explanation: "Shirley Glass ('Not Just Friends', 2003) e Snyder, Baucom e Gordon (2007) demonstram que a essência traumática da infidelidade reside no segredo, na quebra do pacto de confiança e no desvio da intimidade — abrangendo casos físicos, emocionais e digitais."
    },
    {
      id: "sis-problema-casais-e08",
      difficulty: "facil",
      question: "Na pesquisa de John Gottman ('Love Lab'), o que significa o fenômeno denominado 'início áspero' (harsh startup) nas conversas difíceis do casal?",
      options: [
        "A dificuldade natural de encontrar horários livres na agenda semanal para conversar sobre assuntos importantes.",
        "O momento final da briga em que ambos concordam em fazer uma pausa de vinte minutos para se acalmarem.",
        "A decisão de iniciar uma conversa difícil utilizando declarações em primeira pessoa sobre sentimentos e pedidos.",
        "Começar a abordagem de um conflito com crítica, sarcasmo ou acusação nos primeiros minutos, prevendo desfecho negativo."
      ],
      correctIndex: 3,
      explanation: "Gottman (Gottman & Silver, 2015) constatou que discussões que começam de forma áspera nos primeiros três minutos terminam negativamente na grande maioria das vezes (~96%), razão pela qual o 'início suave' (softened startup) é habilidade-chave no método."
    },
    {
      id: "sis-problema-casais-e09",
      difficulty: "facil",
      question: "Por que a presença de violência doméstica ativa com intimidação e medo torna contraindicada a terapia de casal conjunta tradicional segundo as diretrizes éticas contemporâneas?",
      options: [
        "Porque o diálogo aberto na sessão pode expor a vítima a retaliações após sair do consultório e sugerir falsa corresponsabilidade.",
        "Porque casais em situação de violência não conseguem compreender os conceitos teóricos dos Quatro Cavaleiros de Gottman.",
        "Porque a terapia de casal só é permitida legalmente quando ambos os cônjuges mantêm a proporção positiva de 5:1.",
        "Porque psicólogos clínicos são impedidos pelo código de ética de oferecer qualquer tipo de acolhimento a pessoas em crise."
      ],
      correctIndex: 0,
      explanation: "O consenso clínico e ético (Lebow et al., 2012; Johnson, 2020; Gottman) estabelece que a terapia conjunta pressupõe segurança física e liberdade para falar honestamente. Diante de violência ativa ou controle coercitivo, a prioridade absoluta é proteção da vítima e encaminhamento a atendimentos individuais especializados."
    },
    {
      id: "sis-problema-casais-e10",
      difficulty: "medio",
      question: "Na 'Casa da Relação Sólida' de John Gottman (Gottman & Silver, 2015), o que diferencia a 'Perspectiva Positiva' (Positive Sentiment Override) da 'Substituição por Sentimento Negativo' (Negative Sentiment Override — NSO)?",
      options: [
        "Na Perspectiva Positiva o casal nega todos os problemas; na NSO ambos analisam a relação com precisão realista.",
        "Na Perspectiva Positiva o fundo de amizade amortece tropeços; na NSO até gestos neutros ou gentis são lidos como hostis.",
        "A NSO ocorre apenas em casais recém-casados; a Perspectiva Positiva surge automaticamente após dez anos de união.",
        "A Perspectiva Positiva refere-se à ausência de problemas perpétuos; a NSO refere-se apenas à queda do desejo sexual."
      ],
      correctIndex: 1,
      explanation: "Gottman (Gottman & Silver, 2015) mostrou que, quando a conta emocional e a amizade conjugal estão fortalecidas, predomina a Perspectiva Positiva (erros pontuais não são vistos como ataque). Quando o casal cai em NSO, um filtro negativo distorce até tentativas sinceras de reparo, tornando o reforço da amizade vital antes de negociar conflitos."
    },
    {
      id: "sis-problema-casais-e11",
      difficulty: "medio",
      question: "Nos estudos longitudinais de John Gottman sobre dinâmica de poder no casamento, qual descoberta fundamenta o princípio de 'Aceitar a Influência do Parceiro'?",
      options: [
        "Casais duradouros exigem que um dos cônjuges assuma liderança unilateral incontestável para reduzir debates cotidianos.",
        "Aceitar influência significa adotar postura apaziguadora permanente, cedendo sempre às vontades do parceiro para manter paz.",
        "A recusa rígida de influência só impacta casais nos quais há diferenças socioeconômicas marcantes entre as famílias de origem.",
        "Quando um parceiro recusa sistematicamente compartilhar poder e levar em conta a perspectiva do outro, o risco de divórcio sobe drasticamente."
      ],
      correctIndex: 3,
      explanation: "Gottman (Gottman & Silver, 2015) verificou empiricamente que casamentos estáveis baseiam-se em influência mútua e poder compartilhado ('encontrar algo em que posso dizer sim'). A rigidez de recusar influência (particularmente documentada em homens que rejeitam a voz das esposas nos estudos originais) eleva fortemente a instabilidade conjugal."
    },
    {
      id: "sis-problema-casais-e12",
      difficulty: "medio",
      question: "Em sua metáfora clássica de 'Janelas e Muros' ('Not Just Friends', 2003), como Shirley Glass explica a progressão gradual que frequentemente conduz à infidelidade emocional e sexual em amizades íntimas?",
      options: [
        "Erguem-se muros de segredo fechando a intimidade com o cônjuge enquanto se abrem janelas de confidência e comparação com um terceiro.",
        "A infidelidade surge exclusivamente de crises abruptas de impulsividade sem qualquer erosão prévia das fronteiras do casal.",
        "Abrir janelas de transparência total para o cônjuge sobre amizades de trabalho aumenta o ciúme e precipita a traição.",
        "Manter muros rígidos de silêncio sobre mágoas conjugais protege o casamento contra a interferência de terceiros externos."
      ],
      correctIndex: 0,
      explanation: "Shirley Glass (2003) ilustrou como fronteiras saudáveis mantêm uma 'janela' aberta de transparência e intimidade dentro do casal e 'muros' protetores diante de terceiros. A 'ladeira escorregadia' da infidelidade inverte essa arquitetura: confidenciar dores conjugais a um terceiro constrói aliança secreta fora do vínculo."
    },
    {
      id: "sis-problema-casais-e13",
      difficulty: "medio",
      question: "No Método Gottman, ao ajudar um casal travado em um 'problema perpétuo em impasse' (gridlock), qual é o objetivo da intervenção 'Sonhos Dentro do Conflito' (Dreams Within Conflict)?",
      options: [
        "Provar qual dos dois cônjuges possui a proposta prática mais econômica e racional para encerrar definitivamente o impasse.",
        "Substituir a conversa sobre o problema perpétuo por uma técnica de exposição imaginária focada em memórias traumáticas.",
        "Explorar os valores, histórias e anseios profundos por trás de cada posição rígida, substituindo disputa de poder por empatia.",
        "Adiar o tema por seis meses prescrevendo um silêncio estratégico até que o conflito perpétuo desapareça sozinho."
      ],
      correctIndex: 2,
      explanation: "Gottman e Silver (2015) descobriram que impasses rígidos sobre temas aparentemente triviais (como finanças, férias ou limpeza) escondem sonhos vitais não ouvidos (segurança, liberdade, pertencimento). O exercício 'Sonhos Dentro do Conflito' coloca um parceiro como orador e o outro como entrevistador curioso para honrar esses significados antes de buscar compromissos."
    },
    {
      id: "sis-problema-casais-e14",
      difficulty: "medio",
      question: "Durante a recuperação pós-infidelidade (Snyder, Baucom & Gordon, 2007), o parceiro traído alterna entre hipervigilância, pesadelos, raiva súbita e imagens intrusivas desencadeadas por detalhes cotidianos. Como o terapeuta de casal ajuda ambos a lidar com esses 'gatilhos' (flashbacks)?",
      options: [
        "Orientando o parceiro traído a suprimir esses pensamentos em silêncio para não cansar nem punir o parceiro que traiu.",
        "Normalizando os gatilhos como resposta pós-traumática relacional e combinando como sinalizá-los e receber acolhimento seguro sem defensividade.",
        "Interpretando os flashbacks como prova de ressentimento vingativo incompatível com a permanência no atendimento conjugal.",
        "Exigindo que o parceiro que traiu relate diariamente detalhes gráficos repetitivos do caso até produzir habituação completa."
      ],
      correctIndex: 1,
      explanation: "Snyder, Baucom e Gordon (2007) e Shirley Glass (2003) destacam a analogia entre a crise pós-infidelidade e reações traumáticas. Ensinar o casal a reconhecer gatilhos e responder com transparência e conforto — sem vergonha defensiva de quem traiu nem isolamento de quem foi ferido — acelera a estabilização."
    },
    {
      id: "sis-problema-casais-e15",
      difficulty: "medio",
      question: "Na técnica de 'Início Suave' (Softened Startup) ensinada no Método Gottman para substituir o Cavaleiro da Crítica, qual fórmula comunicacional ajuda o cônjuge a iniciar uma conversa difícil?",
      options: [
        "'Você sempre ignora minhas necessidades e nunca muda, por isso nossa relação está arruinada.'",
        "'Não vou falar nada agora porque você nunca escuta mesmo, vamos ver se adivinha o que fez de errado.'",
        "'Todos os nossos amigos percebem o quanto você é frio; precisa assumir logo seu defeito de caráter.'",
        "'Eu me sinto sobrecarregado quando chego e as contas seguem abertas; eu preciso que revisemos juntos hoje à noite.'"
      ],
      correctIndex: 3,
      explanation: "A fórmula do Início Suave de John Gottman (Gottman & Silver, 2015) segue três pilares: 'Eu sinto...' (emoção em primeira pessoa), 'sobre esta situação específica...' (fato sem ataque global) e 'eu preciso de...' (pedido positivo claro), reduzindo a ativação defensiva do parceiro."
    },
    {
      id: "sis-problema-casais-e16",
      difficulty: "medio",
      question: "No topo da 'Casa da Relação Sólida' de John Gottman está o nível 'Criar Significado Compartilhado' (Create Shared Meaning). Quais quatro pilares constroem esse senso de propósito comum no casamento?",
      options: [
        "Crítica construtiva, pausa fisiológica de vinte minutos, separação patrimonial e neutralidade afetiva.",
        "Eliminação de diferenças temperamentais, fusão total de hobbies, isolamento das famílias extensas e hierarquia fixa.",
        "Rituais de conexão, apoio aos papéis de vida, objetivos compartilhados e valores ou símbolos comuns do casal.",
        "Análise semanal de erros passados, monitoramento constante de redes sociais, metas numéricas e controle de gastos."
      ],
      correctIndex: 2,
      explanation: "Em Gottman e Silver (2015), 'Criar Significado Compartilhado' representa a cultura íntima que o casal constrói em conjunto — composta por rituais de conexão (despedidas, refeições, datas), alinhamento de papéis, sonhos/objetivos comuns e símbolos ou valores éticos compartilhados."
    },
    {
      id: "sis-problema-casais-e17",
      difficulty: "medio",
      question: "Em um casal preso há anos no ciclo perseguidor–distanciador, a parceira perseguidora de repente para de cobrar, torna-se silenciosa, educada e emocionalmente distante, o que faz o parceiro distanciador achar inicialmente que 'as brigas finalmente acabaram'. Como a clínica conjugal (Sue Johnson) lê essa mudança súbita?",
      options: [
        "Como possível 'esgotamento do perseguidor' (burnout) e entrada em 'Congelar e Fugir', sinal de desligamento afetivo grave.",
        "Como resolução espontânea e definitiva do ciclo negativo indicando alcance pleno da segurança de apego (A.R.E.).",
        "Como demonstração de alta diferenciação do self que dispensa qualquer exploração emocional nas sessões seguintes.",
        "Como sucesso do antídoto do autoacalmar fisiológico aplicado de maneira contínua ao longo de várias semanas."
      ],
      correctIndex: 0,
      explanation: "Sue Johnson (2008, 2020) alerta que o silêncio repentino de um parceiro anteriormente perseguidor raramente significa paz genuína: muitas vezes sinaliza desesperança e desistência silenciosa do vínculo ('burnout do perseguidor'), estágio de alto risco para ruptura se o clínico não ajudar o casal a reconhecer a desconexão."
    },
    {
      id: "sis-problema-casais-e18",
      difficulty: "medio",
      question: "Na terapia de casal baseada em evidências, por que o sucesso de uma tentativa de reparo durante um conflito depende menos da 'elegância verbal' da frase e mais da qualidade prévia da amizade conjugal?",
      options: [
        "Porque casais satisfeitos memorizam frases técnicas padronizadas durante o tratamento e as repetem mecanicamente.",
        "Porque o impacto do reparo é mediado pela Perspectiva Positiva do receptor: em vínculos seguros, até gestos simples são bem recebidos.",
        "Porque a comunicação verbal digital não exerce nenhuma influência sobre o andamento de discussões conjugais acaloradas.",
        "Porque apenas casais sem histórico de problemas perpétuos conseguem reconhecer pedidos de desculpa durante um atrito."
      ],
      correctIndex: 1,
      explanation: "John Gottman (Gottman & Silver, 2015) descobriu que tentativas de reparo muitas vezes parecem 'desajeitadas' ('ei, estamos parecendo nossos pais!'), mas funcionam admiravelmente quando há amizade e Perspectiva Positiva; sob NSO severa, até reparos polidos são lidos com desconfiança."
    },
    {
      id: "sis-problema-casais-e19",
      difficulty: "dificil",
      question: "Na clínica pós-infidelidade (Snyder, Baucom & Gordon, 2007; Glass, 2003), o parceiro traído pede repetidamente informações sobre o caso extraconjugal. Como o clínico ajuda o casal a distinguir perguntas construtivas de detalhes retraumatizantes?",
      options: [
        "Proibindo absolutamente qualquer pergunta sobre o caso sob a justificativa de que olhar para o passado impede o perdão.",
        "Incentivando o relato gráfico exaustivo de cada ato sexual do caso para satisfazer completamente a necessidade de controle.",
        "Apoiando respostas honestas que ajudam a reconstruir a linha do tempo e o sentido, enquanto se protegem limites contra detalhes sexuais gráficos obsessivos.",
        "Orientando o parceiro que traiu a responder apenas 'sim' ou 'não' em questionários escritos fora da presença do cônjuge."
      ],
      correctIndex: 2,
      explanation: "Snyder, Baucom e Gordon (2007) e Shirley Glass (2003) distinguem perguntas de reconstrução narrativa e segurança ('quando começou?', 'quem sabia?', 'acabou de verdade?') — que precisam de honestidade total — de detalhes sexuais explícitos repetitivos que alimentam imagens intrusivas sem contribuir para a cura."
    },
    {
      id: "sis-problema-casais-e20",
      difficulty: "dificil",
      question: "No trabalho de recuperação da confiança após uma infidelidade, qual equilíbrio clínico deve orientar a passagem da 'transparência verificável inicial' para a autonomia saudável em fases mais avançadas?",
      options: [
        "Transparência aberta e voluntária no início acalma a hipervigilância traumática, devendo evoluir gradualmente para confiança internalizada e limites saudáveis.",
        "O monitoramento permanente de senhas, localização e mensagens por toda a vida é a única garantia confiável contra novas traições.",
        "Qualquer pedido inicial de transparência pelo parceiro ferido configura controle abusivo e deve ser recusado desde a primeira sessão.",
        "A transparência deve ser substituída por segredo estratégico para testar se o parceiro traído consegue confiar cegamente no cônjuge."
      ],
      correctIndex: 0,
      explanation: "Na fase inicial pós-infidelidade (Glass, 2003; Snyder et al., 2007), oferecer transparência proativa e consistente ajuda a desativar o pânico de novos segredos; com a reconstrução gradual de previsibilidade e responsabilidade, o casal renegocia fronteiras para não cristalizar uma relação crônica de 'policial e prisioneiro'."
    },
    {
      id: "sis-problema-casais-e21",
      difficulty: "dificil",
      question: "Na avaliação clínica diferenciada de violência entre parceiros íntimos (Michael Johnson; Sandra Stith; Gottman), qual condição rigorosa diferencia casos em que a terapia conjunta é absolutamente contraindicada daqueles poucos casos de violência situacional leve de baixíssimo risco?",
      options: [
        "A terapia conjunta é sempre indicada em qualquer nível de agressão física desde que ambos compareçam voluntariamente à sala.",
        "Qualquer episódio verbal elevado no passado impede definitivamente qualquer modalidade de atendimento conjunto ao casal.",
        "Apenas o relato conjunto na primeira sessão basta para descartar intimidação, sendo desnecessária triagem individual sigilosa.",
        "Terrorismo íntimo/controle coercitivo, medo ou lesão vedam terapia conjunta; violência situacional leve só admitiria trabalho conjunto após triagem individual, segurança garantida e cessação."
      ],
      correctIndex: 3,
      explanation: "Pesquisadores como Michael Johnson, Sandra Stith e John Gottman diferenciam controle coercitivo/terrorismo íntimo (contraindicação absoluta à terapia de casal) de episódios situacionais leves e sem medo ou padrão de dominação — nos quais ainda assim exige-se triagem individual rigorosa, plano de segurança, responsabilidade explícita e cessação verificável da violência."
    },
    {
      id: "sis-problema-casais-e22",
      difficulty: "dificil",
      question: "No Método Gottman, ao mediar compromissos em torno de diferenças duradouras, utiliza-se o diagrama dos 'Dois Ovais' (área central inegociável e área externa flexível). Qual lógica clínica torna essa ferramenta eficaz?",
      options: [
        "Exige que ambos abandonem seus valores nucleares centrais em troca de concessões equivalentes na área flexível.",
        "Ajuda cada cônjuge a separar o núcleo pequeno de valores inegociáveis da zona mais ampla onde consegue ceder com criatividade.",
        "Define que a área central pertence exclusivamente ao parceiro mais rígido e a área flexível ao parceiro mais apaziguador.",
        "Substitui a escuta dos sonhos dentro do conflito por uma votação objetiva baseada nos interesses financeiros da casa."
      ],
      correctIndex: 1,
      explanation: "No Método Gottman (Gottman & Silver, 2015), o exercício dos Dois Ovais evita que tudo vire 'tudo ou nada': cada parceiro reduz ao mínimo honesto o seu núcleo inegociável (valores centrais) e amplia a área de flexibilidade, tornando visíveis zonas concretas de acordo sem sensação de anulação."
    },
    {
      id: "sis-problema-casais-e23",
      difficulty: "dificil",
      question: "Um cônjuge procura o terapeuta de casal em sessão individual inicial e revela manter um caso extraconjugal secreto ativo que não pretende encerrar, exigindo sigilo absoluto para continuar a terapia conjunta. À luz da política ética de 'não-segredos' (Karpel; Snyder et al.), qual conduta é adequada?",
      options: [
        "Recusar conduzir terapia de casal sustentada em farsa ativa, explicar o conflito de lealdades e negociar transparência ou encaminhamento individual.",
        "Guardar o segredo indefinidamente durante meses de terapia conjunta para proteger a confidencialidade individual do parceiro.",
        "Revelar imediatamente o caso ao outro cônjuge sem aviso prévio, quebrando o sigilo sem antes discutir o impasse com quem revelou.",
        "Prosseguir normalmente com a terapia de casal aplicando apenas técnicas de Mapas do Amor sem mencionar a inconsistência."
      ],
      correctIndex: 0,
      explanation: "A política de não-segredos (explicitada no contrato inicial; Karpel; Snyder et al., 2007) previne que o clínico seja triangulado e sabote o parceiro enganado. Se um segredo ativo inviabiliza o trabalho conjunto, o terapeuta não o expõe abruptamente à revelia, mas declara que não pode conduzir terapia de casal sob engano ativo até haver decisão ética ou mudança de enquadre."
    },
    {
      id: "sis-problema-casais-e24",
      difficulty: "dificil",
      question: "Nas pesquisas fisiológicas do 'Love Lab' de John Gottman, por que a pausa de autoacalmar durante inundação fisiológica (flooding) deve durar NO MÍNIMO 20 minutos e evitar ruminação sobre a briga?",
      options: [
        "Porque vinte minutos correspondem ao tempo exato necessário para que o parceiro formule contra-argumentos lógicos mais sólidos.",
        "Porque pausas mais longas que cinco minutos apagam completamente da memória de curto prazo o motivo original do desacordo.",
        "Porque a descarga de adrenalina e taquicardia leva ao menos vinte minutos para baixar, e ruminar a raiva reativa a fisiologia defensiva.",
        "Porque a pausa serve para punir silenciosamente o parceiro crítico até que ele se retrate antes da retomada do diálogo."
      ],
      correctIndex: 2,
      explanation: "Gottman e Levenson demonstraram no 'Love Lab' que, sob flooding (frequência cardíaca elevada e ativação simpática difusa), o processamento empático e a escuta ficam biologicamente comprometidos. São necessários ao menos 20 minutos de atividade calma não ruminativa (respirar, caminhar, ouvir música) com horário combinado de retorno para restaurar o diálogo seguro."
    },
    {
      id: "sis-problema-casais-e25",
      difficulty: "dificil",
      question: "Na literatura integrativa de terapia de casal (Lebow et al., 2012; Christensen; Johnson; Gottman), qual princípio comum unifica modelos baseados em evidências como EFT, Método Gottman e IBCT (Terapia Comportamental Integrativa de Casais)?",
      options: [
        "Todos empregam protocolos idênticos de prescrição paradoxal do sintoma para interromper ciclos de cobrança e retirada.",
        "Todos excluem a avaliação de violência e infidelidade para preservar a neutralidade técnica da primeira entrevista.",
        "Todos postulam que eliminar 100% dos conflitos conjugais é condição obrigatória para considerar o tratamento bem-sucedido.",
        "Todos deslocam a leitura de culpa individual para padrões relacionais recíprocos, fortalecendo segurança emocional, aceitação e reparo."
      ],
      correctIndex: 3,
      explanation: "Revisões empíricas de Jay Lebow e colaboradores (2012) mostram fatores comuns claros entre EFT (Sue Johnson), Método Gottman e IBCT (Christensen & Jacobson): despatologizar a queixa linear em favor da formulação relacional, proteger a segurança, trabalhar emoções vulneráveis/aceitação e melhorar padrões de comunicação e reparo."
    },
    {
      id: "sis-problema-casais-e26",
      difficulty: "dificil",
      question: "Ao atender um casal em que um parceiro apresenta dependência química ativa severa não tratada ou episódio psicótico agudo descompensado, qual decisão clínica relativa ao enquadre de terapia de casal é recomendada pela literatura?",
      options: [
        "Ignorar o quadro agudo individual e focar exclusivamente na exploração de feridas de apego em sessões conjuntas intensas.",
        "Estabilizar e tratar prioritariamente o quadro agudo em rede especializada antes ou em paralelo rigoroso à terapia conjugal focada em conflitos.",
        "Suspender todo apoio à família do paciente, declarando que parceiros nunca podem participar de planos de cuidado.",
        "Aplicar Terapia de Discernimento de cinco sessões para orientar o cônjuge saudável a formalizar imediatamente o divórcio."
      ],
      correctIndex: 1,
      explanation: "Além da violência ativa e de casos extraconjugais secretos em curso, dependência química grave sem tratamento e quadros psiquiátricos agudos descompensados constituem contraindicações relativas à terapia de casal exploratória tradicional (Lebow et al., 2012; Johnson, 2020), exigindo estabilização clínica prévia ou protocolo especializado (como BCT para transtornos por uso de substâncias)."
    }
  ]);

  // =========================================================================
  // 6. DIVÓRCIO & FAMÍLIAS RECONSTITUÍDAS (26 perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("sis-problema-divorcio", [
    {
      id: "sis-problema-divorcio-e01",
      difficulty: "facil",
      question: "Na reorganização sistêmica após a separação com filhos (Constance Ahrons, 1994; Carter & McGoldrick, 1995), qual metáfora ajuda ex-cônjuges a diferenciarem a dissolução conjugal da continuidade parental?",
      options: [
        "Encarar a relação como amizade íntima obrigatória que exige compartilhar segredos afetivos pessoais diariamente.",
        "Redefinir o contato como 'parceria de negócios parentais': foco objetivo, respeitoso e previsível no bem-estar dos filhos.",
        "Tratar o ex-cônjuge como estranho absoluto, suspendendo toda comunicação sobre rotina escolar e saúde da criança.",
        "Manter o vínculo conjugal suspenso temporariamente até que os filhos completem dezoito anos e saiam de casa."
      ],
      correctIndex: 1,
      explanation: "Constance Ahrons (1994) e terapeutas familiares sistêmicos utilizam a metáfora de 'colegas ou parceiros de negócios' para a coparentalidade pós-divórcio: não exige afeto romântico nem amizade íntima, mas respeito funcional, fronteiras claras e foco na tarefa comum de criar os filhos."
    },
    {
      id: "sis-problema-divorcio-e02",
      difficulty: "facil",
      question: "Em uma família separada, a criança de 8 anos evita contar à mãe que se divertiu muito no parque com o pai no fim de semana, temendo vê-la triste ou irritada. Qual fenômeno sistêmico se evidencia nessa cena?",
      options: [
        "Fronteira clara interdoméstica, demonstrando autonomia madura da criança para separar contextos cotidianos.",
        "Diferenciação precoce do self, protegendo a criança contra qualquer ansiedade emocional dos adultos.",
        "Parentificação construtiva, na qual a criança aprende a administrar rotinas práticas nas duas residências.",
        "Conflito de lealdade, em que a criança sente que demonstrar alegria ou afeto por um genitor magoa ou trai o outro."
      ],
      correctIndex: 3,
      explanation: "Na clínica do divórcio (Boszormenyi-Nagy; Ahrons, 1994; Emery), omitir momentos felizes vividos com o outro genitor é um sinal clássico de conflito de lealdade. Liberar a criança exige que cada genitor demonstre genuína tranquilidade ao vê-la amar e aproveitar o outro lar."
    },
    {
      id: "sis-problema-divorcio-e03",
      difficulty: "facil",
      question: "No modelo de transição das famílias recasadas (reconstituídas) de Patricia Papernow (2013, 2018), qual diferença estrutural básica existe em comparação a uma família de primeiro casamento?",
      options: [
        "A família reconstituída nasce após perdas prévias (divórcio ou viuvez), reúne culturas diferentes e tem vínculo pais-filhos anterior ao casal.",
        "Na família reconstituída o casal constrói primeiro vários anos de intimidade a dois antes de lidar com demandas parentais.",
        "Famílias reconstituídas apresentam fronteiras fechadas idênticas às nucleares, sem vínculo funcional com outro domicílio.",
        "As crianças entram no recasamento já motivadas pelo mesmo entusiasmo afetivo vivido pelos dois adultos recém-unidos."
      ],
      correctIndex: 0,
      explanation: "Patricia Papernow (2013, 2018) e Emily e John Visher destacaram os desafios arquitetônicos únicos da família recasada: ela começa a partir de uma perda anterior, junta histórias e culturas já consolidadas, convive com um ex-cônjuge fora do lar e tem laços parentais mais antigos que o casal."
    },
    {
      id: "sis-problema-divorcio-e04",
      difficulty: "facil",
      question: "Qual atitude cotidiana de um padrasto ou de uma madrasta favorece de forma mais saudável sua integração inicial em uma família reconstituída (Papernow, 2013)?",
      options: [
        "Substituir imediatamente a figura do outro genitor biológico, pedindo que os enteados o chamem de pai ou mãe.",
        "Impor novas regras disciplinares rígidas desde a primeira semana para demonstrar autoridade sobre os enteados.",
        "Atuar como 'adulto confiável, respeitoso e apoiador' no ritmo da criança, sem competir com o genitor biológico.",
        "Evitar qualquer conversa ou atividade lúdica com os enteados até que eles atinjam a maioridade civil."
      ],
      correctIndex: 2,
      explanation: "Papernow (2013, 2018) e Hetherington mostram que padrastos e madrastas conquistam respeito duradouro quando constroem um papel próprio e autêntico — semelhante ao de um mentor, tio querido ou amigo adulto confiável — apoiando o cônjuge sem tentar apagar ou substituir o outro genitor."
    },
    {
      id: "sis-problema-divorcio-e05",
      difficulty: "facil",
      question: "Como os rituais familiares (férias, aniversários, feriados e refeições) contribuem para a estabilidade emocional de crianças em famílias binucleares e reconstituídas (Imber-Black & Roberts)?",
      options: [
        "Exigem que a família apague todas as tradições anteriores ao divórcio para evitar qualquer lembrança do passado.",
        "Devem ser suspensos nos primeiros cinco anos após a separação para reduzir gastos e disputas de calendário.",
        "Servem exclusivamente para verificar qual das duas residências oferece celebrações mais caras e atrativas aos filhos.",
        "Oferecem previsibilidade, senso de pertencimento e continuidade identitária, combinando tradições preservadas com novos rituais."
      ],
      correctIndex: 3,
      explanation: "Evan Imber-Black e Janine Roberts ('Rituais para Nossas Famílias') e Papernow (2013) destacam que rituais claros e inclusivos dão chão emocional durante transições: manter tradições queridas do passado enquanto se criam rituais novos no lar recasado evita a sensação de apagamento histórico."
    },
    {
      id: "sis-problema-divorcio-e06",
      difficulty: "facil",
      question: "Na literatura sobre coparentalidade (Mark Feinberg; McHale), quais componentes básicos definem uma aliança coparental funcional após a separação?",
      options: [
        "Reconciliação afetiva periódica, coabitação nos fins de semana e controle mútuo da vida amorosa do ex-parceiro.",
        "Apoio ao papel parental do outro, divisão clara de responsabilidades, manejo respeitoso de desacordos e ausência de sabotagem.",
        "Concordância absoluta em 100% dos hábitos cotidianos de ambas as casas sob supervisão semanal do advogado.",
        "Delegação completa dos cuidados escolares a um dos genitores, reservando ao outro apenas passeios de lazer esporádicos."
      ],
      correctIndex: 1,
      explanation: "Mark Feinberg (2003) descreveu os pilares da coparentalidade: suporte (versus sabotagem/undermining), acordo nos temas centrais de criação, divisão justa de encargos e manejo construtivo das interações familiares — fundamentais tanto em casais intactos quanto divorciados."
    },
    {
      id: "sis-problema-divorcio-e07",
      difficulty: "facil",
      question: "Quando um dos pais divorciados inicia um novo namoro, qual diretriz clínica protege melhor os filhos durante a introdução desse novo parceiro na rotina familiar?",
      options: [
        "Apresentar cada novo parceiro já no primeiro encontro e convidá-lo a dormir em casa para testar rapidamente a adaptação infantil.",
        "Ocultar indefinidamente a existência de um relacionamento estável de anos para impedir qualquer reação emocional dos filhos.",
        "Aguardar estabilidade mínima do vínculo, apresentar de forma gradual em contextos leves e preservar tempo exclusivo com os filhos.",
        "Pedir permissão formal aos filhos para decidir se o adulto tem direito ou não de reconstruir sua vida afetiva."
      ],
      correctIndex: 2,
      explanation: "A literatura sobre divórcio e recasamento (Papernow, 2013; Hetherington & Kelly, 2002) recomenda ritmo gradual: apresentar novos parceiros apenas quando a relação apresenta estabilidade razoável, em encontros curtos e descontraídos, garantindo à criança que seu lugar afetivo com o genitor permanece intacto."
    },
    {
      id: "sis-problema-divorcio-e08",
      difficulty: "facil",
      question: "Nos momentos de transição física em que a criança passa da casa de um genitor para a casa do outro, qual cuidado prático reduz significativamente o estresse infantil?",
      options: [
        "Manter entregas calmas, pontuais e previsíveis, evitando discussões tensas na porta e interrogatórios ao retornar.",
        "Aproveitar o momento da entrega na calçada para cobrar pensão atrasada ou discutir falhas educativas diante da criança.",
        "Questionar detalhadamente a criança logo ao entrar no carro sobre o que o outro genitor comeu, comprou ou conversou.",
        "Alterar os horários de busca de última hora sem aviso prévio para treinar a flexibilidade emocional dos filhos."
      ],
      correctIndex: 0,
      explanation: "As transições interdomésticas são momentos emocionalmente sensíveis (Ahrons, 1994; Kelly): crianças precisam de tempo breve de aclimatação ao chegar à outra casa, despedidas tranquilas sem cenas hostis e proteção contra qualquer papel de espiã ou mensageira."
    },
    {
      id: "sis-problema-divorcio-e09",
      difficulty: "facil",
      question: "Na clínica com famílias divorciadas, por que comentários sutis — como suspiros de desprezo, ironias ou revirar de olhos quando o filho menciona o outro genitor — podem ser tão prejudiciais quanto insultos abertos?",
      options: [
        "Porque violam normas formais do plano de parentalidade jurídico, anulando automaticamente a guarda compartilhada.",
        "Porque indicam perda permanente de contato com a realidade por parte do adulto que expressa tristeza.",
        "Porque crianças pequenas não compreendem ironia verbal, tornando esses comentários clinicamente inofensivos.",
        "Porque a criança internaliza metade de sua identidade vinda de cada genitor; desqualificar o outro fere sua autoestima e gera conflito de lealdade."
      ],
      correctIndex: 3,
      explanation: "Na comunicação analógica (Watzlawick et al., 1967) e na clínica do divórcio (Ahrons, 1994), gestos sutis de desqualificação transmitem claramente rejeição ao outro genitor. Como a criança sente-se parte de ambos os pais, atacar um deles agride o próprio senso de identidade do filho."
    },
    {
      id: "sis-problema-divorcio-e10",
      difficulty: "medio",
      question: "Patricia Papernow (2013) descreveu sete estágios no ciclo de desenvolvimento da família reconstituída, divididos em iniciais (Fantasia, Imersão, Consciência), intermediários (Mobilização, Ação) e tardios (Contato, Resolução). O que costuma marcar a passagem da 'Fantasia' para a 'Imersão'?",
      options: [
        "A consolidação instantânea da nova identidade familiar sem conflitos de cultura nem polaridades entre os membros.",
        "A resolução definitiva de todas as disputas com ex-cônjuges logo nos primeiros três meses de coabitação conjunta.",
        "O choque com a realidade cotidiana (rejeição dos enteados, solidão do 'outsider' e culpa do genitor), exigindo validar sem patologizar.",
        "A decisão imediata de dissolver o recasamento por constatar incompatibilidade irreversível entre os subsistemas."
      ],
      correctIndex: 2,
      explanation: "No Ciclo da Família Recasada de Papernow (2013, 2018), o estágio de Fantasia ('o amor curará tudo rapidamente') cede lugar à Imersão, quando emergem atritos de cultura, ciúmes e dor da posição insider/outsider. Alcançar a Consciência dessas dinâmicas estruturais permite Mobilização e Ação construtivas."
    },
    {
      id: "sis-problema-divorcio-e11",
      difficulty: "medio",
      question: "Em uma família reconstituída, o padrasto ('outsider') sente-se constantemente ignorado quando reclama da bagunça dos enteados, enquanto a mãe ('insider') sente-se espremida entre o amor pelos filhos e a lealdade ao novo marido. Como Papernow (2013, 2018) orienta o casal a sair desse impasse?",
      options: [
        "O casal conversa em privado com empatia mútua sobre as regras da casa, e a mãe lidera a implementação junto aos filhos validando o respeito ao marido.",
        "O padrasto assume sozinho todas as punições disciplinares enquanto a mãe permanece neutra para não favorecer nenhum dos lados.",
        "A mãe passa a criticar os filhos na frente do padrasto sempre que ele se sentir excluído para provar lealdade conjugal.",
        "O padrasto passa a morar em casa separada definitivamente até que os enteados saiam da casa materna na idade adulta."
      ],
      correctIndex: 0,
      explanation: "Papernow (2013, 2018) destaca a posição do 'genitor no meio' (stuck insider): o casal precisa construir uma frente unida em privado — onde a dor do outsider é escutada e regras justas são combinadas —, cabendo ao genitor biológico apresentar e sustentar os limites com os filhos, sem jogar o novo cônjuge como vilão."
    },
    {
      id: "sis-problema-divorcio-e12",
      difficulty: "medio",
      question: "No acompanhamento sistêmico de ex-cônjuges presos há anos em dezenas de processos judiciais por detalhes mínimos da convivência, qual leitura relacional explica frequentemente a persistência desse 'litígio crônico'?",
      options: [
        "Indica exclusivamente ausência de mediação técnica adequada na primeira audiência de conciliação familiar.",
        "Demonstra que ambos os pais já elaboraram totalmente o divórcio emocional e agora apenas defendem interesses infantis.",
        "Reflete uma fase breve e saudável de parentalidade paralela necessária para organizar a guarda compartilhada.",
        "Funciona muitas vezes como 'divórcio emocional incompleto', mantendo um vínculo negativo intenso que evita elaborar o luto e a separação."
      ],
      correctIndex: 3,
      explanation: "Robert Emery e Carter e McGoldrick observam que o litígio judicial interminável frequentemente mascara um vínculo conjugal ainda não desligado (divórcio emocional inacabado): brigar na justiça preserva proximidade intensa via raiva e adia a dor da perda real — ao custo gravíssimo do bem-estar dos filhos."
    },
    {
      id: "sis-problema-divorcio-e13",
      difficulty: "medio",
      question: "Por que a literatura sobre famílias reconstituídas (Hetherington & Kelly, 2002; Papernow, 2018) aponta que o recasamento costuma enfrentar mais resistência e turbulência quando os filhos estão na adolescência inicial (10 a 15 anos) do que na primeira infância?",
      options: [
        "Porque adolescentes já perderam completamente a necessidade de referências afetivas ou pertencimento familiar.",
        "Porque o adolescente atravessa sua própria tarefa de individuação e busca de autonomia justamente quando um novo adulto e novas regras ingressam no lar.",
        "Porque crianças pequenas abaixo de cinco anos nunca vivenciam luto pela separação nem conflitos de lealdade.",
        "Porque adolescentes recusam sistematicamente qualquer convivência com o genitor biológico após a chegada de um padrasto."
      ],
      correctIndex: 1,
      explanation: "Hetherington e Kelly (2002) e Papernow (2018) mostram um choque de ciclos vitais na adolescência: enquanto o novo casal busca coesão e proximidade (força centrípeta), o adolescente busca separação e autonomia (força centrífuga), além de ter memórias vívidas da família original e maior sensibilidade à sexualidade do novo casal."
    },
    {
      id: "sis-problema-divorcio-e14",
      difficulty: "medio",
      question: "Após o divórcio, avós paternos e maternos frequentemente tomam partido apaixonado, alimentam mágoas contra o ex-genro ou ex-nora e fazem comentários hostis diante dos netos. Qual manejo sistêmico envolve a família extensa nessa transição?",
      options: [
        "Romper definitivamente o convívio dos netos com os avós de ambos os lados para simplificar as fronteiras da família binuclear.",
        "Convidar os avós para assumirem integralmente a comunicação coparental em substituição aos pais divorciados.",
        "Estabelecer fronteiras claras com as famílias de origem, pedindo apoio respeitoso e proibindo desqualificações do outro genitor diante das crianças.",
        "Incentivar os avós a relatarem aos netos a história completa da culpa pela separação para preservar a verdade intergeracional."
      ],
      correctIndex: 2,
      explanation: "Carter e McGoldrick (1995, 2011) e Ahrons (1994) ressaltam que o divórcio impacta toda a rede de três gerações: os avós podem ser fonte vital de estabilidade emocional para os netos, desde que os pais protejam fronteiras claras impedindo que a família extensa amplifique o conflito interparental."
    },
    {
      id: "sis-problema-divorcio-e15",
      difficulty: "medio",
      question: "Em uma família reconstituída em que o novo casal tem um filho em comum (meio-irmão dos filhos de uniões anteriores), qual desafio sistêmico específico precisa ser antecipado pelos adultos?",
      options: [
        "Prevenir que os filhos mais velhos (que transitam entre duas casas) sintam-se 'visitantes' de segunda classe diante do bebê residente em tempo integral.",
        "Proibir que os enteados mais velhos tenham contato próximo com o recém-nascido para evitar comparações emocionais.",
        "Esperar que o nascimento do bebê em comum elimine instantaneamente todos os conflitos de lealdade e a polaridade insider/outsider.",
        "Reduzir o tempo de convivência dos filhos mais velhos com o outro genitor biológico para que permaneçam fixos no novo lar."
      ],
      correctIndex: 0,
      explanation: "Papernow (2013) observa que um filho em comum ('bebê-cola') cria laço afetivo compartilhado, mas também acentua diferenças: o bebê vive 100% do tempo naquela casa com ambos os pais, enquanto os irmãos mais velhos circulam entre dois lares. Assegurar pertencimento fixo (espaço próprio, rituais e tempo individual) protege todos os filhos."
    },
    {
      id: "sis-problema-divorcio-e16",
      difficulty: "medio",
      question: "Na clínica sistêmica das famílias recasadas, como os estereótipos culturais de gênero (como o mito da 'madrasta má' e a cobrança social para que mulheres cuidem emocionalmente de todos) afetam particularmente as madrastas?",
      options: [
        "Facilitam a adaptação rápida da madrasta, pois a cultura atribui automaticamente autoridade disciplinar plena às mulheres recasadas.",
        "Tornam o papel do padrasto muito mais estigmatizado socialmente do que o papel da madrasta nos primeiros anos de recasamento.",
        "Não exercem nenhum impacto psicológico perceptível quando o casal estabelece divisão financeira igualitária no novo lar.",
        "Sobrecarregam a madrasta com expectativas irreais de amor materno imediato e culpa desproporcional diante de qualquer limite ou rejeição dos enteados."
      ],
      correctIndex: 3,
      explanation: "Estudos de Patricia Papernow (2013, 2018) e Marilyn Coleman mostram que madrastas relatam níveis mais altos de estresse que padrastos: pressionadas pelo mito cultural de serem cuidadoras perfeitas e temendo o rótulo de 'madrasta má', muitas tentam forçar intimidade ou assumir funções maternas rápido demais, intensificando conflitos de lealdade com a mãe biológica."
    },
    {
      id: "sis-problema-divorcio-e17",
      difficulty: "medio",
      question: "Qual estratégia sistêmica ajuda ex-cônjuges separados a organizarem grandes marcos da vida dos filhos — como formaturas, casamentos ou festas de aniversário — sem colocar o filho no dilema de ter que excluir um dos pais?",
      options: [
        "Realizar sempre apenas uma celebração conjunta obrigatória, mesmo quando há hostilidade aberta e risco de escândalo no evento.",
        "Priorizar a tranquilidade do filho: planejar se a presença civilizada conjunta é viável ou celebrar em dois momentos sem cobranças de lealdade.",
        "Pedir ao filho que escolha secretamente qual genitor prefere convidar para encerrar definitivamente o impasse entre as casas.",
        "Impedir que novos cônjuges (padrastos ou madrastas) participem de qualquer evento público dos enteados mesmo após anos de vínculo."
      ],
      correctIndex: 1,
      explanation: "Ahrons (1994) e Papernow (2013) destacam que eventos rituais amplificam tensões de fronteira na família binuclear. Quando há civilidade, a presença respeitosa de ambos os núcleos honra a história inteira do filho; quando o conflito ainda é alto, celebrar separadamente com boa vontade protege o filho muito mais do que uma festa tensa."
    },
    {
      id: "sis-problema-divorcio-e18",
      difficulty: "medio",
      question: "Na tipologia de ex-cônjuges descrita por Constance Ahrons ('The Good Divorce', 1994) a partir de acompanhamento longitudinal de famílias binucleares, quais perfis ilustram a diversidade de relações pós-divórcio?",
      options: [
        "Apenas dois perfis possíveis: 'casais reconciliados' (saudáveis) versus 'casais separados' (disfuncionais).",
        "Quatro perfis clínicos fixos equivalentes às posturas de sobrevivência sob estresse formuladas por Virginia Satir.",
        "Perfis que vão de 'amigos perfeitos' e 'colegas cooperativos' até 'colegas irritados', 'inimigos ferrenhos' e 'duplas dissolvidas'.",
        "Três perfis determinados exclusivamente pelo regime jurídico de guarda homologado na sentença do juiz."
      ],
      correctIndex: 2,
      explanation: "Constance Ahrons (1994) identificou cinco estilos pós-divórcio: Amigos Perfeitos, Colegas Cooperativos (o mais frequente nos 'bons divórcios'), Colegas Irritados (angry associates), Inimigos Ferrenhos (fiery foes) e Duplas Dissolvidas (quando um genitor desaparece), mostrando que cooperação respeitosa basta para proteger os filhos."
    },
    {
      id: "sis-problema-divorcio-e19",
      difficulty: "dificil",
      question: "Nas metanálises longitudinais de Paul Amato (2000, 2010), como o impacto do divórcio sobre os filhos varia em função do nível prévio de conflito conjugal existente antes da separação?",
      options: [
        "Filhos de casamentos com violência e conflito grave pioram sempre após o divórcio em comparação com permanecerem no lar hostil.",
        "O nível prévio de conflito conjugal não altera os desfechos infantis, pois o divórcio produz efeito idêntico em todas as famílias.",
        "Apenas filhos de casamentos sem conflito aparente conseguem adaptar-se bem à organização em família binuclear.",
        "Quando o casamento tinha conflito grave e crônico, o divórcio tende a aliviar o sofrimento infantil; quando o conflito era baixo, a separação surpreende mais e exige maior cuidado no luto."
      ],
      correctIndex: 3,
      explanation: "Paul Amato (2000, 2010) demonstrou essa interação crucial: sair de um lar cronicamente hostil ou violento frequentemente traz melhora no bem-estar dos filhos se o conflito pós-divórcio baixar; já separações em casamentos de baixo conflito aparente pegam os filhos de surpresa e exigem elaboração cuidadosa da perda e previsibilidade."
    },
    {
      id: "sis-problema-divorcio-e20",
      difficulty: "dificil",
      question: "Na análise sistêmica das fronteiras interdomésticas em famílias reconstituídas (Carter & McGoldrick, 2011; Papernow, 2018), qual fenômeno estrutural explica por que conflitos antigos com o ex-cônjuge costumam 'vazar' para dentro do novo casamento?",
      options: [
        "Porque o novo casamento exige legalmente que o ex-cônjuge aprove todas as decisões econômicas da família reconstituída.",
        "Porque fronteiras difusas ou reatividade emocional não resolvida com o ex-cônjuge invadem o novo subsistema conjugal, fazendo o novo parceiro sentir-se triangulado e sem espaço.",
        "Porque famílias recasadas não conseguem desenvolver mapas do amor nem rituais compartilhados enquanto existirem filhos de uniões anteriores.",
        "Porque a única forma de manter fronteiras claras é exigir o corte emocional definitivo entre os filhos e o outro genitor biológico."
      ],
      correctIndex: 1,
      explanation: "Papernow (2018) e Carter e McGoldrick (2011) mostram que fronteiras interdomésticas mal delimitadas — como mensagens constantes fora de hora, invasões de decisões íntimas ou mágoas antigas sem filtro — triangulam o novo cônjuge e desgastam a aliança do recasamento. A solução é proteger a fronteira do casal mantendo canais objetivos de coparentalidade."
    },
    {
      id: "sis-problema-divorcio-e21",
      difficulty: "dificil",
      question: "Uma mãe recém-separada enfrenta queda acentuada de renda, sobrecarga laboral e mudança de bairro/escola dos filhos, relatando culpa intensa por achar que 'o divórcio destruiu seus filhos'. À luz das pesquisas de Mavis Hetherington e Paul Amato, qual leitura contextual evita psicologização simplista?",
      options: [
        "Reconhecer que estressores secundários (queda socioeconômica, mudança de rede/escola e sobrecarga parental) explicam grande parte do desgaste inicial, exigindo apoio prático e rede.",
        "Atribuir todo o sofrimento exclusivamente ao trauma intrapsíquico irreversível da ruptura conjugal sem considerar fatores econômicos.",
        "Recomendar a reconciliação imediata do casal como única forma eficaz de restabelecer o bem-estar escolar das crianças.",
        "Diagnosticar o quadro como parentificação destrutiva automática causada pela simples redução do padrão financeiro doméstico."
      ],
      correctIndex: 0,
      explanation: "Paul Amato (2010) e Mavis Hetherington (Hetherington & Kelly, 2002) evidenciaram que o estresse econômico, a perda de rede comunitária/escolar e a sobrecarga do genitor guardião são mediadores poderosos do sofrimento pós-divórcio. Acolher essa realidade contextual reduz culpa paralisante e fortalece redes reais de suporte."
    },
    {
      id: "sis-problema-divorcio-e22",
      difficulty: "dificil",
      question: "Em um divórcio com guarda compartilhada, um dos pais adota estilo educativo rigoroso com horários rígidos de estudo e o outro é mais flexível e descontraído, disparando trocas constantes de acusações. Como o terapeuta familiar ajuda a estabilizar as 'fronteiras interdomésticas'?",
      options: [
        "Elaborando um manual único detalhado de horários de banho, cardápio e lazer que ambos os lares devem cumprir sob pena judicial.",
        "Avaliando qual dos dois estilos parentais é cientificamente superior e orientando a criança a corrigir o genitor inadequado.",
        "Ajudando os pais a diferenciarem questões de segurança/saúde (que exigem alinhamento) de estilos cotidianos próprios de cada casa, confiando na adaptação dos filhos.",
        "Recomendando a suspensão imediata da guarda compartilhada sempre que existirem estilos educativos diferentes entre os dois domicílios."
      ],
      correctIndex: 2,
      explanation: "Na clínica da família binuclear (Ahrons, 1994; Papernow, 2018), crianças lidam muito melhor com regras diferentes entre Casa A e Casa B — exatamente como lidam com regras distintas entre casa, avós e escola — do que com pais em guerra tentando controlar o domicílio um do outro."
    },
    {
      id: "sis-problema-divorcio-e23",
      difficulty: "dificil",
      question: "No modelo de intervenção com famílias reconstituídas de Patricia Papernow (2013, 2018), além do trabalho terapêutico com as relações interpessoais e o luto, qual é o primeiro nível fundamental de intervenção que frequentemente traz alívio imediato ao casal recasado?",
      options: [
        "Prescrever tarefas paradoxais encobertas destinadas a provocar rebeldia produtiva nos enteados adolescentes.",
        "Realizar terapia individual de longo prazo com cada enteado antes de permitir qualquer diálogo conjunto do casal.",
        "Aplicar um plano punitivo comportamental para extinguir ciúmes e lealdades invisíveis nas primeiras duas semanas.",
        "Psicoeducação normalizadora sobre a arquitetura específica da família recasada (insider/outsider, ritmo de 4 a 7 anos, papel disciplinar), desfazendo o mito nuclear."
      ],
      correctIndex: 3,
      explanation: "Papernow (2013, 2018) estrutura a clínica em três níveis — Psicoeducação, Relações Interpessoais e Processos Intrapsíquicos. A psicoeducação sobre a arquitetura da família recasada reduz drasticamente vergonha, culpa e acusações ('há algo errado conosco') ao mostrar que seus impasses são desafios normativos desse arranjo."
    },
    {
      id: "sis-problema-divorcio-e24",
      difficulty: "dificil",
      question: "Em um caso de alta litigiosidade pós-divórcio, o advogado de um dos genitores solicita ao psicólogo clínico que atende o casal ou a criança um 'laudo recomendando alteração imediata de guarda'. Qual resposta respeita as Resoluções do CFP e o rigor ético-sistêmico?",
      options: [
        "Recusar emitir parecer pericial de guarda a partir do papel clínico, esclarecendo a separação entre psicoterapia e avaliação pericial e protegendo o sigilo.",
        "Atender imediatamente ao pedido do advogado para fortalecer a aliança terapêutica com o genitor que financia as sessões.",
        "Redigir um laudo opinando sobre a incapacidade parental do outro genitor apenas com base nas queixas trazidas em consultório.",
        "Entregar todas as anotações de prontuário e desenhos íntimos da criança diretamente ao advogado para agilizar a decisão judicial."
      ],
      correctIndex: 0,
      explanation: "Segundo o Código de Ética Profissional do Psicólogo e as normativas do CFP sobre elaboração de documentos e atuação em demandas judiciais, o psicólogo clínico não pode converter-se em perito do próprio caso nem emitir juízos sobre pessoas que não avaliou; documentos técnicos devem restringir-se estritamente ao que é pertinente e ético ao escopo clínico."
    },
    {
      id: "sis-problema-divorcio-e25",
      difficulty: "dificil",
      question: "Como se conceitua na clínica do divórcio e da perda (Pauline Boss) a 'perda ambígua' vivenciada por filhos quando um dos genitores se distancia afetivamente ou desaparece intermitentemente após a separação?",
      options: [
        "Uma perda clara e definitiva equivalente ao falecimento físico, que se encerra rapidamente mediante um único ritual de despedida.",
        "Uma perda sem fechamento claro (presença física ausente com presença psicológica contínua), que congela o luto e exige nomeação e suporte.",
        "Uma estratégia adaptativa do genitor ausente para evitar conflitos de lealdade e facilitar a vinculação com o padrasto.",
        "Um fenômeno restrito a crianças que não compreenderam o significado jurídico da guarda compartilhada."
      ],
      correctIndex: 1,
      explanation: "Pauline Boss ('Ambiguous Loss', 1999) descreveu como a ausência física incerta de um genitor que entra e sai da vida do filho mantém a criança presa entre esperança e decepção, dificultando o fechamento do luto. Nomear a ambiguidade, validar a dor e ampliar figuras adultas confiáveis ajuda a criança a desenvolver resiliência."
    },
    {
      id: "sis-problema-divorcio-e26",
      difficulty: "dificil",
      question: "Na reorganização familiar pós-divórcio em casais que incluem ex-parceiros e novos cônjuges de ambos os lados ('família binuclear reconstituída'), qual indicador sistêmico mais bem expressa a maturação das fronteiras interdomésticas?",
      options: [
        "A fusão completa dos dois núcleos em um único orçamento doméstico e decisões íntimas compartilhadas entre os quatro adultos.",
        "O isolamento total de cada lar com proibição de mencionar nos domingos qualquer pessoa pertencente à outra residência.",
        "A proteção da intimidade de cada núcleo conjugal aliada a fronteiras permeáveis e respeitosas que permitem aos filhos transitar e pertencer a ambas as casas sem culpa.",
        "A eliminação completa de qualquer divergência de valores, gostos ou rotinas entre todos os adultos envolvidos na rede familiar."
      ],
      correctIndex: 2,
      explanation: "Em consonância com Carter e McGoldrick (2011), Constance Ahrons (1994) e Patricia Papernow (2018), a saúde da família binuclear reconstituída manifesta-se no equilíbrio entre fronteiras claras (cada casal cuida de sua intimidade e autonomia) e permeáveis (as crianças circulam livremente sem carregar segredos ou conflitos de lealdade)."
    }
  ]);
})();
