(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};

  // =========================================================================
  // 1. CFT (TERAPIA FOCADA NA COMPAIXÃO) & MCT (TERAPIA METACOGNITIVA) (24 perguntas)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["tcc-teoria-cft-mct"] = [
    {
      id: "tcc-teoria-cft-mct-01",
      difficulty: "facil",
      question: "Quem desenvolveu a Terapia Focada na Compaixão (CFT), integrando psicologia evolucionista, neurociência afetiva, teoria do apego e práticas contemplativas?",
      options: [
        "Adrian Wells, ao investigar processos executivos ligados à ruminação e ao controle atencional.",
        "Paul Gilbert, ao notar que vergonha e autocrítica mantinham a dor apesar da lógica cognitiva.",
        "Steven Hayes, ao articular o contextualismo funcional com a Teoria das Molduras Relacionais.",
        "Jeffrey Young, ao integrar teoria do apego e técnicas vivenciais em torno de modos esquemáticos."
      ],
      correctIndex: 1,
      explanation: "Paul Gilbert criou a CFT (2005, 2009, 2010) ao notar que pacientes com alta vergonha geravam pensamentos racionais sem sentir alívio. Adrian Wells fundou a MCT, enquanto Hayes e Young criaram a ACT e a Terapia dos Esquemas."
    },
    {
      id: "tcc-teoria-cft-mct-02",
      difficulty: "facil",
      question: "Na Terapia Focada na Compaixão (CFT), quais são os três sistemas evolucionários de regulação emocional formulados por Paul Gilbert?",
      options: [
        "Sistema de Ameaça e Autoproteção, Sistema de Busca e Incentivo, e Sistema de Acalmar e Afiliação.",
        "Sistema de Esquiva Experiencial, Sistema de Fusão Cognitiva e Sistema de Ação Comprometida em Valores.",
        "Sistema de Processamento Automático, Sistema Executivo Consciente e Sistema de Memória Metacognitiva.",
        "Sistema de Vigilância Somática, Sistema de Reestruturação Lógica e Sistema de Habituação Autonômica."
      ],
      correctIndex: 0,
      explanation: "Gilbert (2010, 2014) propõe três sistemas afetivos: Ameaça/Autoproteção, Busca/Incentivo (dopamina/conquistas) e Acalmar/Afiliação (segurança/ocitocina). Os níveis executivo e metacognitivo pertencem ao modelo S-REF de Wells."
    },
    {
      id: "tcc-teoria-cft-mct-03",
      difficulty: "facil",
      question: "Como a Terapia Focada na Compaixão (CFT) define conceitualmente a compaixão no trabalho psicoterapêutico?",
      options: [
        "Atitude de indulgência afetiva que evita confrontar erros pessoais para preservar o conforto emocional imediato.",
        "Estado contínuo de serenidade parassimpática em que emoções de medo, raiva e tristeza deixam de ser ativadas.",
        "Sensibilidade ao sofrimento em si e nos outros, somada ao compromisso corajoso de aliviá-lo e preveni-lo.",
        "Habilidade cognitiva de debater pensamentos autocríticos até substituí-los por afirmações positivas e otimistas."
      ],
      correctIndex: 2,
      explanation: "Na CFT (Gilbert, 2010; Gilbert & Simos, 2022), compaixão envolve engajamento sensível com a dor e compromisso corajoso para aliviá-la. Reduzi-la a indulgência ou busca de serenidade permanente é equívoco clínico frequente."
    },
    {
      id: "tcc-teoria-cft-mct-04",
      difficulty: "facil",
      question: "O que representa a metáfora psicoeducativa do 'cérebro complicado' (tricky brain) utilizada por Paul Gilbert na CFT?",
      options: [
        "A combinação evolutiva entre cérebro antigo defensivo e cérebro novo ruminativo que gera sofrimento sem ser culpa nossa.",
        "A hipótese neuropsicológica de que quadros graves de vergonha crônica decorrem de falhas estruturais hereditárias raras.",
        "O conflito entre o processamento lógico do córtex pré-frontal e o condicionamento operante de hábitos de esquiva social.",
        "A tendência exclusiva de pessoas com trauma precoce de interpretar sensações fisiológicas neutras como sinais de infarto."
      ],
      correctIndex: 0,
      explanation: "Gilbert usa o 'cérebro complicado' sob o lema 'não é sua culpa, mas é sua responsabilidade': o encontro do cérebro antigo (defesa) com o novo (imaginar/ruminar) cria loops de ameaça. Não se trata de defeito raro nem de pânico."
    },
    {
      id: "tcc-teoria-cft-mct-05",
      difficulty: "facil",
      question: "Na clínica da CFT, quais fenômenos internos atuam como alvos centrais por manterem o sistema de ameaça continuamente disparado?",
      options: [
        "Fusão pensamento-ação moral e busca compulsiva de reasseguramento junto a familiares próximos.",
        "Hipervigilância interoceptiva de sinais cardíacos e esquiva agorafóbica de locais movimentados.",
        "Desconexão de valores escolhidos e rigidez comportamental mantida por regras de aquiescência.",
        "Vergonha intensa e autocrítica severa, tornando a própria mente fonte interna de ataque."
      ],
      correctIndex: 3,
      explanation: "Gilbert (2009, 2014) criou a CFT para pacientes dominados por vergonha e autocrítica hostil, nas quais o próprio diálogo interno ativa o sistema de ameaça. Fusão pensamento-ação e hipervigilância cardíaca são focos do TOC e pânico."
    },
    {
      id: "tcc-teoria-cft-mct-06",
      difficulty: "facil",
      question: "Qual é o foco clínico distintivo da Terapia Metacognitiva (MCT), formulada por Adrian Wells na Universidade de Manchester?",
      options: [
        "Reestruturar o conteúdo factual de pensamentos automáticos negativos por meio do Registro de Pensamentos Disfuncionais.",
        "Modificar o modo de responder aos pensamentos e as crenças sobre o próprio pensar, sem debater o conteúdo mental.",
        "Ativar o sistema de afiliação parassimpático com respiração ritmada calmante para acolher vozes internas autocríticas.",
        "Promover a aceitação de emoções difíceis enquanto o paciente reorganiza sua rotina em direção a valores existenciais."
      ],
      correctIndex: 1,
      explanation: "Wells (2009) desloca a clínica do 'o que penso' para 'como penso e que crenças tenho sobre pensar', intervindo nas metacognições e no engajamento mental. Disputar conteúdo factual é típico da TCC clássica de Beck, não da MCT."
    },
    {
      id: "tcc-teoria-cft-mct-07",
      difficulty: "facil",
      question: "Na Terapia Metacognitiva (MCT), qual conjunto de processos compõe a Síndrome Cognitivo-Atencional (CAS)?",
      options: [
        "Crenças centrais de desamparo, pressupostos condicionais rígidos, vieses confirmatórios e estratégias compensatórias.",
        "Fusão cognitiva literal, esquiva experiencial persistente, apego ao self conceitual e inação diante de metas pessoais.",
        "Preocupação ou ruminação perseverativa, monitoramento de ameaças e estratégias contraproducentes de controle mental.",
        "Atenção autofocada em sinais de rubor, perspectiva de observador distorcida e processamento autocrítico pós-evento."
      ],
      correctIndex: 2,
      explanation: "Para Wells e Matthews (1994) e Wells (2009), a CAS é o motor transdiagnóstico do sofrimento: pensamento perseverativo, vigilância de ameaças e controle contraproducente. As demais opções descrevem modelos de Beck, ACT e Fobia Social."
    },
    {
      id: "tcc-teoria-cft-mct-08",
      difficulty: "facil",
      question: "Na MCT, qual é o objetivo clínico da Atenção Plena Desapegada (Detached Mindfulness)?",
      options: [
        "Esvaziar gradualmente a mente por meio de meditação corporal focada na respiração até alcançar relaxamento profundo.",
        "Analisar com curiosidade cada pensamento intrusivo para identificar sua origem histórica em esquemas infantis precoces.",
        "Substituir pensamentos catastróficos por respostas alternativas equilibradas sempre que surgirem gatilhos estressores.",
        "Notar o pensamento apenas como evento mental passageiro, suspendendo engajamento analítico, controle ou supressão."
      ],
      correctIndex: 3,
      explanation: "Na MCT (Wells, 2009), Detached Mindfulness treina consciência objetiva do pensamento sem reagir ou alimentar a CAS (como no experimento do tigre). Diferente de técnicas de relaxamento, seu alvo não é acalmar o corpo nem esvaziar a mente."
    },
    {
      id: "tcc-teoria-cft-mct-09",
      difficulty: "medio",
      question: "Uma paciente relata na CFT: 'Sei racionalmente que não sou culpada, mas sinto no corpo que sou defeituosa'. Como Paul Gilbert explica essa cisão cabeça-coração?",
      options: [
        "Como persistência de metacrenças positivas que mantêm a paciente presa ao modo objeto durante o debate de evidências.",
        "Como subdesenvolvimento do sistema de acalmar/afiliação para gerar segurança sentida, enquanto a ameaça segue dominante.",
        "Como resistência defensiva do Modo Protetor Desligado que bloqueia o acesso cognitivo às crenças intermediárias centrais.",
        "Como déficit de exposição comportamental prolongada capaz de promover habituação fisiológica intra-sessão adequada."
      ],
      correctIndex: 1,
      explanation: "Gilbert (2009, 2010) observou que argumentos lógicos soam frios quando o sistema de acalmar está subdesenvolvido e o de ameaça domina. O CMT cultiva o tom afetivo seguro para unir razão e sensação sentida, algo que a lógica isolada não supre."
    },
    {
      id: "tcc-teoria-cft-mct-10",
      difficulty: "medio",
      question: "No modelo dos Três Sistemas da CFT, o que tende a ocorrer quando alguém compensa a insegurança apoiando-se quase só no Sistema de Busca/Incentivo?",
      options: [
        "As conquistas trazem alívio breve, levando à exaustão e ao retorno rápido à ameaça quando o desempenho oscila.",
        "O sistema de acalmar fortalece-se proporcionalmente às vitórias, reduzindo a necessidade de regulação afiliativa social.",
        "O sistema de ameaça desativa-se de modo estável por reforço positivo, mantendo contentamento mesmo diante de perdas.",
        "O organismo substitui a resposta de vergonha externa por culpa reparadora adaptativa orientada a metas coletivas."
      ],
      correctIndex: 0,
      explanation: "Na CFT (Gilbert, 2014), conquistas ativam dopamina e excitação (Busca), não contentamento e segurança (Acalmar). Usar desempenho para fugir da vergonha cria uma corrida exaustiva na qual qualquer falha reativa imediatamente o sistema de ameaça."
    },
    {
      id: "tcc-teoria-cft-mct-11",
      difficulty: "medio",
      question: "No Treinamento da Mente Compassiva (CMT), qual é a função clínica da respiração ritmada calmante (soothing rhythm breathing)?",
      options: [
        "Promover distração cognitiva imediata para suprimir pensamentos intrusivos antes que desencadeiem ruminação severa.",
        "Induzir leve hiperventilação controlada para testar a segurança das sensações somáticas em ambiente clínico protegido.",
        "Desacelerar respiração e postura para estimular o parassimpático, criando base corporal segura para a dor.",
        "Substituir o diálogo terapêutico sobre memórias de apego ao neutralizar quimicamente a ativação emocional negativa."
      ],
      correctIndex: 2,
      explanation: "No CMT (Gilbert, 2010; Kolts, 2016), a respiração ritmada calmante favorece a variabilidade da frequência cardíaca e o tônus vagal, dando suporte corporal para enfrentar a dor. Não visa distração nem supressão de pensamentos."
    },
    {
      id: "tcc-teoria-cft-mct-12",
      difficulty: "medio",
      question: "Quais são os três fluxos da compaixão avaliados e cultivados clinicamente na Terapia Focada na Compaixão?",
      options: [
        "Compaixão cognitiva diante de erros, compaixão somática durante crises e compaixão comportamental em exposições.",
        "Compaixão direcionada aos outros, abertura para receber compaixão dos outros e compaixão voltada para si mesmo.",
        "Compaixão preventiva antes do gatilho, compaixão regulatória no pico afetivo e compaixão reparadora pós-evento.",
        "Compaixão intrapessoal na infância, compaixão afiliativa na adolescência e compaixão geracional na vida adulta."
      ],
      correctIndex: 1,
      explanation: "Gilbert (2014) mapeia três fluxos independentes: oferecer compaixão a outros, receber compaixão de outros e direcionar compaixão a si. Muitos cuidadores dão compaixão facilmente, mas bloqueiam os fluxos de recebê-la e de autocompaixão."
    },
    {
      id: "tcc-teoria-cft-mct-13",
      difficulty: "medio",
      question: "Na Terapia Metacognitiva (MCT), como se distinguem clinicamente as crenças metacognitivas positivas das crenças metacognitivas negativas?",
      options: [
        "Positivas atribuem utilidade a preocupar-se ou ruminar; negativas julgam o pensar incontrolável ou perigoso.",
        "Positivas correspondem a pensamentos automáticos otimistas realistas; negativas correspondem a distorções catastróficas.",
        "Positivas refletem aceitação do conteúdo mental sem luta; negativas refletem fusão literal com regras sociais rígidas.",
        "Positivas predominam na fase de remissão terapêutica; negativas surgem apenas quando há transtorno de pânico comórbido."
      ],
      correctIndex: 0,
      explanation: "Na MCT (Wells, 2009), metacrenças positivas ('ruminar me prepara') disparam a CAS, enquanto metacrenças negativas ('não controlo e vou enlouquecer') geram metapreocupação. Não confundir metacrenças positivas com otimismo de conteúdo."
    },
    {
      id: "tcc-teoria-cft-mct-14",
      difficulty: "medio",
      question: "Como opera a Técnica de Treinamento Atencional (ATT) proposta por Adrian Wells na Terapia Metacognitiva?",
      options: [
        "Exercício de escaneamento corporal voltado a notar sensações viscerais e ampliar a consciência interoceptiva sem julgamento.",
        "Prática de relaxamento guiado com sons da natureza usada no pico de ansiedade para distrair o paciente da preocupação.",
        "Treino de foco visual em um objeto neutro para bloquear a entrada de pensamentos automáticos negativos na memória ativa.",
        "Exercício auditivo de atenção seletiva, alternância e divisão entre sons para aumentar a flexibilidade executiva fora da CAS."
      ],
      correctIndex: 3,
      explanation: "O ATT (Wells, 2009; Fisher & Wells, 2009) dura cerca de 12 minutos com múltiplos sons em atenção seletiva, alternância e divisão, ampliando controle executivo. Ele NÃO é distração nem relaxamento — usar como fuga reforçaria a CAS."
    },
    {
      id: "tcc-teoria-cft-mct-15",
      difficulty: "medio",
      question: "Na MCT, qual é a principal finalidade clínica do experimento comportamental de adiamento da preocupação (worry postponement)?",
      options: [
        "Ensinar o paciente a suprimir voluntariamente pensamentos negativos até que desapareçam de forma definitiva da mente.",
        "Reservar um horário noturno produtivo para resolver logicamente todas as incertezas práticas pendentes da semana.",
        "Comprovar empiricamente que o engajamento na preocupação é regulável, desafiando metacrenças de incontrolabilidade.",
        "Substituir a preocupação verbal por exercícios de respiração diafragmática lenta sempre que um gatilho ameaçador surgir."
      ],
      correctIndex: 2,
      explanation: "No adiamento da preocupação (Wells, 2009), o paciente aplica Detached Mindfulness ao gatilho e adia o engajamento para uma janela breve, invalidando na prática a metacrença 'não consigo parar'. Não visa suprimir o pensamento nem resolver problemas."
    },
    {
      id: "tcc-teoria-cft-mct-16",
      difficulty: "medio",
      question: "Ao cultivar o 'Self Compassivo' no Treinamento da Mente Compassiva (CFT), quais três qualidades nucleares o paciente exercita incorporar?",
      options: [
        "Neutralidade analítica, distanciamento executivo e monitoramento objetivo de processos mentais automáticos.",
        "Autoeficácia elevada, disciplina de desempenho orientada a metas e reestruturação sistemática de crenças.",
        "Concordância empática irrestrita, suavidade constante e evitação cuidadosa de qualquer conflito interpessoal.",
        "Sabedoria sobre o cérebro complicado, força ou coragem estável e compromisso caloroso com o bem-estar."
      ],
      correctIndex: 3,
      explanation: "Gilbert (2010) define o Self Compassivo por sabedoria, força/coragem para sustentar o sofrimento e compromisso caloroso de cuidar. Confundi-lo com neutralidade fria (MCT) ou complacência passiva descaracteriza o núcleo da CFT."
    },
    {
      id: "tcc-teoria-cft-mct-17",
      difficulty: "dificil",
      question: "Na CFT, por que pacientes com histórico de abuso ou negligência podem sentir pânico, desconfiança ou luto agudo durante exercícios de compaixão (FBRs)?",
      options: [
        "Porque estímulos de cuidado ativam o sistema dopaminérgico de busca em excesso, gerando agitação semelhante à hipomania.",
        "Porque o trauma relacional extingue os circuitos da ocitocina, impedindo qualquer resposta futura ao sistema de acalmar.",
        "Porque sinais afiliativos condicionam-se a perigo, abandono ou dor do cuidado ausente, ativando ameaça e luto.",
        "Porque a prática compassiva reforça metacrenças negativas de perda de controle antes do Treinamento Atencional."
      ],
      correctIndex: 2,
      explanation: "Nos 'medos, bloqueios e resistências à compaixão' (Gilbert, 2014; Gilbert & Simos, 2022), calor e gentileza podem disparar memórias condicionadas de perigo ou luto afetivo. Longe de ser impossibilidade biológica, os FBRs são o foco central da clínica."
    },
    {
      id: "tcc-teoria-cft-mct-18",
      difficulty: "dificil",
      question: "Na formulação clínica de Paul Gilbert, como se distinguem vergonha externa, vergonha interna e culpa saudável/compassiva?",
      options: [
        "Vergonha externa teme como existimos na mente alheia; interna condena o self global; culpa foca no ato e motiva reparação.",
        "Vergonha externa ocorre só diante de plateias públicas; interna gera empatia corretiva; culpa saudável envolve autopunição firme.",
        "Vergonha externa ativa o sistema de busca por aprovação; interna e culpa saudável compartilham a mesma avaliação global do eu.",
        "Vergonha interna decorre de normas culturais arbitrárias; externa e culpa derivam de exigências absolutistas sobre desempenho."
      ],
      correctIndex: 0,
      explanation: "Gilbert (2010, 2014) distingue vergonha externa (medo de rejeição social) e interna (autodesqualificação global), ambas ligadas ao sistema de ameaça, da culpa compassiva, que foca o dano causado pelo ato e mobiliza empatia e reparação."
    },
    {
      id: "tcc-teoria-cft-mct-19",
      difficulty: "dificil",
      question: "No modelo S-REF de Wells e Matthews (1994) que sustenta a MCT, qual é a distinção entre operar no 'modo objeto' e no 'modo metacognitivo'?",
      options: [
        "No modo objeto avaliam-se ameaças externas concretas; no modo metacognitivo analisam-se memórias emocionais precoces de apego.",
        "No modo objeto busca-se supressão ativa de sintomas corporais; no modo metacognitivo promove-se relaxamento vagal parassimpático.",
        "No modo objeto o sujeito observa pensamentos à distância; no modo metacognitivo disputa evidências racionais contra a crença central.",
        "No modo objeto pensamentos são vividos como fatos urgentes da realidade; no metacognitivo, como eventos mentais separados do self."
      ],
      correctIndex: 3,
      explanation: "Para Wells e Matthews (1994) e Wells (2009), a psicopatologia prende o sujeito no modo objeto (tratar pensamentos como realidade literal que exige resposta), enquanto a MCT promove o modo metacognitivo: reconhecer o pensamento apenas como evento interno."
    },
    {
      id: "tcc-teoria-cft-mct-20",
      difficulty: "dificil",
      question: "Por que o terapeuta metacognitivo (MCT) evita conduzir longos debates socráticos sobre a probabilidade real de uma preocupação específica acontecer?",
      options: [
        "Porque a MCT rejeita qualquer uso de experimentos comportamentais ou diálogo socrático, restringindo-se a treinos auditivos.",
        "Porque disputar o conteúdo pode alimentar o ciclo analítico da CAS e validar a metacrença de que cada dúvida exige resposta.",
        "Porque pacientes com TAG apresentam déficit executivo que impede compreender probabilidades estatísticas antes da remissão.",
        "Porque o modelo A-M-C sustenta que o conteúdo das preocupações reflete perigos objetivos reais que não admitem reavaliação."
      ],
      correctIndex: 1,
      explanation: "Wells (2009) alerta que debater o mérito de preocupações frequentemente prolonga o processamento perseverativo da CAS. A MCT usa diálogo socrático e experimentos, mas sempre dirigidos às metacrenças e ao controle do pensar, não ao conteúdo."
    },
    {
      id: "tcc-teoria-cft-mct-21",
      difficulty: "dificil",
      question: "Na CFT, Paul Gilbert diferencia duas formas funcionais distintas de autocrítica observadas clinicamente. Quais são elas?",
      options: [
        "Autocrítica de conteúdo situacional ('errei hoje') e autocrítica metacognitiva ('não consigo parar de pensar nisso').",
        "Autocrítica voltada à autocorreção inadequada (tentar evitar erros e rejeição) e autocrítica persecutória de auto-ódio.",
        "Autocrítica consciente verbalizada em sessão e autocrítica somática restrita a sintomas de hipervigilância autonômica.",
        "Autocrítica primária ligada ao apego seguro e autocrítica secundária decorrente de esquemas de padrões inflexíveis."
      ],
      correctIndex: 1,
      explanation: "Gilbert (2009, 2010) diferencia a autocrítica do 'eu inadequado' (função protetora distorcida de evitar falhas) da autocrítica do 'eu odiado' (hostilidade, nojo e desejo de punir partes de si), exigindo manejo distinto na clínica."
    },
    {
      id: "tcc-teoria-cft-mct-22",
      difficulty: "dificil",
      question: "Na formulação da MCT, por que tentar suprimir pensamentos indesejados ou checar a mente para ver se sumiram integra a própria CAS?",
      options: [
        "Porque mantêm o monitoramento de ameaças ativo, geram efeito rebote e reforçam metacrenças de perigo e falta de controle.",
        "Porque bloqueiam o acesso à memória episódica de longo prazo, impedindo a reconstrução narrativa de traumas infantis.",
        "Porque reduzem a variabilidade da frequência cardíaca e desativam diretamente o sistema de busca dopaminérgico.",
        "Porque funcionam como exposição interoceptiva mal dosada, provocando habituação incompleta das sensações ansiosas."
      ],
      correctIndex: 0,
      explanation: "Na MCT (Wells, 2009), supressão e checagem mental são estratégias contraproducentes da CAS: vigiar se o pensamento sumiu mantém o foco na ameaça, produz efeito rebote (como no experimento do coelho azul) e valida a ideia de que pensar é perigoso."
    },
    {
      id: "tcc-teoria-cft-mct-23",
      difficulty: "dificil",
      question: "No trabalho com 'Múltiplos Eus' da CFT (dialogando em cadeiras com o Eu Ansioso, o Eu Zangado e o Eu Triste), qual é a função clínica do Self Compassivo?",
      options: [
        "Neutralizar e silenciar rapidamente o Eu Ansioso e o Eu Zangado para restaurar o equilíbrio parassimpático sem desconforto.",
        "Demonstrar por meio de argumentos lógicos que as percepções do Eu Triste constituem distorções cognitivas infundadas.",
        "Escutar, validar a função protetora de cada parte no sistema de ameaça e liderar a resposta com sabedoria e cuidado.",
        "Alternar o foco atencional rapidamente entre as três cadeiras para enfraquecer o autofoco rígido por controle executivo."
      ],
      correctIndex: 2,
      explanation: "Na técnica dos Múltiplos Eus (Gilbert, 2010; Kolts, 2016), o Self Compassivo não silencia nem debate logicamente com as partes emocionais; ele acolhe suas funções evolutivas de proteção e integra sabedoria e coragem para regulá-las."
    },
    {
      id: "tcc-teoria-cft-mct-24",
      difficulty: "dificil",
      question: "Ao comparar CFT e MCT no panorama contemporâneo das TCCs, qual síntese descreve com precisão suas convergências e distinções?",
      options: [
        "Ambas abandonam a formulação de caso estruturada para priorizar técnicas experienciais baseadas no apego precoce e na imaginação.",
        "Ambas focam exclusivamente na disputa racional de crenças centrais, diferindo apenas pelo uso de meditação guiada na MCT.",
        "A CFT rejeita a psicologia evolucionista e a neurociência afetiva, enquanto a MCT descarta experimentos comportamentais breves.",
        "Ambas transcendem o debate de conteúdo: a CFT regula sistemas afetivos frente à vergonha; a MCT modifica metacrenças e a CAS."
      ],
      correctIndex: 3,
      explanation: "CFT (Gilbert) e MCT (Wells) ampliam a TCC para além da disputa direta de conteúdo: a CFT foca sistemas emocionais/afiliativos, apego e vergonha; a MCT atua no modelo A-M-C, controle executivo da atenção (ATT/DM) e desmontagem da CAS."
    }
  ];

  // =========================================================================
  // 2. TRANSTORNO DE PÂNICO & AGORAFOBIA NA TCC (24 perguntas)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["tcc-problema-panico"] = [
    {
      id: "tcc-problema-panico-01",
      difficulty: "facil",
      question: "No modelo cognitivo clássico do pânico formulado por David M. Clark (1986), qual mecanismo central precipita o ataque de pânico?",
      options: [
        "Interpretação catastrófica de sensações corporais benignas como sinal de infarto ou colapso iminente.",
        "Descarga neuroquímica espontânea e imprevisível sem mediação cognitiva prévia de sensações corporais.",
        "Ruminação prolongada sobre eventos sociais passados acompanhada de crenças metacognitivas de perigo.",
        "Ativação de esquemas infantis de privação emocional desencadeada por afastamento de figuras de apego."
      ],
      correctIndex: 0,
      explanation: "Clark (1986) rompeu com a visão estritamente biológica do ataque 'do nada', mostrando que o pânico nasce da interpretação catastrófica de sensações físicas ou mentais normais (taquicardia, tontura, falta de ar) como perigo imediato."
    },
    {
      id: "tcc-problema-panico-02",
      difficulty: "facil",
      question: "Qual sequência representa corretamente o ciclo de retroalimentação positiva (espiral do pânico) no modelo cognitivo de Clark?",
      options: [
        "Exposição interoceptiva -> redução da adrenalina -> violação de expectativa -> aumento da ansiedade antecipatória.",
        "Gatilho -> apreensão -> sensações corporais -> interpretação catastrófica -> aumento do medo e sintomas.",
        "Atenção autofocada -> imagem de observador -> comportamento de segurança -> processamento autocrítico pós-evento.",
        "Pensamento intrusivo -> fusão pensamento-ação -> ritual de neutralização -> alívio imediato por reforço negativo."
      ],
      correctIndex: 1,
      explanation: "No ciclo de Clark (1986), interpretar uma sensação benigna como ameaça mortal dispara o sistema simpático, intensificando taquicardia, tontura e dispneia — o que parece 'provar' a catástrofe. As outras opções descrevem TAS e TOC."
    },
    {
      id: "tcc-problema-panico-03",
      difficulty: "facil",
      question: "Como a TCC caracteriza clinicamente a agorafobia frequentemente associada ao Transtorno de Pânico?",
      options: [
        "Aversão exclusiva a espaços abertos e iluminados provocada por hipersensibilidade sensorial de base neurológica.",
        "Evitação de encontros sociais estruturados devido ao medo central de avaliação negativa, rubor ou humilhação pública.",
        "Medo e evitação de locais onde escapar seria difícil ou obter socorro pareceria improvável se surgirem sintomas.",
        "Recusa em tocar superfícies públicas motivada por medo de contaminação biológica e necessidade de rituais de lavagem."
      ],
      correctIndex: 2,
      explanation: "Na TCC (Barlow & Craske, 2007; Clark & Beck, 2012), a agorafobia envolve medo e esquiva de contextos como metrô, filas, pontes ou sair sozinho pelo temor de passar mal sem fuga ou ajuda. Não é simples medo de espaços abertos nem fobia social."
    },
    {
      id: "tcc-problema-panico-04",
      difficulty: "facil",
      question: "O que define clinicamente os 'comportamentos de segurança' no Transtorno de Pânico segundo Salkovskis e Clark?",
      options: [
        "Práticas preventivas de autocuidado cardiovascular orientadas pelo médico para reduzir riscos orgânicos reais.",
        "Rituais mentais de contagem e revisão de memórias executados para anular pensamentos intrusivos ego-distônicos.",
        "Exercícios graduais de respiração ritmada realizados em casa para estimular o tônus vagal e a regulação afiliativa.",
        "Ações sutis usadas para evitar a catástrofe temida (sentar perto da saída, carregar calmante, checar pulso)."
      ],
      correctIndex: 3,
      explanation: "Salkovskis e Clark demonstraram que comportamentos de segurança (água, remédio de bolso, apoiar-se em móveis, checar oxímetro) mantêm o pânico por gerarem falsa atribuição ('só sobrevivi porque me protegi'), bloqueando a desconfirmação."
    },
    {
      id: "tcc-problema-panico-05",
      difficulty: "facil",
      question: "Em que consiste a Exposição Interoceptiva sistematizada por David Barlow e Michelle Craske no protocolo PCT para pânico?",
      options: [
        "Evitar temporariamente exercícios físicos, cafeína e calor para impedir que a frequência cardíaca atinja o limiar do pânico.",
        "Aplicar técnicas de relaxamento muscular progressivo antes de cada viagem para impedir o surgimento de sintomas autonômicos.",
        "Substituir a exposição in vivo em locais públicos pela escrita repetida de roteiros imaginários sobre ataques cardíacos.",
        "Induzir deliberadamente e com segurança sensações físicas temidas para desconfirmar interpretações catastróficas."
      ],
      correctIndex: 3,
      explanation: "Barlow e Craske (2007) estruturaram a Exposição Interoceptiva (girar na cadeira, correr no lugar, canudo, hiperventilação breve) para reproduzir os sinais somáticos temidos em segurança e ensinar corporalmente que são inofensivos."
    },
    {
      id: "tcc-problema-panico-06",
      difficulty: "facil",
      question: "Por que a psicoeducação sobre a resposta autonômica de luta-ou-fuga é etapa inicial indispensável na TCC do pânico?",
      options: [
        "Porque oferece uma explicação alternativa benigna para os sintomas, reduzindo o medo das próprias sensações.",
        "Porque ensina o paciente a inibir completamente a liberação de adrenalina sempre que perceber taquicardia súbita.",
        "Porque substitui a necessidade de exposição in vivo quando o paciente compreende bem a fisiologia do sistema simpático.",
        "Porque comprova que ataques de pânico ocorrem apenas quando há alteração prévia detectável no eletrocardiograma."
      ],
      correctIndex: 0,
      explanation: "A psicoeducação da curva da ansiedade e da luta-ou-fuga (Clark, 1986; Barlow & Craske, 2007) recontextualiza palpitações e falta de ar como 'alarme falso' protetor, não falência orgânica. Sozinha, porém, não dispensa exposição comportamental."
    },
    {
      id: "tcc-problema-panico-07",
      difficulty: "facil",
      question: "Qual exercício clássico de exposição interoceptiva é indicado (após triagem médica) para pacientes que temem asfixiar durante o pânico?",
      options: [
        "Girar rapidamente em uma cadeira giratória por um minuto enquanto monitora a frequência cardíaca no oxímetro.",
        "Permanecer em repouso deitado com respiração diafragmática profunda até que o desconforto torácico desapareça.",
        "Respirar por um canudo fino por cerca de um minuto sem fugir, observando que o corpo sustenta a restrição de ar.",
        "Repetir mentalmente afirmações tranquilizadoras enquanto evita subir escadas ou permanecer em ambientes abafados."
      ],
      correctIndex: 2,
      explanation: "Respirar por um canudo fino (Barlow & Craske, 2007) simula a sensação de falta de ar e testa diretamente a previsão 'vou sufocar'. Girar na cadeira induz tontura, e usar oxímetro ou repouso para fugir atua como comportamento de segurança."
    },
    {
      id: "tcc-problema-panico-08",
      difficulty: "facil",
      question: "Qual interpretação catastrófica costuma acompanhar a desrealização ou despersonalização transitória durante um ataque de pânico?",
      options: [
        "A crença de que a sensação comprova um episódio iminente de infarto silencioso ou parada respiratória súbita.",
        "A crença de que se está perdendo o juízo, enlouquecendo ou perdendo definitivamente o controle da própria mente.",
        "A crença de que o sintoma constitui uma punição moral causada por pensamentos intrusivos agressivos recentes.",
        "A crença de que todos os presentes conseguem ler os pensamentos ansiosos e zombarão da aparência do paciente."
      ],
      correctIndex: 1,
      explanation: "A desrealização e a despersonalização induzidas por hiperventilação ou descarga simpática são frequentemente catastrofizadas como sinal iminente de psicose ou perda de controle mental (Clark, 1986). São benignas e autolimitadas."
    },
    {
      id: "tcc-problema-panico-09",
      difficulty: "medio",
      question: "Um paciente vai ao supermercado sozinho, mas permanece perto da saída segurando o carrinho com força e levando benzodiazepínico no bolso. Como a TCC lê esse quadro?",
      options: [
        "Como remissão funcional satisfatória, visto que a esquiva agorafóbica ao supermercado já foi superada na prática.",
        "Como exposição comprometida por comportamentos de segurança, que mantêm a crença catastrófica e precisam ser retirados.",
        "Como evidência de aprendizagem inibitória consolidada por meio de sinais graduais de suporte ambiental previsível.",
        "Como indicação clínica de substituir a exposição in vivo por reestruturação cognitiva verbal exclusivamente em consultório."
      ],
      correctIndex: 1,
      explanation: "Salkovskis e Clark mostraram que permanecer no local usando comportamentos de segurança (saída próxima, carrinho como apoio, remédio de bolso) gera a falsa atribuição 'escapei por pouco', impedindo a violação plena da expectativa."
    },
    {
      id: "tcc-problema-panico-10",
      difficulty: "medio",
      question: "Por que protocolos contemporâneos de TCC para pânico alertam contra usar respiração controlada como 'escape urgente' para frear a crise?",
      options: [
        "Porque desacelerar a respiração provoca queda abrupta da pressão arterial capaz de desencadear síncope vasovagal.",
        "Porque o treino respiratório contradiz o modelo cognitivo ao focar no corpo em vez de crenças centrais de desvalor.",
        "Porque, usada para evitar uma suposta catástrofe, vira comportamento de segurança que valida o perigo do pânico.",
        "Porque técnicas respiratórias aumentam a liberação de adrenalina e intensificam automaticamente a hiperventilação."
      ],
      correctIndex: 2,
      explanation: "Na TCC moderna do pânico (Craske et al., 2014; Clark & Beck, 2012), controlar a respiração com a regra 'se não acalmar agora, vou morrer' transforma a técnica em comportamento de segurança, bloqueando a aprendizagem de que o pânico é seguro."
    },
    {
      id: "tcc-problema-panico-11",
      difficulty: "medio",
      question: "Como a psicoeducação fisiológica na TCC desconstrói o medo de desmaiar durante tonturas no pânico, diferenciando-o da fobia de sangue-injeção?",
      options: [
        "No pânico, a descarga simpática tende a elevar pressão arterial e pulso, tornando o desmaio improvável, ao contrário da síncope vasovagal.",
        "No pânico, a pressão arterial cai rapidamente nos primeiros segundos, exigindo deitar imediatamente para prevenir a perda de consciência.",
        "A tontura no pânico decorre exclusivamente de hipoglicemia transitória, razão pela qual carregar balas doces resolve o mecanismo central.",
        "Tanto no pânico quanto na fobia de sangue ocorre queda vagal bifásica, mas no pânico o cérebro bloqueia o desmaio por esforço cognitivo."
      ],
      correctIndex: 0,
      explanation: "O desmaio real exige queda abrupta da pressão arterial (resposta vasovagal, comum na fobia de sangue-injeção). Na luta-ou-fuga do pânico, pressão e frequência sobem; a tontura vem da hiperventilação e tensão, não de colapso iminente."
    },
    {
      id: "tcc-problema-panico-12",
      difficulty: "medio",
      question: "Na formulação cognitivo-comportamental do Transtorno de Pânico, o que caracteriza o construto 'sensibilidade à ansiedade' ('medo do medo')?",
      options: [
        "A recusa em enfrentar perigos objetivos reais devido a um histórico familiar de superproteção e dependência afetiva.",
        "A tendência de confundir emoções primárias de tristeza com sintomas físicos de cansaço após noites de sono fragmentado.",
        "A hiperreatividade autonômica inata que produz ataques cardíacos verdadeiros diante de estressores cotidianos moderados.",
        "A avaliação das sensações ansiosas como perigosas ou catastróficas, alimentando vigilância corporal contínua."
      ],
      correctIndex: 3,
      explanation: "Alta sensibilidade à ansiedade ('medo do medo', Taylor, 2000; Clark & Beck, 2012) refere-se à crença de que sintomas ansiosos trarão consequências físicas, mentais ou sociais catastróficas, mantendo a ansiedade antecipatória entre crises."
    },
    {
      id: "tcc-problema-panico-13",
      difficulty: "medio",
      question: "Qual é a função clínica do experimento de hiperventilação voluntária em sessão na TCC do Transtorno de Pânico?",
      options: [
        "Induzir exaustão autonômica aguda para que o sistema simpático não consiga disparar novas crises durante a semana.",
        "Demonstrar ao paciente que seus sintomas são puramente imaginários e sem correlato fisiológico observável no organismo.",
        "Testar empiricamente a hipótese catastrófica contra uma explicação benigna, mostrando a origem fisiológica dos sintomas.",
        "Substituir a necessidade de avaliação médica prévia ao comprovar que palpitações são sempre benignas em qualquer paciente."
      ],
      correctIndex: 2,
      explanation: "No protocolo de Clark (1986), o teste de hiperventilação reproduz tontura, formigamento e desrealização para testar empiricamente a crença catastrófica frente à hipótese benigna. Nunca substitui a triagem médica inicial para descartar causas orgânicas."
    },
    {
      id: "tcc-problema-panico-14",
      difficulty: "medio",
      question: "Por que protocolos eficazes para Transtorno de Pânico com Agorafobia combinam exposição interoceptiva com exposição in vivo?",
      options: [
        "Porque o paciente teme sentir as sensações do pânico dentro dos locais evitados, e integrá-las generaliza melhor o aprendizado.",
        "Porque a exposição in vivo isolada só reduz esquiva comportamental quando acompanhada de técnicas de distração auditiva contínua.",
        "Porque a exposição interoceptiva elimina completamente a necessidade de visitar transporte público, túneis ou shoppings cheios.",
        "Porque a combinação garante que a ansiedade permaneça abaixo de 3/10 durante todo o percurso, evitando desconforto aversivo."
      ],
      correctIndex: 0,
      explanation: "Barlow e Craske (2007) e Craske et al. (2014) destacam que integrar sensações físicas (ex.: subir escadas ou tomar café) ao ambiente agorafóbico reproduz exatamente o estímulo temido real e maximiza a generalização da aprendizagem inibitória."
    },
    {
      id: "tcc-problema-panico-15",
      difficulty: "medio",
      question: "Como a hipervigilância interoceptiva (checar pulso, observar a respiração ou escanear tonturas) perpetua o Transtorno de Pânico?",
      options: [
        "Ela reduz gradualmente o limiar de ativação vagal e promove dessensibilização espontânea das sensações cardiovasculares.",
        "Ela previne ataques noturnos ao permitir que o paciente antecipe oscilações benignas e aplique relaxamento preventivo.",
        "Ela amplia a percepção de flutuações fisiológicas normais e dispara interpretações catastróficas que reativam a espiral.",
        "Ela fortalece a memória inibitória de segurança ao oferecer monitoramento objetivo constante sobre a integridade cardíaca."
      ],
      correctIndex: 2,
      explanation: "A varredura corporal constante (Clark, 1986) detecta variações fisiológicas que pessoas sem pânico ignoram (extrassístoles leves, leve falta de ar, tontura postural), amplificando-as subjetivamente e disparando novos alarmes falsos."
    },
    {
      id: "tcc-problema-panico-16",
      difficulty: "medio",
      question: "Antes de iniciar exercícios de exposição interoceptiva (como hiperventilação, correr no lugar ou canudo), qual cuidado clínico ético é obrigatório?",
      options: [
        "Aplicar os exercícios no grau máximo já na primeira consulta para testar o limiar real de tolerância do paciente ao medo.",
        "Garantir avaliação médica prévia para descartar contraindicações orgânicas e adaptar colaborativamente cada tarefa clínica.",
        "Omitir o racional fisiológico dos exercícios antes de executá-los para evitar que o paciente antecipe e controle os sintomas.",
        "Condicionar o início da exposição ao uso simultâneo de ansiolítico de resgate para prevenir desconforto autonômico intenso."
      ],
      correctIndex: 1,
      explanation: "A TCC para pânico exige avaliação médica prévia (descartando arritmias, asma descompensada, epilepsia ou hipertireoidismo) e pactuação transparente (Barlow & Craske, 2007). Usar ansiolítico de resgate na exposição sabota a desconfirmação."
    },
    {
      id: "tcc-problema-panico-17",
      difficulty: "dificil",
      question: "Segundo a teoria da Aprendizagem Inibitória de Michelle Craske e colaboradores (2014), qual é o mecanismo central de mudança na exposição para pânico?",
      options: [
        "O apagamento permanente do traço original de medo na amígdala por meio da repetição exata do estímulo em ambiente seguro.",
        "A redução obrigatória de pelo menos 50% do SUDS dentro da sessão como condição necessária para consolidar a extinção.",
        "A substituição dos sintomas físicos por respostas de relaxamento incompatíveis mediante contracondicionamento sistemático.",
        "A criação de novas associações inibitórias de segurança que competem com o medo, maximizadas pela violação de expectativa."
      ],
      correctIndex: 3,
      explanation: "Craske et al. (2014) demonstraram que a extinção não apaga a memória de medo, mas constrói novas memórias inibitórias competitivas ('a sensação não gerou colapso'). A violação de expectativa — não a mera queda intra-sessão — impulsiona a mudança."
    },
    {
      id: "tcc-problema-panico-18",
      difficulty: "dificil",
      question: "Sob o modelo de Aprendizagem Inibitória (Craske et al., 2014), qual estratégia reduz melhor o 'retorno do medo' por renovação contextual pós-tratamento?",
      options: [
        "Variar contextos, intensidades e estímulos, retirar sinais de segurança e verbalizar a violação de expectativa.",
        "Repetir as exposições no mesmo horário, local e companhia segura até que a ansiedade inicial caia a zero de forma estável.",
        "Manter um objeto discreto de segurança acessível apenas em deslocamentos longos para estabilizar a confiança do paciente.",
        "Interromper o exercício assim que o desconforto atingir nível moderado para evitar sensibilização autonômica secundária."
      ],
      correctIndex: 0,
      explanation: "Como a aprendizagem inibitória é dependente de contexto, Craske et al. (2014) recomendam variabilidade de locais/intensidades, remoção de sinais de segurança e consolidação verbal do aprendizado para tornar a memória de segurança recuperável."
    },
    {
      id: "tcc-problema-panico-19",
      difficulty: "dificil",
      question: "Como o modelo cognitivo-comportamental explica os ataques de pânico noturnos, nos quais o paciente acorda subitamente em pânico sem pesadelo prévio?",
      options: [
        "Como comprovação de que ataques noturnos são puramente neuroquímicos e refratários ao modelo cognitivo de David Clark.",
        "Como manifestação adulta idêntica ao terror noturno infantil, exigindo intervenção restrita à higiene e restrição do sono.",
        "Como sinal patognomônico de apneia obstrutiva do sono grave sem vínculo com hipervigilância ou sensibilidade à ansiedade.",
        "Como detecção pré-atentiva de variações fisiológicas do sono rapidamente catastrofizadas no instante do despertar."
      ],
      correctIndex: 3,
      explanation: "Mesmo durante transições normais do sono não-REM, o cérebro monitora variações fisiológicas (CO2, frequência cardíaca, microdespertares). Pessoas com alta sensibilidade à ansiedade despertam detectando essas mudanças e disparam o ciclo de Clark."
    },
    {
      id: "tcc-problema-panico-20",
      difficulty: "dificil",
      question: "Após uma exposição no metrô, o paciente diz: 'Não passei mal hoje, mas só porque o trem não parou no túnel e segurei firme na barra'. O que isso revela?",
      options: [
        "Que ocorreu extinção parcial adequada, bastando repetir exatamente o mesmo trajeto segurando a barra nas próximas semanas.",
        "Que a desconfirmação foi bloqueada por proteções e sinais de segurança, exigindo testar o cenário sem apoio.",
        "Que o paciente desenvolveu habituação contextual sólida, mas ainda precisa de reestruturação verbal sobre probabilidades.",
        "Que a exposição in vivo foi precoce demais, indicando retorno exclusivo aos exercícios de psicoeducação sobre luta-ou-fuga."
      ],
      correctIndex: 1,
      explanation: "Atribuir a sobrevivência à barra de ferro ou à ausência de parada protege a crença catastrófica ('escapei por sorte', Salkovskis & Clark). O passo seguinte é soltar o apoio e enfrentar deliberadamente o cenário temido sem sinais de segurança."
    },
    {
      id: "tcc-problema-panico-21",
      difficulty: "dificil",
      question: "Em que consiste a 'extinção aprofundada' (deepened extinction), proposta por Michelle Craske para potencializar a exposição no pânico?",
      options: [
        "Apresentar juntos dois ou mais estímulos temidos já trabalhados em separado para ampliar a violação de expectativa.",
        "Prolongar o tempo de permanência em um único local seguro até que a frequência cardíaca retorne ao basal em repouso.",
        "Associar técnicas de relaxamento muscular profundo ao término de cada exposição interoceptiva para consolidar o alívio.",
        "Conduzir exposições imaginárias prolongadas antes de qualquer contato real com ambientes agorafóbicos movimentados."
      ],
      correctIndex: 0,
      explanation: "Na extinção aprofundada (Craske et al., 2014), combinar múltiplos estímulos temidos (ex.: cafeína/exposição interoceptiva dentro de um elevador lotado sem telefone) eleva a expectativa inicial de catástrofe e aprofunda a aprendizagem inibitória."
    },
    {
      id: "tcc-problema-panico-22",
      difficulty: "dificil",
      question: "Segundo o modelo cognitivo de Clark e a análise funcional, por que a esquiva agorafóbica persiste mesmo após meses sem ataques completos?",
      options: [
        "Porque o cérebro perde o mapeamento espacial dos ambientes evitados, gerando desorientação objetiva ao tentar retornar.",
        "Porque a evitação elimina definitivamente a sensibilidade à ansiedade, restando apenas um hábito motor neutro sem função.",
        "Porque evitar reduz a ansiedade antecipatória por reforço negativo e impede testar se o paciente suportaria o local temido.",
        "Porque a ausência de ataques confirma ao sistema límbico que a ameaça desapareceu apenas enquanto o sujeito fica em casa."
      ],
      correctIndex: 2,
      explanation: "A esquiva agorafóbica é duplamente mantida: traz alívio imediato da ansiedade antecipatória (reforço negativo) e protege a crença catastrófica da testagem empírica ('só não passei mal porque não entrei no shopping', Clark & Beck, 2012)."
    },
    {
      id: "tcc-problema-panico-23",
      difficulty: "dificil",
      question: "Qual cautela clínica a literatura baseada em evidências destaca sobre o uso 'se necessário' (PRN) de benzodiazepínicos durante a TCC do pânico?",
      options: [
        "O uso PRN potencializa a consolidação da aprendizagem inibitória ao impedir picos autonômicos durante a exposição in vivo.",
        "O uso sob demanda pode operar como sinal de segurança e gerar aprendizagem dependente de estado, pedindo diálogo médico.",
        "O psicólogo deve orientar a suspensão abrupta do benzodiazepínico na primeira sessão para assegurar validade experimental.",
        "O uso PRN interfere apenas na exposição interoceptiva em consultório, sem impactar a generalização em locais agorafóbicos."
      ],
      correctIndex: 1,
      explanation: "Tomar ansiolítico de resgate diante da ansiedade reforça a crença de incapacidade sem o fármaco e cria aprendizagem dependente de estado (Craske et al., 2014). O psicólogo nunca suspende medicação sozinho, mas articula com o psiquiatra."
    },
    {
      id: "tcc-problema-panico-24",
      difficulty: "dificil",
      question: "Ao girar na cadeira em exposição interoceptiva, a ansiedade do paciente fica em 7/10 até o fim, sem cair. Como a Aprendizagem Inibitória avalia essa sessão?",
      options: [
        "Como falha terapêutica objetiva, pois sem queda mínima de 50% do SUDS intra-sessão não há formação de memória de extinção.",
        "Como contraindicação formal à exposição interoceptiva, indicando necessidade de substitui-la por relaxamento aplicado.",
        "Como indicação de introduzir distração auditiva na próxima tentativa para forçar o declínio fisiológico da curva ansiosa.",
        "Como potencialmente muito eficaz se a previsão catastrófica foi violada e o paciente descobriu tolerar 7/10 sem colapsar."
      ],
      correctIndex: 3,
      explanation: "Craske et al. (2014) demonstraram que a habituação intra-sessão não prediz confiavelmente a melhora em longo prazo; se o paciente previu desmaiar ou enlouquecer e suportou 7/10 sem catástrofe, houve violação de expectativa altamente curativa."
    }
  ];

  // =========================================================================
  // 3. TOC (TRANSTORNO OBSESSIVO-COMPULSIVO) NA TCC (24 perguntas)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["tcc-problema-toc"] = [
    {
      id: "tcc-problema-toc-01",
      difficulty: "facil",
      question: "No modelo cognitivo-comportamental do TOC formulado por Paul Salkovskis (1985) e Stanley Rachman, o que diferencia pessoas com TOC da população geral quanto às intrusões?",
      options: [
        "Pessoas sem TOC conseguem bloquear pensamentos intrusivos agressivos ou blasfemos antes que atinjam a consciência.",
        "Intrusões ocorrem na maioria das pessoas; o TOC surge da avaliação disfuncional de perigo e hiper-responsabilidade.",
        "Apenas pacientes com TOC experimentam imagens intrusivas indesejadas contrárias aos próprios valores morais pessoais.",
        "No TOC, as intrusões são ego-sintônicas e expressam desejos ocultos que a pessoa tenta reprimir por vergonha social."
      ],
      correctIndex: 1,
      explanation: "Rachman e de Silva (1978) mostraram que mais de 90% das pessoas têm intrusões semelhantes. Salkovskis (1985) explicou que o núcleo do TOC está na avaliação catastrófica e hiper-responsável da intrusão — nunca em desejos ego-sintônicos."
    },
    {
      id: "tcc-problema-toc-02",
      difficulty: "facil",
      question: "Qual intervenção psicoterápica é reconhecida como padrão-ouro (primeira linha) no tratamento do Transtorno Obsessivo-Compulsivo na TCC?",
      options: [
        "Exposição e Prevenção de Resposta (EPR), combinando contato com gatilhos obsessivos e bloqueio de rituais.",
        "Treino de supressão voluntária de pensamentos associado à substituição imediata por imagens mentais positivas.",
        "Relaxamento muscular progressivo isolado aplicado sempre que surgir desconforto ou dúvida obsessiva intensa.",
        "Reestruturação cognitiva voltada a fornecer provas factuais definitivas de que o evento temido jamais ocorrerá."
      ],
      correctIndex: 0,
      explanation: "Iniciada por Victor Meyer (1966) e validada por Edna Foa, Isaac Marks e Stanley Rachman, a EPR é o tratamento psicoterápico de primeira linha no TOC (Öst et al., 2015). Buscar provas definitivas ou suprimir pensamentos alimenta o ciclo obsessivo."
    },
    {
      id: "tcc-problema-toc-03",
      difficulty: "facil",
      question: "Por que os rituais compulsivos e pedidos de reasseguramento fortalecem o TOC ao longo do tempo apesar de produzirem alívio momentâneo?",
      options: [
        "Porque operam por punição negativa, enfraquecendo a tolerância autonômica diante de qualquer estímulo obsessivo novo.",
        "Porque consolidam memórias inibitórias que reduzem o valor preditivo do gatilho apenas dentro do ambiente doméstico.",
        "Porque operam por reforço negativo: o alívio breve reforça o ritual e impede testar a ausência de desastre.",
        "Porque apagam a lembrança do gatilho obsessivo original, obrigando o paciente a repetir a verificação por amnésia."
      ],
      correctIndex: 2,
      explanation: "Na formulação comportamental do TOC (Foa et al., 2012; Cordioli, 2014), o ritual reduz rapidamente a angústia (reforço negativo), reforçando o hábito e mantendo intacta a crença de que o desastre só foi evitado graças à compulsão."
    },
    {
      id: "tcc-problema-toc-04",
      difficulty: "facil",
      question: "Na teoria cognitiva do TOC proposta por Stanley Rachman, o que caracteriza a Fusão Pensamento-Ação (FPA) do tipo moral?",
      options: [
        "Acreditar que simplesmente pensar em uma tragédia eleva a probabilidade física real de que ela venha a acontecer.",
        "Acreditar que omitir uma verificação preventiva diante de uma dúvida remota equivale a provocar intencionalmente um dano.",
        "Acreditar que qualquer decisão cotidiana exige análise moral exaustiva com familiares para eliminar margem de erro.",
        "Acreditar que ter um pensamento intrusivo agressivo ou tabu equivale eticamente a cometer o ato na realidade."
      ],
      correctIndex: 3,
      explanation: "Rachman distinguiu duas dimensões da FPA: na FPA moral, ter um pensamento repugnante é julgado tão imoral quanto praticá-lo; na FPA de probabilidade (distrator A), pensar no evento aumentaria sua chance real. O distrator B descreve o viés de omissão."
    },
    {
      id: "tcc-problema-toc-05",
      difficulty: "facil",
      question: "Na classificação cognitiva do TOC (Rachman), o que define especificamente a Fusão Pensamento-Ação (FPA) de probabilidade?",
      options: [
        "A crença de que apenas pensar em um evento negativo aumenta a probabilidade real de ele acontecer no mundo físico.",
        "A crença de que ter um pensamento indesejado revela um defeito grave de caráter equivalente à prática efetiva do ato.",
        "A tendência de calcular estatísticas reais de acidentes domésticos para planejar medidas racionais de prevenção diária.",
        "A crença metacognitiva de que ruminar continuamente evita surpresas e prepara a mente para lidar com perdas futuras."
      ],
      correctIndex: 0,
      explanation: "Na FPA de probabilidade (Rachman; Clark, 2004), o pensamento recebe poder causal mágico sobre a realidade ('se pensei que minha mãe sofrerá um acidente, isso aumenta a chance'). Não confundir com FPA moral nem com metacrenças positivas da MCT."
    },
    {
      id: "tcc-problema-toc-06",
      difficulty: "facil",
      question: "Qual característica clínica distingue fundamentalmente uma obsessão típica do TOC de um desejo genuíno ou preocupação cotidiana comum?",
      options: [
        "A obsessão é ego-sintônica, congruente com os interesses do paciente e raramente provoca culpa ou necessidade de ocultamento.",
        "A obsessão é ego-distônica: surge de modo intrusivo, contraria os valores nucleares do sujeito e gera angústia intensa.",
        "A obsessão concentra-se exclusivamente em perigos financeiros ou profissionais concretos sem gerar impulsos neutralizadores.",
        "A obsessão desaparece completamente quando o paciente aplica checagens mentais sistemáticas durante poucos minutos."
      ],
      correctIndex: 1,
      explanation: "Obsessões no TOC são tipicamente ego-distônicas (Salkovskis, 1985; Cordioli, 2014): atacam exatamente aquilo que o paciente mais valoriza (família, ética, fé), gerando horror e urgência de neutralização — ao contrário de desejos ego-sintônicos."
    },
    {
      id: "tcc-problema-toc-07",
      difficulty: "facil",
      question: "Na construção colaborativa da hierarquia de exposição na EPR para o TOC, qual ferramenta é usada para graduar o desconforto de cada gatilho?",
      options: [
        "O Diário do Sono padronizado usado para estimar a eficiência de habituação entre as sessões semanais.",
        "Uma lista rígida e universal de dez estímulos idênticos aplicada na mesma ordem a todos os subtipos.",
        "A escala SUDS (Unidades Subjetivas de Desconforto), geralmente graduada de 0 a 10 ou de 0 a 100.",
        "O questionário DBAS criado para mensurar crenças catastróficas sobre efeitos de noites mal dormidas."
      ],
      correctIndex: 2,
      explanation: "No protocolo de EPR (Foa et al., 2012; Cordioli, 2014), terapeuta e paciente elaboram uma hierarquia idiossincrática graduada pela escala SUDS (0–100), após avaliação com instrumentos como a Y-BOCS. A DBAS é escala específica da TCC-I."
    },
    {
      id: "tcc-problema-toc-08",
      difficulty: "facil",
      question: "Além dos rituais motores visíveis (como lavar ou checar), o que caracteriza as 'compulsões mentais' no TOC?",
      options: [
        "Obsessões intrusivas de tema filosófico que ocorrem de forma isolada sem nenhuma tentativa interna de alívio emocional.",
        "Técnicas cognitivas ensinadas pelo terapeuta na EPR para anular imagens intrusivas por meio de frases racionais fixas.",
        "Processos normais de planejamento antecipatório que reduzem incertezas práticas do cotidiano sem caráter repetitivo.",
        "Rituais silenciosos — contar, revisar memórias ou anular uma imagem ruim por outra boa — para aliviar a angústia."
      ],
      correctIndex: 3,
      explanation: "As compulsões mentais — comuns no equivocadamente chamado 'TOC puramente obsessivo' — cumprem exatamente a mesma função mantenedora de reforço negativo que rituais motores (Clark, 2004; Foa et al., 2012) e devem entrar na Prevenção de Resposta."
    },
    {
      id: "tcc-problema-toc-09",
      difficulty: "medio",
      question: "Qual conjunto reúne os domínios cognitivos centrais do TOC consolidados pelo Obsessive Compulsive Cognitions Working Group (OCCWG)?",
      options: [
        "Hiper-responsabilidade, superestimação da ameaça, perfeccionismo, intolerância à incerteza e controle dos pensamentos.",
        "Atenção autofocada em rubor, imagem em perspectiva de observador, processamento antecipatório e autópsia pós-evento.",
        "Desamparo global, privação emocional infantil, esquemas de abandono precoce e modos parentais punitivos internalizados.",
        "Sensibilidade interoceptiva a palpitações, esquiva agorafóbica de transporte público e uso de sinais de segurança físicos."
      ],
      correctIndex: 0,
      explanation: "O OCCWG (1997, 2005) sistematizou seis domínios de crenças obsessivas: responsabilidade inflada, superestimação da ameaça, perfeccionismo, intolerância à incerteza, supervalorização dos pensamentos (incluindo FPA) e necessidade de controlá-los."
    },
    {
      id: "tcc-problema-toc-10",
      difficulty: "medio",
      question: "Um paciente com TOC pergunta cinco vezes na sessão: 'Você tem certeza absoluta de que não atropelei ninguém vindo para cá?'. Qual é o manejo técnico indicado?",
      options: [
        "Confirmar com firmeza e empatia que ele certamente não atropelou ninguém para reduzir a ansiedade antes da EPR.",
        "Reconstituir detalhadamente o trajeto percorrido até o consultório para coletar provas factuais contra a dúvida.",
        "Nomear a busca de reasseguramento, validar a angústia e não dar certeza, convidando a tolerar a dúvida.",
        "Manter silêncio completo e mudar abruptamente de assunto sem explicar ao paciente o racional da intervenção."
      ],
      correctIndex: 2,
      explanation: "A busca de reasseguramento funciona como compulsão interpessoal terceirizada (Foa et al., 2012; Clark, 2004): dar certeza ou revisar o trajeto alivia na hora, mas fortalece a intolerância à incerteza. Deve-se validar e treinar sustentar a dúvida."
    },
    {
      id: "tcc-problema-toc-11",
      difficulty: "medio",
      question: "O que define o fenômeno da 'acomodação familiar' no Transtorno Obsessivo-Compulsivo e qual é seu impacto clínico?",
      options: [
        "O engajamento colaborativo dos parentes na hierarquia de EPR para apoiar o paciente a sustentar a prevenção de resposta.",
        "A participação dos familiares nos rituais, evitações ou pedidos de certeza do paciente, agravando e mantendo o TOC.",
        "O ajuste temporário da rotina doméstica durante a fase aguda de depressão comórbida para preservar o sono noturno.",
        "A decisão dos familiares de romper o diálogo sobre sintomas obsessivos para impedir reforçamento social por atenção."
      ],
      correctIndex: 1,
      explanation: "A acomodação familiar (lavar roupas à parte, abrir portas, responder checagens) nasce do desejo de aliviar a dor do parente, mas está fortemente associada a maior gravidade do TOC e pior resposta clínica (Cordioli, 2014; Foa et al., 2012)."
    },
    {
      id: "tcc-problema-toc-12",
      difficulty: "medio",
      question: "Qual é a finalidade clínica da técnica do 'gráfico de pizza da responsabilidade' (responsibility pie) na terapia cognitiva do TOC?",
      options: [
        "Distribuir o tempo diário gasto em rituais de verificação e limpeza para calcular a taxa semanal de redução sintomática.",
        "Demonstrar que o paciente não tem responsabilidade alguma sobre suas escolhas, transferindo a culpa para fatores externos.",
        "Dividir igualmente entre todos os familiares as tarefas domésticas que estavam sendo executadas por acomodação familiar.",
        "Mapear múltiplos fatores envolvidos em um evento temido, deixando a fatia do paciente por último para redimensionar a culpa."
      ],
      correctIndex: 3,
      explanation: "Na terapia cognitiva do TOC (Salkovskis; Clark, 2004), listar primeiro todos os demais agentes e fatores de um evento temido ajuda o paciente com hiper-responsabilidade a redimensionar realisticamente sua parcela sem buscar isenção absoluta."
    },
    {
      id: "tcc-problema-toc-13",
      difficulty: "medio",
      question: "Para obsessões de dano futuro ou temas religiosos/morais impossíveis de encenar fisicamente, qual modalidade é integrada à EPR?",
      options: [
        "Exposição imaginal por meio de roteiros detalhados do cenário temido, lidos ou ouvidos sem neutralizações mentais.",
        "Debate filosófico e teológico aprofundado com o paciente até demonstrar logicamente a ausência de pecado ou risco.",
        "Substituição sistemática da cena obsessiva por uma imagem mental segura e calma sempre que a ansiedade subir.",
        "Treino de distração auditiva imediata para interromper o processamento imaginativo antes de atingir pico de SUDS."
      ],
      correctIndex: 0,
      explanation: "A exposição imaginal (Foa et al., 2012) enfrenta medos nucleares não reproduzíveis in vivo (ex.: causar tragédia futura ou condenação), sempre acoplada à prevenção de neutralizações. Debater teologia ou substituir por imagem calma vira ritual."
    },
    {
      id: "tcc-problema-toc-14",
      difficulty: "medio",
      question: "Muitos pacientes com TOC de simetria ou ordenação fazem rituais não por medo de catástrofe, mas por sensação de 'incompletude' (NJRE). Como a EPR atua nesses casos?",
      options: [
        "Classificando o caso fora do espectro do TOC, pois o diagnóstico exige crença explícita de perigo catastrófico iminente.",
        "Expondo a objetos assimétricos ou tarefas 'imperfeitas' sem corrigir, treinando tolerar a incompletude.",
        "Ensinando métodos organizados mais rápidos para alcançar o alinhamento perfeito em menos tempo e reduzir o sofrimento.",
        "Substituindo a EPR por reestruturação cognitiva verbal, uma vez que não há risco objetivo a ser desconfirmado na prática."
      ],
      correctIndex: 1,
      explanation: "Experiências 'not just right' (NJRE / incompletude) são motivadores centrais em diversos subtipos de TOC (Clark, 2004). A EPR expõe deliberadamente ao desalinhamento e bloqueia o ritual corretivo até o paciente aprender que tolera o desconforto."
    },
    {
      id: "tcc-problema-toc-15",
      difficulty: "medio",
      question: "Por que tentar ativamente 'não pensar na obsessão' (supressão de pensamento, ilustrada no efeito do urso branco de Wegner) piora o TOC?",
      options: [
        "Porque o esforço de monitorar se o pensamento sumiu o reativa com efeito rebote, elevando frequência e sensação de descontrole.",
        "Porque a supressão de pensamento esgota rapidamente a memória de trabalho, impedindo o paciente de realizar rituais motores.",
        "Porque suprimir imagens mentais produz habituação artificial rápida que mascara o transtorno durante as sessões clínicas.",
        "Porque o processo irônico de controle ocorre apenas quando o paciente não utiliza técnicas complementares de respiração lenta."
      ],
      correctIndex: 0,
      explanation: "No processo irônico de controle mental (Wegner; Clark, 2004), vigiar se o pensamento desapareceu mantém sua ativação acessível, gerando efeito rebote e reforçando a crença do OCCWG de que controlar pensamentos é urgente e impossível."
    },
    {
      id: "tcc-problema-toc-16",
      difficulty: "medio",
      question: "Qual é a condução clinicamente recomendada para reduzir uma acomodação familiar antiga e intensa em um jovem com TOC de limpeza?",
      options: [
        "Orientar os pais a cortarem todas as acomodações de modo súbito e unilateral já no dia seguinte para forçar extinção rápida.",
        "Excluir os familiares do acompanhamento clínico para garantir a autonomia individual do paciente nas tarefas de EPR.",
        "Psicoeducar família e paciente sem culpabilização e pactuar um plano gradual e transparente de retirada das acomodações.",
        "Manter as acomodações familiares inalteradas durante todo o tratamento para evitar conflitos domésticos na fase de exposição."
      ],
      correctIndex: 2,
      explanation: "Na clínica do TOC (Cordioli, 2014; Foa et al., 2012), cortar acomodações abruptamente e sem combinação gera crises e ruptura; o caminho eficaz é psicoeducar com empatia e retirar acomodações gradualmente em sintonia com a hierarquia de EPR."
    },
    {
      id: "tcc-problema-toc-17",
      difficulty: "dificil",
      question: "Um pai com TOC sofre com intrusões de ferir a filha recém-nascida e esconde facas. Como Salkovskis enquadra o contraste 'Teoria A vs. Teoria B'?",
      options: [
        "Teoria A: 'Tenho desejo reprimido de agressão'; Teoria B: 'Preciso rezar e checar as facas até o impulso desaparecer'.",
        "Teoria A: 'Sou perigoso e devo vigiar facas'; Teoria B: 'Sou pai cuidadoso sofrendo de medo excessivo de intrusões'.",
        "Teoria A: 'O risco real é baixo mas existe'; Teoria B: 'Devo manter distância física da bebê até concluir 12 sessões verbais'.",
        "Teoria A: 'Meus pensamentos causam o dano'; Teoria B: 'Devo substituir cada pensamento agressivo por uma imagem afetuosa'."
      ],
      correctIndex: 1,
      explanation: "A técnica Teoria A vs. Teoria B de Paul Salkovskis contrapõe a hipótese do perigo real ('sou perigoso') à hipótese do problema de ansiedade/avaliação ('tenho medo excessivo de intrusões ego-distônicas'), guiando experimentos e EPR sem rituais."
    },
    {
      id: "tcc-problema-toc-18",
      difficulty: "dificil",
      question: "Na EPR de contaminação, o paciente toca a maçaneta sem lavar as mãos, mas repete mentalmente: 'A sala é limpa, já lavei hoje, nada vai ocorrer'. Qual é o problema clínico?",
      options: [
        "Nenhum problema relevante, pois a prevenção de resposta no TOC exige apenas interromper a compulsão motora observável.",
        "O paciente está aplicando corretamente a reestruturação cognitiva para acelerar a queda da curva de SUDS na sessão.",
        "O paciente demonstra alta flexibilidade metacognitiva ao dialogar racionalmente com o pensamento durante o contato.",
        "Trata-se de auto-reasseguramento mental encoberto que funciona como neutralização e sabota a violação de expectativa."
      ],
      correctIndex: 3,
      explanation: "Foa et al. (2012) e Clark (2004) destacam que auto-reasseguramento repetitivo durante a exposição opera como compulsão mental neutralizadora. Na EPR eficaz, o paciente sustenta a incerteza ('talvez haja germes e eu suporto não saber')."
    },
    {
      id: "tcc-problema-toc-19",
      difficulty: "dificil",
      question: "Qual distinção separa a intervenção cognitiva terapêutica da compulsão mental de 'analisar provas' em subtipos como TOC de relacionamento ou moral?",
      options: [
        "A terapia cognitiva mira a intolerância à incerteza sem prometer garantia; debater o conteúdo obsessivo vira ritual mental.",
        "A terapia cognitiva busca alcançar 100% de certeza lógica sobre a dúvida antes de iniciar qualquer exercício de exposição.",
        "Não existe diferença funcional entre ambas, motivo pelo qual qualquer diálogo cognitivo é formalmente proibido no TOC.",
        "A compulsão mental limita-se a repetições numéricas silenciosas, enquanto analisar sentimentos é sempre reestruturação válida."
      ],
      correctIndex: 0,
      explanation: "Um erro clínico clássico (Clark, 2004; Foa et al., 2012) é transformar o questionamento socrático em debate infinito de provas sobre o conteúdo ('será que amo mesmo?'), o que vira ritual de reasseguramento. O alvo é a relação com a dúvida."
    },
    {
      id: "tcc-problema-toc-20",
      difficulty: "dificil",
      question: "No modelo cognitivo de Paul Salkovskis (1985), o que caracteriza o 'viés de omissão' nos rituais de prevenção de dano do TOC?",
      options: [
        "A tendência de o paciente negar sua participação em erros reais do passado para evitar vergonha externa diante da família.",
        "A recusa sistemática em relatar pensamentos intrusivos tabu ao terapeuta por medo de julgamento ético ou internação.",
        "A crença de que deixar de impedir um dano remoto (omissão) equivale moralmente a provocá-lo ativamente (comissão).",
        "O esquecimento seletivo das verificações já realizadas causado pela hipervigilância motora durante o ritual compulsivo."
      ],
      correctIndex: 2,
      explanation: "Salkovskis (1985) mostrou que, na hiper-responsabilidade do TOC, não agir diante de um risco ínfimo (como não recolher um caco na rua por medo de furar um pneu) é sentido como moralmente igual a causar deliberadamente um acidente."
    },
    {
      id: "tcc-problema-toc-21",
      difficulty: "dificil",
      question: "Como o modelo de Aprendizagem Inibitória (Craske et al., 2014) refinou a condução contemporânea da Exposição e Prevenção de Resposta no TOC?",
      options: [
        "Passou a exigir prova objetiva de risco zero antes de propor cada passo da hierarquia para assegurar adesão plena.",
        "Deslocou o foco da queda do SUDS na sessão para violação de expectativas, tolerância à incerteza e variação.",
        "Substituiu a prevenção de compulsões mentais por técnicas de relaxamento guiado aplicadas no pico da angústia obsessiva.",
        "Determinou que a hierarquia deve avançar em ordem estritamente linear, proibindo combinar estímulos ou variar cenários."
      ],
      correctIndex: 1,
      explanation: "Sob a Aprendizagem Inibitória (Craske et al., 2014), a EPR moderna prioriza testar previsões ('não chequei e tolerei a incerteza sem colapsar'), variar contextos e remover sinais de segurança, em vez de depender só da habituação intra-sessão."
    },
    {
      id: "tcc-problema-toc-22",
      difficulty: "dificil",
      question: "Na avaliação diferencial de pensamentos intrusivos violentos ou sexuais no TOC, qual critério é decisivo para evitar erro diagnóstico iatrogênico?",
      options: [
        "Classificar qualquer pensamento agressivo recorrente como traço antissocial encoberto caso o paciente evite objetos cortantes.",
        "Presumir que todo pensamento de ferir alguém implica risco iminente de passagem ao ato e acionar contenção imediata.",
        "Evitar investigar o teor exato das imagens intrusivas durante a anamnese para não reforçar a fusão pensamento-ação.",
        "Checar se as intrusões são ego-distônicas com horror e evitação protetora, distinguindo-as de intenção ou psicose."
      ],
      correctIndex: 3,
      explanation: "Confundir obsessões ego-distônicas de dano com intenção violenta real produz grave iatrogenia (Clark, 2004; Cordioli, 2014). Pacientes com TOC de dano são hiper-escrupulosos, sofrem horror com a intrusão e evitam o perigo justamente por seus valores."
    },
    {
      id: "tcc-problema-toc-23",
      difficulty: "dificil",
      question: "Qual estratégia clínica é recomendada no manejo do 'TOC com baixo insight' (crenças obsessivas supervalorizadas ou quase delirantes)?",
      options: [
        "Confrontar vigorosamente a irracionalidade das crenças na primeira sessão até o paciente reconhecer o caráter absurdo do ritual.",
        "Contraindicar definitivamente a TCC e a EPR, pois protocolos cognitivo-comportamentais exigem insight preservado desde o início.",
        "Reforçar aliança, usar entrevista motivacional, iniciar experimentos suaves e articular farmacoterapia para viabilizar a EPR.",
        "Validar integralmente o risco temido e acompanhar o paciente nos rituais de verificação para construir vínculo terapêutico."
      ],
      correctIndex: 2,
      explanation: "No TOC com baixo insight ou grave (Foa et al., 2012; Cordioli, 2014), confronto direto gera abandono e participar de rituais mantém o quadro. Entrevista motivacional, foco nos custos de vida, experimentos graduais e ISRS viabilizam a EPR."
    },
    {
      id: "tcc-problema-toc-24",
      difficulty: "dificil",
      question: "Na fase de prevenção de recaídas da TCC para o TOC, qual formulação expressa corretamente a meta terapêutica realista após a alta?",
      options: [
        "Erradicar definitivamente o surgimento de qualquer pensamento intrusivo estranho por meio do controle atencional contínuo.",
        "Interpretar o retorno eventual de uma única obsessão após a alta como sinal objetivo de recaída completa e falha da EPR.",
        "Manter um protocolo diário perpétuo de checagens mentais rápidas para assegurar que nenhum ritual antigo retorne.",
        "Aceitar que intrusões continuarão surgindo como ruído normal, respondendo sem rituais e aplicando auto-EPR em lapsos."
      ],
      correctIndex: 3,
      explanation: "Como intrusões são universais (Rachman & de Silva, 1978), a meta da prevenção de recaídas (Foa et al., 2012; Cordioli, 2014) não é zerar pensamentos, mas diferenciar lapso de recaída, sustentar a abertura à incerteza e usar auto-EPR."
    }
  ];

  // =========================================================================
  // 4. ANSIEDADE SOCIAL (FOBIA SOCIAL) NA TCC (24 perguntas)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["tcc-problema-fobia-social"] = [
    {
      id: "tcc-problema-fobia-social-01",
      difficulty: "facil",
      question: "No modelo cognitivo da Ansiedade Social de David M. Clark e Adrian Wells (1995), qual mudança atencional ocorre quando o sujeito entra em situação social temida?",
      options: [
        "A atenção volta-se para dentro (autofoco), monitorando rubor, tremor e voz em vez de observar os interlocutores.",
        "A atenção fixa-se exclusivamente nas expressões faciais dos outros, ignorando quaisquer sensações autonômicas internas.",
        "A atenção alterna rapidamente entre múltiplos ruídos ambientais externos, reduzindo a percepção subjetiva de nervosismo.",
        "A atenção desativa o processamento interoceptivo, permitindo que a pessoa avalie o próprio desempenho com precisão neutra."
      ],
      correctIndex: 0,
      explanation: "Para Clark e Wells (1995), a atenção autofocada é a engrenagem central da fobia social: ao monitorar sinais internos, o paciente perde pistas reais amigáveis ou neutras da plateia e amplifica sua sensação de vulnerabilidade."
    },
    {
      id: "tcc-problema-fobia-social-02",
      difficulty: "facil",
      question: "Qual temor nuclear define o Transtorno de Ansiedade Social (TAS) na formulação cognitivo-comportamental?",
      options: [
        "O medo de sofrer infarto, sufocamento ou colapso físico inesperado em locais públicos sem acesso imediato a socorro.",
        "O medo intenso de avaliação negativa, julgamento, humilhação ou rejeição em interações sociais ou de desempenho.",
        "A ausência estável de interesse ou motivação para estabelecer vínculos afetivos, amizades ou pertencimento grupal.",
        "O medo de cometer um dano moral irreparável a terceiros por omissão, seguido de rituais compulsivos de verificação."
      ],
      correctIndex: 1,
      explanation: "No TAS (Clark & Wells, 1995; Rapee & Heimberg, 1997), o sujeito deseja fortemente causar boa impressão, mas duvida de sua capacidade e teme que sinais de ansiedade ou falhas resultem em humilhação ou rejeição — distinto do pânico e do TOC."
    },
    {
      id: "tcc-problema-fobia-social-03",
      difficulty: "facil",
      question: "No modelo de Clark e Wells (1995), o que significa a 'perspectiva de observador' na autoimagem social do paciente?",
      options: [
        "Enxergar a interação pelos próprios olhos (perspectiva de campo), registrando reações observáveis reais da audiência.",
        "Solicitar a um colega confiável que filme discretamente reuniões reais para avaliar posteriormente o desempenho verbal.",
        "Visualizar-se 'de fora', pelos olhos críticos imaginados da plateia, exagerando tremor, rubor e aparência desajeitada.",
        "Observar os eventos mentais de forma desapegada como nuvens passando, sem se identificar com a ansiedade presente."
      ],
      correctIndex: 2,
      explanation: "Clark e Wells (1995) mostraram que pacientes com TAS geram imagens mentais em terceira pessoa ('perspectiva de observador') construídas a partir de sensações internas, tratando essa caricatura como retrato literal de como aparecem aos outros."
    },
    {
      id: "tcc-problema-fobia-social-04",
      difficulty: "facil",
      question: "Qual alternativa apresenta exemplos típicos de 'comportamentos de segurança' no Transtorno de Ansiedade Social?",
      options: [
        "Fazer pausas breves para pensar, manter contato visual natural e admitir espontaneamente quando não sabe uma resposta.",
        "Carregar oxímetro de dedo, sentar-se próximo à saída de emergência e evitar exercícios que elevem a frequência cardíaca.",
        "Repetir mentalmente frases protetoras e checar fechaduras múltiplas vezes para prevenir tragédias com familiares.",
        "Ensaiar cada frase antes de falar, evitar contato visual, falar depressa e usar roupas grossas contra o suor."
      ],
      correctIndex: 3,
      explanation: "Na Ansiedade Social (Clark & Wells, 1995; Hofmann & Otto, 2017), comportamentos de segurança visam esconder sinais de nervosismo ou evitar críticas — como decorar falas, apertar o copo, evitar olhar nos olhos ou falar o mínimo possível."
    },
    {
      id: "tcc-problema-fobia-social-05",
      difficulty: "facil",
      question: "Na formulação cognitiva da Ansiedade Social, o que caracteriza o 'processamento antecipatório'?",
      options: [
        "A ruminação preocupada ANTES do evento social, revivendo vexames passados, prevendo falhas e planejando defesas.",
        "A revisão objetiva do roteiro de slides e do tempo disponível na véspera de uma palestra técnica no trabalho.",
        "A autópsia autocrítica realizada APÓS o encerramento de uma festa, selecionando cada pausa como prova de rejeição.",
        "O experimento comportamental de prever por escrito como se aparecerá em vídeo antes de assistir à gravação."
      ],
      correctIndex: 0,
      explanation: "No processamento antecipatório (Clark & Wells, 1995), o paciente já chega à situação social hiperativado, focado em si e carregado de lembranças de humilhação. A revisão após o evento chama-se processamento pós-evento (distrator C)."
    },
    {
      id: "tcc-problema-fobia-social-06",
      difficulty: "facil",
      question: "O que caracteriza o 'processamento pós-evento' (ou 'autópsia social') no Transtorno de Ansiedade Social?",
      options: [
        "A análise prévia de possíveis erros e o ensaio mental de frases protetoras horas antes de entrar em uma reunião.",
        "A ruminação autocrítica detalhada APÓS a interação, reinterpretando pausas e olhares sob viés negativo como prova de vexame.",
        "O registro objetivo de evidências externas observadas no interlocutor para atualizar crenças condicionais após um experimento.",
        "A prática de atenção externa em situações cotidianas para testar normas reais sobre pequenos deslizes comunicacionais."
      ],
      correctIndex: 1,
      explanation: "Clark e Wells (1995) descreveram que, mesmo após interações bem-sucedidas, o processamento pós-evento revisita o encontro pela ótica da autoimagem negativa e das sensações internas, distorcendo a memória e reforçando a esquiva futura."
    },
    {
      id: "tcc-problema-fobia-social-07",
      difficulty: "facil",
      question: "Qual é o objetivo clínico do treino de deslocamento atencional para o ambiente externo na TCC da Ansiedade Social?",
      options: [
        "Vigiar com mais precisão os sinais de rubor e tremor para aplicar rapidamente técnicas discretas de controle corporal.",
        "Decorar as expressões faciais de todos os presentes para verificar se alguém demonstrou tédio ou reprovação sutil.",
        "Mudar o foco dos sintomas internos para o interlocutor e a conversa, coletando pistas que desmentem a catástrofe.",
        "Distrair a mente do conteúdo da conversa para impedir o surgimento de pensamentos automáticos durante o diálogo."
      ],
      correctIndex: 2,
      explanation: "Treinar foco externo (Clark & Wells, 1995; Hope et al., 2019) não é distração nem vigilância de ameaças: consiste em engajar-se genuinamente na fala do outro e na cena real, reduzindo o autofoco e expondo crenças a dados objetivos."
    },
    {
      id: "tcc-problema-fobia-social-08",
      difficulty: "facil",
      question: "Em que consistem os experimentos de descatastrofização (ou de 'imperfeição social') na TCC da Ansiedade Social?",
      options: [
        "Treinos sistemáticos de oratória formal para garantir fluência impecável e eliminar qualquer hesitação em público.",
        "Situações em que o paciente provoca propositalmente conflitos interpessoais duros para fortalecer a tolerância à rejeição.",
        "Aplicações repetidas de questionários sobre normas de etiqueta profissional para reduzir a incerteza antes de eventos.",
        "Testes planejados cometendo pequenos deslizes benignos (pausar, derrubar algo) para verificar a reação real das pessoas."
      ],
      correctIndex: 3,
      explanation: "Nos experimentos de descatastrofização (Clark & Wells; Hofmann & Otto, 2017), pequenas 'imperfeições' intencionais (fazer uma pausa, deixar cair uma moeda, pedir informação hesitando) testam previsões catastróficas e revelam reações alheias benignas."
    },
    {
      id: "tcc-problema-fobia-social-09",
      difficulty: "medio",
      question: "Por que os comportamentos de segurança na Ansiedade Social frequentemente produzem uma 'profecia autorrealizável' (contaminação da interação)?",
      options: [
        "Porque evitar olhar nos olhos e falar pouco faz parecer frio ou distante, esfriando a resposta dos interlocutores.",
        "Porque os comportamentos de segurança eliminam os sinais físicos de nervosismo, mas impedem a formação de memória episódica.",
        "Porque os interlocutores conseguem identificar exatamente quais pensamentos catastróficos o paciente está ensaiando na mente.",
        "Porque o esforço para parecer extrovertido e expansivo costuma levar o paciente a monopolizar a conversa de forma agressiva."
      ],
      correctIndex: 0,
      explanation: "Clark e Wells (1995) demonstraram os custos interpessoais dos comportamentos de segurança: ao se fechar para não parecer ansioso, o paciente sinaliza desinteresse, levando os outros a se afastarem — o que 'confirma' sua crença de rejeição."
    },
    {
      id: "tcc-problema-fobia-social-10",
      difficulty: "medio",
      question: "Qual experimento clássico nas primeiras sessões do protocolo de Clark e Wells faz o paciente comprovar o impacto do autofoco e dos comportamentos de segurança?",
      options: [
        "Expor imediatamente o paciente a um discurso improvisado diante de um grande auditório sem preparação clínica prévia.",
        "Comparar duas conversas breves: uma com autofoco e proteções, e outra com foco externo sem comportamentos de segurança.",
        "Solicitar que o paciente evite interações sociais por duas semanas para medir a queda basal da ansiedade antecipatória.",
        "Aplicar um inventário extenso de habilidades sociais antes de iniciar sessões exclusivas de treino de assertividade."
      ],
      correctIndex: 1,
      explanation: "O experimento comparativo em duas condições (com vs. sem autofoco e proteções) é um marco do protocolo de Clark e Wells: o paciente sente na prática que monitorar-se e usar proteções piora a ansiedade e trava a fluência conversacional."
    },
    {
      id: "tcc-problema-fobia-social-11",
      difficulty: "medio",
      question: "Como deve ser conduzida a técnica de 'feedback por vídeo' no protocolo de Clark e Wells para corrigir efetivamente a autoimagem distorcida?",
      options: [
        "Exibir a gravação sem preparo prévio e pedir ao paciente que liste os defeitos visíveis para corrigi-los depois.",
        "Editar a gravação suavizando sinais visíveis de tensão para reforçar a autoeficácia inicial do paciente diante da câmera.",
        "Especificar antes as previsões concretas ('tremor 9/10, rosto roxo') e assistir como a um estranho, focando só no visível.",
        "Evitar gravar a fala para não elevar o desconforto, substituindo o vídeo pelo relato tranquilizador do próprio terapeuta."
      ],
      correctIndex: 2,
      explanation: "Sem preparação prévia, o paciente assiste ao vídeo reativando o que sentiu por dentro e segue se julgando. Quantificar previsões concretas antes e adotar o olhar objetivo de um desconhecido (Clark & Wells) gera forte violação da autoimagem."
    },
    {
      id: "tcc-problema-fobia-social-12",
      difficulty: "medio",
      question: "Quais são os três níveis de crenças e pressupostos que estruturam a vulnerabilidade na Ansiedade Social segundo Clark e Wells (1995)?",
      options: [
        "Hiper-responsabilidade moral, intolerância à incerteza sobre danos futuros e necessidade rígida de controlar pensamentos.",
        "Crenças metacognitivas positivas sobre preocupação, metacrenças negativas de perda de controle e monitoramento de ameaças.",
        "Crenças catastróficas sobre sinais cardíacos, sensibilidade à ansiedade interoceptiva e previsão de colapso sem socorro.",
        "Padrões excessivos, regras condicionais ('mostrar nervosismo = rejeição') e crenças nucleares de inadequação."
      ],
      correctIndex: 3,
      explanation: "Clark e Wells (1995) articulam três camadas: padrões elevadíssimos ('preciso ser sempre brilhante'), pressupostos condicionais ('um erro = humilhação') e crenças incondicionais sobre o self ('sou estranho/inadequado')."
    },
    {
      id: "tcc-problema-fobia-social-13",
      difficulty: "medio",
      question: "No modelo cognitivo-comportamental de Ronald Rapee e Richard Heimberg (1997) para a Ansiedade Social, o que dispara a estimativa de ameaça social?",
      options: [
        "A discrepância entre a imagem distorcida de como se aparece à plateia e o padrão exigente atribuído a ela.",
        "A ausência completa de representação mental do próprio desempenho durante situações de avaliação interpessoal.",
        "O confronto entre metas conscientes de desempenho e a desativação do sistema simpático diante da plateia.",
        "A incapacidade neurológica de decodificar expressões faciais neutras em contextos grupais sem feedback verbal."
      ],
      correctIndex: 0,
      explanation: "Rapee e Heimberg (1997) destacam a comparação enviesada entre a representação mental do self vista pela audiência (superestimando defeitos) e o padrão que se supõe que a audiência exige (superestimado), prevendo avaliação negativa severa."
    },
    {
      id: "tcc-problema-fobia-social-14",
      difficulty: "medio",
      question: "Como o 'efeito holofote' (spotlight effect) e a ilusão de transparência alimentam as distorções da Ansiedade Social?",
      options: [
        "Indicam que pessoas tímidas atraem objetivamente atenção microscópica da maioria dos desconhecidos em locais públicos.",
        "Levam o sujeito a superestimar drasticamente o quanto os outros reparam em seus detalhes e percebem seu nervosismo interno.",
        "Referem-se ao medo específico de falar sob iluminação forte de palco, sem relação com conversas informais cotidianas.",
        "Descrevem a tendência de pessoas ansiosas de não notar quando estão sendo abertamente elogiadas por colegas de trabalho."
      ],
      correctIndex: 1,
      explanation: "O efeito holofote (Gilovich) e a ilusão de transparência fazem o paciente presumir que todos observam cada pausa ou rubor, quando na realidade a plateia está focada sobretudo em si mesma — hipótese testada em surveys e feedback em vídeo."
    },
    {
      id: "tcc-problema-fobia-social-15",
      difficulty: "medio",
      question: "Qual manejo cognitivo-comportamental interrompe eficazmente o processamento pós-evento ('autópsia social') após um encontro ou apresentação?",
      options: [
        "Revisar detalhadamente cada frase dita por duas horas para listar falhas concretas e evitar repeti-las na próxima vez.",
        "Consultar repetidamente diversos participantes do evento para confirmar com segurança se causou boa impressão geral.",
        "Avaliar custos da ruminação, notar o viés do autofoco na memória e redirecionar a atenção para o presente.",
        "Suspender novos encontros sociais até que o paciente consiga lembrar da interação anterior sem qualquer desconforto."
      ],
      correctIndex: 2,
      explanation: "Na TCC (Clark & Wells, 1995), o paciente aprende que a 'autópsia social' não gera aprendizado objetivo, pois revisa apenas sensações internas enviesadas; avaliam-se prós e contras e pratica-se desengajamento atencional sem pedir reasseguramento."
    },
    {
      id: "tcc-problema-fobia-social-16",
      difficulty: "medio",
      question: "Um paciente teme que percebam suas mãos tremendo ao assinar no banco e trava os músculos para disfarçar. Qual experimento é coerente com a TCC do TAS?",
      options: [
        "Delegar todas as assinaturas presenciais a familiares enquanto pratica relaxamento muscular em casa por seis meses.",
        "Segurar a caneta com ainda mais força e usar mangas compridas para testar se o tremor fica totalmente invisível aos outros.",
        "Usar uma dose pontual de calmante antes de ir à agência para garantir uma primeira experiência livre de ansiedade.",
        "Permitir ou até amplificar levemente o tremor ao assinar em público, mantendo foco externo para checar a reação real."
      ],
      correctIndex: 3,
      explanation: "Travamento muscular costuma até piorar o tremor! Permitir ou exagerar levemente o sintoma temido sem proteções, observando externamente os outros (Clark & Wells), viola a previsão de zombaria e descatastrofiza a visibilidade do nervosismo."
    },
    {
      id: "tcc-problema-fobia-social-17",
      difficulty: "dificil",
      question: "Por que estudos de David Clark indicam que disputar pensamentos verbalmente DURANTE a interação social pode ser contraproducente na Ansiedade Social?",
      options: [
        "Porque tentar convencer-se mentalmente durante a conversa mantém a atenção autofocada e vira comportamento de segurança.",
        "Porque pacientes com Ansiedade Social apresentam prejuízo cognitivo que impede avaliar evidências verbais na terapia.",
        "Porque o protocolo de Clark e Wells abandona completamente o modelo cognitivo em favor de exposição puramente mecânica.",
        "Porque apenas a farmacoterapia com ISRS consegue modificar crenças condicionais em pacientes com fobia social generalizada."
      ],
      correctIndex: 0,
      explanation: "No protocolo de Clark e Wells (Mayo-Wilson et al., 2014), argumentar consigo mesmo durante a conversa compete com a escuta do interlocutor e mantém o autofoco. Por isso priorizam-se experimentos comportamentais com atenção externa sem proteções."
    },
    {
      id: "tcc-problema-fobia-social-18",
      difficulty: "dificil",
      question: "No modelo de Clark e Wells (1995), como o 'raciocínio emocional' combinado à atenção autofocada distorce a avaliação do desempenho social?",
      options: [
        "Leva o sujeito a ignorar sinais físicos internos e depender exclusivamente de elogios externos para validar sua competência.",
        "Faz o sujeito inferir como parece aos outros a partir de sensações internas ('sinto calor -> pareço ridiculamente vermelho').",
        "Produz uma desconexão total entre a memória de trabalho e a ansiedade, eliminando a perspectiva de observador em público.",
        "Atua apenas em interações com figuras de autoridade, desaparecendo quando o paciente conversa com colegas da mesma idade."
      ],
      correctIndex: 1,
      explanation: "Clark e Wells destacam o raciocínio emocional aplicado à aparência: usar informação interoceptiva ('sinto-me ansioso/quente') como prova de como se está visível externamente. Feedback por vídeo quebra diretamente essa equivalência ilusória."
    },
    {
      id: "tcc-problema-fobia-social-19",
      difficulty: "dificil",
      question: "Quando a imagem em perspectiva de observador no TAS vincula-se a memórias precoces congeladas de bullying ou humilhação, qual técnica moderna foi integrada ao protocolo de Clark?",
      options: [
        "Treino auditivo de atenção dividida (ATT) aplicado diariamente para bloquear a recuperação de lembranças escolares.",
        "Exposição interoceptiva repetida com hiperventilação para dessensibilizar as sensações físicas associadas à vergonha.",
        "Reescrita imaginativa de memórias (imagery rescripting) com discriminação passado-presente para atualizar o significado.",
        "Evitação deliberada de qualquer menção à infância para manter o protocolo estritamente focado em tarefas comportamentais."
      ],
      correctIndex: 2,
      explanation: "Estudos de Wild, Hackmann e Clark incorporaram a reescrita imaginativa de memórias sociais traumáticas ao protocolo de TCC para TAS, atualizando o significado congelado da humilhação precoce que disparava a imagem negativa de observador."
    },
    {
      id: "tcc-problema-fobia-social-20",
      difficulty: "dificil",
      question: "O que distingue um 'experimento comportamental orientado ao teste de crenças' (Clark & Wells) da 'exposição repetitiva tradicional por habituação' no TAS?",
      options: [
        "O experimento comportamental evita provocar ansiedade moderada, enquanto a exposição clássica exige picos máximos de SUDS.",
        "A exposição tradicional sempre recorre a gravações em vídeo, enquanto experimentos comportamentais ocorrem só na imaginação.",
        "Não há diferença metodológica relevante entre ambos, variando apenas a terminologia empregada pelos manuais clínicos.",
        "O experimento testa previsões específicas abandonando proteções com foco externo; a exposição mera pode manter autofoco."
      ],
      correctIndex: 3,
      explanation: "Muitos pacientes com TAS 'expõem-se' diariamente ao trabalho há anos sem melhorar porque mantêm autofoco e comportamentos de segurança! O experimento comportamental (Clark & Wells) muda as condições da experiência para testar diretamente a crença."
    },
    {
      id: "tcc-problema-fobia-social-21",
      difficulty: "dificil",
      question: "O que descreve o construto 'medo da avaliação positiva' (FPE), estudado por Justin Weeks e Richard Heimberg no Transtorno de Ansiedade Social?",
      options: [
        "O desconforto diante de elogios ou destaque por temer que elevem expectativas alheias e aumentem o risco de decepção futura.",
        "A rejeição de elogios motivada exclusivamente por modéstia cultural saudável sem relação com ansiedade de desempenho.",
        "A euforia excessiva após aprovação social que leva o paciente a negligenciar os comportamentos de segurança na sessão seguinte.",
        "Um fenômeno restrito ao Transtorno Obsessivo-Compulsivo de escrupulosidade, ausente nos quadros de fobia social pura."
      ],
      correctIndex: 0,
      explanation: "Weeks e Heimberg demonstraram que no TAS não há apenas medo de avaliação negativa, mas também medo da avaliação positiva: receber destaque coloca o indivíduo sob o holofote e eleva o padrão percebido, disparando temor de queda futura."
    },
    {
      id: "tcc-problema-fobia-social-22",
      difficulty: "dificil",
      question: "Para testar crenças rígidas sobre normas sociais ('se eu corar ou pausar 3 segundos, acharão que sou incompetente'), qual recurso o protocolo de Clark e Wells usa além dos testes em campo?",
      options: [
        "Treino diário de dicção e postura diante do espelho para assegurar controle total sobre pausas e expressão facial.",
        "Mini-pesquisas de opinião (surveys) perguntando a pessoas comuns como realmente avaliam sinais humanos de nervosismo.",
        "Anotação secreta das falhas comunicacionais de colegas de trabalho para provar que outros também erram mais.",
        "Pausa temporária em interações profissionais até o paciente adquirir domínio completo da reestruturação escrita."
      ],
      correctIndex: 1,
      explanation: "As mini-pesquisas (surveys) coletam opiniões reais de pessoas comuns sobre corar, suar ou hesitar. Descobrir que a maioria enxerga tais sinais como normais, humanos ou irrelevantes desmonta diretamente regras condicionais rígidas."
    },
    {
      id: "tcc-problema-fobia-social-23",
      difficulty: "dificil",
      question: "Como a literatura baseada em evidências analisa a relação entre Ansiedade Social e suposto 'déficit de habilidades sociais'?",
      options: [
        "Todo paciente com TAS apresenta déficit estrutural severo de habilidades sociais, tornando o treino de oratória a primeira etapa.",
        "Habilidades sociais são traços temperamentais fixos, de modo que intervenções comportamentais pouco influenciam o desempenho.",
        "A maioria possui boas habilidades inibidas por autofoco e proteções; treinos mecânicos podem até virar novas regras rígidas.",
        "Treino isolado de habilidades sociais supera consistentemente a terapia cognitiva de Clark e Wells em metanálises clínicas."
      ],
      correctIndex: 2,
      explanation: "Um erro clínico clássico (Clark & Wells; Mayo-Wilson et al., 2014) é tratar TAS como simples falta de habilidade: muitas vezes as habilidades emergem ao remover autofoco e proteções, enquanto roteiros rígidos de treino podem virar novos comportamentos de segurança."
    },
    {
      id: "tcc-problema-fobia-social-24",
      difficulty: "dificil",
      question: "Segundo grandes metanálises em rede (como Mayo-Wilson et al., 2014, The Lancet Psychiatry), qual evidência orienta a escolha entre TCC individual e em grupo no TAS?",
      options: [
        "Apenas a terapia em grupo apresenta eficácia robusta no TAS por fornecer plateia natural constante em todas as sessões.",
        "Na terapia individual é tecnicamente inviável conduzir experimentos comportamentais reais ou feedback por vídeo válido.",
        "Ambas equivalem-se apenas quando combinadas obrigatoriamente a benzodiazepínicos antes de cada exercício de exposição.",
        "Ambas são eficazes, mas a terapia cognitiva individual estruturada (Clark & Wells) alcança efeitos altíssimos."
      ],
      correctIndex: 3,
      explanation: "A metanálise em rede de Mayo-Wilson et al. (2014) confirmou a eficácia excepcional da terapia cognitiva individual estruturada (Clark & Wells, ~14 sessões, com experimentos personalizados e vídeo), reduzindo também abandonos precoces por ansiedade grupal."
    }
  ];

  // =========================================================================
  // 5. INSÔNIA NA TCC (TCC-I / CBT-I) (24 perguntas)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["tcc-problema-insonia"] = [
    {
      id: "tcc-problema-insonia-01",
      difficulty: "facil",
      question: "Por que diretrizes clínicas como ACP (2016), AASM e ESRS recomendam a TCC para Insônia (TCC-I) como tratamento de primeira linha para insônia crônica em adultos?",
      options: [
        "Porque trata fatores perpetuantes comportamentais e cognitivos com efeito duradouro, sem dependência ou rebote.",
        "Porque dispensa investigação médica diferencial de apneia do sono, síndrome das pernas inquietas e ritmo circadiano.",
        "Porque promove sedação imediata já na primeira noite de atendimento sem exigir ajustes na rotina ou na janela de sono.",
        "Porque substitui todos os protocolos multicomponentes por uma única sessão educativa sobre chás e higiene do sono."
      ],
      correctIndex: 0,
      explanation: "ACP (2016), AASM e ESRS indicam a TCC-I (4 a 8 sessões) como primeira escolha para insônia crônica por atuar nos mecanismos mantenedores com efeito sustentado e sem tolerância ou rebote de hipnóticos. O rastreio médico diferencial segue obrigatório."
    },
    {
      id: "tcc-problema-insonia-02",
      difficulty: "facil",
      question: "No influente Modelo dos '3 Ps' da insônia proposto por Arthur Spielman e colaboradores (1987), quais três fatores explicam o início e a cronificação do quadro?",
      options: [
        "Fatores psicológicos primários, fatores psicofarmacológicos paralelos e fatores pós-traumáticos tardios.",
        "Fatores predisponentes, fatores precipitantes e fatores perpetuantes (alvo central das intervenções da TCC-I).",
        "Fatores parassimpáticos basais, fatores perceptivos noturnos e fatores preventivos ligados à higiene ambiental.",
        "Fatores pessoais de apego, fatores profissionais de estresse e fatores patogênicos de desregulação circadiana."
      ],
      correctIndex: 1,
      explanation: "Spielman et al. (1987) articularam fatores Predisponentes (vulnerabilidade basal), Precipitantes (estressor que dispara a insônia aguda) e Perpetuantes (hábitos compensatórios e crenças que mantêm a insônia mesmo após o fim do estressor)."
    },
    {
      id: "tcc-problema-insonia-03",
      difficulty: "facil",
      question: "Qual é o princípio comportamental central da Terapia de Controle de Estímulos, desenvolvida por Richard Bootzin (1972) para a insônia?",
      options: [
        "Aumentar gradualmente o tempo passado deitado na cama para oferecer ao organismo mais janelas de tentativa de sono.",
        "Estabelecer rituais de leitura prolongada e filmes calmos na cama até que o cansaço induza sonolência espontânea.",
        "Reassociar cama e quarto apenas ao sono e intimidade, quebrando o condicionamento entre cama e vigília alerta.",
        "Reduzir o uso de luz natural pela manhã para evitar ativação precoce do relógio circadiano antes do horário de trabalho."
      ],
      correctIndex: 2,
      explanation: "Bootzin (1972) aplicou o condicionamento ao quarto: quem sofre de insônia associa a cama à vigília, frustração e preocupação. O Controle de Estímulos restabelece a cama como pista discriminativa exclusiva para adormecer rapidamente."
    },
    {
      id: "tcc-problema-insonia-04",
      difficulty: "facil",
      question: "Segundo as diretrizes do Controle de Estímulos (Bootzin), o que fazer ao perceber que não adormeceu após cerca de 15 a 20 minutos (estimados sem olhar o relógio)?",
      options: [
        "Permanecer deitado de olhos fechados concentrando-se com firmeza na respiração até forçar o início do sono.",
        "Consultar o relógio de cinco em cinco minutos para monitorar com precisão a latência e preencher o diário depois.",
        "Acender a iluminação principal da casa e realizar atividade física aeróbica intensa para acelerar a exaustão corporal.",
        "Sair da cama, ir a outro ambiente com luz baixa fazer algo tranquilo e só retornar quando sentir sonolência real."
      ],
      correctIndex: 3,
      explanation: "Nas regras de Richard Bootzin, sair da cama quando acordado e frustrado interrompe o pareamento cama = alerta/estresse, voltando apenas com sonolência real. Ficar forçando o sono ou vigiar o relógio intensifica a hiperexcitação."
    },
    {
      id: "tcc-problema-insonia-05",
      difficulty: "facil",
      question: "Qual é o papel baseado em evidências da 'higiene do sono' (cafeína, luz, ambiente e rotina) dentro de um protocolo de TCC-I para insônia crônica?",
      options: [
        "É apoio psicoeducativo útil contra interferências, mas insuficiente isoladamente para a insônia crônica.",
        "É o componente mais potente da TCC-I, capaz de resolver sozinho a maioria dos quadros de insônia crônica de longa data.",
        "É considerada contraproducente pela literatura moderna e foi completamente removida dos manuais clínicos de TCC-I.",
        "Substitui a Terapia de Restrição do Sono sempre que o paciente já faz uso regular de medicação indutora noturna."
      ],
      correctIndex: 0,
      explanation: "Morin e Espie (2003) e Perlis et al. (2005) destacam que higiene do sono isolada tem efeito muito limitado na insônia crônica (sendo frequentemente usada como grupo controle em ensaios). Ela complementa Controle de Estímulos e Restrição do Sono."
    },
    {
      id: "tcc-problema-insonia-06",
      difficulty: "facil",
      question: "Qual instrumento de acompanhamento é indispensável desde o início da TCC-I para calcular eficiência do sono e ajustar semanalmente a janela de sono?",
      options: [
        "A polissonografia laboratorial repetida semanalmente para registrar a proporção exata de estágios N3 e sono REM.",
        "O Diário do Sono, preenchido toda manhã com estimativas de deitar, latência, despertares e hora de levantar.",
        "O relato retrospectivo aproximado do paciente sobre a média de horas dormidas ao longo dos últimos dois anos.",
        "A escala Y-BOCS adaptada para quantificar pensamentos intrusivos noturnos sobre privação de sono e fadiga diurna."
      ],
      correctIndex: 1,
      explanation: "O Diário do Sono (como o Consensus Sleep Diary; Perlis et al., 2005) permite calcular semanalmente latência (SOL), tempo acordado (WASO), Tempo Total de Sono (TST), Tempo na Cama (TIB) e Eficiência do Sono (SE) para calibrar a janela de sono."
    },
    {
      id: "tcc-problema-insonia-07",
      difficulty: "facil",
      question: "Como se define matematicamente a 'Eficiência do Sono' (SE), indicador central monitorado ao longo da TCC-I?",
      options: [
        "A diferença absoluta entre a quantidade de horas desejadas pelo paciente e o tempo efetivamente dormido na semana.",
        "O percentual de tempo gasto em sono profundo e sono REM estimado por relógios inteligentes durante a madrugada.",
        "A razão percentual entre Tempo Total de Sono (TST) e Tempo na Cama (TIB): (TST / TIB) multiplicado por 100%.",
        "A proporção entre cochilos diurnos restauradores e o total de despertares breves registrados após o início do sono."
      ],
      correctIndex: 2,
      explanation: "A Eficiência do Sono — (TST / TIB) x 100% — indica que fração do tempo passado na cama corresponde efetivamente a sono (Morin & Espie, 2003). Na TCC-I, busca-se consolidar o sono até atingir eficiência estável igual ou superior a 85%."
    },
    {
      id: "tcc-problema-insonia-08",
      difficulty: "facil",
      question: "Qual afirmação exemplifica uma crença disfuncional típica mapeada pela escala DBAS (Charles Morin) na reestruturação cognitiva da TCC-I?",
      options: [
        "'A duração do sono oscila naturalmente entre noites e o corpo compensa parcialmente eventuais noites menos contínuas.'",
        "'Breves despertares fisiológicos na madrugada fazem parte da arquitetura normal do sono humano adulto saudável.'",
        "'Manter um horário regular de despertar fortalece o ritmo circadiano mesmo após uma noite com menor tempo dormido.'",
        "'Se eu não dormir exatamente 8 horas hoje, meu dia amanhã será um desastre total e minha saúde vai entrar em colapso.'"
      ],
      correctIndex: 3,
      explanation: "Charles Morin (1993) desenvolveu a escala DBAS (Dysfunctional Beliefs and Attitudes about Sleep) para mapear mitos rígidos — como exigir obrigatoriamente 8 horas e catastrofizar o dia seguinte — que elevam a hiperexcitação noturna."
    },
    {
      id: "tcc-problema-insonia-09",
      difficulty: "medio",
      question: "No Modelo dos 3 Ps de Spielman (1987), por que a insônia frequentemente se cronifica por anos mesmo depois de resolvido o estressor inicial (fator precipitante)?",
      options: [
        "Porque o paciente adota fatores perpetuantes — deitar cedo sem sono, cochilar e vigiar o relógio — que mantêm o quadro.",
        "Porque o estressor agudo destrói permanentemente os receptores cerebrais de adenosina, abolindo o Processo S.",
        "Porque os fatores predisponentes genéticos duplicam de intensidade após qualquer episódio agudo de luto ou estresse.",
        "Porque a arquitetura do sono adulto torna-se irreversivelmente fragmentada sempre que ultrapassa trinta dias de insônia."
      ],
      correctIndex: 0,
      explanation: "Spielman (1987) mostrou que tentativas bem-intencionadas de 'compensar' o sono perdido (ficar 9–10h na cama para dormir 5h, dormir até tarde no domingo, cochilar) tornam-se fatores perpetuantes que diluem o impulso homeostático e condicionam vigília."
    },
    {
      id: "tcc-problema-insonia-10",
      difficulty: "medio",
      question: "Como funciona tecnicamente a Terapia de Restrição do Sono, formulada por Arthur Spielman, dentro da TCC-I?",
      options: [
        "Mantém o paciente desperto por 48 horas contínuas na primeira semana para reiniciar abruptamente o relógio circadiano.",
        "Limita o Tempo na Cama ao Tempo Total de Sono médio (piso seguro ~5h–5h30), expandindo conforme sobe a eficiência.",
        "Amplia o Tempo na Cama para dez horas noturnas fixas até que o paciente consiga preencher toda a janela com sono contínuo.",
        "Substitui o sono noturno consolidado por períodos curtos de sono polifásico distribuídos em três blocos ao longo do dia."
      ],
      correctIndex: 1,
      explanation: "Na Restrição do Sono (Spielman; Perlis et al., 2005), aproxima-se o TIB do TST médio do diário (piso mínimo de ~5h–5h30), elevando a pressão homeostática (Processo S). Quando a eficiência atinge >= 85–90%, expande-se a janela em 15–30 min."
    },
    {
      id: "tcc-problema-insonia-11",
      difficulty: "medio",
      question: "No Controle de Estímulos (Bootzin), por que é essencial diferenciar ir para a cama 'cansado' de ir para a cama 'sonolento'?",
      options: [
        "Porque cansaço físico intenso impede a ocorrência de sono profundo, enquanto sonolência suprime o estágio de sono REM.",
        "Porque apenas a fadiga muscular garante latência curta, ao passo que a sonolência indica excesso de cafeína residual.",
        "Porque fadiga coexiste com mente hiperalerta (levando a horas acordado), enquanto sonolência indica propensão real ao sono.",
        "Porque não há distinção fisiológica relevante entre ambos, tratando-se apenas de preferência lexical do paciente no diário."
      ],
      correctIndex: 2,
      explanation: "Pacientes com insônia sentem-se frequentemente exaustos ('cansados, mas ligados'), deitam cedo sem sonolência real (pálpebras pesadas, bocejos) e ficam rolando no escuro — reforçando a associação cama = vigília no modelo de Bootzin."
    },
    {
      id: "tcc-problema-insonia-12",
      difficulty: "medio",
      question: "Por que a TCC-I prescreve manter um horário FIXO para levantar todos os dias — inclusive nos fins de semana e após noites mal dormidas?",
      options: [
        "Para aplicar uma contingência aversiva leve que aumente a motivação do paciente para aderir às regras do Diário do Sono.",
        "Porque dormir duas horas a mais no domingo induz imediatamente episódios de apneia obstrutiva em adultos sem risco prévio.",
        "Porque o cálculo estatístico da Eficiência do Sono só possui validade psicométrica quando o despertar ocorre antes das 7h.",
        "Para ancorar o ritmo circadiano (Processo C) e assegurar acúmulo adequado da pressão homeostática (Processo S) até a noite."
      ],
      correctIndex: 3,
      explanation: "Acordar muito tarde nos fins de semana ('jet lag social') atrasa o relógio circadiano (Processo C) e reduz o acúmulo de pressão homeostática (Processo S), desencadeando classicamente a insônia da madrugada de domingo para segunda-feira."
    },
    {
      id: "tcc-problema-insonia-13",
      difficulty: "medio",
      question: "Qual é o racional clínico da técnica de 'Intenção Paradoxal' (adaptada à insônia por Colin Espie) para pacientes com dificuldade de iniciar o sono?",
      options: [
        "Deitar no escuro tentando ficar acordado sem telas nem luta, desativando a ansiedade de desempenho de dormir.",
        "Ingerir estimulantes leves à noite para testar se a pressão homeostática consegue superar o alerta cortical induzido.",
        "Manter os olhos abertos realizando cálculos mentais complexos para exaurir rapidamente os recursos cognitivos executivos.",
        "Forçar a repetição mental de comandos autoritários ('durma agora') até vencer a resistência fisiológica da insônia."
      ],
      correctIndex: 0,
      explanation: "Como o sono é um processo involuntário, o esforço direto para dormir dispara hiperexcitação. A Intenção Paradoxal (Frankl; Morin & Espie, 2003) remove a tentativa forçada de adormecer ao propor permanecer calmamente acordado no escuro."
    },
    {
      id: "tcc-problema-insonia-14",
      difficulty: "medio",
      question: "Na psicoeducação da TCC-I, por que o uso de álcool à noite como suposto 'indutor de sono' acaba perpetuando a insônia?",
      options: [
        "Porque impede o adormecimento nas primeiras duas horas ao estimular diretamente o córtex motor desde a primeira dose.",
        "Porque, após sedação inicial, sua metabolização gera rebote de alerta, fragmenta a madrugada e suprime o sono REM.",
        "Porque prolonga excessivamente o sono profundo até o final da manhã, eliminando qualquer despertar fisiológico normal.",
        "Porque interage negativamente apenas com o Controle de Estímulos, sem alterar a arquitetura fisiológica do sono humano."
      ],
      correctIndex: 1,
      explanation: "O álcool funciona como armadilha perpetuante (Morin & Espie, 2003): embora acelere a sedação inicial, ao ser metabolizado produz efeito rebote simpático na segunda metade da madrugada, fragmentando o sono, suprimindo REM e agravando roncos."
    },
    {
      id: "tcc-problema-insonia-15",
      difficulty: "medio",
      question: "Por que eliminar a checagem do relógio durante a madrugada ('clock-watching') é recomendação clássica na TCC-I?",
      options: [
        "Porque apenas a luz vermelha de mostradores analógicos suprime completamente a secreção de melatonina até o amanhecer.",
        "Porque olhar o relógio induz amnésia retrógrada dos despertares, invalidando o preenchimento do Diário do Sono pela manhã.",
        "Porque ver as horas dispara cálculos ansiosos ('só restam 3 horas!'), elevando o alerta cognitivo e fisiológico.",
        "Porque impede o funcionamento do despertador programado para ancorar o horário fixo de levantar do ritmo circadiano."
      ],
      correctIndex: 2,
      explanation: "Monitorar o relógio na madrugada (Perlis et al., 2005; Harvey, 2002) alimenta catastrofização imediata sobre o déficit de sono e ativa a resposta de estresse justamente quando a desativação autonômica é necessária. Virar o relógio quebra esse gatilho."
    },
    {
      id: "tcc-problema-insonia-16",
      difficulty: "medio",
      question: "Qual experimento comportamental da TCC-I testa diretamente a crença 'se dormir menos de 7 horas, fico totalmente incapaz de funcionar no trabalho'?",
      options: [
        "Solicitar licença médica preventiva após qualquer noite curta para evitar riscos de desempenho e reduzir o estresse diurno.",
        "Dobrar a ingestão de cafeína pela manhã e registrar se a produtividade permanece idêntica à de uma noite de nove horas.",
        "Evitar reuniões importantes após noites fragmentadas para não confirmar a crença catastrófica diante dos colegas.",
        "Registrar objetivamente no diário a relação entre horas dormidas e entregas reais, verificando se ocorreu colapso de fato."
      ],
      correctIndex: 3,
      explanation: "Na terapia cognitiva da TCC-I (Morin, 1993; Harvey, 2002), coletar evidências reais entre sono e funcionamento diurno desmascara a superestimação do prejuízo — reconhecendo o cansaço sem transformá-lo em colapso catastrófico."
    },
    {
      id: "tcc-problema-insonia-17",
      difficulty: "dificil",
      question: "No Modelo de Dois Processos da Regulação do Sono (Alexander Borbély), como a TCC-I articula o Processo S e o Processo C?",
      options: [
        "A Restrição do Sono eleva o Processo S (pressão homeostática) e o despertar fixo/luz ancora o Processo C (circadiano).",
        "O Processo S regula exclusivamente os sonhos no estágio REM, enquanto o Processo C determina a duração total dos cochilos diurnos.",
        "A TCC-I busca inibir o Processo S para evitar sonolência diurna e depende somente do Processo C para consolidar a latência.",
        "Processo S e Processo C operam de modo independente na fisiologia humana, sendo o Processo S alvo apenas da farmacoterapia."
      ],
      correctIndex: 0,
      explanation: "No modelo de Borbély integrado à TCC-I (Morin & Espie, 2003), o Processo S (impulso homeostático acumulado na vigília) é fortalecido pela Restrição do Sono, enquanto o Processo C (ritmo circadiano sincronizado pela luz) é ancorado pelo despertar fixo."
    },
    {
      id: "tcc-problema-insonia-18",
      difficulty: "dificil",
      question: "Em quais perfis clínicos a Terapia de Restrição do Sono estrita exige cautela especial ou adaptação mais suave (Compressão do Sono)?",
      options: [
        "Em adultos jovens saudáveis sem comorbidades que apresentam insônia psicofisiológica crônica de longa duração.",
        "Em Transtorno Bipolar (risco de mania), epilepsia, parassonias graves, apneia não tratada e motoristas de alto risco.",
        "Em pacientes com depressão leve comórbida que trabalham em escritório e relatam eficiência do sono inferior a 70%.",
        "Em idosos com eficiência do sono preservada acima de 88% que utilizam despertador mecânico tradicional ao lado da cama."
      ],
      correctIndex: 1,
      explanation: "Como a Restrição do Sono gera sonolência transitória inicial, exige precaução ou adaptação para Compressão do Sono em Transtorno Bipolar (risco de virada maníaca), epilepsia, parassonias, apneia não tratada e profissões de risco operacional."
    },
    {
      id: "tcc-problema-insonia-19",
      difficulty: "dificil",
      question: "No modelo Atenção–Intenção–Esforço (A-I-E) de Colin Espie para a insônia psicofisiológica, como o sono normal automático se desregula?",
      options: [
        "Pela perda da atenção seletiva aos horários da rotina noturna, fazendo o sujeito esquecer de iniciar a higiene do sono.",
        "Pela redução da intenção consciente de dormir, uma vez que entrar no estágio N1 exige esforço executivo deliberado.",
        "Pela atenção a sinais de vigília, intenção explícita e esforço para forçar o sono, inibindo a desativação natural.",
        "Exclusivamente por alterações degenerativas do núcleo supraquiasmático que surgem após os cinquenta anos de idade."
      ],
      correctIndex: 2,
      explanation: "Colin Espie (Morin & Espie, 2003) mostrou que bons dormidores não 'fazem' nada para dormir: o sono é involuntário. Atenção seletiva, intenção explícita e esforço direto (A-I-E) convertem um processo automático em tarefa de desempenho hiperalerta."
    },
    {
      id: "tcc-problema-insonia-20",
      difficulty: "dificil",
      question: "No modelo cognitivo de 24 horas da insônia formulado por Allison Harvey (2002), qual é o papel dos 'comportamentos de segurança diurnos'?",
      options: [
        "Protegem a saúde mental após noites ruins ao reduzir demandas cognitivas e preservar reservas de energia para a noite seguinte.",
        "Operam exclusivamente em quadros de narcolepsia com cataplexia, não tendo impacto relevante na insônia psicofisiológica.",
        "Reduzem o monitoramento de ameaças relacionadas ao sono ao permitir que o paciente recupere horas perdidas em cochilos longos.",
        "Cancelar planos, cochilar ou usar cafeína em excesso bloqueia a desconfirmação catastrófica e reduz a pressão de sono noturna."
      ],
      correctIndex: 3,
      explanation: "Harvey (2002) demonstrou que a insônia é mantida ao longo das 24 horas: comportamentos de segurança diurnos (poupar-se, cancelar compromissos, cochilar, monitorar fadiga) validam a catastrofização e enfraquecem o Processo S para a noite seguinte."
    },
    {
      id: "tcc-problema-insonia-21",
      difficulty: "dificil",
      question: "Um paciente em TCC-I registra no diário TIB médio de 9h e TST médio de 5h30 (SE = 61%), com despertar fixo às 6h30. Qual janela inicial de Restrição do Sono é tecnicamente coerente?",
      options: [
        "Deitar às 1h00 e levantar às 6h30 (janela de 5h30, igual ao TST médio e acima do piso seguro), expandindo com SE >= 85%.",
        "Deitar às 21h30 e levantar às 6h30 (mantendo 9h na cama) e focar apenas em higiene do sono durante as primeiras seis semanas.",
        "Deitar às 3h30 e levantar às 6h30 (janela de 3h) para gerar exaustão aguda imediata e alcançar 100% de eficiência em dois dias.",
        "Deitar às 22h00 e permitir levantar livremente entre 7h00 e 9h30 conforme a percepção subjetiva de descanso ao acordar."
      ],
      correctIndex: 0,
      explanation: "Segundo o protocolo de Spielman e Perlis et al. (2005), ajusta-se o TIB inicial ao TST médio respeitando o piso seguro (~5h–5h30). Com despertar fixo às 6h30 e janela de 5h30, deita-se à 1h00 até consolidar SE >= 85% para então expandir gradualmente."
    },
    {
      id: "tcc-problema-insonia-22",
      difficulty: "dificil",
      question: "Qual é a lógica clínica do 'horário construtivo de preocupações' (constructive worry time) empregado na TCC-I para pacientes que ruminam ao deitar?",
      options: [
        "Listar todas as pendências financeiras e profissionais já deitado na cama sob luz baixa para esgotar a mente antes do sono.",
        "Reservar 15–20 min no início da noite, fora do quarto, para anotar pendências e passos, reduzindo intrusões na cama.",
        "Proibir o paciente de pensar em problemas práticos durante o dia inteiro, adiando toda reflexão para a sessão semanal.",
        "Programar um despertador às 3h da madrugada para revisar a agenda da semana fora do quarto sempre que houver ansiedade."
      ],
      correctIndex: 1,
      explanation: "Muitos pacientes só desaceleram ao deitar, transformando a cama em escritório mental (Carney & Manber, 2009; Perlis et al., 2005). Dedicar 15–20 min horas antes, fora do quarto, sinaliza ao cérebro que as pendências já foram encaminhadas."
    },
    {
      id: "tcc-problema-insonia-23",
      difficulty: "dificil",
      question: "Como a literatura científica contemporânea posiciona a TCC-I em casos de insônia comórbida a depressão, ansiedade, dor crônica ou TEPT?",
      options: [
        "A TCC-I é contraindicada na presença de transtornos comórbidos, devendo-se aguardar remissão plena do quadro primário.",
        "Na insônia comórbida, apenas a higiene do sono isolada apresenta evidência consistente sem risco de sobrecarga ao paciente.",
        "A TCC-I é eficaz também na insônia comórbida e deve ocorrer em paralelo, frequentemente beneficiando o quadro associado.",
        "A insônia associada à depressão desaparece sempre de modo espontâneo com antidepressivos, tornando a TCC-I redundante."
      ],
      correctIndex: 2,
      explanation: "O modelo antigo de 'insônia secundária' foi superado (Carney & Manber, 2009): a insônia comórbida possui fatores perpetuantes próprios e responde muito bem à TCC-I conduzida em paralelo, gerando ganhos secundários em humor, dor e ansiedade."
    },
    {
      id: "tcc-problema-insonia-24",
      difficulty: "dificil",
      question: "Na segunda semana da Restrição do Sono, o paciente relata sonolência diurna moderada e pensa em desistir. Qual manejo clínico é mais adequado na TCC-I?",
      options: [
        "Suspender imediatamente a Restrição do Sono e liberar cochilos diários de duas horas à tarde para recompor o humor.",
        "Informar ao paciente que a sonolência diurna comprova falha do protocolo, encaminhando-o exclusivamente para hipnóticos.",
        "Reduzir ainda mais a janela de sono para 3h30 na semana seguinte a fim de acelerar o efeito homeostático do Processo S.",
        "Validar o desconforto, explicar que a sonolência inicial indica ganho do Processo S, checar segurança e revisar o diário."
      ],
      correctIndex: 3,
      explanation: "Na TCC-I (Perlis et al., 2005), a adesão nas semanas 1–2 da Restrição do Sono exige preparo prévio: valida-se a fadiga transitória como sinal positivo de acúmulo de pressão homeostática, monitora-se segurança ao dirigir e avalia-se ajuste ou compressão."
    }
  ];

  // =========================================================================
  // 6. SISTÊMICA EXPERIENCIAL (SATIR & WHITAKER), COLABORATIVA & EFT (24 perguntas)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["sis-teoria-satir-colaborativa"] = [
    {
      id: "sis-teoria-satir-colaborativa-01",
      difficulty: "facil",
      question: "Qual eixo central caracteriza o Modelo de Crescimento e Validação Humana desenvolvido por Virginia Satir na terapia familiar sistêmica?",
      options: [
        "O fortalecimento da autoestima, da congruência comunicacional e do potencial de crescimento emocional familiar.",
        "A prescrição estratégica de tarefas paradoxais encobertas sem envolvimento afetivo explícito da pessoa do terapeuta.",
        "O mapeamento rigoroso de esquemas de reforçamento intermitente para extinguir condutas infantis opositivas em casa.",
        "A manutenção de neutralidade distante e silenciosa, evitando expressividade corporal ou calor emocional na sessão."
      ],
      correctIndex: 0,
      explanation: "Virginia Satir (1964, 1972; Satir et al., 1991) articulou visão sistêmica e humanismo experiencial, colocando autoestima, validação e congruência no centro da mudança — em contraste com a diretividade paradoxal estratégica ou a neutralidade distante."
    },
    {
      id: "sis-teoria-satir-colaborativa-02",
      difficulty: "facil",
      question: "Quais são as quatro posturas comunicacionais defensivas sob estresse sistematizadas por Virginia Satir (em contraste com a 5ª postura, a Congruência)?",
      options: [
        "Crítica ao caráter, desprezo moral, defensividade contra-atacante e obstrucionismo fisiológico.",
        "Aplacador (apaziguador), acusador, super-razoável (computador) e irrelevante (distrator).",
        "Perseguidor insistente, distanciador evitativo, atacante simétrico e congelado emocionalmente.",
        "Apego seguro acessível, apego ansioso ambivalente, apego evitativo distante e apego desorganizado."
      ],
      correctIndex: 1,
      explanation: "Satir (Satir et al., 1991; Banmen, 2002) descreveu quatro posturas de sobrevivência sob ameaça à autoestima — Aplacador, Acusador, Super-razoável e Irrelevante — frente à Congruência. As demais opções referem-se a Gottman, EFT e Bowlby."
    },
    {
      id: "sis-teoria-satir-colaborativa-03",
      difficulty: "facil",
      question: "Na tipologia comunicacional de Virginia Satir, o que define a quinta postura saudável — a 'comunicação congruente'?",
      options: [
        "Concordar sistematicamente com as exigências alheias para preservar a harmonia doméstica e evitar ameaças ao vínculo.",
        "Adotar discurso estritamente lógico, objetivo e técnico, mantendo emoções vulneráveis sob controle para não escalar conflitos.",
        "Alinhar sentimentos internos, palavras e corpo, honrando simultaneamente o eu (self), o outro e a realidade do contexto.",
        "Desviar a atenção de temas dolorosos por meio de humor espontâneo constante até que a tensão emocional se dissolva."
      ],
      correctIndex: 2,
      explanation: "No modelo de Satir (1991), a congruência integra os três polos — eu, outro e contexto — com alinhamento entre emoção, fala e fisiologia. As outras três opções descrevem exatamente as posturas defensivas Aplacador, Super-razoável e Irrelevante."
    },
    {
      id: "sis-teoria-satir-colaborativa-04",
      difficulty: "facil",
      question: "Em que consiste a técnica vivencial da 'Escultura Familiar' (family sculpting), associada a Virginia Satir, Peggy Papp e Frederick e Bunny Duhl?",
      options: [
        "Aplicar um inventário estruturado de satisfação relacional seguido de devolução gráfica de escores individuais.",
        "Conduzir o desenho silencioso do genograma de três gerações para mapear apenas repetições sintomáticas objetivas.",
        "Realizar dramatizações escritas à distância sem movimentação espacial para evitar ativação emocional intensa.",
        "Posicionar fisicamente os familiares na sala — distâncias e posturas — para dar forma a alianças e afetos."
      ],
      correctIndex: 3,
      explanation: "Na Escultura Familiar (Satir; Duhl; Papp), um membro atua como escultor posicionando corpos, gestos e distâncias na sala para retratar a família atual e a desejada, contornando racionalizações verbais e produzindo insight corporal imediato."
    },
    {
      id: "sis-teoria-satir-colaborativa-05",
      difficulty: "facil",
      question: "Qual marca clínica distintiva caracteriza a Terapia Experiencial Simbólica formulada por Carl Whitaker ('A Família no Crisol')?",
      options: [
        "A espontaneidade, a criatividade simbólica, o humor corajoso e o 'uso vivo do self' do terapeuta no encontro real.",
        "O seguimento rigoroso de protocolos padronizados passo a passo apoiados por registros escritos entre as sessões.",
        "A restrição da presença emocional do terapeuta para manter uma postura hermenêutica estritamente neutra e impessoal.",
        "O foco exclusivo na reestruturação de crenças condicionais sem mobilizar afetos intensos ou conflitos abertos na sala."
      ],
      correctIndex: 0,
      explanation: "Carl Whitaker (Napier & Whitaker, 1978/1985; Whitaker & Bumberry, 1988) defendia que a técnica sem presença humana gera mudança cosmética: o motor clínico é o uso autêntico do self do terapeuta, criatividade simbólica e encontro real."
    },
    {
      id: "sis-teoria-satir-colaborativa-06",
      difficulty: "facil",
      question: "Na Abordagem Colaborativa e Dialógica de Harlene Anderson e Harry Goolishian, o que significa a postura filosófica do 'não-saber' (not-knowing)?",
      options: [
        "Dispensar formação teórica prévia e conhecimentos clínicos éticos para não contaminar a espontaneidade da entrevista.",
        "Manter humildade epistêmica e curiosidade, suspendendo certezas prévias para aprender com os sentidos do cliente.",
        "Permanecer em silêncio absoluto durante a maior parte da consulta para permitir a livre associação sem interferência.",
        "Recusar a oferta de qualquer pensamento ou hipótese tentativa ao cliente, preservando distanciamento técnico total."
      ],
      correctIndex: 1,
      explanation: "Para Anderson (1997/2009) e Anderson e Goolishian (1988), o 'não-saber' não é ignorância técnica nem mudez: é humildade epistêmica que recusa rótulos pré-fabricados, oferecendo ideias de modo tentativo e tratando o cliente como especialista de sua vida."
    },
    {
      id: "sis-teoria-satir-colaborativa-07",
      difficulty: "facil",
      question: "Qual autor sistêmico introduziu os Processos Reflexivos e a 'Equipe Reflexiva' (Reflecting Team), abrindo o espelho unidirecional diante da família?",
      options: [
        "Salvador Minuchin, ao estruturar intervenções diretivas de redefinição de fronteiras entre subsistemas familiares.",
        "Murray Bowen, ao mapear a diferenciação do self e os processos de transmissão multigeracional nos genogramas.",
        "Tom Andersen, ao convidar a equipe a dialogar aberta e respeitosamente diante da família com ideias tentativas.",
        "Paul Watzlawick, ao sistematizar os axiomas da comunicação humana e as prescrições paradoxais do grupo de Palo Alto."
      ],
      correctIndex: 2,
      explanation: "O psiquiatra norueguês Tom Andersen (1996) criou a Equipe Reflexiva na década de 1980 em diálogo com a virada colaborativa: a equipe conversa aberta e respeitosamente diante da família, que depois escolhe livremente o que lhe faz sentido."
    },
    {
      id: "sis-teoria-satir-colaborativa-08",
      difficulty: "facil",
      question: "A Terapia Focada nas Emoções (EFT), criada por Sue Johnson e Leslie Greenberg e consolidada por Johnson, integra a sistêmica principalmente a qual teoria?",
      options: [
        "À Teoria das Molduras Relacionais (RFT), voltada à análise funcional do comportamento verbal em contextos conjugais.",
        "À Teoria do Determinismo Recíproco Triádico, centrada na autoeficácia percebida e na aprendizagem por modelação social.",
        "À Teoria da Função Executiva Autorregulatória (S-REF), focada em crenças metacognitivas e controle atencional executivo.",
        "À Teoria do Apego (John Bowlby), aplicada aos vínculos afetivos adultos para ler conflitos como protestos de desconexão."
      ],
      correctIndex: 3,
      explanation: "Sue Johnson (1996/2020; 2008/2012) integrou o experiencialismo humanista (Rogers/Perls), a sistêmica (Minuchin) e a ciência do apego adulto (Bowlby, Ainsworth, Hazan & Shaver), lendo brigas conjugais como alarmes de ameaça ao vínculo."
    },
    {
      id: "sis-teoria-satir-colaborativa-09",
      difficulty: "medio",
      question: "Na matriz relacional eu–outro–contexto de Virginia Satir, qual combinação descreve corretamente o que cada postura defensiva exclui sob estresse?",
      options: [
        "Aplacador anula o eu; Acusador anula o outro; Super-razoável anula eu e outro (só contexto); Irrelevante anula os três.",
        "Aplacador anula o contexto; Acusador anula o eu; Super-razoável honra eu e outro; Irrelevante preserva apenas o contexto.",
        "Aplacador e Acusador preservam o contexto mas excluem o outro; Super-razoável e Irrelevante preservam apenas o eu.",
        "Todas as quatro posturas excluem apenas o contexto imediato, diferenciando-se unicamente pela intensidade do volume vocal."
      ],
      correctIndex: 0,
      explanation: "Na sistematização de Satir (Satir et al., 1991), cada defesa protege contra baixa autoestima sacrificando polos da matriz: Aplacador sacrifica o 'eu'; Acusador, o 'outro'; Super-razoável, ambos; Irrelevante, os três. Só a Congruência inclui os três."
    },
    {
      id: "sis-teoria-satir-colaborativa-10",
      difficulty: "medio",
      question: "Qual é o objetivo clínico da intervenção experiencial chamada 'Festa das Partes' (Parts Party), criada por Virginia Satir?",
      options: [
        "Reunir três gerações da família extensa em uma única sessão longa para mapear lealdades invisíveis transgeracionais.",
        "Externalizar e dramatizar partes internas do sujeito (crítica, sensível, forte) para transformá-las e integrá-las.",
        "Dividir a família em subgrupos que debatem perspectivas opostas atrás do espelho unidirecional em formato reflexivo.",
        "Coreografar encontros diretos de apego entre cônjuges para substituir emoções secundárias por emoções primárias."
      ],
      correctIndex: 1,
      explanation: "Na Festa das Partes (Satir et al., 1991), recursos internos fragmentados ou julgados como 'defeitos' são personificados e colocados em interação vivencial para transformar conflitos internos em integração e autoestima elevada."
    },
    {
      id: "sis-teoria-satir-colaborativa-11",
      difficulty: "medio",
      question: "Na Terapia Experiencial Simbólica de Carl Whitaker, qual é a regra clínica que articula a 'batalha pela estrutura' e a 'batalha pela iniciativa'?",
      options: [
        "O terapeuta deve vencer ambas as batalhas, determinando tanto quem participa das sessões quanto as escolhas da família em casa.",
        "A família deve liderar a batalha pela estrutura definindo quem comparece, enquanto o terapeuta assume a iniciativa das decisões.",
        "O terapeuta vence a batalha pela estrutura (enquadre e presença familiar), mas deixa à família a batalha pela iniciativa.",
        "Ambas as batalhas devem ser evitadas mediante postura de não-saber que suspende qualquer definição prévia de enquadre."
      ],
      correctIndex: 2,
      explanation: "Whitaker (Napier & Whitaker, 1978/1985) ensinou que o clínico lidera firmemente o enquadre ('batalha pela estrutura', insistindo na presença de toda a família relevante), mas recusa assumir a direção da vida dela ('batalha pela iniciativa')."
    },
    {
      id: "sis-teoria-satir-colaborativa-12",
      difficulty: "medio",
      question: "Como Harlene Anderson e Harry Goolishian concebem a distribuição de especialidade entre terapeuta e cliente na Abordagem Colaborativa?",
      options: [
        "O terapeuta atua como perito tanto no conteúdo histórico quanto na reestruturação normativa das hierarquias familiares.",
        "Nem terapeuta nem cliente assumem qualquer papel específico, cabendo à equipe reflexiva externa conduzir a formulação.",
        "O cliente assume o papel de especialista metodológico das perguntas, enquanto o terapeuta relata sua própria história pessoal.",
        "O cliente é o especialista na própria vida e experiência, e o terapeuta é especialista em criar um espaço dialógico aberto."
      ],
      correctIndex: 3,
      explanation: "Na Abordagem Colaborativa (Anderson, 1997/2009), substitui-se a hierarquia especialista-paciente por parceria conversacional: o cliente detém o saber sobre sua vivência, e o terapeuta facilita o diálogo gerador de novos sentidos."
    },
    {
      id: "sis-teoria-satir-colaborativa-13",
      difficulty: "medio",
      question: "Na prática da Equipe Reflexiva de Tom Andersen (1996), qual tipo de fala os membros da equipe devem evitar cuidadosamente diante da família?",
      options: [
        "Julgamentos moralizantes, críticas diretas, diagnósticos fechados ou conselhos prescritivos distantes da linguagem familiar.",
        "Comentários formulados de maneira tentativa e hipotética ('pergunto-me se...', 'fiquei pensando em uma possibilidade...').",
        "Reflexões respeitosas ancoradas diretamente nas palavras, metáforas e expressões trazidas pela família na entrevista.",
        "A oferta polifônica de duas ou mais possibilidades de entendimento para que a família escolha o que lhe faz sentido."
      ],
      correctIndex: 0,
      explanation: "Tom Andersen (1996) estabeleceu diretrizes éticas claras para a Equipe Reflexiva: reflexões afirmativas, tentativas, ligadas ao que foi dito e respeitosas — jamais julgamentos, rótulos fechados ou prescrições autoritárias."
    },
    {
      id: "sis-teoria-satir-colaborativa-14",
      difficulty: "medio",
      question: "Na Terapia Focada nas Emoções (EFT) de Sue Johnson, qual é a distinção clínica central entre 'emoções secundárias' e 'emoções primárias'?",
      options: [
        "Emoções secundárias são sentimentos mais profundos de apego infantil; emoções primárias são reações racionais conscientes.",
        "Secundárias são defesas reativas na superfície (raiva, crítica, frieza); primárias são vulnerabilidades (medo, dor).",
        "Emoções primárias manifestam-se apenas na infância precoce e são substituídas na vida adulta por estratégias cognitivas.",
        "Emoções secundárias ocorrem só no parceiro distanciador, enquanto emoções primárias aparecem diretamente no perseguidor."
      ],
      correctIndex: 1,
      explanation: "Na EFT (Johnson, 2008/2012, 2020), raiva crítica, sarcasmo e frieza são armaduras secundárias que protegem contra emoções primárias vulneráveis (medo de abandono, solidão, vergonha de falhar) — presentes tanto no perseguidor quanto no distanciador."
    },
    {
      id: "sis-teoria-satir-colaborativa-15",
      difficulty: "medio",
      question: "Na EFT de Sue Johnson, o acrônimo A.R.E. traduz a pergunta silenciosa do apego adulto ('Você está aí para mim?'). O que significam essas três letras?",
      options: [
        "Autonomia emocional, Racionalidade comunicacional e Equilíbrio estrutural entre os subsistemas conjugais.",
        "Aceitação radical da diferença, Reestruturação de crenças condicionais e Exposição gradual aos conflitos.",
        "Acessibilidade, Responsividade emocional e Engajamento contínuo como pilares da segurança de apego.",
        "Aliança multiparcial, Reflexão colaborativa aberta e Escuta sem julgamento em equipes interdisciplinares."
      ],
      correctIndex: 2,
      explanation: "Em 'Abrace-me Apertado' (Johnson, 2008/2012), A.R.E. — Acessível, Responsivo e Engajado — sintetiza a segurança do vínculo adulto. A ameaça percebida a qualquer desses três pilares dispara o alarme de separação e o ciclo negativo."
    },
    {
      id: "sis-teoria-satir-colaborativa-16",
      difficulty: "medio",
      question: "Na metáfora do 'Iceberg Pessoal' de Virginia Satir, quais camadas submersas sustentam o comportamento observável na superfície?",
      options: [
        "Exclusivamente reflexos condicionados precoces, operações motivadoras e esquemas de reforçamento operante.",
        "Apenas pensamentos automáticos situacionais, vieses cognitivos de confirmação e distorções de leitura mental.",
        "Somente papéis jurídicos implícitos, regras financeiras domésticas e heranças patológicas transgeracionais.",
        "Sentimentos, sentimentos sobre sentimentos, percepções, expectativas, anseios universais e o Self vital."
      ],
      correctIndex: 3,
      explanation: "O Iceberg Pessoal de Satir (Satir et al., 1991; Banmen, 2002) revela que sob a ponta comportamental operam sentimentos, percepções, expectativas, anseios universais (ser amado, aceito, validado) e o Self — onde ocorre a transformação profunda."
    },
    {
      id: "sis-teoria-satir-colaborativa-17",
      difficulty: "dificil",
      question: "Qual virada epistemológica na terapia sistêmica foi consolidada pelo conceito de 'sistemas determinados pelo problema' de Anderson e Goolishian (1988)?",
      options: [
        "Inverteu a ótica clássica: não é a estrutura prévia que define o sistema, mas a conversação em torno do problema.",
        "Retornou à cibernética de primeira ordem ao delimitar o sistema exclusivamente aos membros biológicos da família nuclear.",
        "Estabeleceu que problemas clínicos possuem causa neurobiológica independente da linguagem e exigem avaliação pericial externa.",
        "Propôs que o terapeuta deve manter-se fora do sistema conversacional como observador objetivo para preservar neutralidade."
      ],
      correctIndex: 0,
      explanation: "No artigo fundador de 1988 na Family Process, Anderson e Goolishian marcaram a virada pós-moderna/construcionista: sistemas humanos são sistemas linguísticos, o problema cria o sistema (incluindo escola, médicos ou rede) e dissolve-se no diálogo."
    },
    {
      id: "sis-teoria-satir-colaborativa-18",
      difficulty: "dificil",
      question: "Inspirado na noção batesoniana de 'diferença que faz diferença', como Tom Andersen calibrava as reflexões oferecidas pela Equipe Reflexiva à família?",
      options: [
        "Repetindo fielmente as conclusões da família sem introduzir novas nuances, garantindo adesão imediata sem desconforto.",
        "Oferecendo ideias 'adequadamente incomuns': nem idênticas demais (sem novidade) nem estranhas demais (gerando defesa).",
        "Apresentando provocações radicais e confrontadoras para desestabilizar bruscamente a homeostase familiar rígida.",
        "Realizando votação aberta entre os membros da equipe para indicar qual hipótese diagnóstica explica melhor o sintoma."
      ],
      correctIndex: 1,
      explanation: "Andersen (1996) traduziu Bateson clinicamente como o princípio do 'adequadamente incomum' (appropriately unusual): uma diferença moderada e respeitosa convida o sistema a abrir-se a novos sentidos sem disparar fechamento defensivo."
    },
    {
      id: "sis-teoria-satir-colaborativa-19",
      difficulty: "dificil",
      question: "Por que Carl Whitaker valorizava tanto a prática da 'coterapia' (dois terapeutas trabalhando em dupla) na Terapia Experiencial Simbólica?",
      options: [
        "Para que um terapeuta permanecesse em silêncio atrás do espelho registrando distorções cognitivas do colega em sessão.",
        "Para atender apenas às exigências administrativas dos serviços hospitalares psiquiátricos universitários da década de 1970.",
        "Porque modela um 'casal simbólico' flexível e permite que um mergulhe na vivência afetiva enquanto o outro mantém apoio.",
        "Porque Whitaker acreditava que um terapeuta individual jamais deveria expressar espontaneidade ou humor diante da família."
      ],
      correctIndex: 2,
      explanation: "Na clínica de Whitaker (Napier & Whitaker, 1978/1985; Keith & Whitaker, 1981), a coterapia protege o clínico de ser engolido pelo sistema familiar e oferece um modelo vivo de parceria autêntica que tolera desacordo criativo sem ruptura."
    },
    {
      id: "sis-teoria-satir-colaborativa-20",
      difficulty: "dificil",
      question: "Nos cinco movimentos do 'Tango da EFT' (Sue Johnson, 2020), qual é a função clínica específica de coreografar encontros engajados (enactments)?",
      options: [
        "Treinar roteiros padronizados de comunicação assertiva para que o casal aplique negociações práticas em problemas financeiros.",
        "Permitir que o casal reproduza livremente na sala suas brigas habituais de casa sem interferência ativa do terapeuta.",
        "Verificar objetivamente qual dos dois parceiros demonstra maior capacidade cognitiva de recordar episódios antigos do conflito.",
        "Traduzir vulnerabilidade primária recém-acessada em mensagem direta ao parceiro, criando experiência corretiva de apego."
      ],
      correctIndex: 3,
      explanation: "No Movimento 3 do Tango da EFT (Johnson, 2020), o enactment transforma um insight individual falado ao terapeuta em sinal vivo de apego dirigido ao parceiro, reestruturando diretamente a dança relacional sob segurança."
    },
    {
      id: "sis-teoria-satir-colaborativa-21",
      difficulty: "dificil",
      question: "No modelo de mudança em cinco estágios de Virginia Satir (Status Quo -> Elemento Estrangeiro -> Caos -> Integração -> Novo Status Quo), como se lê o estágio do 'Caos'?",
      options: [
        "Como fase transitória natural e necessária quando defesas antigas perdem força e novos padrões ainda se consolidam.",
        "Como indicador objetivo de erro técnico iatrogênico que exige retornar imediatamente ao Status Quo anterior da família.",
        "Como fenômeno restrito a famílias em crise psicótica aguda, ausente em processos saudáveis de crescimento humano.",
        "Como evidência de que o terapeuta perdeu a batalha pela estrutura e precisa substituir o enquadre por terapia individual."
      ],
      correctIndex: 0,
      explanation: "O Modelo de Mudança de Satir (Satir et al., 1991; Banmen, 2002) normaliza o Caos: ao introduzir congruência ('elemento estrangeiro'), o equilíbrio rígido antigo se desorganiza temporariamente antes de integrar um Novo Status Quo mais funcional."
    },
    {
      id: "sis-teoria-satir-colaborativa-22",
      difficulty: "dificil",
      question: "Como se diferenciam a sistêmica clássica de primeira ordem (ex.: Estrutural/Estratégica) e a Abordagem Colaborativa (Anderson & Goolishian) quanto ao lugar do terapeuta?",
      options: [
        "A Abordagem Colaborativa adota postura mais diretiva e normativa sobre hierarquias do que a Terapia Familiar Estrutural.",
        "Na primeira ordem o terapeuta avalia e corrige estruturas de fora; na Colaborativa co-constrói sentidos dentro do diálogo.",
        "Não existe distinção epistemológica entre ambas, diferindo apenas no número de gerações convidadas para a entrevista.",
        "A sistêmica de primeira ordem rejeita intervenções sobre fronteiras, enquanto a colaborativa foca exclusivamente nelas."
      ],
      correctIndex: 1,
      explanation: "A transição das escolas estruturais/estratégicas (cibernética de 1ª ordem) para Anderson, Goolishian e Tom Andersen (virada pós-moderna/dialógica) abandona o perito corretivo externo em favor da co-construção igualitária de sentidos na linguagem."
    },
    {
      id: "sis-teoria-satir-colaborativa-23",
      difficulty: "dificil",
      question: "Na condução de sessões da EFT (Sue Johnson), qual é o propósito clínico da sigla vocal e experiencial RISSSC?",
      options: [
        "Padronizar o preenchimento de prontuários forenses e escalas quantitativas de risco antes das sessões conjuntas.",
        "Acelerar o ritmo da entrevista para mapear rapidamente distorções cognitivas e prescrições comportamentais semanais.",
        "Desacelerar com voz suave, repetição, simplicidade e palavras do cliente para aprofundar emoções primárias.",
        "Aplicar confrontação verbal firme e enérgica destinada a interromper choros e restaurar a comunicação super-razoável."
      ],
      correctIndex: 2,
      explanation: "RISSSC (Repetição, Imagens/especificidade, Simplicidade, Lento/Slow, Suave/Soft e palavras do Cliente; Johnson, 2020) é a assinatura prosódica e experiencial da EFT para acalmar a defesa e aprofundar a emoção primária de apego com segurança."
    },
    {
      id: "sis-teoria-satir-colaborativa-24",
      difficulty: "dificil",
      question: "Qual síntese articula rigorosamente as contribuições de Satir, Whitaker, Anderson/Andersen e Sue Johnson no panorama das terapias sistêmicas?",
      options: [
        "Todos partilham epistemologia estritamente estruturalista de primeira ordem voltada a hierarquias parentais normativas.",
        "Apenas Sue Johnson produziu intervenção aplicável a casais, enquanto os demais restringiram-se a atendimentos infantis.",
        "Satir e Whitaker fundaram o construcionismo dialógico pós-moderno; Anderson e Johnson criaram a escola estratégica paradoxal.",
        "Satir e Whitaker são experienciais; Anderson e Andersen, colaborativos-reflexivos; Johnson integra apego na EFT."
      ],
      correctIndex: 3,
      explanation: "Esse arco reúne três pilares da sistêmica: experiencialismo humanista/simbólico (Satir e Whitaker), virada colaborativa-reflexiva pós-moderna (Anderson, Goolishian e Andersen) e integração empírica entre sistêmica e apego adulto (EFT de Johnson)."
    }
  ];

  // =========================================================================
  // 7. TERAPIA DE CASAL & VÍNCULO CONJUGAL (24 perguntas)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["sis-problema-casais"] = [
    {
      id: "sis-problema-casais-01",
      difficulty: "facil",
      question: "Na terapia de casal sistêmica e na EFT, qual é o ciclo interacional negativo mais prevalente, em que um parceiro pressiona por proximidade e o outro se afasta?",
      options: [
        "Ciclo perseguidor–distanciador (demanda–retirada), retroalimentado entre cobrança e retraimento defensivo.",
        "Ciclo cooperativo–simétrico, no qual ambos negociam regras domésticas com elevada proporção de reparos positivos.",
        "Ciclo de diferenciação madura, caracterizado por autonomia afetiva preservada e respeito mútuo às fronteiras pessoais.",
        "Ciclo de neutralidade conjugal, mantido pela ausência simultânea de conflitos abertos e de emoções primárias de apego."
      ],
      correctIndex: 0,
      explanation: "Documentado por Andrew Christensen e Sue Johnson (2012, 2020), o ciclo perseguidor–distanciador (demanda–retirada) retroalimenta-se: a cobrança do perseguidor dispara o retraimento do distanciador, o que confirma o pavor de abandono do primeiro."
    },
    {
      id: "sis-problema-casais-02",
      difficulty: "facil",
      question: "Nas pesquisas longitudinais de John Gottman ('Love Lab'), quais comportamentos compõem os 'Quatro Cavaleiros do Apocalipse' preditores de divórcio?",
      options: [
        "Diferenças financeiras perpétuas, queda do desejo sexual, divergências parentais e cansaço crônico da rotina.",
        "Crítica ao caráter, desprezo moral, defensividade contra-atacante e obstrucionismo (stonewalling / muro de pedra).",
        "Aplacação excessiva, comunicação super-razoável, distração irrelevante e triangulação com as famílias de origem.",
        "Ciúme situacional, silêncio breve para autorregulação, início suave e negociação de contratos conjugais implícitos."
      ],
      correctIndex: 1,
      explanation: "Gottman e Levenson (2000) e Gottman e Silver (2015) demonstraram empiricamente que Crítica, Desprezo, Defensividade e Obstrucionismo predizem fortemente a dissolução conjugal — ao passo que pausas combinadas e início suave são seus antídotos."
    },
    {
      id: "sis-problema-casais-03",
      difficulty: "facil",
      question: "Entre os Quatro Cavaleiros do Apocalipse identificados por John Gottman, qual é apontado pelas pesquisas como o preditor isolado MAIS corrosivo de ruptura conjugal?",
      options: [
        "A crítica pontual sobre tarefas domésticas expressa em tom cansado ao final de uma semana de sobrecarga.",
        "A defensividade ocasional quando um dos cônjuges tenta justificar seu ponto de vista durante um mal-entendido.",
        "O desprezo (sarcasmo, deboche e superioridade moral), que corrói a admiração e a segurança do vínculo.",
        "O pedido de pausa combinada de vinte minutos quando a discussão eleva a frequência cardíaca de um dos parceiros."
      ],
      correctIndex: 2,
      explanation: "Nos estudos longitudinais de John Gottman (Gottman & Silver, 2015), o desprezo comunica nojo e superioridade moral, erodindo diretamente carinho e admiração — revelando-se o maior preditor isolado de divórcio e até de vulnerabilidade imunológica."
    },
    {
      id: "sis-problema-casais-04",
      difficulty: "facil",
      question: "De acordo com o laboratório observacional de John Gottman, qual é a 'proporção mágica' de interações positivas para negativas durante conflitos em casais estáveis?",
      options: [
        "Proporção equilibrada de 1 interação positiva para cada 1 negativa (1:1) em discussões de problemas perpétuos.",
        "Proporção moderada de 2 interações positivas para cada 1 negativa (2:1) nas sessões iniciais de terapia de casal.",
        "Ausência total de emoções negativas ou desacordos (100:0), alcançada por casais que eliminam conflitos perpétuos.",
        "Proporção mínima de 5 interações positivas para cada 1 negativa (5:1), preservando afeto e reparo mesmo em brigas."
      ],
      correctIndex: 3,
      explanation: "Gottman observou que casais estáveis e satisfeitos também discutem, mas sustentam proporção mínima de 5:1 entre interações positivas (afeto, validação, humor gentil, escuta, reparo) e negativas durante conflitos — jamais ausência total de conflitos."
    },
    {
      id: "sis-problema-casais-05",
      difficulty: "facil",
      question: "Quais são os três estágios clínicos estruturais da Terapia de Casal Focada nas Emoções (EFT), sistematizada por Sue Johnson?",
      options: [
        "1) Desescalada do ciclo negativo; 2) Reestruturação das posições interacionais de apego; 3) Consolidação e integração.",
        "1) Expiação sem defensividade; 2) Sintonização empática dos fatores prévios; 3) Renegociação do vínculo pós-infidelidade.",
        "1) Treino comportamental de início suave; 2) Mapa do amor compartilhado; 3) Resolução de todos os problemas perpétuos.",
        "1) Avaliação individual psicométrica; 2) Mediação patrimonial consensual; 3) Encerramento em cinco sessões breves."
      ],
      correctIndex: 0,
      explanation: "A EFT (Johnson, 2020) organiza-se em 3 estágios e 9 passos: desescalar o ciclo negativo (inimigo comum), reestruturar posições de apego (reengajamento e abrandamento) e consolidar novas soluções. A opção B refere-se ao modelo pós-infidelidade de Gottman."
    },
    {
      id: "sis-problema-casais-06",
      difficulty: "facil",
      question: "Qual situação configura uma CONTRAINDICAÇÃO ética e clínica clássica para conduzir sessões conjuntas de terapia de casal tradicional?",
      options: [
        "Conflitos frequentes sobre divisão de tarefas domésticas, orçamento familiar ou estilos distintos de educar os filhos.",
        "Violência doméstica ativa (agressão física, abuso ou controle coercitivo grave) que coloque a vítima em risco retaliatório.",
        "Queda gradual da intimidade e da frequência sexual após anos de sobrecarga profissional e distanciamento cotidiano.",
        "Divergências antigas ligadas a problemas perpétuos de temperamento ou expectativas distintas em relação às famílias de origem."
      ],
      correctIndex: 1,
      explanation: "Na presença de violência doméstica ativa ou coerção grave (Lebow et al., 2012; Johnson, 2020), sessões conjuntas sugerem falsa simetria e expõem a vítima a retaliação após a consulta; a prioridade ética é segurança, rede de proteção e atendimento individual."
    },
    {
      id: "sis-problema-casais-07",
      difficulty: "facil",
      question: "Na terapia de casal sistêmica, o que descreve o conceito de 'contratos conjugais implícitos', formulado classicamente por Clifford Sager?",
      options: [
        "Acordos patrimoniais pré-nupciais formalizados em cartório antes do casamento civil para regulamentar bens futuros.",
        "Cláusulas técnicas do contrato terapêutico que estabelecem honorários, política de faltas e sigilo das entrevistas iniciais.",
        "Expectativas silenciosas — vindas da família de origem — sobre afeto, papéis e lealdade que frustram quando violadas.",
        "Combinados explícitos negociados no Estágio 3 da EFT para substituir ciclos negativos por rituais semanais de conexão."
      ],
      correctIndex: 2,
      explanation: "Clifford Sager descreveu que cada cônjuge traz um contrato invisível não verbalizado ('quem ama adivinha o que preciso', 'todos os feriados são na casa dos meus pais'). Tornar explícitos e renegociáveis esses contratos reduz ressentimentos crônicos."
    },
    {
      id: "sis-problema-casais-08",
      difficulty: "facil",
      question: "Como a clínica conjugal contemporânea compreende as queixas de baixa de desejo e dificuldades na sexualidade do casal (descartadas causas orgânicas)?",
      options: [
        "Como disfunção puramente mecânica ou hormonal, independente da segurança emocional e dos ciclos relacionais do casal.",
        "Como tema secundário que deve ser adiado até o encerramento completo da terapia de casal por risco de constrangimento.",
        "Como evidência inequívoca de incompatibilidade biológica definitiva e esgotamento irreversível do vínculo amoroso.",
        "Como reflexo sensível da dinâmica do vínculo — ligada à segurança de apego, ressentimentos e diferenciação."
      ],
      correctIndex: 3,
      explanation: "Descartadas causas médicas, a sexualidade conjugal espelha a saúde relacional: ciclos de perseguição–distanciamento, mágoas não reparadas, pressão de desempenho e excesso de fusão impactam diretamente o desejo e a entrega erótica."
    },
    {
      id: "sis-problema-casais-09",
      difficulty: "medio",
      question: "Além do padrão perseguidor–distanciador ('Polca do Protesto'), quais outros dois ciclos negativos clássicos são mapeados por Sue Johnson na EFT?",
      options: [
        "'Ataque–ataque' (escalada simétrica hostil — 'Encontre o Vilão') e 'congelamento–fuga' (distanciamento mútuo).",
        "'Crítica–desprezo' (escalada moral de superioridade) e 'início suave–reparo' (padrão defensivo de negociação rápida).",
        "'Triangulação–coalizão' (alinhamento com filhos) e 'parentificação–desvio' (evitação do conflito conjugal pela criança).",
        "'Insider–outsider' (polaridade de recasamento) e 'parentalidade paralela' (comunicação logística mínima pós-separação)."
      ],
      correctIndex: 0,
      explanation: "Em 'Abrace-me Apertado' (Johnson, 2008/2012), os três 'diálogos demoníacos' são Encontre o Vilão (ataque–ataque), Polca do Protesto (perseguidor–distanciador) e Congelar e Fugir (ambos recolhidos quando o perseguidor esgota-se)."
    },
    {
      id: "sis-problema-casais-10",
      difficulty: "medio",
      question: "No Método Gottman, qual sequência associa corretamente cada um dos Quatro Cavaleiros do Apocalipse ao seu respectivo antídoto comportamental?",
      options: [
        "Crítica -> silêncio protetor; Desprezo -> debate lógico; Defensividade -> contra-ataque calmo; Obstrução -> insistência firme.",
        "Crítica -> início suave; Desprezo -> cultura de apreciação; Defensividade -> assumir parte da culpa; Obstrução -> pausa fisiológica.",
        "Crítica -> pausa de 20 min; Desprezo -> início suave; Defensividade -> cultura de apreciação; Obstrução -> assumir responsabilidade.",
        "Crítica -> humor irônico; Desprezo -> neutralidade afetiva; Defensividade -> acordo financeiro; Obstrução -> expressão de raiva."
      ],
      correctIndex: 1,
      explanation: "Gottman e Silver (2015) definem antídotos específicos: Início Suave (falar em 1ª pessoa sobre necessidade) contra Crítica; Cultura de Apreciação contra Desprezo; Assumir parte da responsabilidade contra Defensividade; Autoacalmar fisiológico contra Obstrução."
    },
    {
      id: "sis-problema-casais-11",
      difficulty: "medio",
      question: "Por que ocorre o obstrucionismo (stonewalling) em discussões acaloradas segundo John Gottman, e qual é o manejo clínico indicado para esse estado?",
      options: [
        "Ocorre por indiferença calculada; o terapeuta deve incentivar o outro parceiro a pressionar até obter resposta imediata.",
        "Ocorre por queda excessiva da ativação simpática, exigindo elevar o tom de voz e a intensidade emocional para reengajar o parceiro.",
        "Decorre de inundação fisiológica (flooding), exigindo pausa combinada de ao menos 20 min com retorno marcado.",
        "Representa uma habilidade madura de contenção de impulsos que deve ser mantida por horas para evitar palavras ofensivas."
      ],
      correctIndex: 2,
      explanation: "No 'Love Lab', Gottman constatou que o obstrucionismo geralmente reflete transbordamento fisiológico difuso (flooding, taquicardia e cortisol que bloqueiam empatia). O manejo é pausa combinada de >= 20 min de autoacalmar, com compromisso de retorno."
    },
    {
      id: "sis-problema-casais-12",
      difficulty: "medio",
      question: "Nos protocolos baseados em evidências para recuperação pós-infidelidade (Snyder, Baucom & Gordon; Shirley Glass; Johnson), qual postura clínica é essencial na fase inicial?",
      options: [
        "Estimular o perdão rápido já nas primeiras sessões para impedir que a ruminação impeça o casal de virar a página.",
        "Dividir de início 50% da responsabilidade pela traição para cada parceiro a fim de preservar aliança simétrica na sala.",
        "Proibir perguntas sobre o ocorrido após o primeiro relato para evitar reativação de ciúme e desconforto ao parceiro ofensor.",
        "Validar o impacto traumático, assegurar fim inequívoco do caso e transparência verificável, sem apressar o perdão."
      ],
      correctIndex: 3,
      explanation: "Snyder, Baucom e Gordon (2007) e Shirley Glass (2003) destacam que a infidelidade produz impacto análogo ao trauma. A fase 1 exige fim absoluto do caso, transparência e validação da dor sem culpar a vítima nem pressionar por perdão precoce."
    },
    {
      id: "sis-problema-casais-13",
      difficulty: "medio",
      question: "No Estágio 1 da EFT (Desescalada do Ciclo), por que o terapeuta insiste em externalizar o 'ciclo negativo' como o verdadeiro 'inimigo comum' do casal?",
      options: [
        "Para reduzir culpa recíproca e defensividade, unindo os parceiros como aliados para reconhecer e frear a dança que fere ambos.",
        "Para isentar os cônjuges de responsabilidade pelas próprias ações, atribuindo o sofrimento exclusivamente à história infantil.",
        "Porque o modelo da EFT nega a relevância de comportamentos observáveis individuais durante discussões sobre o cotidiano.",
        "Para convencer ambos os parceiros de que a crise conjugal decorre unicamente da interferência externa das famílias de origem."
      ],
      correctIndex: 0,
      explanation: "Na EFT (Johnson, 2020), enquanto cada parceiro vê o outro como vilão, a defensividade perpetua a guerra. Enquadrar o ciclo como 'terceiro elemento' ('o ciclo tomou conta da sala de novo') cria aliança conjunta contra o padrão e abre acesso ao apego."
    },
    {
      id: "sis-problema-casais-14",
      difficulty: "medio",
      question: "Na 'Casa da Relação Sólida' de John Gottman, o que são os 'pedidos de conexão' (bids for connection) e como impactam a estabilidade do casamento?",
      options: [
        "Presentes planejados e viagens anuais destinadas a compensar meses de distanciamento emocional no cotidiano.",
        "Pequenos convites diários de atenção ou afeto; 'voltar-se para' eles fortalece a amizade e a conta emocional.",
        "Conversas formais mensais dedicadas exclusivamente à revisão de metas financeiras e regras domésticas do casal.",
        "Tentativas formais de mediação conduzidas por familiares próximos quando o casal entra em impasse sobre um conflito."
      ],
      correctIndex: 1,
      explanation: "Gottman (Gottman & Silver, 2015) demonstrou que casais estáveis respondem positivamente ('voltam-se para') à maioria dos pequenos lances cotidianos de atenção (~86% vs. ~33% nos que se divorciaram), alimentando a amizade que sustenta os reparos."
    },
    {
      id: "sis-problema-casais-15",
      difficulty: "medio",
      question: "No Estágio 2 da EFT (Reestruturação das Posições Interacionais), quais são os dois grandes eventos de mudança que transformam o ciclo perseguidor–distanciador?",
      options: [
        "A ampliação da frequência de debates lógicos racionais e a adoção definitiva de pausas longas sem retomada do tema.",
        "A inversão completa dos papéis para que o distanciador passe a cobrar com vigor e o perseguidor se recolha em silêncio.",
        "O reengajamento do distanciador (saindo do silêncio) e o abrandamento do perseguidor (pedindo cuidado com vulnerabilidade).",
        "A assinatura de um contrato comportamental punitivo fixando consequências imediatas para cada recaída em crítica."
      ],
      correctIndex: 2,
      explanation: "Na EFT (Johnson, 2020), o reengajamento do distanciador (withdrawer re-engagement) e o abrandamento do perseguidor (blamer softening) constituem os dois marcos curativos do Estágio 2, criando encontros seguros ('Hold Me Tight')."
    },
    {
      id: "sis-problema-casais-16",
      difficulty: "medio",
      question: "Qual distinção empírica John Gottman estabeleceu entre 'problemas solucionáveis' e 'problemas perpétuos' na vida conjugal?",
      options: [
        "Casais satisfeitos resolvem definitivamente 100% de suas divergências nos primeiros anos antes de construir sentido compartilhado.",
        "Problemas perpétuos indicam incompatibilidade estrutural irreparável, constituindo indicação imediata para Terapia de Discernimento.",
        "Problemas solucionáveis surgem apenas em casais sem filhos, enquanto problemas perpétuos restringem-se aos casais recasados.",
        "Cerca de 69% dos conflitos são perpétuos (diferenças duradouras), exigindo diálogo sobre sonhos sem impasse rígido."
      ],
      correctIndex: 3,
      explanation: "Gottman e Silver (2015) mostraram que 69% dos conflitos nunca desaparecem por completo: casais bem-sucedidos evitam o impasse rígido (gridlock) ouvindo os 'sonhos dentro do conflito' ligados à história de cada um, mantendo humor e flexibilidade."
    },
    {
      id: "sis-problema-casais-17",
      difficulty: "dificil",
      question: "Por que protocolos éticos de terapia de casal incluem breves entrevistas individuais na avaliação inicial e explicitam uma 'política transparente de não-segredos'?",
      options: [
        "Para rastrear violência doméstica, coerção ou caso secreto ativo, impedindo o terapeuta de ser triangulado.",
        "Para guardar confidencialmente segredos de um cônjuge contra o outro durante o tratamento, criando alianças separadas.",
        "Para definir sigilosamente qual dos dois parceiros ocupa o lugar de paciente identificado e qual atua como coadjuvante.",
        "Para substituir as sessões conjuntas nas primeiras oito semanas até que ambos alcancem estabilidade individual completa."
      ],
      correctIndex: 0,
      explanation: "Entrevistas individuais breves são indispensáveis para rastrear violência oculta e risco (que raramente surgem diante do agressor). A política de não-segredos evita que o clínico conduza uma farsa terapêutica mantendo um caso secreto ativo."
    },
    {
      id: "sis-problema-casais-18",
      difficulty: "dificil",
      question: "Na EFT de Sue Johnson, o que caracteriza uma 'Ferida de Apego' (Attachment Injury) e por que ela costuma travar o avanço do Estágio 2?",
      options: [
        "É qualquer discussão cotidiana sobre atrasos ou finanças que cede facilmente após um pedido objetivo de desculpas e início suave.",
        "É a violação de confiança em momento crítico (parto, doença, traição) que reativa trauma relacional e exige o AIRM.",
        "É um construto exclusivamente psicodinâmico referente a traumas pré-verbais infantis sem relação com eventos da vida conjugal.",
        "É o padrão de distanciamento mútuo apático que ocorre quando ambos os parceiros perdem o interesse afetivo simultaneamente."
      ],
      correctIndex: 1,
      explanation: "Para Sue Johnson (2020), a Ferida de Apego funciona como ponto de trauma relacional ('você me abandonou quando mais precisei') que bloqueia o abrandamento no Estágio 2 até ser reparada pelo Modelo de Resolução de Feridas de Apego (AIRM)."
    },
    {
      id: "sis-problema-casais-19",
      difficulty: "dificil",
      question: "No modelo pós-infidelidade em três estágios (Expiação/Absorver Impacto -> Sintonização/Construir Sentido -> Vínculo/Seguir em Frente; Gottman; Snyder et al.), qual erro grave ocorre ao pular a primeira fase?",
      options: [
        "Analisar problemas anteriores do casamento já na primeira sessão reduz a hipervigilância e acelera o perdão genuíno da pessoa traída.",
        "A pessoa traída perde a motivação para realizar perguntas detalhadas sobre o caso, encerrando precocemente o processo de luto.",
        "A pessoa traída sente-se culpabilizada pela traição e invalidada em seu trauma agudo, bloqueando qualquer exame posterior da relação.",
        "O parceiro que traiu assume responsabilidade excessiva pelo passado, impedindo a renegociação equilibrada do novo contrato conjugal."
      ],
      correctIndex: 2,
      explanation: "Tanto Gottman quanto Snyder, Baucom e Gordon (2007) alertam: explorar vulnerabilidades prévias do casamento ANTES de estabilizar o trauma, encerrar o caso e validar a dor sem defensividade soa como justificativa da traição e trava a cura."
    },
    {
      id: "sis-problema-casais-20",
      difficulty: "dificil",
      question: "Na clínica contemporânea da intimidade e sexualidade em casais de longa duração (em diálogo com David Schnarch, Esther Perel e a teoria do apego), qual tensão dialética costuma emergir?",
      options: [
        "A lei empírica de que quanto maior a fusão simbiótica e a previsibilidade doméstica do casal, maior tende a ser o desejo erótico.",
        "A constatação de que a segurança de apego (A.R.E.) é estruturalmente incompatível com qualquer forma de intimidade sexual duradoura.",
        "A hipótese de que a queda do desejo decorre exclusivamente da ausência de conflitos intensos e escaladas simétricas periódicas.",
        "O equilíbrio entre a necessidade de segurança/familiaridade do apego e a necessidade de diferenciação, autonomia e alteridade."
      ],
      correctIndex: 3,
      explanation: "Enquanto o apego seguro oferece base para entrega, o excesso de fusão ou papéis assimétricos de cuidado pode amortecer o erotismo; equilibrar segurança vinculativa (Johnson) com diferenciação e alteridade (Schnarch; Perel) revitaliza o desejo."
    },
    {
      id: "sis-problema-casais-21",
      difficulty: "dificil",
      question: "Por que a literatura clínica (Gottman; Johnson; Michael Johnson sobre 'terrorismo íntimo' vs. 'violência situacional') exige triagem rigorosa de poder, medo e controle antes de atender um casal junto?",
      options: [
        "Porque no controle coercitivo/terrorismo íntimo há dominação e risco físico, tornando sessões conjuntas perigosas.",
        "Porque qualquer divergência verbal em tom elevado proíbe eticamente a terapia de casal conjunta em todos os contextos clínicos.",
        "Porque a distinção entre os tipos de violência pode ser feita com segurança apenas observando o casal junto na primeira consulta.",
        "Porque a terapia de casal tradicional foi desenhada prioritariamente para casos de agressão física recorrente em curso."
      ],
      correctIndex: 0,
      explanation: "A tipologia de Michael Johnson e as diretrizes da EFT/Gottman ressaltam que, diante de terrorismo íntimo (controle coercitivo, intimidação, medo de retaliação), sessões conjuntas aumentam o perigo — exigindo triagem sigilosa em separado."
    },
    {
      id: "sis-problema-casais-22",
      difficulty: "dificil",
      question: "Um casal chega com 'agendas mistas': um parceiro inclina-se fortemente ao divórcio ('leaning out') enquanto o outro quer salvar o casamento ('leaning in'). Qual intervenção breve (William Doherty) foi criada para esse impasse?",
      options: [
        "Terapia Comportamental Integrativa de Casais (IBCT), voltada a treinar aceitação emocional mútua ao longo de vinte sessões.",
        "Terapia de Discernimento (1 a 5 sessões), para decidir com clareza entre manter, separar ou investir na terapia.",
        "Protocolo de Resolução de Feridas de Apego (AIRM), destinado a promover perdão rápido antes de discutir metas conjugais.",
        "Mediação Patrimonial Judicial conduzida pelo próprio psicólogo clínico para formalizar imediatamente a partilha de bens."
      ],
      correctIndex: 1,
      explanation: "William Doherty desenvolveu a Terapia de Discernimento (1 a 5 sessões) exatamente para casais com agendas mistas: evita impor terapia de casal tradicional sem meta compartilhada, ajudando ambos a decidir com clareza o próximo caminho."
    },
    {
      id: "sis-problema-casais-23",
      difficulty: "dificil",
      question: "Diante de uma escalada intensa de ataques mútuos ao vivo ('Encontre o Vilão'), qual postura ativa do terapeuta sistêmico/EFT evita re-traumatizar o casal na sessão?",
      options: [
        "Permanecer em silêncio observador por trinta minutos para coletar amostras naturais completas dos Quatro Cavaleiros.",
        "Conceder razão imediata ao parceiro com maior base factual para encerrar rapidamente o impasse e avançar para soluções.",
        "Interromper com firmeza e calor, manter aliança equilibrada e redirecionar o foco para o ciclo e emoções primárias.",
        "Encerrar definitivamente o processo terapêutico na primeira discussão acalorada, declarando contraindicação absoluta."
      ],
      correctIndex: 2,
      explanation: "Na terapia de casal (Johnson, 2020; Gottman), deixar o casal ferir-se livremente na sala reproduz o trauma de casa e gera desesperança. O clínico exerce liderança ativa com aliança multiparcial ('o cliente é a relação') para conter e transformar o ciclo."
    },
    {
      id: "sis-problema-casais-24",
      difficulty: "dificil",
      question: "Sob uma perspectiva ética e sistêmica contemporânea, qual critério define melhor um desfecho bem-sucedido na terapia de casal?",
      options: [
        "A preservação compulsória do casamento a qualquer custo, considerando toda decisão de separação um fracasso técnico clínico.",
        "A eliminação completa de todos os conflitos perpétuos e o alcance de concordância plena sobre finanças, rotina e valores.",
        "A recomendação diretiva do terapeuta ao final da quarta sessão indicando se o casal deve continuar casado ou divorciar-se.",
        "Mais consciência, segurança e autonomia — seja para reconstruir um vínculo saudável, seja para separar com respeito."
      ],
      correctIndex: 3,
      explanation: "Conforme Snyder et al. (2007) e a ética sistêmica, a meta não é manter a união compulsoriamente nem decidir pelo casal, mas ampliar clareza, dignidade e saúde relacional — inclusive apoiando uma separação consciente e protetora quando escolhida."
    }
  ];

  // =========================================================================
  // 8. DIVÓRCIO & FAMÍLIAS RECONSTITUÍDAS (24 perguntas)
  // =========================================================================
  window.PsicoQuest.questionsByLevel["sis-problema-divorcio"] = [
    {
      id: "sis-problema-divorcio-01",
      difficulty: "facil",
      question: "Na perspectiva sistêmica do ciclo de vida familiar (Carter & McGoldrick; Constance Ahrons; Hetherington), como o divórcio é compreendido contemporaneamente?",
      options: [
        "Como transição do ciclo vital que reorganiza a família em sistema binuclear, sem implicar patologia nos filhos.",
        "Como falha estrutural patológica que compromete de modo permanente o desenvolvimento emocional de cerca de 80% das crianças.",
        "Como evento estritamente jurídico e patrimonial que encerra simultaneamente os vínculos conjugais e os vínculos parentais.",
        "Como crise aguda de curto prazo que se resolve totalmente após a assinatura legal sem demandar rearranjos de fronteiras."
      ],
      correctIndex: 0,
      explanation: "Estudos longitudinais de Hetherington e Kelly (2002), Amato (2010) e Ahrons (1994) superaram o modelo do déficit: cerca de 75–80% dos filhos desenvolvem-se de modo saudável na 'família binuclear' quando protegidos do conflito crônico."
    },
    {
      id: "sis-problema-divorcio-02",
      difficulty: "facil",
      question: "Qual distinção estrutural fundamental precisa ser estabelecida pelos ex-cônjuges com filhos para viabilizar o chamado 'bom divórcio' (Constance Ahrons)?",
      options: [
        "Encerrar simultaneamente o subsistema conjugal e o subsistema parental para evitar qualquer contato futuro entre os dois lares.",
        "Dissociar o fim do subsistema conjugal (vínculo amoroso) da continuidade cooperativa do subsistema parental (coparentalidade).",
        "Transferir temporariamente a liderança emocional do lar para o filho mais velho até que os adultos elaborem o luto conjugal.",
        "Manter fronteiras difusas entre as duas casas para que os ex-cônjuges continuem opinando sobre a vida afetiva um do outro."
      ],
      correctIndex: 1,
      explanation: "Constance Ahrons (1994) e Carter e McGoldrick sintetizam o eixo estrutural da família binuclear: casais divorciam-se como cônjuges, mas permanecem pais para a vida toda, exigindo fronteiras claras entre mágoas conjugais e cuidado coparental."
    },
    {
      id: "sis-problema-divorcio-03",
      difficulty: "facil",
      question: "Segundo grandes metanálises e estudos longitudinais (Paul Amato; Mavis Hetherington; Joan Kelly), qual é o PRINCIPAL preditor de sofrimento nos filhos após o divórcio?",
      options: [
        "A convivência da criança em dois domicílios com pequenas diferenças cotidianas de organização, cardápio ou horário de lazer.",
        "A conversa franca e adequada à idade em que os pais explicam que a separação é decisão dos adultos e não culpa da criança.",
        "A intensidade e a cronicidade do conflito interparental hostil ao qual os filhos ficam expostos antes, durante e após a separação.",
        "A existência de uma nova união estável de um dos genitores mesmo quando acompanhada de tempo protegido e respeito ao ritmo infantil."
      ],
      correctIndex: 2,
      explanation: "Amato (2010) e Hetherington e Kelly (2002) comprovaram que o maior fator de risco não é o divórcio isoladamente nem morar em duas casas, mas o conflito interparental crônico e hostil (além da queda socioeconômica) que coloca os filhos no fogo cruzado."
    },
    {
      id: "sis-problema-divorcio-04",
      difficulty: "facil",
      question: "Qual conduta de pais separados exemplifica 'triangulação' e instala dolorosos 'conflitos de lealdade' nos filhos?",
      options: [
        "Tratar diretamente entre os adultos, por mensagem objetiva, assuntos de escola, consultas médicas e calendário de férias.",
        "Oferecer à criança permissão emocional explícita para amar ambos os pais e desfrutar tranquilamente da convivência nos dois lares.",
        "Adotar rotinas previsíveis de entrega e retirada em horários combinados para reduzir a ansiedade de transição entre casas.",
        "Usar a criança como mensageira de recados tensos, espiã do outro lar ou confidente das mágoas conjugais dos adultos."
      ],
      correctIndex: 3,
      explanation: "Usar o filho como 'pombo-correio', espião ou juiz das brigas adultas coloca-o no meio da triangulação pós-divórcio, gerando conflito de lealdade — a sensação angustiante de que gostar de um genitor equivale a trair o outro."
    },
    {
      id: "sis-problema-divorcio-05",
      difficulty: "facil",
      question: "O que significa elaborar o 'luto do projeto conjugal' ao longo da transição do divórcio?",
      options: [
        "Reconhecer e processar as múltiplas perdas (sonho familiar, rotinas, identidade de casal) para reconstruir a vida.",
        "Apagar completamente memórias e fotografias do casamento da história dos filhos para acelerar a adaptação à nova fase.",
        "Iniciar imediatamente um recasamento nas semanas seguintes à separação para preencher o vazio afetivo e estabilizar as crianças.",
        "Conservar mágoas ativas na comunicação coparental como proteção legítima para impedir novas vulnerabilidades relacionais."
      ],
      correctIndex: 0,
      explanation: "Mesmo quem pede o divórcio vivencia lutos reais (sonho compartilhado, convivência integral com os filhos, referências cotidianas). Elaborar esse luto impede que a dor conjugal não resolvida vaze para a coparentalidade ou para recasamentos precoces."
    },
    {
      id: "sis-problema-divorcio-06",
      difficulty: "facil",
      question: "Nas famílias reconstituídas (ou recasadas), qual expectativa frequente funciona como um 'mito' perigoso que alimenta frustração e conflitos iniciais (Papernow; Visher)?",
      options: [
        "Reconhecer que a consolidação de identidade e vínculos em uma família recasada leva vários anos de adaptação gradual.",
        "O mito da 'família nuclear instantânea' e do amor imediato, esperando dinâmica de 1º casamento desde o início.",
        "Aceitar que o genitor biológico preserva papel central no vínculo e na liderança disciplinar inicial dos filhos.",
        "Planejar tempos protegidos separados para o novo casal e para cada díade entre o genitor biológico e seus filhos."
      ],
      correctIndex: 1,
      explanation: "Patricia Papernow (2013, 2018) e Emily e John Visher (1979) mostram que famílias reconstituídas levam em média 4 a 7 anos para se integrar. Cobrar amor instantâneo pressiona as crianças, agrava conflitos de lealdade e gera sensação de fracasso."
    },
    {
      id: "sis-problema-divorcio-07",
      difficulty: "facil",
      question: "Sob a perspectiva psicológica e jurídica contemporânea no Brasil, o que define essencialmente a 'guarda compartilhada'?",
      options: [
        "Dividir mecanicamente a semana em exatos 50% do tempo em cada residência, mesmo quando isso desorganiza a rotina escolar.",
        "Alternar a residência sem comunicação entre os pais, permitindo que cada genitor tome decisões escolares isoladas em seu período.",
        "Responsabilização conjunta de ambos os pais nas decisões centrais do filho, com convivência adaptada a ele.",
        "A concentração exclusiva da autoridade decisória em um único genitor, cabendo ao outro apenas visitas quinzenais padronizadas."
      ],
      correctIndex: 2,
      explanation: "Guarda compartilhada não se confunde com guarda alternada rígida 50/50: ela expressa corresponsabilidade parental nas decisões fundamentais (saúde, educação, valores) e convivência equilibrada ajustada às necessidades desenvolvimentais da criança."
    },
    {
      id: "sis-problema-divorcio-08",
      difficulty: "facil",
      question: "Qual é o objetivo central da 'mediação familiar' no contexto de separação e reorganização pós-divórcio?",
      options: [
        "Substituir a autoridade judicial proferindo sentença impositiva que determine qual cônjuge teve culpa pelo término do vínculo.",
        "Conduzir psicoterapia profunda de casal voltada obrigatoriamente a reconciliar os ex-cônjuges e reverter o pedido de divórcio.",
        "Realizar perícia psicológica avaliativa para fundamentar a suspensão punitiva da convivência de um dos genitores no processo.",
        "Oferecer espaço consensual e imparcial no qual o mediador facilita o diálogo para acordos sustentáveis centrados nos filhos."
      ],
      correctIndex: 3,
      explanation: "A mediação familiar substitui a lógica adversarial ('ganha–perde') pelo diálogo assistido e imparcial, promovendo autonomia parental e acordos práticos de convivência muito mais duradouros do que determinações judiciais impostas."
    },
    {
      id: "sis-problema-divorcio-09",
      difficulty: "medio",
      question: "Ao anunciar o divórcio aos filhos, qual conjunto de mensagens protege melhor o ajustamento emocional infantil?",
      options: [
        "Usar linguagem adequada à idade, isentar a criança de culpa, afirmar que ambos seguem sendo seus pais e explicar mudanças concretas.",
        "Compartilhar detalhes íntimos sobre traições ou falhas financeiras para que a criança compreenda com honestidade quem causou o fim.",
        "Omitir a separação dizendo apenas que um dos pais viajou a trabalho, adiando a explicação até a criança completar a adolescência.",
        "Convidar a criança na mesma conversa a escolher imediatamente com qual dos pais prefere morar para valorizar sua autonomia."
      ],
      correctIndex: 0,
      explanation: "Crianças tendem ao egocentrismo ('brigaram por minha culpa') e temem abandono. Clareza adequada à idade, isenção explícita de culpa, garantia de continuidade dos vínculos parentais e previsibilidade da rotina oferecem segurança emocional essencial."
    },
    {
      id: "sis-problema-divorcio-10",
      difficulty: "medio",
      question: "Na etapa inicial de uma família reconstituída, qual papel do padrasto ou da madrasta quanto à disciplina dos enteados é respaldado por Papernow (2013, 2018) e Hetherington?",
      options: [
        "Assumir imediatamente liderança disciplinar rigorosa como 'novo pai' ou 'nova mãe' para consolidar autoridade desde o início.",
        "Construir vínculo de adulto apoiador, deixando a disciplina direta com o genitor biológico enquanto o laço amadurece.",
        "Manter distanciamento frio e abster-se de conversar sobre limites com o cônjuge mesmo em privado para não interferir na educação.",
        "Desqualificar o estilo educativo do outro genitor biológico diante dos enteados para acelerar a identificação com a nova casa."
      ],
      correctIndex: 1,
      explanation: "Papernow (2013, 2018) e Hetherington comprovaram que impor disciplina antes de construir vínculo dispara rejeição intensa ('você não é meu pai/mãe!'). O genitor biológico lidera a disciplina (acordada em privado pelo casal) enquanto o cônjuge recasado constrói confiança."
    },
    {
      id: "sis-problema-divorcio-11",
      difficulty: "medio",
      question: "Em divórcios com alto conflito persistente nos quais reuniões cooperativas diretas viram brigas diante das crianças, qual modelo funcional é indicado?",
      options: [
        "Insistir em encontros semanais conjuntos entre ex-cônjuges até que consigam restaurar uma amizade calorosa diante dos filhos.",
        "Suspender unilateralmente todo contato dos filhos com o outro genitor sempre que houver discordância verbal entre os adultos.",
        "A 'parentalidade paralela': comunicação mínima, escrita e estritamente logística, com combinados claros para blindar as crianças.",
        "Delegar aos filhos a transmissão de recados sobre horários e escola para evitar que os adultos precisem trocar mensagens."
      ],
      correctIndex: 2,
      explanation: "Quando a coparentalidade cooperativa ainda é inviável pelo alto litígio, a 'parentalidade paralela' (comunicação escrita neutra em 'tom de negócios' e regras claras de transição) reduz drasticamente o atrito direto e protege os filhos do fogo cruzado."
    },
    {
      id: "sis-problema-divorcio-12",
      difficulty: "medio",
      question: "Com base nas seis dimensões do divórcio de Paul Bohannan (1970), por que há frequentemente intenso descompasso emocional entre os ex-cônjuges no momento da separação?",
      options: [
        "Porque o divórcio legal encerra instantaneamente o luto emocional em ambos os parceiros assim que a sentença é homologada.",
        "Porque quem toma a iniciativa da separação jamais vivencia ambivalência, tristeza ou perdas na dimensão comunitária e econômica.",
        "Porque apenas quem foi surpreendido pela decisão enfrenta tarefas na dimensão coparental e psíquica do processo de divórcio.",
        "Porque quem decidiu sair iniciou o 'divórcio emocional' meses antes, enquanto o outro começa o choque no anúncio."
      ],
      correctIndex: 3,
      explanation: "Bohannan (1970) distinguiu seis dimensões (emocional, legal, econômica, coparental, comunitária e psíquica) que evoluem em ritmos assíncronos: quem pediu a separação já atravessou meses de luto prévio enquanto o outro inicia choque e negação no anúncio."
    },
    {
      id: "sis-problema-divorcio-13",
      difficulty: "medio",
      question: "Quando os filhos circulam entre duas residências pós-divórcio, qual diretriz sistêmica é mais realista e protetora quanto às regras de cada lar?",
      options: [
        "Alinhar valores essenciais (segurança, saúde, escola) e aceitar com flexibilidade que pequenas regras cotidianas variem entre casas.",
        "Exigir que as regras de ambos os domicílios sejam 100% idênticas em cada detalhe cotidiano sob risco de desorganização psíquica.",
        "Permitir que cada casa desautorize abertamente as regras da outra para que a criança reconheça qual genitor tem mais autoridade.",
        "Entregar à criança a decisão soberana sobre horários de sono, telas e tarefas em ambas as residências para reduzir atritos."
      ],
      correctIndex: 0,
      explanation: "Tentar microgerenciar a casa do ex-cônjuge alimenta guerras intermináveis de poder. Alinhar o essencial (medicação, segurança, escola) e respeitar autonomia cotidiana — lembrando que crianças já distinguem regras de casa e escola — reduz conflitos."
    },
    {
      id: "sis-problema-divorcio-14",
      difficulty: "medio",
      question: "O que caracteriza o fenômeno sistêmico da 'parentificação emocional' de um filho após o divórcio?",
      options: [
        "A atribuição de pequenas tarefas domésticas compatíveis com a faixa etária, como organizar os próprios brinquedos ou livros.",
        "A inversão de fronteiras em que o filho vira confidente afetivo ou 'parceiro substituto' de um genitor fragilizado.",
        "A expressão aberta de tristeza ou raiva legítima da criança pela separação dos pais durante o atendimento psicoterapêutico.",
        "A divisão equitativa entre ambos os genitores das responsabilidades escolares, médicas e de transporte cotidiano da criança."
      ],
      correctIndex: 1,
      explanation: "Na parentificação emocional pós-divórcio, o filho assume o encargo de sustentar a fragilidade afetiva de um adulto deprimido ou solitário, violando fronteiras geracionais (Minuchin) e gerando ansiedade crônica, culpa e bloqueio da individuação."
    },
    {
      id: "sis-problema-divorcio-15",
      difficulty: "medio",
      question: "Como ciúmes e disputas entre enteados e meio-irmãos em uma família reconstituída podem ser manejados de modo saudável pelos adultos (Papernow)?",
      options: [
        "Proibindo manifestações de ciúme e exigindo que todas as crianças convivam como irmãos biológicos unidos já no primeiro mês.",
        "Privilegiando sempre o bebê do novo casamento para sinalizar ao sistema que a nova família superou definitivamente o passado.",
        "Validando ambivalências, garantindo tempo exclusivo com o genitor biológico e somando rituais novos sem apagar antigos.",
        "Impedindo qualquer convivência conjunta entre os filhos dos relacionamentos anteriores para evitar comparações e disputas."
      ],
      correctIndex: 2,
      explanation: "Papernow (2013, 2018) enfatiza que a chegada de novos membros desperta medos legítimos de perda de lugar. Garantir tempo individual protegido com o genitor biológico, respeitar privacidade e somar rituais novos sem apagar tradições previas reduz rivalidade."
    },
    {
      id: "sis-problema-divorcio-16",
      difficulty: "medio",
      question: "Qual distinção ética e funcional separa a 'mediação familiar' da 'psicoterapia familiar/de casal' no contexto do divórcio?",
      options: [
        "Ambas possuem o mesmo enquadre e devem ser acumuladas simultaneamente pelo mesmo psicólogo para economizar tempo à família.",
        "A mediação familiar só pode ser iniciada caso ambos os ex-cônjuges aceitem previamente suspender o processo legal de divórcio.",
        "A psicoterapia familiar substitui o laudo pericial judicial sempre que existe disputa de guarda tramitando na vara de família.",
        "A psicoterapia trata emoções e padrões relacionais; a mediação foca acordos consensuais práticos, sem misturar papéis."
      ],
      correctIndex: 3,
      explanation: "Conforme o Código de Ética e as Resoluções do CFP, psicoterapia, mediação familiar e perícia judicial possuem objetivos, enquadres e limites de sigilo distintos — sendo vedado ao mesmo profissional acumular papéis conflitantes com a mesma família."
    },
    {
      id: "sis-problema-divorcio-17",
      difficulty: "dificil",
      question: "No modelo clínico de Patricia Papernow (2013, 2018) para famílias reconstituídas, o que explica a polaridade estrutural 'insider versus outsider'?",
      options: [
        "O genitor biológico e os filhos partilham história prévia ('de dentro'), deixando o novo cônjuge 'de fora'.",
        "Uma falha moral de exclusão deliberada praticada pelas crianças contra qualquer novo adulto que ingresse na casa.",
        "Uma disputa financeira entre o ex-cônjuge que mora fora e o novo casal sobre a administração das despesas escolares.",
        "Um fenômeno transitório restrito a recasamentos com bebês que desaparece totalmente quando há filhos adolescentes."
      ],
      correctIndex: 0,
      explanation: "Papernow (2013, 2018) mostrou que a posição insider/outsider decorre da própria arquitetura da família recasada — não de falta de amor. Nomeá-la reduz a culpa do genitor dividido e a solidão do cônjuge 'de fora', orientando cuidados específicos a cada díade."
    },
    {
      id: "sis-problema-divorcio-18",
      difficulty: "dificil",
      question: "Quando uma criança ou adolescente recusa-se a ir à casa de um dos genitores após divórcio conflituoso, qual postura clínica rigorosa é exigida pela psicologia e pelo CFP?",
      options: [
        "Diagnosticar prontamente 'Síndrome da Alienação Parental' de Richard Gardner e recomendar inversão punitiva imediata de guarda.",
        "Fazer avaliação multifatorial — conflito de lealdade, luto, falhas parentais ou risco de abuso — sem rótulos simplistas.",
        "Obrigar fisicamente a criança a embarcar com o genitor recusado sem escutá-la, priorizando o cumprimento estrito do calendário.",
        "Suspender definitivamente a convivência com o genitor recusado apenas com base no relato isolado de um único adulto envolvido."
      ],
      correctIndex: 1,
      explanation: "A controversa 'Síndrome da Alienação Parental' (Gardner) não integra o DSM-5-TR nem a CID-11 e sofre severas críticas científicas e do CFP por poder silenciar denúncias de violência. A boa clínica investiga multifatorialmente priorizando a proteção."
    },
    {
      id: "sis-problema-divorcio-19",
      difficulty: "dificil",
      question: "Em qual cenário crítico a guarda compartilhada e a coparentalidade estreita NÃO são psicologicamente indicadas, exigindo planos rigorosos de proteção?",
      options: [
        "Quando os ex-cônjuges divergem moderadamente sobre atividades esportivas extracurriculares ou horários de videogame nos fins de semana.",
        "Quando um dos genitores inicia um novo relacionamento afetivo estável e precisa renegociar feriados na família reconstituída.",
        "Quando há violência doméstica, controle coercitivo, abuso infantil ou negligência grave ameaçando a integridade da criança.",
        "Quando ambos os pais moram em bairros diferentes da mesma cidade e precisam combinar logística de transporte escolar semanal."
      ],
      correctIndex: 2,
      explanation: "Embora a guarda compartilhada seja benéfica na ausência de violência, forçar decisões conjuntas ou mediação em contextos de abuso, violência doméstica ou controle coercitivo expõe a vítima e os filhos à revitimização e risco concreto."
    },
    {
      id: "sis-problema-divorcio-20",
      difficulty: "dificil",
      question: "Como o conceito sistêmico de 'fronteiras claras e permeáveis' aplica-se à arquitetura saudável de uma família reconstituída frente ao outro domicílio (ex-cônjuge)?",
      options: [
        "Erguendo fronteiras rígidas que bloqueiem o contato do ex-cônjuge com a rotina escolar para consolidar a unidade do novo casamento.",
        "Mantendo fronteiras totalmente difusas para que o ex-cônjuge participe das decisões financeiras e íntimas do novo subsistema conjugal.",
        "Eliminando o trânsito entre residências durante o período letivo para que a criança se vincule exclusivamente a uma única casa.",
        "Protegendo a intimidade do novo casal com clareza, mas mantendo permeabilidade para o trânsito dos filhos e coparentalidade."
      ],
      correctIndex: 3,
      explanation: "Em famílias binucleares e reconstituídas (Carter & McGoldrick; Papernow, 2018), fronteiras claras protegem o espaço íntimo de cada núcleo conjugal, enquanto a permeabilidade permite que os filhos pertençam a ambos os lares sem conflito de lealdade."
    },
    {
      id: "sis-problema-divorcio-21",
      difficulty: "dificil",
      question: "Por que filhos de pais divorciados frequentemente exibem novo pico de sofrimento na adolescência ou no recasamento de um genitor, mesmo anos após uma separação tranquila?",
      options: [
        "Porque o recasamento encerra a fantasia de reconciliação dos pais e novas etapas reatualizam sentidos do divórcio.",
        "Porque a psicoterapia infantil realizada na época da separação perdeu efeito, indicando falha técnica irreparável da intervenção.",
        "Porque adolescentes apresentam incapacidade desenvolvimental de construir vínculos respeitosos com padrastos ou madrastas.",
        "Porque os efeitos emocionais do divórcio permanecem biologicamente latentes por dez anos exatos antes de manifestarem sintomas."
      ],
      correctIndex: 0,
      explanation: "O ajustamento ao divórcio (Hetherington & Kelly, 2002; Wallerstein; Emery) acompanha o ciclo de vida: o recasamento desfaz definitivamente a fantasia de que 'meus pais vão voltar', e marcos como adolescência ou namoros reabrem lutos elaboráveis."
    },
    {
      id: "sis-problema-divorcio-22",
      difficulty: "dificil",
      question: "Na clínica com famílias reconstituídas, por que fortalecer explicitamente a aliança do novo subsistema conjugal estabiliza paradoxalmente todo o sistema familiar?",
      options: [
        "Porque exige colocar as necessidades dos filhos em segundo plano para que compreendam que o novo casamento tem prioridade total.",
        "Porque, ao inverso do 1º casamento, o vínculo pais-filhos vem antes; cuidar do casal dá base estável sem anular filhos.",
        "Porque o fortalecimento do novo casal substitui progressivamente a necessidade de coparentalidade cooperativa com o outro genitor.",
        "Porque elimina automaticamente a polaridade insider/outsider já nas primeiras semanas de convivência conjunta sob o mesmo teto."
      ],
      correctIndex: 1,
      explanation: "Papernow (2013, 2018) destaca essa inversão estrutural: na família recasada, o vínculo parental é mais antigo que o casal. Cuidar da aliança do novo casal diante das pressões insider/outsider e de regras dá previsibilidade e estabilidade às crianças."
    },
    {
      id: "sis-problema-divorcio-23",
      difficulty: "dificil",
      question: "Na construção de um 'plano de parentalidade' (parenting plan) pós-divórcio segundo Joan Kelly, como o arranjo deve variar entre bebês (0–3 anos) e adolescentes?",
      options: [
        "Aplicando o mesmo bloco rígido de quinze dias consecutivos em cada casa para bebês e adolescentes a fim de garantir isonomia.",
        "Restringindo o contato de bebês com o genitor não residente a visitas mensais breves até a criança adquirir linguagem fluente.",
        "Adaptando ao estágio: bebês precisam de contato mais frequente em intervalos curtos; adolescentes, de voz e flexibilidade.",
        "Delegando aos adolescentes a redação integral das cláusulas financeiras e jurídicas do acordo de convivência dos genitores."
      ],
      correctIndex: 2,
      explanation: "Joan Kelly (Hetherington & Kelly, 2002) demonstra que planos de parentalidade eficazes são sensíveis ao desenvolvimento: bebês têm senso de tempo curto e consolidam apego com contato frequente e previsível; adolescentes precisam de escuta e estabilidade social."
    },
    {
      id: "sis-problema-divorcio-24",
      difficulty: "dificil",
      question: "Qual limite ético fundamental do Código de Ética Profissional e das Resoluções do CFP deve nortear o psicólogo clínico que atende uma criança em meio a divórcio litigioso?",
      options: [
        "Emitir parecer conclusivo desqualificando o outro genitor — mesmo sem tê-lo avaliado — a pedido do advogado.",
        "Recusar atendimento psicoterapêutico a qualquer criança cujos pais mantenham ação judicial ativa na vara.",
        "Compartilhar as gravações das sessões lúdicas da criança com o advogado de um dos pais para agilizar o acordo.",
        "Manter papel clínico (não pericial), jamais opinar sobre quem não avaliou, zelar pelo sigilo e pela criança."
      ],
      correctIndex: 3,
      explanation: "Em divórcios litigiosos há forte pressão para cooptar o psicólogo clínico como aliado jurídico. Respeitar o Código de Ética e as Resoluções do CFP — distinguindo clínica de perícia e não avaliando terceiros não atendidos — protege a criança e o rigor ético."
    }
  ];
})();
